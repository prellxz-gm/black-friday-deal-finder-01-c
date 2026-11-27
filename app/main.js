import { deals, compare } from "./data.js";
import { score, pctOf } from "./score.js";
import { cardHTML, rankedHTML, compareHTML, detailHTML } from "./views.js";

const app = document.getElementById("app");
let all = [...deals];
let restLoaded = false;
let state = { q: "", cat: "All", store: "All", minOff: 0, sort: "score" };

const cats = ["All", ...new Set(all.map((d) => d.cat))];
const stores = ["All", ...new Set(all.map((d) => d.store))];

function ranked(list) {
  return [...list].sort((a, b) => score(b) - score(a) || pctOf(b) - pctOf(a));
}

function applyFilters(list) {
  let out = list.filter((d) =>
    (!state.q || (d.title + " " + d.store + " " + d.cat).toLowerCase().includes(state.q)) &&
    (state.cat === "All" || d.cat === state.cat) &&
    (state.store === "All" || d.store === state.store) &&
    pctOf(d) >= state.minOff);
  if (state.sort === "score") out = ranked(out);
  else if (state.sort === "pct") out.sort((a, b) => pctOf(b) - pctOf(a));
  else if (state.sort === "price") out.sort((a, b) => a.price - b.price);
  else if (state.sort === "saved") out.sort((a, b) => (b.was - b.price) - (a.was - a.price));
  return out;
}

function toolbarHTML() {
  const opt = (v, cur) => `<option${v === cur ? " selected" : ""}>${v}</option>`;
  return `<div class="toolbar">
    <input id="q" type="search" placeholder="Search deals — try “lego” or “vacuum”…" value="${state.q.replace(/"/g, "&quot;")}" aria-label="Search deals">
    <select id="cat" aria-label="Category">${cats.map((c) => opt(c, state.cat)).join("")}</select>
    <select id="store" aria-label="Store">${stores.map((s) => opt(s, state.store)).join("")}</select>
    <select id="minoff" aria-label="Minimum discount">
      ${[0, 30, 40, 50, 60].map((n) => `<option value="${n}"${state.minOff === n ? " selected" : ""}>${n === 0 ? "Any discount" : n + "% off or more"}</option>`).join("")}
    </select>
    <select id="sort" aria-label="Sort">
      <option value="score"${state.sort === "score" ? " selected" : ""}>Sort: best score</option>
      <option value="pct"${state.sort === "pct" ? " selected" : ""}>Sort: biggest % off</option>
      <option value="price"${state.sort === "price" ? " selected" : ""}>Sort: lowest price</option>
      <option value="saved"${state.sort === "saved" ? " selected" : ""}>Sort: most dollars saved</option>
    </select>
  </div>`;
}

function bindToolbar() {
  const q = document.getElementById("q");
  const rerender = () => { state.q = q.value.trim().toLowerCase(); render(); };
  q.addEventListener("input", rerender);
  document.getElementById("cat").addEventListener("change", (e) => { state.cat = e.target.value; render(); });
  document.getElementById("store").addEventListener("change", (e) => { state.store = e.target.value; render(); });
  document.getElementById("minoff").addEventListener("change", (e) => { state.minOff = Number(e.target.value); render(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
}

function renderHome() {
  const top10 = ranked(all).slice(0, 10);
  const rest = applyFilters(all);
  const filtering = state.q || state.cat !== "All" || state.store !== "All" || state.minOff > 0 || state.sort !== "score";
  app.innerHTML = `<h1>Top 10 Black Friday deals, ranked</h1>
    <p class="sub">${all.length} deals checked live 27 Nov 2026 · best score first · ${restLoaded ? "full list loaded" : "more deals loading…"}</p>
    ${toolbarHTML()}
    ${filtering
      ? `<p class="count">Showing ${rest.length} of ${all.length} deals</p><div class="grid">${rest.map(cardHTML).join("") || '<p class="empty">No deals match — try a different search or filter.</p>'}</div>`
      : `<h2 style="margin-top:4px">The Top 10</h2>${rankedHTML(top10)}
         <h2>All ${all.length} deals</h2><div class="grid">${rest.map(cardHTML).join("")}</div>`}
    <h2>Same product, different store — who is cheapest?</h2>
    <p class="sub">Three products checked at two or more stores on 27 Nov 2026. <a href="#/compare">Open the full comparison →</a></p>
    ${compareHTML(compare.slice(0, 1))}`;
  bindToolbar();
  const qi = document.getElementById("q");
  if (state.q) { qi.focus(); qi.setSelectionRange(qi.value.length, qi.value.length); }
}

function renderAll() {
  const rest = applyFilters(all);
  app.innerHTML = `<h1>All ${all.length} deals</h1>
    <p class="sub">Search, filter and sort the full list — every score is computed from the sale and usual prices on the card.</p>
    ${toolbarHTML()}
    <p class="count">Showing ${rest.length} of ${all.length} deals</p>
    <div class="grid">${rest.map(cardHTML).join("") || '<p class="empty">No deals match — try a different search or filter.</p>'}</div>`;
  bindToolbar();
}

function renderCompare() {
  app.innerHTML = `<h1>Compare stores</h1>
    <p class="sub">The same product at two or more stores, checked 27 Nov 2026. The cheapest row is highlighted.</p>
    ${compareHTML(compare)}`;
}

function renderDeal(id) {
  const d = all.find((x) => x.id === id);
  app.innerHTML = d ? detailHTML(d, all) : `<h1>Deal not found</h1><p class="empty">That deal is not on this board. <a href="#/">Back to the Top 10</a></p>`;
}

function render() {
  const h = location.hash || "#/";
  if (h.startsWith("#/deal/")) renderDeal(h.slice(7));
  else if (h === "#/compare") renderCompare();
  else if (h === "#/all") renderAll();
  else renderHome();
  window.scrollTo(0, 0);
}

function readQuery() {
  // Accept ?q=… both as a real query string and inside the hash (#/?q=lego).
  const hashQ = location.hash.includes("?") ? location.hash.split("?")[1] : "";
  const p = new URLSearchParams((location.search.replace(/^\?/, "") + "&" + hashQ).replace(/^&/, ""));
  if (p.get("q")) state.q = p.get("q").toLowerCase();
  if (p.get("cat") && cats.includes(p.get("cat"))) state.cat = p.get("cat");
  if (p.get("store") && stores.includes(p.get("store"))) state.store = p.get("store");
}

readQuery();
render();
window.addEventListener("hashchange", render);

// Full list loads right after first paint; the Top 10 are already on screen.
import("./data-rest.js").then((m) => {
  all = [...deals, ...m.rest];
  restLoaded = true;
  const freshCats = ["All", ...new Set(all.map((d) => d.cat))];
  const freshStores = ["All", ...new Set(all.map((d) => d.store))];
  cats.splice(0, cats.length, ...freshCats);
  stores.splice(0, stores.length, ...freshStores);
  render();
}).catch(() => { /* the Top 10 still stand on their own */ });
