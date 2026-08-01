// Tallow at Capitol Reef — interactions
(function () {
  'use strict';

  // Nav: solid on scroll + mobile toggle
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav__toggle');
  var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 40); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  if (toggle) {
    toggle.addEventListener('click', function () { nav.classList.toggle('open'); });
    nav.querySelectorAll('.nav__links a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // Hero slideshow (cross-fade)
  var slides = document.querySelectorAll('.hero__slide');
  if (slides.length > 1) {
    var s = 0;
    setInterval(function () {
      slides[s].classList.remove('active');
      s = (s + 1) % slides.length;
      slides[s].classList.add('active');
    }, 5500);
  }

  // Reviews carousel
  var items = document.querySelectorAll('.quote__item');
  var dotsWrap = document.querySelector('.quote__dots');
  if (items.length && dotsWrap) {
    var q = 0, timer;
    items.forEach(function (_, i) {
      var b = document.createElement('button');
      b.setAttribute('aria-label', 'Testimonial ' + (i + 1));
      if (i === 0) b.classList.add('active');
      b.addEventListener('click', function () { go(i); reset(); });
      dotsWrap.appendChild(b);
    });
    var dots = dotsWrap.querySelectorAll('button');
    function go(n) {
      items[q].classList.remove('active'); dots[q].classList.remove('active');
      q = n;
      items[q].classList.add('active'); dots[q].classList.add('active');
    }
    function next() { go((q + 1) % items.length); }
    function reset() { clearInterval(timer); timer = setInterval(next, 6000); }
    reset();
  }

  // Reveal on scroll
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();
