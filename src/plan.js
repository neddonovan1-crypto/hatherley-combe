/* The plan of the estate. Between quarter days the squire is out of the book and on his land: the places on the plan are the menu,
   and whatever happens to him is struck off as a numbered plate. The book (ui.js) is opened on quarter day and at the end. */
let VIEW = 'book', SHEET = '', PLATEUP = false, PROGRESS = -1, PSTEP = '', SEC = '', SECAT = {}, CALLKEY = '', CALLAT = '';
const isBuilt = id => typeof worksList === 'function' && worksList().some(w => w.id === id && w.state === 'done');
const isLive = id => typeof venturesList === 'function' && venturesList().some(v => v.id === id && v.state === 'inHand');
const isKept = id => typeof societyList === 'function' && societyList().some(v => v.id === id && v.state === 'inHand');
const footing = () => typeof establishment === 'function' ? establishment().id : 'plain';
const farmAt = id => (typeof farmsList === 'function' && farmsList().some(f => f.id === id)) || (typeof farmsForSale === 'function' && farmsForSale().some(f => f.id === id));

/* n: the name lettered on the plan. at: where the lettering sits, in hundredths of the sheet. pic: the aquatint shown on the place's paper. */
/* at: where the name is hung, in hundredths of the sheet. by: which side of that point the label lies (a above, b below, l left, r right), so that however long a label grows it grows away from the thing it names. None: it is centred on open ground. */
const PLACES = {
  hall:{n:'Hatherley Hall', at:[55.2, 64], by:'r', pic:() => isBuilt('front') ? 'places/hall-new-front' : 'frontispiece'},
  home:{n:'The Home Farm', at:[64.5, 44], by:'a', pic:() => 'places/estate-office'},
  longbarrow:{n:'Long Barrow', at:[43.5, 28], by:'a', farm:'longbarrow', pic:() => 'places/long-barrow-farm'},
  kennet:{n:'Kennet Bottom', at:[75, 67.9], by:'b', farm:'kennet', pic:() => isBuilt('drain') ? 'places/kennet-bottom-drained' : 'places/kennet-bottom-flood'},
  church:{n:'Church Farm', at:[29.4, 64.5], by:'l', farm:'church', pic:() => 'places/twelve-acres'},
  vestry:{n:'The Church', at:[25, 42], by:'a', pic:() => 'places/church-and-vestry'},
  common:{n:'The Common', at:[22, 32], farm:'commonpiece', pic:() => farmAt('commonpiece') ? 'places/common-piece' : F('enclosed') ? 'places/common-enclosed' : 'places/common'},
  mill:{n:'The Mill', at:[57.5, 72.6], by:'a', pic:() => isBuilt('mill') ? 'places/mill-new' : 'places/mill-old'},
  lane:{n:'Kintbury Lane', at:[8.8, 40.6], by:'a', pic:() => isBuilt('road') ? 'places/kintbury-lane-mended' : 'places/kintbury-lane'},
  copse:{n:'Cuckoo Copse', at:[76.5, 37.2], by:'b', pic:() => 'places/cuckoo-copse'},
  hanger:{n:'Hanger Wood', at:[58, 22.4], by:'a', pic:() => 'places/gallows-piece'},
  down:{n:'The Down', at:[48.6, 11.4], pic:() => 'places/down-beacon'},
  castle:{n:'Cullerne Castle', at:[89, 11.9], by:'b', pic:() => 'places/cullerne-castle'},
  london:{n:'London', at:[74.4, 9], by:'l', pic:() => 'places/london-season'},
  wyvern:{n:'Wyvern', at:[93.6, 45.8], by:'l', under:true, pic:() => 'places/market-place'},
  turnpike:{n:'The London Road', at:[88.8, 31.8], by:'l', pic:() => 'places/milestone'},
  rooksnest:{n:'Rooksnest', at:[66, 31.6], by:'b', farm:'rooksnest', if:() => farmAt('rooksnest'), pic:() => 'places/rooksnest-farm'},
  coldharbour:{n:'Coldharbour', at:[79.3, 25.6], by:'l', farm:'coldharbour', if:() => farmAt('coldharbour'), pic:() => 'places/coldharbour-farm'},
  withymead:{n:'Withy Mead', at:[11.9, 74.5], by:'r', farm:'withymead', if:() => farmAt('withymead'), pic:() => 'places/withy-mead'},
  maddle:{n:'Maddle Farm', at:[18.4, 24.6], by:'r', farm:'maddle', if:() => farmAt('maddle'), pic:() => 'places/maddle-farm'},
  starveall:{n:'Starveall', at:[86, 60], by:'b', farm:'starveall', if:() => farmAt('starveall'), pic:() => 'places/starveall'}
};
/* Every work, venture, undertaking and person belongs to one place. What is not named here is found at the Hall, or for ventures at Wyvern. */
const WORK_AT = {boxclub:'turnpike', drain:'kennet', meadows:'kennet', fourcourse:'home', mill:'mill', cottages:'lane', road:'lane', school:'vestry', oaks:'hanger', timber:'hanger', barns:'church', chalk:'longbarrow', lbfold:'longbarrow', churchhouse:'church', coldyards:'coldharbour', coldclover:'coldharbour', starveburn:'starveall', starvepond:'starveall', cplime:'common', cpcloses:'common', rookdrain:'rooksnest', rookgranary:'rooksnest', withybank:'withymead', withybarn:'withymead', maddlehouse:'maddle', maddlesainfoin:'maddle', homeyards:'home', enclosure:'common', commonpiece:'common', pound:'common', cricket:'common', covenant:'common', vaccine:'vestry', clock:'vestry', lodge:'turnpike', modelfarm:'home', tower:'down', hermitage:'copse', bells:'vestry', churchroof:'vestry', pew:'vestry', monument:'vestry', steam:'home', conservatory:'hall', obelisk:'hall', kitchen:'hall', engine:'vestry', monitors:'vestry', almshouses:'vestry', stables:'hall', telescope:'hall', shop:'vestry', savings:'vestry'};
const VENT_AT = {whiting:'lane', dairy:'church', hops:'coldharbour', limekiln:'starveall', potatoes:'common', cherries:'rooksnest', osiers:'withymead', gallops:'maddle', gravel:'common', sheepfair:'common', warren:'common', plough:'longbarrow', merino:'down', thresher:'home', peat:'kennet', brickkiln:'kennet', dovecote:'hall', poppies:'hall', pines:'hall', sauce:'hall', turnpike:'turnpike', racecourse:'down', telegraph:'down', tithes:'vestry', rectory:'vestry', pews:'vestry', funds:'london', brazil:'london', gaslight:'london', southdown:'down', coach:'turnpike', plait:'lane', papermill:'mill', wharf:'mill', bellinn:'turnpike', barges:'mill', hamburg:'london', remounts:'turnpike', bridge:'mill', tanyard:'wyvern', sailcloth:'wyvern', powderwood:'hanger', colt:'down', cress:'mill', coalbore:'lane', bull:'home', cottage:'mill', troopers:'turnpike'};
const UNDER_AT = {ride:'lane', sessions:'wyvern', town:'london', fishing:'mill', shooting:'hanger', underwood:'hanger'};
const LIVES_AT = {gall:'vestry', oakes:'vestry', cullerne:'castle', pryor:'common', thorne:'longbarrow', vane:'wyvern', hartopp:'wyvern', pinch:'turnpike', dubreuil:'turnpike', purefoy:'wyvern', wray:'london', lyde:'turnpike', peverell:'turnpike'};
const COUNTY_LOTS = new Set(['cup', 'harriers', 'deputy', 'sheriff', 'premiums', 'colonel', 'jubilee', 'rooms']);
const workAt = id => WORK_AT[id] || 'hall', ventAt = id => VENT_AT[id] || 'wyvern', underAt = id => UNDER_AT[id] || 'hall', livesAt = id => PEOPLE[id] && PEOPLE[id].at ? PEOPLE[id].at() : LIVES_AT[id] || 'hall';
/* A board stands at every farm held without a lease, as one stands at a farm for sale; and a farm under lease carries the year it runs to. */
const heldFarm = id => id && typeof farmsList === 'function' ? farmsList().find(f => f.id === id) : null;
const toLet = id => { const f = heldFarm(id); return !!f && f.canOffer; };
const heldAs = id => { const f = heldFarm(id); return !f || f.state === 'will' ? '' : `<small>${f.board ? esc(f.board) : f.farmed ? 'Farmed in hand' : f.state === 'hand' ? 'In hand' : (f.state === 'corn' ? 'Corn rent to ' : 'Lease to ') + f.ends}</small>`; };
/* Where a work is not yet built, or a venture not yet tried, a small roundel of each stands beside the name. */
function toDoAt(){ const w = new Set(), v = new Set(), b = new Set(), c = new Set(), n = new Set(), shut = S.phase === 'end' || S.dead; if (shut) return {w, v, b, c, n};
  const fresh = (x, at) => { if (typeof isNew === 'function' && isNew(x)) n.add(at); };   /* and where a thing lately come into the book has not been looked at, a board */
  if (typeof worksList === 'function') for (const x of worksList()) { fresh(x, workAt(x.id)); if (x.state === 'open' && !x.off) w.add(workAt(x.id)); }
  if (typeof venturesList === 'function') for (const x of venturesList()) { fresh(x, ventAt(x.id)); if (x.state === 'open' && !x.off && !x.notYet) v.add(ventAt(x.id)); }
  if (typeof societyList === 'function') for (const r of societyList()) if (!r.house) fresh(r, COUNTY_LOTS.has(r.id) ? 'wyvern' : 'london');
  /* and the mark of company where London, the county town or the Castle has a piece of consequence not yet paid for */
  if (typeof societyList === 'function') for (const r of societyList()) if (!r.house && r.state === 'open' && !r.off) c.add(COUNTY_LOTS.has(r.id) ? 'wyvern' : 'london');
  if (typeof castleList === 'function' && castleList().lots.some(l => l.state === 'open' && l.cost > 0 && (l.can || S.money < l.cost))) c.add('castle');
  return {w, v, b, c, n}; }
/* The letting paper, held up over the plan when a lease is asked for: the tenant's paper and its woodcut, the terms as its answers, and what was said when one is signed. */
let LETUP = null;
const letTerms = x => x.hand ? handTerms(x.id) : leaseTerms(x.id);
function letUp(id){ const hand = !leaseTerms(id).length && handTerms(id).length > 0; if (!hand && !leaseTerms(id).length) return; LETUP = {id, hand}; LEASING = ''; WHO = ''; drawPlan(); }
function letDown(){ LETUP = null; drawPlan(); }
function letSign(i){ const x = LETUP; if (!x || x.said) return; LETUP = null; let said = null; try { said = x.hand ? letHand(x.id, i) : grantLease(x.id, i); } finally { LETUP = said ? {id:x.id, said, cut:x.cut} : null; drawPlan(); } }
SAY_AT['events/letting-widow'] = [38.2, 40.8]; SAY_AT['events/letting-yard'] = [61.7, 38]; SAY_AT['events/letting-sign'] = [50, 41.5];
function letHTML(){ const f = farm(LETUP.id), title = 'The Letting of ' + f.name, src = LETUP.hand ? 'events/tenantGone-fled' : 'events/' + (LETUP.cut || (LETUP.cut = letCut(f)));
  if (LETUP.said) return `${printHTML(S.plates.length + 1, src, title, quarterDay(), '')}
    <div class="pside"><article class="sheet came"><p class="kicker">${esc(stamp())}</p><div class="prose lead">${paras(LETUP.said)}</div></article>
    <div class="answer"><div class="row"><button class="go" onclick="letDown()"><span>Carry on</span></button></div></div></div>`;
  const terms = letTerms(LETUP), text = LETUP.hand ? handText(LETUP.id) : asLetting(LETUP.id, e => e.text());
  return `${printHTML(S.plates.length + 1, src, title, quarterDay(), sayOf(text))}
    <div class="pside"><article class="sheet"><p class="kicker">${esc(stamp())}</p><div class="prose">${paras(text)}</div></article>
    <div class="answer"><p class="inhand"><span>Your purse <b class="${S.money < 0 ? 'neg' : ''}">${fmt(S.money)}</b></span><span>Outstanding mortgage <b class="neg">${fmt(S.mortgage)}</b></span></p>
    <div class="choices">${terms.map(c => `<button class="choice" onclick="letSign(${c.i})" ${c.off ? 'disabled' : ''}><span>${esc(c.label)}</span>${noteOf(c)}</button>`).join('')}<button class="choice" onclick="letDown()"><span>${LETUP.hand ? (f.hand ? 'Go on farming it.' : 'Keep it in hand.') : 'Leave things as they are.'}</span></button></div></div></div>`; }
const forSale = id => typeof farmsForSale === 'function' && farmsForSale().some(f => f.id === id);
/* Whether a place has any paper to show. A place with none is only lettering on the sheet. */
function placeHas(id){ const p = PLACES[id]; if (id === 'hall' || id === 'wyvern' || id === 'london') return true; if (p.farm && farmAt(p.farm)) return true;
  if (S.phase === 'undertake' && undertakingOptions().some(u => underAt(u.id) === id)) return true;
  if (typeof worksList === 'function' && worksList().some(w => workAt(w.id) === id)) return true;
  if (id === 'hanger' && typeof creditList === 'function' && creditList().some(c => c.id === 'timber')) return true;
  if (typeof venturesList === 'function' && venturesList().some(v => ventAt(v.id) === id)) return true;
  return personsList().some(k => personPlace(k) === id); }
const placeOn = id => { const p = PLACES[id]; return p && (!p.if || p.if()); };
const pane = () => innerWidth <= 1080 || innerWidth < innerHeight;

/* Where the business of the quarter is to be found. A printed notice is posted in the town. A name in the title settles it; then where the caller lives; then the first place named. */
const SIGNS = [[/Kennet/, 'kennet'], [/Long Barrow/, 'longbarrow'], [/Church Farm/, 'church'], [/Starveall/, 'starveall'], [/\bmill(er)?\b/i, 'mill'], [/\bcommon\b|inclosure/i, 'common'], [/copse|poach|\bhares?\b|pheasant|keeper|snare/i, 'copse'],
  [/[Bb]eacon|\bthe Downs?\b|\bDown\b/, 'down'], [/Cullerne Castle|the Castle/, 'castle'], [/vestry|church|vicar|tithe|sermon/i, 'vestry'], [/Wyvern|market|the George|\bbank\b|Sessions|the bench|hustings/i, 'wyvern'],
  [/London|turnpike|\bcoach\b|Bath\b|the mail/i, 'turnpike'], [/cottage|Kintbury|\blane\b/i, 'lane'], [/\bwoods?\b|timber|\boaks?\b/i, 'hanger'], [/home farm|stackyard|\bricks?\b|thresh/i, 'home']];
function eventPlace(e){ const k = S.t + ':' + e.id; if (k === CALLKEY) return CALLAT; CALLKEY = k;
  const hit = t => { for (const [re, at] of SIGNS) if (re.test(t) && placeOn(at)) return at; return ''; };
  if (BILLS.has(e.id)) return CALLAT = 'wyvern';
  const text = e.text(), who = e.who ? e.who() : whoOf(e.title + ' ' + text);
  return CALLAT = hit(e.title) || (who && livesAt(who) !== 'hall' ? livesAt(who) : '') || hit(text.slice(0, 320)) || 'hall'; }

/* ---------- which view is up ---------- */
/* Pictures are sent for before they are wanted, and the last of them kept in hand, so that no frame is shown empty and the sheet is never bare. */
const WARM = new Map();
function warm(list){ for (const u of list) { if (!u || WARM.has(u)) continue; const i = new Image(); i.decoding = 'async'; i.src = u; if (i.decode) i.decode().catch(() => {}); WARM.set(u, i); }
  while (WARM.size > 300) WARM.delete(WARM.keys().next().value); }
const whenIdle = f => (window.requestIdleCallback || (g => setTimeout(g, 200)))(f);
/* While the will is being read: the sheet for the season the game opens in (or was left in), with everything that may stand on it. */
/* Of the pieces, only those that will lie on the sheet are sent for: the kept estate's, or an heir's upon his first day. Every piece ever drawn was a megabyte at the door, most of it never built. */
function warmIntro(){ let q = 0, first = 'events/speen', kept = null; try { kept = load(); if (kept) { q = kept.season; first = ''; } } catch (err) { kept = null; }
  let on = null; const was = S; try { if (kept) S = kept; else newGame('Thomas', 'Merridew', []); on = piecesOn().map(id => pieceAt(id, q)); } catch (err) { on = null; } S = was;
  warm([artURL('plan/' + q), artURL('arms/esquire'), artURL('plan/hand'), artURL('plan/wheel'), artURL('ui/book-leaf'), artURL('ui/seal'), artURL(first)]
    .concat(ICONS ? ['p/' + ICONS.u] : [], on || [], [...ART].filter(a => a.startsWith('plan/s/') || (!on && a.startsWith('plan/f/') && a.includes('-' + q + '.')) || (!ICONS && a.startsWith('icons/'))).map(a => artAt(a)))); }
/* In the quarter: the view of every place on the sheet, the cut of whatever is waiting, and next quarter's sheet. */
function warmQuarter(){ if (!S || S.phase === 'end') return; const q = (S.season + 1) % 4, e = S.phase === 'event' && S.pending && byId(S.pending);
  const cut = e ? eventCut(e) : '';
  warm([artURL(cut), artURL('ui/balloon'), artURL('seasons/' + S.season)].concat(Object.keys(PLACES).filter(placeOn).map(id => artURL(PLACES[id].pic())), [artURL('plan/' + q)],
    piecesOn().map(id => pieceAt(id, q)))); }
function planSync(){ if (!S) { VIEW = 'book'; SHEET = ''; PLATEUP = false; PROGRESS = -1; PSTEP = ''; SEC = ''; SECAT = {}; if (typeof FOLD === 'object') FOLD.clear(); if (typeof RESUMED !== 'undefined') RESUMED = false;   /* a new life is not told that it was left, and does not open at the last one's folds */ const lp = document.getElementById('lastplate'); if (lp) { lp.hidden = true; lp.innerHTML = ''; } document.body.classList.remove('plateup'); whenIdle(warmIntro); return; }
  if (!S.plates) S.plates = [];
  const k = S.t + ':' + S.phase + ':' + S.pending; if (k === PSTEP) return; if (PSTEP && typeof RESUMED !== 'undefined') RESUMED = false; PSTEP = k;
  VIEW = (S.phase === 'ledger' && S.dead) || S.phase === 'end' ? 'book' : 'plan'; PLATEUP = S.phase === 'outcome' || S.phase === 'undone'; PROGRESS = -1;
  if (PLATEUP || VIEW === 'book' || (SHEET === 'season' && S.phase !== 'undertake')) { SHEET = ''; WHO = ''; }
  if (PLATEUP) strike(); }
function shutBook(){ VIEW = 'plan'; WHO = ''; render(); }
function openBook(t){ VIEW = 'book'; SHEET = ''; WHO = ''; TAB = t || 'accounts'; LEAFUP = !t; render(); window.scrollTo({top:0}); }
function goPlace(id){ SHEET = SHEET === id && !WHO ? '' : id; WHO = ''; SEC = SECAT[id] || ''; drawPlan(); if (SHEET && PLACES[id]) showOnPlan(id); }
/* Which section of a place's paper lies open is kept for each place while the page is up. '-' is a paper with every section shut. */
const COMPACT = new Set(['hall', 'castle', 'wyvern', 'london']);
function secTog(k, open){ if (open) SEC = k; else if (SEC === k || !SEC) SEC = '-'; if (SHEET) SECAT[SHEET] = SEC; }
function shutSheet(){ SHEET = ''; WHO = ''; LEASING = ''; drawPlan(); }
function callOn(){ PLATEUP = true; SHEET = ''; WHO = ''; drawPlan(); }
function plateDown(){ PLATEUP = false; drawPlan(); }
function showProgress(i){ PROGRESS = i === undefined ? Math.max(0, S.plates.length - 1) : i; drawPlate(); }
function shutProgress(){ PROGRESS = -1; drawPlate(); }
function showOnPlan(id){ if (!pane()) return; const w = $('landwrap'), l = $('land'), p = PLACES[id]; requestAnimationFrame(() => w.scrollTo({left:l.offsetWidth * p.at[0] / 100 - w.clientWidth / 2, top:l.offsetHeight * p.at[1] / 100 - w.clientHeight / 2, behavior:'smooth'})); }

/* ---------- the plates ---------- */
const eventCut = e => aged((e.art && artURL(e.art()) && e.art()) || (e.cut && artURL('events/' + e.cut()) && 'events/' + e.cut()) || (artURL('events/' + e.id) && 'events/' + e.id) || '');
const placeCut = at => { const p = PLACES[at]; return (p && p.pic && artURL(p.pic()) && p.pic()) || 'seasons/' + S.season; };
/* An outcome is struck off once, with its number, and kept for the Progress. */
function strike(){ const key = S.t + ':' + S.phase + (S.phase === 'undone' ? ':' + (S.rides || 0) : ':' + (S.pending || '')); /* a quarter can hold a second paper, so the paper's own id is part of the key */ if (S.plates.length && S.plates[S.plates.length - 1].key === key) return;
  const o = S.outcome, j = S.journal[0] || {}, under = S.phase === 'undone';
  const src = under ? (o.cut && artURL('undertakings/' + o.cut) ? aged('undertakings/' + o.cut) : placeCut('hall')) : (S.plateCut || placeCut('hall'));
  S.plates.push({key, title:o.title, src, did:j.did || '', pub:quarterDay(), say:!under && (byId(S.pending) || {}).say !== undefined ? '' : sayOf(o.text)}); delete S.plateCut; save(); }   /* a paper that names its own balloon has a cut whose speaker is not the one who answers */
const imprint = pub => `Publish’d as the Act directs, ${esc(pub)}`;
/* The words in the balloon are the first thing in the text that is said aloud, or the opening of a letter. Nothing is written for it: every quotation is tried in its order, and the first that passes is taken.
   Not spoken, and passed over: a quotation that begins with a small letter; print in capitals; a line of account, a note of hand or a Gazette return; a signature, or a letter's place and day (the balloon begins at the salutation);
   a salutation with nothing after it; a word or title set down in the middle of the narrator's sentence, unless somebody is said to say it; and what stands upon a card, a ticket, a slate, a door-plate or a printed sheet, unless it says I or you. A note or a letter brought in by a colon speaks as a letter does.
   A sentence broken by "says he" is joined again. A quotation over 96 letters is cut to its first sentence, or to its first whole clause; failing both, the next is tried. A word or two is kept back, and used only if nothing longer is said. */
const SAY_VERB = '\\b(sa(id|ys?|ying)|cr(y|ies|ied|ying)|asks?|asked|repl(y|ies|ied)|answer(s|ed)?|observe[sd]?|shout(s|ed)?|whispers?|roar(s|ed)?|bawl(s|ed)?|adds?|repeat(s|ed)?|reads? (it|them) to|preach(es|ed)?|tells?|told|remark(s|ed)?|mutter(s|ed)?|announce[sd]?|declare[sd]?|enquire[sd]?|inquire[sd]?|calls? out|goes on|went on|continue[sd]?)\\b[^.!?“”]{0,24}',
  SAY_NOT = /\b[A-Z]{4,}\b|£|\b\d+\s?(s|d|l|min)\b|\b(Recd|Paid|Do|Sundries)\.|^(I promise to pay|Killed|Wounded|To (?!.*\b(I|me|my|you|your|we|us|our)\b))\b/, SAY_SIGN = /(^|\s)(([A-Z]\. ?){1,2}[A-Z][A-Za-z]*\.?|[A-Z]\. ?[A-Z]\.)$/,
  SAY_DATE = /^[^.!?]*(day( night| morning| evening)?|\d|January|February|March|April|May|June|July|August|September|October|November|December)( 1[78]\d\d)?\.?$/, SAY_AUX = /\b(I|me|my|you|your|we|us|our|is|are|was|were|has|have|had|shall|will)\b/i, SAY_I = /\b(I|me|my|you|your|we|us|our)\b/i,
  SAY_PRINT = /\b(print(s|ed)?|card|ticket|plate|board|writing|signs|column|chalk(ed)?|headed|slate|margin|lid)\b[^.!?\n]*[.!?:]\s$/, SAY_SAID = RegExp(SAY_VERB + '([^.!?“”]{0,26}:\\s)?$'), SAY_SAYS = RegExp('^[^.!?“”]{0,12}' + SAY_VERB),
  SAY_CLAUSE = /^((?!(If|Unless|Though|Although|Whereas|When|While|Until|Because|Since|As|That|Having|Being|Should|Were|Had)\b)(?:(?!, (if|unless|though|although|whereas|when|while|until|because|since|as)\b).){28,95}?)(;|:|, (?=(who|which) |(and|but|for|yet|so) (I|you|he|she|we|they|it|there|the|my|your|his|her|our|their|this|that|these|those|an?|no|nobody|nothing)\b))/;
/* One quotation, with what the narrator says before it and after: the words for the balloon, or nothing. */
function sayWords(q, pre, post){ q = q.trim().replace(/^[^.!?\n]{2,34}\.\s+(?=(My dear|Dear|Sir,|Madam,))/, '');
  const head = /^([^.!?\n]{2,60}[.!?])\s+“?([^]+)$/.exec(q); if (head && SAY_DATE.test(head[1]) && !SAY_AUX.test(head[1])) q = head[2];
  q = q.split(/\s*\n|“/)[0].trim(); const sig = SAY_SIGN.exec(q); if (sig && !/\s\S+\s/.test(q = q.slice(0, sig.index).trim())) return '';
  const said = SAY_SAID.test(pre) || SAY_SAYS.test(post), own = /(^|[.!?]”?\s+|\b(note|letter|answers?|writes)\b[^.!?“”]*:\s)$/.test(pre), words = q.split(/\s+/).length;
  if (!/[.!?,;…]$/.test(q) && !((said || own) && words > 1) || !/^[‘’(]?[A-Z]/.test(q) || SAY_NOT.test(q.slice(0, 96))) return '';
  if (!said && !SAY_I.test(q) && (!own || SAY_PRINT.test(pre))) return '';
  const first = q, on = /,$/.test(q) && /^[^“”.!?]{2,48}[,;] “([^”]*)”/.exec(post);
  if (on) q = q.replace(/,$/, /^(is|are|was|were|has|have|had|will|shall|would|should|must|may|can|could|does|did)\b/.test(on[1]) ? '' : ',') + ' ' + on[1].trim();
  else if (/^(My dear(est)?|Dear(est)?|Sir|Madam)\b[^.!?]*$/.test(q) && words < 5 && !said) return '';
  if (q.length > 96) { const cut = /^(.{12,96}?[.!?])(\s|$)/.exec(q) || SAY_CLAUSE.exec(q); if (!cut && !(on && first.split(/\s+/).length > 3)) return ''; q = cut ? cut[1] : first; }
  if (q.length < 3 || SAY_NOT.test(q) || (SAY_DATE.test(q) && !SAY_AUX.test(q))) return '';
  return q.replace(/[,;:]$/, '').replace(/[^.!?…]$/, '$&.'); }
function sayOf(text){ const t = String(text || '').replace(/<[^>]+>/g, ''), re = /“([^”]+)”/g; let m, short = '';
  while ((m = re.exec(t))) { const s = sayWords(m[1], t.slice(Math.max(0, m.index - 90), m.index), t.slice(re.lastIndex, re.lastIndex + 400)); if (s.length > 7) return s; short = short || s; }
  return short; }
/* The balloon hangs in whatever empty sky, wall or foliage lies nearest the speaker, and its tail runs to the mouth. SAY_AT holds where the mouth is on each cut,
   in hundredths; a cut with nobody on it gets no balloon. SAY_ROOM holds how much is drawn in each of 24 by 16 squares of the cut, from 0 for bare sky to 7 for a face. */
const ROOM_W = 24, ROOM_H = 16, ROOM_ABC = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_', ROOM_COST = [0, 1, 2, 4, 7, 14, 45, 200];
function roomOf(src){ const s = typeof SAY_ROOM === 'object' && SAY_ROOM[bareCut(src)] || '', g = new Uint8Array(ROOM_W * ROOM_H);
  for (let i = 0; i < s.length && 2 * i + 1 < g.length; i++) { const v = Math.max(0, ROOM_ABC.indexOf(s[i])); g[2 * i] = v >> 3; g[2 * i + 1] = v & 7; } return g; }
function balloonHTML(src, say){ const at = say && ART.has('ui/balloon.png') && typeof SAY_AT === 'object' ? SAY_AT[bareCut(src)] : null; if (!at) return '';
  const k = 497 / 900 * 1.5, want = Math.max(30, Math.min(48, 26 + say.length * .24)), w = Math.max(25, Math.min(want, Math.max(38, (at[1] - 3) / k)));
  return `<q class="balloon" data-src="${esc(src)}" data-w="${w.toFixed(1)}"><b><span><i>${esc(say)}</i></span></b><svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><path/></svg></q>`; }
/* Where a balloon bw by bh (hundredths of the cut) does least harm: it must cover no face, should cover as little drawing as it can, and should not stray far from the mouth, nor hang below it. */
function balloonSeat(g, mx, my, bw, bh){ let best = null;
  const lv = (x, y) => x < 0 || y < 0 || x >= 100 || y >= 100 ? 0 : g[Math.floor(y / 100 * ROOM_H) * ROOM_W + Math.floor(x / 100 * ROOM_W)], at = (x, y) => ROOM_COST[lv(x, y)];
  for (let y = 1; y <= 99 - bh; y += 1.5) for (let x = 1; x <= 99 - bw; x += 1) { const cx = x + bw / 2, cy = y + bh / 2; let c = 0, n = 0, faces = 0;
    for (let j = 0; j < 7; j++) for (let i = 0; i < 11; i++) { const u = (i + .5) / 11 * 2 - 1, v = (j + .5) / 7 * 2 - 1; if (Math.abs(u) ** 3 + Math.abs(v) ** 3 > 1.08) continue;
      const px = cx + u * bw / 2, py = cy + v * bh / 2, hx = px - mx, hy = (py - my + 5) / 1.5; n++; if (lv(px, py) === 7) faces++; c += at(px, py) + (hx * hx + hy * hy < 42 ? 150 : 0); }
    c = c / n + faces * 60; if (c >= (best ? best.c : 1e9)) continue;
    const nx = clamp(mx, x + bw * .2, x + bw * .8), ny = clamp(my, y + bh * .25, y + bh * .75), d = Math.hypot(nx - mx, (ny - my) / 1.5) - Math.min(bw * .2, bh / 6);
    c += .22 * Math.max(0, d - 8) + (d < 3 ? 40 : 0) + Math.max(0, cy - my) * 1.2 + (y > my ? 10 : 0);
    for (let t = .4; t < .95; t += .15) c += .05 * at(mx + (nx - mx) * t, my + (ny - my) * t);
    if (!best || c < best.c) best = {x, y, c}; }
  return best || {x:1, y:1, c:1e9}; }
/* The tail: a horn from the edge of the balloon to just short of the mouth, in the 300 by 200 of the cut. */
function balloonTail(mx, my, x, y, bw, bh){ const M = [mx * 3, my * 2], C = [(x + bw / 2) * 3, (y + bh / 2) * 2], a = bw * 1.5, b = bh, out = p => Math.abs((p[0] - C[0]) / a) ** 3 + Math.abs((p[1] - C[1]) / b) ** 3 > 1;
  const P = [clamp(M[0], C[0] - a * .55, C[0] + a * .55), clamp(M[1], C[1] - b * .5, C[1] + b * .5)], on = t => [P[0] + (M[0] - P[0]) * t, P[1] + (M[1] - P[1]) * t]; if (!out(M)) return '';
  let lo = 0, hi = 1; for (let n = 0; n < 14; n++) { const m = (lo + hi) / 2; if (out(on(m))) hi = m; else lo = m; }
  /* the root of the horn is drawn back into the balloon until both its corners lie under the paper, or a tail that leaves at a slant shows one corner in the air */
  const deep = p => Math.abs((p[0] - C[0]) / a) ** 3 + Math.abs((p[1] - C[1]) / b) ** 3 < .66; let B, L, u, nrm, hw;
  for (let k = .86; k > .05; k -= .06) { B = on(lo * k); L = Math.hypot(M[0] - B[0], M[1] - B[1]); if (L < 4) return ''; u = [(M[0] - B[0]) / L, (M[1] - B[1]) / L]; nrm = [-u[1], u[0]]; hw = clamp(Math.hypot(M[0] - on(lo)[0], M[1] - on(lo)[1]) * .13 + 1, 3, 6);
    if (k < .45) hw = Math.min(hw, 2.4); if (deep([B[0] + nrm[0] * hw, B[1] + nrm[1] * hw]) && deep([B[0] - nrm[0] * hw, B[1] - nrm[1] * hw])) break; }
  const T = [M[0] - u[0] * Math.min(3, L * .15), M[1] - u[1] * Math.min(3, L * .15)], sway = L * .13 * (M[0] < C[0] ? 1 : -1);
  const mid = [(B[0] + T[0]) / 2 + nrm[0] * sway, (B[1] + T[1]) / 2 + nrm[1] * sway], pt = (p, k) => (p[0] + nrm[0] * k).toFixed(1) + ' ' + (p[1] + nrm[1] * k).toFixed(1);
  return `M${pt(B, hw)}Q${pt(mid, hw * .5)} ${pt(T, 0)}Q${pt(mid, -hw * .5)} ${pt(B, -hw)}`; }
/* The words keep the size they had in the old balloon, which was as large as it would hold; the balloon is then drawn close about them, in whichever of two or three shapes finds the clearest seat. */
function fitBalloons(){ for (const q of document.querySelectorAll('.balloon')) { const b = q.firstElementChild, box = b.firstElementChild, t = box.firstElementChild, CW = q.clientWidth, CH = q.clientHeight, at = SAY_AT[q.dataset.src]; if (!CW || !CH || !at) continue;
    const w0 = q.dataset.w / 100 * CW, W = Math.round(w0 * .75), H = w0 * 497 / 900 * .64, sc = q.getBoundingClientRect().width / CW || 1;
    b.style.cssText = 'left:0;top:0;visibility:hidden'; box.style.width = W + 'px';
    let lo = 5, hi = Math.max(6, H / 1.6); for (let n = 0; n < 9; n++) { const m = (lo + hi) / 2; t.style.fontSize = m + 'px'; if (t.offsetHeight <= H && t.scrollWidth <= W) lo = m; else hi = m; }
    const F = .93 * lo, g = roomOf(q.dataset.src), R = document.createRange(); t.style.fontSize = F + 'px'; let best = null;
    for (const [i, s] of [1, 1.45, 2].entries()) { const w = Math.min(W * s, CW * .6); box.style.width = w + 'px'; R.selectNodeContents(t); let l = 1e9, r = -1e9; for (const c of R.getClientRects()) { l = Math.min(l, c.left); r = Math.max(r, c.right); }
      const th = t.offsetHeight; if (i && th > best.last - 1) continue;
      let pw = (r - l) / sc / .78 + F * .5, ph = th / .7; if (pw > ph * 3.6) ph = pw / 3.6; if (pw < ph * 1.3) pw = ph * 1.3;
      const bw = pw / CW * 100, bh = ph / CH * 100, seat = balloonSeat(g, at[0], at[1], bw, bh); if (!best || seat.c + i * .6 < best.c) best = {...seat, c:seat.c + i * .6, bw, bh, w}; best.last = th; }
    b.style.cssText = `left:${best.x.toFixed(1)}%;top:${best.y.toFixed(1)}%;width:${best.bw.toFixed(2)}%;height:${best.bh.toFixed(2)}%;visibility:visible`; box.style.width = (best.w / (best.bw / 100 * CW) * 100).toFixed(1) + '%';
    /* kept as a share of the cut's breadth, so that it holds when the window is resized */
    t.style.fontSize = (F / CW * 100).toFixed(3) + 'cqw'; /* The horn is filled over the balloon's edge, so that the two are one piece of paper; and its outline is masked by the balloon itself, so that the line stops where the balloon's own line begins. */
    const d = balloonTail(at[0], at[1], best.x, best.y, best.bw, best.bh), n = ++TAILS, box3 = `x="${(best.x * 3).toFixed(1)}" y="${(best.y * 2).toFixed(1)}" width="${(best.bw * 3).toFixed(1)}" height="${(best.bh * 2).toFixed(1)}"`;
    q.lastElementChild.innerHTML = d ? `<defs><filter id="tk${n}"><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/></filter><mask id="tm${n}" maskUnits="userSpaceOnUse" x="-60" y="-60" width="420" height="320"><rect x="-60" y="-60" width="420" height="320" fill="#fff"/><image href="${artAt('ui/balloon.png')}" ${box3} preserveAspectRatio="none" filter="url(#tk${n})"/></mask></defs><path class="tf" d="${d}"/><path class="tl" d="${d}" mask="url(#tm${n})"/>` : ''; } }
let TAILS = 0;
{ let pending = false; addEventListener('resize', () => { if (pending) return; pending = true; requestAnimationFrame(() => { pending = false; fitBalloons(); }); }); } /* the italic is fetched when first set, and is broader than what stood in for it */
if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => requestAnimationFrame(fitBalloons));
function printHTML(n, src, title, pub, say){ if (!pic(src, title) && pic(bareCut(src), title)) src = bareCut(src);   // an old book may name an aged drawing that has since been withdrawn: it has the plain cut
  const cut = pic(src, title); return `<figure class="print"><div class="mark"><span class="pn">Plate ${n}</span><div class="cutwrap${cut ? '' : ' nocut'}">${cut}${cut ? balloonHTML(src, say) : ''}</div><figcaption><b>${esc(title)}</b><small>${imprint(pub)}</small></figcaption></div></figure>`; }
function plateViewHTML(){
  if (S.phase === 'event') { const e = byId(S.pending), bill = BILLS.has(e.id), text = e.text(), who = bill ? null : e.who ? e.who() : whoOf(e.title + ' ' + text), cs = e.choices.filter(c => !c.if || c.if());
    const src = eventCut(e) || placeCut(eventPlace(e)); S.plateCut = src;
    return `${printHTML(S.plates.length + 1, src, e.title, quarterDay(), e.say === undefined ? sayOf(text) : typeof e.say === 'function' ? e.say(sayOf(text)) : e.say)}
      <div class="pside"><article class="sheet${bill ? ' bill' : ''}">${who ? `<div class="from">${medal(who)}<p class="kicker">${esc(stamp())}. ${esc(PEOPLE[who].name)}</p></div>` : `<p class="kicker">${esc(stamp())}</p>`}<div class="prose">${paras(text)}</div></article>
      <div class="answer"><p class="inhand"><span>Your purse <b class="${S.money < 0 ? 'neg' : ''}">${fmt(S.money)}</b></span><span>Outstanding mortgage <b class="neg">${fmt(S.mortgage)}</b></span><button class="quiet" onclick="plateDown()">Look over the plan</button></p>
      <div class="choices">${dealt(e, cs.length).sort((a, b) => !!cs[a].fav - !!cs[b].fav).map(i => `<button class="choice" onclick="choose(${i})"><span>${esc(lab(cs[i]))}</span>${noteOf(cs[i])}</button>`).join('')}</div></div></div>`; }
/* The answers to a paper are printed in an order dealt afresh for each paper and each quarter, the same every time that quarter is drawn again; so that no place upon the sheet is the safe one.
   A paper whose answers must keep the order they were written in carries keep:true. */
function dealt(e, n){ const o = Array.from({length:n}, (_, i) => i); if (e.keep) return o; let h = S.t * 7919 + 17; for (const ch of e.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [o[i], o[j]] = [o[j], o[i]]; } return o; }
  const o = S.outcome, p = S.plates[S.plates.length - 1] || {src:placeCut('hall'), pub:quarterDay()};
  return `${printHTML(S.plates.length, p.src, o.title, p.pub, p.say)}
    <div class="pside"><article class="sheet came"><p class="kicker">${esc(stamp())}</p><div class="prose lead">${paras(o.text)}</div>
      ${o.d.length ? `<ul class="deltas">${o.d.map(([t, up]) => `<li class="${up === null ? 'of' : up ? 'up' : 'down'}">${esc(t)}</li>`).join('')}</ul>` : ''}</article>
    <div class="answer"><div class="row"><button class="go" onclick="next()"><span>${S.dead ? 'And then' : S.phase === 'undone' && ridesLeft() <= 0 ? (S.t === 83 ? 'Close the books' : 'Turn the page') : 'Carry on'}</span></button></div></div></div>`; }
/* The Progress: every plate struck so far, a dozen to the leaf, and any one of them taken up to look at. */
function progressHTML(){ const P = S.plates, i = Math.max(0, Math.min(P.length - 1, PROGRESS)), per = 8, leaf = Math.floor(i / per), from = leaf * per, leaves = Math.ceil(P.length / per), p = P[i];
  if (!p) return `<div class="progress"><h2>The Progress</h2><p class="fine">No plate is struck yet.</p><button class="inkbtn" onclick="shutProgress()">Put them away</button></div>`;
  return `<div class="progress">${printHTML(i + 1, p.src, p.title, p.pub, p.say)}
    <div class="pside"><h2>${esc((typeof titled === 'function' && titled() ? 'Sir ' : '') + S.name)}, His Progress</h2><p class="did">${esc(p.did)}</p>
      <div class="thumbs">${P.slice(from, from + per).map((q, k) => `<button aria-pressed="${from + k === i}" onclick="showProgress(${from + k})">${pic(q.src, q.title)}<span>${from + k + 1}</span></button>`).join('')}</div>
      <p class="leafs">${leaves > 1 ? `<button class="quiet" onclick="showProgress(${Math.max(0, from - per)})" ${leaf ? '' : 'disabled'}>Earlier</button><span>${from + 1} to ${Math.min(P.length, from + per)} of ${P.length}</span><button class="quiet" onclick="showProgress(${Math.min(P.length - 1, from + per)})" ${leaf < leaves - 1 ? '' : 'disabled'}>Later</button>` : `<span>${P.length} of 84</span>`}</p>
      <button class="inkbtn" onclick="shutProgress()">Put them away</button></div></div>`; }
/* A plate longer than the glass says so: the foot of the screen darkens and carries a mark while there is more below, answers included. A phone shows the cut first and the choices after it. */
function plateMore(){ const el = $('plate'); if (el) document.body.classList.toggle('platemore', !el.hidden && el.scrollHeight - el.clientHeight - el.scrollTop > 24); }
document.addEventListener('scroll', e => { if (e.target && e.target.id === 'plate') plateMore(); }, true);
addEventListener('resize', () => requestAnimationFrame(plateMore));
document.addEventListener('load', e => { if (e.target && e.target.closest && e.target.closest('#plate')) plateMore(); }, true);
function drawPlate(){ requestAnimationFrame(plateMore); if (LETUP && (!S || VIEW !== 'plan' || PROGRESS >= 0 || !farm(LETUP.id) || !(LETUP.said || letTerms(LETUP).length))) LETUP = null;
  const el = $('plate'), up = S && (PROGRESS >= 0 || LETUP || (VIEW === 'plan' && PLATEUP && S.phase !== 'undertake'));
  el.hidden = !up; document.body.classList.toggle('plateup', !!up); if (!up) { el.innerHTML = ''; return; }
  const key = PROGRESS >= 0 ? 'p' : LETUP ? 'let' + LETUP.id + (LETUP.said ? 1 : 0) : PSTEP;
  el.className = PROGRESS >= 0 ? 'gallery' : LETUP ? (LETUP.said ? 'tells' : 'asks') : S.phase === 'event' ? 'asks' : 'tells';
  el.innerHTML = `<div class="pcard">${PROGRESS >= 0 ? progressHTML() : LETUP ? letHTML() : plateViewHTML()}</div>`; fitBalloons();
  if (el.dataset.key !== key) { el.dataset.key = key; el.scrollTop = 0; const s = el.querySelector('.pside'); if (s) s.scrollTop = 0; const b = el.querySelector('.choice, .go'); if (b) b.focus({preventScroll:true}); } }

/* ---------- the sheet of the plan ---------- */
/* The pieces drawn on over the base sheet: what has been built, what is ventured, how the house is kept, and the soldiers in war time. */
function piecesOn(){ const on = [], y = S.year, est = footing();
  on.push('london');
  if (F('enclosed')) on.push('common');
  for (const id of ['drain', 'fourcourse', 'mill', 'cottages', 'school', 'road', 'pinery', 'oaks', 'icehouse', 'meadows', 'barns', 'chalk']) if (isBuilt(id)) on.push(id);
  for (const id of ['plough', 'merino', 'peat', 'thresher', 'brickkiln', 'malthouse', 'turnpike', 'racecourse', 'telegraph']) if (isLive(id)) on.push(id);
  for (const id of ['lbfold', 'churchhouse', 'coldyards', 'coldclover', 'starvepond', 'rookgranary', 'withybank', 'withybarn', 'maddlesainfoin', 'cricket']) if (isBuilt(id)) on.push(id);
  for (const id of ['hops', 'limekiln', 'cherries', 'osiers', 'gravel', 'sheepfair', 'warren']) if (isLive(id)) on.push(id);
  if (isBuilt('pound') && !F('enclosed')) on.push('pound');
  for (const id of ['rookdrain', 'starveburn', 'homeyards']) if (isBuilt(id)) on.push(id);
  for (const id of ['gallops', 'dairy']) if (isLive(id)) on.push(id);
  if (F('enclosed')) { for (const id of ['cplime', 'cpcloses']) if (isBuilt(id)) on.push(id); if (isLive('potatoes')) on.push('potatoes'); }
  for (const id of ['maddle', 'withymead', 'starveall']) if (farmAt(id)) on.push('farm-' + id);
  if (isLive('merino')) on.push('sheepwalk');
  if (isKept('hunters')) on.push('paddock'); if (isKept('harriers')) on.push('kennels');
  if (est === 'splendid') on.push(isBuilt('front') ? 'parterre' : 'parterre-old'); if (isKept('chariot') || est === 'handsome' || est === 'splendid') on.push(isBuilt('front') ? 'carriage' : 'carriage-old');
  /* the later years (PR 61) */
  for (const id of ['clock', 'tower', 'hermitage', 'modelfarm', 'park', 'lodge']) if (isBuilt(id)) on.push(id);
  if (isBuilt('modelfarm') && isBuilt('steam')) on.push('steam'); if (isBuilt('park') && isBuilt('obelisk')) on.push('obelisk');
  for (const id of ['papermill', 'wharf', 'bridge', 'bellinn', 'whiting']) if (isLive(id)) on.push(id);
  if (isLive('wharf') && isLive('barges')) on.push('barges');
  /* the lots of 1803 to 1815 */
  for (const id of ['kitchen', 'almshouses', 'engine', 'stables']) if (isBuilt(id)) on.push(id);
  for (const id of ['coalbore', 'cottage', 'cress']) if (isLive(id)) on.push(id);
  if (y < 1802 || (y >= 1803 && y <= 1813) || (y === 1815 && S.season < 2)) on.push('camp');
  if (F('volunteers') && !F('enclosed')) on.push('butts');
  /* The Hall is one drawing for each state of the house: brick or stone, and each of those plain, with the new wing, or with the wing and its conservatory. */
  on.push((isBuilt('front') ? 'hall-front' : 'hall-old') + (!isBuilt('wing') ? '' : isBuilt('conservatory') ? '-cons' : '-wing')); const lay = Object.keys(PLAN_BOX); on.sort((a, b) => lay.indexOf(a) - lay.indexOf(b));
  /* The winged Hall is drawn with a breadth of bare ground at its end, where the old yard wall was taken down. Laid over the Home Farm it half rubbed out whatever had been built there;
     so beside a wing the threshing barn, the model farm and its engine are laid after the Hall, and where there is a conservatory the model farm is the drawing that leaves room for it
     (tools/hall/farm.py). The new yards stand on the conservatory's own ground: they are laid after the wing, and give way to the glass. */
  if (isBuilt('wing')) { const cons = isBuilt('conservatory'), late = on.filter(id => id === 'thresher' || id === 'modelfarm' || id === 'steam' || (id === 'homeyards' && !cons));
    if (late.length) { const rest = on.filter(id => !late.includes(id)); rest.splice(rest.findIndex(id => id.startsWith('hall-')) + 1, 0, ...late.map(id => id === 'modelfarm' && cons ? 'modelfarm-cons' : id)); return rest; } }
  return on; }
function pieceAt(id, q){ for (const p of ['plan/f/' + id + '-' + q, 'plan/f/' + id, 'plan/' + id + '-' + q, 'plan/' + id.replace('hall-', '') + '-' + q]) { const u = artURL(p); if (u) return u; } return ''; }
const pieceURL = id => pieceAt(id, S.season);
const armsOf = () => isKept('baronet') ? 'baronet' : isKept('knight') ? 'knight' : 'esquire';
/* The sheet is laid in three layers, each redrawn only when its own contents change, so that the moving things do not start again at every touch. */
const CALM = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
function landArtHTML(){ const q = S.season;
  const pieces = piecesOn().map(id => { const u = pieceURL(id), b = PLAN_BOX[id]; return u && b ? `<img class="piece p-${id}" src="${u}" alt="" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%">` : ''; }).join('');
  return `<img class="base" src="${artURL('plan/' + q)}" alt="A plan of the manor of Hatherley Combe" draggable="false">${pieces}`; }
/* What stands still or drifts. The beasts and the carriages are in stock.js. s: the drawing. at: where its feet stand. w: its breadth in hundredths of the sheet. go: how it moves. */
const BEASTS = [
  {s:'shepherd', at:[23, 27.4], w:2, on:() => openCommon()},
  {s:'boat', at:[73, 86], w:3.7, go:'drift', on:() => S.season < 3}
];
const openCommon = () => !F('enclosed') && !farmAt('commonpiece');
function landMotHTML(){ const calm = CALM();
  /* Two small loops: the rooks over the park, who leave when the new front goes up, and the smoke of the Hall chimneys. Each is a sheet of inked frames the stylesheet steps through
     (tools/plan/loops.py). They were films laid on in multiply, and a film that lost its blend for a moment showed its whole white box over the Hall. */
  const moving = calm ? '' : ['smoke'].concat(isBuilt('front') ? [] : ['rooks']).map(id => { const b = PLAN_BOX[id]; return b && ART.has('plan/' + id + '-loop.webp') ? `<i class="mot" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%;background-image:url(${artAt('plan/' + id + '-loop.webp')})"></i>` : ''; }).join('');
  /* The mill wheel is a drawing turned by the page, laid over the wheel on the sheet. The new mill has its own wheel in another place, so it stops. */
  const wheel = ART.has('plan/wheel.webp') && !isBuilt('mill') ? `<i class="wheel${calm ? ' calm' : ''}"><img src="${artAt('plan/wheel.webp')}" alt=""></i>` : '';
  const beasts = BEASTS.map(b => (b.on && !b.on()) || !ART.has('plan/s/' + b.s + '.webp') ? '' : `<img class="beast${b.go && !calm ? ' ' + b.go : ''}" src="${artAt('plan/s/' + b.s + '.webp')}" alt="" style="left:${b.at[0]}%;top:${b.at[1]}%;width:${b.w}%">`).join('') + stockHTML(calm);
  return wheel + beasts + moving; }
function landLblHTML(){
  const arms = artURL('arms/' + armsOf());
  const caller = S.phase === 'event' && !PLATEUP ? eventPlace(byId(S.pending)) : '';
  const free = S.phase === 'undertake' ? new Set(undertakingOptions().map(u => underAt(u.id))) : new Set();
  const todo = toDoAt();
  const by = p => p.by ? ' by-' + p.by : '';
  const labels = Object.keys(PLACES).filter(placeOn).map(id => { const p = PLACES[id];
    if (caller !== id && !placeHas(id)) return `<span class="lbl mute${by(p)}" data-k="${id}" style="left:${p.at[0]}%;top:${p.at[1]}%"><span>${esc(p.n)}</span></span>`;
    return `<button class="lbl tag${by(p)}${SHEET === id ? ' on' : ''}${caller === id ? ' called' : ''}" data-k="${id}" style="left:${p.at[0]}%;top:${p.at[1]}%" ${caller === id ? 'onclick="callOn()"' : `onclick="goPlace('${id}')"`}>${caller === id ? `<i class="fist${p.at[1] < 18 || p.by === 'b' || p.under ? ' under' : ''}"><img src="${artAt('plan/hand.webp')}" alt="You are wanted here"></i>` : free.has(id) ? `<i class="stir">${pic('icons/ride', '')}</i>` : ''}${p.farm && forSale(p.farm) ? '<em>For sale</em>' : p.farm && toLet(p.farm) && !((S.farms.find(f => f.id === p.farm) || {}).lease || {}).corn && caller !== id ? '<em class="let">Negotiate lease</em>' : p.farm && (heldFarm(p.farm) || {}).canLet && caller !== id ? '<em class="let">To let</em>' : todo.n.has(id) && caller !== id ? '<em class="new">New</em>' : ''}<span>${esc(p.n)}</span>${todo.w.has(id) ? `<i class="todo" title="Works to be put in hand">${pic('icons/todo-works', 'Works to be put in hand')}</i>` : ''}${todo.v.has(id) ? `<i class="todo" title="Ventures untried">${pic('icons/todo-ventures', 'Ventures untried')}</i>` : ''}${todo.b.has(id) ? `<i class="todo" title="To be bought">${pic('icons/todo-buy', 'To be bought')}</i>` : ''}${todo.c.has(id) ? `<i class="todo" title="Figure and consequence">${pic('icons/todo-society', 'Figure and consequence')}</i>` : ''}${heldAs(p.farm)}</button>`; }).join('');
  return `${arms ? `<img class="arms ${armsOf()}" src="${arms}" alt="The arms of ${esc(S.sur || 'the family')}">` : ''}${cartoucheHTML()}${labels}${keyHTML()}`; }
/* The surveyor's explanation of his marks, in the corner of the sheet where there is nothing but meadow. */
function keyHTML(){ const row = (mark, words) => `<p>${mark}<span>${words}</span></p>`;
  return `<div class="key" data-k="key"><b>Explanation</b>${row(`<i>${pic('icons/todo-works', '')}</i>`, 'Works not yet in hand')}${row(`<i>${pic('icons/todo-ventures', '')}</i>`, 'Ventures not yet tried')}${row(`<i>${pic('icons/todo-society', '')}</i>`, 'Figure and consequence')}${row(`<i>${pic('icons/ride', '')}</i>`, 'Business for the season')}${row('<em>For sale</em>', 'Land to be bought')}${row('<em class="let">Negotiate lease</em>', 'A farm without a lease')}${row('<em class="new">New</em>', 'Lately offered')}</div>`; }

const SEASON_ICON = ['lady-day', 'midsummer', 'michaelmas', 'christmas'];
function cueHTML(){ const cue = (line, label, act) => `<div class="next"><p>${line}</p><button class="act" onclick="${act}"><span>${label}</span></button></div>`;
  if (S.phase === 'ledger') { let net = 0; for (const [, a] of S.ledger) net += a;
    return cue(`${esc(QUARTER[S.season])} account: ${net ? amt(net, net) : fmt(0)}`, 'Begin the quarter', 'next()'); }
  if (S.phase === 'event') { const e = byId(S.pending), id = eventPlace(e), at = PLACES[id].n.replace(/^The /, 'the '), bill = BILLS.has(e.id);
    return cue(bill ? `A notice is posted at ${esc(at)}.` : `You are wanted at ${esc(at)}.`, bill ? 'Read the notice' : id === 'hall' ? 'Go in' : `Go to ${esc(at)}`, 'callOn()'); }
  if (S.phase === 'undertake') return cue('The season is yours.', 'Choose its business', "goPlace('season')");
  return ''; }
function cartHTML(){ const vig = (icon, label, v, words) => `<div class="vig${v < 40 ? ' low' : ''}">${pic('icons/' + icon, '')}<p class="rk"><span>${label}</span><b${band(v, words).length > 14 ? ' class="long"' : ''}>${esc(band(v, words))}</b></p><i><u style="width:${Math.max(0, Math.min(100, v))}%"></u></i></div>`;
  return `<div class="day">${pic('icons/' + SEASON_ICON[S.season], '')}<b>${esc(QUARTER[S.season])}</b><span>${S.year} · fo. ${Math.min(S.t + 1, 84)} of 84</span></div>
    <div class="purse"><span>Your purse</span><b class="${S.money < 0 ? 'neg' : ''}">${fmt(S.money)}</b><span>Outstanding mortgage <span class="of"><i>${fmt(S.mortgage)}</i>${typeof mortCap === 'function' ? ` of ${fmt(mortCap())}` : ''}</span></span>${typeof creditList === 'function' && S.phase !== 'end' && !S.dead ? creditHTML() : ''}</div>
    <div class="vigs">${vig('standing', 'Standing', S.standing, STANDING_W)}${vig('goodwill', 'Goodwill', S.goodwill, GOODWILL_W)}${vig('household', 'Household', S.family, FAMILY_W)}</div>
    ${favLeft() ? `<p class="favours kept"><span>Favours in hand</span><b aria-label="${favLeft()}">${'●'.repeat(favLeft())}</b></p>` : ''}
    ${typeof RESUMED !== 'undefined' && RESUMED ? `<p class="resumed"><b>Your estate, as you left it</b><span>${esc(QUARTER[S.season])} ${S.year}. Nothing is lost.</span></p>` : ''}
    ${cueHTML()}
    ${guideHTML()}
    ${SAVE_FAILED ? '<p class="nosave">This browser will keep no copy of the book. Shut the page, and the estate is gone.</p>' : ''}
    <div class="foot"><button onclick="openBook()">The ledger</button></div>
    ${wipeHTML() ? `<div class="giveup">${wipeHTML()}</div>` : ''}`; }

/* Mr Crabbe shows the new squire round (Ned, 19 Dec 2026): one errand a quarter for the first year, in his own voice, each with a way to it; and one word sends him back to his desk for good. */
const GUIDE = [
  () => { const f = S.farms.find(x => toLet(x.id) && !(x.lease || {}).corn), at = f && Object.keys(PLACES).find(k => PLACES[k].farm === f.id); return at && { at,
    say:`${PLACES[at].n} is held upon nothing but your late uncle’s word, sir, which was buried with him. I have had a board put up there.` }; },
  () => ({ at:'hall', say:`The footing of the Hall was settled in the year ’71, sir, and has not been looked at since. The book for it lies within.` }),
  () => { const at = [...toDoAt().w].find(k => PLACES[k] && placeOn(k)); return at && { at, say:`A hammer upon the plan, sir, is a thing that has wanted doing since before my time. There is one at ${PLACES[at].n.replace(/^The /, 'the ')}.` }; },
  () => { const at = [...toDoAt().v].find(k => PLACES[k] && placeOn(k)); return at && { at, say:`The money bag, sir, is a thing by which a gentleman may gain or lose; and I had rather not say which. One is proposed at ${PLACES[at].n.replace(/^The /, 'the ')}.` }; }
];
function guideNow(){ if (!S || S.dead || S.phase === 'end' || S.t > 3 || F('noGuide') || steward() !== 'Crabbe') return null; const g = GUIDE[S.t] && GUIDE[S.t](); return g || null; }
function guideHTML(){ const g = guideNow(); if (!g) return '';
  return `<div class="guide"><p><b>Mr Crabbe</b>“${esc(g.say)}”</p><div><button onclick="goPlace('${g.at}')">Show me</button><button class="no" onclick="guideOff()">No more, Mr Crabbe</button></div></div>`; }
function guideOff(){ S.flags.noGuide = true; save(); drawPlan(); }

/* ---------- the paper of a place ---------- */
function underHTML(at){ if (S.phase !== 'undertake') return ''; const o = undertakingOptions();
  const rows = o.map((c, i) => at && underAt(c.id) !== at ? '' : `<button class="choice" onclick="undertake(${i})"><span>${esc(c.t)}${hintHTML(c.hint)}${c.paper ? `<small class="brings">${esc(c.paper)}</small>` : ''}</span>${noteOf(c)}</button>`).join('');
  return rows ? `<div class="choices">${rows}</div>` : ''; }
function sheetHTML(){ const id = SHEET, shut = `<button class="shut" onclick="shutSheet()" aria-label="Put the paper away">×</button>`;
  if (id === 'season') return `${shut}<h2>The Season Is Yours</h2><div class="prose"><p>${ridesLine()} Works on the estate may be put in hand at any time.</p></div>${underHTML('')}`;
  if (id === 'memo') return `${shut}<h2>${esc('Mr ' + steward())}’s Memoranda</h2><div class="memo">
      ${meter('Standing in the county', S.standing, STANDING_W, 'standing', 'cut', 'Cut by the county')}
      ${meter('Goodwill of the parish', S.goodwill, GOODWILL_W, 'goodwill', 'sullen', 'The parish is sullen')}
      ${meter('Peace of the household', S.family, FAMILY_W, 'family', 'henriettaAway', 'Henrietta is away')}
      ${S.traits && S.traits.length ? `<p class="fine born">The squire: ${S.traits.map(t => esc(traitById(t).name)).join('. ')}.</p>` : ''}</div>`;
  const p = PLACES[id]; if (!p) return '';
  if (WHO && S.chars[WHO] && S.chars[WHO].met) return `${shut}<h2>${esc(p.n)}</h2>${peopleHTML().replace('All persons', esc(p.n))}`;
  const secs = [], sec = (key, title, html) => { if (html) secs.push([key, title, html]); };
  const works = typeof worksList === 'function' && (worksList().some(w => workAt(w.id) === id) || (id === 'hanger' && typeof creditList === 'function' && creditList().some(c => c.id === 'timber')));
  const vents = typeof venturesList === 'function' ? venturesList().filter(v => ventAt(v.id) === id) : [];
  const folk = personsList().filter(k => personPlace(k) === id);
  sec('under', 'The season’s undertaking', underHTML(id));
  if (p.farm && farmAt(p.farm)) sec('farm', 'The Rent Roll', farmsHTML(p.farm));
  if (id === 'hall' && typeof householdList === 'function') sec('house', 'The Household', householdHTML());
  if (id === 'castle' && typeof castleList === 'function') { sec('castle', 'What Is Owed the Castle', castleHTML('owed')); sec('castle2', 'What May Be Had There', castleHTML('had')); }
  if (works) sec('works', 'Works', worksHTML(w => workAt(w) === id));
  if (vents.length) sec('vents', id === 'london' ? 'The Funds' : 'Ventures', lotsHTML(vents, true, 'beginVenture', 'endVenture', 'Venture it'));
  if (id === 'london' && typeof creditList === 'function' && S.phase !== 'end') sec('ann', 'Life Annuities', raiseHTML(['annuity', 'redeem'], true));
  if (id === 'london' && typeof parlList === 'function' && F('mp')) sec('parl', 'The House of Commons', parlHTML());
  /* What is bought in town is found in London; what is bought in the county, at Wyvern. */
  if ((id === 'london' || id === 'wyvern') && typeof societyList === 'function') sec('soc', 'Figure and Consequence', lotsHTML(societyList().filter(r => !r.house && COUNTY_LOTS.has(r.id) === (id === 'wyvern')), true, 'beginSociety', 'endSociety', 'Pay for it'));
  if (id === 'wyvern') { sec('wheat', 'Wheat at Wyvern Market', chartHTML()); if (typeof creditList === 'function' && S.phase !== 'end') sec('bank', bankSay('Tidmarsh’s Bank'), `<dl class="bal"><div><dt>Owing, limit ${fmt(mortCap())}</dt><dd class="owe">${fmt(S.mortgage)}</dd></div>${creditHTML()}</dl>`); }
  if (folk.length) sec('folk', 'Persons', `<ul class="people">${folk.map(k => { const c = S.chars[k], q = PEOPLE[k]; return `<li><button onclick="showWho('${k}')">${medal(k)}<span class="pp"><b>${esc(q.name)}</b><small>${esc(q.role())}</small>${q.child ? '' : `<span class="r r${c.r + 5}">${REGARD[c.r + 5]}</span>`}</span></button></li>`; }).join('')}</ul>`);
  const news = h => (h.match(/ data-new /g) || []).length, lately = secs.find(s => news(s[2]));
  const open = secs.some(s => s[0] === SEC) ? SEC : SEC === '-' ? '' : COMPACT.has(id) ? (secs.some(s => s[0] === 'under') ? 'under' : lately ? lately[0] : '') : secs.length ? secs[0][0] : '';
  const view = `<figure class="plate has">${platePic(p.pic && artURL(p.pic()) ? p.pic() : 'seasons/' + S.season, p.n)}</figure>`;
  return `${shut}<h2>${esc(p.n)}</h2>${view}
    ${secs.map(([k, t, h]) => `<details class="sec" name="sec" ${k === open ? 'open' : ''} ontoggle="secTog('${k}', this.open)"><summary><span>${t}</span>${news(h) ? `<i class="newn">${news(h)} new</i>` : ''}</summary><div>${h}</div></details>`).join('')}`; }
/* What is owed at the Castle, and what may be had there: three standing matters set one of three ways, and the deeds his lordship will or will not sign. */
function castleHTML(part){ const k = castleList(), fig = n => n ? amt(n, -1) : fmt(0), yr = n => n ? `<span class="yr">${amt(n, -1)} <small>a year</small></span>` : '';
  const whyOf = list => { const y = list.find(l => !l.now && l.why); return y ? `<p class="terms"><em>${tinted(y.why)}</em></p>` : ''; };
  const dials = k.dials.map(d => { const cur = d.off ? null : d.levels.find(l => l.now); return d.off ? fold('cs.' + d.id, 'dial gone', `<b>${esc(d.name)}</b><span></span>`, `<p class="terms"><em>${esc(d.gone)}</em></p>`)
    : fold('cs.' + d.id, 'dial', `<b>${esc(d.name)}${cur ? ` <small>${esc(cur.label)}</small>` : ''}</b><span>${cur ? fig(cur.yearly) : ''}</span>`, `<div class="seg n3">${d.levels.map(l => `<button type="button" class="rung${l.now ? ' now' : ''}" onclick="setCastle('${d.id}', '${l.id}')" ${l.can ? '' : 'disabled'}${l.why ? ` title="${esc(l.why)}"` : ''}><b>${esc(l.label)}</b>${yr(l.yearly)}<small>${tinted(l.name)}</small>${fxList(l.fx)}</button>`).join('')}</div>${whyOf(d.levels)}`); }).join('');
  const lots = k.lots.map(v => { const what = `<div class="rung what">${v.line ? `<small>${tinted(v.line)}</small>` : ''}</div>`;
    const seg = v.state === 'done' ? `${what}<div class="rung what"><b>${tinted(v.note)}</b></div>`
      : `${what}<button type="button" class="rung" onclick="takeCastle('${v.id}')" ${v.can ? '' : 'disabled'}${v.why ? ` title="${esc(v.why)}"` : ''}><b>${esc(v.verb)}</b><span class="yr">${fig(v.cost)}</span>${fxList(v.fx)}</button>`;
    return fold('cs.' + v.id, 'dial' + (v.state === 'done' ? ' done' : ''), `<b>${esc(v.name)}</b><span>${v.state === 'done' ? '<i class="tag">Done</i>' : `<i class="tag">${esc(v.verb)}</i>${fig(v.cost)}`}</span>`, `<div class="seg n2">${seg}</div>${v.state === 'open' && (v.why || v.note) ? `<p class="terms"><em>${tinted(v.why || v.note)}</em></p>` : ''}`); }).join('');
  return `<div class="hh lots flat castle"><p class="hhsum"><b>${esc(k.word)}</b><small>Lord Cullerne</small></p>${k.debt ? `<p class="terms"><em>His lordship holds your mortgage of ${fmt(k.owing)}.</em></p>` : ''}
    ${k.said ? `<div class="prose said">${paras(k.said)}</div>` : ''}${part === 'owed' ? dials : lots}</div>`; }
/* The Member's business: three standing matters and what may be had once, folded as the Castle's are. */
function parlHTML(){ const k = parlList(), fig = n => n ? amt(n, -1) : fmt(0), yr = n => n ? `<span class="yr">${amt(n, -1)} <small>a year</small></span>` : '';
  const whyOf = list => { const y = list.find(l => !l.now && l.why); return y ? `<p class="terms"><em>${tinted(y.why)}</em></p>` : ''; };
  const dials = k.dials.map(d => { const cur = d.levels.find(l => l.now);
    return fold('pl.' + d.id, 'dial', `<b>${esc(d.name)} <small>${esc(cur.label)}</small></b><span>${fig(cur.yearly)}</span>`, `<div class="seg n3">${d.levels.map(l => `<button type="button" class="rung${l.now ? ' now' : ''}" onclick="setParl('${d.id}', '${l.id}')" ${l.can ? '' : 'disabled'}${l.why ? ` title="${esc(l.why)}"` : ''}><b>${esc(l.label)}</b>${yr(l.yearly)}<small>${tinted(l.name)}</small>${fxList(l.fx)}</button>`).join('')}</div>${whyOf(d.levels)}`); }).join('');
  const lots = k.lots.map(v => { const what = `<div class="rung what">${v.line ? `<small>${tinted(v.line)}</small>` : ''}</div>`;
    const seg = v.state === 'done' ? `${what}<div class="rung what"><b>${tinted(v.note)}</b></div>`
      : `${what}<button type="button" class="rung" onclick="takeParl('${v.id}')" ${v.can ? '' : 'disabled'}${v.why ? ` title="${esc(v.why)}"` : ''}><b>${esc(v.verb)}</b><span class="yr">${fig(v.cost)}</span>${fxList(v.fx)}</button>`;
    return fold('pl.' + v.id, 'dial' + (v.state === 'done' ? ' done' : ''), `<b>${esc(v.name)}</b><span>${v.state === 'done' ? '<i class="tag">Done</i>' : `<i class="tag">${esc(v.verb)}</i>${fig(v.cost)}`}</span>`, `<div class="seg n2">${seg}</div>${v.state === 'open' && v.why ? `<p class="terms"><em>${tinted(v.why)}</em></p>` : ''}`); }).join('');
  return `<div class="hh lots flat castle"><p class="terms"><em>Member for Wyvern since ${k.since}. ${esc(k.minister)} has the Treasury.</em></p>
    ${k.said ? `<div class="prose said">${paras(k.said)}</div>` : ''}${dials}${lots}</div>`; }
/* The model of the Hall is fetched only when asked for. */

let LANDKEY = '';
/* A new sheet is laid over the old only when every picture on it is ready to be shown, so the plan is never seen bare between quarters. */
function laySwap(el, h){ if (!el.firstChild) { el.innerHTML = h; return; }
  const d = document.createElement('div'), tok = el._tok = {}; d.innerHTML = h;
  const lay = () => { if (el._tok !== tok) return; el._tok = null; el.replaceChildren(...d.childNodes); };
  Promise.all([...d.querySelectorAll('img')].map(i => i.decode ? i.decode().catch(() => {}) : 0)).then(lay); setTimeout(lay, 4000); }
/* And it is laid over by degrees: one season's colouring goes out as the next comes in, and a thing newly built comes up out of the paper. */
const LAYSECS = 1.8;
function layArt(el, h){ const d = document.createElement('div'); d.className = 'lay'; d.innerHTML = h; if (!el.firstChild) { el.appendChild(d); return; }
  const tok = el._tok = {};
  const lay = () => { if (el._tok !== tok) return; el._tok = null; const old = [...el.children], calm = CALM(); if (!calm) d.classList.add('in'); el.appendChild(d); setTimeout(() => old.forEach(o => o.remove()), calm ? 0 : LAYSECS * 1000 + 100); };
  Promise.all([...d.querySelectorAll('img')].map(i => i.decode ? i.decode().catch(() => {}) : 0)).then(lay); setTimeout(lay, 4000); }
/* The names, the marks and the moving things are never swept off and set out afresh. Each is kept where it stands and only what has changed about it is altered, so that nothing on the sheet blinks when a paper is taken up or put down.
   A thing with a data-k is known by it and mended in place; anything else is known by its own writing. fade: what is new comes in by degrees and what is gone goes out so. */
function patchKids(el, h, fade){ const d = document.createElement('div'); d.innerHTML = h; const old = new Map(); for (const o of el.children) if (!o._out) old.set(o._k, o);
  for (const n of [...d.children]) { const src = n.outerHTML, k = n.dataset.k || src, o = old.get(k);
    if (o && o.tagName === n.tagName) { old.delete(k); if (o._src === src) continue; o._src = src;
      for (const a of ['class', 'style', 'onclick', 'title']) { const v = n.getAttribute(a); if (v === null) o.removeAttribute(a); else if (o.getAttribute(a) !== v) o.setAttribute(a, v); }
      const inn = n.innerHTML; if (o._in !== inn) { o._in = inn; laySwap(o, inn); } continue; }
    if (o) { old.delete(k); o.remove(); }
    n._k = k; n._src = src; n._in = n.innerHTML; if (fade && !CALM()) { n.classList.add('in'); setTimeout(() => n.classList.remove('in'), LAYSECS * 1000 + 100); } el.appendChild(n); }
  for (const o of old.values()) { if (fade && !CALM()) { o._out = true; o.classList.add('out'); setTimeout(() => o.remove(), LAYSECS * 1000); } else o.remove(); } }
/* A part of the page is written again only when its words have changed. */
function setHTML(el, h){ if (el._h === h && el.firstChild) return false; el._h = h; el.innerHTML = h; return true; }
function drawPlan(){ const on = !!S && VIEW === 'plan'; document.body.classList.toggle('planview', on); $('plan').hidden = !on; document.querySelector('.desk').hidden = on || !S; drawPlate(); if (!on) { LANDKEY = ''; return; }
  const land = $('land'), sheet = $('sheet'), p = PLACES[SHEET];
  /* the sheet itself is redrawn only when what is on it changes, so the moving picture does not start again at every touch */
  const key = JSON.stringify([S.season, piecesOn(), armsOf(), S.phase, S.pending, PLATEUP, SHEET, Object.keys(PLACES).filter(placeOn)]);
  if (!$('landart')) land.innerHTML = '<div id="landart"></div><div id="landmot"></div><div id="landlbl"></div>';
  for (const [k, h] of [['landart', landArtHTML()], ['landmot', landMotHTML()], ['landlbl', landLblHTML()]]) { const el = $(k); if (el._h !== h) { const fresh = el._h === undefined; el._h = h; if (k === 'landart') layArt(el, h); else patchKids(el, h, k === 'landmot' && !fresh); } }
  if (key !== LANDKEY) { const first = !LANDKEY; LANDKEY = key;
    const to = S.phase === 'event' && !PLATEUP ? eventPlace(byId(S.pending)) : first ? 'hall' : ''; if (to && pane()) requestAnimationFrame(() => { const w = $('landwrap'); w.scrollLeft = land.offsetWidth * PLACES[to].at[0] / 100 - w.clientWidth / 2; w.scrollTop = land.offsetHeight * PLACES[to].at[1] / 100 - w.clientHeight / 2; }); }
  setHTML($('cart'), cartHTML());
  whenIdle(warmQuarter);
  const top = sheet.scrollTop, was = sheet.dataset.key, now = SHEET + ':' + WHO;
  { /* on a phone the sheet is put by while a paper is read, and comes back lying where it lay */
    const w = $('landwrap'), was = $('plan').classList.contains('sheeton'); if (!was && SHEET) w._at = [w.scrollLeft, w.scrollTop];
    sheet.hidden = !SHEET; $('plan').classList.toggle('sheeton', !!SHEET);
    if (was && !SHEET && w._at && pane()) { const [x, y] = w._at; w.scrollLeft = x; w.scrollTop = y; } } sheet.className = p && p.at[0] > 56 ? 'left' : 'right';
  const sh = SHEET ? sheetHTML() : ''; if (sheet._h !== sh) { sheet._h = sh; sheet.innerHTML = sh; } sheet.dataset.key = now; sheet.scrollTop = was === now ? top : 0; }
/* The smoke and the rooks run only while the plan is in view and nothing is held over it. */
function motion(){ const go = !document.hidden && !!S && VIEW === 'plan' && !PLATEUP, land = $('land'); if (land) land.classList.toggle('still', !go); }
{ const drawPlanBare = drawPlan; drawPlan = function(){ drawPlanBare.apply(this, arguments); motion(); }; }
document.addEventListener('visibilitychange', motion);
addEventListener('keydown', e => { if (e.key !== 'Escape' || !S) return; if (LETUP) letDown(); else if (PROGRESS >= 0) shutProgress(); else if (SHEET && VIEW === 'plan' && !PLATEUP) shutSheet(); });
