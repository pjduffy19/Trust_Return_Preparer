/* Runs first, before the page is drawn.
 * 1. Refuses to run inside a frame on another site, so the page cannot be overlaid and used to
 *    trick someone into typing an API key (clickjacking). GitHub Pages cannot send the
 *    frame-ancestors header, so this check stands in for it.
 * 2. Applies the saved light or dark theme, the only thing this app keeps in localStorage.
 */
(function () {
  'use strict';
  var framed = false;
  try { framed = window.top !== window.self; } catch (e) { framed = true; }
  if (framed) {
    document.documentElement.style.display = 'none';
    try { window.top.location.replace(window.self.location.href); } catch (e) { /* the frame is sandboxed: stay hidden */ }
    window.TRP_FRAMED = true;
  }
  try {
    var t = localStorage.getItem('trp-theme');
    if (t === 'dark' || t === 'light') document.documentElement.setAttribute('data-theme', t);
  } catch (e) { /* storage blocked: light theme */ }
})();
