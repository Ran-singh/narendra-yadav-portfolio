(function () {
  'use strict';

  // Lets the CSS know that JavaScript is running
  document.documentElement.classList.add('js');

  var header = document.querySelector('.site-header');
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  var links = nav.querySelectorAll('a');
  var toTop = document.querySelector('.to-top');
  var sections = document.querySelectorAll('main section[id]');

  // Copyright year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });
  links.forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menuBtn.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) setMenu(false);
  });

  // Active section in the menu + back to top button
  function onScroll() {
    var line = header.offsetHeight + 120;
    var current = sections[0].id;
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= line) current = section.id;
    });
    // At the very bottom, short sections cannot reach the top of the screen.
    // Keep the one that was clicked if it is in view, otherwise mark the last one.
    if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
      var target = location.hash && document.getElementById(location.hash.slice(1));
      if (target && target.getBoundingClientRect().top >= header.offsetHeight - 5) {
        current = target.id;
      }
    }
    links.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + current;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    toTop.classList.toggle('show', window.pageYOffset > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // Fade sections in as they appear
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    items.forEach(function (item) { observer.observe(item); });
  } else {
    items.forEach(function (item) { item.classList.add('visible'); });
  }
})();
