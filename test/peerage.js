// The peerage, played. Each life is a random one until the room of 1806, 1810 or 1812 opens; the squire is then given every requisite, and the book is played on.
// Checks: the paper comes to the Hall while there is room; taking it makes him a peer; the two papers that follow are read; nothing written afterwards calls him
// Sir Thomas, Mr Merridew or Esquire, nor her Lady Merridew; the Mercury and the last plate name the peerage.   node test/peerage.js [lives]
const fs = require('fs'), vm = require('vm'), path = require('path');
const files = fs.readFileSync(path.join(__dirname, 'sim.js'), 'utf8').match(/const src = (\[[^\]]+\])/)[1];
const src = eval(files).map(f => fs.readFileSync(path.join(__dirname, '../src', f + '.js'), 'utf8')).join('\n');
const ctx = {console, Math, JSON, localStorage:{setItem(){}, getItem(){ return null; }, removeItem(){}}, window:{scrollTo(){}}}; ctx.render = () => {}; vm.createContext(ctx);
vm.runInContext(src + '\nindexEvents(); this.api={newGame,next,choose,undertake,undertakingOptions,byId,reckoning,pendingStands,societyList,peerNow,peerRoom,peerT,PEER,TRAITS,TRAIT_GROUPS,pointsLeft,farm:id=>farm(id),get S(){return S}};', ctx);
const A = ctx.api, runs = +process.argv[2] || 60, seen = {}, stale = {}, sirs = {}, lords = {}; let bad = 0, peers = 0, offered = 0, short = 0, ends = {};
const fail = m => { bad++; if (bad < 30) console.log('FAIL ' + m); };
const OLD = /Sir Thomas|(?<!old |late |young )Mr Merridew|Mrs Merridew|Lady Merridew|Merridew, (Esq|Bart|Knt)/;
function give(S, room){ S.soc = S.soc || {}; S.soc.baronet = S.soc.baronet && !S.soc.baronet.ended ? S.soc.baronet : {year:room.y - 4, t:A.peerT(room) - 16}; S.soc.baronet.t = Math.min(S.soc.baronet.t === undefined ? 0 : S.soc.baronet.t, A.peerT(room) - 12); S.flags.baronet = true;
  S.newLots = S.newLots || {}; if (S.newLots.viscount === undefined) S.newLots.viscount = S.t;
  S.flags.mp = true; S.parl = Object.assign(S.parl || {seat:'great', borough:'none', at:{}}, {votes:'min', minSince:A.peerT(room) - 13}); if (S.parl.seat === 'pair') S.parl.seat = 'great';
  S.standing = Math.max(S.standing, 82); S.chars.cullerne.r = Math.max(S.chars.cullerne.r, 2); S.chars.cullerne.met = true; S.flags.prHost = true; S.mortgage = 0; S.money = Math.max(S.money, A.PEER.cost + 500);
  for (const f of S.farms) f.rent = Math.max(f.rent, Math.ceil(3300 / S.farms.length)); if (!S.farms.length) S.peerList = A.peerT(room); }
for (let i = 0; i < runs; i++) {
  let tr = []; for (let k = 0; k < 30; k++) { tr = []; for (const [g] of A.TRAIT_GROUPS) { const o = A.TRAITS.filter(t => t.group === g); if (Math.random() < .6) tr.push(o[Math.floor(Math.random() * o.length)].id); } if (A.pointsLeft(tr) >= 0) break; tr = []; }
  A.newGame('Thomas', 'Merridew', tr); const want = A.PEER.rooms[i % 3]; let guard = 0, got = false, was = false, after = {}, lackLog = '';
  while (A.S.phase !== 'end' && guard++ < 3000) { const S = A.S, room = A.peerRoom();
    if (room === want && !A.peerNow() && !S.dead) give(S, room); if (room === want && !A.peerNow()) { const r = A.societyList().find(r => r.id === 'viscount'); lackLog = r ? r.why + ' q' + JSON.stringify(S.queue) + S.phase : 'not listed'; }
    if (S.phase === 'event') { const e = A.byId(S.pending); if (!A.pendingStands()) { S.pending = null; S.phase = 'undertake'; continue; }
      const t = e.text(), cs = e.choices.filter(c => !c.if || c.if()); if (/undefined|NaN|\[object/.test(t)) fail('bad text ' + e.id);
      if (e.id === 'honOfferViscount') { got = true; if (!cs.length || !/agreeable/.test(typeof cs[0].t === 'function' ? cs[0].t() : cs[0].t)) fail('the offer cannot be taken: ' + JSON.stringify(A.societyList().find(r => r.id === 'viscount').why)); }
      if (/^hon(PeerVote|HarvestMen)$/.test(e.id)) after[e.id] = 1;
      const pick = e.id === 'honOfferViscount' ? 0 : Math.floor(Math.random() * cs.length), lord = A.peerNow();
      const labels = cs.map(c => (typeof c.t === 'function' ? c.t() : c.t) + ' ' + (typeof c.note === 'function' ? c.note() : c.note || '')).join(' | ');
      A.choose(pick); const out = (A.S.outcome && A.S.outcome.text) || ''; if (/undefined|NaN|\[object/.test(out)) fail('bad outcome ' + e.id);
      if (lord && !/^hon/.test(e.id)) { seen[e.id] = 1; for (const x of [t, labels, out]) { const m = x.match(OLD); if (m) stale[e.id + ': ' + (x.match(new RegExp('[^.\\n]*' + m[0] + '[^.\\n]*')) || [m[0]])[0].trim().slice(0, 160)] = 1; if (/[,;] sir[,.;!?”]|“Sir,/.test(x)) sirs[e.id] = 1; for (const q of x.match(/[^\n]*[Mm]y lord[^\n]*/g) || []) lords[e.id + ': ' + q.slice(Math.max(0, q.search(/[Mm]y lord/) - 110), q.search(/[Mm]y lord/) + 30)] = 1; } } }
    else if (S.phase === 'undertake') { const o = A.undertakingOptions(); A.undertake(Math.floor(Math.random() * o.length)); }
    else { if (A.peerNow() && !was) { was = true; peers++; } A.next(); if (A.peerNow() && OLD.test(JSON.stringify(A.S.notes))) stale['note: ' + JSON.stringify(A.S.notes).match(new RegExp('[^."]*(' + OLD.source + ')[^."]*'))[0].slice(0, 160)] = 1; } }
  if (A.S.phase !== 'end') { fail('a life that never ended'); continue; }
  if (A.S.dead && !was) continue;
  const died = A.S.dead || A.S.year < want.y || (A.S.year === want.y && !was && !got);
  if (got) offered++; if (!got && !died && /rent roll/.test(lackLog)) { short++; continue; } if (!got && !died) fail('no paper came in the room of ' + want.y + ' (life ' + i + ', ended ' + A.S.year + ') ' + lackLog);
  if (was) { const r = A.reckoning(), all = r.P.join(' ') + ' ' + r.end.text; ends[r.end.id] = (ends[r.end.id] || 0) + 1;
    if (!A.S.dead) { if (!/Viscount in the peerage of Ireland/.test(all)) fail('the Mercury is silent'); if (OLD.test(all)) stale['Mercury: ' + all.match(new RegExp('[^.]*(' + OLD.source + ')[^.]*'))[0].trim().slice(0, 160)] = 1;
      for (const id of ['honPeerVote', 'honHarvestMen']) if (!after[id]) fail(id + ' never read (peer from the room of ' + want.y + ')'); } }
}
console.log('lives ' + runs + ' | the paper came in ' + offered + ' | peers ' + peers + ' | lives set aside, the farms being void or sold ' + short + ' | last plates ' + JSON.stringify(ends));
console.log('papers read by a peer: ' + Object.keys(seen).length + ' | with a plain "sir" still in them: ' + Object.keys(sirs).length);
if (process.env.SIRS) console.log(Object.keys(sirs).join(', '));
if (process.env.LORDS) for (const k of Object.keys(lords)) console.log('  ' + k);
const st = Object.keys(stale); if (st.length) { bad += st.length; console.log('the old style, after the peerage:'); for (const x of st.slice(0, 40)) console.log('  ' + x); }
console.log(bad ? bad + ' failed' : 'peerage: all well'); process.exit(bad ? 1 : 0);
