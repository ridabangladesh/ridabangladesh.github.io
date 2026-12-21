(function () {
  var PHONE = '8801409477673';
  var detail = document.getElementById('detail');
  document.getElementById('year').textContent = new Date().getFullYear();
  var PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="320"><rect width="400" height="320" fill="#f3f5f1"/><text x="200" y="165" font-family="sans-serif" font-size="16" fill="#9aa39d" text-anchor="middle">Image coming soon</text></svg>');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(n) { return String(n).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function hasPrice(p) { return typeof p.price === 'number' && p.price > 0; }
  function money(n) { return '৳' + Number(n).toLocaleString('en-US'); }
  function imgTag(p, cls) {
    return '<img ' + (cls || '') + ' src="' + esc(p.image || PLACEHOLDER) + '" alt="' + esc(p.name) + '" onerror="this.onerror=null;this.src=\'' + PLACEHOLDER.replace(/'/g, '%27') + '\'">';
  }

  function specRows(specs) {
    return String(specs || '').split(/;\s*/).filter(Boolean).map(function (part) {
      var i = part.indexOf(':');
      if (i > 0 && i < 40) return '<tr><th scope="row">' + esc(part.slice(0, i).trim()) + '</th><td>' + esc(part.slice(i + 1).trim()) + '</td></tr>';
      return '<tr><td colspan="2">' + esc(part) + '</td></tr>';
    }).join('');
  }

  function miniCard(p) {
    var href = 'product.html?p=' + encodeURIComponent(slug(p.name));
    return '<article class="product"><a class="photo" href="' + href + '">' + imgTag(p, 'loading="lazy"') + '</a>' +
      '<div class="pbody"><div class="brand">' + esc(p.brand) + '</div><h3><a href="' + href + '">' + esc(p.name) + '</a></h3>' +
      '<div class="pricerow"><span class="price"' + (hasPrice(p) ? '>' + money(p.price) : ' style="font-size:14px">Call for price') + '</span></div>' +
      '<div class="pactions"><a class="details" href="' + href + '">View details</a></div></div></article>';
  }

  function notFound() {
    document.getElementById('crumbName').textContent = 'Not found';
    detail.innerHTML = '<div class="empty"><h1>We could not find that product.</h1><p>It may have been removed. Browse the full catalogue or call us and we will help.</p><p><a class="btn light-g" href="index.html#products">Back to products</a></p></div>';
  }

  var key = new URLSearchParams(location.search).get('p');
  fetch('products.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (all) {
    var p = all.filter(function (x) { return slug(x.name) === key; })[0];
    if (!key || !p) return notFound();
    document.title = p.name + ' price in Bangladesh | Rida Bangladesh';
    var md = document.createElement('meta'); md.name = 'description'; md.content = p.description || p.name; document.head.appendChild(md);
    var cl = document.createElement('link'); cl.rel = 'canonical'; cl.href = 'https://ridabangladesh.github.io/product.html?p=' + encodeURIComponent(key); document.head.appendChild(cl);
    document.getElementById('crumbName').textContent = p.name;
    var c = document.getElementById('crumbCat'); c.textContent = p.category; c.href = 'index.html?cat=' + encodeURIComponent(p.category) + '#products';
    var msg = encodeURIComponent('Hello Rida Bangladesh, I want to know about: ' + p.name);
    var price = hasPrice(p)
      ? '<div class="d-price"><span class="price">' + money(p.price) + '</span>' + (typeof p.oldPrice === 'number' && p.oldPrice > p.price ? '<span class="old">' + money(p.oldPrice) + '</span>' : '') + '</div>'
      : '<div class="d-price"><span class="price">Call for price</span></div>';
    detail.innerHTML =
      '<div class="d-grid"><div class="d-photo">' + imgTag(p) + '</div>' +
      '<div class="d-info"><div class="brand">' + esc(p.brand) + ' · ' + esc(p.category) + '</div><h1>' + esc(p.name) + '</h1>' + price +
      '<p class="d-note">Price and stock change often. Message or call us to confirm before you order.</p>' +
      '<div class="d-actions"><a class="btn whatsapp" href="https://wa.me/' + PHONE + '?text=' + msg + '" target="_blank" rel="noopener">Ask on WhatsApp</a><a class="btn solid" href="tel:+' + PHONE + '">Call 01409477673</a></div></div></div>' +
      (p.description ? '<section class="d-specs"><h2>Description</h2><p>' + esc(p.description) + '</p></section>' : '') +
      (p.specs ? '<section class="d-specs"><h2>Specifications</h2><table><tbody>' + specRows(p.specs) + '</tbody></table></section>' : '');
    var rel = all.filter(function (x) { return x.category === p.category && x.name !== p.name; }).slice(0, 4);
    if (rel.length) { document.getElementById('relatedGrid').innerHTML = rel.map(miniCard).join(''); document.getElementById('related').hidden = false; }
  }).catch(function () {
    detail.innerHTML = '<div class="empty"><h1>Could not load the product.</h1><p>Please refresh, or call 01409477673.</p></div>';
  });
})();
