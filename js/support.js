/*
 * support.js — minimal runtime for AI Sakhi DesignContent (.dc.html) components.
 *
 * Implements just enough of the original proprietary runtime to render the
 * compiled static pages produced by build.mjs:
 *   - DCLogic base class: state / setState / props / lifecycle hooks
 *   - directives: sc-for, sc-if, {{ expr }} interpolation (text + attributes)
 *   - reactive attributes: style-hover, style-focus
 *   - events: onClick, onChange, onSubmit
 *   - component composition: dc-import (resolved from a client registry)
 *
 * Reactivity is binding-level: a setState only rewrites the specific text
 * nodes / attributes / list blocks that depend on state, so CSS animations and
 * input focus are never disturbed by a full re-render.
 */
(function () {
  "use strict";

  // ---- link map: source .dc.html filenames -> compiled .html slugs ----------
  function mapHref(h) {
    if (!h) return h;
    // keep in-page anchors and external/protocol links untouched
    if (h.charAt(0) === "#" || /^[a-z]+:/i.test(h)) return h;
    var LINKS = window.__dcLinks || {};
    if (LINKS[h]) return LINKS[h];
    try {
      var dec = decodeURIComponent(h);
      if (LINKS[dec]) return LINKS[dec];
    } catch (e) {}
    return h;
  }

  // ---- expression resolution -------------------------------------------------
  // Only identifiers and dotted paths appear in templates (e.g. l.href, form.name)
  // plus the boolean literals true/false.
  function resolve(expr, scope) {
    expr = String(expr).trim();
    if (expr === "true") return true;
    if (expr === "false") return false;
    var parts = expr.split(".");
    var v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }

  var TPL_RE = /\{\{([^}]*)\}\}/g;
  function hasTpl(s) {
    return s.indexOf("{{") !== -1;
  }
  function renderTpl(str, scope) {
    return str.replace(TPL_RE, function (_, e) {
      var v = resolve(e, scope);
      return v == null ? "" : String(v);
    });
  }
  // a template that is exactly one {{ expr }} returns the raw value (function, bool, ...)
  function soleExpr(str) {
    var m = /^\s*\{\{([^}]*)\}\}\s*$/.exec(str);
    return m ? m[1] : null;
  }

  // ---- DCLogic base class ----------------------------------------------------
  function DCLogic() {}
  DCLogic.prototype.setState = function (updater) {
    var partial = typeof updater === "function" ? updater(this.state) : updater;
    this.state = Object.assign({}, this.state, partial);
    if (this.__update) this.__update();
  };
  window.DCLogic = DCLogic;

  // ---- component registry ----------------------------------------------------
  // __dcComponent(name, templateHTML | null, factory)
  //   factory receives DCLogic and returns the component class.
  //   templateHTML is the component's markup; null means "use the live <x-dc> node"
  //   (used for the page root, whose markup is already in the document).
  var registry = {};
  window.__dcComponent = function (name, templateHTML, factory) {
    registry[name] = { template: templateHTML, Logic: factory(DCLogic) };
  };

  var HANDLER_EVENTS = { onclick: "click", onchange: "input", onsubmit: "submit" };

  // ---- compile a list of DOM nodes into a set of binding updaters ------------
  // Returns { update(scope) } that refreshes every binding under those nodes.
  function compileNodes(nodes, inst) {
    var updaters = [];
    for (var i = 0; i < nodes.length; i++) compileNode(nodes[i], inst, updaters);
    return {
      update: function (scope) {
        for (var k = 0; k < updaters.length; k++) updaters[k](scope);
      },
    };
  }

  function compileNode(node, inst, updaters) {
    // text node
    if (node.nodeType === 3) {
      var raw = node.nodeValue;
      if (hasTpl(raw)) {
        updaters.push(function (scope) {
          node.nodeValue = renderTpl(raw, scope);
        });
      }
      return;
    }
    if (node.nodeType !== 1) return; // comments etc.

    var tag = node.tagName.toLowerCase();

    if (tag === "sc-for") {
      compileFor(node, inst, updaters);
      return;
    }
    if (tag === "sc-if") {
      compileIf(node, inst, updaters);
      return;
    }
    if (tag === "dc-import") {
      mountImport(node, inst);
      return;
    }

    compileElement(node, inst, updaters);
    // recurse into children (snapshot, since sc-for/sc-if rewrite the tree)
    var kids = Array.prototype.slice.call(node.childNodes);
    for (var c = 0; c < kids.length; c++) compileNode(kids[c], inst, updaters);
  }

  function compileElement(el, inst, updaters) {
    var isField =
      el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT";
    var attrs = Array.prototype.slice.call(el.attributes);
    for (var a = 0; a < attrs.length; a++) {
      var name = attrs[a].name;
      var val = attrs[a].value;
      var lname = name.toLowerCase();

      // event handlers: onClick / onChange / onSubmit = "{{ fn }}"
      if (HANDLER_EVENTS[lname]) {
        (function (evt, expr) {
          el.removeAttribute(name);
          el.addEventListener(evt, function (e) {
            // sc-for clones carry an item scope; fall back to the component scope
            var fn = resolve(expr, el.__dcLocalScope || inst.__scope);
            if (typeof fn === "function") fn(e);
          });
        })(HANDLER_EVENTS[lname], soleExpr(val) || "");
        continue;
      }

      // reactive style-hover / style-focus
      if (lname === "style-hover" || lname === "style-focus") {
        (function (extra, focus) {
          el.removeAttribute(name);
          var saved = null;
          var enter = function () {
            saved = el.getAttribute("style") || "";
            el.setAttribute("style", saved + ";" + extra);
          };
          var leave = function () {
            if (saved != null) el.setAttribute("style", saved);
            saved = null;
          };
          if (focus) {
            el.addEventListener("focus", enter);
            el.addEventListener("blur", leave);
          } else {
            el.addEventListener("mouseenter", enter);
            el.addEventListener("mouseleave", leave);
          }
        })(val, lname === "style-focus");
        continue;
      }

      // strip editor-only hints
      if (lname.indexOf("hint-") === 0) {
        el.removeAttribute(name);
        continue;
      }

      // templated attribute
      if (hasTpl(val)) {
        (function (attr, tpl) {
          el.removeAttribute(attr);
          var sole = soleExpr(tpl);
          updaters.push(function (scope) {
            var out;
            if (sole) {
              var v = resolve(sole, scope);
              out = v == null ? "" : String(v);
            } else {
              out = renderTpl(tpl, scope);
            }
            if (attr === "href") out = mapHref(out);
            if (attr.toLowerCase() === "value" && isField) {
              if (document.activeElement === el) return; // don't fight the typist
              el.value = out;
            } else {
              el.setAttribute(attr, out);
            }
          });
        })(name, val);
        continue;
      }

      // static href still needs remapping to the compiled slug
      if (lname === "href") el.setAttribute(name, mapHref(val));
    }
  }

  function templateFrom(el) {
    // capture inner markup and replace the directive element with a comment anchor
    var tpl = document.createElement("template");
    while (el.firstChild) tpl.content.appendChild(el.firstChild);
    var anchor = document.createComment("dc");
    el.parentNode.replaceChild(anchor, el);
    return { tpl: tpl, anchor: anchor };
  }

  function compileFor(el, inst, updaters) {
    var listExpr = soleExpr(el.getAttribute("list") || "") || "";
    var asName = el.getAttribute("as") || "item";
    var cap = templateFrom(el);
    var rendered = []; // currently inserted nodes

    updaters.push(function (scope) {
      // tear down previous items
      for (var r = 0; r < rendered.length; r++) {
        if (rendered[r].parentNode) rendered[r].parentNode.removeChild(rendered[r]);
      }
      rendered = [];
      var list = resolve(listExpr, scope) || [];
      for (var i = 0; i < list.length; i++) {
        var childScope = Object.assign({}, scope);
        childScope[asName] = list[i];
        var frag = cap.tpl.content.cloneNode(true);
        var nodes = Array.prototype.slice.call(frag.childNodes);
        var sub = compileNodes(nodes, inst);
        // handlers inside read inst.__scope; set it to the item scope just for this build,
        // but because list closures (e.g. d.on) are already bound, we resolve against childScope.
        sub.update(childScope);
        bindLocalHandlers(nodes, inst, childScope);
        for (var n = 0; n < nodes.length; n++) {
          cap.anchor.parentNode.insertBefore(nodes[n], cap.anchor);
          rendered.push(nodes[n]);
        }
      }
    });
  }

  // For freshly built sc-for clones, rebind event handlers against the local item
  // scope (so {{ d.on }} resolves to the per-item closure).
  function bindLocalHandlers(nodes, inst, scope) {
    function walk(n) {
      if (n.nodeType !== 1) return;
      // handlers were already attached in compileElement using inst.__scope; override
      // by stashing a local scope the listener prefers.
      n.__dcLocalScope = scope;
      var kids = n.childNodes;
      for (var i = 0; i < kids.length; i++) walk(kids[i]);
    }
    for (var i = 0; i < nodes.length; i++) walk(nodes[i]);
  }

  function compileIf(el, inst, updaters) {
    var valExpr = soleExpr(el.getAttribute("value") || "") || "";
    var cap = templateFrom(el);
    var mounted = null; // { nodes:[], sub }

    updaters.push(function (scope) {
      var show = !!resolve(valExpr, scope);
      if (show) {
        if (!mounted) {
          var frag = cap.tpl.content.cloneNode(true);
          var nodes = Array.prototype.slice.call(frag.childNodes);
          var sub = compileNodes(nodes, inst);
          for (var n = 0; n < nodes.length; n++)
            cap.anchor.parentNode.insertBefore(nodes[n], cap.anchor);
          mounted = { nodes: nodes, sub: sub };
        }
        mounted.sub.update(scope);
      } else if (mounted) {
        for (var r = 0; r < mounted.nodes.length; r++) {
          if (mounted.nodes[r].parentNode)
            mounted.nodes[r].parentNode.removeChild(mounted.nodes[r]);
        }
        mounted = null;
      }
    });
  }

  // ---- mount a component instance into a host element ------------------------
  function mountComponent(name, props, hostNodes, inst) {
    var def = registry[name];
    if (!def) {
      console.warn("[support] unknown component:", name);
      return;
    }
    var Logic = def.Logic;
    var c = new Logic();
    DCLogic.call(c);
    c.props = props || {};
    if (!c.state) c.state = {};

    var compiled = compileNodes(hostNodes, c);
    c.__update = function () {
      c.__scope = c.renderVals ? c.renderVals() : {};
      compiled.update(c.__scope);
    };
    c.__update();
    if (typeof c.componentDidMount === "function") {
      try {
        c.componentDidMount();
      } catch (e) {
        console.error(e);
      }
    }
    return c;
  }

  function mountImport(node, parentInst) {
    var name = node.getAttribute("name");
    var props = {};
    var attrs = Array.prototype.slice.call(node.attributes);
    for (var i = 0; i < attrs.length; i++) {
      var n = attrs[i].name;
      if (n === "name" || n.indexOf("hint-") === 0) continue;
      props[n] = attrs[i].value;
    }
    var def = registry[name];
    if (!def || def.template == null) {
      console.warn("[support] cannot mount import:", name);
      return;
    }
    var tpl = document.createElement("template");
    tpl.innerHTML = def.template;
    var frag = tpl.content;
    var nodes = Array.prototype.slice.call(frag.childNodes);
    var anchor = document.createComment("dc-import:" + name);
    node.parentNode.replaceChild(anchor, node);
    for (var k = 0; k < nodes.length; k++)
      anchor.parentNode.insertBefore(nodes[k], anchor);
    mountComponent(name, props, nodes, null);
  }

  // Patch event resolution to prefer a node-local scope when present (sc-for items).
  // We do this by wrapping resolve usage in the handler: handlers look at
  // el.__dcLocalScope first via a closure set in compileElement.
  // (Implemented by re-reading inst.__scope; local closures already carry their data,
  // so we additionally consult __dcLocalScope here.)

  // ---- boot ------------------------------------------------------------------
  function boot() {
    var root = document.querySelector("x-dc[data-dc-root]");
    if (!root) {
      console.warn("[support] no root <x-dc data-dc-root> found");
      return;
    }
    var name = root.getAttribute("data-dc-root");
    var nodes = Array.prototype.slice.call(root.childNodes);
    mountComponent(name, {}, nodes, null);
    root.style.visibility = "visible"; // reveal once rendered (see hide guard in <head>)
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
