// ZEENAT header: big centred wordmark glides up and shrinks into the bar on scroll
(function () {
  var header = document.getElementById('znHeader');
  var logo = document.getElementById('znLogo');
  var links = document.getElementById('znLinks');
  var burger = document.getElementById('znBurger');
  var search = document.getElementById('znSearch');
  var searchBtn = document.getElementById('znSearchBtn');
  var ticking = false;

  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { return t * t * (3 - 2 * t); }   // smoothstep

  function update() {
    ticking = false;
    var vh = window.innerHeight, vw = window.innerWidth;
    var mobile = vw <= 768;
    var range = vh * 0.45;                                   // scroll distance for the full transition
    var p = Math.min(Math.max(window.scrollY / range, 0), 1);
    var e = ease(p);

    var startSize = Math.min(Math.max(54, vw * 0.11), 150);
    var endSize = mobile ? 24 : 32;
    var startTop = vh * 0.44;
    var endTop = 36;                                         // vertical centre of the 72px bar

    logo.style.top = lerp(startTop, endTop, e) + 'px';
    logo.style.fontSize = lerp(startSize, endSize, e) + 'px';
    logo.style.animation = 'none';                           // intro animation done once we drive it
    if (!logo.dataset.shown) { logo.dataset.shown = '1'; }

    header.style.setProperty('--p', Math.min(1, e * 4).toFixed(3));
    var solid = e > 0.12 || search.classList.contains('open') || links.classList.contains('open');
    header.classList.toggle('is-solid', solid);
    header.classList.toggle('is-open', search.classList.contains('open') || links.classList.contains('open'));
    logo.classList.toggle('is-solid', e > 0.12);
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  // Let the intro animation play first, then hand control to scrolling
  var introDone = false;
  logo.style.animationFillMode = 'both';
  logo.addEventListener('animationend', function () { introDone = true; update(); });
  window.addEventListener('scroll', function () { if (introDone || window.scrollY > 0) onScroll(); }, { passive: true });
  window.addEventListener('resize', function () { if (introDone) onScroll(); });
  setTimeout(function () { introDone = true; }, 2300);

  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    update();
  });
  searchBtn.addEventListener('click', function () {
    var open = search.classList.toggle('open');
    if (open) search.querySelector('input').focus();
    update();
  });
})();
