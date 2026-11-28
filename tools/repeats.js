// How often a season's undertaking shows the squire a paper he has read before.
// node tools/repeats.js [lives] [random|rider|duties|lets]
const fs = require('fs'), vm = require('vm'), path = require('path');
const sim = fs.readFileSync(path.join(__dirname, '../test/sim.js'), 'utf8');
const files = sim.match(/const src = \[([^\]]+)\]/)[1].replace(/'/g, '').split(',');
const src = files.map(f => fs.readFileSync(path.join(__dirname, '../src', f + '.js'), 'utf8')).join('\n');
const ctx = {console, Math, JSON, localStorage:{setItem(){}, getItem(){ return null; }, removeItem(){}}, window:{scrollTo(){}}};
ctx.render = () => {}; vm.createContext(ctx);
vm.runInContext(src + '\nindexEvents(); this.api={pendingStands,TRAITS,TRAIT_GROUPS,pointsLeft,newGame,next,choose,undertake,undertakingOptions,byId,get S(){return S}};', ctx);
const A = ctx.api, lives = +process.argv[2] || 200, HOW = process.argv[3] || 'random';
const rnd = n => Math.floor(Math.random() * n);
const WANT = {rider:['ride'], duties:['ride', 'dine', 'sessions', 'home'], lets:['fishing', 'grazing', 'shooting', 'underwood', 'town']};
const tot = {}, firstRepeat = [];
for (let i = 0; i < lives; i++){
  let tr = []; for (let k = 0; k < 30; k++){ tr = []; for (const [g] of A.TRAIT_GROUPS){ const o = A.TRAITS.filter(t => t.group === g); if (Math.random() < .6) tr.push(o[rnd(o.length)].id); } if (A.pointsLeft(tr) >= 0) break; tr = []; }
  A.newGame('Thomas', 'Merridew', tr); const seen = {}; let guard = 0, first = null, turn = 0;
  while (A.S.phase !== 'end' && guard++ < 3000){ const S = A.S;
    if (S.phase === 'event'){ if (!A.pendingStands()){ S.pending = null; S.phase = 'undertake'; continue; } const e = A.byId(S.pending); A.choose(rnd(e.choices.filter(c => !c.if || c.if()).length)); }
    else if (S.phase === 'undertake'){ const o = A.undertakingOptions().filter(x => x.id !== 'rest'); const want = (WANT[HOW] || []).map(id => o.find(x => x.id === id)).filter(Boolean);
      const u = want.length ? (HOW === 'duties' ? want[(turn++) % want.length] : want[0]) : o[rnd(o.length)], kind = u.id;
      A.undertake(A.undertakingOptions().findIndex(x => x.id === u.id)); const cut = A.S.outcome && A.S.outcome.cut; if (!cut) continue;
      const t = tot[kind] = tot[kind] || {n:0, rep:0, lives:new Set()}; t.n++; if (seen[cut]){ t.rep++; t.lives.add(i); if (first === null) first = S.year; } seen[cut] = 1; }
    else A.next(); }
  firstRepeat.push(first); }
console.log(HOW + ', ' + lives + ' lives. Undertaking: times done in a life, papers read twice or more in a life, lives with any repeat');
for (const k of Object.keys(tot).sort()) console.log(' ', k.padEnd(10), (tot[k].n / lives).toFixed(1).padStart(5), (tot[k].rep / lives).toFixed(1).padStart(6), String(Math.round(100 * tot[k].lives.size / lives)).padStart(4) + ' in 100');
const fr = firstRepeat.filter(x => x !== null).sort(); console.log('  lives with no repeat at all:', firstRepeat.filter(x => x === null).length, '| median year of the first repeat:', fr[Math.floor(fr.length / 2)]);
