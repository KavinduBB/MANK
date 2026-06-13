/* =================================================================
   MANK Service International — interactions
   ================================================================= */
(function () {
  'use strict';

  /* ----- footer year ----- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----- sticky nav shadow on scroll ----- */
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ----- mobile drawer ----- */
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  var closeDrawer = function () {
    document.body.classList.remove('menu-open');
    if (drawer) drawer.classList.remove('open');
  };
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      document.body.classList.toggle('menu-open', open);
    });
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer || e.target.closest('a')) closeDrawer();
    });
  }

  /* ----- seamless marquee (duplicate items) ----- */
  var marquee = document.getElementById('marquee');
  if (marquee) {
    marquee.innerHTML += marquee.innerHTML; // duplicate for -50% loop
  }

  /* ----- scroll reveal ----- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
          maybeAnimate(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
    document.querySelectorAll('[data-count]').forEach(runCounter);
    document.querySelectorAll('[data-fill]').forEach(function (b) { b.style.width = b.getAttribute('data-fill') + '%'; });
  }

  /* fire counters / gauge fills when their container reveals */
  function maybeAnimate(el) {
    el.querySelectorAll('[data-count]').forEach(runCounter);
    if (el.hasAttribute('data-count')) runCounter(el);
    el.querySelectorAll('[data-fill]').forEach(fillBar);
  }

  function fillBar(bar) {
    requestAnimationFrame(function () {
      bar.style.transition = 'width 1.4s cubic-bezier(.22,1,.36,1)';
      bar.style.width = bar.getAttribute('data-fill') + '%';
    });
  }

  /* ----- animated number counters ----- */
  function runCounter(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1500;
    var start = null;
    var ease = function (t) { return 1 - Math.pow(1 - t, 3); };
    function tick(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var val = Math.round(ease(p) * target);
      el.textContent = val + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(tick);
  }

  /* ----- smooth-close drawer on anchor click + offset handled by CSS scroll-padding ----- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () { closeDrawer(); });
  });

  /* ----- contact form (front-end demo: no backend) ----- */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#name');
      var email = form.querySelector('#email');
      var valid = true;
      [name, email].forEach(function (f) {
        if (!f.value.trim()) {
          valid = false;
          f.style.borderColor = '#EF4444';
          f.style.boxShadow = '0 0 0 4px rgba(239,68,68,.12)';
        } else {
          f.style.borderColor = '';
          f.style.boxShadow = '';
        }
      });
      if (!valid) return;
      var fields = document.getElementById('formFields');
      var ok = document.getElementById('formOk');
      if (fields) fields.style.display = 'none';
      if (ok) ok.classList.add('show');
      /* NOTE: wire this to email/CRM later (Formspree, Netlify Forms, or your API). */
    });
  }

  /* ----- subtle parallax on hero blobs (pointer) ----- */
  var hero = document.querySelector('.hero');
  var blobs = document.querySelectorAll('.blob');
  if (hero && blobs.length && window.matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      blobs.forEach(function (b, i) {
        var depth = (i + 1) * 10;
        b.style.transform = 'translate(' + (x * depth) + 'px,' + (y * depth) + 'px)';
      });
    });
  }
})();
