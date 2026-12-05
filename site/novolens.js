/* NOVOLENS — simulateur de coût, formulaire diagnostic, pilotage des vidéos-widgets */
(function () {
  var d = document, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fmt = function (n) { return Math.round(n).toLocaleString('fr-FR'); };

  /* Simulateur : coût réel d'un RDV obtenu en interne (4,3 semaines par mois) */
  var h = d.getElementById('cs-h'), r = d.getElementById('cs-r'), v = d.getElementById('cs-v');
  if (h && r && v) {
    var calc = function () {
      var hours = +h.value * 4.3, rdv = +r.value, val = +v.value;
      d.getElementById('cs-ho').textContent = h.value + ' h';
      d.getElementById('cs-ro').textContent = r.value;
      d.getElementById('cs-vo').textContent = val + ' €';
      d.getElementById('cs-hours').textContent = fmt(hours) + ' h';
      d.getElementById('cs-cost').textContent = rdv > 0 ? fmt(hours * val / rdv) + ' €' : 'aucun RDV';
    };
    [h, r, v].forEach(function (el) { el.addEventListener('input', calc); });
    calc();
  }

  /* Formulaire diagnostic : validation simple, message de confirmation */
  var form = d.getElementById('diag-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      Array.prototype.forEach.call(form.querySelectorAll('[required]'), function (el) {
        var err = el.parentNode.querySelector('.err'), msg = '';
        if (!el.value.trim()) msg = 'Ce champ est requis.';
        else if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())) msg = 'Adresse e-mail invalide.';
        if (err) err.textContent = msg;
        el.setAttribute('aria-invalid', msg ? 'true' : 'false');
        if (msg && ok) { ok = false; el.focus(); }
      });
      if (!ok) return;
      d.getElementById('diag-ok').hidden = false;
      form.querySelector('button[type=submit]').disabled = true;
    });
  }

  /* Vidéos-widgets : lecture seulement à l'écran ; dans le parcours, seule l'étape active joue et repart de zéro */
  var vids = Array.prototype.slice.call(d.querySelectorAll('video.mv'));
  if (reduce) {
    vids.forEach(function (vd) { vd.removeAttribute('autoplay'); vd.pause(); });
    return;
  }
  var play = function (vd) { var p = vd.play(); if (p && p.catch) p.catch(function () {}); };
  var onScreen = new WeakMap();
  var activeIn = function (vd) { var s = vd.closest('.slide'); return !s || s.classList.contains('on'); };
  var sync = function (vd) { if (onScreen.get(vd) && activeIn(vd) && !d.hidden) play(vd); else vd.pause(); };
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { onScreen.set(e.target, e.isIntersecting); sync(e.target); });
    }, { threshold: 0.25 });
    vids.forEach(function (vd) { io.observe(vd); });
  } else { vids.forEach(function (vd) { onScreen.set(vd, true); sync(vd); }); }
  d.addEventListener('visibilitychange', function () { vids.forEach(sync); });

  Array.prototype.forEach.call(d.querySelectorAll('[data-story] .slide'), function (s) {
    var vd = s.querySelector('video.mv');
    if (!vd) return;
    var was = s.classList.contains('on');
    new MutationObserver(function () {
      var on = s.classList.contains('on');
      if (on && !was) { if (vd.preload === 'none') vd.preload = 'auto'; try { vd.currentTime = 0; } catch (e) {} }
      was = on; sync(vd);
    }).observe(s, { attributes: true, attributeFilter: ['class'] });
  });
})();
