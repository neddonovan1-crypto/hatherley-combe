/* The sounds of the house. Files are in sound/, their makers in SOUNDS.md.
   Loaded last: it wraps render, start, resume, choose, undertake, showTab and showWho, and alters nothing in them.
   The house is silent until Sound is turned on in the corner of the desk. The choice is remembered. */
const Sound = (() => {
  // Plain audio elements, one to a recording. Safari would not play the same files through the Web Audio API, and plays these.
  const DIR = 'sound/', VOL = .6, AIR = .45, KEY = 'hatherley-quiet';
  // The pen in three lengths: nib for a stroke, pen for a line, hand for a sentence.
  const PENS = {nib:4, pen:6, hand:3};
  const NAMES = ['seal', 'page1', 'page2', 'page3', ...Object.keys(PENS).flatMap(k => Array.from({length:PENS[k]}, (x, i) => k + (i + 1))), 'coins', 'bell', 'toll', 'rook', 'rooks', 'larks', 'robin', 'rain', 'fire', 'carriage', 'crowd', 'mob', 'shot', 'knocker'];
  let muted = true; try { muted = localStorage.getItem(KEY) !== '0'; } catch (err) {}
  let blessed = false, airName = '', airWant = '', airEl = null;
  const els = {}, tally = {ok:0, bad:0, err:''};
  const el = name => els[name] || (els[name] = Object.assign(new Audio(DIR + name + '.mp3'), {preload:'auto'}));
  const fail = (name, err) => { tally.bad++; tally.err = name + ': ' + (err && err.message || err); };
  // An iPhone ignores the volume of an element and plays everything at full, so there the long airs are left out.
  const fixed = (() => { try { const t = new Audio(); t.volume = .5; return t.volume !== .5; } catch (err) { return true; } })();

  // A browser lets an element play unasked only after it has once been played inside a touch. So at the first touch
  // with sound on, every element is played muted for an instant and stopped. After that they answer to the game.
  function wake(){ if (muted) return; blessed = true;
    for (const n of NAMES) { const a = el(n); if (a.ok || a.asking || a.live || a.refused) continue; a.asking = true; a.muted = true;
      const done = () => { a.ok = true; a.asking = false; if (!a.live) { a.pause(); try { a.currentTime = 0; } catch (err) {} } a.muted = false; };
      const no = err => { a.asking = false; a.refused = true; a.muted = false; fail(n, err); };
      try { const p = a.play(); if (p && p.then) p.then(done, no); else done(); } catch (err) { no(err); } }
    air(airWant); }

  // A rate other than 1 plays the recording faster or slower, and higher or lower with it.
  function play(name, vol = 1, delay = 0, rate = 1){ if (muted || !blessed) return;
    const go = () => { if (muted) return; const a = el(name); a.live = true; a.muted = false; a.loop = false; a.volume = Math.min(1, VOL * vol); try { a.currentTime = 0; } catch (err) {}
      try { a.preservesPitch = a.webkitPreservesPitch = a.mozPreservesPitch = false; a.defaultPlaybackRate = a.playbackRate = rate; } catch (err) {}
      try { const p = a.play(); if (p && p.then) p.then(() => { tally.ok++; a.ok = true; }, err => fail(name, err)); } catch (err) { fail(name, err); } };
    if (delay) setTimeout(go, delay * 1000); else go(); }

  // The air of the place: one long recording, lapped over itself, eased in and out.
  const ease = (a, to, secs, then) => { clearInterval(a.fade); const from = a.volume, t0 = Date.now();
    a.fade = setInterval(() => { const k = Math.min(1, (Date.now() - t0) / (secs * 1000)); a.volume = Math.max(0, Math.min(1, from + (to - from) * k)); if (k >= 1) { clearInterval(a.fade); if (then) then(); } }, 60); };
  // A fire burns and rain falls without a stop, but birds leave off. A bird air is sung in spells with a rest between,
  // seconds both: the first spell of a quarter comes at once, so that the season is heard to turn. Each spell is taken up
  // at another place in the recording, a shade quicker or slower and louder or softer than the last; and in about half
  // the rests of spring and autumn one rook calls from a distance.
  const BIRDS = {rooks:1, larks:0, robin:1}, SPELL = [16, 38], REST = [18, 55], LONE = .5;
  const span = (a, b) => a + Math.random() * (b - a);
  let airClock = 0, loneClock = 0;
  function sing(a, name, quick){ if (airEl !== a) return; const bird = name in BIRDS;
    if (bird) { try { a.preservesPitch = a.webkitPreservesPitch = a.mozPreservesPitch = false; a.defaultPlaybackRate = a.playbackRate = span(.95, 1.05); } catch (err) {}
      try { if (a.duration > 1) a.currentTime = Math.random() * a.duration; } catch (err) {} }
    a.volume = 0;
    try { const p = a.play(); if (p && p.then) p.then(() => { tally.ok++; }, err => fail(name, err)); } catch (err) { fail(name, err); }
    ease(a, VOL * AIR * (bird ? span(.7, 1.05) : 1), quick ? 2 : span(2.5, 5));
    if (bird) airClock = setTimeout(() => hush(a, name), span(...SPELL) * 1000); }
  function hush(a, name){ if (airEl !== a) return;
    ease(a, 0, span(3, 6), () => { if (airEl !== a) return; a.pause(); const rest = span(...REST);
      if (BIRDS[name] && Math.random() < LONE) loneClock = setTimeout(() => { if (airEl === a) play('rook', span(.12, .22), 0, span(.92, 1.08)); }, rest * span(.3, .7) * 1000);
      airClock = setTimeout(() => sing(a, name), rest * 1000); }); }
  function air(name){ airWant = name; if (!blessed || muted || fixed) name = ''; if (name === airName) return; airName = name;
    clearTimeout(airClock); clearTimeout(loneClock);
    if (airEl) { const old = airEl; airEl = null; ease(old, 0, 1, () => old.pause()); }
    if (!name) return;
    const a = el(name); a.live = true; a.muted = false; a.loop = true; airEl = a;
    sing(a, name, true); }

  function quiet(q){ muted = q; try { localStorage.setItem(KEY, q ? '1' : '0'); } catch (err) {}
    if (q) { air(''); for (const n in els) if (els[n] !== airEl) els[n].pause(); } else wake();
    if (!q) air(airWant); }
  // For when somebody hears nothing: shown when the pointer rests on the control.
  const report = () => !blessed ? 'Sound not yet woken by a touch' : `Plain audio. ${tally.ok} played, ${tally.bad} refused${tally.err ? ' (' + tally.err + ')' : ''}. Air: ${airName || (fixed ? 'left out on this device' : 'none')}`;
  const ring = () => play('bell', .6);
  // The pen is never the same twice running. Each length has its own recordings, drawn like cards from a pack,
  // and the pack made up again when it is out; and each is played a little quicker or slower, louder or softer.
  // A second stroke asked for within a second of the last is left out.
  const packs = {}; let lastPen = '', penAt = 0;
  function pen(kind, vol = .7){ const now = Date.now(); if (now - penAt < 1000) return; penAt = now;
    let pack = packs[kind]; if (!pack || !pack.length) { pack = packs[kind] = Array.from({length:PENS[kind]}, (x, i) => kind + (i + 1)).sort(() => Math.random() - .5); if (pack[pack.length - 1] === lastPen) pack.unshift(pack.pop()); }
    lastPen = pack.pop(); play(lastPen, vol * (.8 + Math.random() * .4), 0, .9 + Math.random() * .22); }
  return {play, pen, air, wake, quiet, report, ring, get muted(){ return muted; }};
})();

(() => {
  const page = v => Sound.play('page' + (1 + Math.floor(Math.random() * 3)), v || .8);
  // What announces a paper. Handbills are a leaf turned; anybody else knocks unless named here.
  const ARRIVES = {crowd:['election', 'election96', 'jubilee', 'trafalgar', 'waterloo', 'peace'], mob:['commonRiot', 'ludd', 'crew', 'press'], toll:['gallDies', 'pinchDies'],
    carriage:['dubreuil', 'dubreuilReturns', 'vaneDines', 'vaneBall', 'bath', 'paris', 'elope', 'edmundHome'], shot:['battue']};
  const cueFor = id => { for (const k in ARRIVES) if (ARRIVES[k].includes(id)) return k; return BILLS.has(id) ? 'page' : 'knocker'; };
  const POWDER = new Set(['duel', 'edmundDuel', 'poacher', 'smugglers', 'manTraps']);
  // Rooks at their nests in spring, a lark and a wood pigeon in summer, a robin in autumn with the wind in the leaves, the fire in winter.
  // A ruined harvest rains from June to Michaelmas.
  const airNow = () => !S ? 'rooks' : S.phase === 'end' || S.season === 3 ? 'fire' : S.season > 0 && WEATHER[S.year] <= .8 ? 'rain' : S.season === 2 ? 'robin' : S.season === 1 ? 'larks' : 'rooks';
  let leaf = -2, paper = '', phase = '', last = '';
  function heard(){ Sound.air(airNow());
    if (!S) { leaf = -2; paper = phase = last = ''; return; }
    if (S.t !== leaf) { if (leaf > -2 && S.phase === 'ledger') { page(); Sound.play('bell', .45, .5); } leaf = S.t; }
    if (S.phase === 'event') { const p = S.t + ':' + S.pending; if (p !== paper) { paper = p; last = S.pending; const c = cueFor(S.pending); if (c === 'page') page(); else Sound.play(c, c === 'crowd' || c === 'mob' ? .6 : .8, .15); } }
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
  wrap('showTab', go => { page(.5); return go(); }); wrap('showWho', go => { page(.5); return go(); });
  // The small ink buttons: mortgage, works, farms, ventures, society. One that only opens or shuts a paper writes nothing.
  const IDLE = /^(showWho|shutProgress|leaseOn)\b/;
  let purse = 0;
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.inkbtn, .lv button')) purse = S ? S.money : 0; }, true);
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.inkbtn, .lv button'); if (!b || !S) return;
    if (Math.abs(S.money - purse) >= 1) Sound.play('coins', .6); else if (!IDLE.test(b.getAttribute('onclick') || '')) Sound.pen('nib', .5); });
  for (const ev of ['click', 'keydown', 'touchend']) document.addEventListener(ev, Sound.wake, true);
  document.addEventListener('visibilitychange', () => Sound.air(document.hidden ? '' : airNow()));

  // The one control: a word in the corner of the desk.
  const b = document.createElement('button'); b.id = 'hush'; b.type = 'button';
  const show = () => { b.textContent = Sound.muted ? 'Sound off' : 'Sound on'; b.setAttribute('aria-pressed', String(!Sound.muted)); };
  b.onclick = () => { Sound.quiet(!Sound.muted); show(); if (!Sound.muted) Sound.ring(); }; b.onpointerenter = () => { b.title = Sound.report(); }; show();
  const st = document.createElement('style');
  st.textContent = '#hush{position:fixed;top:6px;right:10px;z-index:30;background:none;border:0;padding:4px 6px;cursor:pointer;font-family:var(--caps);font-size:.72rem;letter-spacing:.12em;color:#d9c9a3;opacity:.8}#hush:hover,#hush:focus-visible{opacity:1}#hush[aria-pressed="false"]{text-decoration:line-through}';
  document.head.appendChild(st); document.body.appendChild(b);
  heard();
})();
