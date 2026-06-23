/* AI Sakhi — components, page logic and link map */
window.__dcLinks = {"AI Sakhi Home.dc.html":"index.html","AI%20Sakhi%20Home.dc.html":"index.html","About.dc.html":"about.html","LearnAI.dc.html":"learn-ai.html","AITools.dc.html":"ai-tools.html","AIAmbassador.dc.html":"ai-ambassador.html","Impact.dc.html":"impact.html","Resources.dc.html":"resources.html","Events.dc.html":"events.html","Blog.dc.html":"blog.html","Partners.dc.html":"partners.html","Contact.dc.html":"contact.html","Join.dc.html":"join.html"};

__dcComponent("SiteNav", `<header style="position:sticky;top:0;z-index:50;background:rgba(255,255,255,.86);backdrop-filter:blur(14px);border-bottom:1px solid rgba(110,63,243,.10);font-family:Nunito,sans-serif">
  <div class="nv-wrap" style="display:flex;align-items:center;gap:18px;height:74px">
    <a href="AI%20Sakhi%20Home.dc.html" style="display:flex;align-items:center;gap:11px;text-decoration:none;flex:none">
      <span role="img" aria-label="AI Sakhi" style="display:block;flex:none;width:56px;height:48px;border-radius:12px;background-image:url('assets/ai-sakhi-logo.jpeg');background-size:152%;background-position:53% 30%;background-repeat:no-repeat"></span>
      <span style="display:flex;flex-direction:column;line-height:1">
        <span style="font:800 19px/1 Poppins,sans-serif;color:#2A1B4A;letter-spacing:.2px">AI Sakhi</span>
        <span style="font:700 9px/1.4 Nunito,sans-serif;color:#E94D9B;letter-spacing:2px;margin-top:3px">LEARN. LEAD. EMPOWER.</span>
      </span>
    </a>
    <nav class="nv-links" style="margin-left:auto;align-items:center;gap:1px;flex-wrap:nowrap;justify-content:flex-end">
      <sc-for list="{{ links }}" as="l" hint-placeholder-count="8">
        <a href="{{ l.href }}" style="{{ l.style }}">{{ l.label }}</a>
      </sc-for>
    </nav>
    <a href="Join.dc.html" class="nv-cta" style="flex:none;text-decoration:none;font:700 13.5px/1 Poppins,sans-serif;color:#fff;background:linear-gradient(135deg,#6E3FF3,#E94D9B);padding:12px 20px;border-radius:99px;box-shadow:0 8px 22px rgba(110,63,243,.34);transition:transform .2s ease" style-hover="transform:translateY(-2px)">Join Free</a>
    <button class="nv-toggle" onClick="{{ toggle }}" aria-label="Menu" style="align-items:center;justify-content:center;width:46px;height:46px;border-radius:14px;border:1px solid rgba(110,63,243,.16);background:#fff;cursor:pointer;flex-direction:column;gap:5px">
      <span style="width:20px;height:2.4px;border-radius:9px;background:#2A1B4A;display:block"></span>
      <span style="width:20px;height:2.4px;border-radius:9px;background:#2A1B4A;display:block"></span>
      <span style="width:20px;height:2.4px;border-radius:9px;background:#2A1B4A;display:block"></span>
    </button>
  </div>
  <sc-if value="{{ navOpen }}" hint-placeholder-val="{{ false }}">
    <div class="nv-wrap" style="padding-bottom:18px;display:flex;flex-direction:column;gap:2px">
      <sc-for list="{{ links }}" as="l" hint-placeholder-count="6">
        <a href="{{ l.href }}" style="{{ l.mstyle }}">{{ l.label }}</a>
      </sc-for>
      <a href="Join.dc.html" style="text-decoration:none;margin-top:8px;font:700 14px/1 Poppins,sans-serif;color:#fff;background:linear-gradient(135deg,#6E3FF3,#E94D9B);padding:13px 16px;border-radius:12px;text-align:center">Join Free</a>
    </div>
  </sc-if>
</header>`, function (DCLogic) {
class Component extends DCLogic {
  state = { navOpen: false };
  menu = [
    { l: 'Home', h: 'AI%20Sakhi%20Home.dc.html', k: 'home' },
    { l: 'About Us', h: 'About.dc.html', k: 'about' },
    { l: 'Learn AI', h: 'LearnAI.dc.html', k: 'learn' },
    { l: 'AI Tools', h: 'AITools.dc.html', k: 'tools' },
    { l: 'AI Ambassador', h: 'AIAmbassador.dc.html', k: 'ambassador' },
    { l: 'Impact', h: 'Impact.dc.html', k: 'impact' },
    { l: 'Resources', h: 'Resources.dc.html', k: 'resources' },
    { l: 'Events', h: 'Events.dc.html', k: 'events' },
    { l: 'Blog', h: 'Blog.dc.html', k: 'blog' },
    { l: 'Partners', h: 'Partners.dc.html', k: 'partners' },
    { l: 'Contact', h: 'Contact.dc.html', k: 'contact' },
  ];
  renderVals() {
    const active = this.props.active || '';
    const base = 'text-decoration:none;font:600 13px/1 Nunito,sans-serif;padding:7px 8px;border-radius:99px;white-space:nowrap;transition:all .2s ease;';
    const mbase = 'text-decoration:none;font:600 15px/1 Nunito,sans-serif;padding:12px 14px;border-radius:12px;';
    return {
      navOpen: this.state.navOpen,
      toggle: () => this.setState(s => ({ navOpen: !s.navOpen })),
      links: this.menu.map(m => ({
        label: m.l, href: m.h,
        style: base + (m.k === active ? 'color:#6E3FF3;background:rgba(110,63,243,.10)' : 'color:#4A3D66'),
        mstyle: mbase + (m.k === active ? 'color:#6E3FF3;background:rgba(110,63,243,.08)' : 'color:#4A3D66'),
      })),
    };
  }
}
return Component;
});

__dcComponent("SiteFooter", `<footer style="background:#241640;color:#fff;font-family:Nunito,sans-serif">
  <div class="ft-wrap">
    <div class="ft-grid">
      <div>
        <a href="AI%20Sakhi%20Home.dc.html" style="display:flex;align-items:center;gap:11px;text-decoration:none">
          <span role="img" aria-label="AI Sakhi" style="display:block;flex:none;width:54px;height:48px;border-radius:12px;background-color:#fff;background-image:url('assets/ai-sakhi-logo.jpeg');background-size:152%;background-position:53% 30%;background-repeat:no-repeat"></span>
          <span style="font:800 19px/1 Poppins,sans-serif;color:#fff">AI Sakhi</span>
        </a>
        <p style="font:600 14px/1.6 Nunito,sans-serif;color:rgba(255,255,255,.66);max-width:280px;margin:18px 0 0">Making AI simple, practical and accessible for every woman. An initiative by Aakshya Foundation.</p>
        <div style="margin-top:22px">
          <div style="font:700 12px/1 Nunito,sans-serif;color:rgba(255,255,255,.55);letter-spacing:1px;text-transform:uppercase;margin-bottom:10px">Get weekly AI tips</div>
          <div style="display:flex;gap:8px;max-width:300px">
            <input placeholder="Your email" style="flex:1;padding:12px 14px;border-radius:11px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.07);color:#fff;font:600 13.5px Nunito,sans-serif" style-focus="border-color:#E94D9B">
            <button style="border:none;cursor:pointer;font:700 13.5px Poppins,sans-serif;color:#fff;background:linear-gradient(135deg,#6E3FF3,#E94D9B);padding:0 18px;border-radius:11px">Join</button>
          </div>
        </div>
      </div>
      <div>
        <div style="font:700 13px/1 Poppins,sans-serif;color:#fff;margin-bottom:16px">Explore</div>
        <div style="display:flex;flex-direction:column;gap:11px">
          <a href="LearnAI.dc.html" style="text-decoration:none;font:600 14px Nunito,sans-serif;color:rgba(255,255,255,.66)" style-hover="color:#E94D9B">Learn AI</a>
          <a href="AITools.dc.html" style="text-decoration:none;font:600 14px Nunito,sans-serif;color:rgba(255,255,255,.66)" style-hover="color:#E94D9B">AI Tools</a>
          <a href="AIAmbassador.dc.html" style="text-decoration:none;font:600 14px Nunito,sans-serif;color:rgba(255,255,255,.66)" style-hover="color:#E94D9B">Ambassador Program</a>
          <a href="Impact.dc.html" style="text-decoration:none;font:600 14px Nunito,sans-serif;color:rgba(255,255,255,.66)" style-hover="color:#E94D9B">Impact</a>
          <a href="Resources.dc.html" style="text-decoration:none;font:600 14px Nunito,sans-serif;color:rgba(255,255,255,.66)" style-hover="color:#E94D9B">Resources</a>
        </div>
      </div>
      <div>
        <div style="font:700 13px/1 Poppins,sans-serif;color:#fff;margin-bottom:16px">About</div>
        <div style="display:flex;flex-direction:column;gap:11px">
          <a href="About.dc.html" style="text-decoration:none;font:600 14px Nunito,sans-serif;color:rgba(255,255,255,.66)" style-hover="color:#E94D9B">About Us</a>
          <a href="Events.dc.html" style="text-decoration:none;font:600 14px Nunito,sans-serif;color:rgba(255,255,255,.66)" style-hover="color:#E94D9B">Events</a>
          <a href="Blog.dc.html" style="text-decoration:none;font:600 14px Nunito,sans-serif;color:rgba(255,255,255,.66)" style-hover="color:#E94D9B">Blog</a>
          <a href="Partners.dc.html" style="text-decoration:none;font:600 14px Nunito,sans-serif;color:rgba(255,255,255,.66)" style-hover="color:#E94D9B">Partners</a>
          <a href="Contact.dc.html" style="text-decoration:none;font:600 14px Nunito,sans-serif;color:rgba(255,255,255,.66)" style-hover="color:#E94D9B">Contact</a>
        </div>
      </div>
      <div>
        <div style="font:700 13px/1 Poppins,sans-serif;color:#fff;margin-bottom:16px">Contact</div>
        <div style="display:flex;flex-direction:column;gap:12px">
          <a href="Contact.dc.html" style="text-decoration:none;font:600 14px Nunito,sans-serif;color:rgba(255,255,255,.66)" style-hover="color:#E94D9B">aisakhi&#64;aakshya&#46;com</a>
          <a href="https://www.aisakhi.co.in" style="text-decoration:none;font:600 14px Nunito,sans-serif;color:rgba(255,255,255,.66)" style-hover="color:#E94D9B">www.aisakhi.co.in</a>
          <div style="display:flex;gap:10px;margin-top:6px">
            <a href="Contact.dc.html" aria-label="WhatsApp" style="width:38px;height:38px;border-radius:11px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;text-decoration:none" style-hover="background:#1F9E6B"><svg width="19" height="19" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm5.3 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.2-.7s-3.6-3.1-3.7-3.3c-.1-.2-.9-1.2-.9-2.3s.6-1.6.8-1.8c.2-.2.4-.3.6-.3h.4c.2 0 .4 0 .6.5l.7 1.7c.1.2.1.4 0 .5l-.3.5-.3.3c-.1.1-.3.3-.1.5l.8 1.3c.5.7 1 1 1.4 1.2.3.2.5.1.7-.1l.6-.7c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.5.3.1.3.1.6-.1 1.1Z"></path></svg></a>
            <a href="#" aria-label="Instagram" style="width:38px;height:38px;border-radius:11px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;text-decoration:none" style-hover="background:#E94D9B"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17" cy="7" r="1.2" fill="#fff" stroke="none"></circle></svg></a>
            <a href="#" aria-label="Facebook" style="width:38px;height:38px;border-radius:11px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;text-decoration:none" style-hover="background:#2D7FF9"><svg width="19" height="19" viewBox="0 0 24 24" fill="#fff"><path d="M14 9V7c0-.6.4-1 1-1h2V3h-3a4 4 0 0 0-4 4v2H8v3h2v9h3v-9h2.5l.5-3Z"></path></svg></a>
          </div>
        </div>
      </div>
    </div>
    <div style="margin-top:48px;padding:22px 0;border-top:1px solid rgba(255,255,255,.10);display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between">
      <span style="font:600 13px Nunito,sans-serif;color:rgba(255,255,255,.5)">&copy; 2026 AI Sakhi &middot; Aakshya Foundation. All rights reserved.</span>
      <span style="font:700 12px Nunito,sans-serif;color:rgba(255,255,255,.5);letter-spacing:1px">LEARN. LEAD. EMPOWER.</span>
    </div>
  </div>
</footer>`, function (DCLogic) {
class Component extends DCLogic { renderVals() { return {}; } }
return Component;
});

__dcComponent("page_index", null, function (DCLogic) {
class Component extends DCLogic {
  state = {
    navOpen: false,
    factIndex: 0,
    storyIndex: 0,
    journeyOn: false,
    countersDone: false,
    impact: { women: 0, ambassadors: 0, workshops: 0, cities: 0 },
    form: { name: '', location: '', phone: '', occupation: '', why: '' },
    submitted: false,
  };

  menu = ['Home','About Us','Learn AI','AI Tools','AI Ambassador','Impact','Resources','Events','Blog','Partners','Contact'];

  facts = [
    { tag: 'Did you know?', text: 'Voice typing on your phone uses AI — you are already an AI user.' },
    { tag: 'Did you know?', text: 'AI can translate between 100+ languages instantly, right from your phone.' },
    { tag: 'Did you know?', text: 'AI can help you create resumes, presentations and social media content in minutes.' },
    { tag: 'Did you know?', text: 'Asking AI to plan your week or a family meal can save hours every month.' },
  ];

  stories = [
    { name: 'Sunita Devi', role: 'Homemaker → Home Tutor', img: 'https://images.unsplash.com/photo-1607189200597-4d0923ef98c6?fm=jpg&q=75&w=900&auto=format&fit=crop',
      before: 'I had never used my phone for anything beyond calls and WhatsApp.',
      after: 'Now I use AI to build study plans for my children and I tutor other mothers in my lane.' },
    { name: 'Priya Sharma', role: 'Small Shop Owner', img: 'https://images.unsplash.com/photo-1573165850883-9b0e18c44bd2?fm=jpg&q=75&w=900&auto=format&fit=crop',
      before: 'Writing posts and replies for my business felt impossible and took my whole evening.',
      after: 'AI writes my captions and customer replies. My orders have grown and I feel confident online.' },
    { name: 'Lakshmi Rao', role: 'Government School Teacher', img: 'https://images.unsplash.com/photo-1692992193981-d3d92fabd9cb?fm=jpg&q=75&w=900&auto=format&fit=crop',
      before: 'Planning lessons and quizzes used to take my entire weekend, every weekend.',
      after: 'AI helps me create lessons, worksheets and quizzes in minutes — now I have time for my class.' },
  ];

  componentDidMount() {
    this.factTimer = setInterval(() => {
      this.setState(s => ({ factIndex: (s.factIndex + 1) % this.facts.length }));
    }, 4800);
    try {
      this.io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          if (e.target.id === 'impact-band') this.runCounters();
          if (e.target.id === 'journey-band') this.setState({ journeyOn: true });
        });
      }, { threshold: 0.25 });
      const a = document.getElementById('impact-band');
      const b = document.getElementById('journey-band');
      if (a) this.io.observe(a);
      if (b) this.io.observe(b);
    } catch (err) {}
  }
  componentWillUnmount() {
    clearInterval(this.factTimer);
    if (this.io) this.io.disconnect();
  }

  runCounters() {
    if (this.state.countersDone) return;
    this.setState({ countersDone: true });
    const targets = { women: 5240, ambassadors: 340, workshops: 186, cities: 47 };
    const dur = 1700, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      this.setState({ impact: {
        women: Math.round(targets.women * e),
        ambassadors: Math.round(targets.ambassadors * e),
        workshops: Math.round(targets.workshops * e),
        cities: Math.round(targets.cities * e),
      }});
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  setField(k) { return (e) => { const v = e.target.value; this.setState(s => ({ form: Object.assign({}, s.form, { [k]: v }) })); }; }
  submit(e) {
    if (e && e.preventDefault) e.preventDefault();
    const f = this.state.form;
    if (!f.name.trim() || !f.phone.trim()) return;
    this.setState({ submitted: true });
  }

  fmt(n) { return n.toLocaleString('en-US'); }

  renderVals() {
    const idx = this.state.factIndex;
    const on = this.state.journeyOn;
    const node = (i) => `opacity:${on ? 1 : 0};transform:${on ? 'translateY(0) scale(1)' : 'translateY(20px) scale(.92)'};transition:opacity .55s ${i*0.16}s ease, transform .6s cubic-bezier(.2,.85,.25,1) ${i*0.16}s`;
    const dot = (active) => `width:${active?'26px':'9px'};height:9px;border-radius:99px;border:none;cursor:pointer;padding:0;transition:all .35s ease;background:${active ? 'linear-gradient(90deg,#6E3FF3,#E94D9B)' : 'rgba(110,63,243,.22)'}`;
    const st = this.stories[this.state.storyIndex];

    return {
      menu: this.menu,
      navOpen: this.state.navOpen,
      toggleNav: () => this.setState(s => ({ navOpen: !s.navOpen })),

      fact: this.facts[idx],
      nextFact: () => this.setState(s => ({ factIndex: (s.factIndex + 1) % this.facts.length })),
      prevFact: () => this.setState(s => ({ factIndex: (s.factIndex - 1 + this.facts.length) % this.facts.length })),
      factDots: this.facts.map((f, i) => ({ on: () => this.setState({ factIndex: i }), style: dot(i === idx) })),

      nodeA: node(0), nodeB: node(1), nodeC: node(2), nodeD: node(3),
      lineFill: `height:100%;width:${on ? '100%' : '0%'};border-radius:99px;background:linear-gradient(90deg,#6E3FF3,#E94D9B,#2D7FF9);transition:width 1.6s .25s cubic-bezier(.4,0,.2,1)`,

      story: st,
      storyImgBox: `position:absolute;inset:0;background-image:url('${st.img}');background-size:cover;background-position:center 22%`,
      storyNum: (this.state.storyIndex + 1) + ' / ' + this.stories.length,
      nextStory: () => this.setState(s => ({ storyIndex: (s.storyIndex + 1) % this.stories.length })),
      prevStory: () => this.setState(s => ({ storyIndex: (s.storyIndex - 1 + this.stories.length) % this.stories.length })),
      storyDots: this.stories.map((s2, i) => ({ on: () => this.setState({ storyIndex: i }), style: dot(i === this.state.storyIndex) })),

      iWomen: this.fmt(this.state.impact.women) + '+',
      iAmb: this.fmt(this.state.impact.ambassadors) + '+',
      iWork: this.fmt(this.state.impact.workshops) + '+',
      iCities: this.fmt(this.state.impact.cities) + '+',

      form: this.state.form,
      onName: this.setField('name'),
      onLocation: this.setField('location'),
      onPhone: this.setField('phone'),
      onOccupation: this.setField('occupation'),
      onWhy: this.setField('why'),
      submit: (e) => this.submit(e),
      submitted: this.state.submitted,
      notSubmitted: !this.state.submitted,
    };
  }
}
return Component;
});

__dcComponent("page_about", null, function (DCLogic) {
class Component extends DCLogic { renderVals() { return {}; } }
return Component;
});

__dcComponent("page_learn_ai", null, function (DCLogic) {
class Component extends DCLogic {
  state = { done: {} };
  modules = [
    { n: '01', title: 'What is AI?', desc: 'The big idea in plain words — and why it already lives in your phone.', mins: '8 min', c: '#2D7FF9' },
    { n: '02', title: 'AI in Daily Life', desc: 'Maps, voice typing, translation, recommendations — spot the AI around you.', mins: '10 min', c: '#6E3FF3' },
    { n: '03', title: 'Using ChatGPT', desc: 'Your first real conversation with AI: asking, refining and trusting the answers.', mins: '12 min', c: '#9B4BD6' },
    { n: '04', title: 'AI for Education', desc: 'Study plans, explanations and quizzes — for you or for your children.', mins: '11 min', c: '#E94D9B' },
    { n: '05', title: 'AI for Business', desc: 'Captions, replies, posters and pricing help for your shop or side income.', mins: '12 min', c: '#1F9E6B' },
    { n: '06', title: 'AI for Creativity', desc: 'Make images, greetings and simple designs — no design skills needed.', mins: '10 min', c: '#F0735B' },
    { n: '07', title: 'AI Safety', desc: 'Stay private, spot mistakes and use AI honestly and responsibly.', mins: '9 min', c: '#2D7FF9' },
  ];
  renderVals() {
    const done = this.state.done;
    const count = Object.values(done).filter(Boolean).length;
    const pct = Math.round((count / this.modules.length) * 100);
    return {
      progressLabel: count + ' of ' + this.modules.length + ' lessons',
      progressStyle: `height:100%;width:${pct}%;border-radius:99px;background:linear-gradient(90deg,#6E3FF3,#E94D9B);transition:width .5s ease`,
      mods: this.modules.map((m, i) => {
        const isDone = !!done[i];
        return {
          n: m.n, title: m.title, desc: m.desc, mins: m.mins,
          toggle: () => this.setState(s => ({ done: Object.assign({}, s.done, { [i]: !s.done[i] }) })),
          cardStyle: `display:flex;flex-direction:column;border-radius:22px;padding:26px 24px;background:${isDone ? 'linear-gradient(180deg,#F3FBF6,#FBFDFC)' : '#FBF9FF'};border:1.5px solid ${isDone ? 'rgba(31,158,107,.35)' : 'rgba(110,63,243,.10)'};transition:all .25s ease`,
          numStyle: `width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font:800 20px/1 Poppins,sans-serif;color:#fff;background:linear-gradient(135deg,${m.c},#6E3FF3)`,
          tickStyle: `width:34px;height:34px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;border:2px solid ${isDone ? '#1F9E6B' : 'rgba(110,63,243,.22)'};background:${isDone ? '#1F9E6B' : '#fff'};color:${isDone ? '#fff' : 'rgba(110,63,243,.3)'};transition:all .25s ease`,
          btnStyle: 'text-decoration:none;font:700 13.5px/1 Poppins,sans-serif;color:#6E3FF3;background:#fff;border:1.5px solid rgba(110,63,243,.24);padding:11px 16px;border-radius:99px',
        };
      }),
    };
  }
}
return Component;
});

__dcComponent("page_ai_tools", null, function (DCLogic) {
class Component extends DCLogic {
  state = { cat: 'All' };
  catList = ['All', 'Productivity', 'Writing', 'Design', 'Translation', 'Video'];
  catColor = { Productivity: '#2D7FF9', Writing: '#6E3FF3', Design: '#E94D9B', Translation: '#1F9E6B', Video: '#F0735B' };
  tools = [
    { name: 'ChatGPT', cat: 'Productivity', what: 'Ask anything, draft messages, get explanations and ideas in seconds.', who: 'Everyone — your all-purpose AI helper.', url: 'https://chat.openai.com' },
    { name: 'Google Gemini', cat: 'Writing', what: 'Write, summarise and improve text, with answers from across the web.', who: 'Students, job-seekers and writers.', url: 'https://gemini.google.com' },
    { name: 'Microsoft Copilot', cat: 'Productivity', what: 'A free AI assistant for writing, planning and quick research.', who: 'Office work and everyday tasks.', url: 'https://copilot.microsoft.com' },
    { name: 'Canva Magic Studio', cat: 'Design', what: 'Make posters, social posts and cards with AI — no design skills needed.', who: 'Small businesses and creators.', url: 'https://www.canva.com' },
    { name: 'Adobe Express', cat: 'Design', what: 'Quick flyers, logos and edits with AI templates, free to start.', who: 'Shops, events and personal projects.', url: 'https://www.adobe.com/express/' },
    { name: 'Grammarly', cat: 'Writing', what: 'Fixes grammar and tone so your English reads clear and confident.', who: 'Emails, applications and posts.', url: 'https://www.grammarly.com' },
    { name: 'Google Translate', cat: 'Translation', what: 'Translate text, voice and even signboards between 100+ languages.', who: 'Daily communication and travel.', url: 'https://translate.google.com' },
    { name: 'Google Lens', cat: 'Translation', what: 'Point your camera to translate text or identify things instantly.', who: 'Reading and learning on the go.', url: 'https://lens.google' },
    { name: 'CapCut AI', cat: 'Video', what: 'Edit videos, add captions and effects for Reels and YouTube.', who: 'Creators and small businesses.', url: 'https://www.capcut.com' },
  ];
  renderVals() {
    const active = this.state.cat;
    const list = active === 'All' ? this.tools : this.tools.filter(t => t.cat === active);
    return {
      cats: this.catList.map(c => ({
        label: c,
        on: () => this.setState({ cat: c }),
        style: `border:none;cursor:pointer;font:700 13.5px/1 Poppins,sans-serif;padding:11px 18px;border-radius:99px;transition:all .2s ease;${active === c ? 'background:linear-gradient(135deg,#6E3FF3,#E94D9B);color:#fff;box-shadow:0 8px 20px rgba(110,63,243,.28)' : 'background:#F4F0FF;color:#5B5170'}`,
      })),
      tools: list.map(t => {
        const col = this.catColor[t.cat] || '#6E3FF3';
        return {
          name: t.name, cat: t.cat, what: t.what, who: t.who, url: t.url, initial: t.name.charAt(0),
          iconStyle: `width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font:800 24px/1 Poppins,sans-serif;color:#fff;background:linear-gradient(135deg,${col},#6E3FF3)`,
          tagStyle: `font:700 11px/1 Nunito,sans-serif;letter-spacing:.5px;text-transform:uppercase;color:${col};background:${col}1A;padding:7px 12px;border-radius:99px`,
          btnStyle: `margin-top:auto;text-align:center;text-decoration:none;font:700 13.5px/1 Poppins,sans-serif;color:#fff;background:linear-gradient(135deg,${col},#6E3FF3);padding:13px 16px;border-radius:12px`,
        };
      }),
    };
  }
}
return Component;
});

__dcComponent("page_ai_ambassador", null, function (DCLogic) {
class Component extends DCLogic {
  state = { form: { name: '', location: '', phone: '', occupation: '', why: '' }, submitted: false };
  setField(k) { return (e) => { const v = e.target.value; this.setState(s => ({ form: Object.assign({}, s.form, { [k]: v }) })); }; }
  submit(e) {
    if (e && e.preventDefault) e.preventDefault();
    const f = this.state.form;
    if (!f.name.trim() || !f.phone.trim()) return;
    this.setState({ submitted: true });
  }
  renderVals() {
    return {
      form: this.state.form,
      onName: this.setField('name'),
      onLocation: this.setField('location'),
      onPhone: this.setField('phone'),
      onOccupation: this.setField('occupation'),
      onWhy: this.setField('why'),
      submit: (e) => this.submit(e),
      submitted: this.state.submitted,
      notSubmitted: !this.state.submitted,
    };
  }
}
return Component;
});

__dcComponent("page_impact", null, function (DCLogic) {
class Component extends DCLogic {
  state = { impact: { women: 0, amb: 0, work: 0, cities: 0, states: 0, lang: 0, partners: 0, sat: 0 }, on: false, chart: false };
  targets = { women: 5240, amb: 340, work: 186, cities: 47, states: 18, lang: 9, partners: 24, sat: 96 };
  barData = [
    { year: '2022', value: 420 },
    { year: '2023', value: 1180 },
    { year: '2024', value: 2450 },
    { year: '2025', value: 3920 },
    { year: '2026', value: 5240 },
  ];
  componentDidMount() {
    try {
      this.io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          if (e.target.id === 'impact-band') this.runCounters();
          if (e.target.id === 'chart-band') this.setState({ chart: true });
        });
      }, { threshold: 0.25 });
      const a = document.getElementById('impact-band');
      const b = document.getElementById('chart-band');
      if (a) this.io.observe(a);
      if (b) this.io.observe(b);
    } catch (err) {}
  }
  componentWillUnmount() { if (this.io) this.io.disconnect(); }
  runCounters() {
    if (this.state.on) return;
    this.setState({ on: true });
    const T = this.targets, dur = 1800, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      const o = {};
      Object.keys(T).forEach(k => o[k] = Math.round(T[k] * e));
      this.setState({ impact: o });
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  fmt(n) { return n.toLocaleString('en-US'); }
  renderVals() {
    const I = this.state.impact, on = this.state.chart;
    const max = Math.max.apply(null, this.barData.map(b => b.value));
    return {
      iWomen: this.fmt(I.women) + '+', iAmb: this.fmt(I.amb) + '+', iWork: this.fmt(I.work) + '+', iCities: this.fmt(I.cities) + '+',
      iStates: I.states + '+', iLang: I.lang, iPartners: I.partners + '+', iSat: I.sat + '%',
      bars: this.barData.map((b, i) => ({
        year: b.year, label: this.fmt(b.value),
        style: `width:100%;max-width:64px;border-radius:12px 12px 4px 4px;background:linear-gradient(180deg,#6E3FF3,#E94D9B);height:${on ? Math.round((b.value / max) * 200) : 0}px;transition:height .9s cubic-bezier(.3,.8,.3,1) ${i * 0.12}s`,
      })),
    };
  }
}
return Component;
});

__dcComponent("page_resources", null, function (DCLogic) {
class Component extends DCLogic {
  items = [
    { title: 'AI Beginner Guide', desc: 'Your gentle first step into AI — what it is, where you use it, and how to start.', meta: 'PDF · 1.8 MB', c: '#2D7FF9' },
    { title: 'Prompt Book: 50 Prompts for Women', desc: 'Fifty ready-to-use prompts for home, study, work and everyday life.', meta: 'PDF · 2.4 MB', c: '#6E3FF3' },
    { title: 'AI Safety Guide', desc: 'Stay private and safe online — simple rules for using AI with confidence.', meta: 'PDF · 1.2 MB', c: '#1F9E6B' },
    { title: 'Business Prompt Pack', desc: 'Captions, replies, pricing and poster ideas for your shop or side income.', meta: 'PDF · 2.0 MB', c: '#E94D9B' },
    { title: 'Teacher Prompt Pack', desc: 'Lesson plans, worksheets and quiz ideas to save hours every week.', meta: 'PDF · 1.9 MB', c: '#9B4BD6' },
    { title: 'Parent Prompt Pack', desc: 'Help with homework, study plans and screen-time, the smart way.', meta: 'PDF · 1.6 MB', c: '#F0735B' },
  ];
  renderVals() {
    return {
      items: this.items.map(r => ({
        title: r.title, desc: r.desc, meta: r.meta,
        iconStyle: `width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,${r.c},#6E3FF3)`,
        btnStyle: `margin-top:auto;text-align:center;text-decoration:none;font:700 13.5px/1 Poppins,sans-serif;color:#fff;background:linear-gradient(135deg,${r.c},#6E3FF3);padding:13px 16px;border-radius:12px`,
      })),
    };
  }
}
return Component;
});

__dcComponent("page_events", null, function (DCLogic) {
class Component extends DCLogic {
  state = { filter: 'All' };
  filterList = ['All', 'Online', 'Offline', 'Beginner', 'Advanced'];
  events = [
    { day: '12', mon: 'JUL', title: 'AI Basics for Beginners', place: 'Live on Zoom · 5:00 PM IST · Hindi & English', mode: 'Online', level: 'Beginner', c: '#2D7FF9' },
    { day: '19', mon: 'JUL', title: 'Smartphone AI Workshop', place: 'Community Hall · Jaipur, Rajasthan', mode: 'Offline', level: 'Beginner', c: '#E94D9B' },
    { day: '26', mon: 'JUL', title: 'AI for Small Business', place: 'Live on Zoom · 6:00 PM IST', mode: 'Online', level: 'Advanced', c: '#1F9E6B' },
    { day: '02', mon: 'AUG', title: 'Become an AI Ambassador', place: 'Live webinar · 6:30 PM IST · Q&A included', mode: 'Online', level: 'Advanced', c: '#6E3FF3' },
    { day: '09', mon: 'AUG', title: 'AI for Teachers', place: 'Govt. Girls School · Lucknow, UP', mode: 'Offline', level: 'Beginner', c: '#9B4BD6' },
    { day: '16', mon: 'AUG', title: 'Advanced Prompting Lab', place: 'Live on Zoom · 5:30 PM IST', mode: 'Online', level: 'Advanced', c: '#F0735B' },
  ];
  renderVals() {
    const f = this.state.filter;
    const list = f === 'All' ? this.events : this.events.filter(e => e.mode === f || e.level === f);
    const tag = (txt, col, solid) => `font:700 10px/1 Nunito,sans-serif;letter-spacing:.5px;text-transform:uppercase;padding:6px 10px;border-radius:99px;${solid ? `color:${col};background:${col}1A` : `color:${col};background:${col}14`}`;
    return {
      filters: this.filterList.map(c => ({
        label: c, on: () => this.setState({ filter: c }),
        style: `border:none;cursor:pointer;font:700 13.5px/1 Poppins,sans-serif;padding:11px 18px;border-radius:99px;transition:all .2s ease;${f === c ? 'background:linear-gradient(135deg,#6E3FF3,#E94D9B);color:#fff;box-shadow:0 8px 20px rgba(110,63,243,.28)' : 'background:#F4F0FF;color:#5B5170'}`,
      })),
      events: list.map(e => ({
        day: e.day, mon: e.mon, title: e.title, place: e.place, mode: e.mode, level: e.level,
        dateStyle: `width:62px;height:62px;border-radius:16px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,${e.c},#6E3FF3)`,
        modeStyle: tag(e.mode, e.mode === 'Online' ? '#2D7FF9' : '#E94D9B', true),
        lvlStyle: tag(e.level, '#8A7FA6', false),
      })),
      empty: list.length === 0,
    };
  }
}
return Component;
});

__dcComponent("page_blog", null, function (DCLogic) {
class Component extends DCLogic {
  state = { cat: 'All' };
  catList = ['All', 'AI Basics', 'Women & Technology', 'Digital Skills', 'Career Growth', 'Entrepreneurship', 'Success Stories'];
  catColor = { 'AI Basics': '#2D7FF9', 'Women & Technology': '#6E3FF3', 'Digital Skills': '#1F9E6B', 'Career Growth': '#9B4BD6', 'Entrepreneurship': '#E94D9B', 'Success Stories': '#F0735B' };
  posts = [
    { title: 'What is AI? A 2-minute explainer', cat: 'AI Basics', excerpt: 'No jargon — just the simplest possible answer, with examples from your own phone.', read: '2 min', img: 'photo-1479936343636-73cdc5aae0c3' },
    { title: 'Can AI really help homemakers?', cat: 'Women & Technology', excerpt: 'Meal plans, budgets, study help and more — yes, and here is exactly how.', read: '4 min', img: 'photo-1607189200597-4d0923ef98c6' },
    { title: '5 AI tools every teacher should know', cat: 'Digital Skills', excerpt: 'Save hours on lessons, worksheets and quizzes with these free tools.', read: '5 min', img: 'photo-1692992193981-d3d92fabd9cb' },
    { title: 'How women entrepreneurs can use AI', cat: 'Entrepreneurship', excerpt: 'From captions to customer replies — grow your small business with AI.', read: '6 min', img: 'photo-1573165850883-9b0e18c44bd2' },
    { title: 'Write your first resume with AI', cat: 'Career Growth', excerpt: 'A step-by-step way to turn your experience into a confident resume.', read: '4 min', img: 'photo-1660067262025-271603ac1283' },
    { title: 'From WhatsApp to ChatGPT: your first leap', cat: 'AI Basics', excerpt: 'If you can send a message, you can talk to AI. Here is your gentle start.', read: '3 min', img: 'photo-1587538018365-2a1f8b544c08' },
    { title: 'Selling online? Let AI write your posts', cat: 'Entrepreneurship', excerpt: 'Three prompts that turn a blank screen into ready-to-post captions.', read: '4 min', img: 'photo-1628620835051-8f40f48c928d' },
    { title: "Sunita's story: tutoring with AI", cat: 'Success Stories', excerpt: 'How one homemaker went from never typing to teaching her whole lane.', read: '5 min', img: 'flagged/photo-1577604981316-298e453a19dd' },
    { title: 'Staying safe while using AI', cat: 'Digital Skills', excerpt: 'Simple habits to protect your privacy and spot mistakes in AI answers.', read: '4 min', img: 'photo-1479936343636-73cdc5aae0c3' },
  ];
  renderVals() {
    const active = this.state.cat;
    const list = active === 'All' ? this.posts : this.posts.filter(p => p.cat === active);
    return {
      cats: this.catList.map(c => ({
        label: c, on: () => this.setState({ cat: c }),
        style: `border:none;cursor:pointer;font:700 13px/1 Poppins,sans-serif;padding:10px 16px;border-radius:99px;transition:all .2s ease;${active === c ? 'background:linear-gradient(135deg,#6E3FF3,#E94D9B);color:#fff;box-shadow:0 8px 20px rgba(110,63,243,.26)' : 'background:#F4F0FF;color:#5B5170'}`,
      })),
      posts: list.map(p => {
        const col = this.catColor[p.cat] || '#6E3FF3';
        return {
          title: p.title, cat: p.cat, excerpt: p.excerpt, read: p.read,
          thumbStyle: `position:relative;height:170px;background-image:url('https://images.unsplash.com/${p.img}?fm=jpg&q=72&w=600&auto=format&fit=crop');background-size:cover;background-position:center 25%`,
          tagStyle: `position:absolute;left:14px;bottom:14px;font:700 10.5px/1 Nunito,sans-serif;letter-spacing:.5px;text-transform:uppercase;color:#fff;background:${col};padding:7px 12px;border-radius:99px;box-shadow:0 4px 12px rgba(0,0,0,.18)`,
        };
      }),
    };
  }
}
return Component;
});

__dcComponent("page_partners", null, function (DCLogic) {
class Component extends DCLogic { renderVals() { return {}; } }
return Component;
});

__dcComponent("page_contact", null, function (DCLogic) {
class Component extends DCLogic {
  state = { form: { name: '', email: '', phone: '', message: '' }, submitted: false };
  setField(k) { return (e) => { const v = e.target.value; this.setState(s => ({ form: Object.assign({}, s.form, { [k]: v }) })); }; }
  submit(e) {
    if (e && e.preventDefault) e.preventDefault();
    const f = this.state.form;
    if (!f.name.trim() || !f.message.trim()) return;
    this.setState({ submitted: true });
  }
  renderVals() {
    return {
      form: this.state.form,
      onName: this.setField('name'),
      onEmail: this.setField('email'),
      onPhone: this.setField('phone'),
      onMessage: this.setField('message'),
      submit: (e) => this.submit(e),
      submitted: this.state.submitted,
      notSubmitted: !this.state.submitted,
    };
  }
}
return Component;
});

__dcComponent("page_join", null, function (DCLogic) {
class Component extends DCLogic { renderVals() { return {}; } }
return Component;
});
