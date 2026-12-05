// A choice that costs five hundred pounds or less is open to a squire in debt; a dearer one is open only with money, or as a mortgage twin. M.A. follows the name.
const fs = require('fs'), vm = require('vm'), path = require('path');
const names = fs.readFileSync(path.join(__dirname, 'sim.js'), 'utf8').split('\n')[2].match(/\[(.*?)\]\.map/)[1].split(',').map(s => s.trim().replace(/'/g, ''));
const src = names.map(f => fs.readFileSync(path.join(__dirname, '../src', f + '.js'), 'utf8')).join('\n');
const ctx = {console, Math, JSON, localStorage:{setItem(){}, getItem(){return null}, removeItem(){}}, window:{scrollTo(){}}}; ctx.render = () => {}; vm.createContext(ctx);
vm.runInContext(src + '\nindexEvents(); this.api={newGame, byId, get S(){return S}, set S(x){S=x}, lettered, degrees, cartoucheHTML: typeof cartoucheHTML === "function" ? cartoucheHTML : null, mortCap, purse};', ctx);
const A = ctx.api; let bad = 0; const eq = (what, got, want) => { if (got !== want) { bad++; console.log('FAIL', what, 'got', got, 'want', want); } else console.log('ok  ', what); };
A.newGame('Thomas', 'Merridew', []); const S = A.S;
const open = (id, re) => A.byId(id).choices.filter(c => re.test(String(c.t))).map(c => !c.if || c.if());
for (const money of [-600, 20, 5000]) { S.money = money; S.mortgage = 0; S.year = 1805; S.flags = S.flags || {};
  console.log('--- purse', money);
  eq('MA answer', open('tOxfordGrace', /take the degree/)[0], true);
  eq('proctors', open('tCaptainAccount', /Court of Admiralty/)[0], true);
  const bubble = open('bubbleTip', /Take (ten|thirty)/);
  eq('ten shares open', bubble[0], true);
  const thirty = A.byId('bubbleTip').choices.filter(c => /Take thirty/.test(String(c.t)));
  eq('thirty: purse answer only with the money', thirty[0].if(), money >= 1500);
  eq('thirty: a mortgage twin when short', thirty.length > 1 ? thirty[1].if() : null, money < 1500 ? true : false);
}
// the twin, taken
S.money = 100; S.mortgage = 0; const e = A.byId('bubbleTip'); S.bub = S.bub || {}; const tw = e.choices.find(c => /upon money found on the land/.test(String(c.t)));
try { const text = tw.go(); eq('twin took the mortgage', S.mortgage >= 1400, true); eq('money not below nothing by more than a hair', S.money > -1, true); eq('says what it costs yearly', /a year/.test(text), true); } catch (err) { bad++; console.log('FAIL twin go', err.message); }
// M.A.
S.flags.squireMA = true; S.flags.frs = false; const l1 = A.lettered(); eq('M.A. after an esquire', /, M\.A\.$/.test(l1) || /Esquire, M\.A\.$/.test(l1), true);
S.flags.frs = true; eq('M.A. before F.R.S.', /M\.A\. F\.R\.S\.$/.test(A.lettered()), true);
console.log(bad ? bad + ' failed' : 'all well'); process.exit(bad ? 1 : 0);
