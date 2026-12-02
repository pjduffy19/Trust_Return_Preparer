/* Renders the rules-engine test results (tests/cases.js) as tables. */
(function () {
  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }
  function show(v) { return typeof v === 'number' ? v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : String(v); }
  var passed = 0, total = 0, box = document.getElementById('cases');
  window.TRP.runTests().forEach(function (c) {
    var ok = c.rows.every(function (r) { return r.pass; });
    box.appendChild(el('h2', {}, c.id + ': ' + c.title + (ok ? '' : ' (failing)')));
    box.appendChild(el('p', { class: 'muted' }, c.about));
    var wrap = el('div', { class: 'table-wrap' }), table = el('table', { class: 'items-table' }), head = el('tr');
    ['Check', 'Expected', 'Engine', 'Result'].forEach(function (h, i) { head.appendChild(el('th', { scope: 'col', class: i === 1 || i === 2 ? 'num' : '' }, h)); });
    var thead = el('thead'); thead.appendChild(head); table.appendChild(thead);
    var body = el('tbody');
    c.rows.forEach(function (r) {
      total++; if (r.pass) passed++;
      var tr = el('tr');
      var first = el('td', {}, r.label); first.appendChild(el('br')); first.appendChild(el('span', { class: 'path' }, r.path));
      tr.appendChild(first);
      tr.appendChild(el('td', { class: 'num' }, show(r.expected)));
      tr.appendChild(el('td', { class: 'num' }, show(r.actual)));
      var cell = el('td'), badge = el('span', { class: 'badge ' + (r.pass ? 'badge-high' : 'badge-low') }, r.pass ? '● Pass' : '○ Fail');
      cell.appendChild(badge); tr.appendChild(cell);
      body.appendChild(tr);
    });
    table.appendChild(body); wrap.appendChild(table); box.appendChild(wrap);
  });
  document.getElementById('total').textContent = passed + ' of ' + total + ' checks passed' + (passed === total ? '.' : '. See the failing rows below.');
})();
