// The pacing report: how many papers a life reads, where they came from, and which are never read.
// Not run by itself. test/sim.js keeps the count as it plays, and prints this when PACE is set:
//   PACE=1 node test/sim.js 300            the order of papers in src/pacing.js
//   PACE=old node test/sim.js 300          the old order (dated, then queued, then one loose draw), for comparison
//   PACE=1 PACE_SET='{"second":0.5}' ...   try other settings without touching the file
const vm = require('vm');
module.exports = function(ctx, runs){
  if (process.env.PACE === 'old') vm.runInContext('PACE.on = false', ctx);
  if (process.env.PACE_SET) vm.runInContext('Object.assign(PACE, ' + process.env.PACE_SET + ')', ctx);
  const lives = {}, from = {}, rank = {}, perQ = [0, 0, 0, 0, 0], shown = {}; let life = null, can = null, quarters = 0, papers = 0, q = null; const open = {}, fate = {dead:0};
  const could = vm.runInContext('(function(){ return EVENTS.filter(e => { try { return looseNow(e); } catch (x) { return false; } }).map(e => e.id); })', ctx);
  const shut = () => { if (q) { perQ[Math.min(4, q.n)]++; quarters++; } q = null; };
  return {
    life(S){ shut(); if (life && S) { const f = S.flags; fate.dead += f.edmundDead ? 1 : 0; fate[S.dead || 'lived'] = (fate[S.dead || 'lived'] || 0) + 1; }
      if (life) { for (const id of life) lives[id] = (lives[id] || 0) + 1; for (const id of can) open[id] = (open[id] || 0) + 1; } life = new Set(); can = new Set(); },
    turn(S){ if (S.phase === 'ledger') { shut(); q = {t:S.t, n:0}; for (const id of could()) can.add(id); } },
    see(e, S){ if (!q || q.t !== S.t) { shut(); q = {t:S.t, n:0}; } q.n++; papers++; life.add(e.id); shown[e.id] = (shown[e.id] || 0) + 1;
      const P = S.pace && S.pace.t === S.t ? S.pace : null, on = vm.runInContext('PACE.on', ctx);
      const how = !on ? (e.fixed ? 'turn' : e.follow ? 'queued' : 'loose') : !P ? 'loose' : P.from === 'biz' || P.bring ? 'business' : P.second === e.id ? 'second' : P.why || 'loose';
      from[how] = (from[how] || 0) + 1; const r = e.rank || 'colour'; rank[r] = (rank[r] || 0) + 1; },
    report(EVENTS, S){ this.life(S); const per = n => (n / runs).toFixed(1), pc = n => Math.round(100 * n / runs);
      console.log('\n—— pacing (' + (process.env.PACE === 'old' ? 'the old order' : 'src/pacing.js') + ', ' + runs + ' lives) ——');
      console.log('papers in a life', per(papers), '| quarters', per(quarters), '| papers to a quarter', (papers / quarters).toFixed(2));
      console.log('quarters with no paper / one / two / three / more, in 100:', perQ.map(n => Math.round(100 * n / quarters)).join(' / '));
      console.log('where they came from, in a life:', Object.keys(from).sort((a, b) => from[b] - from[a]).map(k => k + ' ' + per(from[k])).join(', '));
      console.log('by rank, in a life:', ['turn', 'quest', 'family', 'colour'].map(k => k + ' ' + per(rank[k] || 0)).join(', '));
      for (const r of ['quest', 'family', 'colour']) { const all = EVENTS.filter(e => (e.rank || 'colour') === r), share = all.map(e => pc(lives[e.id] || 0)).sort((a, b) => a - b);
        const never = all.filter(e => !lives[e.id]), rare = all.filter(e => lives[e.id] && lives[e.id] / runs < 0.05);
        console.log(r + ': ' + all.length + ' papers | never read ' + never.length + ' | read in fewer than 5 lives in 100: ' + rare.length + ' | lives in 100 that read the middle paper ' + share[Math.floor(share.length / 2)] + ', the lower-quarter paper ' + share[Math.floor(share.length / 4)]);
        if (never.length) console.log('   never: ' + never.map(e => e.id).join(' '));
        if (rare.length) console.log('   rare: ' + rare.map(e => e.id + ' ' + pc(lives[e.id])).join(', ')); }
      console.log('Edmund dead in', pc(fate.dead), 'lives in 100 | the squire:', Object.keys(fate).filter(k => k !== 'dead').map(k => k + ' ' + pc(fate[k])).join(', '), '| peril papers read, in 100 lives:', EVENTS.filter(e => e.hazard).map(e => e.id + ' ' + pc(lives[e.id] || 0)).join(', '));
      const loose = EVENTS.filter(e => !e.fixed && !e.follow);
      // A loose paper is open to a life when its years, its trait and its occasion all stood in at least one quarter of it.
      for (const r of ['quest', 'family', 'colour']) { const all = loose.filter(e => (e.rank || 'colour') === r && open[e.id] >= Math.max(3, runs / 50)), got = all.map(e => ({id:e.id, p:Math.round(100 * Math.min(1, (lives[e.id] || 0) / open[e.id]))})).sort((a, b) => a.p - b.p);
        if (!got.length) continue; const mean = Math.round(got.reduce((a, x) => a + x.p, 0) / got.length);
        console.log('loose ' + r + ': ' + got.length + ' papers | of the lives open to it, read in (mean) ' + mean + ' in 100 | worst: ' + got.slice(0, 8).map(x => x.id + ' ' + x.p).join(', ')); }
      console.log('loose papers never read:', loose.filter(e => !lives[e.id]).length, 'of', loose.length);
      if (process.env.PACE_LIST) console.log(EVENTS.map(e => e.id + ':' + (e.rank || '?') + '/' + (e.theme || '?') + ' ' + pc(lives[e.id] || 0)).join('  '));
    } };
};
