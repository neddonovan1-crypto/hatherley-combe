/* The sounds of the house. Files are in sound/, their makers in SOUNDS.md.
   Loaded last: it wraps render, start, resume, choose, undertake, showTab and showWho, and alters nothing in them.
   The house is silent until Sound is turned on in the corner of the desk. The choice is remembered. */
const Sound = (() => {
  // Plain audio elements, one to a recording. Safari would not play the same files through the Web Audio API, and plays these.
  const DIR = 'sound/', VOL = .6, AIR = .45, KEY = 'hatherley-quiet';
  // The pen in three lengths: nib for a stroke, pen for a line, hand for a sentence.
  const PENS = {nib:4, pen:6, hand:3};
  // Every other cue that has several takes, and how many. Each is dealt like a pack so none comes twice running.
  const TAKES = {letter:3, study:3, bark:3, ape:3, parrot:3, hammer:2, strike:3, cricket:2, navy:2, race:2, alarm:2, market:2, peal:2, hunt:1, castle:2, wyvern:2, london:2, owl:2};
  // Music, short: what each tune is called, and the recordings it may be.
  const TUNES = {east:['sitar1', 'sitar2'], persian:['persian'], fiddle:['fiddle'], minuet:['minuet'], fife:['fife'], gallery:['gallery'], king:['king'], fanfare:['fanfare']};
  const LISTS = {};
  for (const k in PENS) LISTS[k] = Array.from({length:PENS[k]}, (x, i) => k + (i + 1));
  for (const k in TAKES) LISTS[k] = Array.from({length:TAKES[k]}, (x, i) => k + (i + 1));
  LISTS.strike.push('bell');
  // An iPhone ignores the volume of an element and plays everything at full. So there the airs are other, quieter
  // recordings with the fades made in them, and the birds play whole once and are left to rest.
  const fixed = (() => { try { const t = new Audio(); t.volume = .5; return t.volume !== .5; } catch (err) { return true; } })();
  const QUIET = {rooks:'rooksq', larks:'larksq', robin:'robinq', fire:'fireq', rain:'rainq'};
  // The first dozens of recordings are the ones the game has always had, each with an element of its own, woken at the first touch.
  // The newer cues and tunes are many: they are not woken or loaded until wanted, and are played through a few spare elements
  // that were woken with a silent sound and are lent a recording for as long as it plays.
  const LAZY = new Set([...Object.keys(TAKES).flatMap(k => LISTS[k]).filter(n => n !== 'bell'), ...Object.values(TUNES).flat()]);
  const NAMES = ['seal', 'page1', 'page2', 'page3', ...Object.keys(PENS).flatMap(k => LISTS[k]), 'coins', 'bell', 'toll', 'rook', 'carriage', 'crowd', 'mob', 'shot', 'knocker',
    ...(fixed ? Object.values(QUIET) : ['rooks', 'larks', 'robin', 'rain', 'fire'])];
  const SILENT = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YZABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA', POOLN = 6;
  const pool = []; let poolAt = 0;
  let muted = true; try { muted = localStorage.getItem(KEY) !== '0'; } catch (err) {}
  let blessed = false, airName = '', airWant = '', airEl = null;
  const els = {}, tally = {ok:0, bad:0, err:''};
  const el = name => els[name] || (els[name] = Object.assign(new Audio(DIR + name + '.mp3'), {preload:'auto'}));
  const fail = (name, err) => { tally.bad++; tally.err = name + ': ' + (err && err.message || err); };

  // A browser lets an element play unasked only after it has once been played inside a touch. So at the first touch
  // with sound on, every element is played muted for an instant and stopped. After that they answer to the game.
  function wake(){ if (muted) return; blessed = true;
    for (const n of NAMES) { const a = el(n); if (a.ok || a.asking || a.live || a.refused) continue; a.asking = true; a.muted = true;
      const done = () => { a.ok = true; a.asking = false; if (!a.live) { a.pause(); try { a.currentTime = 0; } catch (err) {} } a.muted = false; };
      const no = err => { a.asking = false; a.refused = true; a.muted = false; fail(n, err); };
      try { const p = a.play(); if (p && p.then) p.then(done, no); else done(); } catch (err) { no(err); } }
    if (!pool.length) for (let i = 0; i < POOLN; i++) { const a = new Audio(); pool.push(a); a.src = SILENT; a.muted = true;
      const done = () => { a.pause(); a.muted = false; a.ready = true; }, no = err => { a.muted = false; fail('spare', err); };
      try { const p = a.play(); if (p && p.then) p.then(done, no); else done(); } catch (err) { no(err); } }
    air(airWant); }

  // A spare element that is not in the middle of a recording, or none: a cue that finds none is let go.
  function borrow(){ for (let i = 0; i < pool.length; i++) { const a = pool[(poolAt + i) % pool.length]; if (a.ready && (a.paused || a.ended)) { poolAt = (poolAt + i + 1) % pool.length; return a; } } return null; }

  // A tab that has been shut away, or put to sleep by the browser, must not wake with everything it owed all at once. On leaving,
  // every cue is stopped and every cue still waiting on its delay is struck out; on coming back, the cues of the first moment
  // are let go (the air only fades in), and never more than a few are heard together.
  const waiting = new Set(); let calmTo = 0; const CROWD = 4;
  const crowded = () => { let n = 0; for (const k in els) { const a = els[k]; if (a !== airEl && !a.paused && !a.ended && ++n >= CROWD) return true; } for (const a of pool) if (!a.paused && !a.ended && ++n >= CROWD) return true; return false; };
  function settle(){ for (const t of waiting) clearTimeout(t); waiting.clear();
    for (const k in els) if (els[k] !== airEl) { try { els[k].pause(); } catch (err) {} } for (const a of pool) { try { a.pause(); } catch (err) {} } }
  const calm = (ms = 1500) => { calmTo = Date.now() + ms; };

  // A rate other than 1 plays the recording faster or slower, and higher or lower with it.
  function play(name, vol = 1, delay = 0, rate = 1){ if (muted || !blessed) return;
    const go = () => { if (muted || document.hidden || Date.now() < calmTo || crowded()) return; let a; if (LAZY.has(name)) { a = borrow(); if (!a) return; a.src = DIR + name + '.mp3'; } else a = el(name); a.live = true; a.muted = false; a.loop = false; a.volume = Math.min(1, VOL * vol); try { a.currentTime = 0; } catch (err) {}
      try { a.preservesPitch = a.webkitPreservesPitch = a.mozPreservesPitch = false; a.defaultPlaybackRate = a.playbackRate = rate; } catch (err) {}
      try { const p = a.play(); if (p && p.then) p.then(() => { tally.ok++; a.ok = true; }, err => fail(name, err)); } catch (err) { fail(name, err); } };
    if (delay) { const t = setTimeout(() => { waiting.delete(t); go(); }, delay * 1000); waiting.add(t); } else go(); }

  // Cards from a pack: each kind has its recordings shuffled and dealt, the pack made up again when it is out,
  // and the first of the new pack is never the last of the old.
  const packs = {}, lastOf = {};
  function deal(kind){ const list = LISTS[kind]; let pack = packs[kind];
    if (!pack || !pack.length) { pack = packs[kind] = list.slice().sort(() => Math.random() - .5); if (list.length > 1 && pack[pack.length - 1] === lastOf[kind]) pack.unshift(pack.pop()); }
    return lastOf[kind] = pack.pop(); }
  const span = (a, b) => a + Math.random() * (b - a);
  // A cue is a little quicker or slower, louder or softer, every time.
  const cue = (kind, vol = .7, delay = 0) => play(deal(kind), vol * span(.85, 1.15), delay, span(.95, 1.06));

  // The pen is never the same twice running. A second stroke asked for within a second of the last is left out.
  let penAt = 0;
  function pen(kind, vol = .7){ const now = Date.now(); if (now - penAt < 1000) return; penAt = now; play(deal(kind), vol * (.8 + Math.random() * .4), 0, .9 + Math.random() * .22); }
  // The church clock at the turn of a quarter: one of four strokes.
  const strike = (vol = .5, delay = 0) => play(deal('strike'), vol * span(.85, 1.1), delay, span(.97, 1.03));
  // A tune is not pitched up or down.
  const tune = (kind, vol = .5, delay = 0) => { const l = TUNES[kind]; play(l[Math.floor(Math.random() * l.length)], vol, delay); };

  // The air of the place: one long recording, lapped over itself, eased in and out.
  const ease = (a, to, secs, then) => { clearInterval(a.fade); const from = a.volume, t0 = Date.now();
    a.fade = setInterval(() => { const k = Math.min(1, (Date.now() - t0) / (secs * 1000)); a.volume = Math.max(0, Math.min(1, from + (to - from) * k)); if (k >= 1) { clearInterval(a.fade); if (then) then(); } }, 60); };
  // A fire burns and rain falls without a stop, but birds leave off. A bird air is sung in spells with a rest between,
  // seconds both: the first spell of a quarter comes at once, so that the season is heard to turn. Each spell is taken up
  // at another place in the recording, a shade quicker or slower and louder or softer than the last; and in about half
  // the rests of spring and autumn one rook calls from a distance. In winter an owl calls now and then over the fire.
  const BIRDS = {rooks:1, larks:0, robin:1}, SPELL = [16, 38], REST = [18, 55], LONE = .5, OWL = [35, 95];
  let airClock = 0, loneClock = 0, owlClock = 0;
  function sing(a, name, quick){ if (airEl !== a) return; const bird = name in BIRDS;
    if (fixed) { try { a.currentTime = 0; } catch (err) {} a.loop = !bird; }
    else if (bird) { try { a.preservesPitch = a.webkitPreservesPitch = a.mozPreservesPitch = false; a.defaultPlaybackRate = a.playbackRate = span(.95, 1.05); } catch (err) {}
      try { if (a.duration > 1) a.currentTime = Math.random() * a.duration; } catch (err) {} }
    a.volume = 0;
    try { const p = a.play(); if (p && p.then) p.then(() => { tally.ok++; }, err => fail(name, err)); } catch (err) { fail(name, err); }
    if (fixed) { a.volume = 1; if (bird) a.onended = () => rest(a, name); return; }
    ease(a, VOL * AIR * (bird ? span(.7, 1.05) : 1), quick ? 2 : span(2.5, 5));
    if (bird) airClock = setTimeout(() => hush(a, name), span(...SPELL) * 1000); }
  const hush = (a, name) => { if (airEl === a) ease(a, 0, span(3, 6), () => rest(a, name)); };
  function rest(a, name){ if (airEl !== a) return; a.pause(); const gap = span(...REST);
    if (!fixed && BIRDS[name] && Math.random() < LONE) loneClock = setTimeout(() => { if (airEl === a) play('rook', span(.12, .22), 0, span(.92, 1.08)); }, gap * span(.3, .7) * 1000);
    airClock = setTimeout(() => sing(a, name), gap * 1000); }
  const owls = () => { owlClock = setTimeout(() => { if (airName !== 'fire') return; if (Math.random() < .7) play(deal('owl'), span(.22, .34), 0, span(.95, 1.05)); owls(); }, span(...OWL) * 1000); };
  function air(name){ airWant = name; if (!blessed || muted) name = ''; if (name === airName) return; airName = name;
    clearTimeout(airClock); clearTimeout(loneClock); clearTimeout(owlClock);
    if (airEl) { const old = airEl; airEl = null; old.onended = null; ease(old, 0, 1, () => old.pause()); }
    if (!name) return;
    const a = el(fixed ? QUIET[name] : name); a.live = true; a.muted = false; a.loop = true; airEl = a;
    sing(a, name, true); if (name === 'fire' && !fixed) owls(); }

  function quiet(q){ muted = q; try { localStorage.setItem(KEY, q ? '1' : '0'); } catch (err) {}
    if (q) { air(''); for (const n in els) if (els[n] !== airEl) els[n].pause(); for (const a of pool) a.pause(); } else wake();
    if (!q) air(airWant); }
  // For when somebody hears nothing: shown when the pointer rests on the control.
  const report = () => !blessed ? 'Sound not yet woken by a touch' : `Plain audio${fixed ? ', fixed volume' : ''}. ${tally.ok} played, ${tally.bad} refused${tally.err ? ' (' + tally.err + ')' : ''}. Air: ${airName || 'none'}`;
  const ring = () => play('bell', .6);
  return {play, pen, cue, tune, strike, air, wake, quiet, settle, calm, report, ring, has:k => k in TAKES, music:k => k in TUNES, get muted(){ return muted; }};
})();

(() => {
  const page = v => Sound.play('page' + (1 + Math.floor(Math.random() * 3)), v || .8);
  // What announces a paper. Handbills are a leaf turned; anybody else knocks unless named here.
  // The first group are single recordings; the rest are kinds with several takes (a letter's seal, the steward at the study door,
  // a dog, an ape, a parrot, the Navy, the Army, the hunt, a fair, an auction, a peal, a fire) or short tunes (the East, the court, a dance).
  const ARRIVES = {crowd:['election', 'election96', 'jubilee', 'trafalgar', 'waterloo', 'peace'], mob:['commonRiot', 'ludd', 'crew', 'press'], toll:['gallDies', 'pinchDies'],
    carriage:['dubreuil', 'dubreuilReturns', 'vaneDines', 'bath', 'paris', 'elope', 'edmundHome'], shot:['battue'],
    letter:['nore', 'vaneDowry', 'edmundLetter', 'edmClemWrites', 'edmTaken', 'lydeLetter', 'edmTourVienna', 'cokerLegacy', 'tCourt', 'tCourtRobinson', 'navOrder', 'heirWard', 'bankCall', 'castleMortgage', 'tLegacy', 'tPortion', 'edmHeldBill', 'kingLetter', 'rajahLetter', 'rajahWrites', 'raneeWidow'],
    study:['crabbeList', 'crabbeSums', 'crabbeOrders', 'thorneLease', 'overseer', 'tFigures', 'threshHire', 'windows', 'allotments', 'enclosure', 'manTraps', 'tTradeLedgers', 'meAudit', 'meKeys', 'buttonHall', 'courtBaron', 'tenantGone', 'leaseFalls', 'cannotPay', 'tDebts'],
    bark:['dogWalkAsk', 'dogTax', 'dogPoint', 'dogLurcher', 'dogLost', 'dogPortrait', 'dogMad', 'dogDeath', 'tippooSuit', 'dogWalkBill'],
    ape:['apeComes', 'apeWig', 'apeSpy', 'apeWinter', 'apeAudit', 'apeMeet', 'apeSpoons', 'apeSage', 'apeBoney', 'apeOld', 'apeDeath'],
    parrot:['parrotComes', 'parrotCry', 'parrotBugle', 'parrotVoice', 'parrotOrder', 'parrotDacey', 'parrotEgg', 'parrotParole', 'parrotNews', 'parrotWill', 'parrotDeath'],
    navy:['navCommission', 'navPrize', 'navWound', 'navCommander', 'navPost', 'navPeace', 'navBoney', 'navClarence', 'navReview', 'navPress', 'navHamper', 'navStove', 'navBasque', 'navLeave', 'navYoungster', 'navAmerica', 'jamaica', 'tCaptainAccount'],
    hunt:['hunt', 'royalStag', 'tEnemy'], race:['newmarket', 'ventRaces', 'ventGallops'], cricket:['cricket', 'ground'], alarm:['rickFire', 'beacon'],
    market:['ventFair', 'ventHops', 'tStrangerMop', 'tStranger', 'merino', 'ventMerino', 'imageBoy', 'apeShow'], hammer:['hammer', 'lastWrit', 'tClear', 'farmOffered'], peal:['edmBride', 'chInduction'],
    fife:['armLieutenancy', 'armCompany', 'armWound', 'armBrevet', 'armPeace', 'armYork', 'badajoz', 'walcheren', 'tSoldier', 'tSoldierStory', 'boulogne', 'defence', 'vaneBall', 'apeMilitia', 'ballot'],
    fiddle:['harvestHome', 'twelfthNight', 'hartoppShearing'], minuet:['henRichmond', 'henSongs', 'prBrighton'], gallery:['clergy', 'chPresentation', 'chStipend'],
    fanfare:['royalTerrace', 'royalBond', 'royalRegency', 'royalPrincess', 'prCastle', 'prIn', 'prAdonis', 'prPurse', 'prLots', 'prCottage', 'prSwans', 'prGuelph', 'honFirstCouple', 'honSirEdmund', 'honOfferKnight', 'honOfferBaronet', 'chQueen'],
    king:['kingComes', 'kingAsked', 'kingWants', 'kingGone', 'kingBack', 'kingThanks'],
    east:['rajahComes', 'rajahFlag', 'rajahAsks', 'rajahGoes', 'rajahKitty', 'raneeSon', 'peepleeRent'],
    persian:['mirzaComes', 'mirzaStar', 'mirzaLicence', 'aghaKeys', 'aghaBooks', 'aghaReads', 'aghaEnglish', 'aghaCottage']};
  const LEVEL = {letter:.95, study:.95, bark:.6, ape:.5, parrot:.45, navy:.55, hunt:.6, race:.55, cricket:.6, alarm:.6, market:.5, hammer:.7, peal:.6};
  // A tune plays when a chain opens, and after that only now and then: never within three quarters of the last. These are the openings.
  const OPENS = new Set(['rajahComes', 'mirzaComes', 'kingComes', 'prCastle', 'royalRegency', 'edmBride', 'honOfferKnight', 'harvestHome', 'twelfthNight', 'badajoz', 'boulogne']);
  const cueFor = id => { for (const k in ARRIVES) if (ARRIVES[k].includes(id)) return k; return BILLS.has(id) ? 'page' : 'knocker'; };
  let tuneAt = -9;
  const arrive = (c, id) => { if (c === 'page') return page();
    if (Sound.music(c)) { if (S.t - tuneAt < 3 && !OPENS.has(id)) return page(.6); tuneAt = S.t; return Sound.tune(c, .55, .25); }
    if (Sound.has(c)) return Sound.cue(c, LEVEL[c] || .7, .15);
    Sound.play(c, c === 'crowd' || c === 'mob' ? .6 : .8, .15); };
  // For hearing what a paper would sound like without reaching it: Sound.arrives('rajahComes').
  Sound.arrives = id => { arrive(cueFor(id), id); return cueFor(id); };
  const POWDER = new Set(['duel', 'edmundDuel', 'poacher', 'smugglers', 'manTraps']);
  // Rooks at their nests in spring, a lark and a wood pigeon in summer, a robin in autumn with the wind in the leaves, the fire in winter.
  // A ruined harvest rains from June to Michaelmas.
  const airNow = () => !S ? 'rooks' : S.phase === 'end' || S.season === 3 ? 'fire' : S.season > 0 && WEATHER[S.year] <= .8 ? 'rain' : S.season === 2 ? 'robin' : S.season === 1 ? 'larks' : 'rooks';
  let leaf = -2, paper = '', phase = '', last = '';
  function heard(){ Sound.air(airNow());
    if (!S) { leaf = -2; tuneAt = -9; paper = phase = last = ''; return; }
    if (S.t !== leaf) { if (leaf > -2 && S.phase === 'ledger') { page(); Sound.strike(.5, .5); } leaf = S.t; }
    if (S.phase === 'event') { const p = S.t + ':' + S.pending; if (p !== paper) { paper = p; last = S.pending; arrive(cueFor(S.pending), S.pending); } }
    else paper = '';
    if (S.phase !== phase) {
      if (S.phase === 'outcome' && POWDER.has(last) && /\b(fired?|pistols?|shot|gun)\b/i.test(S.outcome.text)) Sound.play('shot', .8, .7);
      if (S.phase === 'undone' && /^town-/.test(S.outcome.cut || '')) Sound.play('carriage', .6, .3);
      if (S.phase === 'end') Sound.play(S.dead ? 'toll' : 'seal', .8, .3);
      phase = S.phase; } }

  const wrap = (name, fn) => { const f = window[name]; if (typeof f === 'function') window[name] = function(){ return fn(() => f.apply(this, arguments), arguments); }; };
  wrap('render', go => { const r = go(); try { heard(); } catch (err) {} return r; });
  wrap('start', go => { const was = S; const r = go(); if (S && S !== was) Sound.play('seal'); return r; });
  wrap('resume', go => { const r = go(); if (S) page(); return r; });
  // A choice that moves money is paid on the table. Any other is written down, and a long answer takes longer to write.
  const words = i => { try { return String(lab(byId(S.pending).choices.filter(c => !c.if || c.if())[i])).trim().split(/\s+/).length; } catch (err) { return 7; } };
  const paid = (go, kind) => { const m = S ? S.money : 0, r = go(); if (S && Math.abs(S.money - m) >= 1) Sound.play('coins', .7); else Sound.pen(kind); return r; };
  wrap('choose', (go, a) => { if (!S || S.phase !== 'event') return go(); const n = words(a[0]); return paid(go, n <= 3 ? 'nib' : n >= 10 ? 'hand' : 'pen'); });
  wrap('undertake', go => paid(go, 'pen'));
  // A place that has a noise of its own makes it when its paper is opened, and not when it is shut.
  const PLACE = {castle:() => Sound.cue('castle', .55), wyvern:() => Sound.cue('wyvern', .5), london:() => Sound.cue('london', .5), church:() => Sound.strike(.5), turnpike:() => Sound.play('carriage', .4)};
  wrap('goPlace', (go, a) => { const was = SHEET, r = go(); if (SHEET === a[0] && was !== a[0] && PLACE[a[0]]) PLACE[a[0]](); return r; });
  wrap('showTab', go => { page(.5); return go(); }); wrap('showWho', go => { page(.5); return go(); });
  // The small ink buttons: mortgage, works, farms, ventures, society. One that only opens or shuts a paper writes nothing.
  const IDLE = /^(showWho|shutProgress|leaseOn)\b/;
  let purse = 0;
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.inkbtn, .lv button')) purse = S ? S.money : 0; }, true);
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.inkbtn, .lv button'); if (!b || !S) return;
    if (Math.abs(S.money - purse) >= 1) Sound.play('coins', .6); else if (!IDLE.test(b.getAttribute('onclick') || '')) Sound.pen('nib', .5); });
  for (const ev of ['click', 'keydown', 'touchend']) document.addEventListener(ev, Sound.wake, true);
  const away = () => { Sound.settle(); Sound.air(''); }, back = () => { Sound.calm(); Sound.air(airNow()); };
  document.addEventListener('visibilitychange', () => document.hidden ? away() : back());
  window.addEventListener('pagehide', away); window.addEventListener('pageshow', e => { if (e.persisted) back(); });

  // The one control: a word in the corner of the desk.
  const b = document.createElement('button'); b.id = 'hush'; b.type = 'button';
  const show = () => { b.textContent = Sound.muted ? 'Sound off' : 'Sound on'; b.setAttribute('aria-pressed', String(!Sound.muted)); };
  b.onclick = () => { Sound.quiet(!Sound.muted); show(); if (!Sound.muted) Sound.ring(); }; b.onpointerenter = () => { b.title = Sound.report(); }; show();
  const st = document.createElement('style');
  st.textContent = '#hush{position:fixed;top:6px;right:10px;z-index:30;background:none;border:0;padding:4px 6px;cursor:pointer;font-family:var(--caps);font-size:.72rem;letter-spacing:.12em;color:#d9c9a3;opacity:.8}#hush:hover,#hush:focus-visible{opacity:1}#hush[aria-pressed="false"]{text-decoration:line-through}';
  document.head.appendChild(st); document.body.appendChild(b);
  heard();
})();
