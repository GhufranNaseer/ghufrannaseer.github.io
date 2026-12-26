/* ==========================================================
   Muhammad Ghufran Studio, 3D & Brand UI/UX Interactions
   EmailJS + WhatsApp (+92 321 8283392) + Studio Sound Visualizer
   ========================================================== */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const EMAILJS_CONFIG = {
    SERVICE_ID: 'service_53j7hqq',
    TEMPLATE_CONTACT_ID: 'template_x59a079',
    TEMPLATE_AUTOREPLY_ID: 'template_jiuuei9',
    PUBLIC_KEY: 'LWPy0M60E6P9nACN0'
  };

  requestAnimationFrame(() => document.documentElement.classList.add('is-loaded'));
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  const ft = $('#footTime');
  if (ft) {
    const tick = () => {
      ft.textContent = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', hour: 'numeric', minute: '2-digit' }).format(new Date()) + ' PKT (GMT+5)';
    };
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- images: fade in when ready ---------- */
  $$('.card figure, .about__photo').forEach((box) => {
    const img = $('img', box); if (!img) return;
    const done = () => box.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
  });

  /* ---------- nav ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const burger = $('#burger'), menu = $('#mobileMenu');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open; document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 1080 && !menu.hidden) setMenu(false); });

  /* ---------- marquee pause toggle ---------- */
  const mqBtn = $('#marqueeToggle'), mqBox = $('.marquee');
  if (mqBtn && mqBox) {
    mqBtn.addEventListener('click', () => {
      const paused = mqBox.classList.toggle('is-paused');
      mqBtn.textContent = paused ? 'Play' : 'Pause';
      mqBtn.setAttribute('aria-label', paused ? 'Play scrolling services banner' : 'Pause scrolling services banner');
    });
  }

  /* ---------- reveal ---------- */
  const revealTargets = ['.section__head', '.card', '.svc__item', '.industries', '.step', '.gig', '.fiverr__foot', '.sound__copy', '.player', '.about__photo', '.about__copy', '.faq__item', '.brief', '.direct'];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  revealTargets.forEach((sel) => $$(sel).forEach((el, i) => {
    el.setAttribute('data-reveal', '');
    el.style.transitionDelay = (Math.min(i % 4, 3) * 0.07) + 's';
    io.observe(el);
  }));

  /* ---------- card tilt ---------- */
  if (!reduce && matchMedia('(hover: hover)').matches) {
    $$('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, yy = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1200px) rotateY(${x * 4}deg) rotateX(${-yy * 4}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------- preselect chip from package buttons ---------- */
  $$('[data-select-chip]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const val = btn.getAttribute('data-select-chip');
      const contact = $('#contact');
      const multi = $('[data-multi]', $('#brief'));
      if (multi && val) {
        $$('.chip', multi).forEach((c) => {
          if (c.dataset.val === val) c.setAttribute('aria-pressed', 'true');
        });
      }
      if (contact) contact.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      setTimeout(() => { const n = $('#briefName'); if (n) n.focus({ preventScroll: true }); }, 500);
    });
  });

  /* ---------- brief form (EmailJS + WhatsApp +92 321 8283392) ---------- */
  $$('.chips').forEach((group) => {
    const single = group.hasAttribute('data-single');
    $$('.chip', group).forEach((chip) => {
      chip.setAttribute('aria-pressed', 'false');
      chip.addEventListener('click', () => {
        const on = chip.getAttribute('aria-pressed') !== 'true';
        if (single) $$('.chip', group).forEach((c) => c.setAttribute('aria-pressed', 'false'));
        chip.setAttribute('aria-pressed', String(on));
      });
    });
  });

  const form = $('#brief'), err = $('#briefErr'), sent = $('#sent');
  if (form) {
    $$('input:not(.hp), textarea', form).forEach((el) => {
      if (!el.hasAttribute('aria-invalid')) el.setAttribute('aria-invalid', 'false');
    });

    if (typeof window.emailjs !== 'undefined' && EMAILJS_CONFIG.PUBLIC_KEY) {
      try { window.emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY); } catch (_) {}
    }

    let via = 'email';
    $$('button[type="submit"]', form).forEach((b) => b.addEventListener('click', () => { via = b.dataset.via || 'email'; }));
    const say = (html, ok) => { err.style.color = ok ? 'var(--gold-2)' : ''; err.innerHTML = html; };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const mode = via; via = 'email';
      if (form._honey && form._honey.value) return;

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const company = form.biz.value.trim() || 'Not specified';
      const msg = form.msg.value.trim();
      const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      form.name.setAttribute('aria-invalid', String(name.length < 2));
      form.email.setAttribute('aria-invalid', String(mode === 'email' && !okEmail));
      if (name.length < 2 || (mode === 'email' && !okEmail)) {
        say(name.length < 2 ? 'Please enter your name so I know who to reply to.' : 'Please enter a valid email address (e.g., you@brand.com).');
        (name.length < 2 ? form.name : form.email).focus();
        return;
      }

      const picked = (sel) => $$(sel + ' .chip[aria-pressed="true"]', form).map((c) => c.dataset.val || c.textContent.trim());
      const projectType = picked('[data-multi]').join(', ') || '3D / Brand UI-UX Website';
      const budget = picked('[data-budget]')[0] || 'Flexible / To be scoped';
      const timeline = picked('[data-timeline]')[0] || 'Standard (2–4 weeks)';

      if (mode === 'wa') {
        const text = [
          `Hi Muhammad Ghufran, I'm *${name}* (via your 3D & UI/UX Studio).`,
          '',
          `*Project Type:* ${projectType}`,
          `*Estimated Budget:* ${budget}`,
          `*Expected Timeline:* ${timeline}`,
          company !== 'Not specified' ? `*Brand / Website:* ${company}` : false,
          email ? `*Email:* ${email}` : false,
          '',
          `*Project Details:*`,
          msg || 'I explored your 3D & UI/UX Studio and would like to discuss a website for our brand.'
        ].filter((l) => l !== false).join('\n');
        window.open('https://wa.me/923218283392?text=' + encodeURIComponent(text), '_blank', 'noopener');
        say('WhatsApp is opening with your brief, just press send.', true);
        return;
      }

      const btn = $('button[data-via="email"]', form);
      btn.disabled = true; btn.classList.add('is-busy'); $('.btn__label', btn).textContent = 'Sending';
      say('');

      const cleanType = projectType.split(',')[0].replace(/\s*\/\s*/g, ' & ');
      const cleanBudget = budget.replace(/\s*\/\s*/g, ' or ');
      const subject = `[3D and UI UX Studio] ${cleanType} (${cleanBudget}) from ${name}`;
      const compiledMessage = [
        `Division: 3D & Brand UI/UX Studio`,
        `Project Type: ${projectType}`,
        `Estimated Budget: ${budget}`,
        `Expected Timeline: ${timeline}`,
        `Company / Business: ${company}`,
        '',
        'Project Description:',
        msg || 'Not provided'
      ].join('\n');

      const templateParams = {
        name,
        email,
        company,
        project_type: projectType,
        budget,
        timeline,
        project_description: msg || 'Not provided',
        user_name: name,
        user_email: email,
        from_name: name,
        from_email: email,
        reply_to: email,
        subject,
        message: compiledMessage,
        time: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
      };

      try {
        if (typeof window.emailjs === 'undefined') throw new Error('EmailJS unavailable');
        window.emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
        await window.emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_CONTACT_ID, templateParams, EMAILJS_CONFIG.PUBLIC_KEY);
        if (EMAILJS_CONFIG.TEMPLATE_AUTOREPLY_ID) {
          window.emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_AUTOREPLY_ID, templateParams, EMAILJS_CONFIG.PUBLIC_KEY).catch(() => {});
        }
        form.hidden = true; sent.hidden = false; sent.focus();
        sent.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      } catch (ex) {
        const mail = 'mailto:me.ghufrannaseer@gmail.com?subject=' + encodeURIComponent(subject) +
          '&body=' + encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${compiledMessage}`);
        say(`Automated delivery could not complete right now. Please <a href="${mail}">send via Email</a> or click <strong>Send on WhatsApp</strong>. Your brief is preserved.`);
      } finally {
        btn.disabled = false; btn.classList.remove('is-busy'); $('.btn__label', btn).textContent = 'Send project brief';
      }
    });
  }

  /* ---------- studio sound UI ---------- */
  const M = window.StudioMusic;
  if (!M) return;
  const player = $('#player'), sound = $('#sound'), pill = $('#soundPill'), pillTxt = $('.sound-pill__txt', pill);
  const tracks = $$('.track'), playBtn = $('#playBtn'), nowTitle = $('#nowTitle'), nowTime = $('#nowTime');
  if (!player || !sound || !pill || !playBtn) return;

  const sync = ({ playing, current, title }) => {
    sound.classList.toggle('is-playing', playing);
    pill.setAttribute('aria-pressed', String(playing));
    pill.setAttribute('aria-label', playing ? 'Pause studio music' : 'Play studio music');
    if (pillTxt) pillTxt.textContent = playing ? title : 'Sound off';
    playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    if (nowTitle) nowTitle.textContent = title;
    tracks.forEach((t, i) => { t.classList.toggle('is-active', i === current); t.setAttribute('aria-pressed', String(i === current && playing)); });
  };
  M.on(sync); sync({ playing: false, current: 0, title: M.tracks[0].title });
  playBtn.addEventListener('click', () => M.toggle());
  pill.addEventListener('click', () => M.toggle());
  $('#nextBtn').addEventListener('click', () => M.next());
  $('#prevBtn').addEventListener('click', () => M.prev());
  $('#vol').addEventListener('input', (e) => M.setVolume(+e.target.value));
  tracks.forEach((t) => t.addEventListener('click', () => {
    const i = +t.dataset.track;
    if (M.playing && M.current === i) M.pause(); else M.play(i);
  }));

  const cv = $('#viz'), g = cv.getContext('2d');
  let freq = null, visible = false, raf = 0, phase = 0;
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(draw); }).observe(player);
  function size() {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
  }
  size(); addEventListener('resize', size);
  function draw() {
    raf = 0; if (!visible) return;
    const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2 - H * 0.07, R = Math.min(W, H) * 0.2;
    g.clearRect(0, 0, W, H);
    const an = M.analyser;
    if (an && M.playing) { if (!freq) freq = new Uint8Array(an.frequencyBinCount); an.getByteFrequencyData(freq); }
    const N = 96, lvl = window.__audioLevel || 0;
    phase += reduce ? 0 : 0.006 + lvl * 0.02;
    const grad = g.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * (2.2 + lvl * 1.4));
    grad.addColorStop(0, `rgba(212,176,122,${0.16 + lvl * 0.3})`); grad.addColorStop(1, 'rgba(212,176,122,0)');
    g.fillStyle = grad; g.beginPath(); g.arc(cx, cy, R * (2.2 + lvl * 1.4), 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(212,176,122,.18)'; g.lineWidth = 1 * (devicePixelRatio || 1);
    [1.25, 1.9, 2.6].forEach((k, i) => { g.beginPath(); g.arc(cx, cy, R * k * (1 + lvl * 0.05 * (i + 1)), 0, Math.PI * 2); g.stroke(); });
    g.lineCap = 'round'; g.lineWidth = Math.max(2, R * 0.03);
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 + phase;
      let v;
      if (freq && M.playing) { const idx = Math.floor(Math.pow((i < N / 2 ? i : N - i) / (N / 2), 1.6) * freq.length * 0.55); v = freq[idx] / 255; }
      else v = 0.08 + 0.05 * Math.sin(i * 0.5 + phase * 6);
      const r0 = R * 1.32, r1 = r0 + R * (0.06 + v * 1.05);
      const alpha = 0.35 + v * 0.65;
      g.strokeStyle = `rgba(${241 - v * 30},${217 - v * 40},${168 - v * 60},${alpha})`;
      g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.stroke();
    }
    const t = M.elapsed(); nowTime.textContent = `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    raf = requestAnimationFrame(draw);
  }
})();
