import { score, pctOf, pct1, savedOf, bonusOf, verdict, money, checkedLabel } from "./score.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function badgeClass(s) {
  return s >= 85 ? "top" : s >= 70 ? "strong" : s >= 50 ? "decent" : "thin";
}

function innerHTML(d) {
  const s = score(d), p = pctOf(d);
  return `<h3><a href="#/deal/${d.id}">${esc(d.title)}</a></h3>
    <p class="meta">${esc(d.store)} · ${esc(d.cat)}</p>
    <p><span class="price">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">${p.toFixed(0)}% off</span></p>
    <p class="parts"><span class="score">Score ${s}</span><span class="badge ${badgeClass(s)}">${verdict(s)}</span><br>
    ${pct1(d).toFixed(1)}% off · ${money(savedOf(d))} saved · +${bonusOf(d)} deep-cut bonus</p>
    <p class="ev">${verdict(s) === "Top bargain" ? "Beats the usual 42% markdown by a wide margin — the deepest cut in its category." : verdict(s) === "Strong cut" ? "Well past the usual 42% markdown, with real dollars saved." : verdict(s) === "Decent cut" ? "Past the usual 42% markdown, worth a look before it sells out." : "A small cut versus the usual 42% markdown — check the price at checkout."}</p>
    <a class="go" href="${esc(d.url)}" target="_blank" rel="noopener">See it at ${esc(d.store)} →</a>
    <p class="src">Checked ${checkedLabel(d.checked)} · via ${esc(d.src)}</p>`;
}

export function cardHTML(d) {
  return `<article class="card">${innerHTML(d)}</article>`;
}

export function rankedHTML(list) {
  return `<ol class="ranked">` + list.map((d, i) => {
    const s = score(d), p = pctOf(d);
    return `<li><span class="rank${i === 0 ? " t1" : ""}">${i + 1}</span>
      <div class="rbody"><h3><a href="#/deal/${d.id}">${esc(d.title)}</a></h3>
      <p class="meta">${esc(d.store)} · ${esc(d.cat)} · ${pct1(d).toFixed(1)}% off · ${money(savedOf(d))} saved · +${bonusOf(d)} bonus</p></div>
      <div class="rprice"><span class="price">${money(d.price)}</span><span class="was">${money(d.was)}</span>
      <span class="score">Score ${s}</span><span class="badge ${badgeClass(s)}">${verdict(s)}</span>
      <a class="go" href="${esc(d.url)}" target="_blank" rel="noopener">See it →</a></div></li>`;
  }).join("") + `</ol>`;
}

export function compareHTML(compare) {
  return compare.map((c) => {
    const min = Math.min(...c.rows.map((r) => r[1]));
    const rows = c.rows.map(([store, price]) =>
      `<tr${price === min ? ' class="cheap"' : ""}><td>${esc(store)}</td><td>${money(price)}</td><td>${price === min ? "Cheapest" : "+" + money(price - min) + " more"}</td></tr>`).join("");
    return `<h2>${esc(c.title)}</h2><table><tr><th>Store</th><th>Price</th><th>vs cheapest</th></tr>${rows}</table><p class="note">${esc(c.note)}</p>`;
  }).join("");
}

export function detailHTML(d, all) {
  const s = score(d), p = pctOf(d);
  const sameCat = all.filter((x) => x.cat === d.cat && x.id !== d.id)
    .sort((a, b) => score(b) - score(a)).slice(0, 3);
  return `<p class="back"><a href="#/">← Back to the ranked deals</a></p>
  <div class="detail"><h1>${esc(d.title)}</h1>
  <p class="meta">${esc(d.store)} · ${esc(d.cat)}</p>
  <p><span class="price">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">${p.toFixed(0)}% off</span></p>
  <p class="parts"><span class="score">Score ${s}</span><span class="badge ${badgeClass(s)}">${verdict(s)}</span></p>
  <dl>
    <dt>How the score adds up</dt><dd>${pct1(d).toFixed(1)}% off × 1.2 = ${(p * 1.2).toFixed(1)} points, plus ${money(savedOf(d))} saved (capped at 15 points: ${Math.min(savedOf(d) / 10, 15).toFixed(1)}), plus a ${bonusOf(d)}-point deep-cut bonus for beating the usual 42% markdown. Total ${s} / 100.</dd>
    <dt>Usual price</dt><dd>${money(d.was)} — the price the store showed before the Black Friday cut.</dd>
    <dt>You save</dt><dd>${money(savedOf(d))} (${pct1(d).toFixed(1)}% off).</dd>
    <dt>Checked</dt><dd>${checkedLabel(d.checked)}, via ${esc(d.src)}.</dd>
    <dt>Verdict</dt><dd>${verdict(s)} — ${p >= 50 ? "more than half off, well past the usual 42% markdown." : p >= 42 ? "past the usual 42% markdown." : "below the usual 42% markdown, so the saving is modest."}</dd>
  </dl>
  <a class="go" href="${esc(d.url)}" target="_blank" rel="noopener">See it at ${esc(d.store)} →</a>
  <p class="src">Prices move all day on Black Friday — confirm the price at checkout.</p></div>
  ${sameCat.length ? `<h2>More in ${esc(d.cat)}</h2><div class="grid">${sameCat.map((x) => cardHTML(x)).join("")}</div>` : ""}`;
}
