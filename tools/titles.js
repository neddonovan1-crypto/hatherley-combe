// Plays lives in which the squire is a knight, a baronet, or both from the first day, and prints every sentence that still styles him as a plain gentleman,
// or that speaks of an honour. Read the list through: node tools/titles.js [lives] [knight|baronet|both]
const fs = require('fs'), vm = require('vm'), path = require('path');
const list = /const src = \[([^\]]+)\]/.exec(fs.readFileSync(path.join(__dirname, '../test/sim.js'), 'utf8'))[1].replace(/'/g, '').split(',');
const src = list.map(f => fs.readFileSync(path.join(__dirname, '../src', f + '.js'), 'utf8')).join('\n');
const ctx = {console, Math, JSON, localStorage:{setItem(){}, getItem(){ return null; }, removeItem(){}}, window:{scrollTo(){}}};
ctx.render = () => {}; vm.createContext(ctx);
vm.runInContext(src + '\nindexEvents(); this.api={setS(x){S=x},pendingStands,societyList,beginSociety,venturesList,beginVenture,worksList,beginWork,worksInHand,worksDone,farmsList,householdList,castleList,TRAITS,TRAIT_GROUPS,pointsLeft,newGame,next,choose,undertake,undertakingOptions,byId,reckoning,bankSay,VENT_PAPERS,TOWN_PAPERS,SOCIETY,get S(){return S},EVENTS};', ctx);
const A = ctx.api, runs = +process.argv[2] || 60, modes = process.argv[3] ? [process.argv[3]] : ['knight', 'baronet', 'both'];
const WRONG = /Esquire|Esq\b|\bMrs? Merridew|\besquire|plain (country )?gentleman|\bsquire\b/, HON = /knight|baronet|\bBart\b|\bKnt\b|honours?\b|\btitle\b|\bSir Thomas|Lady Merridew|\bribbon|\bpeer/i;
const wrong = new Map(), hon = new Map();
function read(where, s){ if (typeof s !== 'string') s = JSON.stringify(s) || ''; for (const p of s.split(/\n+|\\n+/)) for (const x of p.split(/(?<=[.!?]”?)\s+/)) {
  if (WRONG.test(x)) wrong.set(where + ' | ' + x.trim(), 1); else if (HON.test(x)) hon.set(where + ' | ' + x.trim(), 1); } }
const safe = f => { try { return f(); } catch (e) { return ''; } };
for (const mode of modes) for (let i = 0; i < runs; i++) {
  let tr = []; for (let k = 0; k < 30; k++) { tr = []; for (const [g] of A.TRAIT_GROUPS) { const o = A.TRAITS.filter(t => t.group === g); if (Math.random() < .6) tr.push(o[Math.floor(Math.random() * o.length)].id); } if (A.pointsLeft(tr) >= 0) break; tr = []; }
  A.newGame('Thomas', 'Merridew', tr); const S0 = A.S; S0.soc = S0.soc || {};
  if (mode !== 'baronet') S0.soc.knight = {t:0}; if (mode !== 'knight') { S0.soc.baronet = {t:0}; S0.flags.baronet = true; }
  let guard = 0;
  while (A.S.phase !== 'end' && guard++ < 2000) { const S = A.S;
    if (S.phase === 'event') { const e = A.byId(S.pending); if (!A.pendingStands()) { S.pending = null; S.phase = 'undertake'; continue; }
      const w = mode + ' ' + e.id; read(w, typeof e.title === 'function' ? safe(() => e.title()) : e.title); read(w, e.text());
      const cs = e.choices.filter(c => !c.if || c.if()), base = JSON.stringify(S);
      cs.forEach((c, n) => { read(w, typeof c.t === 'function' ? safe(() => c.t()) : c.t); read(w, typeof c.note === 'function' ? safe(() => c.note()) : c.note);
        A.setS(JSON.parse(base)); safe(() => { A.choose(n); read(w + ' #' + n, A.S.outcome.text); read(w + ' #' + n + ' notes', A.S.notes); }); });
      A.setS(JSON.parse(base)); A.choose(Math.floor(Math.random() * cs.length)); }
    else if (S.phase === 'undertake') { const o = A.undertakingOptions(); read(mode + ' undertakings', o.map(x => x.t + ' ' + (x.note || '')));
      if (Math.random() < .3) for (const k of ['venturesList', 'societyList', 'worksList', 'householdList', 'castleList']) read(mode + ' ' + k, safe(() => A[k]()));
      if (Math.random() < .2) { const v = safe(() => A.venturesList().filter(x => x.can)); if (v && v.length) { const id = v[Math.floor(Math.random() * v.length)].id; if (A.VENT_PAPERS[id]) read(mode + ' venture ' + id, safe(() => A.bankSay(A.VENT_PAPERS[id].text()))); A.beginVenture(id); } }
      if (Math.random() < .2) { const v = safe(() => A.societyList().filter(x => x.can)); if (v && v.length) { const id = v[Math.floor(Math.random() * v.length)].id; if (A.TOWN_PAPERS[id]) read(mode + ' town ' + id, safe(() => A.bankSay(A.TOWN_PAPERS[id].text()))); A.beginSociety(id); } }
      if (Math.random() < .15) { const v = A.worksList().filter(x => x.can); if (v.length) A.beginWork(v[Math.floor(Math.random() * v.length)].id); }
      if ((S.rides || 0) > 0 || Math.random() < .7) { A.undertake(Math.floor(Math.random() * o.length)); if (A.S.outcome) read(mode + ' undertaking', A.S.outcome.text); } else A.next(); }
    else { read(mode + ' notes', S.notes); read(mode + ' vignette', S.vignette); read(mode + ' journal', (S.journal || []).slice(0, 3)); A.next(); } }
  const r = A.reckoning(); read(mode + ' end ' + r.end.id, r.end.text + '\n' + r.end.news); read(mode + ' end', JSON.stringify(r).slice(0, 20000)); }
const show = (name, m) => { console.log('\n== ' + name + ': ' + m.size); for (const k of [...m.keys()].sort()) console.log(k); };
show('STILL A PLAIN GENTLEMAN', wrong); if (process.env.ALL) show('SPEAKS OF AN HONOUR', hon);
