/* Puts the visitor's own system first: on a Mac, the Mac download becomes the main button and the
   install steps open on the Mac tab; elsewhere, Windows. Without this script both download buttons
   and both sets of install steps simply show. */
(function () {
  // iPadOS also reports a Mac, but has a touch screen and cannot run the Mac app
  var os = /Mac/i.test(navigator.platform || '') && !(navigator.maxTouchPoints > 1) ? 'mac' : 'windows';

  // download buttons: the visitor's system first, as the main button
  document.querySelectorAll('.cta').forEach(function (row) {
    var mine = row.querySelector('[data-os="' + os + '"]');
    var other = row.querySelector('[data-os]:not([data-os="' + os + '"])');
    if (!mine || !other) return;
    other.classList.remove('primary');
    mine.classList.add('primary');
    row.insertBefore(mine, row.firstChild);
  });

  // install steps: a tab for each system (arrow keys move between them)
  var bar = document.querySelector('.os-tabs');
  if (!bar) return;
  var tabs = Array.prototype.slice.call(bar.querySelectorAll('[role="tab"]'));
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t, false); });
    t.addEventListener('keydown', function (e) {
      var n = tabs.length, j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % n;
      else if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = n - 1;
      if (j !== null) { e.preventDefault(); select(tabs[j], true); }
    });
  });
  bar.hidden = false;
  document.documentElement.classList.add('os-tabbed');
  select(document.getElementById('tab-' + os) || tabs[0], false);
})();
