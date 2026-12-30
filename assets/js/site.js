// The Crafty Cookie concept site — small, dependency-free interactions.
document.documentElement.classList.add('js');
(function () {
  // mobile nav
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  // scroll reveal
  var reveal = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveal.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add('in'); });
  }

  // lightbox (gallery page)
  var grid = document.querySelector('.gallery-grid');
  var lb = document.querySelector('.lightbox');
  if (grid && lb) {
    var buttons = Array.prototype.slice.call(grid.querySelectorAll('button'));
    var imgEl = lb.querySelector('img');
    var count = lb.querySelector('.lb-count');
    var idx = 0;
    function show(i) {
      idx = (i + buttons.length) % buttons.length;
      var src = buttons[idx].querySelector('img').getAttribute('src');
      imgEl.src = src;
      imgEl.alt = 'The Crafty Cookie — photo ' + (idx + 1);
      count.textContent = (idx + 1) + ' / ' + buttons.length;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close() { lb.classList.remove('open'); document.body.style.overflow = ''; }
    buttons.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  // footer year
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
