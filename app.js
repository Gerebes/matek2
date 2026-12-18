/* Matek 2 – alkalmazás logika. A tananyag a content.js-ben van. */
"use strict";

/* ================= TÁROLÁS ================= */
var STORE_KEY = "matek2_v2", OLD_KEY = "matek2_kartyak_v1";
var DAY = 86400000, INTERVALS = [0, 1, 2, 4, 8, 16];
var S = load();

function load() {
  var s = null;
  try { s = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { s = null; }
  if (!s || typeof s !== "object") s = {};
  s.items = s.items || {}; s.log = s.log || []; s.days = s.days || {}; s.exams = s.exams || [];
  s.match = s.match || {}; s.gen = s.gen || {}; s.tot = s.tot || {n: 0, ok: 0};
  s.set = Object.assign({theme: "auto", len: 10, topics: Object.keys(TOPICS), ahead: false}, s.set || {});
  s.seen = s.seen || [];
  Object.keys(TOPICS).forEach(function (k) {
    if (s.seen.indexOf(k) < 0) { s.seen.push(k); if (s.set.topics.indexOf(k) < 0) s.set.topics.push(k); }
  });
  if (!s.migrated) {
    try {
      var old = JSON.parse(localStorage.getItem(OLD_KEY) || "{}") || {};
      Object.keys(old).forEach(function (id) {
        if (!s.items[id]) s.items[id] = {box: old[id].box || 0, due: old[id].due || 0, ok: 0, bad: 0};
      });
    } catch (e) {}
    s.migrated = 1;
  }
  return s;
}
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) {} }

/* ================= SEGÉDEK ================= */
function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]; }); }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function rndNZ(a, b) { var v; do { v = rnd(a, b); } while (v === 0); return v; }
function pickOne(a) { return a[Math.floor(Math.random() * a.length)]; }
function dayKey(ts) { var d = new Date(ts); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function strip(html) { var d = document.createElement("div"); d.innerHTML = html; return d.textContent || ""; }
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
function frac(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); n /= g; d /= g; return d === 1 ? fmt(n) : fmt(n) + "/" + d; }
function fmt(n) {
  if (Math.abs(n - Math.round(n)) < 1e-9) n = Math.round(n);
  else n = parseFloat(n.toFixed(4));
  return String(n).replace("-", "−").replace(".", ",");
}
function P(n) { return n < 0 ? "(" + fmt(n) + ")" : fmt(n); } /* negatív szám zárójelben */
function norm(s) {
  return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/₀/g, "0").replace(/²/g, "2").replace(/³/g, "3").replace(/[−–]/g, "-")
    .replace(/\^/g, "").replace(/[′'_]/g, "").replace(/ℝ/g, "r").replace(/\s+/g, "").replace(/[.,;:!?]+$/, "");
}
function parseNum(s) {
  s = String(s).trim().replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/,/g, ".");
  if (!s) return NaN;
  var m = s.match(/^([-+]?\d*\.?\d+)\/([-+]?\d*\.?\d+)$/);
  if (m) return parseFloat(m[1]) / parseFloat(m[2]);
  return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
}
function numEq(a, b) { return Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)); }

var timers = [];
function stopTimers() { timers.forEach(clearInterval); timers = []; }

/* ================= HALADÁS ================= */
function st(id) { return S.items[id] || {box: 0, due: 0, ok: 0, bad: 0}; }
function isDue(it) { return st(it.id).due <= Date.now(); }
function inScope(it) { return S.set.topics.indexOf(it.t) >= 0 && (!it.ahead || S.set.ahead); }
var CUR_T = null; /* az indításkor kiválasztott anyagrészek */
function inSel(it) { return CUR_T ? CUR_T.indexOf(it.t) >= 0 : inScope(it); }
function aheadTopic(t) { var a = Q.filter(function (q) { return q.t === t; }); return a.length > 0 && a.every(function (q) { return q.ahead; }); }

function record(it, ok) {
  var d = dayKey(Date.now());
  S.days[d] = (S.days[d] || 0) + 1;
  S.tot.n++; if (ok) S.tot.ok++;
  S.log.push({d: d, k: it.type, t: it.t, ok: ok ? 1 : 0, id: it.gen ? "gen:" + it.gen : it.id});
  if (S.log.length > 4000) S.log = S.log.slice(-4000);
  if (it.gen) {
    var g = S.gen[it.gen] || (S.gen[it.gen] = {ok: 0, bad: 0});
    if (ok) g.ok++; else g.bad++;
  } else {
    var s = S.items[it.id] || (S.items[it.id] = {box: 0, due: 0, ok: 0, bad: 0});
    if (ok) { s.ok++; s.box = Math.min(s.box + 1, INTERVALS.length - 1); s.due = Date.now() + INTERVALS[s.box] * DAY; }
    else { s.bad++; s.box = 0; s.due = 0; }
    s.last = Date.now();
  }
  save();
}

function streak() {
  var n = 0, t = Date.now();
  if (!S.days[dayKey(t)]) t -= DAY;
  while (S.days[dayKey(t)]) { n++; t -= DAY; }
  return n;
}
function mastery(topic) {
  var items = Q.filter(function (q) { return q.t === topic && (!q.ahead || S.set.ahead); });
  if (!items.length) return null;
  var sum = 0; items.forEach(function (q) { sum += Math.min(st(q.id).box, 3) / 3; });
  return Math.round(100 * sum / items.length);
}

/* Elemek kiválasztása: esedékes és gyengébb elemek előre */
function pick(filterFn, n) {
  var pool = shuffle(Q.filter(function (q) { return inSel(q) && filterFn(q); }));
  pool.sort(function (a, b) { return (isDue(a) ? 0 : 1) - (isDue(b) ? 0 : 1) || st(a.id).box - st(b.id).box; });
  return pool.slice(0, n);
}

/* ================= GENERÁTOROK (végtelen számolós feladat) ================= */
var SUP = {0: "", 1: "", 2: "²", 3: "³", 4: "⁴"};
function mono(c, ex, ey) {
  var v = (ex > 0 ? "x" + SUP[ex] : "") + (ey > 0 ? "y" + SUP[ey] : "");
  return {neg: c < 0, body: (Math.abs(c) === 1 && v ? "" : String(Math.abs(c))) + v};
}
function poly(terms) {
  terms = terms.filter(function (t) { return t.c !== 0; });
  if (!terms.length) return "0";
  return terms.map(function (t, i) { var m = mono(t.c, t.ex, t.ey); return i === 0 ? (m.neg ? "−" : "") + m.body : (m.neg ? " − " : " + ") + m.body; }).join("");
}
function substTerm(t, x0, y0) {
  var f = [];
  if (Math.abs(t.c) !== 1 || (!t.ex && !t.ey)) f.push(fmt(t.c));
  if (t.ex > 0) f.push("(" + fmt(x0) + ")" + SUP[t.ex]);
  if (t.ey > 0) f.push("(" + fmt(y0) + ")" + SUP[t.ey]);
  return (t.c === -1 && (t.ex || t.ey) ? "−" : "") + f.join("·");
}
function evalTerm(t, x0, y0) { return t.c * Math.pow(x0, t.ex) * Math.pow(y0, t.ey); }
function joinSigned(parts) { /* számokból "a + b − c" */
  return parts.map(function (v, i) { return i === 0 ? fmt(v) : (v < 0 ? " − " + fmt(-v) : " + " + fmt(v)); }).join("");
}
function mcqFrom(correct, distractors) {
  var opts = [correct];
  distractors.forEach(function (d) { if (opts.indexOf(d) < 0 && opts.length < 4) opts.push(d); });
  return {o: opts, a: 0};
}

var GEN = {
  szint: {name: "Szintvonal (x² + y² + c)", t: "szem", fn: function () {
    var c = rnd(-6, 6), kind = Math.random(), r = 0, rhs;
    if (kind < 0.6) { r = rnd(1, 6); rhs = r * r; } else if (kind < 0.8) { rhs = 0; } else { rhs = -rnd(1, 9); }
    var z0 = rhs + c;
    var fs = "x² + y²" + (c > 0 ? " + " + c : c < 0 ? " − " + (-c) : "");
    var correct = rhs > 0 ? "kör, r = " + r : rhs === 0 ? "egyetlen pont: az origó" : "üres halmaz";
    var m = mcqFrom(correct, shuffle([rhs > 0 ? "kör, r = " + rhs : "kör, r = " + Math.abs(z0 || 1),
      "kör, r = " + Math.abs(z0) , rhs !== 0 ? "egyetlen pont: az origó" : "üres halmaz", rhs >= 0 ? "üres halmaz" : "kör, r = " + Math.round(Math.sqrt(-rhs) * 100) / 100,
      "kör, r = " + (r + 1), "parabola"]).filter(function (x) { return x !== "kör, r = 0"; }));
    return {gen: "szint", type: "mcq", t: "szem", q: "f(x; y) = " + fs + ". Mi a szintvonal z₀ = " + fmt(z0) + " esetén?", o: m.o, a: m.a,
      h: ["Írd fel: " + fs + " = " + fmt(z0), "Rendezd: x² + y² = " + fmt(z0) + (c > 0 ? " − " + c : c < 0 ? " + " + (-c) : "") + " = " + fmt(rhs), "x² + y² = r² kör; = 0 egy pont; < 0 üres"],
      e: "x² + y² = " + fmt(z0) + (c ? (c > 0 ? " − " + c : " + " + (-c)) : "") + " = " + fmt(rhs) + ". " + (rhs > 0 ? "Kör, r = √" + rhs + " = " + r + "." : rhs === 0 ? "Csak az origó." : "Négyzetek összege nem lehet negatív: üres.")};
  }},
  reteg: {name: "Rétegvonal mélypontja", t: "szem", fn: function () {
    var a = rnd(1, 3), b = rnd(1, 3), fix = Math.random() < 0.5 ? "x" : "y", v0 = rndNZ(-4, 4);
    var fs = poly([{c: a, ex: 2, ey: 0}, {c: b, ex: 0, ey: 2}]);
    var k = fix === "x" ? a : b, other = fix === "x" ? (b === 1 ? "" : b) + "y²" : (a === 1 ? "" : a) + "x²";
    var val = k * v0 * v0;
    return {gen: "reteg", type: "num", t: "szem", q: "f(x; y) = " + fs + ". Írd fel a " + fix + "₀ = " + fmt(v0) + " rétegvonalat! Mennyi z a parabola mélypontjában?", a: val,
      h: ["Írd a(z) " + fix + " helyére zárójelben: " + (k === 1 ? "" : k + "·") + "(" + fmt(v0) + ")²", "(" + fmt(v0) + ")² = " + v0 * v0, "A mélypont ott van, ahol a másik változó 0."],
      e: "z = " + (k === 1 ? "" : k + "·") + "(" + fmt(v0) + ")² + " + other + " = " + val + " + " + other + ". Parabola, mélypontja: z = " + val + "."};
  }},
  parc: {name: "Parciális derivált egy pontban", t: "parc", fn: function () {
    var m = rnd(1, 3), n = rnd(1, 2), p = rnd(1, 3), q = rnd(1, 3);
    var F = [{c: rndNZ(-5, 5), ex: m, ey: n}, {c: rndNZ(-5, 5), ex: p, ey: 0}, {c: rndNZ(-5, 5), ex: 0, ey: q}];
    var w = Math.random() < 0.5 ? "x" : "y", x0 = rnd(-3, 3), y0 = rnd(-3, 3);
    var D = w === "x" ? [{c: F[0].c * m, ex: m - 1, ey: n}, {c: F[1].c * p, ex: p - 1, ey: 0}]
                      : [{c: F[0].c * n, ex: m, ey: n - 1}, {c: F[2].c * q, ex: 0, ey: q - 1}];
    var vals = D.map(function (t) { return evalTerm(t, x0, y0); }), val = vals[0] + vals[1];
    var sub = D.map(function (t) { return substTerm(t, x0, y0); }).join(" + ").replace(/\+ −/g, "− ");
    var constTerm = w === "x" ? poly([F[2]]) : poly([F[1]]);
    return {_chk: {F: F, w: w, x0: x0, y0: y0}, gen: "parc", type: "num", t: "parc", q: "f(x; y) = " + poly(F) + "<br>Számold ki: f<sub>" + w + "</sub>′(" + fmt(x0) + "; " + fmt(y0) + ") = ?", a: val,
      h: [w + " szerint deriválunk, a másik változó konstans. A(z) " + constTerm + " tag deriváltja 0.", "f<sub>" + w + "</sub>′(x; y) = " + poly(D), "Behelyettesítés zárójelekkel: " + sub],
      e: "f<sub>" + w + "</sub>′(x; y) = " + poly(D) + "<br>f<sub>" + w + "</sub>′(" + fmt(x0) + "; " + fmt(y0) + ") = " + sub + " = " + joinSigned(vals) + " = <b>" + fmt(val) + "</b>"};
  }},
  ert: {name: "Értelmezési tartomány", t: "ert", fn: function () {
    var k = rnd(2, 6), j = rnd(1, 4), T = pickOne([0, 1, 2, 3, 4, 5]), x;
    if (T === 0) x = {q: "√(" + k * k + " − x² − y²)", c: "x² + y² ≤ " + k * k + ": zárt körlap, r = " + k, d: ["x² + y² < " + k * k + ": nyílt körlap, r = " + k, "x² + y² ≥ " + k * k + ": a körön kívül", "x² + y² ≤ " + k * k + ": zárt körlap, r = " + k * k], h: ["Gyök alatt: ≥ 0", k * k + " − x² − y² ≥ 0 ⇔ x² + y² ≤ " + k * k]};
    else if (T === 1) x = {q: "ln(y − " + j + "x)", c: "y > " + j + "x: az egyenes feletti nyílt félsík", d: ["y ≥ " + j + "x: félsík a határral", "y < " + j + "x: az egyenes alatti félsík", "x > 0 és y > 0"], h: ["ln argumentuma > 0", "y − " + j + "x > 0 ⇔ y > " + j + "x"]};
    else if (T === 2) x = {q: "1 / (x − " + j + ")", c: "x ≠ " + j + ": a sík az x = " + j + " egyenes nélkül", d: ["x > " + j, "x ≠ " + j + " és y ≠ 0", "az egész sík"], h: ["Nevező ≠ 0", "x − " + j + " ≠ 0"]};
    else if (T === 3) x = {q: "√(y − " + (j === 1 ? "" : j) + "x²)", c: "y ≥ " + (j === 1 ? "" : j) + "x²: a parabola és felette", d: ["y ≤ " + (j === 1 ? "" : j) + "x²: a parabola és alatta", "y > " + (j === 1 ? "" : j) + "x²: csak a parabola felett", "x ≥ 0"], h: ["Gyök alatt: ≥ 0", "Rendezd y-ra"]};
    else if (T === 4) x = {q: "√x · ln y", c: "x ≥ 0 és y > 0", d: ["x > 0 és y > 0", "x ≥ 0 vagy y > 0", "x ≥ 0 és y ≥ 0"], h: ["Két feltétel van, mindkettő kell (ÉS).", "√x: x ≥ 0;  ln y: y > 0"]};
    else x = {q: "1 / (x² + y²)", c: "(x; y) ≠ (0; 0): a sík az origó nélkül", d: ["x ≠ 0 és y ≠ 0: a tengelyek nélkül", "x² + y² > 1", "az egész sík"], h: ["Nevező ≠ 0", "x² + y² = 0 csak az origóban"]};
    var mq = mcqFrom(x.c, x.d);
    return {gen: "ert", type: "mcq", t: "ert", q: "f(x; y) = " + x.q + ". Mi az értelmezési tartomány?", o: mq.o, a: 0, h: x.h, e: x.h.join(" → ") + " → " + x.c + "."};
  }},
  helyett: {name: "Helyettesítési érték (zárójel!)", t: "ert", fn: function () {
    var F = [{c: rndNZ(-4, 4), ex: 2, ey: 0}, {c: rndNZ(-4, 4), ex: 0, ey: 1}, {c: rndNZ(-4, 4), ex: 1, ey: 1}];
    var x0 = rndNZ(-4, 4), y0 = rndNZ(-4, 4);
    if (x0 > 0 && y0 > 0) x0 = -x0;
    var vals = F.map(function (t) { return evalTerm(t, x0, y0); }), val = vals.reduce(function (a, b) { return a + b; }, 0);
    var sub = F.map(function (t) { return substTerm(t, x0, y0); }).join(" + ").replace(/\+ −/g, "− ");
    return {_chk: {F: F, x0: x0, y0: y0}, gen: "helyett", type: "num", t: "ert", q: "f(x; y) = " + poly(F) + ". Mennyi f(" + fmt(x0) + "; " + fmt(y0) + ")?", a: val,
      h: ["Minden x és y helyére zárójelben írd a számot: " + sub, "Tagonként: " + joinSigned(vals)],
      e: sub + " = " + joinSigned(vals) + " = <b>" + fmt(val) + "</b>"};
  }},
  alap: {name: "Számolási alapok (előjel, zárójel, tört)", t: "alap", fn: function () {
    var a = rnd(2, 9), b = rnd(2, 9), T = rnd(0, 9), q, ans, e, disp;
    if (T === 0) { q = "(−" + a + ")²"; ans = a * a; e = "(−" + a + ")·(−" + a + ") = " + a * a; }
    else if (T === 1) { q = "−" + a + "²"; ans = -a * a; e = "Zárójel nélkül csak a " + a + "-t emeljük négyzetre: −(" + a + "²) = −" + a * a; }
    else if (T === 2) { a = rnd(2, 5); q = "(−" + a + ")³"; ans = -a * a * a; e = "Páratlan kitevő: az előjel megmarad, −" + a * a * a; }
    else if (T === 3) { q = b + " − (−" + a + ")"; ans = a + b; e = "Kivonni egy negatívat = hozzáadni: " + b + " + " + a + " = " + (a + b); }
    else if (T === 4) { q = "−(" + a + " − " + b + ")"; ans = b - a; e = "A zárójel előtti − minden tag előjelét megfordítja: −" + a + " + " + b + " = " + fmt(b - a); }
    else if (T === 5 || T === 6) {
      var qd = rnd(2, 6), sd = rnd(2, 7); while (sd === qd) sd = rnd(2, 7);
      var p = rnd(1, qd - 1), r = rnd(1, sd - 1); while (gcd(p, qd) > 1) p = rnd(1, qd - 1); while (gcd(r, sd) > 1) r = rnd(1, sd - 1);
      var plus = T === 5, n = plus ? p * sd + r * qd : p * sd - r * qd, d = qd * sd;
      q = p + "/" + qd + (plus ? " + " : " − ") + r + "/" + sd; ans = n / d; disp = frac(n, d);
      e = "Közös nevező " + d + ": " + (p * sd) + "/" + d + (plus ? " + " : " − ") + (r * qd) + "/" + d + " = " + fmt(n) + "/" + d + (fmt(n) + "/" + d !== disp ? " = " + disp : "");
    } else if (T === 7) {
      var q2 = rnd(2, 7), s2 = rnd(2, 7), p2 = rnd(1, 6), r2 = rnd(1, 6); while (gcd(p2, q2) > 1) p2 = rnd(1, 6); while (gcd(r2, s2) > 1) r2 = rnd(1, 6);
      q = "(" + p2 + "/" + q2 + ") : (" + r2 + "/" + s2 + ")"; ans = (p2 * s2) / (q2 * r2); disp = frac(p2 * s2, q2 * r2);
      e = "Törttel osztás = szorzás a reciprokkal: " + p2 + "/" + q2 + " · " + s2 + "/" + r2 + " = " + (p2 * s2) + "/" + (q2 * r2) + ((p2 * s2) + "/" + (q2 * r2) !== disp ? " = " + disp : "");
    } else if (T === 8) { var k = rnd(2, 4), mm = rnd(1, 9); q = k + "·(−" + a + ")² − " + mm; ans = k * a * a - mm; e = "Előbb hatvány: (−" + a + ")² = " + a * a + ", aztán szorzás: " + k * a * a + ", végül kivonás: " + ans; }
    else { var c1 = rnd(2, 6); q = "−" + c1 + "·(" + a + " − " + (a + b) + ")"; ans = -c1 * (-b); e = "Zárójel: " + a + " − " + (a + b) + " = −" + b + ", majd −" + c1 + "·(−" + b + ") = " + ans; }
    return {gen: "alap", type: "num", t: "alap", q: q + " = ?" + (disp ? " <span class='muted'>(tört alakban, pl. 5/6)</span>" : ""), a: ans, disp: disp, h: ["Lassan: zárójel → hatvány → szorzás/osztás → összeadás/kivonás. Negatív szám mindig zárójelben."], e: e + (disp ? "" : "")};
  }},
  masod: {name: "Másodrendű parciális derivált", t: "deriv", ahead: true, fn: function () {
    var F = [{c: rndNZ(-4, 4), ex: rnd(1, 3), ey: rnd(1, 3)}, {c: rndNZ(-4, 4), ex: rnd(2, 4), ey: 0}, {c: rndNZ(-4, 4), ex: 0, ey: rnd(2, 4)}];
    var ord = pickOne(["xx", "yy", "xy", "yx"]), x0 = rnd(-2, 2), y0 = rnd(-2, 2);
    var D1 = dterms(F, ord[0]), D2 = dterms(D1, ord[1]), val = evalP(D2, x0, y0);
    var lab = "f<sub>" + ord + "</sub>″", mixed = ord[0] !== ord[1];
    return {_chk: {F: F, ord: ord, x0: x0, y0: y0}, gen: "masod", type: "num", t: "deriv", q: "f(x; y) = " + poly(F) + "<br>Számold ki: " + lab + "(" + fmt(x0) + "; " + fmt(y0) + ") = ?" + (mixed ? ' <span class="muted small">(' + lab + ": előbb " + ord[0] + ", majd " + ord[1] + " szerint)</span>" : ""), a: val,
      h: ["1. lépés: f<sub>" + ord[0] + "</sub>′(x; y) = " + poly(D1), "2. lépés: ezt " + ord[1] + " szerint deriválva: " + lab + "(x; y) = " + poly(D2), "Behelyettesítés: " + substP(D2, x0, y0)],
      e: "f<sub>" + ord[0] + "</sub>′ = " + poly(D1) + "<br>" + lab + " = " + poly(D2) + "<br>" + lab + "(" + fmt(x0) + "; " + fmt(y0) + ") = " + substP(D2, x0, y0) + " = <b>" + fmt(val) + "</b>" + (mixed ? "<br>Schwarz–Young: a másik sorrend (" + ord[1] + ord[0] + ") ugyanezt adja." : "")};
  }},
  irany: {name: "Iránymenti derivált", t: "irany", ahead: true, fn: function () {
    var F = [{c: rndNZ(-3, 3), ex: rnd(1, 2), ey: rnd(1, 2)}, {c: rndNZ(-4, 4), ex: rnd(1, 2), ey: 0}, {c: rndNZ(-4, 4), ex: 0, ey: rnd(1, 2)}];
    var x0 = rnd(-2, 2), y0 = rnd(-2, 2), A = pickOne(Object.keys(TRIG)).valueOf(), ang = +A * Math.PI / 180;
    var Dx = dterms(F, "x"), Dy = dterms(F, "y"), vx = evalP(Dx, x0, y0), vy = evalP(Dy, x0, y0);
    var val = vx * Math.cos(ang) + vy * Math.sin(ang); if (Math.abs(val) < 1e-9) val = 0;
    return {_chk: {F: F, x0: x0, y0: y0, ang: ang}, gen: "irany", type: "num", t: "irany", tol: 0.01, q: "f(x; y) = " + poly(F) + ", P₀(" + fmt(x0) + "; " + fmt(y0) + "), α = " + A + "°.<br>f<sub>α</sub>′(P₀) = ? <span class='muted small'>(2 tizedes elég)</span>", a: val,
      h: ["Képlet: f<sub>α</sub>′ = f<sub>x</sub>′·cos α + f<sub>y</sub>′·sin α", "f<sub>x</sub>′ = " + poly(Dx) + " → " + fmt(vx) + ";   f<sub>y</sub>′ = " + poly(Dy) + " → " + fmt(vy), "cos " + A + "° = " + TRIG[A][0] + ",   sin " + A + "° = " + TRIG[A][1]],
      e: "f<sub>x</sub>′(P₀) = " + fmt(vx) + ", f<sub>y</sub>′(P₀) = " + fmt(vy) + "<br>f<sub>α</sub>′ = " + P(vx) + "·" + TP(TRIG[A][0]) + " + " + P(vy) + "·" + TP(TRIG[A][1]) + " ≈ <b>" + fmt(val) + "</b>"};
  }},
  grad: {name: "Gradiens", t: "grad", ahead: true, fn: function () {
    var F = [{c: rndNZ(-3, 3), ex: rnd(1, 2), ey: rnd(1, 2)}, {c: rndNZ(-4, 4), ex: rnd(1, 2), ey: 0}, {c: rndNZ(-4, 4), ex: 0, ey: rnd(1, 2)}];
    var x0 = rnd(-2, 2), y0 = rnd(-2, 2), Dx = dterms(F, "x"), Dy = dterms(F, "y"), vx = evalP(Dx, x0, y0), vy = evalP(Dy, x0, y0);
    var head = "f(x; y) = " + poly(F) + ", P₀(" + fmt(x0) + "; " + fmt(y0) + ").<br>";
    var hs = ["f<sub>x</sub>′ = " + poly(Dx) + ",   f<sub>y</sub>′ = " + poly(Dy), "Behelyettesítve: f<sub>x</sub>′(P₀) = " + substP(Dx, x0, y0) + ",   f<sub>y</sub>′(P₀) = " + substP(Dy, x0, y0)];
    var g = "(" + fmt(vx) + "; " + fmt(vy) + ")";
    if (Math.random() < 0.5) {
      var m = mcqFrom(g, shuffle(["(" + fmt(vy) + "; " + fmt(vx) + ")", "(" + fmt(-vx) + "; " + fmt(-vy) + ")", "(" + fmt(vx) + "; " + fmt(-vy) + ")", "(" + fmt(vx + 1) + "; " + fmt(vy) + ")", "(" + fmt(vx) + "; " + fmt(vy - 1) + ")"]));
      return {_chk: {F: F, x0: x0, y0: y0}, gen: "grad", type: "mcq", t: "grad", q: head + "grad f|<sub>P₀</sub> = ?", o: m.o, a: 0, h: hs, e: "grad f|<sub>P₀</sub> = (f<sub>x</sub>′(P₀); f<sub>y</sub>′(P₀)) = <b>" + g + "</b>"};
    }
    var len = Math.sqrt(vx * vx + vy * vy);
    return {_chk: {F: F, x0: x0, y0: y0}, gen: "grad", type: "num", t: "grad", tol: 0.01, q: head + "Mekkora a legnagyobb változás sebessége P₀-ban? <span class='muted small'>(2 tizedes elég)</span>", a: len,
      h: hs.concat(["max f<sub>α</sub>′ = |grad f| = √(f<sub>x</sub>′² + f<sub>y</sub>′²)"]),
      e: "grad f|<sub>P₀</sub> = " + g + ", |grad f| = √(" + P(vx) + "² + " + P(vy) + "²) = √" + (vx * vx + vy * vy) + " ≈ <b>" + fmt(len) + "</b>"};
  }},
  integ: {name: "Határozatlan integrál (primitív függvény)", t: "itip", ahead: true, fn: function () {
    var a = rnd(2, 5), b = rnd(1, 4), k = rnd(2, 6), n = rnd(2, 5), T = rnd(0, 11), x;
    var S2 = {2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶"}, L = "(" + a + "x + " + b + ")";
    if (T === 0) x = {f: k + "x" + S2[n], c: k + "x" + S2[n + 1] + "/" + (n + 1), d: [k + "x" + S2[n + 1], k * n + "x" + (n - 1 === 1 ? "" : S2[n - 1]), k + "x" + S2[n + 1] + "/" + n], F: function (t) { return k * Math.pow(t, n + 1) / (n + 1); }, g: function (t) { return k * Math.pow(t, n); }, h: "∫ xⁿ dx = xⁿ⁺¹/(n+1)"};
    else if (T === 1) x = {f: k + "/x", c: k + "·ln|x|", d: ["ln|" + k + "x|", "−" + k + "/x²", k + "x"], F: function (t) { return k * Math.log(Math.abs(t)); }, g: function (t) { return k / t; }, h: "∫ 1/x dx = ln|x| + C, a konstans szorzó kiemelhető"};
    else if (T === 2) x = {f: "e<sup>" + a + "x</sup>", c: "e<sup>" + a + "x</sup>/" + a, d: [a + "·e<sup>" + a + "x</sup>", "e<sup>" + a + "x</sup>", "e<sup>" + a + "x+1</sup>/(" + a + "x+1)"], F: function (t) { return Math.exp(a * t) / a; }, g: function (t) { return Math.exp(a * t); }, h: "f(ax + b) szabály: Φ(ax + b)/a"};
    else if (T === 3) x = {f: "sin" + L, c: "−cos" + L + "/" + a, d: ["cos" + L + "/" + a, "−" + a + "·cos" + L, "−cos" + L], F: function (t) { return -Math.cos(a * t + b) / a; }, g: function (t) { return Math.sin(a * t + b); }, h: "∫ sin = −cos, és osztani kell a-val"};
    else if (T === 4) x = {f: "cos(" + a + "x)", c: "sin(" + a + "x)/" + a, d: ["−sin(" + a + "x)/" + a, a + "·sin(" + a + "x)", "sin(" + a + "x)"], F: function (t) { return Math.sin(a * t) / a; }, g: function (t) { return Math.cos(a * t); }, h: "∫ cos = sin, és osztani kell a-val"};
    else if (T === 5) x = {f: "1/" + L, c: "ln|" + a + "x + " + b + "|/" + a, d: ["ln|" + a + "x + " + b + "|", a + "·ln|" + a + "x + " + b + "|", "−1/" + L + "²"], F: function (t) { return Math.log(Math.abs(a * t + b)) / a; }, g: function (t) { return 1 / (a * t + b); }, h: "f(ax + b) szabály az 1/x-re"};
    else if (T === 6) x = {f: L + S2[n], c: L + S2[n + 1] + "/" + (a * (n + 1)), d: [L + S2[n + 1] + "/" + (n + 1), a + "·" + L + S2[n + 1] + "/" + (n + 1), L + S2[n + 1] + "/" + (a * n)], F: function (t) { return Math.pow(a * t + b, n + 1) / (a * (n + 1)); }, g: function (t) { return Math.pow(a * t + b, n); }, h: "f(ax + b) szabály: (ax + b)ⁿ⁺¹ / (a·(n+1))"};
    else if (T === 7) x = {f: "2x/(x² + " + b + ")", c: "ln(x² + " + b + ")", d: ["1/(x² + " + b + ")", "2·ln(x² + " + b + ")", "(x² + " + b + ")²/2"], F: function (t) { return Math.log(t * t + b); }, g: function (t) { return 2 * t / (t * t + b); }, h: "f′/f típus: f = x² + " + b + ", f′ = 2x"};
    else if (T === 8) x = {f: "x·(x² + " + b + ")" + S2[n], c: "(x² + " + b + ")" + S2[n + 1] + "/" + (2 * (n + 1)), d: ["(x² + " + b + ")" + S2[n + 1] + "/" + (n + 1), "(x² + " + b + ")" + S2[n + 1] + "/" + (2 * n), "x²·(x² + " + b + ")" + S2[n + 1] + "/" + (2 * (n + 1))], F: function (t) { return Math.pow(t * t + b, n + 1) / (2 * (n + 1)); }, g: function (t) { return t * Math.pow(t * t + b, n); }, h: "f′·fᵅ típus: f = x² + " + b + ", f′ = 2x, ezért ½-del szorzunk"};
    else if (T === 9) x = {f: k + "/(1 + x²)", c: k + "·arctg x", d: [k + "·ln(1 + x²)", k + "·arcsin x", "−" + k + "·arctg x"], F: function (t) { return k * Math.atan(t); }, g: function (t) { return k / (1 + t * t); }, h: "∫ 1/(1 + x²) dx = arctg x + C"};
    else if (T === 10) x = {f: "sin²(" + a + "x)", c: "x/2 − sin(" + 2 * a + "x)/" + 4 * a, d: ["x/2 + sin(" + 2 * a + "x)/" + 4 * a, "sin³(" + a + "x)/3", "x/2 − sin(" + 2 * a + "x)/" + 2 * a], F: function (t) { return t / 2 - Math.sin(2 * a * t) / (4 * a); }, g: function (t) { return Math.pow(Math.sin(a * t), 2); }, h: "Linearizálás: sin²α = ½(1 − cos 2α)"};
    else x = {f: "cos²(" + a + "x)", c: "x/2 + sin(" + 2 * a + "x)/" + 4 * a, d: ["x/2 − sin(" + 2 * a + "x)/" + 4 * a, "cos³(" + a + "x)/3", "x/2 + sin(" + 2 * a + "x)/" + 2 * a], F: function (t) { return t / 2 + Math.sin(2 * a * t) / (4 * a); }, g: function (t) { return Math.pow(Math.cos(a * t), 2); }, h: "Linearizálás: cos²α = ½(1 + cos 2α)"};
    var m = mcqFrom(x.c + " + C", x.d.map(function (d) { return d + " + C"; }));
    return {_chk: {F: x.F, g: x.g}, gen: "integ", type: "mcq", t: "itip", q: "∫ " + x.f + " dx = ?", o: m.o, a: 0, h: [x.h, "Ellenőrzés: deriváld a jelöltet, vissza kell kapnod az integrandust."], e: x.h + ". Deriválással ellenőrizhető: (" + x.c + ")′ = " + x.f + "."};
  }},
  hatint: {name: "Határozott integrál (Newton–Leibniz)", t: "nl", ahead: true, fn: function () {
    var c1 = rndNZ(-3, 3), c2 = rnd(-4, 4), c3 = rnd(-5, 5), p = rnd(-2, 1), q = rnd(p + 1, 3);
    var F = [{c: c1, ex: 2, ey: 0}, {c: c2, ex: 1, ey: 0}, {c: c3, ex: 0, ey: 0}];
    var N = 2 * c1 * (q * q * q - p * p * p) + 3 * c2 * (q * q - p * p) + 6 * c3 * (q - p), val = N / 6, disp = frac(N, 6);
    var cf = function (n, d) { var f = frac(n, d); return f.indexOf("/") >= 0 ? "(" + f + ")" : f; };
    var Phi = [c1 ? cf(c1, 3) + "x³" : "", c2 ? cf(c2, 2) + "x²" : "", c3 ? fmt(c3) + "x" : ""].filter(function (z) { return z; }).join(" + ")
      .replace(/\+ \(−([^)]*)\)/g, "− ($1)").replace(/\+ −/g, "− ").replace(/(^|[\s−(])1x/g, "$1x");
    var PhiAt = function (v) { return frac(2 * c1 * v * v * v + 3 * c2 * v * v + 6 * c3 * v, 6); };
    return {_chk: {F: F, p: p, q: q}, gen: "hatint", type: "num", t: "nl", tol: 0.01, disp: disp, q: "∫ (" + poly(F) + ") dx, a határok: " + fmt(p) + " és " + fmt(q) + ". Mennyi? <span class='muted small'>(tört is jó, pl. 16/3)</span>", a: val,
      h: ["Primitív függvény: Φ(x) = " + Phi, "Φ(" + fmt(q) + ") = " + PhiAt(q) + ",  Φ(" + fmt(p) + ") = " + PhiAt(p) + "  (negatív számot zárójelben helyettesíts!)", "Newton–Leibniz: Φ(" + fmt(q) + ") − Φ(" + fmt(p) + ")"],
      e: "Φ(x) = " + Phi + "<br>Φ(" + fmt(q) + ") − Φ(" + fmt(p) + ") = " + PhiAt(q) + " − " + P(+0 + 0) .replace("0", "(" + PhiAt(p) + ")") + " = <b>" + disp + "</b>"};
  }},
  terulet: {name: "Két görbe közti terület", t: "alk", ahead: true, fn: function () {
    var r1 = rnd(-3, 2), r2 = rnd(r1 + 1, 4), m = rnd(-2, 2), n = rnd(-3, 3);
    var P2 = [{c: 1, ex: 2, ey: 0}, {c: m - (r1 + r2), ex: 1, ey: 0}, {c: r1 * r2 + n, ex: 0, ey: 0}], L1 = [{c: m, ex: 1, ey: 0}, {c: n, ex: 0, ey: 0}];
    var d = r2 - r1, N = d * d * d, val = N / 6, disp = frac(N, 6);
    return {_chk: {r1: r1, r2: r2, P2: P2, L1: L1}, gen: "terulet", type: "num", t: "alk", tol: 0.01, disp: disp, q: "f(x) = " + poly(P2) + " és g(x) = " + poly(L1) + ". Mekkora a két grafikon által közrezárt terület? <span class='muted small'>(tört is jó)</span>", a: val,
      h: ["Metszéspontok: f(x) = g(x) ⇒ " + poly([{c: 1, ex: 2, ey: 0}, {c: -(r1 + r2), ex: 1, ey: 0}, {c: r1 * r2, ex: 0, ey: 0}]) + " = 0 ⇒ x = " + fmt(r1) + " és x = " + fmt(r2), "Közöttük g van felül: T = ∫ (g − f) dx = ∫ (" + poly([{c: -1, ex: 2, ey: 0}, {c: r1 + r2, ex: 1, ey: 0}, {c: -r1 * r2, ex: 0, ey: 0}]) + ") dx, " + fmt(r1) + "-től " + fmt(r2) + "-ig", "Primitív függvény, majd Newton–Leibniz (zárójelek!)"],
      e: "Metszéspontok: " + fmt(r1) + " és " + fmt(r2) + ". T = ∫ (g − f) dx = <b>" + disp + "</b> ≈ " + fmt(val)};
  }},
  trapez: {name: "Trapézmódszer", t: "alk", ahead: true, fn: function () {
    var T = rnd(0, 2), n = pickOne([2, 4]), a, b, f, fs;
    if (T === 0) { var k = rnd(1, 3); a = 0; b = 2; f = function (x) { return k * x * x + 1; }; fs = "(" + (k === 1 ? "" : k) + "x² + 1)"; }
    else if (T === 1) { a = 1; b = 2; f = function (x) { return 1 / x; }; fs = "1/x"; }
    else { a = 0; b = 1; f = function (x) { return Math.exp(x); }; fs = "eˣ"; }
    var h = (b - a) / n, xs = [], s = 0; for (var i = 0; i <= n; i++) { xs.push(a + i * h); s += (i === 0 || i === n ? 0.5 : 1) * f(a + i * h); }
    var val = h * s;
    return {_chk: {f: f, a: a, b: b, n: n}, gen: "trapez", type: "num", t: "alk", tol: 0.01, q: "Közelítsd trapézmódszerrel: ∫ " + fs + " dx, [" + a + "; " + b + "], n = " + n + ". <span class='muted small'>(2 tizedes)</span>", a: val,
      h: ["h = (b − a)/n = " + fmt(h), "Osztópontok: " + xs.map(fmt).join("; "), "≈ h·[½f(x₀) + f(x₁) + … + ½f(xₙ)]"],
      e: "Értékek: " + xs.map(function (x) { return "f(" + fmt(x) + ") = " + fmt(f(x)); }).join(", ") + "<br>≈ " + fmt(h) + "·" + fmt(s) + " ≈ <b>" + fmt(val) + "</b>"};
  }},
  improp: {name: "Improprius integrál (konvergencia)", t: "impr", ahead: true, fn: function () {
    var ps = [["1/2", 0.5, "√x"], ["1", 1, "x"], ["2", 2, "x²"], ["3", 3, "x³"]], P = pickOne(ps), inf = Math.random() < 0.5, p = P[1], c, d;
    var VAL = {2: "1", 3: "1/2", 0.5: "2"};
    if (inf) { c = p > 1 ? "konvergens, értéke " + VAL[p] : "divergens"; d = ["konvergens, értéke 1", "konvergens, értéke 0", "konvergens, értéke 1/2", "divergens", "konvergens, értéke 2"]; }
    else { c = p < 1 ? "konvergens, értéke " + VAL[p] : "divergens"; d = ["konvergens, értéke 1", "konvergens, értéke 1/2", "divergens", "konvergens, értéke 3", "konvergens, értéke 0"]; }
    var m = mcqFrom(c, shuffle(d.filter(function (z) { return z !== c; })));
    return {gen: "improp", type: "mcq", t: "impr", q: inf ? "∫ 1/" + P[2] + " dx, 1-től ∞-ig. Konvergens?" : "∫ 1/" + P[2] + " dx, 0-tól 1-ig. Konvergens?", o: m.o, a: 0,
      h: [inf ? "Számold ki ∫₁^β-t, majd β → ∞" : "Számold ki ∫ε¹-et, majd ε → 0", "1/xᵖ primitív függvénye: x¹⁻ᵖ/(1 − p), p = 1 esetén ln x"],
      e: (inf ? "∫₁^∞ 1/xᵖ konvergens ⇔ p > 1, értéke 1/(p − 1)." : "∫₀¹ 1/xᵖ konvergens ⇔ p < 1, értéke 1/(1 − p).") + " Itt p = " + P[0] + " → " + c + "."};
  }},
  numint: {name: "Téglalap- és Simpson-módszer", t: "num", ahead: true, fn: function () {
    var M = pickOne(["bal", "jobb", "közép", "simpson"]), n = pickOne([2, 4]), T = rnd(0, 2), a, b, f, fs;
    if (T === 0) { var k = rnd(1, 3); a = 0; b = 2; f = function (x) { return k * x * x + 1; }; fs = "(" + (k === 1 ? "" : k) + "x² + 1)"; }
    else if (T === 1) { a = 1; b = 3; f = function (x) { return 1 / x; }; fs = "1/x"; }
    else { a = 0; b = 2; f = function (x) { return x * x * x; }; fs = "x³"; }
    var h = (b - a) / n, pts = [], w = [], i;
    if (M === "bal") for (i = 0; i < n; i++) { pts.push(a + i * h); w.push(1); }
    else if (M === "jobb") for (i = 1; i <= n; i++) { pts.push(a + i * h); w.push(1); }
    else if (M === "közép") for (i = 0; i < n; i++) { pts.push(a + (i + 0.5) * h); w.push(1); }
    else for (i = 0; i <= n; i++) { pts.push(a + i * h); w.push(i === 0 || i === n ? 1 : i % 2 ? 4 : 2); }
    var sum = 0; pts.forEach(function (x, j) { sum += w[j] * f(x); });
    var val = M === "simpson" ? h / 3 * sum : h * sum;
    var nm = {bal: "bal oldali téglalap", jobb: "jobb oldali téglalap", "közép": "középponti téglalap", simpson: "Simpson"}[M];
    return {_chk: {f: f, a: a, b: b, n: n, M: M}, gen: "numint", type: "num", t: "num", tol: 0.01, q: "Közelítsd " + nm + "-módszerrel: ∫ " + fs + " dx, [" + a + "; " + b + "], n = " + n + ". <span class='muted small'>(2 tizedes)</span>", a: val,
      h: ["h = (b − a)/n = " + fmt(h), "Felhasznált pontok: " + pts.map(fmt).join("; ") + (M === "simpson" ? " (súlyok: " + w.join(", ") + ")" : ""), M === "simpson" ? "≈ (h/3)·[f₀ + 4f₁ + 2f₂ + … + fₙ]" : "≈ h·(a függvényértékek összege)"],
      e: pts.map(function (x, j) { return (w[j] > 1 ? w[j] + "·" : "") + "f(" + fmt(x) + ")"; }).join(" + ") + " = " + fmt(sum) + " → ≈ <b>" + fmt(val) + "</b> <span class='muted small'>(forrás: OpenStax 3.6)</span>"};
  }},
  karakt: {name: "Karakterisztikus egyenlet → általános megoldás", t: "de3", ahead: true, fn: function () {
    var K = rnd(0, 2), A, B, c, d, y, r1, r2, r, al, be;
    var E = function (k) { return k === 0 ? "1" : "e<sup>" + (k === 1 ? "" : k === -1 ? "−" : fmt(k)) + "x</sup>"; };
    var B2 = function (k) { return k === 1 ? "" : String(k); };
    if (K === 0) { r1 = rndNZ(-4, 4); do { r2 = rndNZ(-4, 4); } while (r2 === r1); A = -(r1 + r2); B = r1 * r2;
      c = "C₁·" + E(r1) + " + C₂·" + E(r2); d = ["C₁·" + E(-r1) + " + C₂·" + E(-r2), "(C₁ + C₂x)·" + E(r1), E(r1) + "·(C₁cos " + B2(Math.abs(r2)) + "x + C₂sin " + B2(Math.abs(r2)) + "x)"];
      y = function (x) { return 0.7 * Math.exp(r1 * x) - 1.3 * Math.exp(r2 * x); }; }
    else if (K === 1) { r = rndNZ(-3, 3); A = -2 * r; B = r * r;
      c = "(C₁ + C₂x)·" + E(r); d = ["C₁·" + E(r) + " + C₂·" + E(r), "(C₁ + C₂x)·" + E(-r), "C₁·" + E(r) + " + C₂·" + E(-r)];
      y = function (x) { return (0.7 - 1.3 * x) * Math.exp(r * x); }; }
    else { al = rndNZ(-3, 3); be = rnd(1, 4); A = -2 * al; B = al * al + be * be;
      c = E(al) + "·(C₁cos " + B2(be) + "x + C₂sin " + B2(be) + "x)"; d = [E(-al) + "·(C₁cos " + B2(be) + "x + C₂sin " + B2(be) + "x)", "C₁·" + E(al) + " + C₂·" + E(be), E(be) + "·(C₁cos " + B2(Math.abs(al)) + "x + C₂sin " + B2(Math.abs(al)) + "x)"];
      y = function (x) { return Math.exp(al * x) * (0.7 * Math.cos(be * x) - 1.3 * Math.sin(be * x)); }; }
    var eq = "y″" + (A ? (A > 0 ? " + " : " − ") + (Math.abs(A) === 1 ? "" : Math.abs(A)) + "y′" : "") + (B ? (B > 0 ? " + " : " − ") + (Math.abs(B) === 1 ? "" : Math.abs(B)) + "y" : "") + " = 0";
    var ch = "λ²" + (A ? (A > 0 ? " + " : " − ") + (Math.abs(A) === 1 ? "" : Math.abs(A)) + "λ" : "") + (B ? (B > 0 ? " + " : " − ") + Math.abs(B) : "") + " = 0";
    var D = A * A - 4 * B, roots = K === 0 ? "λ₁ = " + fmt(r1) + ", λ₂ = " + fmt(r2) : K === 1 ? "λ = " + fmt(r) + " (kettős)" : "λ = " + fmt(al) + " ± " + (be === 1 ? "" : be) + "i";
    var m = mcqFrom("y = " + c, d.map(function (z) { return "y = " + z; }));
    return {_chk: {A: A, B: B, y: y}, gen: "karakt", type: "mcq", t: "de3", q: eq + ". Mi az általános megoldás?", o: m.o, a: 0,
      h: ["Karakterisztikus egyenlet: " + ch, "Diszkrimináns: A² − 4B = " + fmt(D) + (D > 0 ? " > 0" : D === 0 ? " = 0" : " < 0"), "Gyökök: " + roots],
      e: ch + " ⇒ " + roots + " ⇒ y = " + c + "."};
  }},
  probaf: {name: "Próbafüggvény választása (rezonancia!)", t: "de3", ahead: true, fn: function () {
    var r1 = rndNZ(-4, 4), r2, dbl = Math.random() < 0.25; do { r2 = rndNZ(-4, 4); } while (!dbl && r2 === r1); if (dbl) r2 = r1;
    var A = -(r1 + r2), B = r1 * r2, T = rnd(0, 3), f, c, d, why;
    var E = function (k) { return "e<sup>" + (k === 1 ? "" : k === -1 ? "−" : fmt(k)) + "x</sup>"; };
    if (T === 0) { f = rnd(2, 5) + "x² + " + rnd(1, 6); c = "Ax² + Bx + C"; d = ["Ax² + C", "Ax²", "x·(Ax² + Bx + C)"]; why = "Polinomnál minden alacsonyabb fokú tag kell (B·x is), akkor is, ha f-ből hiányzik."; }
    else if (T === 1) { var cc; do { cc = rndNZ(-4, 4); } while (cc === r1 || cc === r2); f = rnd(2, 6) + "·" + E(cc); c = "A·" + E(cc); d = ["A·x·" + E(cc), "A·x²·" + E(cc), "A·" + E(-cc)]; why = fmt(cc) + " nem gyöke a karakterisztikus egyenletnek, nincs rezonancia."; }
    else if (T === 2) { f = rnd(2, 6) + "·" + E(r1); if (dbl) { c = "A·x²·" + E(r1); d = ["A·" + E(r1), "A·x·" + E(r1), "A·x²·" + E(-r1)]; why = fmt(r1) + " kettős gyök ⇒ x²-tel szorzunk (rezonancia)."; } else { c = "A·x·" + E(r1); d = ["A·" + E(r1), "A·x²·" + E(r1), "A·x·" + E(-r1)]; why = fmt(r1) + " egyszeres gyök ⇒ x-szel szorzunk (rezonancia)."; } }
    else { var bb = rnd(2, 5); f = rnd(2, 6) + "·sin " + bb + "x"; c = "A·sin " + bb + "x + B·cos " + bb + "x"; d = ["A·sin " + bb + "x", "A·cos " + bb + "x", "A·x·sin " + bb + "x"]; why = "sin és cos mindig együtt kell (valós gyököknél nincs rezonancia)."; }
    var eq = "y″" + (A ? (A > 0 ? " + " : " − ") + (Math.abs(A) === 1 ? "" : Math.abs(A)) + "y′" : "") + (B ? (B > 0 ? " + " : " − ") + (Math.abs(B) === 1 ? "" : Math.abs(B)) + "y" : "") + " = " + f;
    var m = mcqFrom("y<sub>p</sub> = " + c, d.map(function (z) { return "y<sub>p</sub> = " + z; }));
    return {gen: "probaf", type: "mcq", t: "de3", q: eq + ". Melyik a megfelelő próbafüggvény?", o: m.o, a: 0,
      h: ["Előbb a homogén rész gyökei: λ = " + fmt(r1) + (dbl ? " (kettős)" : ", " + fmt(r2)), "Ha a próba (egy tagja) a homogén megoldása, x-szel (x²-tel) szorozzuk."],
      e: why + " <span class='muted small'>(rezonancia-szabály: OpenStax Calculus Vol. 3, 7.2)</span>"};
  }},
  elsolin: {name: "Elsőrendű lineáris DE kezdeti feltétellel", t: "de2", ahead: true, fn: function () {
    var pp = rndNZ(-2, 3), q = rndNZ(-6, 6), y0 = rnd(-3, 4), K = q / pp, val = K + (y0 - K) * Math.exp(-pp);
    var eq = "y′" + (pp > 0 ? " + " : " − ") + (Math.abs(pp) === 1 ? "" : Math.abs(pp)) + "y = " + fmt(q);
    return {_chk: {p: pp, q: q, y0: y0}, gen: "elsolin", type: "num", t: "de2", tol: 0.01, q: eq + ", y(0) = " + fmt(y0) + ". Mennyi y(1)? <span class='muted small'>(2 tizedes)</span>", a: val,
      h: ["Homogén rész: Y = C·e<sup>" + fmt(-pp) + "x</sup>", "Partikuláris (konstans q-hoz konstans): y<sub>p</sub> = q/p = " + frac(q, pp), "y = " + frac(q, pp) + " + C·e<sup>" + fmt(-pp) + "x</sup>; y(0) = " + fmt(y0) + " ⇒ C = " + fmt(y0) + " − " + P(K)],
      e: "y = " + frac(q, pp) + " + (" + fmt(y0) + " − " + P(K) + ")·e<sup>" + fmt(-pp) + "x</sup>, y(1) ≈ <b>" + fmt(val) + "</b>"};
  }}
};
var TRIG = {0: ["1", "0"], 30: ["√3/2", "1/2"], 45: ["√2/2", "√2/2"], 60: ["1/2", "√3/2"], 90: ["0", "1"], 120: ["−1/2", "√3/2"], 135: ["−√2/2", "√2/2"], 150: ["−√3/2", "1/2"], 180: ["−1", "0"], 210: ["−√3/2", "−1/2"], 225: ["−√2/2", "−√2/2"], 240: ["−1/2", "−√3/2"], 270: ["0", "−1"], 300: ["1/2", "−√3/2"], 315: ["√2/2", "−√2/2"], 330: ["√3/2", "−1/2"]};
function TP(s) { return s.charAt(0) === "−" ? "(" + s + ")" : s; }
function dterms(T, w) { return T.filter(function (t) { return (w === "x" ? t.ex : t.ey) > 0; }).map(function (t) { return w === "x" ? {c: t.c * t.ex, ex: t.ex - 1, ey: t.ey} : {c: t.c * t.ey, ex: t.ex, ey: t.ey - 1}; }); }
function evalP(T, x, y) { return T.reduce(function (s, t) { return s + evalTerm(t, x, y); }, 0); }
function substP(T, x0, y0) { return T.length ? T.map(function (t) { return substTerm(t, x0, y0); }).join(" + ").replace(/\+ −/g, "− ") : "0"; }
function genItem(name) { var it = GEN[name].fn(); it.id = "gen-" + name; return it; }
function genScope() { return Object.keys(GEN).filter(function (k) { return CUR_T ? CUR_T.indexOf(GEN[k].t) >= 0 : S.set.topics.indexOf(GEN[k].t) >= 0 && (!GEN[k].ahead || S.set.ahead); }); }

/* ================= NÉZETEK ================= */
var APP = null;
function view(title, html, back) {
  APP.innerHTML = '<header class="top">' + (back !== false ? '<a class="back" href="' + (back || "#/") + '">‹ Menü</a>' : "") + '<h1>' + title + '</h1></header>' + html;
}
function on(sel, ev, fn) { $$(sel).forEach(function (el) { el.addEventListener(ev, fn); }); }

/* ---------- FŐMENÜ ---------- */
function home() {
  var due = Q.filter(function (q) { return q.type === "card" && inScope(q) && isDue(q); }).length;
  var wrong = Q.filter(function (q) { var s = st(q.id); return inScope(q) && s.bad > 0 && s.box < 2; }).length;
  var today = S.days[dayKey(Date.now())] || 0;
  var tile = function (href, ic, name, sub) { return '<a class="tile" href="' + href + '"><span class="ic">' + ic + '</span><b>' + name + '</b><small>' + (sub || "") + '</small></a>'; };
  APP.innerHTML =
    '<header class="top"><h1>Matek 2 – szóbeli felkészítő</h1></header>' +
    '<div class="kpis"><div><b>' + streak() + '</b><small>napos sorozat</small></div><div><b>' + today + '</b><small>ma megoldva</small></div><div><b>' + due + '</b><small>esedékes kártya</small></div></div>' +
    '<a class="cta" href="#/s/daily">▶ Napi gyakorlás <small>vegyes, ' + S.set.len + ' feladat</small></a>' +
    '<h2>Gyakorlás</h2><div class="tiles">' +
      tile("#/s/card", "🃏", "Kártyák", "ismétlés időzítve") +
      tile("#/s/mcq", "🔘", "Feleletválasztós", "4 opció, magyarázat") +
      tile("#/s/tf", "⚖️", "Igaz / hamis", "indokold fejben") +
      tile("#/s/cloze", "✏️", "Kiegészítés", "begépelős") +
      tile("#/s/open", "🗣️", "Szöveges felelet", "felelet-vázlat, önértékelés") +
      tile("#/match", "🔗", "Párosítás", "fogalom ↔ jelentés") +
      tile("#/s/wrong", "🔁", "Hibáim", wrong + " elem ismétlésre") +
    '</div><h2>Számolás</h2><div class="tiles">' +
      tile("#/gen", "🧮", "Számolós feladatok", "végtelen, generált") +
      tile("#/s/fgy", "📘", "Feladatgyűjtemény", "75. feladat") +
      tile("#/s/gen-alap", "±", "Számolási alapok", "zárójel, előjel, tört") +
    '</div><h2>Vizsga</h2><div class="tiles">' +
      tile("#/exam", "⏱️", "Vizsgaszimuláció", "15 perc, tételhúzás") +
      tile("#/tetel", "📋", "Tételsor", "lefedettség") +
      tile("#/keplet", "∑", "Képletlap", "önellenőrzéssel") +
    '</div><h2>Egyéb</h2><div class="tiles">' +
      tile("#/stats", "📈", "Statisztika", "gyenge pontok") +
      tile("#/settings", "⚙️", "Beállítások", "témák, mentés") +
      tile("#/help", "?", "Súgó", "telepítés, módszer") +
    '</div>' + (Q.some(function (q) { return q.ahead; }) && !S.set.ahead ? '<p class="box small">🔭 Előre elkészítve: parciális deriváltfüggvény, Schwarz, iránymenti derivált, gradiens, integrálszámítás, numerikus módszerek, differenciálegyenletek. Bekapcsolás: <a href="#/settings">Beállítások → Előre</a>.</p>' : "") + '<p class="foot">Verzió ' + APP_VERSION + ' · ' + Q.length + ' feladat · offline működik</p>';
}

/* ---------- FELADATSOR (session) ---------- */
var SESS = null;
var PICK = {daily: "Napi gyakorlás", card: "Kártyák", mcq: "Feleletválasztós", tf: "Igaz / hamis", cloze: "Kiegészítés", open: "Szöveges felelet", wrong: "Hibáim ismétlése", "gen-mix": "Vegyes számolás"};
function modeHas(mode, q) {
  if (mode === "daily") return q.type !== "open" || true;
  if (mode === "wrong") { var s = st(q.id); return s.bad > 0 && s.box < 2; }
  return q.type === mode && !q.src;
}
function topicCount(mode, t) {
  if (mode === "gen-mix") return Object.keys(GEN).filter(function (k) { return GEN[k].t === t; }).length;
  return Q.filter(function (q) { return q.t === t && modeHas(mode, q); }).length + (mode === "daily" ? Object.keys(GEN).filter(function (k) { return GEN[k].t === t; }).length : 0);
}
function picker(mode) {
  S.sel = S.sel || {};
  var keys = Object.keys(TOPICS).filter(function (t) { return topicCount(mode, t) > 0; });
  var def = S.sel[mode] || S.set.topics.filter(function (t) { return !aheadTopic(t) || S.set.ahead; });
  var row = function (t) { return '<label class="opt-l"><input type="checkbox" class="pk" value="' + t + '"' + (def.indexOf(t) >= 0 ? " checked" : "") + '> <span>' + TOPICS[t] + ' <span class="muted small">(' + topicCount(mode, t) + ')</span></span></label>'; };
  var now = keys.filter(function (t) { return !aheadTopic(t); }), fut = keys.filter(aheadTopic);
  if (!keys.length) { view(PICK[mode], '<div class="box center"><p>' + (mode === "wrong" ? "Nincs ismétlendő hibád. 👍" : "Nincs ilyen feladat.") + '</p></div>'); return; }
  view(PICK[mode], '<p class="muted">Válaszd ki, mely anyagrészekből kérdezzen (a diák sorrendjében).</p><div class="box">' + now.map(row).join("") +
    (fut.length ? '<h3>Előre elkészítve <span class="chip">még nem vettük</span></h3>' + fut.map(row).join("") : "") + '</div>' +
    '<div class="row"><button class="btn ghost" id="pkNone">Egyik sem</button><button class="btn ghost" id="pkNow">Átvett anyag</button><button class="btn ghost" id="pkAll">Mind</button></div>' +
    '<button class="btn primary wide" id="pkGo">▶ Indítás</button>');
  var set = function (list) { $$(".pk").forEach(function (c) { c.checked = list.indexOf(c.value) >= 0; }); };
  on("#pkNone", "click", function () { set([]); });
  on("#pkNow", "click", function () { set(now); });
  on("#pkAll", "click", function () { set(keys); });
  on("#pkGo", "click", function () {
    var T = $$(".pk").filter(function (c) { return c.checked; }).map(function (c) { return c.value; });
    if (!T.length) { toast("Válassz legalább egy anyagrészt"); return; }
    S.sel[mode] = T; save(); sessionRoute(mode, T);
  });
}
function sessionRoute(mode, T) {
  if (PICK[mode] && !T) { CUR_T = null; return picker(mode); }
  CUR_T = T || null;
  var L = S.set.len, items = [], title = "", more = null;
  if (mode === "daily") {
    title = "Napi gyakorlás";
    var cards = pick(function (q) { return q.type === "card" && isDue(q); }, Math.ceil(L * 0.3));
    var gens = genScope();
    items = cards.concat(pick(function (q) { return q.type === "mcq"; }, Math.ceil(L * 0.2)),
      pick(function (q) { return q.type === "tf"; }, Math.ceil(L * 0.1)),
      pick(function (q) { return q.type === "cloze"; }, Math.ceil(L * 0.1)));
    for (var i = 0; i < Math.ceil(L * 0.2) && gens.length; i++) items.push(genItem(pickOne(gens)));
    items = shuffle(items).slice(0, L);
    if (L >= 10) { var op = pick(function (q) { return q.type === "open"; }, 1); items = items.concat(op); }
  } else if (["card", "mcq", "tf", "cloze", "open"].indexOf(mode) >= 0) {
    title = {card: "Kártyák", mcq: "Feleletválasztós", tf: "Igaz / hamis", cloze: "Kiegészítés", open: "Szöveges felelet"}[mode];
    if (mode === "card") {
      items = pick(function (q) { return q.type === "card" && isDue(q); }, L);
      if (!items.length) {
        view(title, '<div class="box center"><p>Most nincs esedékes kártya. 🎉</p><p class="muted">A tudott kártyák 1, 2, 4, 8, 16 nap múlva jönnek újra.</p><button id="all" class="btn">Mindet átnézem most</button></div>');
        on("#all", "click", function () { startSession(title, pick(function (q) { return q.type === "card"; }, L)); });
        return;
      }
    } else items = pick(function (q) { return q.type === mode && !q.src; }, mode === "open" ? Math.min(3, L) : L);
  } else if (mode === "fgy") {
    title = "Feladatgyűjtemény – 75.";
    items = Q.filter(function (q) { return q.src && inScope(q); });
  } else if (mode === "wrong") {
    title = "Hibáim ismétlése";
    items = Q.filter(function (q) { var s = st(q.id); return inSel(q) && s.bad > 0 && s.box < 2; })
      .sort(function (a, b) { return st(b.id).bad - st(a.id).bad; }).slice(0, L);
    if (!items.length) { view(title, '<div class="box center"><p>Nincs ismétlendő hibád. 👍</p><p class="muted">Ide kerül minden, amit elrontottál, amíg kétszer egymás után nem tudod.</p></div>'); return; }
  } else if (mode && mode.indexOf("gen-") === 0) {
    var g = mode.slice(4), names = g === "mix" ? genScope() : [g];
    if (!names.length || (g !== "mix" && !GEN[g])) { view("Számolós feladatok", '<p class="box">Nincs elérhető generátor a kiválasztott témákban.</p>', "#/gen"); return; }
    title = g === "mix" ? "Vegyes számolás" : GEN[g].name;
    more = function () { var a = []; for (var i = 0; i < L; i++) a.push(genItem(pickOne(names))); return a; };
    items = more();
  } else { home(); return; }
  startSession(title, items, more);
}

function startSession(title, items, more) {
  if (!items.length) { view(title, '<div class="box center"><p>Nincs ilyen feladat a kiválasztott témákban.</p><p class="muted">A Beállításokban kapcsolhatsz be témákat.</p></div>'); return; }
  SESS = {title: title, items: items.slice(), i: 0, ok: 0, n: 0, wrong: [], more: more, requeued: {}, res: {}};
  renderItem();
}

function renderItem() {
  stopTimers();
  var s = SESS, it = s.items[s.i];
  if (!it) return renderSummary();
  var done = Object.keys(s.res).length, pct = Math.round(100 * done / s.items.length);
  var opts = s.items.map(function (x, i) { var r = s.res[i]; return '<option value="' + i + '"' + (i === s.i ? " selected" : "") + '>' + (i + 1) + '. ' + (r === undefined ? "·" : r ? "✓" : "✗") + ' ' + esc(strip(x.q).slice(0, 38)) + '</option>'; }).join("");
  var prev = s.res[s.i];
  view(s.title, '<div class="prog"><div style="width:' + pct + '%"></div></div>' +
    '<div class="nav"><button class="btn ghost" id="nvPrev" title="Előző"' + (s.i === 0 ? " disabled" : "") + '>‹</button><select id="nvJump" aria-label="Ugrás feladatra">' + opts + '</select><button class="btn ghost" id="nvNext" title="Kihagyás / következő">›</button><button class="btn ghost" id="nvEnd" title="Befejezés">⏹</button></div>' +
    '<div class="meta"><span>' + (s.i + 1) + ' / ' + s.items.length + ' · megoldva ' + done + '</span><span>' + esc(TOPICS[it.t] || "") + (it.gen ? " · generált" : "") + '</span></div>' +
    (prev !== undefined ? '<div class="hint">Ezt már megválaszoltad (' + (prev ? "✓ helyes" : "✗ hibás") + '). Újra megoldhatod, de a statisztikába nem számít bele még egyszer.</div>' : "") +
    '<div id="q" class="box"></div><div id="act"></div>');
  on("#nvPrev", "click", function () { if (s.i > 0) { s.i--; renderItem(); } });
  on("#nvNext", "click", function () { s.i++; renderItem(); });
  on("#nvJump", "change", function (e) { s.i = +e.currentTarget.value; renderItem(); });
  on("#nvEnd", "click", function () { s.i = s.items.length; renderItem(); });
  ({card: rCard, mcq: rMcq, tf: rTf, cloze: rCloze, num: rNum, open: rOpen})[it.type](it, $("#q"), $("#act"));
}

function finish(it, ok, opts) {
  if (SESS.res[SESS.i] !== undefined) return;
  SESS.res[SESS.i] = ok;
  SESS.n++; if (ok) SESS.ok++; else SESS.wrong.push(it);
  record(it, ok);
  if (!ok && opts && opts.requeue && !SESS.requeued[it.id]) { SESS.requeued[it.id] = 1; SESS.items.push(it); }
}
function nextBtn(act) {
  act.innerHTML = '<button class="btn primary wide" id="next">Tovább ›</button>';
  var b = $("#next"); b.focus({preventScroll: true});
  b.addEventListener("click", function () { SESS.i++; renderItem(); });
}
function feedback(ok, html) { return '<div class="fb ' + (ok ? "good" : "bad") + '"><b>' + (ok ? "✓ Helyes" : "✗ Nem jó") + '</b>' + (html ? '<div>' + html + '</div>' : "") + '</div>'; }
function hintsHtml(it) { return it.h && it.h.length ? '<div id="hints"></div><button class="btn ghost" id="hintBtn">💡 Tipp (1/' + it.h.length + ')</button>' : ""; }
function wireHints(it, onUse) {
  var n = 0, b = $("#hintBtn"); if (!b) return;
  b.addEventListener("click", function () {
    if (n < it.h.length) { $("#hints").insertAdjacentHTML("beforeend", '<div class="hint">💡 ' + it.h[n] + '</div>'); n++; if (onUse) onUse(n); }
    if (n >= it.h.length) b.remove(); else b.textContent = "💡 Tipp (" + (n + 1) + "/" + it.h.length + ")";
  });
}

function rCard(it, q, act) {
  q.innerHTML = '<div class="qq">' + it.q + '</div><p class="muted">Mondd el fejből (hangosan!), aztán fordítsd meg.</p>';
  q.classList.add("tap");
  act.innerHTML = '<button class="btn primary wide" id="flip">Megfordítás</button>';
  var flip = function () {
    q.classList.remove("tap"); q.onclick = null;
    q.innerHTML = '<div class="qq">' + it.q + '</div><hr><div class="ans">' + it.a + '</div>';
    act.innerHTML = '<div class="row"><button class="btn no" id="no">✗ Nem tudtam</button><button class="btn yes" id="yes">✓ Tudtam</button></div>';
    on("#no", "click", function () { finish(it, false, {requeue: true}); SESS.i++; renderItem(); });
    on("#yes", "click", function () { finish(it, true); SESS.i++; renderItem(); });
  };
  q.onclick = flip; on("#flip", "click", flip);
}

function rMcq(it, q, act) {
  var order = shuffle(it.o.map(function (_, i) { return i; })), hintsUsed = 0;
  q.innerHTML = (it.src ? '<span class="chip">' + esc(it.src) + '</span>' : "") + '<div class="qq">' + it.q + '</div><div class="opts">' +
    order.map(function (i) { return '<button class="opt" data-i="' + i + '">' + it.o[i] + '</button>'; }).join("") + '</div>' + hintsHtml(it);
  wireHints(it, function (n) { hintsUsed = n; });
  act.innerHTML = "";
  on(".opt", "click", function (e) {
    var i = +e.currentTarget.dataset.i, ok = i === it.a;
    $$(".opt").forEach(function (b) { b.disabled = true; var bi = +b.dataset.i; if (bi === it.a) b.classList.add("right"); else if (bi === i) b.classList.add("wrong"); });
    var hb = $("#hintBtn"); if (hb) hb.remove();
    q.insertAdjacentHTML("beforeend", feedback(ok, it.e));
    finish(it, ok); nextBtn(act);
  });
}

function rTf(it, q, act) {
  q.innerHTML = '<div class="muted small">Igaz vagy hamis? Előbb fogalmazd meg az indoklást!</div><div class="qq">' + it.q + '</div>';
  act.innerHTML = '<div class="row"><button class="btn" data-v="1">Igaz</button><button class="btn" data-v="0">Hamis</button></div>';
  on("#act .btn", "click", function (e) {
    var v = e.currentTarget.dataset.v === "1", ok = v === it.a;
    q.insertAdjacentHTML("beforeend", feedback(ok, "Az állítás <b>" + (it.a ? "igaz" : "hamis") + "</b>. " + it.e));
    finish(it, ok); nextBtn(act);
  });
}

function rCloze(it, q, act) {
  q.innerHTML = '<div class="qq">' + it.q.replace("___", '<span class="blank">______</span>') + '</div><input id="inp" class="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="válasz">';
  act.innerHTML = '<div class="row"><button class="btn ghost" id="dk">Nem tudom</button><button class="btn primary" id="chk">Ellenőrzés</button></div>';
  var inp = $("#inp"); inp.focus({preventScroll: true});
  var done = function (giveUp) {
    var v = norm(inp.value), ok = !giveUp && v !== "" && it.a.some(function (a) { return norm(a) === v; });
    inp.disabled = true;
    q.insertAdjacentHTML("beforeend", feedback(ok, (ok ? "" : "Helyes válasz: <b>" + esc(it.a[0]) + "</b>. ") + it.e));
    finish(it, ok); nextBtn(act);
  };
  on("#chk", "click", function () { done(false); }); on("#dk", "click", function () { done(true); });
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter") done(false); });
}

function rNum(it, q, act) {
  var tries = 0;
  q.innerHTML = (it.src ? '<span class="chip">' + esc(it.src) + '</span>' : "") + '<div class="qq">' + it.q + '</div>' +
    '<input id="inp" class="inp" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="szám, pl. −3, 2,5 vagy 5/6">' +
    '<div class="keys"><button data-k="−">−</button><button data-k="/">/</button><button data-k=",">,</button><button data-k="⌫">⌫</button></div>' + hintsHtml(it) + '<div id="msg"></div>';
  wireHints(it);
  act.innerHTML = '<div class="row"><button class="btn ghost" id="sol">Megoldás</button><button class="btn primary" id="chk">Ellenőrzés</button></div>';
  var inp = $("#inp");
  on(".keys button", "click", function (e) { var k = e.currentTarget.dataset.k; inp.value = k === "⌫" ? inp.value.slice(0, -1) : inp.value + k; inp.focus({preventScroll: true}); });
  var end = function (ok, html) {
    inp.disabled = true; $$(".keys button").forEach(function (b) { b.disabled = true; });
    var hb = $("#hintBtn"); if (hb) hb.remove(); $("#msg").innerHTML = "";
    q.insertAdjacentHTML("beforeend", feedback(ok, html));
    finish(it, ok); nextBtn(act);
  };
  var check = function () {
    var v = parseNum(inp.value);
    if (isNaN(v)) { $("#msg").innerHTML = '<div class="hint">Számot írj (pl. −3, 2,5 vagy 5/6).</div>'; return; }
    if (it.tol ? Math.abs(v - it.a) <= it.tol : numEq(v, it.a)) return end(tries < 2, (tries ? "Elsőre nem ment, de megvan. " : "") + '<div class="sol">' + it.e + '</div>');
    tries++;
    if (tries >= 3) return end(false, 'A helyes érték: <b>' + (it.disp || fmt(it.a)) + '</b><div class="sol">' + it.e + '</div>');
    $("#msg").innerHTML = '<div class="fb bad"><b>✗ Nem jó</b> (' + tries + '. próba). Ellenőrizd az előjeleket és a zárójeleket, vagy kérj tippet.</div>';
  };
  on("#chk", "click", check);
  on("#sol", "click", function () { end(false, 'A helyes érték: <b>' + (it.disp || fmt(it.a)) + '</b><div class="sol">' + it.e + '</div>'); });
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
}

function rOpen(it, q, act) {
  q.innerHTML = '<div class="qq">' + it.q + '</div><p class="muted small">Írd le vagy mondd el hangosan, mintha a vizsgáztatónak felelnél. Utána összeveted a mintával.</p>' +
    '<div class="timer" id="tm"></div><textarea id="txt" class="inp" rows="7" placeholder="A feleleted (vázlatosan is jó)…"></textarea>';
  act.innerHTML = '<div class="row"><button class="btn ghost" id="t2">⏱ 3 perc</button><button class="btn primary" id="done">Kész, mutasd a mintát</button></div>';
  on("#t2", "click", function (e) {
    e.currentTarget.disabled = true; var end = Date.now() + 180000, tm = $("#tm");
    timers.push(setInterval(function () { var r = Math.max(0, end - Date.now()); tm.textContent = "⏱ " + Math.floor(r / 60000) + ":" + String(Math.floor(r / 1000) % 60).padStart(2, "0"); if (!r) { tm.textContent = "⏱ Lejárt az idő"; stopTimers(); } }, 250));
  });
  on("#done", "click", function () {
    stopTimers();
    var t = norm($("#txt").value); $("#txt").disabled = true;
    q.insertAdjacentHTML("beforeend", '<h3>Mintafelelet</h3><div class="ans">' + it.m + '</div><h3>Mit említettél? <span class="muted small">(az automatikusan bejelölteket ellenőrizd)</span></h3><div class="checks">' +
      it.k.map(function (k, i) { var hit = t && k.w.some(function (w) { return t.indexOf(norm(w)) >= 0; }); return '<label><input type="checkbox" data-i="' + i + '"' + (hit ? " checked" : "") + '> ' + k.p + '</label>'; }).join("") + '</div>');
    act.innerHTML = '<button class="btn primary wide" id="grade">Értékelés</button>';
    on("#grade", "click", function () {
      var boxes = $$(".checks input"), c = boxes.filter(function (b) { return b.checked; }).length, sc = Math.round(100 * c / boxes.length);
      boxes.forEach(function (b) { b.disabled = true; });
      var miss = boxes.filter(function (b) { return !b.checked; }).map(function (b) { return it.k[+b.dataset.i].p; });
      q.insertAdjacentHTML("beforeend", feedback(sc >= 70, "Eredmény: <b>" + sc + "%</b>" + (miss.length ? "<br>Kimaradt: " + miss.join("; ") : "")));
      finish(it, sc >= 70); nextBtn(act);
    });
  });
}

function renderSummary() {
  var s = SESS, pct = s.n ? Math.round(100 * s.ok / s.n) : 0;
  var skipped = s.items.map(function (_, i) { return i; }).filter(function (i) { return s.res[i] === undefined; });
  var uniqWrong = []; s.wrong.forEach(function (w) { if (uniqWrong.indexOf(w) < 0) uniqWrong.push(w); });
  view(s.title, '<div class="box center"><div class="big">' + pct + '%</div><p>' + s.ok + ' / ' + s.n + ' helyes válasz</p>' +
    '<p class="muted">' + (pct >= 85 ? "Kiváló! " : pct >= 60 ? "Jó irány. " : "Ezeket érdemes még ismételni. ") + 'Napi sorozat: ' + streak() + ' nap</p>' +
    (skipped.length ? '<p>Kihagyva: <b>' + skipped.length + '</b> feladat</p><button class="btn" id="skp">Kihagyottak megoldása</button> ' : "") + '<button class="btn ghost" id="rev">Feladatok újranézése</button></div>' +
    (uniqWrong.length ? '<h2>Hibás / nem tudott</h2><ul class="list">' + uniqWrong.map(function (w) { return "<li>" + strip(w.q).slice(0, 140) + "</li>"; }).join("") + '</ul>' : "") +
    '<div class="row">' + (uniqWrong.length ? '<button class="btn" id="again">Hibásak újra</button>' : "") + (s.more ? '<button class="btn primary" id="more">Még egy kör</button>' : '<a class="btn primary" href="#/">Menü</a>') + '</div>');
  on("#again", "click", function () { startSession(s.title + " – hibásak", uniqWrong, null); });
  on("#skp", "click", function () { s.i = skipped[0]; renderItem(); });
  on("#rev", "click", function () { s.i = 0; renderItem(); });
  on("#more", "click", function () { startSession(s.title, s.more(), s.more); });
}

/* ---------- GENERÁTOR MENÜ ---------- */
function genMenu() {
  CUR_T = null;
  var order = Object.keys(TOPICS), names = Object.keys(GEN).sort(function (a, b) { return order.indexOf(GEN[a].t) - order.indexOf(GEN[b].t); });
  view("Számolós feladatok", '<p class="muted">Végtelen, véletlenszerű feladatok. Lépcsőzetes tippek, a megoldás próbálkozás után jön. Figyelj a zárójelekre: a tanár ezt súlyos hibának veszi.</p><div class="tiles">' +
    '<a class="tile" href="#/s/gen-mix"><span class="ic">🎲</span><b>Vegyes</b><small>anyagrészek választhatók</small></a>' +
    names.map(function (k) { var g = S.gen[k] || {ok: 0, bad: 0}, n = g.ok + g.bad; return '<a class="tile" href="#/s/gen-' + k + '"><span class="ic">' + (GEN[k].ahead ? "🔭" : "🧮") + '</span><b>' + GEN[k].name + '</b><small>' + (GEN[k].ahead ? "előre · " : "") + esc(TOPICS[GEN[k].t]) + (n ? " · " + Math.round(100 * g.ok / n) + "% (" + n + ")" : "") + '</small></a>'; }).join("") + '</div>');
}

/* ---------- PÁROSÍTÁS ---------- */
function matchRoute(id) {
  var order = Object.keys(TOPICS), sets = MATCH.slice().sort(function (a, b) { return order.indexOf(a.t) - order.indexOf(b.t); });
  if (!id) {
    view("Párosítás", '<p class="muted">Koppints egy bal oldali elemre, aztán a párjára.</p><div class="tiles">' + sets.map(function (m) {
      var r = S.match[m.id]; return '<a class="tile" href="#/match/' + m.id + '"><span class="ic">🔗</span><b>' + m.title + '</b><small>' + (m.ahead ? "előre · " : "") + esc(TOPICS[m.t]) + (r ? " · legjobb: " + r.best + " hiba" : "") + '</small></a>';
    }).join("") + '</div>' + (sets.length ? "" : '<p class="box">Nincs párosítás a kiválasztott témákban.</p>'));
    return;
  }
  var m = MATCH.filter(function (x) { return x.id === id; })[0]; if (!m) return matchRoute();
  var L = shuffle(m.pairs.map(function (p, i) { return i; })), R = shuffle(L), sel = null, mist = 0, done = 0;
  view(m.title, '<div class="meta"><span>Párosítsd össze!</span><span id="mi">Hibák: 0</span></div><div class="match"><div>' +
    L.map(function (i) { return '<button class="mb" data-s="L" data-i="' + i + '">' + m.pairs[i][0] + '</button>'; }).join("") + '</div><div>' +
    R.map(function (i) { return '<button class="mb" data-s="R" data-i="' + i + '">' + m.pairs[i][1] + '</button>'; }).join("") + '</div></div><div id="act"></div>', "#/match");
  on(".mb", "click", function (e) {
    var b = e.currentTarget;
    if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove("sel"); sel = b; b.classList.add("sel"); return; }
    var a = sel; sel = null; a.classList.remove("sel");
    if (a.dataset.i === b.dataset.i) {
      a.classList.add("ok"); b.classList.add("ok"); a.disabled = b.disabled = true; done++;
      if (done === m.pairs.length) {
        var r = S.match[m.id] || {best: 99, plays: 0}; r.plays++; r.best = Math.min(r.best, mist); S.match[m.id] = r;
        var d = dayKey(Date.now()); S.days[d] = (S.days[d] || 0) + 1; save();
        $("#act").innerHTML = feedback(mist === 0, mist === 0 ? "Hibátlan!" : mist + " hibával kész.") + '<div class="row"><a class="btn" href="#/match">Másik</a><button class="btn primary" id="re">Újra</button></div>';
        on("#re", "click", function () { matchRoute(id); });
      }
    } else {
      mist++; $("#mi").textContent = "Hibák: " + mist;
      a.classList.add("no"); b.classList.add("no");
      setTimeout(function () { a.classList.remove("no"); b.classList.remove("no"); }, 600);
    }
  });
}

/* ---------- VIZSGASZIMULÁCIÓ ---------- */
function exam() {
  view("Vizsgaszimuláció", '<div class="box"><p>15 perc, egy véletlen tétel. Mondd el <b>hangosan</b>, mintha a vizsgáztató előtt ülnél: szemlélet → definíció → tétel → példa. A végén pipáld ki, mit mondtál el.</p>' +
    '<label class="opt-l"><input type="radio" name="em" value="cov" checked> Csak azok a tételrészek, amelyekhez van anyag (most: ' + Object.keys(COVER).filter(covOk).join(", ") + ')</label>' +
    '<label class="opt-l"><input type="radio" name="em" value="all"> Teljes tétel (A, B, C) – a még nem vett részeknél általános szempontok</label>' +
    '<button class="btn primary wide" id="draw">🎲 Tételhúzás</button></div>' +
    (S.exams.length ? '<h2>Korábbi szimulációk</h2><ul class="list">' + S.exams.slice(-8).reverse().map(function (x) { return "<li>" + x.d + " · " + x.n + ". tétel" + (x.mode === "cov" ? " (" + x.parts + ")" : "") + " · <b>" + x.score + "%</b> · " + Math.round(x.sec / 60) + " perc</li>"; }).join("") + '</ul>' : ""));
  on("#draw", "click", function () {
    var mode = $("input[name=em]:checked").value, pool = TETELEK;
    if (mode === "cov") pool = TETELEK.filter(function (t) { return ["A", "B", "C"].some(function (p) { return covOk(t.n + p); }); });
    examRun(pickOne(pool), mode);
  });
}
function covOk(k) { var c = COVER[k]; return !!c && (c.s !== "elore" || S.set.ahead); }
function examRun(t, mode) {
  var parts = ["A", "B", "C"].filter(function (p) { return mode === "all" || covOk(t.n + p); });
  var start = null, used = 0;
  view(t.n + ". tétel", '<div class="timer big2" id="tm">15:00</div><div class="row"><button class="btn primary" id="go">▶ Indítás</button></div>' +
    parts.map(function (p) {
      var c = COVER[t.n + p], pts = c ? c.pts : EXAM_GENERIC;
      return '<div class="box"><span class="chip">' + p + '</span> <b>' + t[p] + '</b>' + (c ? "" : '<p class="muted small">Ezt még nem vettük – mondd el, amit tudsz; általános szempontok:</p>') +
        '<details class="pts"><summary>Feleletvázlat (pipáld a végén)</summary><div class="checks" data-p="' + p + '">' + pts.map(function (x, i) { return '<label><input type="checkbox" data-i="' + i + '"> ' + x + '</label>'; }).join("") + '</div></details></div>';
    }).join("") + '<button class="btn wide" id="fin">Befejezés és értékelés</button>', "#/exam");
  on("#go", "click", function (e) {
    e.currentTarget.disabled = true; start = Date.now(); var tm = $("#tm"), end = start + 15 * 60000, warned = false;
    timers.push(setInterval(function () {
      var r = Math.max(0, end - Date.now()); tm.textContent = Math.floor(r / 60000) + ":" + String(Math.floor(r / 1000) % 60).padStart(2, "0");
      if (r < 120000 && !warned) { warned = true; tm.classList.add("warn"); }
      if (!r) { tm.textContent = "Lejárt az idő!"; if (navigator.vibrate) navigator.vibrate(400); stopTimers(); }
    }, 250));
  });
  on("#fin", "click", function () {
    stopTimers(); used = start ? (Date.now() - start) / 1000 : 0;
    $$("details.pts").forEach(function (d) { d.open = true; });
    var all = $$(".checks input"), c = all.filter(function (b) { return b.checked; }).length;
    if (!$("#fin").dataset.second) { $("#fin").dataset.second = 1; $("#fin").textContent = "Pipáltam, kész"; window.scrollTo(0, 0); return; }
    var sc = all.length ? Math.round(100 * c / all.length) : 0;
    var miss = all.filter(function (b) { return !b.checked; }).map(function (b) { return b.parentNode.textContent.trim(); });
    S.exams.push({d: dayKey(Date.now()), n: t.n, mode: mode, parts: parts.join(""), score: sc, sec: Math.round(used)}); save();
    view(t.n + ". tétel – értékelés", '<div class="box center"><div class="big">' + sc + '%</div><p>Felhasznált idő: ' + Math.floor(used / 60) + ' perc ' + Math.round(used % 60) + ' mp</p></div>' +
      (miss.length ? '<h2>Kimaradt / ingatag</h2><ul class="list">' + miss.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + '</ul>' : '<p class="box">Minden pont megvolt. 👏</p>') +
      '<div class="row"><a class="btn" href="#/exam">Új húzás</a><a class="btn primary" href="#/">Menü</a></div>', "#/exam");
  });
}

/* ---------- TÉTELSOR ---------- */
function tetel() {
  var cov = 0; TETELEK.forEach(function (t) { ["A", "B", "C"].forEach(function (p) { if (COVER[t.n + p] && COVER[t.n + p].s === "kesz") cov++; }); });
  view("Tételsor", '<p class="muted">Kész: ' + cov + ' / 30 tételrész. Zöld = átvettük, sárga = folyamatban, kék = előre elkészítve (még nem vettük), szürke = még nincs anyag.</p>' +
    TETELEK.map(function (t) {
      return '<div class="box tt"><b>' + t.n + '. tétel</b>' + ["A", "B", "C"].map(function (p) {
        var c = COVER[t.n + p], cls = c ? ({kesz: "g", folyamat: "y", elore: "b"})[c.s] : "n", ms = "";
        if (c) { var arr = c.t.map(mastery).filter(function (x) { return x !== null; }); if (arr.length) ms = ' <span class="muted small">· elsajátítás ' + Math.round(arr.reduce(function (a, b) { return a + b; }, 0) / arr.length) + '%</span>'; }
        return '<div class="tp"><span class="dot ' + cls + '"></span><span><b>' + p + ')</b> ' + t[p] + ms + (c ? '<details><summary>Feleletvázlat</summary><ul>' + c.pts.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul></details>' : "") + '</span></div>';
      }).join("") + '</div>';
    }).join(""));
}

/* ---------- KÉPLETLAP ---------- */
function keplet() {
  var hide = false;
  var draw = function () {
    $("#fl").innerHTML = Object.keys(TOPICS).map(function (k) {
      var fs = FORMULAS.filter(function (f) { return f.t === k && (!f.ahead || S.set.ahead); }); if (!fs.length) return "";
      return '<h2>' + TOPICS[k] + '</h2>' + fs.map(function (f) { return '<div class="box fr"><b>' + f.n + '</b>' + (f.ahead ? ' <span class="chip">előre</span>' : "") + '<div class="fx' + (hide ? " hid" : "") + '">' + f.f + '</div></div>'; }).join("");
    }).join("");
    on(".fx.hid", "click", function (e) { e.currentTarget.classList.remove("hid"); });
  };
  view("Képletlap", '<label class="opt-l"><input type="checkbox" id="hide"> Önellenőrzés: képletek elrejtése (koppintásra látszik)</label><div id="fl"></div>');
  on("#hide", "change", function (e) { hide = e.currentTarget.checked; draw(); });
  draw();
}

/* ---------- STATISZTIKA ---------- */
function stats() {
  var last7 = S.log.filter(function (l) { return l.d >= dayKey(Date.now() - 6 * DAY); });
  var acc = function (arr) { return arr.length ? Math.round(100 * arr.filter(function (l) { return l.ok; }).length / arr.length) + "%" : "–"; };
  var types = {card: "Kártya", mcq: "Feleletválasztós", tf: "Igaz/hamis", cloze: "Kiegészítés", open: "Szöveges", num: "Számolós"};
  var days = []; for (var i = 13; i >= 0; i--) { var k = dayKey(Date.now() - i * DAY); days.push([k.slice(5), S.days[k] || 0]); }
  var mx = Math.max.apply(null, days.map(function (d) { return d[1]; }).concat([1]));
  var weak = Q.filter(function (q) { return st(q.id).bad > 0; }).sort(function (a, b) { return (st(b.id).bad - st(b.id).ok / 2) - (st(a.id).bad - st(a.id).ok / 2); }).slice(0, 8);
  view("Statisztika", '<div class="kpis"><div><b>' + S.tot.n + '</b><small>összes válasz</small></div><div><b>' + (S.tot.n ? Math.round(100 * S.tot.ok / S.tot.n) + "%" : "–") + '</b><small>pontosság</small></div><div><b>' + streak() + '</b><small>napos sorozat</small></div></div>' +
    '<h2>Utolsó 14 nap</h2><div class="bars">' + days.map(function (d) { return '<div title="' + d[0] + ': ' + d[1] + '"><i style="height:' + Math.round(100 * d[1] / mx) + '%"></i><small>' + d[0].slice(3) + '</small></div>'; }).join("") + '</div>' +
    '<h2>Témák elsajátítása</h2>' + Object.keys(TOPICS).map(function (k) { var m = mastery(k); var a = acc(S.log.filter(function (l) { return l.t === k; })); return '<div class="trow"><span>' + TOPICS[k] + '</span><div class="mbar"><i style="width:' + (m || 0) + '%"></i></div><small>' + (m === null ? "–" : m + "%") + ' · pontosság ' + a + '</small></div>'; }).join("") +
    '<h2>Feladattípusok (utolsó 7 nap)</h2><table class="tbl">' + Object.keys(types).map(function (k) { var a = last7.filter(function (l) { return l.k === k; }); return '<tr><td>' + types[k] + '</td><td>' + a.length + ' db</td><td>' + acc(a) + '</td></tr>'; }).join("") + '</table>' +
    '<h2>Gyenge pontok</h2>' + (weak.length ? '<ul class="list">' + weak.map(function (q) { var s = st(q.id); return "<li>" + strip(q.q).slice(0, 120) + ' <span class="muted small">(' + s.bad + ' hiba, ' + s.ok + ' jó)</span></li>'; }).join("") + '</ul><a class="btn primary wide" href="#/s/wrong">Hibák gyakorlása</a>' : '<p class="muted">Még nincs hiba rögzítve.</p>'));
}

/* ---------- BEÁLLÍTÁSOK ---------- */
function settings() {
  var hasAhead = Q.some(function (q) { return q.ahead; });
  view("Beállítások", '<div class="box"><h3>Témák</h3>' + Object.keys(TOPICS).map(function (k) { return '<label class="opt-l"><input type="checkbox" class="tp-cb" value="' + k + '"' + (S.set.topics.indexOf(k) >= 0 ? " checked" : "") + '> ' + TOPICS[k] + '</label>'; }).join("") +
    (hasAhead ? '<label class="opt-l"><input type="checkbox" id="ahead"' + (S.set.ahead ? " checked" : "") + '> Előre: még nem vett anyag is</label>' : "") + '</div>' +
    '<div class="box"><h3>Feladatsor hossza</h3><select id="len">' + [5, 10, 15, 20].map(function (n) { return '<option' + (S.set.len === n ? " selected" : "") + '>' + n + '</option>'; }).join("") + '</select>' +
    '<h3>Megjelenés</h3><select id="theme"><option value="auto">Automatikus</option><option value="light">Világos</option><option value="dark">Sötét</option></select></div>' +
    '<div class="box"><h3>Haladás mentése / átvitele</h3><p class="muted small">A haladás eszközönként külön tárolódik. Laptop ↔ telefon átvitelhez exportáld, és a másikon importáld (pl. jegyzetben vagy e-mailben átküldve).</p>' +
    '<div class="row"><button class="btn" id="exp">Export</button><button class="btn" id="dl">Letöltés fájlként</button></div><textarea id="io" class="inp" rows="4" placeholder="Ide jelenik meg az export, vagy ide illeszd be az importálandót"></textarea>' +
    '<div class="row"><button class="btn" id="cp">Másolás</button><button class="btn" id="imp">Import</button></div></div>' +
    '<div class="box"><h3>Egyéb</h3><div class="row"><button class="btn" id="upd">Frissítés keresése</button><button class="btn no" id="reset">Haladás törlése</button></div><p class="muted small">Verzió: ' + APP_VERSION + '</p></div>');
  $("#theme").value = S.set.theme;
  on(".tp-cb", "change", function () { S.set.topics = $$(".tp-cb").filter(function (c) { return c.checked; }).map(function (c) { return c.value; }); save(); });
  on("#ahead", "change", function (e) { S.set.ahead = e.currentTarget.checked; save(); });
  on("#len", "change", function (e) { S.set.len = +e.currentTarget.value; save(); });
  on("#theme", "change", function (e) { S.set.theme = e.currentTarget.value; save(); applyTheme(); });
  on("#exp", "click", function () { $("#io").value = JSON.stringify(S); });
  on("#cp", "click", function () { var t = $("#io"); if (!t.value) t.value = JSON.stringify(S); t.select(); try { navigator.clipboard.writeText(t.value).then(function () { toast("Vágólapra másolva"); }, function () { document.execCommand("copy"); toast("Másolva"); }); } catch (e) { document.execCommand("copy"); toast("Másolva"); } });
  on("#dl", "click", function () { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], {type: "application/json"})); a.download = "matek2-halads-" + dayKey(Date.now()) + ".json"; document.body.appendChild(a); a.click(); a.remove(); });
  on("#imp", "click", function () {
    try { var d = JSON.parse($("#io").value); if (!d || typeof d !== "object" || !d.items) throw 0; if (!confirm("Felülírod a jelenlegi haladást az importálttal?")) return; localStorage.setItem(STORE_KEY, JSON.stringify(d)); S = load(); save(); applyTheme(); toast("Importálva"); settings(); }
    catch (e) { toast("Hibás import szöveg"); }
  });
  on("#upd", "click", function () { if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration().then(function (r) { if (r) { r.update(); toast("Frissítés keresése… ha van új, jelzem."); } else toast("Fájlból megnyitva nincs mit frissíteni."); }); else toast("Nem támogatott"); });
  on("#reset", "click", function () { if (confirm("Biztosan törlöd az összes haladást?")) { var set = S.set; localStorage.removeItem(STORE_KEY); S = load(); S.set = set; save(); toast("Törölve"); } });
}

/* ---------- SÚGÓ ---------- */
function help() {
  view("Súgó", '<div class="box"><h3>Hogyan érdemes használni?</h3><ul>' +
    '<li><b>Naponta 10–15 perc „Napi gyakorlás”</b>: vegyesen kérdez (kártya, feleletválasztós, számolás). A keverés (interleaving) segít, hogy a vizsgán is felismerd, melyik módszer kell.</li>' +
    '<li><b>Felidézés, nem újraolvasás</b>: mindig előbb fejből válaszolj, csak utána nézd meg. Ez a gyakorló tesztelés, az egyik leghatékonyabb módszer.</li>' +
    '<li><b>Elosztott ismétlés</b>: a tudott kártyák 1, 2, 4, 8, 16 nap múlva jönnek újra, a nem tudottak azonnal.</li>' +
    '<li><b>Szöveges felelet</b>: a szóbelire ez készít fel a legjobban. Mondd hangosan, aztán vesd össze a mintával.</li>' +
    '<li><b>Hetente 1–2 vizsgaszimuláció</b>, a vizsga előtti héten naponta.</li>' +
    '<li><b>Számolásnál</b>: negatív számot mindig zárójelbe tegyél behelyettesítéskor. A „Számolási alapok” pont ezt gyakoroltatja.</li></ul></div>' +
    '<div class="box"><h3>Telepítés iPhone-ra</h3><ol><li>Nyisd meg az app webcímét <b>Safariban</b>.</li><li>Megosztás gomb → <b>Főképernyőhöz adás</b>.</li><li>Az ikonról indítva internet nélkül is működik (repülő módban próbáld ki).</li></ol>' +
    '<h3>Laptopon</h3><p>Nyisd meg az <b>index.html</b>-t böngészőben (dupla kattintás). Internet nem kell.</p>' +
    '<h3>Billentyűk (laptop)</h3><p>Enter: ellenőrzés / tovább. Kártyánál: szóköz fordít, 1 = nem tudtam, 2 = tudtam.</p></div>' +
    '<div class="box"><h3>Honnan a módszerek?</h3><p class="small">Dunlosky és mtsai. (2013): a gyakorló tesztelés és az elosztott ismétlés a leghasznosabb tanulási technikák; a kevert gyakorlás és az önmagyarázat közepesen hasznos.</p></div>');
}

/* ================= ÁLTALÁNOS ================= */
function toast(msg) { var t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2200); }
function applyTheme() { if (S.set.theme === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", S.set.theme); }

var ROUTES = {"": home, s: sessionRoute, gen: genMenu, match: matchRoute, exam: exam, tetel: tetel, keplet: keplet, stats: stats, settings: settings, help: help};
function route() {
  stopTimers(); CUR_T = null;
  var h = location.hash.replace(/^#\/?/, ""), parts = h.split("/");
  var fn = ROUTES[parts[0]] || home;
  fn(parts[1] ? decodeURIComponent(parts[1]) : undefined);
  window.scrollTo(0, 0);
}

document.addEventListener("keydown", function (e) {
  if (!SESS || !location.hash.indexOf || location.hash.indexOf("#/s/") !== 0) return;
  var tag = e.target && e.target.tagName;
  if (tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT") return;
  if (e.key === "Enter" && $("#next")) { e.preventDefault(); $("#next").click(); }
  else if (e.key === " " && $("#flip")) { e.preventDefault(); $("#flip").click(); }
  else if (e.key === "ArrowLeft" && !$("#no") && $("#nvPrev")) $("#nvPrev").click();
  else if (e.key === "ArrowRight" && !$("#yes") && $("#nvNext")) $("#nvNext").click();
  else if (e.key === "1" && $("#no")) $("#no").click();
  else if (e.key === "2" && $("#yes")) $("#yes").click();
});

window.addEventListener("hashchange", route);
document.addEventListener("DOMContentLoaded", function () {
  APP = $("#app"); applyTheme(); route();
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    var had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js").catch(function () {});
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!had) { had = true; return; }
      var b = document.createElement("div"); b.className = "toast upd"; b.innerHTML = 'Új verzió érhető el. <button class="btn primary" id="rl">Újratöltés</button>';
      document.body.appendChild(b); $("#rl").addEventListener("click", function () { location.reload(); });
    });
  }
});
