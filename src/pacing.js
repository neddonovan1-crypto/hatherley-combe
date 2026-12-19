/* Which paper comes up, and when (README, "Pacing").

   There are more papers than quarters. Every paper therefore has a RANK, which says how hard it presses for the quarter's place,
   and a THEME, which says what business of the season may bring it up instead:

     turn     a dated paper (fixed:). It keeps its day, and nothing else is read that quarter.
     quest    the squire's own story: his past, the honours, the King and the Prince, the Castle, ruin and the sale.
     family   Henrietta, Edmund, Kitty, their suitors, the heir, the dogs and the beasts.
     colour   the county at large: the poacher, the smugglers, the neighbours.

   Nothing here is a list of papers. The rank is read from the paper's own words (three namings of the family make it a family paper)
   and from the opening of its id (RANK); the theme from the meter its answers move most (THEME for the pools, which keep their words elsewhere).
   A new paper may say either outright: rank:'family', theme:'goodwill'. theme:'none' keeps it out of the season's business.
   A paper may also belong to one piece of business and to nothing else: by:'sessions' (pryor.js). It is never drawn loose, and the sitting brings it for certain.
   A paper that puts Edmund in peril, or has him taken, is a hazard (read from its words, or hazard:true). It is never sent for and never carried:
   it has a small chance each quarter (PACE.peril), which is the dial for how often he comes to grief.

   A quarter then goes:
     1. The paper of the day: dated; else a quest or family paper whose years are running out (pressing); else what a chain has queued
        (the highest rank first, the longest waiting among equals); else drawn loose, where quest and family weigh heavier than colour.
     2. Unless the day was a turning point, a second and lesser paper may follow the first: something still queued, or a colour paper.
     3. In the season's business, an undertaking may carry a paper of its own theme, named under it. Taking the undertaking brings the paper.
        One such in a quarter, and never above PACE.cap papers in all.
     4. The last two years are nearly all dated, and a chain that ends there has nowhere to be read. So in the last PACE.dusk quarters a queued paper
        follows a dated one at once, and one never read goes before a letting or an arrear; in the last PACE.last a third paper may be read, if it is queued.
        STUCK=1 node test/sim.js 1000 counts what was still lying unread when the book shut (tools/stuck.js).

   What is kept: S.pace (this quarter's count) and S.biz (the papers the business carries). A save without them picks both up at the next quarter day. */
const PACE = { on:true,
  loose:0.9,       // a loose paper is drawn in a quarter that has nothing dated or queued
  second:0.1,      // a colour paper follows the first, when nothing queued is waiting
  owed:0.85,       // a queued paper follows the first
  carry:0.6,       // an undertaking carries a paper, when there is one of its theme
  cap:2,           // papers in one quarter, at the most, the business's among them
  peril:0.04,      // a paper that puts Edmund in danger is read, in a quarter that has one to read
  room:0.6,        // the share of quarters to come that a pressing paper may count upon, the rest being dated
  weigh:{ quest:4, family:4, colour:1 },
  wait:2,          // quarters a queued paper may lie before it goes ahead of a pressing one, or follows a dated one
  dusk:8,          // the last quarters of the book, which are nearly all dated: what is queued follows a dated paper without waiting, and a paper never yet read goes before one that has been
  last:4,          // the very last quarters, in which a queued paper is certain to follow, and one more may be read than the cap allows
  closing:[8, 4, 2] };   // the weight of an unread paper in the last quarter of its years, the last year, the last two

const RANK = {
  quest:/^(t[A-Z]|captain|coker|royal|pr[A-Z]|king|hon[A-Z]|castle|courtBaron|newmarket|hammer|lastWrit|cannotPay|georgeMeeting|tenantGone|leaseFalls|farmOffered|bubble|bank|taxCaught|vent[A-Z]|land[A-Z]|silver[A-Z]|hoax|parish$|cold$|crabbe|rajah|ranee|mirza|agha)/,
  family:/^(henrietta$|kitty$|hen[A-Z]|kitty[A-Z]|edm|gayStreet|bath$|dog|ape|parrot|tippoo|suit|lyde|heir|vane|pinch|oakes|dubreuil|elope|duel|nav[A-Z]|arm[A-Z]|ch[A-Z])/,
  colour:/^(member|county|clergy|war)$/ };
const THEME = {
  standing:/^(county|clergy|war|cold)$/, goodwill:/^parish$/, household:/^(henrietta|kitty|gayStreet|bath)$/, london:/^member$/ };
/* The business that brings each theme. Dining and the bench both go by standing, and are dealt different papers. */
const BRINGS = { ride:'goodwill', dine:'standing', sessions:'standing', home:'household', town:'london' };
const RANK_ORDER = { turn:4, quest:3, family:2, colour:1 };

/* Read once, before the papers are wrapped for the banker's name, while a paper's functions are still its own words. */
function paceRead(e){ if (e.paced) return; e.paced = true;
  const d = Object.getOwnPropertyDescriptor(e, 'text'), s = String((d && d.value) || '') + e.choices.map(c => String(c.go)).join(''), n = r => (s.match(r) || []).length;
  if (e.hazard === undefined) e.hazard = /\b(peril|taken|edmundDies)\(/.test(s);
  if (!e.rank) e.rank = e.fixed ? 'turn' : RANK.colour.test(e.id) ? 'colour' : RANK.family.test(e.id) ? 'family' : RANK.quest.test(e.id) ? 'quest' : n(/Henrietta|Edmund|Kitty/g) >= 3 ? 'family' : 'colour';
  if (!e.theme) { const by = Object.keys(THEME).find(k => THEME[k].test(e.id)), g = n(/goodwill:/g), st = n(/standing:/g), f = n(/family:/g);
    const at = Object.getOwnPropertyDescriptor(e, 'at');
    e.theme = by || (at && at.value === 'london' ? 'london' : !(g + st + f) ? 'none' : f >= g && f >= st ? 'household' : g >= st ? 'goodwill' : 'standing'); } }
{ const index = indexEvents; indexEvents = function(){ for (const e of EVENTS) paceRead(e); index(); }; }
const rankOf = e => e.rank || (e.fixed ? 'turn' : 'colour');

const paceNow = () => S.pace && S.pace.t === S.t ? S.pace : (S.pace = {t:S.t, n:0});
const datedNow = () => (FIXED[S.year + '-' + S.season] || []).find(e => !e.cond || e.cond());
/* A loose paper that may be read this quarter. */
const looseNow = e => !e.fixed && !e.follow && (!e.by || (!!e.free && e.free())) && !(F('henriettaAway') && atHall(e)) && S.year >= (e.from || 0) && S.year <= (e.to || 9999)
  && (S.seen[e.id] === undefined || (e.repeatGap && S.t - S.seen[e.id] >= e.repeatGap)) && (!e.cond || e.cond());
function looseWeight(e){ if (e.hazard) return e.weight || 1; let w = (e.weight || 1) * (PACE.weigh[rankOf(e)] || 1);
  if (e.to && S.seen[e.id] === undefined) { const left = (e.to - S.year) * 4 + 4 - S.season; w *= left <= 1 ? PACE.closing[0] : left <= 4 ? PACE.closing[1] : left <= 8 ? PACE.closing[2] : 1; }
  return w; }
function drawLoose(pool){ if (!pool.length) return null;
  let r = Math.random() * pool.reduce((a, e) => a + looseWeight(e), 0);
  for (const e of pool){ r -= looseWeight(e); if (r <= 0) return e; }
  return pool[0]; }
/* A quest or family paper that has its years, and has not been read in them, is sent for before they run out: the nearest to its end first,
   likelier each quarter, and certain when there are no more quarters to spare than papers waiting. What was queued is read after it. Edmund's service has its own rail (career.js). */
const quartersLeft = e => (e.to - S.year) * 4 + 4 - S.season;
function pressing(){
  const all = EVENTS.filter(e => e.to && e.to < 9999 && S.seen[e.id] === undefined && rankOf(e) !== 'colour' && !e.hazard && !(typeof RAIL === 'object' && RAIL.includes(e.id)) && looseNow(e)).sort((a, b) => quartersLeft(a) - quartersLeft(b));
  if (!all.length) return null;
  let p = 0; all.forEach((e, i) => { p = Math.max(p, 1 / Math.max(1, quartersLeft(e) * PACE.room - i - 1)); });
  return chance(p) ? all[0] : null; }
/* The queued paper that presses hardest: by rank, then by how long it has waited. One that has lost its occasion is struck out, as before. */
function drawQueued(){
  for (;;) { const due = S.queue.filter(x => x.at <= S.t); if (!due.length) return null;
    // A paper gains a rank for every two quarters it has waited, so that a family paper is not kept for ever behind the squire's own.
    // Towards the end of the book a paper that has never been read goes before one that has (a letting, an arrear), which loses nothing by lying over.
    const press = x => { const e = byId(x.id); return (e ? RANK_ORDER[rankOf(e)] : 0) + Math.floor((S.t - x.at) / 2) + (e && toEnd() <= PACE.dusk && S.seen[x.id] === undefined ? 1 : 0); };
    due.sort((a, b) => press(b) - press(a) || a.at - b.at);
    const d = due[0], e = byId(d.id); S.queue.splice(S.queue.indexOf(d), 1);
    // A copy of a paper that has been read since it was sent for (drawn loose, or as pressing) is struck out, and not read twice.
    if (e && !e.repeatGap && S.seen[d.id] !== undefined && S.seen[d.id] >= d.at) continue;
    if (e && (!e.cond || e.cond())) return e; } }
/* A queued paper that has waited this long goes before a pressing one, and may follow a dated paper as the quarter's second. */
const toEnd = () => (LAST_YEAR - FIRST_YEAR + 1) * 4 - S.t;   // quarters left to the book, this one among them
/* Towards the end (PACE.dusk) the dated papers come nearly every quarter, and what is queued follows one without waiting; in a quarter that has none, a pressing paper keeps its place as before. */
const overdue = soon => S.queue.some(x => x.at <= S.t && (S.t - x.at >= PACE.wait || (soon && toEnd() <= PACE.dusk)) && byId(x.id));

/* 1. The paper of the day. Called from pickEvent, beneath whatever else has been laid over it (the Gazette of Waterloo, Edmund's rail). */
function paced(){ const P = S.pace = {t:S.t, n:0}, dated = datedNow();
  // The sale by order waits for nothing but a windfall: a dated paper that falls in the same quarter is read the quarter after.
  { const stands = x => { const e = byId(x.id); return x.at <= S.t && !!e && (!e.cond || e.cond()); }, ham = S.queue.find(x => x.id === 'hammer' && stands(x));
    if (ham) { const take = S.queue.find(x => WINDFALLS.includes(x.id) && stands(x) && (x.id !== 'bubbleEnd' || S.bub.fate === 'made')) || ham;
      S.queue.splice(S.queue.indexOf(take), 1); if (dated) S.queue.push({id:dated.id, at:S.t + 1}); P.why = 'turn'; return take.id; } }
  if (dated) { P.why = 'turn'; return dated.id; }
  if (chance(PACE.peril)) { const h = drawLoose(EVENTS.filter(e => e.hazard && looseNow(e))); if (h) { P.why = 'peril'; return h.id; } }
  if (overdue()) { const q = drawQueued(); if (q) { P.why = 'queued'; return q.id; } }
  const p = pressing(); if (p) { P.why = 'pressing'; return p.id; }
  const q = drawQueued(); if (q) { P.why = 'queued'; return q.id; }
  if (!chance(PACE.loose)) return null;
  const biz = S.biz && S.biz.t === S.t ? Object.values(S.biz.of) : [], e = drawLoose(EVENTS.filter(e => !e.hazard && looseNow(e) && !biz.includes(e.id)));
  if (e) P.why = 'loose';
  return e ? e.id : null; }

/* 3. What the season's business carries. Dealt at quarter day, after the paper of the day is known. */
function titleOf(e){ const did = Object.assign({}, S.did), had = S.did !== undefined, t = e.title;   // a pool draws its piece to tell its title: the piece is kept for the quarter, but is not yet counted as read
  const piece = Object.keys(S.did || {}).find(k => did[k] === undefined || did[k] !== S.did[k]);
  if (had) S.did = did; else delete S.did;
  return {title:t, piece}; }
/* A paper with by: is never drawn loose. The undertaking it names brings it, once, when its years and its occasion allow; free() may turn it loose at last, if the business never did. */
const ownNow = (e, uid) => [].concat(e.by).includes(uid) && S.seen[e.id] === undefined && S.year >= (e.from || 0) && S.year <= (e.to || 9999) && !(F('henriettaAway') && atHall(e)) && (!e.cond || e.cond());
function deal(first){ S.biz = {t:S.t, of:{}, title:{}, piece:{}};
  if (!PACE.on || paceNow().why === 'turn') return;
  const took = [first];
  for (const u of UNDERTAKINGS){ const theme = BRINGS[u.id]; if (u.if && !u.if()) continue;
    // A paper that belongs to one piece of business (by:) is brought by it for certain, and goes before a paper of the theme.
    let e = EVENTS.find(x => x.by && !took.includes(x.id) && ownNow(x, u.id));
    if (!e) { if (!theme || !chance(PACE.carry)) continue;
      const all = EVENTS.filter(e => e.theme === theme && rankOf(e) !== 'quest' && !e.hazard && !(typeof RAIL === 'object' && RAIL.includes(e.id)) && !took.includes(e.id) && looseNow(e));
      const fresh = all.filter(e => S.seen[e.id] === undefined); e = drawLoose(fresh.length ? fresh : all); }
    if (!e) continue;
    let t; try { t = titleOf(e); } catch (err) { continue; }
    took.push(e.id); S.biz.of[u.id] = e.id; S.biz.title[u.id] = t.title; if (t.piece) S.biz.piece[u.id] = t.piece; } }
/* The paper an undertaking would bring now, if any. */
function carried(uid){ const b = S.biz, P = S.pace;
  if (!PACE.on || !b || b.t !== S.t || !b.of[uid] || b.done || !P || P.t !== S.t || P.n >= PACE.cap) return null;
  const e = byId(b.of[uid]); return e && S.seen[e.id] !== S.t && (!e.cond || e.cond()) ? e : null; }

let HUSH = false, SNAP = null;
{ const pick = pickEvent; pickEvent = function(){ const id = pick(), P = paceNow(); if (!P.why && id) P.why = 'rail'; P.n = id ? 1 : 0; P.first = id; deal(id); return id; };
  const draw = outcome; outcome = function(kind){ return HUSH ? '' : draw(kind); };
  const snap = snapshot; snapshot = function(){ if (SNAP) { const b = SNAP; SNAP = null; return b; } return snap(); };
  const options = undertakingOptions; undertakingOptions = function(){ const o = options(); for (const c of o) { const e = carried(c.id); if (e) c.paper = S.biz.title[c.id]; } return o; };

  const take = undertake; undertake = function(i){ const u = undertakingOptions()[i], e = u && carried(u.id); if (!e) return take(i);
    { const was = S.pending; S.pending = e.id; const ok = pendingStands(); S.pending = was; if (!ok) { delete S.biz.of[u.id]; return take(i); } }
    // The undertaking is done and paid for as ever. Its paper is read in place of the piece it would have returned.
    const whole = JSON.stringify(S), b = snapshot(); let said = ''; HUSH = true; try { said = bankSay(u.run()) || ''; } finally { HUSH = false; }
    // The undertaking may itself take away the paper's occasion (an evening at home mends the quarrel the paper was about). Then it is done again plainly, with its own piece.
    { const was = S.pending; S.pending = e.id; const ok = pendingStands(); S.pending = was; if (!ok) { S = JSON.parse(whole); delete S.biz.of[u.id]; return take(i); } }
    S.rides = (S.rides || 0) + 1; S.rode = (S.rode || []).concat(u.id);
    S.journal.unshift({when:stamp(), title:'The season’s undertaking', did:u.t});
    S.biz.done = true; if (S.biz.piece[u.id]) { S.did = S.did || {}; S.did[S.biz.piece[u.id]] = S.t; }
    const P = paceNow(); P.n++; P.from = 'biz'; P.snap = b;
    if (said) { P.bring = e.id; S.outcome = {title:u.t, text:said, d:deltas(b), cut:null}; S.phase = 'undone'; save(); render(); return; }   // something was laid over the undertaking and had its say: that is read first
    S.pending = e.id; S.phase = 'event'; save(); render(); if (typeof callOn === 'function' && S.phase === 'event') callOn(); };

  // What the undertaking did is shown with what the answer did.
  /* What the undertaking did and what the answer did are set down apart, each under its own name; they were once shown as one sum, so that a rude answer given at a dinner read as "Standing rises". */
  const answer = choose; choose = function(i){ const P = S && S.pace; let was = null, mid = null;
    if (S && S.phase === 'event' && P && P.t === S.t && P.from === 'biz' && P.snap && !P.bring) { was = P.snap; delete P.snap; mid = snap(); }
    const r = answer(i);
    if (was && S && S.outcome && Array.isArray(S.outcome.d)) { const first = deltas(was, mid), j = S.journal.find(x => x.title === 'The season’s undertaking');
      if (first.length) { S.outcome.d = [[j ? j.did : 'The season’s business', null]].concat(first, S.outcome.d.length ? [[S.outcome.title, null]] : [], S.outcome.d); save(); render(); } }
    return r; };

  const go = next; next = function(){ const P = S && S.pace && S.pace.t === S.t ? S.pace : null;
    if (PACE.on && P && !S.dead) {
      // Leases that are out together are settled at one sitting: the next tenant comes in as the last goes out, and the cap does not count them. Ned, 29 Nov 2026.
      if (S.phase === 'outcome' && S.outcome && /^The Letting of /.test(S.outcome.title) && typeof letting === 'function' && letting()) {
        S.sitting = {t:S.t, n:(S.sitting && S.sitting.t === S.t ? S.sitting.n : 0) + 1}; S.pending = 'leaseFalls'; S.phase = 'event'; save(); render(); window.scrollTo({top:0, behavior:'smooth'}); return; }
      // An undertaking that had its own say first: now its paper.
      else if (S.phase === 'undone' && P.bring) { const id = P.bring; delete P.bring; delete P.snap; S.pending = id; if (pendingStands()) { S.phase = 'event'; save(); render(); if (typeof callOn === 'function') callOn(); return; } S.pending = null; }
      // A paper brought by the season's business is answered: back to the season.
      else if (S.phase === 'outcome' && P.from === 'biz') { delete P.from; S.phase = 'undone'; return go(); }
      // 2. The second paper of the quarter.
      else if (S.phase === 'outcome' && (P.why !== 'turn' || (overdue(true) && !WINDFALLS.includes(P.first) && P.first !== 'hammer' && P.first !== 'lastWrit')) && (!P.second || oneMore(P)) && P.n < PACE.cap + (toEnd() <= PACE.last ? 1 : 0) && !(S.flags.gazetteAt === S.t)) { const id = second(); if (id) { P.second = id; P.n++; S.pending = id; if (pendingStands()) { S.phase = 'event'; save(); render(); window.scrollTo({top:0, behavior:'smooth'}); return; } S.pending = null; P.n--; } } }
    return go(); }; }
/* Something still queued, by rank; or a colour paper that the business is not already carrying. */
const oneMore = P => toEnd() <= PACE.last && !P.third && S.queue.some(x => x.at <= S.t);
function second(){ const P = S.pace, owed = toEnd() <= PACE.last ? 1 : PACE.owed; if (P.second) { P.third = true; const e = drawQueued(); return e ? e.id : null; }
  P.second = true;
  if (S.queue.some(x => x.at <= S.t)) { if (!chance(owed)) return null; const e = drawQueued(); return e ? e.id : null; }
  if (!chance(PACE.second)) return null;
  const biz = S.biz && S.biz.t === S.t ? Object.values(S.biz.of) : [], e = drawLoose(EVENTS.filter(e => rankOf(e) === 'colour' && e.id !== P.first && !biz.includes(e.id) && looseNow(e)));
  return e ? e.id : null; }
