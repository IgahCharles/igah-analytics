/* Live download counter.
   Adds up the downloads of the Windows installer (.exe) and the Mac disk image (.dmg) of every
   IGAH Analytics release, as counted by GitHub, and shows the total in each element marked
   data-downloads. If GitHub cannot be reached the counters stay hidden, so the page never shows
   a wrong or empty number. */
(function () {
  var API = 'https://api.github.com/repos/IgahCharles/igah-analytics/releases?per_page=100';
  var slots = document.querySelectorAll('[data-downloads]');
  if (!slots.length || !window.fetch) return;

  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var compact = window.Intl && Intl.NumberFormat ? new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }) : null;
  function fmt(n) { return n >= 100000 && compact ? compact.format(n) : n.toLocaleString('en-US'); }
  function hideAll() { slots.forEach(function (el) { el.hidden = true; }); }

  var ctrl = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 8000);

  fetch(API, { headers: { Accept: 'application/vnd.github+json' }, signal: ctrl ? ctrl.signal : undefined })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function (releases) {
      clearTimeout(timer);
      var total = 0;
      releases.forEach(function (rel) {
        (rel.assets || []).forEach(function (a) { if (/\.(exe|dmg)$/i.test(a.name)) total += a.download_count; });
      });
      slots.forEach(function (el) { show(el, total); });
    })
    .catch(hideAll);

  function show(el, total) {
    var num = el.querySelector('[data-downloads-n]');
    var word = el.querySelector('[data-downloads-word]');
    if (word) word.textContent = total === 1 ? 'download' : 'downloads';
    if (num) num.textContent = fmt(total);
    el.hidden = false;
    el.classList.add('ready');
    if (!num || still || total < 2 || !el.hasAttribute('data-count-up')) return;

    // Count up only if the counter is on screen right now; anywhere else the real
    // number is already in place. The number keeps its final width throughout, so
    // the line around it does not wobble as the digits change.
    var box = el.getBoundingClientRect();
    if (document.visibilityState !== 'visible' || box.bottom <= 0 || box.top >= window.innerHeight) return;
    var final = num.textContent, dur = 900, t0 = performance.now(), done = false;
    num.style.display = 'inline-block';
    num.style.minWidth = num.getBoundingClientRect().width + 'px';
    num.style.textAlign = 'right';
    num.textContent = '0';
    requestAnimationFrame(function step(t) {
      if (done) return;
      var p = Math.max(0, Math.min(1, (t - t0) / dur));
      num.textContent = fmt(Math.round(total * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step); else done = true;
    });
    // Never leave a part-way number, even if the browser pauses animations.
    setTimeout(function () { done = true; num.textContent = final; }, dur + 300);
  }
})();
