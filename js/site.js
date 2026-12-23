/* JTG Agency: navigation, motion, before/after slider, videos and the enquiry form. */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement, body = document.body;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var motion = !still && window.gsap && window.ScrollTrigger;
  var lenis = null;

  $('#year').textContent = Math.max(2026, new Date().getFullYear());

  /* Smooth scrolling for mouse and trackpad. Phones and iPads keep their own native feel. */
  if (motion) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    if (window.Lenis && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      lenis = new Lenis({ lerp: 0.12, virtualScroll: calmWheel });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
      // The keyboard and the scrollbar take over at once. Otherwise the end of a wheel glide holds them back.
      var settle = function () { if (lenis.isScrolling === 'smooth') lenis.scrollTo(lenis.scroll, { immediate: true, force: true }); };
      window.addEventListener('keydown', function (e) { if (/^(End|Home|PageUp|PageDown|ArrowUp|ArrowDown| )$/.test(e.key)) settle(); }, true);
      window.addEventListener('pointerdown', function (e) { if (e.clientX >= root.clientWidth) settle(); }, true);
    }
  }

  // Each wheel click moves a calm, even step. A hard spin can only get a little ahead of the page,
  // so sections never fly past, and turning the wheel back answers at once.
  function calmWheel(e) {
    if (e.event.type !== 'wheel' || e.event.ctrlKey || !e.deltaY) return;
    var step = Math.max(-80, Math.min(80, e.deltaY * 0.65));
    var ahead = lenis.targetScroll - lenis.scroll, most = Math.min(210, window.innerHeight * 0.25);
    var next = ahead * step < 0 ? step : Math.max(-most, Math.min(most, ahead + step));
    // Never exactly 0: Lenis would hand that click back to the browser, which jumps a full step.
    e.deltaY = next - ahead || (step > 0 ? 0.1 : -0.1);
  }

  function goTo(target) {
    var gap = target.id === 'home' || target.id === 'main' ? 0 : 1;
    if (lenis) lenis.scrollTo(target.id === 'home' ? 0 : target.getBoundingClientRect().top + window.pageYOffset + gap, { duration: 1.5 });
    else window.scrollTo({ top: target.id === 'home' ? 0 : target.getBoundingClientRect().top + window.pageYOffset + gap, behavior: still ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target) return;
    e.preventDefault();
    closeMenu();
    goTo(target);
    history.replaceState(null, '', target.id === 'home' ? location.pathname + location.search : a.getAttribute('href'));
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  /* Navigation */
  var nav = $('#nav'), menu = $('#menu'), toggle = $('.nav__toggle'), hero = $('.hero'), last = 0;
  function onScroll() {
    var y = window.pageYOffset;
    nav.classList.toggle('nav--solid', y > hero.offsetHeight - 80);
    if (Math.abs(y - last) > 6) { nav.classList.toggle('nav--away', y > last && y > 200); last = y; }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    if (!body.classList.contains('menu-open')) return;
    body.classList.remove('menu-open'); menu.inert = true; toggle.setAttribute('aria-expanded', 'false');
    if (lenis) lenis.start();
  }
  toggle.addEventListener('click', function () {
    if (body.classList.contains('menu-open')) return closeMenu();
    body.classList.add('menu-open'); menu.inert = false; toggle.setAttribute('aria-expanded', 'true');
    if (lenis) lenis.stop();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('menu-open')) { closeMenu(); toggle.focus(); }
  });
  matchMedia('(min-width: 1000px)').addEventListener('change', closeMenu);

  /* Background video: plays only while it can be seen, and can be paused. */
  var reel = $('#reel'), pause = $('.hero__pause'), held = still, covered = false;
  function play(v) { var p = v.play(); if (p) p.catch(function () {}); }
  function syncReel() {
    if (held || covered) reel.pause(); else play(reel);
    pause.setAttribute('aria-pressed', String(held));
    pause.setAttribute('aria-label', held ? 'Play background video' : 'Pause background video');
  }
  pause.addEventListener('click', function () { held = !held; syncReel(); });
  window.addEventListener('scroll', function () {
    var now = window.pageYOffset > hero.offsetHeight;
    if (now !== covered) { covered = now; syncReel(); }
  }, { passive: true });
  var tall = matchMedia('(max-aspect-ratio: 5/8)');
  function posterFor() { reel.poster = 'images/poster-' + (tall.matches ? 'tall' : 'wide') + '.webp'; }
  tall.addEventListener('change', function () { posterFor(); reel.load(); syncReel(); });
  posterFor(); syncReel();

  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (items) {
      items.forEach(function (i) { if (i.isIntersecting && !still) play(i.target); else i.target.pause(); });
    }, { threshold: 0.15 });
    $$('video[data-lazy]').forEach(function (v) { seen.observe(v); });
  }

  /* Showcase videos: one at a time, with the browser's own controls once playing. */
  var films = $$('.film');
  films.forEach(function (film) {
    var v = $('video', film);
    $('.film__play', film).addEventListener('click', function () {
      film.classList.add('is-playing'); v.controls = true; play(v); v.focus();
    });
    v.addEventListener('play', function () { films.forEach(function (f) { if (f !== film) $('video', f).pause(); }); });
    v.addEventListener('ended', function () { v.controls = false; film.classList.remove('is-playing'); v.load(); });
  });

  /* Before and after */
  var frame = $('#compare'), handle = $('.compare__handle'), pos = 50, touched = false;
  function setPos(n) {
    pos = Math.min(100, Math.max(0, n));
    frame.style.setProperty('--pos', pos);
    var r = Math.round(pos);
    handle.setAttribute('aria-valuenow', r);
    handle.setAttribute('aria-valuetext', r + '% before, ' + (100 - r) + '% after');
  }
  function fromPointer(e) { var b = frame.getBoundingClientRect(); setPos((e.clientX - b.left) / b.width * 100); }
  frame.addEventListener('pointerdown', function (e) {
    if (e.button) return;
    touched = true; frame.classList.add('is-held'); frame.setPointerCapture(e.pointerId);
    if (e.pointerType === 'mouse') fromPointer(e);
  });
  frame.addEventListener('pointermove', function (e) { if (frame.classList.contains('is-held')) fromPointer(e); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { frame.addEventListener(n, function () { frame.classList.remove('is-held'); }); });
  frame.addEventListener('click', fromPointer);
  handle.addEventListener('keydown', function (e) {
    var to = { ArrowLeft: pos - 5, ArrowDown: pos - 5, ArrowRight: pos + 5, ArrowUp: pos + 5, Home: 0, End: 100 }[e.key];
    if (to === undefined) return;
    e.preventDefault(); touched = true; setPos(to);
  });

  /* Motion */
  function drawSignature(svg, speed) {
    // Written in the order a hand would write it: J, T, the bar, the big G, the last stroke.
    var t = gsap.timeline(), p = $$('path', svg), len = [0.35, 0.22, 0.2, 1.05, 0.5];
    gsap.set(p, { strokeDasharray: '1 1.1', strokeDashoffset: 1.02, opacity: 0 });
    p.forEach(function (path, i) {
      t.set(path, { opacity: 1 }, i ? '>-0.02' : 0);
      t.to(path, { strokeDashoffset: 0, duration: len[i] * speed, ease: i === 3 ? 'power1.inOut' : 'power1.out' }, '<');
    });
    return t;
  }

  if (motion) {
    var lines = $$('h1 .line > span');
    if (root.classList.contains('intro-on')) {
      gsap.set(lines, { yPercent: 115 });
      gsap.set('.hero__side, .nav, .hero__pause, .ask', { opacity: 0 });
      gsap.timeline({ defaults: { ease: 'expo.inOut' }, onComplete: function () { root.classList.remove('intro-on'); } })
        .add(drawSignature($('.intro .sign'), 0.8), 0.15)
        .to('.intro', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1 }, '>0.15')
        .from('.hero__media', { scale: 1.18, duration: 1.7, ease: 'expo.out' }, '<0.25')
        .to(lines, { yPercent: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out' }, '<0.2')
        .to('.hero__side, .nav, .hero__pause, .ask', { opacity: 1, duration: 0.8, ease: 'power1.out', clearProps: 'opacity' }, '<0.45');
    }

    // The film sinks back as the page slides over it.
    gsap.to('#reel', { scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top bottom', end: 'top top', scrub: true } });

    // The statement is read in as you scroll.
    var fill = $('[data-fill]');
    fill.innerHTML = fill.textContent.trim().split(/\s+/).map(function (w) { return '<span>' + w + '</span>'; }).join(' ');
    gsap.fromTo($$('span', fill), { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: fill, start: 'top 78%', end: 'bottom 55%', scrub: 0.4 } });

    // The slider moves once by itself, so people know it can be dragged.
    var hint = { v: 78 };
    setPos(78);
    gsap.to(hint, { v: 50, duration: 1.8, ease: 'expo.inOut', onUpdate: function () { if (!touched) setPos(hint.v); }, scrollTrigger: { trigger: frame, start: 'top 62%', once: true } });

    var mm = gsap.matchMedia();
    // Each service panel drifts up slowly while the next one slides over it.
    mm.add('(min-width: 700px) and (min-height: 541px)', function () {
      var panels = $$('.panel');
      panels.slice(0, -1).forEach(function (p, i) {
        gsap.to($('.panel__in', p), { yPercent: -22, ease: 'none', scrollTrigger: { trigger: panels[i + 1], start: 'top bottom', end: 'top top', scrub: true } });
      });
    });
    // The path draws itself through the four steps.
    mm.add('(min-width: 1000px)', function () {
      gsap.fromTo('.path__line path', { strokeDasharray: '1 1.1', strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.path', start: 'top 72%', end: 'bottom 88%', scrub: 0.6 } });
    });
    mm.add('(max-width: 999px)', function () {
      $$('.path li:not(:last-child)').forEach(function (li) {
        gsap.fromTo(li, { '--draw': '0%' }, { '--draw': '100%', ease: 'none', scrollTrigger: { trigger: li, start: 'top 68%', end: 'bottom 68%', scrub: true } });
      });
    });
    // The month fills up, one piece at a time.
    gsap.from($$('.wall__tiles > *'), { clipPath: 'inset(100% 0% 0% 0% round 4px)', duration: 0.9, stagger: 0.055, ease: 'expo.out', clearProps: 'clipPath', scrollTrigger: { trigger: '.wall', start: 'top 72%', once: true } });

    // And the page is signed at the end.
    var sign = $('.footer__sign'), signing = drawSignature(sign, 1.5).pause(0);
    ScrollTrigger.create({ trigger: sign, start: 'top 72%', once: true, onEnter: function () { signing.play(); } });

    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  } else {
    root.classList.remove('intro-on');
  }

  /* Enquiry form */
  var form = $('#enquiry'), status = $('.form__status'), send = $('button[type="submit"]', form);
  var TO = 'hello@jtgagency.com';
  var messages = { name: 'Enter your name.', company: 'Enter your company name.', email: 'Enter an email address we can reply to, like name@company.co.za.', budget: 'Choose the range that fits best.' };

  function check(name) {
    var el = form.elements[name], ok, bad = $('#e-' + name);
    if (name === 'budget') ok = !!el.value;
    else ok = el.value.trim() !== '' && el.checkValidity();
    bad.textContent = ok ? '' : messages[name];
    (name === 'budget' ? $$('input[name="budget"]', form) : [el]).forEach(function (i) {
      i.setAttribute('aria-invalid', String(!ok));
      if (ok) i.removeAttribute('aria-describedby'); else i.setAttribute('aria-describedby', 'e-' + name);
    });
    return ok;
  }
  form.addEventListener('focusout', function (e) { if (messages[e.target.name] && e.target.name !== 'budget' && e.target.value.trim()) check(e.target.name); });
  form.addEventListener('input', function (e) { if (messages[e.target.name] && $('#e-' + e.target.name).textContent) check(e.target.name); });
  $('[data-package]').addEventListener('click', function () {
    var goal = form.elements.goal;
    if (!goal.value) goal.value = 'I would like to know more about The Incrementum.';
  });

  function asText(d) {
    return ['Name: ' + d.name, 'Company: ' + d.company, 'Email: ' + d.email, 'Monthly investment: ' + d.budget,
      'Interested in: ' + (d.services.join(', ') || 'Not specified'), 'Looking to start: ' + (d.start || 'Not specified'), '', 'Goal:', d.goal || 'Not specified'].join('\n');
  }
  function say(nodes) { status.textContent = ''; nodes.forEach(function (n) { status.appendChild(n); }); }
  function para(t) { var p = document.createElement('p'); p.textContent = t; return p; }

  function byEmail(d) {
    var text = asText(d);
    var copy = document.createElement('button');
    copy.type = 'button'; copy.className = 'btn btn--dark'; copy.textContent = 'Copy enquiry';
    copy.addEventListener('click', function () {
      var done = function () { copy.textContent = 'Enquiry copied'; };
      var old = function () {
        var t = document.createElement('textarea'); t.value = text; body.appendChild(t); t.select();
        try { document.execCommand('copy'); done(); } catch (e) {} t.remove();
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, old); else old();
    });
    say([para('Your email app should now be open with your enquiry written out. Press send there to finish.'), para('Nothing opened? Copy your enquiry and email it to ' + TO + '.'), copy]);
    location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent('Website enquiry from ' + d.company) + '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n'));
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(messages).filter(function (n) { return !check(n); });
    if (bad.length) {
      say([]);
      (bad[0] === 'budget' ? $('input[name="budget"]', form) : form.elements[bad[0]]).focus();
      return;
    }
    var f = new FormData(form), d = { name: f.get('name').trim(), company: f.get('company').trim(), email: f.get('email').trim(), budget: f.get('budget'), services: f.getAll('services'), goal: f.get('goal').trim(), start: f.get('start') || '', website: f.get('website') };
    if (!/^https?:$/.test(location.protocol)) return byEmail(d);

    send.disabled = true; send.textContent = 'Sending';
    fetch('api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) {
        if (r.ok) { form.reset(); say([para('Thank you. Your enquiry has been sent, and we will reply to ' + d.email + '.')]); return; }
        if (r.status === 429) { say([para('Too many enquiries were sent from this connection. Wait ten minutes and try again, or email ' + TO + '.')]); return; }
        byEmail(d);
      }, function () { byEmail(d); })
      .then(function () { send.disabled = false; send.textContent = 'Enquire now'; });
  });
})();
