import { products } from "./products-data.js";

const grid = document.getElementById("product-grid");
const categorySelect = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortFilter");
const searchInput = document.getElementById("searchInput");
const chips = document.querySelectorAll("[data-chip]");

function formatLKR(n) {
  return `LKR ${Number(n).toLocaleString("en-LK")}`;
}

function getFiltered() {
  const cat = categorySelect?.value || "All";
  const q = (searchInput?.value || "").trim().toLowerCase();

  let list = [...products];

  if (cat !== "All") list = list.filter(p => p.category === cat);
  if (q) list = list.filter(p =>
    (p.name + " " + p.desc).toLowerCase().includes(q)
  );

  const sort = sortSelect?.value || "recommended";
  if (sort === "price-asc") list.sort((a,b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a,b) => b.price - a.price);
  if (sort === "name") list.sort((a,b) => a.name.localeCompare(b.name));

  return list;
}

function render() {
  if (!grid) return;
  const list = getFiltered();

  grid.innerHTML = list.map(p => `
  <article class="card">

    <img
      src="${p.image}"
      alt="${p.name}"
      loading="lazy"
      width="900"
      height="600"
      style="
        width:100%;
        height:180px;
        object-fit:cover;
        border-radius:16px;
        border:1px solid var(--color-border);
      "
    />

    <div style="margin-top:12px;">
      <h3 style="margin:0;">${p.name}</h3>
      <p style="opacity:.75; margin:6px 0 0;">
        ${p.category} • Impact: ${p.impact}
      </p>
      <p style="opacity:.9; margin:10px 0 0;">${p.desc}</p>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px;">
        <strong>LKR ${p.price}</strong>
        <button class="btn-primary" type="button">Add</button>
      </div>
    </div>

  </article>
`).join("");


  // simple "Add" feedback
  grid.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.textContent = "Added ✓";
      setTimeout(() => (btn.textContent = "Add"), 900);
    });
  });
}

// chip filters
chips.forEach(chip => {
  chip.addEventListener("click", () => {
    const value = chip.getAttribute("data-chip");
    if (categorySelect) categorySelect.value = value;
    render();
  });
});

categorySelect?.addEventListener("change", render);
sortSelect?.addEventListener("change", render);
searchInput?.addEventListener("input", render);

render();
