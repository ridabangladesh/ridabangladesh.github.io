/* Rida Bangladesh — Product Catalog (app.js) */
const DATA_FILE = "products.json";
const WHATSAPP = "8801409477673";
const PHONE = "+8801409477673";

let products = [];
let filtered = [];
let activeCat = "all";

const els = {
  grid: document.getElementById("grid"),
  count: document.getElementById("count"),
  search: document.getElementById("search"),
  searchBtn: document.getElementById("searchBtn"),
  suggest: document.getElementById("suggest"),
  chips: document.getElementById("chips"),
  category: document.getElementById("category"),
  sort: document.getElementById("sort"),
  searchNote: document.getElementById("searchNote"),
};

async function load() {
  try {
    const res = await fetch(DATA_FILE);
    if (!res.ok) throw new Error("Could not load products.json");
    products = await res.json();
    if (!Array.isArray(products)) products = products.products || [];
  } catch (e) {
    els.grid.innerHTML = '<p class="loading">Failed to load product catalogue.</p>';
    console.error(e);
    return;
  }
  init();
}

function init() {
  const cats = [...new Set(products.map(p => p.category || "Uncategorized"))].sort();

  els.chips.innerHTML = "";
  const allChip = document.createElement("button");
  allChip.type = "button";
  allChip.textContent = "All";
  allChip.className = "active";
  allChip.onclick = () => setCat("all");
  els.chips.appendChild(allChip);

  cats.forEach(cat => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = cat;
    b.onclick = () => setCat(cat);
    els.chips.appendChild(b);
  });

  els.category.innerHTML = '<option value="all">All categories</option>';
  cats.forEach(cat => {
    const o = document.createElement("option");
    o.value = cat;
    o.textContent = cat;
    els.category.appendChild(o);
  });

  els.search.addEventListener("input", handleSearch);
  els.searchBtn.addEventListener("click", () => applyFilters());
  els.category.addEventListener("change", (e) => setCat(e.target.value));
  els.sort.addEventListener("change", applyFilters);

  document.addEventListener("click", (e) => {
    if (!els.search.contains(e.target) && !els.suggest.contains(e.target)) {
      els.suggest.hidden = true;
    }
  });

  const wanted = new URLSearchParams(location.search).get("cat");
  if (cats.includes(wanted)) setCat(wanted); else applyFilters();
}

function setCat(cat) {
  activeCat = cat;
  [...els.chips.children].forEach(b => {
    b.classList.toggle("active", b.textContent === "All" ? cat === "all" : b.textContent === cat);
  });
  els.category.value = cat;
  applyFilters();
}

function handleSearch(e) {
  const q = e.target.value.toLowerCase().trim();
  if (q.length >= 2) {
    const hits = [...new Set(products
      .filter(p => (p.name || "").toLowerCase().includes(q) || (p.brand || "").toLowerCase().includes(q))
      .map(p => p.name || p.brand)
      .slice(0, 8))];
    els.suggest.innerHTML = hits.map(h => `<li role="option">${escapeHtml(h)}</li>`).join("");
    els.suggest.hidden = false;
    els.suggest.querySelectorAll("li").forEach(li => {
      li.addEventListener("click", () => {
        els.search.value = li.textContent;
        els.suggest.hidden = true;
        applyFilters();
      });
    });
  } else {
    els.suggest.hidden = true;
  }
  applyFilters();
}

function applyFilters() {
  const q = els.search.value.toLowerCase().trim();
  const sort = els.sort.value;

  filtered = products.filter(p => {
    const matchCat = activeCat === "all" || (p.category || "") === activeCat;
    const haystack = [
      p.brand, p.name, p.category, p.specs, p.description,
      p.price !== null && p.price !== undefined ? String(p.price) : ""
    ].join(" ").toLowerCase();
    const matchText = haystack.includes(q);
    return matchCat && matchText;
  });

  if (sort === "low") {
    filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
  } else if (sort === "high") {
    filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
  }

  els.count.textContent = `${filtered.length} product${filtered.length !== 1 ? "s" : ""}`;
  els.searchNote.textContent = q ? `Showing results for “${escapeHtml(q)}”` : "";
  els.searchNote.style.display = q ? "block" : "none";
  render();
}

function formatMoney(v) {
  if (v === null || v === undefined || isNaN(Number(v))) return null;
  return "৳ " + Number(v).toLocaleString("en-BD");
}

function render() {
  els.grid.innerHTML = "";
  if (filtered.length === 0) {
    els.grid.innerHTML = '<p class="empty">No products match your search.</p>';
    return;
  }

  filtered.forEach(p => {
    const card = document.createElement("article");
    card.className = "card";

    const price = formatMoney(p.price);
    const oldPrice = formatMoney(p.oldPrice);
    const priceHtml = price
      ? `<div class="price-line"><span class="price">${price}</span>${oldPrice && oldPrice !== price ? `<span class="old-price">${oldPrice}</span>` : ""}</div>`
      : `<div class="price-line"><span class="no-price">Price on request</span></div>`;

    const link = "product.html?p=" + encodeURIComponent(String(p.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""));
    card.innerHTML = `
      <a class="thumb" href="${link}"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name || "")}" loading="lazy"
           onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22230%22 height=%22200%22><rect width=%22230%22 height=%22200%22 fill=%22%23f1f5f9%22/><text x=%2250%22 y=%2250%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%2394a3b8%22 font-size=%2214%22>No image</text></svg>'"></a>
      <div class="card-body">
        <div class="brand">${escapeHtml(p.brand || "")}</div>
        <div class="name"><a href="${link}">${escapeHtml(p.name || "")}</a></div>
        <div class="category">${escapeHtml(p.category || "")}</div>
        <div class="specs">${escapeHtml(p.description || "")}</div>
        ${priceHtml}
        <div class="card-actions">
          <a class="btn" href="${link}">View details</a>
          <button class="btn primary" onclick="location.href='tel:${PHONE}'">Call 01409477673</button>
          <a class="btn whatsapp" href="https://wa.me/${WHATSAPP}?text=Hi%20Rida%20Bangladesh,%20I%20am%20interested%20in%20${encodeURIComponent(p.name || "a product")}%20(${escapeHtml(p.brand || "")})" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    `;
    els.grid.appendChild(card);
  });
}

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();

load();
