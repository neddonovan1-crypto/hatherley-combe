// The squires who do little. The random squire of test/sim.js acts every season, and so never shows what becomes of a duty left to lie:
// here the book of an idle man is shut and opened again and must come back as it was, and then every persona the sim knows is played through.
// Usage: node test/personas.js [lives]   (thirty by default; the careful and the improver, who weigh every answer, play a third as many)
const fs = require('fs'), vm = require('vm'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), KEY = 'hatherley-combe-save-v1';
function world(){ const order = fs.readFileSync(path.join(ROOT, 'build.sh'), 'utf8').match(/JS="([^"]+)"/)[1].split(' ');
  const src = order.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n'), store = {};
  const ctx = {console, Math, JSON, localStorage:{setItem(k, v){ store[k] = v; }, getItem(k){ return k in store ? store[k] : null; }, removeItem(k){ delete store[k]; }}, window:{scrollTo(){}}, navigator:{}};
  ctx.render = () => {}; vm.createContext(ctx);
  vm.runInContext(src + '\nindexEvents(); this.api={get S(){return S},setS(x){S=x},newGame,choose,undertake,next,byId,undertakingOptions,load,save,SAVE_VERSION};', ctx);
  return {A:ctx.api, store}; }
// He answers every paper with its first choice and rests whenever he is asked what he will do.
function rest(A){ const S = A.S; if (S.phase === 'end') return false;
  if (S.phase === 'event') A.choose(0);
  else if (S.phase === 'undertake') { const o = A.undertakingOptions(); A.undertake(Math.max(0, o.findIndex(x => x.id === 'rest'))); }
  else A.next(); return true; }
const same = (a, b) => { const x = JSON.parse(JSON.stringify(a)), y = JSON.parse(JSON.stringify(b)); delete x.v; delete y.v; return JSON.stringify(x) === JSON.stringify(y); };
let bad = 0; const fail = m => { bad++; console.log('FAIL', m); };

// 1. An idle squire's book, shut and opened at every season of his life, comes back unchanged, and his neglect is not forgiven.
for (let life = 0; life < 5; life++){ const w = world(), A = w.A; A.newGame('Thomas', 'Merridew', []); let g = 0, last = -1, opened = 0;
  while (rest(A) && g++ < 3000){ if (A.S.t === last) continue; last = A.S.t; A.save(); const was = JSON.parse(w.store[KEY]); const s = A.load();
    if (!s) { fail('the book would not open at season ' + was.t); break; }
    if (!same(s, was)) { const k = Object.keys(s).concat(Object.keys(was)).find(k => k !== 'v' && JSON.stringify(s[k]) !== JSON.stringify(was[k])); fail('season ' + was.t + ': ' + k + ' was ' + JSON.stringify(was[k]) + ' and came back ' + JSON.stringify(s[k])); break; }
    A.setS(s); opened++; }
  if (A.S.duty && A.S.duty.ride) fail('the idle squire is entered as having ridden, season ' + A.S.duty.ride);
  if (!opened) fail('the book was never opened'); }

// 2. A book from before the clocks were kept (no duty, nothing laid, an older number) is let off once on its first opening, and never again.
{ const w = world(), A = w.A; A.newGame('Thomas', 'Merridew', []); let g = 0; while (A.S.t < 14 && rest(A) && g++ < 3000);
  if (A.S.t >= 14) { A.save(); const old = JSON.parse(w.store[KEY]); delete old.duty; delete old.laid; old.v = 3; w.store[KEY] = JSON.stringify(old);
    const s = A.load();
    if (!s || !s.duty || s.duty.ride !== old.t || s.duty.county !== old.t || s.duty.home !== old.t || s.laid !== old.t) fail('the old book was not let off: ' + JSON.stringify(s && [s.duty, s.laid]));
    else { A.setS(s); g = 0; while (A.S.t < old.t + 6 && rest(A) && g++ < 3000);
      A.save(); const was = JSON.parse(w.store[KEY]), again = A.load();
      if (!again || !same(again, was)) fail('the old book was changed at its second opening');
      else if (again.duty.ride !== old.t) fail('the old book was let off twice'); } } }

// 3. The personas of the sim, each of which shuts and opens its book now and then as it goes.
const lives = +process.argv[2] || 30;
for (const p of ['idle', 'sitter', 'miser', 'tightfist', 'first', 'rack', 'figure', 'seller', 'careful', 'improver']){
  const n = /careful|improver/.test(p) ? Math.max(3, Math.round(lives / 3)) : lives;
  const r = cp.spawnSync(process.execPath, [path.join(__dirname, 'sim.js'), String(n), p], {encoding:'utf8', maxBuffer:1 << 26});
  if (r.status !== 0) fail(p + ': ' + ((r.stderr || r.stdout || '').split('\n').find(l => /Error/.test(l)) || 'exit ' + r.status).slice(0, 300));
  else console.log('ok', p, n, 'lives'); }
console.log(bad ? bad + ' FAILED' : 'personas: all well'); process.exit(bad ? 1 : 0);
