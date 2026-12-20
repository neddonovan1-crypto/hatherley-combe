// BEASTS=1 node test/sim.js 1500: for the lives in which Edmund's ape or parrot came and was kept, how many of its papers were read after, and how long the first was in coming.
module.exports = function(ctx, runs){
  let cur = {}; const out = {ape:[], parrot:[]};
  return {
    // BEASTS=house keeps every ape in the house and never parts with him, which is the life to be measured
    pick(e, cs){ if (process.env.BEASTS !== 'house') return -1; if (e.id === 'apeComes') return 0; if (e.id === 'apeWinter') return cs.findIndex(c => !/Exeter|Edmund, and the sea/.test(typeof c.t === 'function' ? c.t() : c.t)); return -1; },
    life(){ cur = {ape:[], parrot:[]}; },
    see(e, S){ for (const w of ['ape', 'parrot']) if (e.id.startsWith(w)) cur[w].push([e.id, S.t]); },
    end(S){ for (const w of ['ape', 'parrot']) { const a = cur[w]; if (!a.length || a[0][0] !== w + 'Comes') continue;
      const kept = ['house', 'stable', 'kitchen', 'dead', 'sea', 'sold', 'castle'].includes(S.flags[w]) && S.flags[w + 'T'] !== undefined; if (!kept) continue;
      out[w].push({how:S.flags[w], came:a[0][1], n:a.length - 1, first:a[1] ? a[1][1] - a[0][1] : null, ids:a.slice(1).map(x => x[0] + '@' + (x[1] - a[0][1]))}); } },
    report(){ for (const w of ['ape', 'parrot']) { const o = out[w], none = o.filter(x => !x.n), still = o.filter(x => ['house', 'stable', 'kitchen'].includes(x.how));
      const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : '-'; };
      console.log(w + ': kept in ' + o.length + ' of ' + runs + ' lives | no paper after ' + none.length + ' | papers after, median ' + med(o.map(x => x.n)) + ' | seasons to the first, median ' + med(o.filter(x => x.first !== null).map(x => x.first)) + ', worst ' + Math.max(0, ...o.filter(x => x.first !== null).map(x => x.first))
        + ' | still kept at the end ' + still.length + ', papers median ' + med(still.map(x => x.n)) + ', least ' + Math.min(99, ...still.map(x => x.n)));
      if (process.env.BEASTS !== '1') for (const x of none.concat(still.filter(x => x.n < 3)).slice(0, 12)) console.log('  ', x.how, 'came t' + x.came, x.ids.join(' ')); } } }; };
