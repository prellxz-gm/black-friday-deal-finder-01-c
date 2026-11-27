// Deal Score: depth vs the usual 42% Black Friday markdown, dollars saved, deep-cut bonus.
// score = min(100, round(pct * 1.2 + min(saved / 10, 15) + bonus))
// bonus = 10 when the cut is 50% or more, 5 when it is 42% or more, else 0.
export function score(d) {
  const pct = ((d.was - d.price) / d.was) * 100;
  const saved = d.was - d.price;
  const bonus = pct >= 50 ? 10 : pct >= 42 ? 5 : 0;
  return Math.min(100, Math.round(pct * 1.2 + Math.min(saved / 10, 15) + bonus));
}
export function pctOf(d) { return ((d.was - d.price) / d.was) * 100; }
// One-decimal percent, rounded DOWN, so a 49.98% cut never prints as "50.0% off"
// next to a +5 bonus (the bonus uses the exact percent).
export function pct1(d) { return Math.floor(pctOf(d) * 10) / 10; }
export function savedOf(d) { return d.was - d.price; }
export function bonusOf(d) { const p = pctOf(d); return p >= 50 ? 10 : p >= 42 ? 5 : 0; }
export function verdict(s) {
  return s >= 85 ? "Top bargain" : s >= 70 ? "Strong cut" : s >= 50 ? "Decent cut" : "Thin cut";
}
export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1");
}
export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toISOString().slice(0, 16).replace("T", " ") + " UTC";
}
