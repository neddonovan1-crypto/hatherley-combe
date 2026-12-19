// The three figures, measured: how high each stands, how long it stays there, where its mark lies, and what lifted it.
// Not run by itself. test/sim.js keeps the count as it plays, and prints this when METERS is set:
//   METERS=1 node test/sim.js 60 careful     the squire who looks ahead at every answer (the one a figure must be hard for)
//   METERS=1 node test/sim.js 300            the squire who answers by lot
const vm = require('vm');
module.exports = function(ctx, runs){
  const K = ['standing', 'goodwill', 'family'], NAME = {standing:'standing', goodwill:'goodwill', family:'household'};
  const z = () => ({standing:0, goodwill:0, family:0});
  const sum = z(), mark = z(), at70 = z(), at80 = z(), at90 = z(), peak = z(), lives80 = {standing:new Set(), goodwill:new Set(), family:new Set()}, lives90 = {standing:new Set(), goodwill:new Set(), family:new Set()};
  const src = {paper:{up:z(), down:z()}, undertaking:{up:z(), down:z()}, quarter:{up:z(), down:z()}, other:{up:z(), down:z()}};
  let n = 0, t = -1, life = 0, all3 = 0; const regard = {}, top = {};
  // every change to a figure is booked to what the squire was doing when it came
  ctx.__meterAdd = (d, phase) => { const s = src[phase === 'event' ? 'paper' : phase === 'undertake' ? 'undertaking' : phase === 'quarter' ? 'quarter' : 'other']; for (const k of K) if (d[k]) (d[k] > 0 ? s.up : s.down)[k] += d[k]; };
  vm.runInContext('{ const was = add, wasQ = regardQuarter; let inQ = false; add = function(d){ __meterAdd(d, inQ ? "quarter" : S && S.phase); return was(d); }; regardQuarter = function(l){ inQ = true; try { return wasQ(l); } finally { inQ = false; } }; }', ctx);
  const marks = vm.runInContext('(function(){ return marks(); })', ctx);
  return {
    life(i){ life = i; t = -1; },
    step(S){ if (S.t === t || S.phase === 'end') return; t = S.t; n++; const m = marks(); let hi = 0;
      for (const k of K) { sum[k] += S[k]; mark[k] += m[k]; if (S[k] >= 70) at70[k]++; if (S[k] >= 80) { at80[k]++; lives80[k].add(life); hi++; } if (S[k] >= 90) { at90[k]++; lives90[k].add(life); } peak[k] = Math.max(peak[k], S[k]); }
      if (hi === 3) all3++;
      if (S.year === 1815 && S.season === 0) for (const id in S.chars) { const c = S.chars[id]; if (!c.met) continue; const r = regard[id] = regard[id] || {n:0, sum:0, top:0}; r.n++; r.sum += c.r; if (c.r >= 5) r.top++; } },
    report(){ const pc = x => (100 * x / n).toFixed(0).padStart(3) + '%', per = x => (x / runs).toFixed(0).padStart(5);
      console.log('\nthe three figures over ' + runs + ' lives, ' + n + ' seasons');
      console.log('             mean  mark  seasons at 70 / 80 / 90   lives that touched 80 / 90   highest');
      for (const k of K) console.log('  ' + NAME[k].padEnd(10), (sum[k] / n).toFixed(0).padStart(4), (mark[k] / n).toFixed(0).padStart(5), '   ', pc(at70[k]), pc(at80[k]), pc(at90[k]), '          ', String(lives80[k].size).padStart(4), String(lives90[k].size).padStart(4), '            ', Math.round(peak[k]));
      console.log('  all three at 80 together: ' + pc(all3) + ' of seasons');
      console.log('  points a life, up and down, by what moved them');
      for (const s in src) console.log('   ', s.padEnd(12), K.map(k => NAME[k] + ' +' + per(src[s].up[k]).trim() + ' ' + per(src[s].down[k]).trim()).join('   '));
      const rows = Object.entries(regard).filter(([, r]) => r.n >= runs / 5).sort((a, b) => b[1].sum / b[1].n - a[1].sum / a[1].n);
      console.log('  regard at Lady Day 1815 (mean, and lives in a hundred at the top of the scale): ' + rows.map(([id, r]) => id + ' ' + (r.sum / r.n).toFixed(1) + ' (' + Math.round(100 * r.top / r.n) + ')').join(', ')); }
  };
};
