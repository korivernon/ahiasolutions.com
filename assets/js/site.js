/* Renders every Ahïa Solutions page from data/site.json.
   Each page sets <body data-page="home|about|services|contact">. */
(function () {
  'use strict';
  const K = window.KSV, A = window.ART;
  const { esc, md, inline, safeUrl, isExternal } = K;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];

  const PAGE = document.body.dataset.page || 'home';
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const API = LOCAL ? 'http://127.0.0.1:1291/contact' : 'https://forms.ahiasolutions.com/contact';
  const NAV = [['index.html', 'Home', 'home'], ['services.html', 'Services', 'services'], ['about.html', 'About', 'about']];
  const NEEDS = [['website', 'A website'], ['data', 'Data and reports'], ['automation', 'Automation'], ['other', 'Something else']];
  const NEED_OF = { laptop: 'website', chart: 'data', code: 'automation', gear: 'automation' };

  const vis = l => (l || []).filter(x => x && !x.hidden);
  const ext = u => (isExternal(u) ? ' target="_blank" rel="noopener"' : '');
  const pen = path => K.isAdmin() ? '<a class="edit-pen" href="admin/#' + esc(path) + '" title="Edit in admin">✎</a>' : '';
  const btn = (href, label, cls) => '<a class="btn ' + (cls || '') + '" href="' + esc(safeUrl(href)) + '"' + ext(href) + '>' + esc(label) + '</a>';

  // A still picture until it's tapped, so YouTube loads only for people who want the video.
  function video(src, title) {
    const m = /^https:\/\/(?:www\.)?youtube(?:-nocookie)?\.com\/embed\/([\w-]{6,20})/.exec(src || '');
    if (!m) return '';
    return '<button class="video" type="button" data-video="' + esc(m[1]) + '" data-title="' + esc(title) + '"><img src="https://i.ytimg.com/vi/' + esc(m[1]) + '/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">' +
      '<span class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>' + esc(title) + '</span></button>';
  }

  function header(d) {
    return '<header class="nav"><div class="wrap nav-inner">' +
      '<a class="brand" href="index.html"><img src="img/wordmark.png" alt="' + esc(d.brand.name) + '" width="447" height="67"></a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Menu"><span></span><span></span><span></span></button>' +
      '<nav class="nav-menu" id="nav-menu" aria-label="Main">' +
        NAV.map(n => '<a class="nav-link" href="' + n[0] + '"' + (PAGE === n[2] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>').join('') +
        '<a class="btn nav-cta" href="contact.html"' + (PAGE === 'contact' ? ' aria-current="page"' : '') + '>Contact us</a>' +
      '</nav></div></header>';
  }

  function footer(d) {
    return '<footer class="footer"><div class="cloth"></div><div class="wrap foot-inner">' +
      '<div><p class="foot-name">' + esc(d.brand.name) + '</p><p>' + inline(d.brand.footerTagline || '') + '</p></div>' +
      '<nav class="foot-links" aria-label="Footer">' + NAV.concat([['contact.html', 'Contact']]).map(n => '<a href="' + n[0] + '">' + n[1] + '</a>').join('') +
        vis(d.links).map(l => '<a href="' + esc(safeUrl(l.url)) + '"' + ext(l.url) + '>' + esc(l.label) + '</a>').join('') + '</nav>' +
      '<p class="copyright">© ' + new Date().getFullYear() + ' ' + esc(d.brand.legalName || d.brand.name) + '</p></div></footer>';
  }

  function cta(d) {
    const c = d.cta || {};
    return '<section class="cta" data-edit="home">' + pen('home') + '<div class="wrap cta-inner"><div><h2>' + esc(c.title || 'Tell us what you need') + '</h2>' + md(c.text) + '</div>' +
      btn('contact.html', c.button || 'Contact us', 'btn-light') + '</div></section>';
  }

  function home(d) {
    const h = d.home, m = d.mission || {}, list = vis(d.services), w = vis(d.work), v = video(h.video, 'Watch our video');
    return '<section class="hero" data-edit="home">' + pen('home') + '<div class="wrap hero-copy"><h1>' + esc(h.title) + '</h1><div class="hero-side">' + md(h.text) +
          '<div class="actions">' + btn('contact.html', h.primaryButton || 'Contact us') + btn('services.html', h.secondaryButton || 'See what we do', 'btn-line') + '</div></div></div>' +
        A.scene(list.slice(0, 3).map(s => ({ id: esc(s.id), icon: s.icon, label: esc(s.title) }))) + '</section>' +
      '<section class="wrap trio" data-edit="services">' + pen('services') + '<h2 class="sr">' + esc(d.servicesTitle || 'Services') + '</h2>' + list.map(s =>
        '<div><h3>' + esc(s.title) + '</h3><p>' + inline(s.text) + '</p><a class="more" href="services.html#' + esc(s.id) + '">What you get</a></div>').join('') + '</section>' +
      (w.length ? '<section class="work" data-edit="work">' + pen('work') + '<div class="wrap"><h2>' + esc(d.workTitle || 'Things we’ve built') + '</h2><ul class="work-list">' + w.map((x, i) => {
        const inner = A.swatch(i) + '<span class="work-text"><b>' + esc(x.title) + '</b><span>' + esc(x.text) + '</span></span>' + (x.url ? '<span class="work-go">Visit<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></span>' : '');
        return '<li>' + (x.url ? '<a href="' + esc(safeUrl(x.url)) + '"' + ext(x.url) + '>' + inner + '</a>' : '<div>' + inner + '</div>') + '</li>';
      }).join('') + '</ul>' + (d.workMore ? '<p class="work-more"><a class="more" href="' + esc(safeUrl(d.workMore)) + '"' + ext(d.workMore) + '>See every project</a></p>' : '') + '</div></section>' : '') +
      (m.hidden ? '' : '<section class="mission" data-edit="home">' + pen('home') + '<div class="wrap mission-inner' + (v ? '' : ' solo') + '"><div><h2>' + esc(m.title || 'Our mission') + '</h2>' + md(m.text) +
        '<a class="more" href="about.html">Our story</a></div>' + v + '</div></section>') + cta(d);
  }

  function services(d) {
    const steps = vis(d.steps);
    return '<section class="top"><div class="wrap"><h1>' + esc(d.servicesTitle || 'Services') + '</h1>' + md(d.servicesIntro) + '</div></section>' +
      vis(d.services).map((s, i) => '<section class="service" id="' + esc(s.id) + '" data-edit="services">' + pen('services/' + s.id) + '<div class="wrap service-inner">' +
        '<div class="service-art">' + A.single(i, s.icon) + '</div><div><h2>' + esc(s.title) + '</h2><p class="lead">' + inline(s.text) + '</p>' +
        ((s.points || []).length ? '<ul class="points">' + s.points.map(p => '<li>' + inline(p) + '</li>').join('') + '</ul>' : '') +
        btn('contact.html' + (NEED_OF[s.icon] ? '?need=' + NEED_OF[s.icon] : ''), 'Ask about this') + '</div></div></section>').join('') +
      (steps.length ? '<section class="steps" data-edit="steps">' + pen('steps') + '<div class="wrap"><h2>How it works</h2><ol>' + steps.map(s => '<li><h3>' + esc(s.title) + '</h3><p>' + inline(s.text) + '</p></li>').join('') + '</ol></div></section>' : '') + cta(d);
  }

  function about(d) {
    const a = d.about, v = video(a.video, 'Watch how it started');
    return '<section class="top" data-edit="about">' + pen('about') + '<div class="wrap"><h1>' + esc(a.title) + '</h1>' + (a.definition ? '<p class="lead">' + esc(a.definition) + '</p>' : '') + '</div></section>' +
      '<section class="wrap story' + (v ? '' : ' solo') + '" data-edit="about">' + '<div>' + md(a.story) + '</div>' + v + '</section>' +
      '<section class="mission" data-edit="about"><div class="wrap mission-inner' + (a.image ? '' : ' solo') + '"><div><h2>' + esc(a.title2) + '</h2>' + md(a.text2) + '</div>' +
        (a.image ? '<img src="' + esc(safeUrl(a.image)) + '" alt="" loading="lazy">' : '') + '</div></section>' + cta(d);
  }

  function contact(d) {
    const c = d.contact, F = (id, label, type, extra, opt) => '<div class="field"><label for="f-' + id + '">' + label + (opt ? ' <span class="opt">(optional)</span>' : '') + '</label><input id="f-' + id + '" name="' + id + '" type="' + type + '" ' + extra + ' aria-describedby="e-' + id + '"><p class="err" id="e-' + id + '"></p></div>';
    return '<section class="contact" data-edit="contact">' + pen('contact') + '<div class="wrap contact-inner"><div class="contact-copy"><h1>' + esc(c.title || 'Contact us') + '</h1>' + md(c.intro) +
        A.single(0, 'laptop') + '</div>' +
      '<div class="card"><form id="contact-form" novalidate>' +
        '<fieldset><legend>What do you need?</legend><div class="chips">' + NEEDS.map(n => '<label><input type="checkbox" name="needs" value="' + n[0] + '"><span>' + n[1] + '</span></label>').join('') + '</div></fieldset>' +
        '<div class="field"><label for="f-message">Tell us about it</label><textarea id="f-message" name="message" rows="5" maxlength="5000" required aria-describedby="e-message" placeholder="' + esc(c.placeholder || '') + '"></textarea><p class="err" id="e-message"></p></div>' +
        '<div class="two">' + F('name', 'Your name', 'text', 'autocomplete="name" maxlength="100" required') + F('business', 'Business name', 'text', 'autocomplete="organization" maxlength="150"', 1) + '</div>' +
        '<div class="two">' + F('email', 'Email', 'email', 'autocomplete="email" inputmode="email" maxlength="200" required') + F('phone', 'Phone', 'tel', 'autocomplete="tel" maxlength="40"', 1) + '</div>' +
        '<div class="hp" aria-hidden="true"><label>Leave this empty<input name="website_url" tabindex="-1" autocomplete="off"></label></div>' +
        '<p class="form-err" role="alert"></p><button class="btn send" type="submit">Send message</button><p class="fine">We only use your details to reply to you.</p>' +
      '</form><div class="done" tabindex="-1" hidden><h2>Message sent</h2><p></p><button class="more" type="button">Send another</button></div></div></div></section>';
  }

  function wireForm() {
    const f = $('#contact-form'); if (!f) return;
    const KEY = 'ahia:message', done = $('.done'), send = $('.send'), oops = $('.form-err');
    const FIELDS = ['message', 'name', 'business', 'email', 'phone'];
    const read = () => ({ ...Object.fromEntries(FIELDS.concat('website_url').map(k => [k, f.elements[k].value])), needs: $$('[name=needs]:checked', f).map(x => x.value) });
    const mark = (k, text) => { $('#e-' + k).textContent = text || ''; f.elements[k].setAttribute('aria-invalid', text ? 'true' : 'false'); };
    const check = { name: v => v.trim() ? '' : 'Please add your name.', message: v => v.trim() ? '' : 'Please tell us a little about what you need.',
      email: v => /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(v.trim()) ? '' : 'Please check this email address.' };
    // What they've typed survives a refresh or a trip to another page.
    try { const s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s) { FIELDS.forEach(k => { f.elements[k].value = s[k] || ''; }); $$('[name=needs]', f).forEach(x => { x.checked = (s.needs || []).includes(x.value); }); } } catch (e) { /* storage blocked */ }
    const want = new URLSearchParams(location.search).get('need');
    $$('[name=needs]', f).forEach(x => { if (x.value === want) x.checked = true; });
    f.addEventListener('input', e => {
      try { sessionStorage.setItem(KEY, JSON.stringify(read())); } catch (err) { /* storage blocked */ }
      const k = e.target.name; if (check[k] && e.target.getAttribute('aria-invalid') === 'true') mark(k, check[k](e.target.value));
    });
    f.addEventListener('submit', async e => {
      e.preventDefault();
      if (send.disabled) return;
      oops.textContent = '';
      const data = read();
      Object.keys(check).forEach(k => mark(k, check[k](data[k])));
      const bad = $('[aria-invalid=true]', f); if (bad) { bad.focus(); return; }
      send.disabled = true; send.textContent = 'Sending…';
      const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
      try {
        const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: stop.signal });
        const out = await r.json().catch(() => ({}));
        if (r.ok && out.ok) {
          try { sessionStorage.removeItem(KEY); } catch (err) { /* storage blocked */ }
          $('p', done).textContent = 'Thanks, ' + data.name.trim() + '. We’ll reply to ' + data.email.trim() + '.';
          f.reset(); f.hidden = true; done.hidden = false; done.focus();
        } else {
          Object.entries(out.fields || {}).forEach(([k, t]) => { if (FIELDS.includes(k)) mark(k, t); });
          oops.textContent = out.error || 'That didn’t send. Your message is still here, so please try again in a minute.';
        }
      } catch (err) {
        oops.textContent = navigator.onLine === false ? 'You’re offline. Your message is still here: send it when you’re back online.' : 'That didn’t send. Your message is still here, so please try again in a minute.';
      } finally { clearTimeout(timer); send.disabled = false; send.textContent = 'Send message'; }
    });
    $('button', done).addEventListener('click', () => { done.hidden = true; f.hidden = false; f.elements.message.focus(); });
  }

  function wire() {
    const t = $('.nav-toggle'), m = $('#nav-menu');
    const set = open => { t.setAttribute('aria-expanded', open); m.classList.toggle('open', open); };
    t.addEventListener('click', () => set(t.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) { set(false); t.focus(); } });
    $$('[data-video]').forEach(b => b.addEventListener('click', () => {
      const i = document.createElement('iframe');
      i.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.video + '?autoplay=1&rel=0'; i.title = b.dataset.title; i.allow = 'autoplay; encrypted-media; picture-in-picture'; i.allowFullscreen = true;
      const box = document.createElement('div'); box.className = 'video'; box.appendChild(i); b.replaceWith(box); i.focus();
    }));
    wireForm();
    if (K.isAdmin()) {
      const b = document.createElement('button');
      b.className = 'btn edit-fab'; b.type = 'button'; b.textContent = '✎ Edit mode';
      b.addEventListener('click', () => { const on = document.body.classList.toggle('editing'); b.textContent = on ? '✓ Done' : '✎ Edit mode'; });
      document.body.appendChild(b);
    }
  }

  K.loadSite().then(res => {
    const d = res.data;
    d.brand = d.brand || { name: 'Ahïa Solutions' };
    document.body.insertAdjacentHTML('afterbegin', A.defs);
    $('#site-header').outerHTML = header(d);
    $('#app').innerHTML = ({ home, about, services, contact }[PAGE] || home)(d);
    $('#site-footer').outerHTML = footer(d);
    wire();
    if (location.hash.length > 1) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
    if (res.draft) {
      const b = document.createElement('div'); b.className = 'banner';
      b.innerHTML = 'Draft preview, not published <a href="admin/">Back to admin</a>';
      document.body.appendChild(b);
    }
  }).catch(() => {
    $('#app').innerHTML = '<p class="wrap loading">This page didn’t load. <a href="">Try again</a></p>';
  });

  if ('serviceWorker' in navigator && !LOCAL) navigator.serviceWorker.register('/sw.js').catch(() => {});
})();
