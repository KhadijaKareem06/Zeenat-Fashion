// The Plum Edit: reveal the scattered pieces on scroll, play the video only while visible
(function () {
  var sec = document.getElementById('lookSection');
  if (!sec) return;
  var video = sec.querySelector('video');
  if (!('IntersectionObserver' in window)) return;      // no JS observer: everything just stays visible

  sec.classList.add('will-reveal');
  new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { sec.classList.add('is-in'); obs.disconnect(); }
    });
  }, { threshold: 0.18 }).observe(sec);

  if (video) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
        else video.pause();
      });
    }, { threshold: 0.25 }).observe(video);
  }
})();
