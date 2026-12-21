/* The page: Mr Crabbe's book. The standing account on the left-hand page, the paper in hand on the right. */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/* A paper that opens upon a word of one letter keeps its space after the great capital: a plain space is lost at the head of the line beside a floated letter, and "A contractor" was set as one word. */
const paras = t => t.split(/\n\n+/).map((p, i) => (/^[A-Za-z]/.test(p) ? '<p>' : '<p class="nocap">') + (i ? esc(p) : esc(p).replace(/^([AI]) /, '$1\u00A0')) + '</p>').join('');
const band = (v, words) => words[Math.min(words.length - 1, Math.floor(v / (100 / words.length)))];
let TAB = 'accounts', LEAF = -1, WHO = '';
/* The book is opened on quarter day. Works, ventures, the household and society are found at their places on the plan (plan.js). */
const TABS = [['accounts', 'Accounts'], ['farms', 'Farms'], ['persons', 'Persons'], ['daybook', 'Day-Book']];
// Public business is printed and posted; private business comes by hand. These arrive as handbills.
const BILLS = new Set(['speen','flour','powder','bank','defence','incomeTax','dearth','census','boulogne','beacon','trafalgar','abolition','election','election96','jubilee','peace','cornLaw','waterloo']);
const quarterDay = () => QUARTER[S.season] + ' ' + S.year;

// Pictures. build.sh lists what is in art/; anything missing falls back to an ornament drawn here.
/* On a site laid out by tools/site.sh the pictures have been pressed into p/ (tools/press.py) and PRESS says where each went: a desk size, and a small size
   for a telephone or a small laptop, which are sent nothing larger than they can show. Opened from the folder, the page takes them from art/ as they are. */
const PRESSED = typeof PRESS === 'object' && PRESS ? PRESS : null;
const SMALLART = Math.max(screen.width, screen.height) * Math.min(window.devicePixelRatio || 1, 2) < 1900;
/* A plate is shown some 560 wide upon a desk, so the desk size of one is kept for a sharp screen; the plan and the endings fill what they are given.
   The plan has a middle size besides, for a desk whose screen is under 2,200 dots the long way, where the sheet is shown under 1,800; and a portrait a thumb, for a medal.
   The pieces laid on the plan are drawn twice as fine as the sheet, and the small size of one serves every screen under 3,400 dots.
   The pictures are AVIF. A browser too old to read it (found out at once by a picture of one dot) is given the small size in WebP. */
const DULL = (window.devicePixelRatio || 1) < 1.5, WIDE = /^(plan|endings)\//;
const DOTS = Math.max(screen.width, screen.height) * (window.devicePixelRatio || 1), ALSO = PRESSED && PRESSED.x || [], MID = !SMALLART && ALSO.includes('m') && DOTS < 2200, THUMB = ALSO.includes('t');
let OLDEYE = false; { const t = new Image(); t.onerror = () => { OLDEYE = true; }; t.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAIQAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAQAAAAEAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAKW1kYXQSAAoIGAAGiAhoNCAyExxHh4Xd0000wsAAAJA1jjx9F1A='; }
const artAt = (rel, small, old = OLDEYE) => { const v = PRESSED && PRESSED.f[rel]; if (!v) return 'art/' + rel; const stem = 'p/' + rel.replace(/\.\w+$/, '.');
  if (v.includes('.')) return stem + v; if (rel.startsWith('ui/')) return stem + v + '.webp';
  if (small === 't') return stem + v + (old ? '.s.webp' : THUMB && rel.startsWith('portraits/') ? '.t.avif' : '.s.avif');
  if (small === undefined) { small = SMALLART || (DULL && !WIDE.test(rel));
    if (rel.startsWith('plan/f/')) small = DOTS < 3400; else if (MID && !old && rel.startsWith('plan/') && !rel.startsWith('plan/s/')) return stem + v + '.m.avif'; }
  return stem + v + (old ? '.s.webp' : small ? '.s.avif' : '.avif'); };
const artURL = (p, size) => { for (const x of ['.jpg', '.webp', '.png']) if (ART.has(p + x)) return artAt(p + x, size); return ''; };
/* A page left open while a new edition is laid out still holds the old table, and asks the host for a redrawn picture under a name the host has thrown away.
   So a picture that fails sends once for the table now in force (press.json, which press.py lays beside the page) and is asked for again by its new name.
   One that is still not to be had is taken out of its frame, and takes its balloon with it: nothing speaks over an empty cut. */
let FRESH = null, WHERE = null;
function lostPic(img){ const was = img.getAttribute('src') || '', gone = () => { if (!img.isConnected) return; const w = img.closest('.cutwrap'); if (w) w.classList.add('nocut'); if (img.parentNode.classList.contains('plate')) img.parentNode.classList.remove('has'); if (!img.classList.contains('base')) img.remove(); };
  if (!PRESSED || img.dataset.again || !was.startsWith('p/')) return gone();
  if (!WHERE) { WHERE = {}; for (const r in PRESSED.f) for (const small of [undefined, false, true, 't']) for (const old of [false, true]) WHERE[artAt(r, small, old)] = r; }
  const rel = WHERE[was]; if (!rel) return gone();
  FRESH = FRESH || fetch('press.json', {cache:'no-store'}).then(r => r.ok ? r.json() : null).then(t => { if (t && t.f) Object.assign(PRESSED.f, t.f); if (t && t.i && ICONS && String(t.i.n) === String(ICONS.n)) ICONS.u = t.i.u; }).catch(() => {});
  FRESH.then(() => { let now = artAt(rel); if (now === was) now = artAt(rel, true, true);   // the same name still: then perhaps it is the AVIF that this browser cannot read
    if (now === was) return gone(); img.dataset.again = 1; img.src = now; }); }
addEventListener('error', e => { if (e.target && e.target.tagName === 'IMG') lostPic(e.target); }, true);
/* The age ladder. A cut that may come in any year is drawn once for each rung of the family's age it can fall on, and filed as name@1 to name@5
   (tools/ageing/BRIEF.md); aged() gives the drawing for the year in hand, or the nearest rung there is, or the plain cut. bareCut() takes the mark off again,
   for the balloon tables, which are kept under the plain name. */
const RUNG = y => y <= 1797 ? 1 : y <= 1802 ? 2 : y <= 1807 ? 3 : y <= 1812 ? 4 : 5;
const aged = src => { if (!src || typeof S !== 'object' || !S || !S.year) return src; const r = RUNG(S.year); for (const k of [r, r - 1, r + 1, r - 2, r + 2, r - 3, r + 3, r - 4, r + 4]) if (k >= 1 && k <= 5 && artURL(src + '@' + k)) return src + '@' + k; return src; };
/* The family's portraits follow the ladder too. */
/* Edmund, having the living, is drawn in his bands, where that drawing is on the press. */
const agedFace = id => { if (id === 'edmund' && edmVicar()) { const v = aged('portraits/edmund-vicar'); if (artURL(v)) return v; } if (PEOPLE[id] && PEOPLE[id].face) return 'portraits/' + PEOPLE[id].face(); return aged('portraits/' + id); };
const bareCut = src => src ? src.replace(/@\d$/, '') : src;
/* The icons come on one sheet where there is one, and each is shown through a window upon it. */
const ICONS = PRESSED && PRESSED.i, BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const pic = (p, alt, size) => { const k = ICONS && p.startsWith('icons/') ? ICONS.n.indexOf(p.slice(6)) : -1, n = k < 0 ? 0 : ICONS.n.length;
  if (n) return `<img src="${BLANK}" alt="${esc(alt || '')}" style="background:url(p/${ICONS.u}) ${n > 1 ? (k / (n - 1) * 100).toFixed(3) : 0}% 0/${n * 100}% 100% no-repeat">`;
  const u = artURL(p, size); return u ? `<img src="${u}" alt="${esc(alt || '')}">` : ''; };
function medal(id, big){ const n = PEOPLE[id].name; return `<span class="medal${big ? ' big' : ''}"><span aria-hidden="true">${esc(n.split(' ').pop()[0])}</span>${pic(agedFace(id), n, 't')}</span>`; }
function whoOf(text){ let best = null, at = Infinity;
  for (const id in PEOPLE){ if (!S.chars[id] || PEOPLE[id].child) continue; const i = text.indexOf(PEOPLE[id].name.split(' ').pop()); if (i >= 0 && i < at) { at = i; best = id; } }
  return best; }
function sceneSVG(q){ const C = [['#cddfdd','#b6cc9c','#98b97f','#7c9f69'], ['#cde2ea','#c3cd8a','#a6b668','#5d884d'], ['#e7dab9','#d6b97b','#c39954','#b0672e'], ['#dde2e6','#eff1ee','#e0e4e2','#6b6258']][q], k = '#4b3a2a';
  const tree = (x, y, s) => q === 3 ? `<path d="M${x} ${y}v${-34 * s}m0 ${14 * s}l${-11 * s} ${-13 * s}m${11 * s} ${5 * s}l${12 * s} ${-14 * s}m${-12 * s} ${-2 * s}l${-6 * s} ${-11 * s}m${6 * s} ${4 * s}l${7 * s} ${-9 * s}" fill="none" stroke="${k}" stroke-width="1.5"/>`
    : `<path d="M${x} ${y}v${-14 * s}" stroke="${k}" stroke-width="2"/><g fill="${C[3]}" stroke="${k}" stroke-width="1"><circle cx="${x - 10 * s}" cy="${y - 17 * s}" r="${9 * s}"/><circle cx="${x + 10 * s}" cy="${y - 16 * s}" r="${9 * s}"/><circle cx="${x}" cy="${y - 25 * s}" r="${13 * s}"/></g>`;
  let sky = ''; for (let y = 8; y < 130; y += 7) sky += `<path d="M${(y * 37) % 90} ${y}h${150 + (y * 53) % 240}m60 0h${80 + (y * 29) % 200}" stroke="${k}" stroke-width=".5" opacity=".28"/>`;
  let win = ''; for (let i = 0; i < 5; i++) win += `<rect x="${302 + i * 21.5}" y="127" width="9" height="11"/><rect x="${302 + i * 21.5}" y="144" width="9" height="${i === 2 ? 18 : 11}"/>`;
  return `<svg viewBox="0 0 700 260" role="img" aria-label="Hatherley Hall and its park in ${SEASONS[q].toLowerCase()}"><rect width="700" height="260" fill="${C[0]}"/>${sky}
    <circle cx="565" cy="${[62, 44, 84, 104][q]}" r="20" fill="#f4e6b0" stroke="${k}" stroke-width=".8"/>
    <path d="M0 150C120 108 240 120 360 142S600 108 700 136V260H0Z" fill="${C[1]}" stroke="${k}" stroke-width="1"/>
    <g stroke="${k}" stroke-width="1"><rect x="302" y="104" width="9" height="16" fill="#cdbf9c"/><rect x="389" y="104" width="9" height="16" fill="#cdbf9c"/><rect x="292" y="118" width="116" height="46" fill="#ece1c6"/><path d="M328 118l22-17 22 17z" fill="#ece1c6"/><path d="M286 118h128" stroke-width="2"/></g><g fill="${k}" opacity=".75">${win}</g>
    ${tree(246, 176, .8)}${tree(456, 174, .8)}
    <path d="M0 192C160 166 300 186 430 179S620 170 700 186V260H0Z" fill="${C[2]}" stroke="${k}" stroke-width="1"/>
    <path d="M40 214c120-14 220 6 330-2s200-16 300-4" fill="none" stroke="${k}" stroke-width=".8" stroke-dasharray="2 5"/>
    ${tree(112, 206, 1.6)}${tree(176, 196, 1.1)}${tree(528, 192, 1.25)}${tree(612, 208, 1.75)}</svg>`; }
const platePic = (src, cap) => { const u = artURL(src); return u ? `<img src="${u}" alt="${esc(cap || '')}">` : ''; };
function plateHTML(q, src, cap){ const i = platePic(src, cap); return `<figure class="plate${i ? ' has' : ''}">${sceneSVG(q)}${i}</figure>`; }

let STEP = '', LEAFUP = true;
function render(){
  const stage = $('stage');
  if (S && S.phase === 'event' && typeof pendingStands === 'function' && !pendingStands()) { S.pending = null; S.phase = 'undertake'; save(); }
  if (S && S.phase === 'undertake' && !S.dead && typeof ridesLeft === 'function' && ridesLeft() <= 0) return next();
  if (typeof planSync === 'function') planSync();
  if (!S) { LEAF = -1; stage.classList.remove('turn'); stage.innerHTML = ''; $('verso').innerHTML = ''; $('tabs').innerHTML = ''; if (typeof drawPlan === 'function') drawPlan(); drawOpening(); window.scrollTo({top:0}); return; }
  drawOpening();
  if (S.t !== LEAF) { if (LEAF >= 0 && S.phase === 'ledger') { stage.classList.remove('turn'); void stage.offsetWidth; stage.classList.add('turn'); } LEAF = S.t; }
  { const k = S.t + ':' + S.phase + ':' + S.pending; if (k !== STEP) { STEP = k; LEAFUP = true; if (innerWidth <= 1080) window.scrollTo({top:0}); } }
  stage.innerHTML = S.phase === 'end' ? endHTML() : ledgerHTML();
  drawBook();
  if (typeof drawPlan === 'function') drawPlan();
  const n = (LAST_YEAR - FIRST_YEAR + 1) * 4; $('ribbon').style.height = Math.round(60 + 420 * Math.min(S.t + 1, n) / n) + 'px';
  if (typeof clearWatch === 'function') clearWatch();   /* the mortgage paid off, by whatever road: london.js */
}
function drawBook(){ requestAnimationFrame(() => moreCue()); $('verso').innerHTML = versoHTML(); $('bookx').hidden = !!S.dead || S.phase === 'end';
  document.body.classList.toggle('reading', TAB === 'paper'); document.body.classList.toggle('leafup', LEAFUP);
  const leaf = ['leaf', S.phase === 'end' ? 'Finis' : 'The Quarter'];
  $('tabs').innerHTML = [leaf].concat(TABS).map(([id, n]) => `<button class="${id === 'leaf' || id === 'paper' ? 'leaf' : ''}${id === 'leaf' ? ' phone' : ''}" aria-pressed="${TAB === id}" onclick="showTab('${id}')">${pic('icons/' + id)}${n}</button>`).join(''); }
/* On a phone one page shows at a time: LEAFUP is the paper in hand, otherwise the tab chosen. */
function showTab(t){ LEAFUP = t === 'leaf' || t === 'paper'; if (t !== 'leaf') TAB = t; WHO = ''; drawBook(); if (innerWidth <= 1080) window.scrollTo({top:0}); }
function showWho(id){ WHO = id; if (typeof VIEW !== 'undefined' && VIEW === 'plan') drawPlan(); else drawBook(); }
/* The will, the choosing of the squire, start() and resume() are in opening.js. */

const runhead = (l, r, m) => `<p class="runhead"><span>${l}</span>${m ? `<span>${m}</span>` : ''}<span>${r}</span></p>`;
/* A choice's sum: a plus or "Saves" or a sale is money in and goes green; a bare sum is money out and goes red. Rents on a letting are money in. */
const RENT_PAPERS = new Set(['leaseFalls', 'cannotPay', 'tenantGone']);
/* Every gain and loss on the page is coloured by this one hand, so that whatever is written hereafter with a plus or a minus before it follows the rule without being told.
   A plus goes green and a minus red, the sign together with the sum or the name that follows it: "+£80", "−Goodwill", "+2 Standing", "−1 Lord Cullerne".
   bare says how a sum with no sign is to be read: 1 a receipt, -1 a cost, 0 left in ink. debt turns the colours about, for a plus upon a mortgage is no gain. */
const SUM_RE = '£\\d+(?:,\\d{3})*|\\d+ guineas?|\\d+s\\.(?: \\d+d\\.)?', NAME_RE = '[A-Z][\\w’]*(?: (?:[A-Z][\\w’]*|of the \\w+|regard))*';
const SIGN_RE = new RegExp('(^|[^\\w£+−-])([+−]|-(?=[£\\d]))((?:' + SUM_RE + ')|(?:\\d+)?(?: ?' + NAME_RE + ')?)|(' + SUM_RE + ')', 'g');
const signOf = t => /^\+/.test(t) ? 'pos' : /^(−|-(?=[£\d ]))/.test(t) ? 'neg' : '';
function tinted(t, bare, debt){ const sums = new RegExp('^(?:' + SUM_RE + ')$');
  return esc(t == null ? '' : t).replace(SIGN_RE, (m, pre, sign, body, sum, at, all) => {
    if (sum && /^( owed to you| a year \()/.test(all.slice(at + m.length))) return sum; /* a debt owing to the squire, or a rent named before its change, is neither come in nor gone out */
    if (sum) return bare ? `<span class="amt ${bare > 0 ? 'pos' : 'neg'}">${bare > 0 ? '+' : '−'}${sum}</span>` : sum;
    const up = (sign === '+') !== !!debt;
    return `${pre}<span class="${sums.test(body) ? 'amt ' : ''}${up ? 'pos' : 'neg'}">${sign === '+' ? '+' : '−'}${body}</span>`; }); }
/* A list of effects, one to a line. A line that opens with a sign is coloured whole; any other is searched for signs within it. */
const fxList = fx => (fx = fx && fx.filter(t => !goneNamed(t))) && fx.length ? `<ul class="fx">${fx.map(t => signOf(t) ? `<li class="${signOf(t)}">${esc(t)}</li>` : `<li>${tinted(t)}</li>`).join('')}</ul>` : '';
const fxHTML = v => fxList(v.fx);
/* What an undertaking touches. "Costs Standing and Goodwill" is a loss of each; a bare name is a gain. */
function hintHTML(h){ if (!h) return ''; const m = /^Costs (.+)$/.exec(h);
  const bits = m ? m[1].split(' and ').map(x => '−' + x) : h.split(', ').map(x => /^[+−]/.test(x) ? x : '+' + x);
  return `<small class="fxs">${bits.map(b => `<b class="${signOf(b)}">${esc(b)}</b>`).join(' ')}</small>`; }
/* A choice's note. A sum with a plus, or after "Saves", or from a sale, is money in; a bare sum is money out. Rents on a letting are money in. A sum laid upon the mortgage is debt, and goes red though it carries a plus. */
function noteOf(c){ if (c.fav) { const m = c.note ? (typeof c.note === 'function' ? c.note() : c.note) : ''; return `<em><span class="fav pos" aria-label="A favour">●</span>${m ? ' ' + tinted(m, -1) : ''}</em>`; }
  if (!c.note) return ''; const n = typeof c.note === 'function' ? c.note() : c.note;
  if (/^Mortgage /.test(n)) return `<em>${tinted(n, 0, true)}</em>`;
  const rent = S.phase === 'event' && RENT_PAPERS.has(S.pending) && / a year/.test(n) && !/^Strike/.test(n);
  return `<em>${tinted(n, /^(\+|Saves|About)/.test(n) || rent ? 1 : -1)}</em>`; }

function accountHTML(){ let rows = '', tot = 0;
  const cells = a => `<td class="n l">${a < 0 ? '<span class="sr">paid </span>' : ''}${Math.abs(a).toLocaleString('en-GB')}</td><td class="n z">0</td><td class="n z">0</td>`;
  for (const [l, a, why, mark] of S.ledger){ tot += a; rows += `<tr class="${a < 0 ? 'neg' : ''}${mark ? ' dear' : ''}"><td>${mark ? '<i class="hand" aria-hidden="true">☞</i>' : ''}${esc(l)}${why ? `<small>${esc(why)}</small>` : ''}</td>${cells(a)}</tr>`; }
  rows += `<tr class="total${tot < 0 ? ' neg' : ''}"><td>Carried to the purse</td>${cells(tot)}</tr>`;
  return `<div class="tablewrap"><table class="acct"><thead><tr><th>Particulars</th><th class="n l">£</th><th class="n">s.</th><th class="n">d.</th></tr></thead><tbody>${rows}</tbody></table></div>`; }

/* The right-hand leaf, under the plate: what the quarter came to, and what was lately done. */
function digestHTML(){ let inn = 0, out = 0; for (const [, a] of S.ledger) { if (a > 0) inn += a; else out -= a; }
  const net = inn - out, last = S.journal.slice(0, 3);
  return `<div class="digest"><dl class="bal slim"><div><dt>Received</dt><dd>${inn ? amt(inn, 1) : fmt(0)}</dd></div><div><dt>Paid away</dt><dd>${out ? amt(out, -1) : fmt(0)}</dd></div><div><dt>The quarter</dt><dd>${net ? amt(net, net) : fmt(0)}</dd></div>${rentsDueHTML()}</dl>
    ${last.length ? `<h3 class="orn">Lately</h3><ol class="daybook">${last.map(j => `<li><time>${esc(j.when)}</time><span><b>${esc(j.title)}.</b> ${esc(j.did)}</span></li>`).join('')}</ol>` : ''}</div>`; }
function rentsDueHTML(){ const r = typeof rentsNext === 'function' && !S.dead ? rentsNext() : null;
  return r && r.sum ? `<div class="due${r.dry ? ' dry' : ''}"><dt>Rents due at ${esc(r.day)}</dt><dd>${amt(r.sum, 1)}</dd></div>` : ''; }
function ledgerHTML(){
  const warn = S.dead === 'ruin' ? `<p class="note bad">The tradesmen of Wyvern met at the George on Tuesday. They resolved to give the Hall no more credit. No hand was raised against it. The mortgagees have sent a man to look at the roof.</p>` : '';
  return `${runhead('Papers received this quarter', 'Cr.')}
    ${plateHTML(S.season, 'seasons/' + S.season, 'Hatherley in ' + SEASONS[S.season].toLowerCase())}
    <p class="platecap"><span>Hatherley, ${esc(stamp())}</span><span>fo. ${Math.min(S.t + 1, 84)} of 84</span></p>
    ${S.notes.map(n => `<p class="note">${esc(n)}</p>`).join('')}${warn}
    ${S.news ? `<aside class="sheet clip"><span>The Reading Mercury</span><p>${esc(S.news)}</p></aside>` : ''}
    ${S.vignette ? `<div class="prose vignette">${paras(S.vignette)}</div>` : ''}
    ${digestHTML()}
    <div class="row">${S.dead ? `<button class="go" onclick="next()"><span>Face the creditors</span></button>` : `<button class="go" onclick="shutBook()"><span>Shut the book</span></button>${wipeHTML()}`}</div>`; }

function paperHTML(){ const e = byId(S.pending), bill = BILLS.has(e.id), text = e.text(), who = bill ? null : whoOf(e.title + ' ' + text);
  return `${runhead(bill ? 'Posted this quarter' : 'Papers received this quarter', `fo. ${Math.min(S.t + 1, 84)}`)}
    <article class="sheet${bill ? ' bill' : ''}">
      ${who ? `<div class="from">${medal(who, true)}<div><p class="kicker">${esc(stamp())}. ${esc(PEOPLE[who].name)}</p><h2>${esc(e.title)}</h2></div></div>` : `<p class="kicker">${esc(stamp())}</p><h2>${esc(e.title)}</h2>`}
      <div class="prose">${(e.art && pic(aged(e.art()), '')) || (e.cut && pic(aged('events/' + e.cut()), '')) || pic(aged('events/' + e.id), '')}${paras(text)}</div>
    </article>`; }
const ridesLine = () => { const n = typeof ridesLeft === 'function' ? ridesLeft() : 2, first = !(S.rides || 0); return `${['Nothing more', first ? 'One thing' : 'One thing more', 'Two things', 'Three things'][Math.max(0, Math.min(3, n))]} may be undertaken this quarter.`; };
function endHTML(){ const r = reckoning();
  return `${runhead('Pasted inside the back board', 'Finis')}
    ${typeof endPlateHTML === 'function' ? endPlateHTML() : ''}
    <article class="sheet bill ending">
      <p class="kicker">From the Reading Mercury and Oxford Gazette, ${S.dead ? esc(stamp()) : 'January 1816'}</p>
      <h2>${esc(r.title)}</h2>
      <div class="prose">${r.P.map(p => '<p>' + esc(p) + '</p>').join('')}</div>
      ${r.score !== null ? `<p class="score">Esteem of the county <b>${r.score}</b><span> in the hundred</span></p>` : ''}
      ${r.score !== null ? legsHTML(r) : ''}
    </article>
    <div class="row"><button class="go" onclick="wipe()"><span>Inherit again</span></button>${S.plates && S.plates.length ? `<button class="quiet" onclick="showProgress()">The Progress, in ${S.plates.length} plates</button>` : ''}</div>`; }

/* The last opening of the book (Ned, 19 Dec 2026): what the estate came to, set out as a state of affairs, with the roll as it was left. Nothing here can be pressed. */
function stateHTML(){ const land = typeof ownLandValue === 'function' ? ownLandValue() : 0, net = S.money - S.mortgage + land, was = typeof foundBook === 'function' ? foundBook() : null;
  const funds = typeof live === 'function' && live('funds') ? Math.round(vent('funds').stock) : 0, roll = typeof farmsList === 'function' ? farmsList() : [];
  const cells = a => `<td class="n l">${a < 0 ? '<span class="sr">owing </span>' : ''}${Math.abs(Math.round(a)).toLocaleString('en-GB')}</td>`;
  const row = (l, a, small) => `<tr class="${a < 0 ? 'neg' : ''}"><td>${esc(l)}${small ? `<small>${esc(small)}</small>` : ''}</td>${cells(a)}</tr>`;
  const rental = roll.reduce((a, f) => a + (f.farmed ? Math.max(0, f.makes) : f.rent), 0);
  return `<h2 class="qtitle">A State of the Affairs of Hatherley</h2>
    <div class="tablewrap"><table class="acct state"><thead><tr><th>${S.dead ? esc(stamp()) : 'January 1816'}</th><th class="n l">£</th></tr></thead><tbody>
      ${row('In hand at the bank', S.money)}${land ? row('Land of your own buying', land, 'At twenty years’ purchase.') : ''}${S.mortgage > 0 ? row('Owing upon the mortgage', -S.mortgage) : row('The mortgage', 0, 'Paid off.')}
      <tr class="total${net < 0 ? ' neg' : ''}"><td>${net < 0 ? 'Wanting' : 'Clear'}${was ? `<small>The same reckoning stood at ${was.net < 0 ? fmt(-was.net) + ' wanting' : fmt(was.net) + ' clear'} upon the day you came into it.</small>` : ''}</td>${cells(net)}</tr>
      ${funds ? row('Besides, in the Three per Cents', funds, 'Stock, at par.') : ''}</tbody></table></div>
    <h3 class="orn">The rent roll, as it was left</h3>
    <div class="tablewrap"><table class="acct state roll"><thead><tr><th>Farm</th><th>Tenant</th><th>Order</th><th class="n l">£ a year</th></tr></thead><tbody>
      ${roll.map(f => `<tr><td>${esc(f.name)}<small>${f.acres} acres</small></td><td>${esc(f.tenant)}</td><td>${esc(String(f.order || '').replace(/^In /, '').replace(/^./, c => c.toUpperCase()))}</td><td class="n l">${(f.farmed ? Math.max(0, f.makes) : f.rent).toLocaleString('en-GB')}</td></tr>`).join('')}
      <tr class="total"><td colspan="3">${roll.length === 1 ? 'One farm' : cap1(['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][roll.length] || String(roll.length)) + ' farms'}${was ? `<small>Your uncle left ${was.farms.length === 1 ? 'one' : ['no', 'one', 'two', 'three', 'four', 'five', 'six'][was.farms.length] || was.farms.length}.</small>` : ''}</td><td class="n l">${rental.toLocaleString('en-GB')}</td></tr></tbody></table></div>
    ${S.traits && S.traits.length ? `<p class="fine born">The squire: ${S.traits.map(id => esc(traitById(id).name)).join('. ')}.</p>` : ''}`; }
/* The four things the county weighed, under the figure it came to. */
function legsHTML(r){ if (!r.legs) return ''; const L = [['Standing in the county', r.legs.standing], ['Goodwill of the parish', r.legs.goodwill], ['Peace of the household', r.legs.family], ['The estate, against the one you were left', r.legs.estate]], low = Math.min(...L.map(x => x[1]));
  return `<div class="legs">${L.map(([n, v]) => `<div class="meter${v === low ? ' low' : ''}"><span>${n}</span><i><u style="width:${Math.max(0, Math.min(100, Math.round(v)))}%"></u></i><b>${Math.round(v)}</b></div>`).join('')}</div>`; }
function meter(label, v, words, key, flag, trouble){ const m = typeof marks === 'function' && key ? marks() : null, at = m ? Math.max(0, Math.min(100, m[key])) : null;
  const bar = `<i><u style="width:${v}%"></u>${at === null ? '' : `<s style="left:${at}%" title="Settles at ${at}"></s>`}</i>`, bad = flag && F(flag) ? `<em>${trouble}</em>` : '';
  if (!m) return `<div class="meter${v < 40 ? ' low' : ''}"><span>${label}</span>${bar}<b>${esc(band(v, words))}</b></div>`;
  return `<details name="lot" class="meter${v < 40 ? ' low' : ''}"><summary><span>${label}${bad}</span>${bar}<b>${esc(band(v, words))}</b></summary>
    <ul class="fx"><li>Stands at ${Math.round(v)}, settles at ${at}</li>${m.why[key].map(t => `<li class="${signOf(t)}">${signOf(t) ? esc(t) : tinted(t)}</li>`).join('')}</ul></details>`; }

function versoHTML(){
  const head = runhead('Dr.', `fo. ${Math.min(S.t + 1, 84)}`, `Hatherley Combe, in Account with ${esc(styled().replace(/, Esquire$/, ', Esq.'))}`);
  if (TAB === 'paper' && S.phase === 'event') return paperHTML();
  if (TAB === 'farms') return head + `<h2 class="qtitle">The Rent Roll${S.phase === 'end' ? ', as It Was Left' : ''}${typeof farmsList === 'function' ? '' : '<sup>specimen</sup>'}</h2>` + farmsHTML();
  if (TAB === 'ventures') return head + `<h2 class="qtitle">Ventures${typeof venturesList === 'function' ? '' : '<sup>specimen</sup>'}</h2><p class="lede">Money put out at hazard. Some of it comes home every year and some is never seen again.</p>` + venturesHTML();
  if (TAB === 'society') return head + `<h2 class="qtitle">Figure and Consequence${typeof societyList === 'function' ? '' : '<sup>specimen</sup>'}</h2><p class="lede">What the county sees of you. Most of it costs something every year to keep.</p>` + societyHTML();
  if (TAB === 'household' && typeof householdList === 'function') return head + `<h2 class="qtitle">The Household</h2>` + householdHTML();
  if (TAB === 'works') return head + `<h2 class="qtitle">Works on the Estate</h2><p class="lede">Building and mending, paid for by the quarter. Two may be in hand at once.</p>` + worksHTML();
  if (TAB === 'persons') return head + `<h2 class="qtitle">Persons of Consequence</h2>` + peopleHTML();
  if (TAB === 'wheat') return head + `<h2 class="qtitle">Wheat at Wyvern Market</h2>` + chartHTML();
  if (TAB === 'daybook') return head + `<h2 class="qtitle">The Squire’s Day-Book</h2>` + journalHTML();
  const over = S.phase === 'end';
  if (over) return head + stateHTML();
  return head + `<h2 class="qtitle">${esc(QUARTER[S.season])} Quarter, ${S.year}</h2>
    ${accountHTML()}
    <dl class="bal purse"><div><dt>In hand</dt><dd class="${S.money < 0 ? 'neg' : ''}">${fmt(S.money)}</dd></div><div><dt>Owing${typeof mortCap === 'function' ? `, limit ${fmt(mortCap())}` : ' on the mortgage'}</dt><dd class="owe">${fmt(S.mortgage)}</dd></div>
      ${over ? '' : creditHTML()}</dl>
    <div class="wheatbox"><h3 class="orn">Wheat at Wyvern Market</h3><div>${chartHTML()}</div></div>
    <div class="memo"><h3 class="orn">${esc('Mr ' + steward())}’s memoranda</h3>
      ${meter('Standing in the county', S.standing, STANDING_W, 'standing', 'cut', 'Cut by the county')}
      ${meter('Goodwill of the parish', S.goodwill, GOODWILL_W, 'goodwill', 'sullen', 'The parish is sullen')}
      ${meter('Peace of the household', S.family, FAMILY_W, 'family', 'henriettaAway', 'Henrietta is away')}
      ${S.traits && S.traits.length ? `<p class="fine born">The squire: ${S.traits.map(id => esc(traitById(id).name)).join('. ')}.</p>` : ''}</div>`; }

/* Money in the lists: green with a plus where it comes in, red with a minus where it goes out. */
const amt = (n, sign) => `<span class="amt ${sign > 0 ? 'pos' : 'neg'}">${sign > 0 ? '+' : '−'}${fmt(Math.abs(n))}</span>`;
const tint = (t, sign) => tinted(t, sign);
/* A holding that is bought and sold, set out as a broker's note: what was paid, the price of the day against its par and against the last price, what it would fetch, and the gain or loss, green or red. */
function worthHTML(v){ const w = v.worth, known = w.paid != null, d = known ? w.now - w.paid : 0, turn = w.was == null || w.was === w.at ? '' : `<i class="${w.at > w.was ? 'pos' : 'neg'}">${w.at > w.was ? 'risen' : 'fallen'} from ${fmt(w.was)} ${esc(w.since)}</i>`;
  const small = [w.par ? esc(w.par) : '', w.sells ? 'the broker gives ' + fmt(w.sells) : '', turn || (w.was != null ? 'not moved' + (w.since === 'last year' ? ' since last year' : '') : '')].filter(Boolean).join('; ');
  return `<dl class="hold">${known ? `<div><dt>Paid</dt><dd>${fmt(w.paid)}${w.got ? ` <small>${esc(w.got)}</small>` : ''}</dd></div>` : ''}
    <div><dt>Price to-day</dt><dd>${fmt(w.at)} <span>${esc(w.per)}</span>${small ? ` <small>${small}</small>` : ''}</dd></div>
    <div><dt>Worth to-day</dt><dd>${fmt(w.now)}</dd></div>
    ${known ? `<div class="sum ${d > 0 ? 'pos' : d < 0 ? 'neg' : ''}"><dt>${d > 0 ? 'Gain' : d < 0 ? 'Loss' : 'Neither gain nor loss'}</dt><dd>${d ? (d > 0 ? '+' : '−') + fmt(Math.abs(d)) : fmt(0)}</dd></div>` : ''}</dl>`; }
/* What an honour asks for, each requisite marked as had or wanting. */
function needsHTML(v){ if (!v.needs || !v.needs.length) return '';
  return `<span class="hazard"><span>Requisites</span></span><ul class="needs">${v.needs.map(n => `<li class="${n.ok ? 'ok' : 'no'}"><i>${n.ok ? 'Had' : 'Wanting'}</i>${esc(n.t)}</li>`).join('')}</ul>`; }
function hazardHTML(v){
  if (v.odds) { const o = v.odds, pc = x => Math.round((x || 0) * 100); return `<span class="hazard"><span>Hazard</span><span class="oddsbar" role="img" aria-label="${pc(o.well)} in 100 well, ${pc(o.dull)} middling, ${pc(o.ill)} ill"><i class="w" style="flex:${pc(o.well)}"></i><i class="d" style="flex:${pc(o.dull)}"></i><i class="l" style="flex:${pc(o.ill)}"></i></span><span class="oddsw">${pc(o.well)} in 100 well${pc(o.ill) ? ', ' + pc(o.ill) + ' ill' : ''}</span></span>`; }
  if (!Number.isFinite(v.risk)) return '';
  return `<span class="hazard" role="img" aria-label="Hazard ${v.risk} of 4"><span>Hazard</span>${[1, 2, 3, 4].map(i => `<i class="pip${i <= v.risk ? ' on' : ''}"></i>`).join('')}</span>`; }
function creditHTML(){ const all = creditList(), by = id => all.find(c => c.id === id);
  const b = (c, label) => c ? `<button type="button" onclick="takeCredit('${c.id}')" ${c.can ? '' : `disabled title="${esc(c.why || '')}"`}>${label} ${amt(c.gets, c.gets)}</button>` : '';
  return `<div class="creditbox">${b(by('mortgage'), 'Borrow more')}${b(by('repay'), 'Pay off principal')}</div>`; }
/* The dearer ways of raising money: the oaks at the foot of Works, the annuity at the foot of Society. */
function raiseHTML(ids, bare){ if (typeof creditList !== 'function') return ''; const rest = creditList().filter(c => ids.includes(c.id)); if (!rest.length) return '';
  return `${bare ? '' : '<h3 class="orn">Raising money</h3>'}<div class="lots">${rest.map(c => `<details name="lot"><summary><b>${esc(c.name)}</b><span>${c.gets ? amt(c.gets, c.gets) : ''}</span></summary><div>${c.line ? `<p class="line">${esc(c.line)}</p>` : ''}${fxHTML(c)}<p class="terms">${tinted(c.note || '')}${c.why && !c.can ? ` <em>${tinted(c.why)}</em>` : ''}</p><button class="inkbtn" onclick="takeCredit('${c.id}')" ${c.can ? '' : 'disabled'}>${esc(c.verb)}</button></div></details>`).join('')}</div>`; }
function worksHTML(at){ const list = worksList().filter(w => !at || at(w.id)), hand = list.filter(w => w.state === 'inHand'), open = list.filter(w => w.state === 'open'), done = list.filter(w => w.state === 'done');
  const whys = [...new Set(open.map(w => w.why))], common = whys.length === 1 && whys[0];
  return `${common ? `<p class="note bad">${esc(common)}</p>` : ''}<div class="lots">
    ${hand.map(w => `<div class="lot hand"><b>${esc(w.name)}</b><span>${w.left} season${w.left > 1 ? 's' : ''} more</span></div>`).join('')}
    ${newFirst(open).map(w => `<details name="lot"${w.off ? ' class="off"' : ''}${isNew(w) ? newAttr(w.id) : ''}><summary><b>${isNew(w) ? NEWTAG : ''}${esc(w.name)}</b><span>${amt(w.cost, -1)}</span></summary><div>${w.line ? `<p class="line">${esc(w.line)}</p>` : ''}${fxHTML(w) || `<p>${tinted(w.gain)}.</p>`}<p class="terms">${tint(w.note, -1)}.${w.why && !common ? ` <em>${tinted(w.why)}</em>` : ''}</p><button class="inkbtn" onclick="beginWork('${w.id}')" ${w.can ? '' : 'disabled'}>Put in hand</button></div></details>`).join('')}
    ${done.map(w => `<div class="lot done"><b>${esc(w.name)}</b><span>Finished</span></div>`).join('')}</div>${at && !at('timber') ? '' : raiseHTML(['timber'])}`; }

/* Farms and Ventures. The engine will supply farmsList() and venturesList(); until it does these leaves show the economy design's opening figures and move nothing. */
const DRAFT_FARMS = [
  {name: 'Long Barrow', land: 'Down and sheepwalk', acres: 600, tenant: 'Abigail Thorne', rent: 540, held: 'On lease, falling in 1802'},
  {name: 'Kennet Bottom', land: 'Wet clay, with the mill', acres: 500, tenant: 'Widow Harris', rent: 470, held: 'At will. Neglected'},
  {name: 'Church Farm', land: 'Strips in the open field', acres: 550, tenant: 'Not yet let', rent: 610, held: 'At will'}];
const DRAFT_VENTURES = [
  {name: 'Plough up the down', where: 'Long Barrow', cost: 250, well: 'The farm lets a quarter higher, at once.'},
  {name: 'Merinos', where: 'The home farm', cost: 420, well: 'Wool worth £110 more a year, and rams at fancy prices.'},
  {name: 'Cut the peat', where: 'Kennet Bottom', cost: 300, well: 'About £170 a year in peat and ashes.'},
  {name: 'Forage for the barracks', where: 'The estate', cost: 200, well: '£130 a year, as long as there is cavalry at Reading.'},
  {name: 'A threshing machine', where: 'The home farm', cost: 120, well: 'Saves about £50 a year in wages.'},
  {name: 'A partner’s share in Tidmarsh’s Bank', where: 'The estate', cost: 1000, well: 'Fifteen per cent, and a seat in the bank parlour.'}];
let LOT = '', LEASING = '';
function redraw(){ if (typeof VIEW !== 'undefined' && VIEW === 'plan') drawPlan(); else drawBook(); }
function leaseOn(id){ if (typeof letUp === 'function' && typeof VIEW !== 'undefined' && VIEW === 'plan') { LOT = id; letUp(id); return; } LEASING = id; LOT = id; redraw(); }
function signHand(id, i){ LEASING = ''; LOT = id; if (typeof letHand === 'function') letHand(id, i); }
function leaseOff(){ LEASING = ''; redraw(); }
function signLease(id, i){ LEASING = ''; LOT = id; if (typeof grantLease === 'function') grantLease(id, i); }
function farmsHTML(only){ const live = typeof farmsList === 'function', shut = !!S && (S.phase === 'end' || !!S.dead), list = live ? farmsList() : DRAFT_FARMS, sale = !shut && live && typeof farmsForSale === 'function' ? farmsForSale() : [];
  /* The book is shut (Ned, 19 Dec 2026): the roll is shown as it was left, with nothing upon it to be bought, sold, let or turned out. */
  if (shut) for (const f of list) { delete f.sellPrice; delete f.sellWhy; delete f.sellToYou; delete f.sellToMortgage; f.evict = null; f.canSell = f.canOffer = f.canLet = f.canLevel = false; }
  const lv = f => !f.canLevel ? '' : `<span class="lv" role="group" aria-label="Rent">${[['easy', 'Easy'], ['fair', 'Fair'], ['rack', 'Rack']].map(([v, n]) => `<button class="${f.level === v ? 'on' : ''}" aria-pressed="${f.level === v}" onclick="setLevel('${f.id}', '${v}')">${n}</button>`).join('')}</span>`;
  const raised = f => f.sellToYou === undefined ? f.sellPrice : f.sellToYou + (f.sellToMortgage || 0), sum = f => raised(f) ? amt(raised(f), 1) : fmt(0), tf = typeof trustFund === 'function' ? trustFund() : null;
  /* How the farm is held is set out first and plainly: the tenure, the rent, and whether the rent can move. A lease is granted here, on this paper, and the paper stays open until it is signed or put by. */
  const yrs = n => n === 1 ? '1 year to run' : n + ' years to run';
  const tenure = f => { const t = f.says ? f.says : f.farmed ? ['Farmed in hand', (f.makes > 0 ? 'Your bailiff farms it. About ' + fmt(f.makes) + ' this year' : f.makes < 0 ? 'Your bailiff farms it. A loss of about ' + fmt(-f.makes) + ' this year' : 'Your bailiff farms it, and it pays its wages') + ', wheat being at ' + f.wheat + 's. The stock would sell for ' + fmt(f.stock)] : f.state === 'hand' ? ['In hand', f.makes > 0 ? 'No tenant. Your own man farms it, for about ' + fmt(f.makes) + ' a year' : f.makes < 0 ? 'No tenant. Your own man farms it, at a loss of about ' + fmt(-f.makes) + ' a year' : 'No tenant, and no rent'] : f.waiting ? ['Out of lease', 'Terms to be settled this quarter'] : f.state === 'will' ? (f.corn ? ['From year to year, at a corn rent', 'No lease. The rent follows wheat'] : ['From year to year', 'No lease. The rent moves each Lady Day']) : f.state === 'corn' ? ['On a corn rent to Lady Day ' + f.ends, yrs(f.toRun) + '. The rent follows wheat'] : ['On lease to Lady Day ' + f.ends, yrs(f.toRun) + '. The rent is fixed'];
    return `<p class="tenure ${f.state === 'will' || f.state === 'hand' ? 'loose' : 'fast'}"><b>${esc(t[0])}</b><span>${esc(t[1])}</span></p>`; };
  const leasing = f => { if (LEASING === f.id && f.canLet) return `<div class="leasing"><h4>The Letting of ${esc(f.name)}</h4><div class="prose">${paras(handText(f.id))}</div><div class="choices">${handTerms(f.id).map(c => `<button class="choice" onclick="signHand('${f.id}', ${c.i})" ${c.off ? 'disabled' : ''}><span>${esc(c.label)}</span>${noteOf(c)}</button>`).join('')}</div><button class="quiet" onclick="leaseOff()">${f.farmed ? 'Go on farming it' : 'Keep it in hand'}</button></div>`;
    const terms = LEASING === f.id && typeof leaseTerms === 'function' ? leaseTerms(f.id) : []; if (!terms.length) return '';
    return `<div class="leasing"><h4>A Lease of ${esc(f.name)}</h4><div class="choices">${terms.map(c => `<button class="choice" onclick="signLease('${f.id}', ${c.i})"><span>${esc(c.label)}</span>${noteOf(c)}</button>`).join('')}</div><button class="quiet" onclick="leaseOff()">Leave it from year to year</button></div>`; };
  const said = f => S.leaseSaid && S.leaseSaid.id === f.id && S.leaseSaid.t === S.t && (f.state !== 'hand' || f.farmed) && (f.state !== 'will' || /from year to year/.test(S.leaseSaid.text)) ? `<div class="prose said">${paras(S.leaseSaid.text)}</div>` : '';
  /* The farm's order upon a rule of five steps, from ruinous to high; the red mark is where it stood when he came to it. */
  const orderBar = f => f.cond == null ? '' : `<div class="meter ord${f.condWas != null && f.cond < f.condWas ? ' low' : ''}"><span>Order</span><i><u style="width:${20 * (f.cond + 1)}%"></u>${f.condWas == null ? '' : `<s style="left:${20 * (f.condWas + 1)}%" title="As your uncle left it"></s>`}</i><b>${esc(f.order.replace(/^In /, '').replace(/^./, c => c.toUpperCase()))}</b></div>`;
  const more = f => [f.cond == null ? f.order : '', f.abated ? 'A fifth abated' : '', f.arrears ? fmt(f.arrears) + ' in arrear' : ''].filter(Boolean).join('. ');
  const held = f => { const up = leasing(f);
    return `<details name="lot"${LOT === f.id ? ' open' : ''} ontoggle="if(this.open)LOT='${f.id}';else if(LOT==='${f.id}')LOT=''"><summary><b>${esc(f.name)} <small>${f.farmed ? amt(f.makes, f.makes < 0 ? -1 : 1) + ' this year' : amt(f.rent, 1) + ' a year'}</small></b><span>${f.sellPrice ? `<i class="tag">Sell</i>${sum(f)}` : fmt(f.farmed ? f.makes : f.rent)}</span></summary><div><p>${esc(f.land)}, ${f.acres} acres. ${esc(f.tenant)}.</p>${tenure(f)}${said(f)}${orderBar(f)}${more(f) || f.sellWhy ? `<p class="terms">${more(f) ? esc(more(f)) + '.' : ''}${f.sellWhy ? ` <em>${esc(f.sellWhy)}</em>` : ''}</p>` : ''}${up || `${f.canLevel ? `<p class="lvrow"><span>Rent asked</span>${lv(f)}</p>` : ''}${f.sellPrice ? `<ul class="fx">${f.sellToYou === undefined ? `<li class="pos">+${fmt(f.sellPrice)} if sold</li>` : `${f.sellToYou > 0 ? `<li class="pos">+${fmt(f.sellToYou)} in hand if sold</li>` : f.sellToYou < 0 ? `<li class="neg">−${fmt(-f.sellToYou)} from the purse if sold</li>` : ''}${f.sellToMortgage ? `<li class="pos">+${fmt(f.sellToMortgage)} off the mortgage if sold</li>` : ''}${raised(f) ? '' : '<li>Settled land. The price goes to the trustees</li>'}`}<li class="neg">−${fmt(f.rent)} a year in rent</li></ul>` : ''}
    <span class="acts">${f.canOffer ? `<button class="inkbtn lease" onclick="leaseOn('${f.id}')">Negotiate a lease</button>` : ''}${f.canLet ? `<button class="inkbtn lease" onclick="leaseOn('${f.id}')">${f.farmed ? 'Sell the stock, and let it' : 'Let to a new tenant'}</button>` : ''}${f.sellPrice ? `<button class="inkbtn" onclick="sellFarm('${f.id}')" ${f.canSell ? '' : 'disabled'}>Sell for ${sum(f)}</button>` : ''}</span>
    ${f.evict && f.evict.can ? `<details class="evict"><summary>Notice to quit</summary>${fxList(f.evict.fx)}<button class="inkbtn" onclick="evictTenant('${f.id}')">Serve it</button></details>` : ''}`}</div></details>`; };
  const lot = f => `<details name="lot"><summary><b>${esc(f.name)}</b><span><i class="tag">Buy</i>${amt(f.price, -1)}</span></summary><div><p>${esc(f.land)}, ${f.acres} acres.${f.order ? ' ' + esc(f.order) + '.' : ''}</p>${f.value ? `<ul class="fx"><li class="neg">−${fmt(f.price)} to buy</li><li class="pos">+${fmt(f.value)} a year in rent</li>${f.borrowed ? `<li class="neg">−${fmt(f.interest)} a year in interest</li>` : ''}</ul>` : ''}<p class="terms">${f.down !== undefined ? (f.purse || !f.borrowed ? amt(f.purse, -1) + ' from the purse' : 'Nothing from the purse') + (f.borrowed ? ', ' + amt(f.borrowed, -1) + ' on mortgage' : '') + (f.trust ? ', ' + fmt(f.trust) + ' of the trustees’ money' : '') + '.' + (f.settles ? ' It will be settled land.' : '') : ''}${f.why ? ` <em>${esc(f.why)}</em>` : ''}</p><button class="inkbtn" onclick="buyFarm('${f.id}')" ${f.can ? '' : 'disabled'}>${f.more ? 'Buy on mortgage' : 'Buy it'}</button></div></details>`;
  /* The steward's rule for arrears (src/estate.js, ordersNow): what stands, and a button to send for him. */
  const o = !shut && live && typeof ordersNow === 'function' ? ordersNow() : null;
  const rule = !o || !o.can ? '' : `<p class="terms rule">${o.line ? esc(o.who) + '’s rule for arrears. ' + esc(o.line) + '.' : esc(o.who) + ' has no rule for arrears. Every man who is behind comes up to you.'} ${o.sent ? '<em>He is sent for, and comes up next quarter.</em>' : `<button class="quiet" onclick="ordersAsk()">${o.line ? 'Change the rule' : 'Give him a rule'}</button>`}</p>`;
  /* Peeplee (src/east.js, peepleeRoll) has a page of its own once the Rajah's grant has been read. It is no farm, and is left out of the rental, the acres and the count. Crabbe
     ruled it between Kennet Bottom and Long Barrow when he first entered it; after the hawk it goes last. */
  const pe = live && typeof peepleeRoll === 'function' ? peepleeRoll() : null, rows = list.map(held);
  if (pe) { const ids = list.map(f => f.id), a = ids.indexOf('longbarrow'), b = ids.indexOf('kennet');
    const leaf = `<details name="lot"${LOT === pe.id ? ' open' : ''} ontoggle="if(this.open)LOT='${pe.id}';else if(LOT==='${pe.id}')LOT=''"><summary><b>${esc(pe.name)} <small>${pe.rent ? amt(pe.rent, 1) + ' a year' : esc(pe.small)}</small></b><span><i class="tag">Rent</i>one hawk</span></summary><div><p>${esc(pe.land)}</p><p class="tenure fast"><b>${esc(pe.tenure[0])}</b><span>${esc(pe.tenure[1])}</span></p>${pe.note ? `<p>${esc(pe.note)}</p>` : ''}${pe.fx.length ? `<ul class="fx">${pe.fx.map(([c, t]) => `<li${c ? ` class="${c}"` : ''}>${esc(t)}</li>`).join('')}</ul>` : ''}<p class="terms">The grant, out of the Persian</p><div class="prose said">${paras(pe.grant)}</div><p class="terms"><em>${esc(pe.why)}</em></p></div></details>`;
    rows.splice(pe.between && a >= 0 && b >= 0 && Math.abs(a - b) === 1 ? Math.max(a, b) : rows.length, 0, leaf); }
  if (only) { const f = list.find(x => x.id === only), s = sale.find(x => x.id === only); return `<div class="lots flat">${f ? held(f) : s ? lot(s) : ''}</div>`.replace(/<details name="lot"( open)?/, '<details name="lot" open') + (f ? rule : ''); }
  return `<dl class="bal slim"><div><dt>The rental</dt><dd>${amt(list.reduce((a, f) => a + f.rent, 0), 1)}</dd></div><div><dt>Acres let</dt><dd>${list.reduce((a, f) => a + f.acres, 0).toLocaleString('en-GB')}</dd></div><div><dt>Farms</dt><dd>${list.length}${shut ? '' : ' of 8'}</dd></div></dl>
    ${rule}<div class="lots flat">${rows.join('')}</div>${sale.length ? `<h3 class="orn">To be had</h3><div class="lots">${sale.map(lot).join('')}</div>` : ''}`; }
/* One list serves Ventures and Society: a name and a price, opened one at a time. */
/* What is lately come into the book stands at the head of its list with a mark, and what is ended goes to the foot. */
const isNew = v => v.state === 'open' && typeof lotNew === 'function' && lotNew(v.id), NEWTAG = '<i class="newtag">New</i>', newAttr = id => ` data-new ontoggle="if (this.open) lotSeen('${id}')"`;
const newFirst = list => { const rank = v => isNew(v) ? 0 : v.state === 'ended' ? 2 : 1; return list.map((v, i) => [v, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(x => x[0]); };
function lotsHTML(list, live, begin, end, verb){
  const row = v => v.state === 'ended' ? `<div class="lot done"><b>${esc(v.name)}</b><span>${esc(v.note || 'Ended')}</span></div>`
    : `<details name="lot"${v.off ? ' class="off"' : ''}${isNew(v) ? newAttr(v.id) : ''}><summary><b>${isNew(v) ? NEWTAG : ''}${esc(v.name)}</b><span>${v.state === 'inHand' ? esc(v.held || 'In hand') : v.tag ? esc(v.tag) : v.cost ? amt(v.cost, -1) : fmt(0)}</span></summary><div>${v.line ? `<p class="line">${tinted(v.line)}</p>` : ''}${fxHTML(v) || `<p>${esc(v.well || '')}${v.ill ? ' ' + esc(v.ill) : ''}</p>`}${hazardHTML(v)}${needsHTML(v)}${v.worth ? worthHTML(v) : ''}<p class="terms">${v.worth ? '' : tint(String(v.note || '').replace(/\.$/, ''), -1) + (v.note ? '.' : '')}${v.why && !(v.needs && v.needs.some(n => !n.ok)) ? ` <em>${esc(v.why)}</em>` : ''}${v.endWhy ? ` <em>${esc(v.endWhy)}</em>` : ''}</p>
      ${!live ? '' : v.btns ? `<div class="acts">` + v.btns.map(b => `<button class="inkbtn" onclick="${b.call}" ${b.can ? '' : 'disabled'}>${tint(b.t, b.sign || -1)}</button>`).join('') + (v.state === 'inHand' && v.endLabel ? `<button class="inkbtn" onclick="${end}('${v.id}')" ${v.canEnd ? '' : 'disabled'}>${tint(v.endLabel, 1)}</button>` : '') + `</div>` : v.state === 'inHand' ? (v.endLabel ? `<button class="inkbtn" onclick="${end}('${v.id}')" ${v.canEnd ? '' : 'disabled'}>${tint(v.endLabel, end === 'endSociety' ? 1 : -1)}</button>` : '') : `<button class="inkbtn" onclick="${begin}('${v.id}')" ${v.can ? '' : 'disabled'}>${esc(v.verb || verb)}</button>${v.favour ? `<button class="inkbtn byfav" onclick="favourSociety('${v.id}')">Call in a favour <span class="fav pos" aria-label="A favour">●</span></button>` : ''}`}</div></details>`;
  return `<div class="lots">${newFirst(list).map(row).join('')}</div>`; }
function venturesHTML(){ const live = typeof venturesList === 'function'; return lotsHTML(live ? venturesList() : DRAFT_VENTURES, live, 'beginVenture', 'endVenture', 'Venture it'); }
const DRAFT_SOCIETY = [
  {name: 'A knighthood', cost: 1500, well: 'Sir Thomas, and Lady Merridew.'},
  {name: 'A coach and four, with the arms on the door', cost: 420, well: 'Seen at every door in the county.'},
  {name: 'A house in Bath for the season', cost: 300, well: 'Henrietta among people.'},
  {name: 'A pack of harriers', cost: 260, well: 'Forty gentlemen to breakfast twice a week.'},
  {name: 'A commission for Edmund', cost: 450, well: 'An ensigncy in a marching regiment.'},
  {name: 'The family plate', cost: 600, state: 'inHand', held: 'In the strong room', well: 'It would fetch about six hundred pounds at Rundell’s.'}];
function societyHTML(){ const live = typeof societyList === 'function'; return lotsHTML(live ? societyList().filter(r => !r.house || typeof householdList !== 'function') : DRAFT_SOCIETY, live, 'beginSociety', 'endSociety', 'Pay for it') + raiseHTML(['annuity', 'redeem']); }

/* The Household: the footing the house is kept on, what its people are paid, and what is kept in it. */
/* What lies open on a paper is remembered while the page is up, so that a paper redrawn after a purchase is found as it was left. Nothing of it goes into the save. */
const FOLD = new Set();
function fold(key, cls, head, body){ return `<details class="${cls}"${FOLD.has(key) ? ' open' : ''} ontoggle="FOLD[this.open?'add':'delete']('${key}')"><summary>${head}</summary><div>${body}</div></details>`; }
const part = (key, title, body) => fold(key, 'part', `<h3 class="orn">${title}</h3>`, body);
function householdHTML(){ const h = householdList(), yearly = t => /a year/.test(t), pounds = t => { const m = /^([+−-])£([\d,]+)/.exec(t); return m ? (m[1] === '+' ? 1 : -1) * +m[2].replace(/,/g, '') : 0; };
  const rest = fx => fxList((fx || []).filter(t => !yearly(t) && t !== 'No change')), fig = n => n > 0 ? amt(n, 1) : n < 0 ? amt(n, -1) : fmt(0);
  const whyOf = list => { const y = list.find(l => !l.now && l.why); return y ? `<p class="terms"><em>${tinted(y.why)}</em></p>` : ''; };
  const total = -(h.total === undefined ? h.cost : h.total);
  const est = `<div class="seg n${h.establishment.length}">${h.establishment.map(e => `<button type="button" class="rung${e.now ? ' now' : ''}" onclick="setEstablishment('${e.id}')" ${e.can ? '' : 'disabled'}${e.why ? ` title="${esc(e.why)}"` : ''}><b>${esc(e.name)}</b><span class="yr">${fig(-(e.table === undefined ? e.cost : e.table))}</span>${e.line ? `<small>${tinted(e.line)}</small>` : ''}${e.now ? '' : rest(e.fx)}</button>`).join('')}</div>${whyOf(h.establishment)}`;
  const wages = h.wages.map(w => { const cur = w.levels.find(l => l.now), money = l => pounds((l.fx || []).find(yearly) || '');
    return fold('hh.' + w.id, 'dial' + (w.off ? ' gone' : ''), `<b>${esc(w.name)}${cur ? ` <small>${esc(cur.label)}</small>` : ''}</b><span>${cur ? fig(cur.yearly === undefined ? money(cur) : -cur.yearly) : ''}</span>`, `<div class="seg n3">${w.levels.map(l => `<button type="button" class="rung${l.now ? ' now' : ''}" onclick="setHousehold('${w.id}', '${l.id}')" ${l.can ? '' : 'disabled'} ${l.why ? ` title="${esc(l.why)}"` : ''}><b>${esc(l.label)}</b><span class="yr">${fig(l.yearly === undefined ? money(l) : -l.yearly)}</span><small>${tinted(l.name)}</small>${rest(l.fx)}</button>`).join('')}</div>${whyOf(w.levels)}`); }).join('');
  const lots = h.lots.map(v => { const fx = rest(v.fx), keep = v.keep ? `<small>${fmt(v.keep)} a year to keep</small>` : '';
    const what = `<div class="rung what">${v.line ? `<small>${tinted(v.line)}</small>` : ''}${keep}</div>`;
    const seg = v.state === 'ended' ? `<div class="rung what"><b>${tinted(v.note || 'Sold')}</b></div>`
      : v.state === 'inHand' ? `${what}<button type="button" class="rung" onclick="endSociety('${v.id}')" ${v.canEnd ? '' : 'disabled'}><b>${v.sell ? 'Sell' : 'Give up'}</b>${v.sell ? `<span class="yr">${amt(v.sell, 1)}</span>` : ''}</button>`
      : `${what}<button type="button" class="rung" onclick="beginSociety('${v.id}')" ${v.can ? '' : 'disabled'}${v.why ? ` title="${esc(v.why)}"` : ''}><b>Buy</b><span class="yr">${v.cost ? amt(v.cost, -1) : fmt(0)}</span>${fx}</button>`;
    const tag = v.state === 'ended' ? tinted(v.note || 'Sold') : v.state === 'inHand' ? (v.sell ? `<i class="tag">Sell</i>${amt(v.sell, 1)}` : '<i class="tag">Kept</i>') : `<i class="tag">Buy</i>${v.cost ? amt(v.cost, -1) : fmt(0)}`;
    return fold('hh.' + v.id, 'dial' + (v.state === 'ended' ? ' done' : ''), `<b>${esc(v.name)}</b><span>${tag}</span>`, `<div class="seg n2">${seg}</div>${v.state === 'open' && v.why ? `<p class="terms"><em>${esc(v.why)}</em></p>` : ''}`); }).join('');
  return `<div class="hh"><p class="hhsum"><b>${fig(total)}</b><small>A year</small></p>
    ${part('hh:est', 'The footing of the house', `<div class="lots flat">${est}</div>`)}${part('hh:wages', 'Wages and keep', `<div class="lots flat">${wages}</div>`)}
    ${h.lots.length ? part('hh:kept', 'Kept in the house', `<div class="lots flat">${lots}</div>`) : ''}</div>`; }

const regardScale = c => `<span class="scale ${c.r > 0 ? 'pos' : c.r < 0 ? 'neg' : ''}" role="img" aria-label="Regard ${c.r + 6} of 11">${REGARD.map((_, i) => `<i class="${i <= c.r + 5 ? 'on' : ''}"></i>`).join('')}</span>`;
function peopleHTML(){
  if (WHO && S.chars[WHO] && S.chars[WHO].met) { const c = S.chars[WHO], p = PEOPLE[WHO], full = pic(agedFace(WHO), p.name), notes = c.notes.slice().reverse();
    return `<div class="who${gone(WHO) ? ' late' : ''}">${full ? `<figure class="plate">${full}</figure>` : medal(WHO, true)}<div><h3>${esc(p.name)}</h3><p class="role">${esc(p.role())}</p>
      ${gone(WHO) || p.child ? '' : `<p class="regard"><span class="r r${c.r + 5}">${REGARD[c.r + 5]}</span>${regardScale(c)}</p>`}
      ${p.bio ? `<p class="bio">${esc(typeof p.bio === 'function' ? p.bio() : p.bio)}</p>` : ''}
      ${notes.length ? `<ul class="dealings">${notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : `<p class="role">No dealings entered.</p>`}
      <button class="inkbtn" onclick="showWho('')">All persons</button></div></div>`; }
  return `<ul class="people">${personsList().map(id => { const c = S.chars[id], p = PEOPLE[id];
    const late = gone(id);   // the dead are kept in a black frame, with the manner of their death where the regard was
    return `<li${late ? ' class="late"' : ''}><button onclick="showWho('${id}')">${medal(id)}<span class="pp"><b>${esc(p.name)}</b><small>${esc(p.role())}</small>${late ? '<i class="weeds" aria-hidden="true"></i>' : p.child ? '' : `<span class="r r${c.r + 5}">${REGARD[c.r + 5]}</span>${regardScale(c)}`}</span></button></li>`; }).join('')}</ul>`; }

function chartHTML(){ const W = 300, H = 110, pad = 18, n = LAST_YEAR - FIRST_YEAR + 1, bw = (W - pad) / n; let bars = '';
  const yOf = v => H - 16 - (v / 130) * (H - 28);
  for (let y = FIRST_YEAR; y <= S.year; y++){ const v = PRICES[y], x = pad + (y - FIRST_YEAR) * bw;
    bars += `<rect x="${x.toFixed(1)}" y="${yOf(v).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${(H - 16 - yOf(v)).toFixed(1)}" class="${y === S.year ? 'now' : ''}"><title>${y}: ${v}s. the quarter</title></rect>`; }
  return `<p class="wheat"><b>${PRICES[S.year]}</b>shillings the quarter. ${PRICES[S.year] >= 100 ? 'Famine price.' : PRICES[S.year] >= 80 ? 'Dear.' : PRICES[S.year] >= 65 ? 'Middling.' : 'Cheap. The farmers are in mourning.'}</p>
    <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Price of wheat by year, in shillings the quarter">
    <line x1="${pad}" x2="${W}" y1="${yOf(80)}" y2="${yOf(80)}" class="rule"/><text x="${W}" y="${yOf(80) - 3}" text-anchor="end">80s.</text>
    <line x1="${pad}" x2="${W}" y1="${H - 16}" y2="${H - 16}" class="axis"/>${bars}
    <text x="${pad}" y="${H - 3}">1795</text><text x="${W}" y="${H - 3}" text-anchor="end">1815</text></svg>`; }

function journalHTML(){
  return `${S.journal.length ? `<ol class="daybook">${S.journal.slice(0, 12).map(j => `<li><time>${esc(j.when)}</time><span><b>${esc(j.title)}.</b> ${esc(j.did)}</span></li>`).join('')}</ol>` : '<p class="fine">Nothing entered yet.</p>'}
    ${wipeHTML() ? `<div class="row">${wipeHTML()}</div>` : ''}`; }
/* Giving the estate up: a plain button in the ledger and upon the plan, and a second question before anything is lost. */
const WIPE_ASK = `<button class="wipeask" onclick="askWipe(this)">Abandon the estate</button>`;
const wipeHTML = () => S && S.phase !== 'end' ? `<span class="wipe">${WIPE_ASK}</span>` : '';
function askWipe(b){ b.parentNode.innerHTML = `<span class="sure">Give up Hatherley, and begin again?</span><button class="yes" onclick="wipe()">Give it up</button><button class="no" onclick="keepEstate(this)">Keep it</button>`; }
function keepEstate(b){ b.parentNode.innerHTML = WIPE_ASK; }

/* A reader who comes back, or whose telephone has reloaded the page behind him, is set down where he left off. The opening page is for a new estate only. */
let RESUMED = false;
/* A page that holds more than is seen says so by its fading foot. */
function moreCue(el){ for (const x of el ? [el] : document.querySelectorAll('.page, .page > .sheet')) if (x.classList) x.classList.toggle('more', x.scrollHeight - x.clientHeight - x.scrollTop > 12); }
document.addEventListener('scroll', e => { if (e.target.matches && e.target.matches('.page, .page > .sheet')) moreCue(e.target); }, true);
{ let pending = false; addEventListener('resize', () => { if (pending) return; pending = true; requestAnimationFrame(() => { pending = false; moreCue(); }); }); }
function boot(data){ indexEvents(); if (data && data.S) S = data.S; else { S = load(); RESUMED = !!S; }
  /* A save that will not draw is put by under another name, and the opening shown, so that a bad one cannot shut the reader out for good. */
  try { render(); } catch (err) { if (!RESUMED) throw err; try { localStorage.setItem(SAVE_KEY + '-unreadable', localStorage.getItem(SAVE_KEY)); localStorage.removeItem(SAVE_KEY); } catch (e) {} S = null; RESUMED = false; render(); } }
if (window.claude && window.claude.hot && window.claude.hot.snapshot) { try { window.claude.hot.snapshot(() => ({S})); } catch (err) {} }
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(boot); else boot((window.claude && window.claude.hot && window.claude.hot.data) || {});
