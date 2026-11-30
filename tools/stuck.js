// The stuck-paper report: what a chain has queued in the last years, how long it lay, and what was still unread when the book shut.
// Not run by itself. test/sim.js keeps the count as it plays, and prints this when STUCK is set:
//   STUCK=1 node test/sim.js 1000          queued papers due from 1814 (STUCK=1812 for an earlier year)
//   STUCK=1 PACE_SET='{"wait":1}' ...      try other settings without touching the file
const vm = require('vm');
module.exports = function(ctx, runs){
  const from = +process.env.STUCK > 1795 ? +process.env.STUCK : 1814, T0 = (from - 1795) * 4;
  const stands = vm.runInContext('(function(id){ const e = byId(id); try { return !!e && (!e.cond || e.cond()); } catch (x) { return false; } })', ctx);
  const tally = {}, row = id => tally[id] = tally[id] || {due:0, read:0, struck:0, left:0, leftStanding:0, late:0, wait:0, longest:0, lives:new Set(), leftLives:new Set()};
  let was = new Map(), readNow = {}, t = -1, n = 0, full = 0; const leftPer = [], byQ = {};
  return {
    step(S){ if (S.t !== t) { t = S.t; readNow = {}; }
      const now = new Map(); for (const x of S.queue || []) now.set(x.id + ':' + x.at, x);
      for (const [k, x] of was) if (!now.has(k) && x.at <= S.t && S.t >= T0) { const r = row(x.id); r.due++; r.lives.add(n);
        if (readNow[x.id] || S.pending === x.id) { r.read++; const w = S.t - x.at; r.wait += w; r.longest = Math.max(r.longest, w); } else r.struck++; }
      was = now; },
    see(e, S){ readNow[e.id] = true; if (S.t >= T0) { const k = S.year + '-' + S.season, q = byQ[k] = byQ[k] || {n:0, why:{}}; q.n++; const P = S.pace && S.pace.t === S.t ? S.pace : {}; const how = P.from === 'biz' || P.bring ? 'business' : P.first === e.id ? (P.why || 'loose') : 'follows'; q.why[how] = (q.why[how] || 0) + 1; } },
    end(S){ const whole = !S.dead && S.year >= 1815; if (whole) full++; let k = 0;
      for (const x of S.queue || []) { if (x.at < T0 && S.t < T0) continue; const r = row(x.id); r.lives.add(n);
        if (x.at > S.t) { r.late++; continue; } if (!whole) continue;
        r.due++; r.left++; r.leftLives.add(n); if (stands(x.id)) { r.leftStanding++; k++; } }
      if (whole) leftPer.push(k); was = new Map(); t = -1; n++; },
    report(){ const ids = Object.keys(tally).sort((a, b) => tally[b].leftStanding - tally[a].leftStanding || tally[b].due - tally[a].due);
      console.log('\n—— queued papers due from ' + from + ' (' + runs + ' lives, ' + full + ' ran their whole course) ——');
      leftPer.sort((a, b) => a - b); const sum = leftPer.reduce((a, b) => a + b, 0);
      console.log('still queued, due and standing when the book shut: ' + (sum / Math.max(1, full)).toFixed(2) + ' a life | lives with none ' + leftPer.filter(x => !x).length + ' | most in one life ' + (leftPer[leftPer.length - 1] || 0));
      console.log('papers read, by quarter, to 100 lives: ' + Object.keys(byQ).sort().map(k => k + ' ' + Math.round(100 * byQ[k].n / runs) + ' (' + Object.keys(byQ[k].why).sort((a, b) => byQ[k].why[b] - byQ[k].why[a]).map(w => w + ' ' + Math.round(100 * byQ[k].why[w] / runs)).join(', ') + ')').join(' | '));
      console.log('id | lives that queued it | read | mean wait in quarters (longest) | struck out, its occasion gone | unread at the end (of them, still standing) | queued for a day after the end');
      for (const id of ids) { const r = tally[id]; console.log('  ' + id + ' | ' + r.lives.size + ' | ' + r.read + ' | ' + (r.read ? (r.wait / r.read).toFixed(1) : '-') + ' (' + r.longest + ') | ' + r.struck + ' | ' + r.left + ' (' + r.leftStanding + ') | ' + r.late); } } };
};
