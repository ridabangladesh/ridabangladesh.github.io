(function () {
  var PHONE = '8801409477673';
  var grid = document.getElementById('grid');
  var searchEl = document.getElementById('search');
  var catEl = document.getElementById('category');
  var sortEl = document.getElementById('sort');
  var countEl = document.getElementById('count');
  var chipsEl = document.getElementById('chips');
  var sugEl = document.getElementById('suggest');
  var noteEl = document.getElementById('searchNote');
  var products = [];
  var activeSug = -1;

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(n) { return String(n).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function hasPrice(p) { return typeof p.price === 'number' && p.price > 0; }
  function money(n) { return '৳' + Number(n).toLocaleString('en-US'); }
  var PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="160"><rect width="200" height="160" fill="#f3f5f1"/><text x="100" y="86" font-family="sans-serif" font-size="14" fill="#9aa39d" text-anchor="middle">Image coming soon</text></svg>');

  /* ---------- smart search ---------- */
  var STOP = {}; ('best top good great better cheap cheapest budget new latest for the a an of in on with and or to me my i want need buy price prices under below above show find get looking best-selling recommended recommend popular available please dam kine kinbo ache which what is are any some').split(' ').forEach(function (w) { STOP[w] = 1; });
  var BEST = { best: 1, top: 1, good: 1, great: 1, better: 1, recommended: 1, recommend: 1, popular: 1 };
  var SYN = { headphones: 'headphone', headset: 'headphone', headsets: 'headphone', earphone: 'headphone', earphones: 'headphone', earbuds: 'headphone', earbud: 'headphone', neckband: 'neckband',
    keyboards: 'keyboard', kb: 'keyboard', mice: 'mouse', mouses: 'mouse', speakers: 'speaker', soundbar: 'speaker', soundbars: 'speaker', monitors: 'monitor', screen: 'monitor', display: 'monitor',
    cabinet: 'casing', case: 'casing', cases: 'casing', casings: 'casing', mobo: 'motherboard', mainboard: 'motherboard', motherboards: 'motherboard', ssds: 'ssd', harddisk: 'hdd', harddrive: 'hdd', cpu: 'processor', processors: 'processor',
    routers: 'router', wifi: 'router', printers: 'printer', cameras: 'camera', webcams: 'webcam', rams: 'ram', memory: 'ram', pendrive: 'pen', gamer: 'gaming', game: 'gaming', games: 'gaming', rgb: 'rgb' };
  var ALT = { wireless: ['wireless', 'bluetooth'], bluetooth: ['bluetooth', 'wireless'], gaming: ['gaming', 'rgb'] };

  function norm(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9.]+/g, ' ').trim().split(/\s+/).filter(Boolean).map(function (t) {
      t = t.replace(/^\.+|\.+$/g, '');
      if (SYN[t]) return SYN[t];
      if (t.length > 3 && /[^s]s$/.test(t) && !/^\d/.test(t)) t = t.slice(0, -1);
      return SYN[t] || t;
    }).filter(Boolean);
  }
  function lev1(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++d > 1) return false;
      if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
    }
    return d + (a.length - i) + (b.length - j) <= 1;
  }
  function index(p) {
    p._name = norm(p.name); p._brand = norm(p.brand); p._cat = norm(p.category); p._spec = norm(p.specs);
    p._all = p._name.concat(p._brand, p._cat, p._spec);
  }
  function tokenHit(t, arr) {
    var alts = ALT[t] || [t];
    for (var k = 0; k < alts.length; k++) {
      var a = alts[k];
      for (var i = 0; i < arr.length; i++) {
        var w = arr[i];
        if (w === a) return 2;
        if (a.length >= 3 && w.indexOf(a) === 0) return 1.5;
        if (a.length >= 5 && lev1(a, w)) return 1;
      }
    }
    return 0;
  }
  function queryTokens(q) {
    var raw = String(q || '').toLowerCase().split(/\s+/), best = false;
    raw.forEach(function (w) { if (BEST[w]) best = true; });
    var toks = norm(q).filter(function (t) { return !STOP[t]; });
    return { toks: toks, best: best };
  }
  function scoreProduct(p, toks) {
    var score = 0, misses = 0;
    toks.forEach(function (t) {
      var s = tokenHit(t, p._name) * 3 + tokenHit(t, p._brand) * 4 + tokenHit(t, p._spec);
      if (s > 0) score += s; else misses++;
    });
    return { score: score, misses: misses };
  }
  function search(q) {
    var qt = queryTokens(q), toks = qt.toks;
    if (!toks.length) return { list: products.slice(), mode: 'none', toks: toks };
    var rows = products.map(function (p, i) { var r = scoreProduct(p, toks); return { p: p, i: i, score: r.score, misses: r.misses }; });
    var strict = rows.filter(function (r) { return r.misses === 0; });
    var mode = 'exact', use = strict;
    if (!strict.length) { use = rows.filter(function (r) { return r.score > 0; }); mode = use.length ? 'related' : 'empty'; }
    use.sort(function (a, b) {
      var ah = a.p.hidden ? 1 : 0, bh = b.p.hidden ? 1 : 0;
      if (ah !== bh) return ah - bh;
      if (b.score !== a.score) return b.score - a.score;
      if (qt.best) { var as = a.p._spec.length, bs = b.p._spec.length; if (as !== bs) return bs - as; }
      return a.i - b.i;
    });
    return { list: use.map(function (r) { return r.p; }), mode: mode, toks: toks };
  }

  /* ---------- cards ---------- */
  function card(p) {
    var href = 'product.html?p=' + encodeURIComponent(slug(p.name));
    var price = hasPrice(p)
      ? '<span class="price">' + money(p.price) + '</span>' + (typeof p.oldPrice === 'number' && p.oldPrice > p.price ? '<span class="old">' + money(p.oldPrice) + '</span>' : '')
      : '<span class="price" style="font-size:14px">Call for price</span>';
    return '<article class="product">' +
      '<a class="photo" href="' + href + '"><img loading="lazy" src="' + esc(p.image || PLACEHOLDER) + '" alt="' + esc(p.name) + '" onerror="this.onerror=null;this.src=\'' + PLACEHOLDER.replace(/'/g, '%27') + '\'"></a>' +
      '<div class="pbody"><div class="brand">' + esc(p.brand) + '</div>' +
      '<h3><a href="' + href + '">' + esc(p.name) + '</a></h3>' + (p.specs ? '<p class="spec">' + esc(p.specs) + '</p>' : '') + '<div class="pricerow">' + price + '</div>' +
      '<div class="pactions"><a class="details" href="' + href + '">View details</a>' +
      '<a class="call" href="tel:+' + PHONE + '">Call</a></div></div></article>';
  }

  /* ---------- listing ---------- */
  function render() {
    var q = searchEl.value.trim(), cat = catEl.value;
    Array.prototype.forEach.call(chipsEl.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.cat === cat && !q)); });
    var list, note = '';
    if (q) {
      var r = search(q);
      list = r.list;
      if (r.mode === 'related') note = 'No exact match for “' + q + '”. Showing the closest products.';
      else if (r.mode === 'exact') note = 'Results for “' + q + '”';
    } else {
      list = products.filter(function (p) { return cat !== 'all' || !p.hidden; });
      if (cat !== 'all') list = list.filter(function (p) { return p.category === cat; });
      list = list.map(function (p, i) { return { p: p, i: i }; }).sort(function (a, b) {
        var ah = a.p.hidden ? 1 : 0, bh = b.p.hidden ? 1 : 0; return ah - bh || a.i - b.i;
      }).map(function (x) { return x.p; });
    }
    var s = sortEl.value;
    if (s !== 'default') {
      list = list.slice().sort(function (a, b) {
        var ap = hasPrice(a) ? a.price : Infinity, bp = hasPrice(b) ? b.price : Infinity;
        if (ap === bp) return 0; if (ap === Infinity) return 1; if (bp === Infinity) return -1;
        return s === 'low' ? ap - bp : bp - ap;
      });
    }
    noteEl.textContent = note;
    countEl.textContent = list.length + ' product' + (list.length === 1 ? '' : 's');
    grid.innerHTML = list.length ? list.map(card).join('') : '<p class="loading">No products found. Try fewer words, or call us on 01409477673.</p>';
  }

  /* ---------- suggestions ---------- */
  function closeSug() { sugEl.hidden = true; sugEl.innerHTML = ''; searchEl.setAttribute('aria-expanded', 'false'); searchEl.removeAttribute('aria-activedescendant'); activeSug = -1; }
  function buildSug() {
    var q = searchEl.value.trim();
    if (!q || !products.length) return closeSug();
    var items = [], ql = q.toLowerCase(), toks = queryTokens(q).toks;
    var cats = Array.from(new Set(products.map(function (p) { return p.category; })));
    cats.filter(function (c) { var n = norm(c); return c.toLowerCase().indexOf(ql) !== -1 || toks.some(function (t) { return n.indexOf(t) !== -1; }); }).slice(0, 2)
      .forEach(function (c) { items.push({ kind: 'cat', label: c, sub: 'Category', value: c }); });
    var brands = Array.from(new Set(products.map(function (p) { return p.brand; })));
    brands.filter(function (b) { return b.toLowerCase().indexOf(ql) === 0; }).slice(0, 2)
      .forEach(function (b) { items.push({ kind: 'brand', label: b, sub: 'Brand', value: b }); });
    var r = search(q);
    if (r.mode !== 'none') r.list.slice(0, 5).forEach(function (p) { items.push({ kind: 'product', label: p.name, sub: p.category, value: slug(p.name) }); });
    items = items.slice(0, 8);
    if (!items.length) return closeSug();
    sugEl.innerHTML = items.map(function (it, i) {
      return '<li role="option" id="sug' + i + '" data-i="' + i + '"><span class="s-label">' + esc(it.label) + '</span><span class="s-sub">' + esc(it.sub) + '</span></li>';
    }).join('');
    sugEl._items = items; sugEl.hidden = false; searchEl.setAttribute('aria-expanded', 'true'); activeSug = -1;
  }
  function pick(it) {
    closeSug();
    if (it.kind === 'product') { location.href = 'product.html?p=' + encodeURIComponent(it.value); return; }
    if (it.kind === 'cat') { catEl.value = it.value; searchEl.value = ''; }
    else { searchEl.value = it.value; catEl.value = 'all'; }
    render(); document.getElementById('products').scrollIntoView();
  }
  function moveActive(d) {
    var lis = sugEl.children; if (!lis.length) return;
    if (activeSug >= 0) lis[activeSug].removeAttribute('aria-selected');
    activeSug = (activeSug + d + lis.length) % lis.length;
    lis[activeSug].setAttribute('aria-selected', 'true');
    searchEl.setAttribute('aria-activedescendant', lis[activeSug].id);
  }

  /* ---------- chips & init ---------- */
  function buildChips(cats) {
    chipsEl.innerHTML = '';
    ['all'].concat(cats).forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.dataset.cat = c; b.textContent = c === 'all' ? 'All' : c;
      b.addEventListener('click', function () { catEl.value = c; searchEl.value = ''; closeSug(); render(); document.getElementById('products').scrollIntoView(); });
      chipsEl.appendChild(b);
    });
  }

  fetch('products.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (data) {
    products = Array.isArray(data) ? data : [];
    products.forEach(index);
    var cats = Array.from(new Set(products.map(function (p) { return p.category; }).filter(Boolean))).sort();
    cats.forEach(function (c) { var o = document.createElement('option'); o.value = c; o.textContent = c; catEl.appendChild(o); });
    buildChips(cats);
    var params = new URLSearchParams(location.search), pre = params.get('cat'), pq = params.get('q');
    if (pre && cats.indexOf(pre) !== -1) catEl.value = pre;
    if (pq) searchEl.value = pq;
    render();
  }).catch(function () {
    grid.innerHTML = '<p class="loading">Could not load products. Please refresh or call 01409477673.</p>';
  });

  searchEl.addEventListener('input', function () { if (searchEl.value.trim()) catEl.value = 'all'; render(); buildSug(); });
  searchEl.addEventListener('focus', buildSug);
  searchEl.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (sugEl.hidden) buildSug(); moveActive(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeSug >= 0 && sugEl._items) pick(sugEl._items[activeSug]); else { closeSug(); render(); document.getElementById('products').scrollIntoView(); }
    } else if (e.key === 'Escape') closeSug();
  });
  sugEl.addEventListener('mousedown', function (e) { e.preventDefault(); });
  sugEl.addEventListener('click', function (e) { var li = e.target.closest('li'); if (li && sugEl._items) pick(sugEl._items[+li.dataset.i]); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.search-wrap')) closeSug(); });
  document.getElementById('searchBtn').addEventListener('click', function () { closeSug(); render(); document.getElementById('products').scrollIntoView(); });
  catEl.addEventListener('change', function () { searchEl.value = ''; render(); });
  sortEl.addEventListener('change', render);
})();
