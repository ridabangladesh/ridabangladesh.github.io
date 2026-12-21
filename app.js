(function () {
  var PHONE = '8801409477673';
  var grid = document.getElementById('grid');
  var searchEl = document.getElementById('search');
  var catEl = document.getElementById('category');
  var sortEl = document.getElementById('sort');
  var countEl = document.getElementById('count');
  var products = [];

  document.getElementById('year').textContent = new Date().getFullYear();

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function slug(n) { return String(n).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function hasPrice(p) { return typeof p.price === 'number' && p.price > 0; }
  function money(n) { return '৳' + Number(n).toLocaleString('en-US'); }

  var PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="160"><rect width="200" height="160" fill="#f7f9f7"/><text x="100" y="86" font-family="sans-serif" font-size="14" fill="#9aa39d" text-anchor="middle">Image coming soon</text></svg>');

  function card(p) {
    var href = 'product.html?p=' + encodeURIComponent(slug(p.name));
    var price = hasPrice(p)
      ? '<span class="price">' + money(p.price) + '</span>' +
        (typeof p.oldPrice === 'number' && p.oldPrice > p.price ? '<span class="old">' + money(p.oldPrice) + '</span>' : '')
      : '<span class="price" style="font-size:14px">Call for price</span>';
    return '<article class="product">' +
      '<a class="photo" href="' + href + '"><img loading="lazy" src="' + esc(p.image || PLACEHOLDER) + '" alt="' + esc(p.name) + '" onerror="this.onerror=null;this.src=\'' + PLACEHOLDER.replace(/'/g, '%27') + '\'"></a>' +
      '<div class="pbody"><div class="brand">' + esc(p.brand) + '</div>' +
      '<h3><a href="' + href + '">' + esc(p.name) + '</a></h3>' + (p.specs ? '<p class="spec">' + esc(p.specs) + '</p>' : '') + '<div class="pricerow">' + price + '</div>' +
      '<div class="pactions"><a class="details" href="' + href + '">View details</a>' +
      '<a class="call" href="tel:+' + PHONE + '">Call</a></div></div></article>';
  }

  var chipsEl = document.getElementById('chips');
  function buildChips(cats) {
    chipsEl.innerHTML = '';
    ['all'].concat(cats).forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.dataset.cat = c;
      b.textContent = c === 'all' ? 'All' : c;
      b.addEventListener('click', function () { catEl.value = c; render(); document.getElementById('products').scrollIntoView(); });
      chipsEl.appendChild(b);
    });
  }
  function render() {
    Array.prototype.forEach.call(chipsEl.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.cat === catEl.value)); });
    var q = searchEl.value.trim().toLowerCase();
    var cat = catEl.value;
    var list = products.filter(function (p) {
      if (cat !== 'all' && p.category !== cat) return false;
      if (!q) return true;
      return (p.name + ' ' + p.brand + ' ' + p.category + ' ' + (p.specs || '')).toLowerCase().indexOf(q) !== -1;
    });
    var s = sortEl.value;
    if (s !== 'default') {
      list = list.slice().sort(function (a, b) {
        var ap = hasPrice(a) ? a.price : Infinity, bp = hasPrice(b) ? b.price : Infinity;
        if (ap === bp) return 0;
        if (ap === Infinity) return 1;
        if (bp === Infinity) return -1;
        return s === 'low' ? ap - bp : bp - ap;
      });
    }
    countEl.textContent = list.length + ' product' + (list.length === 1 ? '' : 's');
    grid.innerHTML = list.length ? list.map(card).join('') : '<p class="loading">No products found.</p>';
  }

  fetch('products.json')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      products = Array.isArray(data) ? data : [];
      var cats = Array.from(new Set(products.map(function (p) { return p.category; }).filter(Boolean))).sort();
      cats.forEach(function (c) {
        var o = document.createElement('option'); o.value = c; o.textContent = c; catEl.appendChild(o);
      });
      buildChips(cats);
      var pre = new URLSearchParams(location.search).get('cat');
      if (pre && cats.indexOf(pre) !== -1) catEl.value = pre;
      render();
    })
    .catch(function () {
      grid.innerHTML = '<p class="loading">Could not load products. Please refresh or call 01409477673.</p>';
    });

  searchEl.addEventListener('input', render);
  document.getElementById('searchBtn').addEventListener('click', function () { render(); document.getElementById('products').scrollIntoView(); });
  catEl.addEventListener('change', render);
  sortEl.addEventListener('change', render);
})();
