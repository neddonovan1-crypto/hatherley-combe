/* The opening. Two plates are struck before the first quarter: the will is read, and then the heir is made.
   They are laid out as every later plate is (plan.css), so that the game begins in the hand it goes on in. */
let OPENAT = 'will', OPENROW = '', LASTROW = '', PICKS = {};
/* The first cut's balloon is seated as every other is (plan.js): where the attorney's mouth is, and what is drawn in each square of the cut. */
const OPEN_CUT = 'opening/will', OPEN_SAID = 'And the residue, sir, real and personal, is yours.';
SAY_AT[OPEN_CUT] = [34.6, 51.2]; SAY_ROOM[OPEN_CUT] = '000000000000ro00000005JJrrrr0003r5_Jrrrr99rrr5_Jrrrr99rrr5_JrrrrfVrrr5JJrrrrf___r5JJrrAv____PrroroAT-SSSPrroAAASSSSSPrroAAASSSSSMrAAAAASSSSSMrAAAAAySSSSOrAAAAAySSSSRJAAAAAyiiiiJJAAAAAyiiiiJJAA';
const pickList = () => Object.values(PICKS).filter(Boolean);
/* Favours: three to begin. An advantage spends one or two, a burden earns them back; what cannot be afforded is greyed. */
const favour = n => n ? `<span class="fav ${n > 0 ? 'neg' : 'pos'}">${n > 0 ? '−' : '+'}${'●'.repeat(Math.abs(n))}</span>` : '';

function willHTML(){ const has = !!load();
  return `<p class="series">A Squire’s Progress<b>Hatherley Combe</b></p>
    <div class="pcard">
      <figure class="print"><div class="mark"><span class="pn">Plate the First</span><div class="cutwrap">${pic('opening/will', 'The will is read')}${balloonHTML(OPEN_CUT, OPEN_SAID)}</div>
        <figcaption><b>The Will is Read</b><small>${imprint('Michaelmas 1794')}</small></figcaption></div></figure>
      <div class="pside"><article class="sheet"><p class="kicker">Hatherley, in Berkshire</p><div class="prose">
        <p>Your uncle Barnaby died at his own table upon Michaelmas Day, between the goose and the syllabub, with the Bishop of Salisbury upon his right hand. His will is read in the library on the Tuesday following; and Mr Spurling the attorney, who has had it in a tin box these nineteen years, is four minutes about it.</p>
        <p>There are four cousins, who have come ninety miles between them to hear it; and they go out again by the library door with a mourning ring, a gilt snuff-box, a likeness of the deceased in crayons, and the pike of nineteen pounds which he took out of the Kennet in ’78, in its glass case.</p>
        <p>The last clause but one gives nothing to anybody. It binds whoever shall take the Hall, his heirs and assigns, to keep in it the testator’s dog Tippoo, of the pug kind, in the drawing-room, and in the chair upon the left of the fire, for the term of the said dog’s natural life; and it declares that to sell him, to give him away, or to put him out of the house, shall be a breach of covenant, of which any one of the four cousins may take advantage.</p>
        <p class="nocap">“${OPEN_SAID}”</p>
        <p class="nocap">It is two thousand one hundred acres of chalk and clay, in three farms and a mill; a house of fifty-four windows, of which Mr Pitt taxes every one; and a mortgage of four thousand pounds, at five per cent. Mr Spurling, who has taken the keys of it out of the tin box in two bunches, puts one into each of your hands, and bows.</p>
      </div></article>
      <div class="answer"><div class="choices"><button class="choice" id="keys" onclick="openHeir()"><span>Wish your cousins a safe journey.</span></button></div>
        ${has ? '<button class="quiet" type="button" onclick="resume()">Resume the estate you left</button>' : ''}</div></div>
    </div>`; }

function heirHTML(){
  return `<div class="pcard">
      <figure class="print"><div class="mark"><span class="pn">Plate the Second</span><div class="cutwrap">${pic('opening/heir', 'The heir')}</div>
        <figcaption><form id="begin" class="signed" onsubmit="event.preventDefault(); start();"><span>Thomas Merridew,</span><b>Esq.</b></form>
          <small>${imprint('Lady Day 1795')}</small></figcaption></div></figure>
      <div class="pside"><article class="sheet"><p class="kicker">Lady Day 1795</p><div class="prose">
        <p>It is Lady Day before you come down to take possession. Henrietta is gone through the house with a pencil, counting bedrooms; Kitty, who is seventeen, disputes the library window with Edmund, who is nineteen; and Mr Crabbe the steward waits in the hall with the rent book. Upstairs your man has laid out everything you own upon one chair, and stands before the glass with a coat in each hand, waiting to be told what manner of man he is to dress.</p>
        <p>Tippoo is in the drawing-room, in the chair upon the left of the fire; and he looks at the whole party as it comes in, and does not get down. Henrietta desires that he may be carried to the stable. The footman, who was in the library when the will was read, brings him his cream.</p></div>
        <div id="picks">${picksHTML()}</div></article>
      <div class="answer"><div class="row"><button class="go" id="takeit" type="submit" form="begin"><span>Take possession</span></button></div></div></div>
    </div>`; }

/* The heir is made in one paragraph, and each heading is a blank in it. BLANKS has what stands in each: under the heading's own name the plain answer, and under a trait's id what is printed when it is chosen.
   Every phrase must follow the words before its blank: "You ...", "the estate comes to you ...", "Your wife Henrietta ...", "In the county you ...", "and you ...". */
const BLANKS = {
  past:'have done nothing as yet that anybody speaks of', soldier:'carried the colours of the 23rd in the American war', captain:'were twenty-two years at sea, and came ashore a post-captain',
  court:'once held the King’s horse at Windsor, and have been in favour at Court since', stranger:'were brought up in Marylebone, a stranger to the country', trade:'had a father in sugar at Bristol', oxford:'left Oxford in your second year, without a degree',
  fortune:'as your uncle left it', legacy:'with twelve hundred pounds from an aunt in Bath beside it', coldharbour:'with Coldharbour added to it, which your uncle bought upon borrowed money', clear:'with the mortgage half paid',
  debts:'with your uncle’s debts of honour upon it', second:'with a second mortgage upon it, which the attorneys found behind a stuffed pike', jointure:'charged with a jointure to your uncle’s widow',
  marriage:'was a sensible match', lovematch:'married you for love, against her mother’s advice', dean:'has an uncle who is Dean of Wells', portion:'brought you eight thousand pounds, and was married for them',
  mother:'has her mother living at the Hall', taste:'has her gowns from Bond Street, and a taste for town', brother:'has a brother in the Militia, who borrows',
  name:'are neither loved nor hated', beloved:'have been known to the parish from a boy', connexions:'have good connexions, your mother having been second cousin to a marquess', hunt:'are known to ride straight to hounds',
  enemy:'have an enemy at the Castle, having once shot his lordship’s pointer', whig:'are a Whig among Tories', lawsuit:'have a lawsuit with the Tamworths, about a pew',
  character:'are not otherwise remarked on', bred:'were bred to the land', silver:'have a persuasive tongue', figures:'have a head for figures', play:'are a gambling man', gout:'have the gout in your left foot', bottle:'drink three bottles of port a day'
};
/* What each choice comes to, as the squire would be told it (Ned, 19 Dec 2026). The figures are kept, folded under "In figures". */
const SAYS = {
  soldier:'The county thinks the better of an old officer, and so does Edmund. Volunteers are raised at half the charge; and no duel will kill you.',
  captain:'You have prize money in hand, and the county’s respect. The crew keep the Hall cheaply while they stay; Edmund admires it, and Henrietta does not sleep.',
  court:'A sinecure of ninety pounds a year. The county stands a good deal straighter for you, and Lord Cullerne is civil.',
  legacy:'Twelve hundred pounds at the bank upon the day you come in.',
  coldharbour:'A fourth farm from the first day, at four hundred a year; and three thousand pounds more upon the mortgage.',
  clear:'You owe two thousand pounds upon the land, where another heir would owe four.',
  bred:'Your own wheat stands thicker, and your tenants’ a little. Works upon the estate come cheaper; and Mr Hartopp will talk to you.',
  beloved:'The parish is yours before you have done anything for it; and Jem Pryor remembers.',
  connexions:'You stand very well in the county from the first, and Lord Cullerne knows who you are.',
  silver:'An election is likelier won; and the bench thinks the more of you each time you sit.',
  lovematch:'The house is easy, and Henrietta fond.',
  figures:'The Hall is kept for a tenth less, and nobody takes a commission upon your sundries. Mr Crabbe does not love you for it.',
  debts:'Seven hundred pounds are gone out of the purse before you have opened it.',
  second:'Six thousand pounds upon the land, where there were four.',
  play:'Every winter the cards take something: seventy pounds in a good year, and near two hundred in a bad.',
  enemy:'Lord Cullerne is against you from the first day; and the county, which dines with him, is a little cooler.',
  stranger:'The parish does not know you, and is in no hurry.',
  whig:'The county holds you a good deal lower, and Lord Cullerne somewhat. Mr Hartopp approves.',
  portion:'Fifteen hundred pounds the less upon the mortgage. The house is colder, and Henrietta cool.',
  gout:'A ride round the tenancies does half the good; and each winter costs the household some of its peace.',
  dean:'The county thinks the better of the connexion, and Dr Gall is very civil.',
  hunt:'The county likes you the better for it. The parish, whose fences you go over, likes you a little the less.',
  trade:'Three hundred pounds in hand; and the county holds you a good deal lower.',
  oxford:'Dr Gall is cold, and the county a little.',
  jointure:'A hundred and twenty pounds a year goes out of the estate to her.',
  mother:'The house is the less peaceful.',
  taste:'A hundred and twenty pounds a year goes to the milliners.',
  brother:'Every spring he must have something: forty pounds, or a hundred and fifty.',
  lawsuit:'Forty pounds a year to the attorneys; and the county thinks a little the less of a man at law.',
  bottle:'Forty pounds a year to the wine merchant; and the house is the less easy.'
};
const saysOf = t => SAYS[t.id] || t.fx.join(' · ');
/* A blank opens its list under its own line (over the whole page on a phone), one at a time; what is chosen is reckoned up in small type beneath, and the heading last settled keeps its paragraph there. */
function picksHTML(){ const left = pointsLeft(pickList()), G = g => TRAIT_GROUPS.find(r => r[0] === g), picked = TRAIT_GROUPS.map(r => PICKS[r[0]] && traitById(PICKS[r[0]])).filter(Boolean);
  const blank = g => `<span role="button" tabindex="0" class="blank${OPENROW === g ? ' open' : ''}" data-g="${g}" aria-haspopup="listbox" aria-expanded="${OPENROW === g}" title="${G(g)[1]}" onclick="openRow('${g}')" onkeydown="blankKey(event, '${g}')">${esc(BLANKS[PICKS[g] || g])}<i aria-hidden="true">▾</i></span>`;
  const list = g => { const [, label, plain] = G(g), cur = PICKS[g] && traitById(PICKS[g]), room = left + (cur ? cur.cost : 0);
    const opt = (id, name, cost, fx) => `<button type="button" role="option" aria-selected="${(PICKS[g] || '') === id}" ${cost > room || traitBarred(id, pickList()) ? 'disabled' : ''} onclick="setPick('${g}', '${id}')"><b>${esc(name)}</b>${favour(cost)}${fx ? `<small>${esc(fx)}</small>` : ''}</button>`;
    return `<div class="oopts" role="listbox" aria-label="${label}"><p class="ohd"><span>${label}</span><button type="button" onclick="openRow('${g}')" aria-label="Shut the list">×</button></p>${opt('', plain, 0, '')}${[1, -1].map(sg => `<div>${TRAITS.filter(t => t.group === g && Math.sign(t.cost) === sg).map(t => opt(t.id, t.name, t.cost, saysOf(t))).join('')}</div>`).join('')}</div>`; };
  const last = LASTROW && PICKS[LASTROW] && traitById(PICKS[LASTROW]);
  return `<p class="favours"><span>Favours in hand</span><b id="pts" aria-label="${left}">${'●'.repeat(Math.max(0, left))}<i>${'○'.repeat(Math.max(0, TRAIT_POINTS - Math.max(0, left)))}</i></b></p>
    <div class="squire">You ${blank('past')}; and the estate comes to you ${blank('fortune')}. Your wife Henrietta ${blank('marriage')}. In the county you ${blank('name')}; and you ${blank('character')}.${OPENROW ? list(OPENROW) : ''}</div>
    ${last ? `<p class="pickblurb">${esc(last.blurb)}</p>` : ''}
    ${picked.length ? `<div class="reck"><h5>What it comes to</h5>${picked.map(t => `<p><b>${esc(t.name)}</b>${favour(t.cost)} ${esc(saysOf(t))}</p>`).join('')}<details class="figs"><summary>In figures</summary>${picked.map(t => `<p><b>${esc(t.name)}</b> ${t.fx.map(esc).join(' · ')}</p>`).join('')}</details></div>` : ''}`; }
/* The list is seated under the last line of its blank, and the sheet moved until the whole of it can be seen. */
function seatList(){ const b = document.querySelector('#picks .blank.open'), o = document.querySelector('#picks .oopts'), p = document.querySelector('#picks .squire'); if (!b || !o || !p) return;
  if (innerWidth <= 1080) { o.style.top = ''; return; }
  const rs = b.getClientRects(); o.style.top = Math.round(rs[rs.length - 1].bottom - p.getBoundingClientRect().top + 4) + 'px'; o.scrollIntoView({block:'nearest'}); }
function drawPicks(){ const el = $('picks'); if (!el) return; el.innerHTML = picksHTML(); seatList(); }
function openRow(g){ OPENROW = OPENROW === g ? '' : g; drawPicks(); const f = document.querySelector(OPENROW ? '#picks .oopts [aria-selected="true"]' : `#picks .blank[data-g="${g}"]`); if (f) f.focus({preventScroll:true}); }
function setPick(g, id){ PICKS[g] = id || null; OPENROW = ''; LASTROW = g; drawPicks(); const f = document.querySelector(`#picks .blank[data-g="${g}"]`); if (f) f.focus({preventScroll:true}); }
function blankKey(e, g){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openRow(g); } }
/* A touch anywhere else upon the plate, or Escape, shuts an open list. */
document.addEventListener('click', e => { if (OPENROW && !S && !e.target.closest('.blank, .oopts')) openRow(OPENROW); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && OPENROW && !S) openRow(OPENROW); });
addEventListener('resize', () => { if (OPENROW && !S) seatList(); });

/* The name is the title of the plate. He is Thomas Merridew in every new life; an old save keeps the name it was begun under. */

function drawOpening(){ const el = $('opening'); if (!el) return;
  if (S) { if (!el.hidden) { el.hidden = true; el.innerHTML = ''; } OPENAT = 'will'; OPENROW = ''; LASTROW = ''; PICKS = {}; return; }
  const key = OPENAT; if (!el.hidden && el.dataset.key === key) return;
  el.hidden = false; el.dataset.key = key; el.className = OPENAT; el.innerHTML = OPENAT === 'heir' ? heirHTML() : willHTML(); el.scrollTop = 0; fitBalloons();
  if (typeof warm === 'function') warm([artURL('opening/heir'), artURL('opening/will')]); }
function openHeir(){ OPENAT = 'heir'; drawOpening(); }
function start(){ if (pointsLeft(pickList()) < 0) return; newGame('Thomas', 'Merridew', pickList()); render(); window.scrollTo({top:0}); if (typeof owedPaper === 'function') owedPaper(); }
function resume(){ const s = load(); if (s) { S = s; render(); } }

/* The title of the plan, lettered upon the sheet beside the arms, in the name of whoever now has it. */
function cartoucheHTML(){ const k = armsOf(), n = typeof lordly === 'function' && lordly() ? styled() : k === 'esquire' ? S.name + ', Esq.' : 'Sir ' + S.name + (k === 'baronet' ? ', Bart.' : ', Knt.'), f = typeof fellow === 'function' && fellow() ? ' <span>F.R.S.</span>' : '';
  return `<p class="cartouche ${k}" data-k="cartouche"><small>A Plan of the Manor of</small><b>Hatherley Combe</b><small>in the County of Berks, the Estate of</small><i>${esc(n)}${f}</i></p>`; }
