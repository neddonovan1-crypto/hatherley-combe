// Asks whether the top answer to a paper is the safe one oftener than chance. Plays lives that differ only in which answer they take (first, last, or by lot), with the season's business by lot and nothing bought,
// and sets down what became of each. Usage: node tools/topanswer.js [lives]. The three rows should not stand far apart.
const fs = require('fs'), vm = require('vm'), path = require('path');
const list = /const src = \[([^\]]+)\]/.exec(fs.readFileSync(path.join(__dirname, '../test/sim.js'), 'utf8'))[1].replace(/'/g, '').split(',');
const src = list.map(f => fs.readFileSync(path.join(__dirname, '../src', f + '.js'), 'utf8')).join('\n');
const N = +process.argv[2] || 100, med = a => a.slice().sort((x, y) => x - y)[a.length >> 1], avg = a => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
for (const how of ['first', 'last', 'lot']) {
  const ctx = {console, Math, JSON, localStorage:{setItem(){}, getItem(){ return null; }, removeItem(){}}, window:{scrollTo(){}}}; ctx.render = () => {}; vm.createContext(ctx);
  vm.runInContext(src + '\nindexEvents(); this.api={newGame,next,choose,undertake,undertakingOptions,byId,pendingStands,get S(){return S}};', ctx);
  const A = ctx.api, cash = [], st = [], gw = [], fam = [], dead = [0];
  for (let r = 0; r < N; r++) { A.newGame('Thomas', 'Merridew', []);
    for (let i = 0; i < 4000 && A.S.phase !== 'end'; i++) { const S = A.S;
      if (S.phase === 'event') { if (!A.pendingStands()) { S.pending = null; S.phase = 'undertake'; continue; } const n = A.byId(S.pending).choices.filter(c => !c.if || c.if()).length; A.choose(how === 'first' ? 0 : how === 'last' ? n - 1 : Math.floor(Math.random() * n)); }
      else if (S.phase === 'undertake') { const o = A.undertakingOptions().filter(x => x.id !== 'rest'); A.undertake(Math.floor(Math.random() * Math.max(1, o.length))); }
      else A.next(); }
    const S = A.S; if (S.dead) dead[0]++; cash.push(S.money - S.mortgage); st.push(S.standing); gw.push(S.goodwill); fam.push(S.family); }
  console.log(`${how.padEnd(6)} cash less mortgage, median ${med(cash)} | standing ${avg(st)} goodwill ${avg(gw)} household ${avg(fam)} | died early ${dead[0]} of ${N}`); }
