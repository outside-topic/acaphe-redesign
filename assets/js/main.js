/* ==========================================================================
   ACAPHE — Interactions (vanilla JS, no dependencies beyond Bootstrap 5)
   1. Sticky header state & back-to-top
   2. Scroll-reveal animations
   3. Animated statistics counters
   4. Desktop hover dropdowns
   5. Form validation UX
   6. Mobile menu: close on link click
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Sticky header state & back-to-top ------------------------------------ */
  var header = document.querySelector('.site-header');
  var toTop = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 20);
    if (toTop) toTop.classList.toggle('is-visible', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* 2. Scroll-reveal ------------------------------------------------------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* 3. Animated counters --------------------------------------------------- */
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1600;
    var start = null;
    function ease(t) { return 1 - Math.pow(1 - t, 3); }
    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      el.textContent = Math.round(target * ease(p)) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if (counters.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      counters.forEach(function (el) { el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || ''); });
    } else {
      var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { counterObserver.observe(el); });
    }
  }

  /* 4. Desktop hover dropdowns --------------------------------------------- */
  var desktopQuery = window.matchMedia('(min-width: 1200px)');
  function bindHoverDropdowns() {
    document.querySelectorAll('.navbar .nav-item.dropdown').forEach(function (item) {
      if (item.dataset.hoverBound) return;
      item.dataset.hoverBound = '1';
      var toggle = item.querySelector('[data-bs-toggle="dropdown"]');
      if (!toggle) return;
      item.addEventListener('mouseenter', function () {
        if (!desktopQuery.matches) return;
        bootstrap.Dropdown.getOrCreateInstance(toggle).show();
      });
      item.addEventListener('mouseleave', function () {
        if (!desktopQuery.matches) return;
        bootstrap.Dropdown.getOrCreateInstance(toggle).hide();
      });
    });
  }
  bindHoverDropdowns();

  /* 5. Form validation UX -------------------------------------------------- */
  document.querySelectorAll('form.needs-validation').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });

  /* 6. Mobile menu: close after choosing a link ----------------------------- */
  var offcanvasEl = document.getElementById('navMenu');
  if (offcanvasEl && window.bootstrap && bootstrap.Offcanvas) {
    offcanvasEl.querySelectorAll('a[href]').forEach(function (link) {
      link.addEventListener('click', function () {
        if (!desktopQuery.matches && !link.hasAttribute('data-bs-toggle')) {
          bootstrap.Offcanvas.getInstance(offcanvasEl)?.hide();
        }
      });
    });
  }

  /* 7. Scroll-spy for in-page section navigation (side navs, legal contents) -- */
  document.querySelectorAll('[data-scrollspy-target]').forEach(function (nav) {
    var target = nav.getAttribute('data-scrollspy-target');
    if (window.bootstrap && bootstrap.ScrollSpy && document.querySelector(target)) {
      new bootstrap.ScrollSpy(document.body, { target: target, rootMargin: '-120px 0px -55% 0px' });
    }
  });
})();
