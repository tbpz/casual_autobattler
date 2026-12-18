// Checks sketches/companions before Tu plays. Usage: node check-companions.js <path to index.html>
// It runs the page's own rules (the block between CORE START and CORE END), so the check and the game can't disagree.
// SPOILERS: this file names every wall and every way through it. Tu should not read it before playing.
const fs = require("fs");
const src = fs.readFileSync(process.argv[2], "utf8");
const a = src.indexOf("// ==== CORE START"), b = src.indexOf("// ==== CORE END");
if (a < 0 || b < 0) throw new Error("CORE START / CORE END markers not found");
const C = new Function(src.slice(a, b) + `
return { MAP, RULES, CREATURES, ORDER, FOLLOW, GIVER, BLOCKED_HINT, SIGNS, W, H, idx, xy, inside, DIRS, start,
  mapGround, ground, level, levelAt, passable, stepFrom, moves, fireFrom, burnt, lightable, rainOn, cloudSpot, fall,
  chewTarget, gnawTarget, creatureAt, findable, DRIFT, fresh, setS: (s) => { S = s; } };`)();
const { W, H, idx, xy, DIRS, CREATURES, ORDER } = C;

let ok = true;
const fail = (m) => { ok = false; console.log("FAIL  " + m); };
const name = (k) => CREATURES[k].name;

// ---- 0. the map is drawn right ----
if (C.MAP.length !== H) fail("map height is off");
C.MAP.forEach((r, y) => { if (r.length !== W) fail(`row ${y} is ${r.length} wide, not ${W}`); });
const where = {};
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (CREATURES[C.MAP[y][x]]) where[C.MAP[y][x]] = idx(x, y);
for (const k of Object.keys(CREATURES)) { if (where[k] === undefined) fail(`${k} is not on the map`); if (!ORDER.includes(k)) fail(`${k} is not in the book`); }
for (const k of Object.keys(CREATURES)) if (!src.includes(`<symbol id="sp-${k}"`)) fail(`${name(k)} (${k}) has no drawing`);
const KNOWN = ".txh~%Tv@";
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const ch = C.MAP[y][x]; if (!CREATURES[ch] && !KNOWN.includes(ch)) fail(`unknown square '${ch}' at ${x},${y}`); }
for (let x = 0; x < W; x++) for (const y of [0, H - 1]) if (C.MAP[y][x] !== "t") fail(`edge not closed at ${x},${y}`);
for (let y = 0; y < H; y++) for (const x of [0, W - 1]) if (C.MAP[y][x] !== "t") fail(`edge not closed at ${x},${y}`);
if (!ok) { console.log("\nSOME CHECKS FAILED"); process.exit(1); }
const START = idx(C.start.x, C.start.y);
const F = C.GIVER.fire, G = C.GIVER.chew, D = C.GIVER.rain, Wf = C.GIVER.ice;
const STARTERS = [F, G, D];
// the squares the walls guard
const CORRIDOR = [idx(7, 8), idx(6, 8), idx(5, 8)];   // brambles, hub side first
const FAR_BANK = where[F] === undefined ? -1 : idx(18, 8);
const PLATEAU = idx(10, 2);
const POND_TREE = idx(14, 8), CLIFF_TREE = idx(12, 4), SPROUT = idx(6, 4);

// ---- a world: who you've met, and every square that changed ----
const modKey = (m) => Object.keys(m).map(Number).sort((p, q) => p - q).map((i) => i + m[i]).join(",");
const wkey = (st) => st.held.join("") + "|" + modKey(st.mod);
function load(st, at) {
  const s = C.fresh();
  s.seen.fill(1);
  s.found = st.held.slice();
  s.mod = { ...st.mod };
  s.x = at % W; s.y = Math.floor(at / W);
  s.prev = at;
  s.out = st.held.includes(Wf) ? Wf : null;   // with Frostling met, you can always have it out when you need to cross water
  C.setS(s);
  return s;
}
const compMemo = new Map();
const NB = [1, -1, W, -W];
function comps(st) {
  const wk = wkey(st);
  if (compMemo.has(wk)) return compMemo.get(wk);
  load(st, START);
  const N = W * H, pass = new Uint8Array(N), lev = new Int8Array(N);
  for (let i = 0; i < N; i++) {
    const [x, y] = xy(i), l = C.level(C.ground(x, y));
    pass[i] = C.passable(x, y) ? 1 : 0;
    lev[i] = l === null ? 2 : l;
  }
  const okStep = (p, q) => lev[p] === 2 || lev[q] === 2 || lev[p] === lev[q];
  const comp = new Int16Array(N).fill(-1), members = new Map();
  for (let i = 0; i < N; i++) {
    if (comp[i] >= 0 || !pass[i]) continue;
    comp[i] = i;
    const q = [i], list = [i];
    while (q.length) {
      const p = q.pop(), px = p % W;
      for (const d of NB) {
        const n = p + d;
        if (n < 0 || n >= N || (d === 1 && px === W - 1) || (d === -1 && px === 0)) continue;
        if (comp[n] >= 0 || !pass[n] || !okStep(p, n)) continue;
        comp[n] = i; q.push(n); list.push(n);
      }
    }
    members.set(i, list);
  }
  const out = { comp, members };
  compMemo.set(wk, out);
  return out;
}
const key = (st) => wkey(st) + "|" + comps(st).comp[st.at];
const reachMemo = new Map();
function reach(st) {
  const k = key(st);
  if (reachMemo.has(k)) return reachMemo.get(k);
  const { comp, members } = comps(st);
  let seen;
  if (comp[st.at] >= 0) seen = new Set(members.get(comp[st.at]));
  else {
    load(st, st.at);
    seen = new Set([st.at]); const q = [st.at];
    while (q.length) { const i = q.shift(); for (const [n] of C.moves(...xy(i))) if (!seen.has(n)) { seen.add(n); q.push(n); } }
  }
  reachMemo.set(k, seen);
  return seen;
}
const clone = (st) => ({ held: st.held.slice(), mod: { ...st.mod }, at: st.at });
function rainable(R) {
  const out = new Set(R);
  if (C.RULES.drift) for (const r of R) { const [x, y] = xy(r); for (const w of [1, -1]) out.add(idx(Math.max(0, Math.min(W - 1, x + C.DRIFT * w)), y)); }
  return out;
}
const log = { height: [] };
// let fire and rain do everything they can (wind any way), as soon as you could make them
function settle(st) {
  let rounds = 0;
  for (let changed = true; changed;) {
    changed = false;
    if (++rounds > 50) { console.log("settle never stops:", st.held.join(""), JSON.stringify(st.mod)); process.exit(2); }
    const R = reach(st);
    if (st.held.includes(F)) {
      load(st, st.at);
      const burn = {};
      for (const r of R) for (const n of C.lightable(r)) for (const w of [0, 1, -1]) for (const i of C.fireFrom(n, w)) Object.assign(burn, C.burnt(i));
      for (const i in burn) if (st.mod[i] !== burn[i]) { st.mod[i] = burn[i]; changed = true; }
    }
    if (st.held.includes(D)) {
      load(st, st.at);
      for (const c of rainable(R)) {
        const g = C.ground(...xy(c));
        if ("vV".includes(g)) { st.mod[c] = C.rainOn(c); changed = true; }
      }
    }
  }
  // A log or ash on plain grass is just grass once it can't matter any more; this keeps the count of worlds down.
  for (const i in st.mod) {
    if (!".,".includes(C.mapGround(...xy(+i)))) continue;
    if (st.mod[i] === "-" || (st.mod[i] === "l" && !st.held.includes(F))) delete st.mod[i];
  }
  return st;
}
let without = null;   // a companion the run never picks up, to prove a way through needs it
function next(st, R) {
  const res = [];
  // a companion
  for (const h of C.FOLLOW) if (h !== without && !st.held.includes(h) && R.has(where[h])) { const ns = clone(st); ns.held = [...st.held, h].sort(); res.push(ns); }
  // chewing a tree down, or gnawing a bramble, from any side you can stand on
  if (st.held.includes(G)) {
    load(st, st.at);
    for (const r of R) for (const [dx, dy] of DIRS) {
      const [x, y] = xy(r);
      const t = C.chewTarget(x, y, dx, dy);
      if (t) {
        if (C.levelAt(x, y) === 1) log.height.push(`chewed a tree from up high at ${x},${y}`);
        const f = C.fall(t[0], t[1], dx, dy);
        const ns = clone(st);
        for (const i in f.ch) ns.mod[i] = f.ch[i];
        for (const i of f.logs) if (C.level(C.ground(...xy(i))) !== 0) log.height.push(`a log landed off the ground level at ${xy(i)}`);
        ns.at = r;
        res.push(ns);
      }
      const gn = C.gnawTarget(x, y, dx, dy);
      if (gn) { const ns = clone(st); ns.mod[idx(gn[0], gn[1])] = ","; ns.at = r; res.push(ns); }
    }
  }
  // rain growing a stump back into a tree (so a tree chewed down the wrong way can be had again)
  if (st.held.includes(D)) {
    const can = rainable(R);
    load(st, st.at);
    for (const i of [...can].filter((q) => C.ground(...xy(q)) === "S" && q !== st.at)) {
      const ns = clone(st);
      if (C.mapGround(...xy(+i)) === "T" || (CREATURES[C.MAP[xy(+i)[1]][xy(+i)[0]]] || {}).on === "T") delete ns.mod[i]; else ns.mod[i] = "T";
      res.push(ns);
    }
  }
  return res.map(settle);
}

// ---- every state you can be in, from one starter, found by trying everything in every order ----
function explore(starter, rules = {}, skip = null) {
  const saved = { ...C.RULES };
  Object.assign(C.RULES, rules);
  without = skip;
  compMemo.clear(); reachMemo.clear();
  const init = settle({ held: [starter], mod: {}, at: START });
  const states = new Map(), todo = [init];
  while (todo.length) {
    const st = todo.pop(), k = key(st);
    if (states.has(k)) continue;
    const R = reach(st);
    const nx = next(st, R);
    const nk = [...new Set(nx.map(key))];
    states.set(k, { st, R, next: nk });
    for (const s2 of nx) if (!states.has(key(s2))) todo.push(s2);
  }
  // does some state let you find creature c, standing on its square?
  const finds = (c) => [...states.values()].filter((v) => {
    if (CREATURES[c].kind === "helper") return v.st.held.includes(c) || v.R.has(where[c]);
    if (!v.R.has(where[c])) return false;
    load(v.st, v.st.at);
    return C.findable(c, where[c]);
  });
  const out = { states, finds, can: (c) => finds(c).length > 0, canSquare: (i) => [...states.values()].some((v) => v.R.has(i)) };
  Object.assign(C.RULES, saved);
  without = null;
  compMemo.clear(); reachMemo.clear();
  return out;
}
const t0 = Date.now();
const EXCLUSIVE = ["a", "c"];   // burnt or gnawed: a pure way through finds one, not the other

// ---- 1. every start can finish: all four companions, and every find a pure run can have ----
console.log("Each start on its own:");
const base = {};
for (const s of STARTERS) {
  base[s] = explore(s);
  const miss = C.FOLLOW.filter((h) => !base[s].can(h));
  if (miss.length) fail(`starting with ${name(s)}, ${miss.map(name).join(", ")} can never be met`);
  const rest = ORDER.filter((c) => !C.FOLLOW.includes(c) && !EXCLUSIVE.includes(c) && !base[s].can(c));
  if (rest.length) fail(`starting with ${name(s)}, ${rest.map(name).join(", ")} can never be found`);
  if (!base[s].can("a") && !base[s].can("c")) fail(`starting with ${name(s)}, neither Thornmouse nor Reedkit can be found`);
  console.log(`  ${name(s).padEnd(9)} ${base[s].states.size} worlds; all four companions can be met`);
}

// ---- 2. no way to lock yourself out of a companion, or of a find that isn't one of the either-or pair ----
console.log("\nNo way to lock yourself out:");
const okBefore = ok;
for (const s of STARTERS) {
  const ex = base[s];
  const back = new Map([...ex.states.keys()].map((k) => [k, []]));
  for (const [k, v] of ex.states) for (const n of v.next) back.get(n).push(k);
  const canReach = (hit) => {
    const can = new Set(hit), q = hit.slice();
    while (q.length) for (const p of back.get(q.pop())) if (!can.has(p)) { can.add(p); q.push(p); }
    return can;
  };
  for (const c of ORDER) {
    if (EXCLUSIVE.includes(c)) continue;
    const hitStates = ex.finds(c);
    const hit = [...ex.states].filter(([, v]) => hitStates.includes(v)).map(([k]) => k);
    if (!hit.length) continue;   // already reported above
    const stuck = ex.states.size - canReach(hit).size;
    if (stuck) fail(`starting with ${name(s)}: ${stuck} worlds can never get ${name(c)} any more`);
  }
}
if (ok === okBefore) console.log("  every companion and every non-either-or find stays reachable from every world");

// ---- 3. every wall has a way through for each starter that needs it, and a second way for one of them ----
console.log("\nThe walls and their ways through (each run leaves one companion out, to prove the other way works alone):");
const runs = {};
const run = (s, skip, rules = {}) => { const k = s + (skip || "") + JSON.stringify(rules); return runs[k] || (runs[k] = explore(s, rules, skip)); };
const opens = (ex, i) => ex.canSquare(i);
// brambles: the corridor opens with fire alone, and with gnawing alone, and not with neither
const burnOnly = run(F, G), gnawOnly = run(G, F), neither = run(D, G);
if (!opens(burnOnly, where.D) || !opens(burnOnly, where.W)) fail("brambles: fire alone doesn't open the corridor");
if (!opens(gnawOnly, where.D) || !opens(gnawOnly, where.W)) fail("brambles: gnawing alone doesn't open the corridor");
if (opens(neither, where.W)) fail("brambles: the corridor opens with neither fire nor gnawing");
console.log("  brambles: fire alone opens it; gnawing alone opens it; neither can");
// the pond: a log alone, ice alone, neither
const logOnly = run(G, Wf), iceOnly = run(F, G), noCross = run(F, G, { ice: false });
if (!opens(logOnly, FAR_BANK)) fail("pond: a log alone doesn't cross it");
if (!opens(iceOnly, FAR_BANK)) fail("pond: ice alone doesn't cross it");
if (opens(noCross, FAR_BANK)) fail("pond: it can be crossed with neither a log nor ice");
console.log("  pond: a log alone crosses it; ice alone crosses it; neither can");
// the cliff: a vine alone, a leaning tree alone, neither
const vineOnly = run(D, G), leanOnly = run(G, D), noClimb = run(F, G, { lean: false });
if (!opens(vineOnly, PLATEAU)) fail("cliff: a vine alone doesn't reach the top");
if (!opens(leanOnly, PLATEAU)) fail("cliff: a leaning tree alone doesn't reach the top");
const noVineNoLean = run(F, D, { lean: false });
if (opens(noVineNoLean, PLATEAU)) fail("cliff: the top can be reached with neither a vine nor a leaning tree");
console.log("  cliff: a vine alone reaches the top; a leaning tree alone does; neither can");

// ---- 4. each way leaves its own find ----
console.log("\nWhat each way leaves behind:");
const need = (label, ex, c, yes) => { if (ex.can(c) !== yes) fail(`${label}: ${name(c)} ${yes ? "can't" : "can"} be found`); };
need("burning", burnOnly, "a", true);   need("burning", burnOnly, "c", false);
need("gnawing", gnawOnly, "c", true);   need("gnawing", gnawOnly, "a", false);
need("a felled tree", logOnly, "e", true);   need("ice alone", iceOnly, "e", false);
need("ice", iceOnly, "f", true);        need("a log alone", logOnly, "f", false);
need("a vine", vineOnly, "i", true);    need("a leaning tree alone", leanOnly, "i", false);
need("a leaning tree", leanOnly, "k", true);   need("a vine alone", vineOnly, "k", false);
console.log("  burning finds Thornmouse, gnawing finds Reedkit; a felled tree finds Dewbug; ice reaches Pebblet;");
console.log("  a vine finds Hopsy, a leaning tree finds Ledgecat; none of them can be had the other way");

// ---- 5. take each way away on its own: what it was needed for stops being found ----
console.log("\nEach rule switched off on its own:");
const off = (rule, c, starters) => {
  for (const s of starters) if (explore(s, { [rule]: false }).can(c)) fail(`${rule} is off, yet ${name(c)} is still found (start ${name(s)})`);
};
off("gnaw", "c", STARTERS);
off("ice", "f", STARTERS);
off("lean", "k", STARTERS);
console.log("  no gnawing: no Reedkit. no ice: no Pebblet. no leaning: no Ledgecat");

// ---- 6. there is a real choice: some world holds two ways at one wall, both still open ----
console.log("\nA real choice exists:");
// (The model burns and grows things the moment you hold the companion that does it, so "two ways open" is read just
// before the second companion is met: you hold the first, the wall still stands, and the second is within reach.)
const choice = (label, ex, cond) => {
  const hit = [...ex.states.values()].some((v) => { load(v.st, v.st.at); return cond(v); });
  if (!hit) fail(`${label}: no world holds two ways at once`);
  else console.log(`  ${label}`);
};
choice("brambles: holding Gnawly, Emberfox within reach, the brambles still standing", base[G],
  (v) => v.st.held.includes(G) && !v.st.held.includes(F) && v.R.has(where[F]) && C.ground(...xy(CORRIDOR[0])) === "%");
choice("pond: Gnawly and Frostling together, the tree still standing", base[G],
  (v) => v.st.held.includes(G) && v.st.held.includes(Wf) && C.ground(...xy(POND_TREE)) === "T");
choice("cliff: holding Gnawly, Drizzle within reach, sprout and tree both still standing", base[G],
  (v) => v.st.held.includes(G) && !v.st.held.includes(D) && v.R.has(where[D]) && C.ground(...xy(SPROUT)) === "v" && C.ground(...xy(CLIFF_TREE)) === "T");

// ---- 7. the walls and the creature lines never say what to do ----
const trick = /wind|blow|drift|spark|jump|burn|fire|lean|chew|fell|grow|cloud|rain|need|someone|light|gnaw|freeze|frozen|ice/i;
const trickHelper = /wind|blow|drift|spark|jump|lean|grow|cliff|bridge|vine|burn|fire|light|chew|tree|bramble|rain|water|seed|sprout|freeze/i;
for (const [g, t] of Object.entries(C.BLOCKED_HINT)) if (trick.test(t)) fail(`the '${g}' wall says what to do: "${t}"`);
for (const c of ORDER) {
  const cr = CREATURES[c];
  if (cr.kind === "helper") { if (trickHelper.test(cr.line + " " + cr.after)) fail(`${cr.name}'s lines give away a trick`); }
  else if (trick.test(cr.line)) fail(`${cr.name}'s line gives away a trick: "${cr.line}"`);
}

// ---- 8. a companion you haven't met can be seen from where you'd stand to want it ----
// (the lit patch comes from look(); here: each unmet companion is within glint range of a square you can reach)
console.log("\nEach companion can be seen before it is met:");
for (const h of C.FOLLOW) {
  const [hx, hy] = xy(where[h]);
  const seenFrom = [...base[F].states.values(), ...base[G].states.values(), ...base[D].states.values()].some((v) => {
    for (const r of v.R) { const [x, y] = xy(r); if ((x - hx) ** 2 + (y - hy) ** 2 <= 26 && !v.st.held.includes(h)) return true; }
    return false;
  });
  if (!seenFrom) fail(`${name(h)} is never within sight of a square you can reach before you meet it`);
  else console.log(`  ${name(h)}`);
}

console.log("\nHeights:");
if (log.height.length) for (const m of [...new Set(log.height)].slice(0, 6)) fail(m);
else console.log("  nobody chews a tree or lays a log across a height change");
console.log(`\nCheck took ${Math.round((Date.now() - t0) / 1000)} s.`);
console.log(ok ? "\nALL CHECKS PASS" : "\nSOME CHECKS FAILED");
process.exitCode = ok ? 0 : 1;
