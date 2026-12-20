/* The rent roll. The squire does not farm these acres. He sets the terms on which other people do.
   Numbers and reasoning: docs/economy/DESIGN.md. The paper model they were balanced on: tools/econsim.js. */

// Wheat before the game opens. It only feeds the trailing averages.
const WHEAT_BEFORE = {1785:43,1786:40,1787:42,1788:46,1789:53,1790:55,1791:49,1792:43,1793:49,1794:52};
const wheatOf = y => PRICES[y] || WHEAT_BEFORE[y] || 76;
const trail = (y, n) => { let s = 0; for (let i = 1; i <= n; i++) s += wheatOf(y - i); return s / n; };
/* Two indices, both 1.0 for the rent a farm in fair order paid in 1795.
   market(y): what the farm would fetch if let this Lady Day. Bidders reason from the last five years, and rents never fell of their own accord while the war lasted.
   means(y): what a tenant can find out of the harvest of year y. The same long view, knocked about by that year's price and weather. */
const warRise = y => 0.02 * Math.min(y, 1813) - 0.02 * 1795 - 0.06 * Math.max(0, y - 1813);
const structOf = y => 0.55 + 0.45 * trail(y, 5) / 50 + warRise(y);
const MARKET = {};
for (let y = FIRST_YEAR; y <= LAST_YEAR + 1; y++){
  const view = y > 1813 ? 0.6 * trail(y, 5) + 0.4 * wheatOf(y - 1) : trail(y, 5), m = 0.55 + 0.45 * view / 50 + warRise(y);
  MARKET[y] = y === FIRST_YEAR ? 1 : y <= 1813 ? Math.min(Math.max(m, MARKET[y - 1]), MARKET[y - 1] * 1.07) : m; }
const market = y => MARKET[y] || 1;
function means(y){ const pe = 0.55 * wheatOf(y) + 0.45 * trail(y, 3), wf = 1 - (1 - (WEATHER[y] || 1)) * 0.3;
  return structOf(y) * Math.pow(pe / trail(y, 5), 1.7) * wf; }

const COND = [0.70, 0.85, 1.0, 1.15, 1.30];
const ORDER_W = ['Ruinous', 'Neglected', 'In fair order', 'In good order', 'In high order'];
const MEANS_W = ['Nothing laid by', 'Pinched', 'Getting by', 'Easy', 'Warm'];
const LEVEL = {easy:0.88, fair:1.0, rack:1.16};
const MAX_FARMS = 8;
const INCOMERS = [['Mr Lanfear', 'Lambourn'], ['Mr Wicks', 'Hungerford'], ['Mr Goddard', 'Aldbourne'], ['Mr Ilsley', 'Speen'], ['Mr Nalder', 'Chieveley'], ['Mr Chivers', 'Shefford'], ['Mr Tubb', 'Inkpen'], ['Mr Hazell', 'Boxford']];
const five = n => Math.round(n / 5) * 5;

function startFarms(){ return [
  // base: the 1795 rent the farm would bear in fair order.
  {id:'longbarrow', name:'Long Barrow', acres:600, base:590, cond:2, rent:540, lease:{type:'term', ends:1802, years:14}, level:'fair', K:700, arrears:0, tenant:'Mr Thorne'},
  {id:'kennet', name:'Kennet Bottom', acres:500, base:560, cond:1, rent:470, lease:{type:'will'}, level:'fair', K:200, arrears:0, tenant:'Widow Harris', she:true},
  {id:'church', name:'Church Farm', acres:550, base:610, cond:2, rent:610, lease:{type:'will'}, level:'fair', K:500, arrears:0, tenant:'Mr Froome', common:true}
]; }
const NEW_FARMS = {
  coldharbour:{name:'Coldharbour', acres:400, base:420, cond:2, tenant:'Mr Buckeridge'},
  starveall:{name:'Starveall', acres:180, base:105, cond:1, tenant:'Mr Dewey'},
  commonpiece:{name:'Common Piece', acres:300, base:230, cond:1},
  rooksnest:{name:'Rooksnest', acres:350, base:330, cond:2, tenant:'Mr Dance'},
  withymead:{name:'Withy Mead', acres:220, base:300, cond:2, tenant:'Mr Puzey'},
  maddle:{name:'Maddle Farm', acres:700, base:480, cond:1, tenant:'Mr Spanswick'}
};
const farm = id => S.farms.find(f => f.id === id);
function incomer(){ const used = S.farms.map(f => f.tenant), free = INCOMERS.filter(n => !used.includes(n[0])); return pick(free.length ? free : INCOMERS); }
function addFarm(id, o){ if (farm(id) || S.farms.length >= MAX_FARMS) return null;
  const d = NEW_FARMS[id], f = Object.assign({id, name:d.name, acres:d.acres, base:d.base, cond:d.cond, level:'fair', arrears:0, own:true, lease:{type:'will'}, tenant:d.tenant || incomer()[0]}, o || {});
  if (!f.rent) f.rent = five(0.95 * lettingValue(f, S.year)); if (f.K === undefined) f.K = 0.5 * f.rent;
  if (f.paid === undefined && id === 'starveall') { f.paid = o && o.paid || 1500; f.boughtT = S.t; }
  S.farms.push(f); return f; }
/* What the land will carry on mortgage moves with the land. Settled farms carry a little over a quarter of twenty years' purchase of their letting value, since a life tenant can charge only so much;
   a farm bought outright carries two thirds. Sell a farm and the ceiling comes down; buy one, drain one or see rents rise and it goes up. */
const mortCap = () => Math.floor(S.farms.reduce((a, f) => a + (f.own ? 2 / 3 : SETTLED_CARRIES) * 20 * lettingValue(f, S.year), 0) / 500) * 500;
const SETTLED_CARRIES = 0.27;

/* What makes one farm worth more than its acres: its order, the works done on it, the common gone. */
function farmF(f){ let x = COND[f.cond] * (f.mult || 1) * (1 + 0.025 * Math.min(S.improve, 10));
  if (f.common && F('enclosed')) x *= 1.3;
  if (f.id === 'kennet') x *= (F('newMill') ? 1.06 : 1) * (F('meadows') ? 1.08 : 1);
  return x; }
const lettingValue = (f, y) => five(market(y) * farmF(f) * f.base);
const rentDue = f => f.rent * S.rentAdj * (f.rebate ? 0.8 : 1);
const asPaid = r => Math.round(r * S.rentAdj);   // a rent as the book will show it, any general abatement taken off: for every figure quoted to the squire
const pro = f => f.she ? {he:'she', He:'She', him:'her', his:'her'} : {he:'he', He:'He', him:'him', his:'his'};

/* Older events and works speak in flags. This turns what they said into farms. */
function estateSync(){
  if (!S.farms) { S.farms = startFarms(); S.letQueue = []; S.payQueue = []; }
  const lb = farm('longbarrow'), kb = farm('kennet');
  if (lb && S.seen.thorneLease !== undefined && !lb.thorneDone) { lb.thorneDone = true; lb.arrears = 0; delete lb.void;
    lb.lease = {type:'term', ends:S.year + 7, years:7}; lb.since = S.year;
    if (F('nephewFarm')) { S.rentAdj /= 0.96; lb.rent = five(lb.rent * 0.96); lb.tenant = F('crabbeGone') ? 'Mr Pyke' : 'young Mr Crabbe'; lb.she = false; lb.K = 0.2 * lb.rent; lb.cond = Math.max(0, lb.cond - 1); }
    else { lb.tenant = 'Mrs Thorne'; lb.she = true; } }
  if (kb && S.projectsDone.drain === 'done' && !kb.drained) { kb.drained = true; kb.cond = Math.max(kb.cond, 2); }
  if (kb && F('edmund') === 'farmer' && kb.tenant !== 'Edmund' && !kb.edmundOut) { kb.tenant = 'Edmund'; kb.she = false; kb.arrears = 0; delete kb.void; kb.since = S.year;
    kb.rent = five(0.88 * lettingValue(kb, S.year)); kb.lease = {type:'term', ends:S.year + 14, years:14}; kb.K = kb.rent; }
  bubbleClock();
  if (!S.offered && S.t >= 6) { S.offered = true; later('farmOffered', 0); }
  if (F('starveall') && !farm('starveall') && !S.starveallDone && S.farms.length < MAX_FARMS) { S.starveallDone = true; S.rentAdj /= 1.09; addFarm('starveall'); }
}

/* Lady Day business: leases run out, rents from year to year are moved, farms mend or go back. */
function ladyDay(){ const y = S.year, st = steward(), up = [];
  for (const f of S.farms){ if (f.void) continue; const p = pro(f);
    if (f.rebate && y >= f.rebate) delete f.rebate;
    if (f.lease.type !== 'will' && y >= f.lease.ends) { f.lease = {type:'will'}; f.level = 'fair'; askLet(f.id, 'out'); continue; }
    if (f.lease.type === 'will' && !S.letQueue.some(x => x.id === f.id)) { const target = LEVEL[f.level] * lettingValue(f, y) * (F('cut') ? 0.93 : 1), was = f.rent;   // no man of substance bids for a farm under a landlord the county has dropped
      if (!f.lease.corn) f.rent = five(target > f.rent ? Math.min(target, f.rent * 1.12) : Math.max(target, f.rent * 0.9));   // a corn rent is moved by the market upon the rent day, and not by the steward
      if (f.rent !== was) up.push(f.name + ' to ' + fmt(asPaid(f.rent)));
      if (f.level === 'rack' && f.cond > 0 && chance(0.1)) { f.cond--; S.notes.push(`${f.name} is going back: ${st} has counted three fields there in wheat after wheat.`); }
      else if (f.level !== 'rack' && f.cond < 2 && f.id !== 'kennet' && chance(0.2)) f.cond++; }
    const secure = f.lease.type !== 'will' && f.lease.ends - y >= 5 && f.lease.years >= 14;
    const bound = !!f.lease.drain && f.cond < 4;   // an easy lease carries a covenant to drain and fence, and it is kept the first year
    if (bound) delete f.lease.drain;
    if (bound || (secure && f.K > 1.4 * f.rent && f.cond >= 1 && f.cond < 4)) { if (!bound) f.K -= 0.9 * f.rent; f.cond++;
      S.notes.push(`${f.tenant} ${bound ? mendOf(f).done : 'has drained and fenced'} at ${f.name} at ${p.his} own cost; and ${st} enters the farm as ${ORDER_W[f.cond].toLowerCase()}.`); } }
  if (up.length) S.notes.push('Rents from year to year, moved this Lady Day: ' + up.join('; ') + '.'); }

function relet(f){ const n = incomer(); f.cond = Math.max(0, f.cond - 1); f.tenant = n[0]; f.she = false; f.arrears = 0; f.lease = {type:'will'}; f.level = 'fair'; f.since = S.year; delete f.void; delete f.rebate;
  f.rent = five(0.9 * lettingValue(f, S.year)); f.K = 0.3 * f.rent;
  S.notes.push(`${f.name} is let again, to ${n[0]} of ${n[1]}, from year to year at ${fmt(asPaid(f.rent))}.`); }
function quit(f){ f.void = 2; f.arrears = 0; f.lease = {type:'will'}; f.level = 'fair'; delete f.rebate; if (f.tenant === 'Mrs Thorne') reg('thorne', -2, 'Broke at Long Barrow under your rent'); }

/* A rent that nobody rides for is a rent that comes short. Six seasons after the squire was last upon the farms, each further season keeps a twentieth of every rent back (to 45 in the hundred),
   and at Lady Day a farm in three goes back a grade. One ride round the tenancies ends it; what has gone back wants a work to mend. Ned, 28 Nov 2026: the idle squire should often be sold up. */
/* Land that has nothing spent upon it goes back. Four years without a work or a venture put in hand, or a farm bought, and at Lady Day one farm is like to lose a grade, for as long as a work still stands open on the plan. */
const unspent = () => S.t - (S.laid || 0) >= 16 && typeof worksList === 'function' && worksList().some(w => w.state === 'open' && !w.off);
const unridden = () => Math.max(0, S.t - ((S.duty && S.duty.ride) || 0) - 6);
const riddenLast = () => { const t = (S.duty && S.duty.ride) || 0; return t ? SEASONS[t % 4] + ' ' + (FIRST_YEAR + Math.floor(t / 4)) : 'your uncle’s time'; };
/* The landlord's eye. A squire who has kept up his riding may, upon any ride, see one thing at one farm that a word or his own carpenter can put right, and the farm goes up a grade.
   One farm is looked at, the worse kept the likelier, upon the first ride of each year and no other; it mends by RIDE_MEND for the order it is in; and a racked farm never.
   It is small beside a work (about two grades in a whole life, however often he rides); and after six idle seasons the first ride only stops the rot. Ned, 30 Nov 2026. */
const RIDE_MEND = [0.25, 0.2, 0.12, 0.05];
const RIDE_SEEN = {
  longbarrow:(f, p, st, o) => `The heavy ground under the hill at Long Barrow is sour, and wants chalk; of which there is a whole down lying above it, though no tenant may break the turf for a pit without his landlord’s leave in writing. You write it upon a leaf of ${st}’s book, against the gatepost, with his pencil.

The pit is open by the month’s end, with forty loads gone down upon the clay; and the farm is entered as ${o}.`,
  kennet:(f, p, st, o) => `The floor of the cheese-loft at Kennet Bottom has gone through at one end; and as the cheeses must lie somewhere, ${called(f)} has them in the parlour, forty of them, upon the table and both the window-seats.

Your carpenter puts in two joists of oak and a new floor. The parlour is opened again upon the Sunday; and ${st} enters Kennet Bottom as ${o}.`,
  church:(f, p, st, o) => `The granary at Church Farm was built upon nine staddle stones, that no rat might climb to the corn. You count eight, and a heap of bricks; and upon the bricks, washing its face, a rat.

The ninth stone is found in the garden, where it carries a beehive; and being put back under its corner by four men and a lever, it brings Church Farm into ${st}’s book as ${o}.`,
  coldharbour:(f, p, st, o) => `The well at Coldharbour goes two hundred feet into the chalk; and the rope having parted some months since, with the bucket upon it, ${called(f)} has fetched every drop for the house and the stock from the Kennet, in a barrel, behind two horses.

You order forty fathom of rope from Newbury. It comes upon the Friday, when the two horses go back to the plough; and Coldharbour is entered as ${o}.`,
  starveall:(f, p, st, o) => `One corner of the stable at Starveall is held up by the shaft of a wagon, and the shaft is still fast to the wagon; so that ${called(f)}, who has had no other since the corner post went, carries ${p.his} dung to the field in a wheelbarrow.

You send the carpenter with a post of oak. The wagon is drawn out upon the Tuesday, before the whole family; and ${st} puts Starveall down as ${o}.`,
  commonpiece:(f, p, st, o) => `The quickset along the lane at Common Piece was planted without a guard rail, and has been eaten down every spring by whatever was driven past it; so that it stands, at this day, nine inches high.

Posts and rails are cut in your own coppice that week, and set by Saturday, and the first sheep to come down the lane look through them; upon which ${st} strikes out his last entry for the farm, and writes it ${o}.`,
  rooksnest:(f, p, st, o) => `The hedgerow oaks at Rooksnest, being timber, are yours, and no tenant may put a bill to them; and they have so grown out over the Long Ground that the wheat beneath them stands a foot shorter than the wheat in the sun. ${swCap(called(f))} walks you the whole line of it without a word.

Your woodman has the lower boughs off in three days, the lop going to the farm for firing; and Rooksnest is written down as ${o}.`,
  withymead:(f, p, st, o) => `The plank bridge over the brook at Withy Mead wants its two middle planks; and the cows, which will not jump, go round to the far pasture by the lane, a mile and a quarter, twice in the day.

You have it planked afresh from the Hall yard. The dairymaid, ${st} reports, is now at her pail before six; and he enters Withy Mead as ${o}.`,
  maddle:(f, p, st, o) => `The rabbits of the wood above Maddle Farm have eaten the barley for thirty yards out from the hedge; and ${called(f)}, who may not by ${p.his} agreement set so much as a wire there, has reckoned the loss in bushels, and carries the paper in ${p.his} hat.

Mudge goes up with the ferrets and four men, and takes two hundred and sixty couple in the week; and ${st} enters Maddle as ${o}.`
};
const rideSeen = (f, p, st, o) => `The pump in the yard at ${f.name} has drawn nothing but air since the frost; and ${called(f)}, that you may know how the house is served in the mean time, fills a kettle before you at the horse-pond, among the ducks.

A plumber comes out from Newbury with a new leather for the sucker; and ${st} enters ${f.name} as ${o}.`;
/* Called by the ride (engine.js) before the ride is entered, so that unridden() still speaks of the ride before this one. Returns a paragraph to follow the ride's own, or nothing. */
function rideMends(){
  if (typeof HASTE !== 'undefined' && HASTE) return '';   // a ride taken second in the season is ridden against the clock, and nothing is looked at
  if (unridden() > 0 || S.rodeMend === S.year) return ''; S.rodeMend = S.year;   // the year's one look is spent, whether or not anything is found
  const can = S.farms.filter(f => !f.void && f.id !== 'grange' && f.level !== 'rack' && f.cond < 4); if (!can.length) return '';
  let n = Math.random() * can.reduce((a, f) => a + 4 - f.cond, 0); const f = can.find(x => (n -= 4 - x.cond) < 0) || can[0];
  if (chance(RIDE_MEND[f.cond])) { f.cond++;
    return '\n\n' + capYoung((RIDE_SEEN[f.id] || rideSeen)(f, pro(f), steward(), ORDER_W[f.cond].toLowerCase())); }
  return ''; }
/* A farm in hand is farmed by a man the steward puts in, and makes about a fifth of its rent, or loses a little in a bad year. */
const ableOf = (f, hy) => means(hy) * farmF(f) * f.base * (0.86 + S.goodwill / 350);
const handMakes = (f, able) => Math.max(-0.075 * f.base, 0.175 * (able - 0.4 * f.base));
/* A farm stocked and farmed for the squire's own account (f.hand, upon a farm that is void) is another thing. He has the whole of what the corn makes, and bears the whole of what it costs to grow;
   and as the cost moves slowly and the price does not, what he clears is some three times as lively as the price. handRatio(y) is the year's profit as a share of what a tenant would give for the farm:
   about half in a middling year, not far short of twice the rent in 1800 and 1801, once and a half in 1812 and 1813, and a loss of two fifths of a year's rent in 1815. It never lets itself.
   A squire with wheat in his own barn at famine price (100s. and over) is talked of: two of goodwill for each such farm, at Michaelmas.
   The stock is bought at the price of the day (stockCost) and sold at fifteen in the hundred under it (stockSells) when the farm is let or sold. Ned, 30 Nov 2026. */
const HAND_FLOOR = -0.5, HAND_CAP = 1.8, FAMINE = 100;
const handRatio = y => { const x = wheatOf(y) / (64 + 1.5 * (y - FIRST_YEAR)) * (1 - (1 - (WEATHER[y] || 1)) * 0.25); return Math.max(HAND_FLOOR, Math.min(HAND_CAP, 3.2 * x - 2.65)); };
const farmedMakes = (f, hy) => { const v = handRatio(hy) * market(hy) * farmF(f) * f.base; return v > 0 ? v * (0.86 + S.goodwill / 350) : v; };
const stockCost = f => five(0.6 * f.base * (1 + wheatOf(S.year) / 75));
const stockSells = f => f.hand ? five(0.85 * stockCost(f)) : 0;
const handYear = () => S.season === 0 ? S.year - 1 : S.year;   // the harvest the next money comes out of
const handNow = f => five(f.hand ? farmedMakes(f, handYear()) : 2 * handMakes(f, ableOf(f, handYear())));
/* The two rent days. Called from beginSeason with the ledger's own line(). */
function rentDay(line){
  estateSync();
  const y = S.year, q = S.season, hy = q === 0 ? y - 1 : y;   // Lady Day rents are paid out of last year's harvest
  if (q === 0) ladyDay();
  if (S.gone && !goneNow()) delete S.gone;
  let racked = 0, easy = 0, n = 0, asked = false, kept = 0;
  const lax = unridden(), slack = Math.min(0.45, 0.05 * lax);
  if (q === 0 && lax > 0) for (const f of S.farms) if (!f.void && f.cond > 0 && chance(0.3)) { f.cond--; S.notes.push(`${f.name} is entered as ${ORDER_W[f.cond].toLowerCase()}. The thatch is off the great barn there, and no one has been sent to look at it.`); }
  if (q === 0 && unspent() && chance(0.6)) { const f = pick(S.farms.filter(x => !x.void && x.cond > 0)); if (f) { f.cond--;
    S.notes.push(`${f.name} is entered as ${ORDER_W[f.cond].toLowerCase()}. Not a shilling has been laid out upon the estate since ${S.laid ? FIRST_YEAR + Math.floor(S.laid / 4) : 'your uncle died'}.`); } }
  for (const f of S.farms){
    const able = means(hy) * farmF(f) * f.base * (0.86 + S.goodwill / 350) * (f.level === 'rack' && f.lease.type === 'will' ? 1.07 : 1);   // a racked man sells the straw off the farm and skimps the dung, and so finds the rent: it is the land that pays
    if (f.flush) f.K = Math.max(f.K, 2 * f.rent);   // a post-captain with a prize in the agent's hands pays reliably until the peace (src/events4.js)
    if (f.void && kingsHouse(f)) { f.void--; if (!f.void) relet(f); continue; }
    if (f.void && f.hand) { const v = farmedMakes(f, hy) / 2 * (0.88 + 0.24 * Math.random()); line(f.name + ', farmed in hand', v); S.yearIncome += Math.round(v);
      if (v <= -1) S.notes.push(`${f.name} has cost you ${fmt(-v)} this half-year in your own hands; the wheat off it having made ${wheatOf(hy)}s. the quarter, and the men who grew it their wages.`);
      if (q === 2 && wheatOf(hy) >= FAMINE) { add({goodwill:-2}); S.notes.push(`The wheat off ${f.name} is sold at Newbury in your name, at ${wheatOf(hy)}s. the quarter; and the price is known in the village before the wagon is home.`); } continue; }
    if (f.void) { const v = handMakes(f, able); line(f.name + ', in hand', v); S.yearIncome += Math.round(v); f.void--; if (!f.void) relet(f); continue; }
    if (f.lease.type === 'corn' || f.lease.corn) f.rent = five(LEVEL[f.lease.level || f.level] * 0.86 * f.base * farmF(f) * (0.5 * means(hy) + 0.5 * market(y)));
    const due = rentDue(f) / 2, surplus = able / 2 - due, val = lettingValue(f, y); let got = due;
    n++; if (rentDue(f) > 1.06 * val) racked++; else if (rentDue(f) < 0.92 * val) easy++;
    if (surplus >= 0) { const back = Math.min(f.arrears, surplus * 0.5); f.arrears -= back; got += back; f.K = Math.min(1.6 * f.rent, f.K + 0.3 * (surplus - back)); }
    else { f.K += surplus; if (f.K < 0) { const short = Math.min(due, -f.K); f.K = 0; got -= short; f.arrears += short; if (short >= 1 && pastOf(f).n) f.past.again = true;
      if (short >= 1) S.notes.push(capYoung(`${f.tenant} of ${f.name} is ${fmt(short)} short this half-year.`)); } }
    if (tenantHazard(f, surplus < 0) === 'fled') got = 0;
    { const g = goneNow(); if (g && g.id === f.id && g.kind === 'fled') got = 0; }   // his paper has waited over a rent day: a man who went by night pays nothing on the next
    if (slack && !f.flush && TENANT_IS(f) !== 'edmund') { const back = Math.round(got * slack); got -= back; kept += back; }
    line(f.name + ', ' + f.tenant, got); S.yearIncome += Math.round(got);
    if (f.arrears > 0.9 * f.rent && TENANT_IS(f) !== 'edmund') { S.notes.push(`${f.tenant} is gone from ${f.name}, owing ${fmt(f.arrears)}; the key was found upon a nail in the porch, and the farm is in hand.`); quit(f); add({goodwill:-3}); }
    else if (f.arrears > 0.25 * f.rent && (f.asked === undefined || S.t - f.asked >= 4) && !S.payQueue.includes(f.id) && ruleOwes(f)) { f.asked = S.t; S.notes.push(ruleOwed(f)); }   // the steward's rule covers him, and nobody is sent for
    else if (!asked && f.arrears > 0.25 * f.rent && (f.asked === undefined || S.t - f.asked >= 4) && !S.payQueue.includes(f.id)) { asked = true; f.asked = S.t; S.payQueue.push(f.id); if (pastOf(f).n) f.past.again = true; ordersDue(); later('cannotPay', 0); }
  }
  if (kept >= 1) S.notes.push(`${steward()} brings the half-year in ${fmt(kept)} short. The farms have not been ridden since ${riddenLast()}.`);
  if (S.trust) { const d = S.trust * (CONSOL_YIELD[y] || 5) / 200; line('Dividends from the trustees of the settlement', d); S.yearIncome += Math.round(d); }
  if (n) add({goodwill: Math.round(-3 * racked / n + 2 * easy / n)});
}

/* ---------- what the book shows, and what the squire may do from it ---------- */
function tenureOf(f){ if (f.void) return 'In hand'; const l = f.lease;
  return l.type === 'will' ? (l.corn ? 'From year to year, at a corn rent' : 'From year to year') : (l.type === 'corn' ? 'Corn rent' : 'Lease') + ' to Lady Day ' + l.ends; }
function rentRoll(){ estateSync(); const y = S.year, open = S.phase !== 'end' && !S.dead;
  return S.farms.map(f => { const will = !f.void && f.lease.type === 'will', waiting = S.letQueue.some(x => x.id === f.id);
    return {id:f.id, name:f.name, acres:f.acres, tenant:f.void ? '' : f.tenant, rent:f.void ? 0 : Math.round(rentDue(f)), value:lettingValue(f, y),
      tenure:tenureOf(f), order:ORDER_W[f.cond], cond:f.cond, condWas:foundOrder(f.id), means:f.void ? '' : MEANS_W[Math.min(4, Math.floor(f.K / Math.max(1, f.rent) / 0.3))],
      arrears:Math.round(f.arrears), level:f.level, own:!!f.own, abated:!!f.rebate, waiting, canLevel:open && will && !waiting, canOffer:open && will && !waiting && !(goneNow() && goneNow().id === f.id),
      makes:f.void ? handNow(f) : 0, farmed:!!(f.void && f.hand), stock:stockSells(f), wheat:wheatOf(handYear()), canLet:open && handOpen(f),
      state:f.void ? 'hand' : will ? 'will' : f.lease.type, corn:will && !!f.lease.corn, ends:will || f.void ? 0 : f.lease.ends, toRun:will || f.void ? 0 : Math.max(0, f.lease.ends - y)}; }); }
const LAND = {longbarrow:'Down and sheepwalk', kennet:'Wet clay, with the mill', church:'Strips in the open field', coldharbour:'Sound loam beyond the turnpike', starveall:'Thin chalk on the hill', commonpiece:'New ground off the common', rooksnest:'Mixed land under the hanger', withymead:'Meadow and osiers on the Lambourn', maddle:'Open down, nine miles from a market'};
/* For the Farms leaf of the book. held is ready to print; the rest is there for the page to draw as it likes. */
function farmsList(){ return rentRoll().map(f => { const bits = [f.farmed ? 'Farmed in hand' : f.tenure === 'In hand' ? 'In hand, no tenant' : f.tenure, f.order];
    if (f.abated) bits.push('A fifth abated'); if (f.arrears) bits.push('In arrear ' + fmt(f.arrears)); if (f.waiting) bits.push('Terms to be settled this quarter');
    const s = sellState(f.id);
    return Object.assign(f, s, {evict:evictCost(f.id), land:(f.id === 'church' && F('enclosed') ? 'Inclosed arable' : LAND[f.id]), tenant:f.farmed ? 'Under a bailiff of your own' : f.tenant || 'No tenant', held:bits.join('. ')}); }); }
/* Turning a tenant out. It may be done to any let farm at any time, and it is dear: the parish takes it hard and remembers it, the county thinks the less of a landlord who does it,
   a lease must be bought out at half a year's rent, arrears are lost, and the farm lies in hand a year before it lets again in worse order.
   evictCost(id) is what the page prints on the button. evictTenant(id, quiet) does it and returns what happened, or false. With quiet set it keeps no journal and draws nothing, for use from an event. */
const TENANT_IS = f => /Thorne/.test(f.tenant) ? 'thorne' : f.tenant === 'Edmund' ? 'edmund' : /Crabbe/.test(f.tenant) ? 'crabbe' : '';
/* What a tenant has been let off already. f.past: who (it ends with the tenancy), n (the times he was given time), last ('forgiven', 'abated' or 'stood'), year, sum;
   again is set upon the rent day he comes short after it, or is sent for a second time. Such a man may be turned out for a quarter of the blame, and after two chances for none:
   the parish counts as well as the steward does. Ned, 28 Nov 2026. */
const pastOf = f => f.past && f.past.who === f.tenant ? f.past : {who:f.tenant, n:0};
const spared = (f, last, sum) => { f.past = {who:f.tenant, n:pastOf(f).n + 1, last, year:S.year, sum}; };
const chances = f => { const h = pastOf(f); return h.again && f.arrears >= 1 ? h.n : 0; };
const blame = (f, full) => { const n = chances(f); return n >= 2 ? 0 : n === 1 ? Math.ceil(full / 4) : full; };
function evictCost(id){ const f = farm(id), open = S.phase !== 'end' && !S.dead; if (!f) return {can:false, fx:[]};
  const buy = f.lease.type === 'will' ? 0 : five(rentDue(f) / 2), can = open && !f.void && !!f.tenant && !S.letQueue.some(x => x.id === id) && S.money >= buy, who = TENANT_IS(f);
  const had = chances(f), g = blame(f, f.she ? 15 : 12), st = blame(f, 4), h = pastOf(f);
  const fx = had ? [g ? MINUS + g + ' Goodwill' : '', st ? MINUS + st + ' Standing' : '', had >= 2 ? 'Given time ' + (had === 2 ? 'twice' : numWords(had) + ' times') + ', and behind again. Nobody will blame you' : (h.last === 'stood' ? 'Given time' : 'Forgiven') + ' in ' + h.year + ', and behind again', MINUS + ' In hand a year, then let in worse order'].filter(Boolean)
    : [MINUS + (f.she ? '15' : '12') + ' Goodwill', MINUS + '4 Standing', MINUS + ' The parish remembers it', MINUS + ' In hand a year, then let in worse order'];
  if (buy) fx.push(MINUS + fmt(buy) + ' to buy out the lease'); if (f.arrears >= 1) fx.push(MINUS + fmt(f.arrears) + ' of arrears lost');
  if (can) { const m = five(farmedMakes(f, handYear())); fx.push((m < 0 ? MINUS : '+') + fmt(Math.abs(m)) + ' this year if you then stock it and farm it yourself, wheat being at ' + wheatOf(handYear()) + 's.'); }
  if (who === 'thorne') fx.push(MINUS + ' Abigail Thorne'); if (who === 'edmund') fx.push(MINUS + ' Edmund', MINUS + ' Henrietta', MINUS + '8 Household'); if (who === 'crabbe' && !F('crabbeGone')) fx.push(MINUS + ' Mr Crabbe');
  return {can, fx, buy, why:can ? '' : !open ? 'The books are closed.' : f.void || !f.tenant ? 'There is no tenant to turn out.' : S.money < buy ? 'The purse will not stand ' + fmt(buy) + ' to buy out the lease.' : 'Terms are being settled this quarter.'}; }
function evictTenant(id, quiet){ const c = evictCost(id); if (!c.can) return false; const f = farm(id), p = pro(f), who = TENANT_IS(f), was = f.tenant, st = steward();
  const had = chances(f);
  S.money -= c.buy; add({goodwill:-blame(f, f.she ? 15 : 12), standing:-blame(f, 4)}); if (!had) S.evicted = (S.evicted || 0) + 1;
  if (who === 'thorne') reg('thorne', -4, 'Turned out of Long Barrow'); if (who === 'crabbe' && !F('crabbeGone')) reg('crabbe', -3, 'His nephew turned out of Long Barrow');
  if (who === 'edmund') { reg('edmund', -4, 'Turned out of Kennet Bottom by his father'); reg('henrietta', -2, 'You turned Edmund out of his farm'); add({family:-8}); f.edmundOut = true; }
  f.void = 2; f.arrears = 0; f.lease = {type:'will'}; f.level = 'fair'; delete f.rebate; S.payQueue = S.payQueue.filter(x => x !== id);
  const said = had ? `${st} serves the notice at ${f.name} upon the Tuesday, with the arrears book under his arm lest it should be asked for; and ${was}, who does not ask for it, reads the paper through in the yard, and says that ${p.he} had looked for it at Lady Day.

Nobody comes up from the village to speak for ${p.him}. The sale is held upon the Friday week; and by the month’s end the key of ${f.name} hangs in the estate office, upon the nail next the arrears book.` : `${st} serves the notice at ${f.name} upon the Tuesday; and ${was}, having read it through in the yard, folds it, and puts it in ${p.his} pocket.

The stock is sold upon the Friday week, by a Wyvern auctioneer standing in a wagon; and by the month’s end the house is shut, the key hangs in the estate office, and the farm is in hand.`;
  if (!quiet) { S.journal.unshift({when:stamp(), title:'The Rent Roll', did:'Turned out ' + was + ' of ' + f.name}); save(); render(); }
  return said; }
const rentalNow = () => rentRoll().reduce((a, f) => a + f.rent, 0);
function setLevel(id, lvl){ const f = farm(id); if (S.phase === 'end' || S.dead || !f || !LEVEL[lvl] || f.void || f.lease.type !== 'will') return; f.level = lvl; save(); render(); }
function askLet(id, why){ if (S.letQueue.some(x => x.id === id)) return; S.letQueue.push({id, why}); later('leaseFalls', 0); }
function offerLease(id){ const f = farm(id); if (S.phase === 'end' || S.dead || !f || f.void || f.lease.type !== 'will') return; askLet(id, 'offer');
  S.journal.unshift({when:stamp(), title:'Rent roll', did:'Sent word to ' + f.tenant + ' about a lease of ' + f.name}); save(); render(); }

/* A lease granted from the farm's own paper, there and then. The terms are the choices of the letting paper after its first, which is to leave things alone;
   leaseTerms(id) lists them with what each does to the rent, and grantLease(id, i) signs one and returns what was said. S.leaseSaid keeps the last for the page to print under the farm. */
function asLetting(id, fn){ const x = {id, why:'offer'}; S.letQueue.unshift(x); try { return fn(byId('leaseFalls')); } finally { const i = S.letQueue.indexOf(x); if (i >= 0) S.letQueue.splice(i, 1); } }
function leaseTerms(id){ const f = farm(id); if (!f || f.void || f.lease.type !== 'will' || S.phase === 'end' || S.dead || S.letQueue.some(x => x.id === id) || (goneNow() && goneNow().id === id)) return [];
  return asLetting(id, e => e.choices.slice(1).map((c, i) => ({i, on:!c.if || c.if(), label:lab(c), note:typeof c.note === 'function' ? c.note() : c.note || ''})).filter(c => c.on)); }
function grantLease(id, i){ if (!leaseTerms(id).some(c => c.i === i)) return false; const f = farm(id);
  const said = asLetting(id, e => { const c = e.choices[i + 1], did = lab(c), text = c.go(); S.journal.unshift({when:stamp(), title:'The Letting of ' + f.name, did}); return text; });
  S.leaseSaid = {id, t:S.t, text:said}; save(); render(); return said; }

/* A farm in hand lets itself after a year, a grade the worse, to whoever will have it. The squire need not wait: handTerms(id) lists three ways of letting it now,
   handText(id) is the steward's paper, and letHand(id, i) lets it and returns what was said. As it stands, cheap and worse; put in repair first, which costs a fifth of a year's rent
   and has the full rent upon a seven years' lease; or fourteen years at an easy rent to a young man who covenants to mend it. Not the house the King's physicians hold. Ned, 28 Nov 2026. */
const handOpen = f => !!f && !!f.void && S.phase !== 'end' && !S.dead && !(typeof kingHeld === 'function' && kingHeld() && S.king.id === f.id);
const handRepair = f => five(0.2 * lettingValue(f, S.year));
const HAND = [
  {t:() => 'Let it as it stands, to the first man who offers.', r:f => five(0.85 * lettingValue(f, S.year)), note:(f, r) => '+' + fmt(asPaid(r)) + ' a year, from year to year. The farm a step worse', go:(f, r, n) => { f.cond = Math.max(0, f.cond - 1); f.lease = {type:'will'}; f.level = 'fair'; f.K = 0.3 * r;
    return `${n[0]} of ${n[1]} has ${f.name} from year to year at ${fmt(asPaid(r))}, having seen it upon a wet afternoon from the back of a horse. He comes in on the Thursday with one wagon; and ${steward()}’s man, in giving up the keys, is asked whether the kitchen chimney always did that.`; }},
  {t:() => 'Put the house and gates in repair, and advertise a lease.', can:f => S.money >= handRepair(f), r:f => lettingValue(f, S.year), note:(f, r) => '−' + fmt(handRepair(f)) + ' for the repairs. +' + fmt(asPaid(r)) + ' a year, fixed for seven years', go:(f, r, n) => { const cost = handRepair(f); add({money:-cost}); S.laid = S.t; f.lease = {type:'term', ends:S.year + 7, years:7, level:'fair'}; f.level = 'fair'; f.K = 0.4 * r;
    return `Two carpenters and a thatcher are a fortnight at ${f.name}, for which ${steward()} pays them ${fmt(cost)}; and the Mercury has it upon the three Saturdays following.

“To be LETT upon Lease, and entered upon forthwith, a compact and desirable FARM, called ${f.name.toUpperCase()}, in the Parish of Hatherley, Berks; containing ${f.acres} Acres, more or less, with the House and Buildings in complete Repair. For Particulars apply to Mr ${steward()}, at Hatherley Hall.”

Six men come to view it, and one of them brings his wife; upon whose report of the dairy ${n[0]} of ${n[1]} signs for seven years at ${fmt(asPaid(r))}.`; }},
  {t:f => `Fourteen years at an easy rent, the incomer ${mendOf(f).t}.`, r:f => five(0.85 * lettingValue(f, S.year)), note:(f, r) => '+' + fmt(asPaid(r)) + ' a year, fixed for fourteen years. +Goodwill; the farm a step better by Lady Day', go:(f, r, n) => { f.lease = {type:'term', ends:S.year + 14, years:14, level:'easy', drain:true}; f.level = 'easy'; f.K = 0.5 * r; add({goodwill:1});
    return `${steward()} writes to a ${n[0]} of ${n[1]}, a young man with his father’s stock and no farm to put it upon; who walks ${f.name} in a morning, and agrees for fourteen years at ${fmt(asPaid(r))}, covenanting ${mendOf(f).cov}.

He asks only that the lease may bear date from the day his wagons come. They come upon the Monday.`; }},
  {own:true, t:() => 'Stock it, and farm it yourself under a bailiff.', can:f => S.money >= stockCost(f), r:f => 0,
    note:f => { const m = five(farmedMakes(f, handYear())); return MINUS + fmt(stockCost(f)) + ' for stock. ' + (m < 0 ? MINUS : '+') + fmt(Math.abs(m)) + ' this year, wheat being at ' + wheatOf(handYear()) + 's.; more when it is dearer, and a loss when it is cheap. −Goodwill in a famine year'; },
    go:f => { const cost = stockCost(f), st = steward(); add({money:-cost}); S.laid = S.t; f.hand = {t:S.t, paid:cost}; f.void = 2;
      return `${st} is a fortnight in the buying. He has two hundred ewes at Ilsley, where he is known, and gives the price that is asked; and eight horses, three ploughs and a wagon at a sale beyond Hungerford, where he is not, and gets them cheaper. The whole, with the seed, comes to ${pounds(cost)}.

A bailiff is found out of Wiltshire, at forty pounds a year and his house; who walks the ${f.acres} acres with ${st} upon the first morning, and says at every gate that it wants dung.

${f.name} is entered in the book under your own name; and in the column for rent ${st} has drawn a line.`; }}
];
/* The stock of a farm given up, sold upon the premises: the bill, and what it made against what it cost. */
function stockSold(f){ const got = stockSells(f), paid = f.hand.paid; delete f.hand; add({money:got});
  return `“To be SOLD by AUCTION, by Mr Skinner, upon the Premises at ${f.name.toUpperCase()}, on Thursday next, at Eleven o’Clock, all the LIVE and DEAD STOCK of a Gentleman quitting the Farm; comprising Ewes, Cart Horses, Ploughs, Harrows, and a Wagon. Six Months’ Credit upon approved Security.”

Mr Skinner knocks down the last lot a little after four; and his clerk’s paper, cast up upon the tailboard, comes to ${pounds(got)}. The same stock was bought for ${pounds(paid)}.

`; }
function handTerms(id){ const f = farm(id); if (!handOpen(f)) return [];
  return HAND.map((c, i) => ({i, own:!!c.own, label:c.t(f), note:c.note(f, c.r(f)) + (f.hand ? '. +' + fmt(stockSells(f)) + ' for the stock, sold' : ''), off:!!c.can && !c.can(f)})).filter(c => !(c.own && f.hand)); }
function handText(id){ const f = farm(id), st = steward(), makes = handNow(f);
  if (f.hand) { const w = numWords(wheatOf(handYear())) + ' shillings the quarter', r = pounds(asPaid(lettingValue(f, S.year)));
    return `${st} has been down to ${f.name} with a slate; for the bailiff there, who was bred a carter and reads nothing but print, keeps the whole of his accounts in chalk upon the inside of the granary door, and they must be copied before the rain gets at them.

“Wheat being at ${w} in Newbury market, sir, the farm, by the door, ${makes > 0 ? `should make you ${pounds(makes)} in the year; where a tenant would give ${r}` : makes < 0 ? `is like to cost you ${pounds(-makes)} in the year; and a tenant would give ${r}` : `will pay its wages this year, and no more; and a tenant would give ${r}`}.”

He turns the slate over.

“Mr Skinner would sell the stock for you, live and dead, at about ${pounds(stockSells(f))}; and there are men enough who would take the farm after him.”`; }
  return `${f.name} is in hand, with a man of ${st}’s put in to feed the stock; and ${st}, who rides down every Monday to see what the man has done there, finds upon each Monday that it is rather less.

“The land is ${ORDER_W[f.cond].toLowerCase()} yet, sir, but the house wants a fire in it,” he says. “I could let it to-morrow as it stands, to a man who would not look at the roof. A better sort of tenant looks at the roof first.”

He has cast up what the ${f.acres} acres are like to make this year in your own hands; and the paper, which he gives you folded, says ${makes > 0 ? fmt(makes) : makes < 0 ? 'a loss of ' + fmt(-makes) : 'nothing'}.`; }
function letHand(id, i){ const t = handTerms(id).find(x => x.i === i); if (!t || t.off) return false; const f = farm(id), c = HAND[i], r = c.r(f), n = incomer();
  if (c.own) { const said = c.go(f); S.journal.unshift({when:stamp(), title:'The Farming of ' + f.name, did:t.label}); S.leaseSaid = {id, t:S.t, text:said}; save(); render(); return said; }
  const sale = f.hand ? stockSold(f) : '';
  delete f.void; delete f.rebate; Object.assign(f, {tenant:n[0], she:false, rent:r, arrears:0, since:S.year}); const said = sale + c.go(f, r, n);
  S.journal.unshift({when:stamp(), title:'The Letting of ' + f.name, did:t.label}); S.leaseSaid = {id, t:S.t, text:said}; save(); render(); return said; }

/* Now and then a tenancy ends without anybody's leave: the tenant dies, or is gone in the night with the half-year unpaid.
   It is rare, a little under one such in a life of three farms. A man goes the sooner where the rent is racked, the year has not made the rent,
   he is behind already, and no lease holds him; a death comes the sooner to a tenant of twenty years' standing. One at a time, and never to the people the story needs. */
function tenantHazard(f, lean){ if (S.gone || S.t < 4 || !f.tenant || f.flush || TENANT_IS(f) || (f.id === 'longbarrow' && !f.thorneDone) || S.letQueue.some(x => x.id === f.id) || S.payQueue.includes(f.id)) return '';
  const y = S.year, racked = rentDue(f) > 1.06 * lettingValue(f, y), held = f.lease.type !== 'will' && f.lease.ends - y >= 2;
  const dies = 0.004 + (y - (f.since || 1788) >= 20 ? 0.004 : 0), flits = 0.002 * (racked ? 2 : 1) * (lean ? 2.5 : 1) * (f.arrears >= 1 ? 2 : 1) * (held ? 0.4 : 1), r = Math.random();
  const kind = r < dies ? 'dead' : r < dies + flits ? 'fled' : ''; if (!kind) return '';
  S.gone = {id:f.id, kind, who:f.tenant, owed:kind === 'fled' ? Math.round(rentDue(f) / 2) : 0}; later('tenantGone', 0); return kind; }
const goneAt = () => { const g = S.gone, f = g && farm(g.id); return f ? Object.assign({f}, g) : null; };
const goneNow = () => { const g = goneAt(); return g && !g.done && !g.f.void && g.f.tenant === g.who ? g : null; };
const surname = f => f.tenant.split(' ').pop();
const heirOf = f => f.she ? {name:'young Mr ' + surname(f), she:false, called:'Her son', p:pro({})} : {name:'Widow ' + surname(f), she:true, called:'The widow', p:pro({she:true})};
const goneDone = () => { S.gone.done = true; };

ev({ id:'tenantGone', follow:true, cond:() => !!goneNow(), cut:() => 'tenantGone-' + ((goneAt() || {}).kind || 'dead'),
  get title(){ const g = goneAt(); return g ? (g.kind === 'dead' ? 'A Death at ' : 'An Empty House at ') + g.f.name : 'A Farm Without a Tenant'; },
  text:() => { const {f, kind, owed} = goneNow(), p = pro(f), st = steward(), h = heirOf(f);
    if (kind === 'dead') return `${f.tenant} of ${f.name} was taken ill at Newbury market upon the Thursday, between the corn and the sheep; and being brought home in ${p.his} own cart, died there upon the Saturday night.

${p.He} had the farm since ${f.since || 1788}. ${st}, who went to the burying, has brought the rent book back with him, in which ${f.arrears >= 1 ? `${fmt(f.arrears)} is carried forward against the name` : 'the half-year is entered as paid'}.

${h.she ? `The widow is in the passage, in a black that was dyed on Monday` : `Her son is in the passage, with crape upon his hat`}; and what ${h.p.he} has come to ask is, whether ${h.p.he} may keep the farm.`;
    return `The kitchen chimney at ${f.name} has not smoked since Sunday; and ${st}, riding down upon the Tuesday for the half-year, found the door on the latch, the dresser bare, and the clock gone from the wall.

“${p.He} went by night, sir, with two wagons; and the Hungerford gate took ${p.his} toll at four in the morning.”

${st} lays the rent book open upon the table.

“${cap1(pounds(owed))}, the half-year. ${p.He} has left the dung, the wheat that is in the ground, and a lame mare.”`; },
  choices:[
    {t:() => `Let ${heirOf(goneNow().f).p.him} hold on at the same rent.`, if:() => goneNow().kind === 'dead', note:() => rentNote(goneNow().f, goneNow().f.rent, '+Goodwill'), go:() => { const {f} = goneNow(), h = heirOf(f), st = steward(); goneDone();
      f.tenant = h.name; f.she = h.she; f.K *= 0.6; f.since = S.year; add({goodwill:4});
      return `“You may tell ${h.p.him} so.”

${st} tells ${h.p.him} in the passage, with the door open; and ${h.name} is entered in the book at ${fmt(Math.round(rentDue(f)))}, upon the line below the old name, through which ${st} has ruled twice.`; }},
    {t:'Advertise the farm in the Mercury.', if:() => goneNow().kind === 'dead', note:() => rentNote(goneNow().f, goneBid(goneNow().f), 'fixed for seven years, with a new tenant. −Goodwill'), go:() => { const {f} = goneNow(), h = heirOf(f), st = steward(), n = incomer(), r = goneBid(f); goneDone();
      f.tenant = n[0]; f.she = false; f.rent = r; f.arrears = 0; f.lease = {type:'term', ends:S.year + 7, years:7, level:'fair'}; f.level = 'fair'; f.since = S.year; f.K = 0.4 * r; delete f.rebate; add({goodwill:-5});
      return `The Mercury has it upon the Monday.

“To be LETT, and entered upon immediately, ${f.name.toUpperCase()}, in the Parish of Hatherley, Berks; consisting of ${f.acres} Acres of Arable, Meadow and Pasture, with a good House, Barns and Yards. Enquire of Mr ${st}, at Hatherley Hall. None but Principals will be treated with.”

Four men ride over to see it; and ${n[0]} of ${n[1]}, who bids ${fmt(asPaid(r))}, has it for seven years. ${h.name} is gone to Hungerford by the carrier’s cart, with the clock upon ${h.p.his} knees.`; }},
    {t:'Take the farm in hand for a year.', if:() => goneNow().kind === 'dead', note:'In hand a year, then let in worse order. −Goodwill', go:() => { const {f} = goneNow(), h = heirOf(f), st = steward(); goneDone(); quit(f); add({goodwill:-3});
      return `${st} takes the keys of the granary, and puts a man in to feed the stock; and ${h.name}, who is given until the month’s end, is out in nine days.

${f.name} is in hand.`; }},
    {t:'Sell what is left, and take the farm in hand.', if:() => goneNow().kind === 'fled', note:() => '+' + fmt(goneLeft(goneNow().f)) + ' from the sale. In hand a year', go:() => { const {f} = goneNow(), got = goneLeft(f), st = steward(); goneDone(); quit(f); add({money:got});
      return `The wheat is valued as it stands, and sold with the dung to the next farm; the mare makes four pounds at Wyvern, to a man who has not seen her walk; and the whole comes to ${pounds(got)}.

${st} puts a man in. ${f.name} is in hand.`; }},
    {t:'Send Mr Spurling’s clerk to Bristol after the wagons.', if:() => goneNow().kind === 'fled' && S.money >= 25, note:'£25 to the attorney. The half-year, if the man is found', go:() => { const {f, owed, who} = goneNow(), p = pro(f), found = chance(0.45); goneDone(); quit(f); add({money:-25 + (found ? owed : 0)});
      return found ? `The clerk is ten days about it, and finds the wagons in the yard of an inn upon the Welsh Back, with ${who} at breakfast in the parlour, and a passage taken for Philadelphia.

${p.He} pays ${pounds(owed)} upon the breakfast table, in notes, sooner than be taken up for it; and Mr Spurling’s account, which comes by the same post, is twenty-five pounds.

${f.name} is in hand.` : `The clerk is three weeks about it; and brings back, with an account for twenty-five pounds, the name of a ship that cleared from Bristol for Philadelphia upon the ninth.

${f.name} is in hand.`; }},
    {t:'Let it to the first man who will take it as it stands.', if:() => goneNow().kind === 'fled', note:() => rentNote(goneNow().f, five(0.9 * lettingValue(goneNow().f, S.year)), 'from year to year. The farm a step worse'), go:() => { const {f} = goneNow(), st = steward(); goneDone(); relet(f); S.notes.pop();
      return `${st} has it let within the week, to ${f.tenant}, who walks the wheat with his hands behind him, and says that he has seen worse.

The rent is ${fmt(asPaid(f.rent))}, from year to year; and nothing is said upon either side about the hedges.`; }}
  ]});
const goneBid = f => Math.max(f.rent, five(1.04 * lettingValue(f, S.year)));
const goneLeft = f => five(0.15 * f.rent);

/* ---------- papers ---------- */
function letting(){ while (S.letQueue && S.letQueue.length){ const x = S.letQueue[0], f = farm(x.id); if (f && !f.void && f.lease.type === 'will') return {f, why:x.why}; S.letQueue.shift(); } return null; }
function owing(){ while (S.payQueue && S.payQueue.length){ const f = farm(S.payQueue[0]); if (f && !f.void && f.arrears >= 1) return f; S.payQueue.shift(); } return null; }
function sign(f, type, years, level, rent){ f.lease = type === 'will' ? {type:'will'} : {type, ends:S.year + years, years, level}; f.level = level; if (rent) f.rent = rent; if (!f.since) f.since = 1788; S.letQueue.shift(); }
/* What a choice on the letting paper does to the rent now paid: the change, not the rent itself, which the squire has already. */
/* The rent itself, and after it what that is against the rent now paid. */
const rentNote = (f, r, tail) => { const d = asPaid(r) - asPaid(f.rent); return fmt(asPaid(r)) + ' a year (' + (d > 0 ? '+' + fmt(d) : d < 0 ? '−' + fmt(-d) : 'as it stands') + '), ' + tail; };
const willNext = f => { const v = lettingValue(f, S.year); return five(v > f.rent ? Math.min(v, f.rent * 1.12) : Math.max(v, f.rent * 0.9)); };
const cornNow = f => five(0.86 * f.base * farmF(f) * (0.5 * means(S.year - 1) + 0.5 * market(S.year)));
const LONG_LEASE = 0.96;   // fourteen years are bought with a twenty-fifth off the rent
const covenants = `no two white straw crops together, no hay or straw sold off the farm, the hedges kept`;
/* What each farm most wants doing, and what an easy lease binds its tenant to do. t: upon the choice; cov: in the lease; seen: the Monday after; done: at Lady Day. */
const MEND = {
  longbarrow:{t:'to puddle the down pond and turf the fold-banks', cov:'to puddle the pond upon the down afresh with clay and straw, and to turf the banks of the sheep-fold', seen:p => `a cart of clay stands at the down pond, and two men are treading straw into it`, done:'has puddled the pond upon the down and turfed the fold-banks'},
  kennet:{t:'to scour the ditches to the river', cov:'to scour every ditch between the lane and the Kennet, and to cut the pollards that have fallen across them', seen:p => `four men are in the long ditch, to the waist`, done:'has scoured the ditches down to the Kennet and cut the fallen pollards'},
  church:{t:'to plash the hedges and hang new gates', cov:'to plash the hedges upon the glebe side, and to hang eleven new gates of oak', seen:p => `a hedger from Kintbury is in the glebe hedge with his bill`, done:'has plashed the hedges and hung eleven oak gates'},
  coldharbour:{t:'to pick the flints and stone the farm road', cov:'to pick the flints off the upper fields, and to lay them in the farm road', seen:p => `every child at Coldharbour is in the upper field with a basket`, done:'has picked the upper fields and laid the flints in the farm road'},
  starveall:{t:'to stub up the gorse', cov:'to stub up the gorse from the thirty acres under the wood, and to burn it where it lies', seen:p => `there is smoke under the wood until dark`, done:'has stubbed and burnt the gorse under the wood'},
  commonpiece:{t:'to level the ant-hills and the old ridges', cov:'to cut and carry the ant-hills, and to plough down the old ridges', seen:p => `a team is upon the old ridges, going across them`, done:'has cut the ant-hills and ploughed the old ridges level'},
  rooksnest:{t:'to thatch the barn and the stable anew', cov:`to thatch the barn and the stable anew, with wheat straw of the farm’s own growing`, seen:p => `the thatcher’s ladder is against the barn`, done:'has new thatched the barn and the stable'},
  withymead:{t:'to mow out the rushes and open the grips', cov:'to mow the rushes from the mead twice in every summer, and to open the grips', seen:p => `a man is in the mead with a spade, opening the first grip`, done:'has mown the rushes twice and opened the grips'},
  maddle:{t:'to clean the old arable of couch', cov:'to fallow the old arable, and to fork out and burn the couch', seen:p => `the couch is burning in forty heaps upon the old arable`, done:'has fallowed the old arable and burnt the couch in heaps'}
};
const mendOf = f => MEND[f.id] || {t:'to drain and fence', cov:'to lay stone drains in the wet grounds, and to plant quick along the lane', seen:p => `there are two loads of stone at ${p.his} gate`, done:'has drained and fenced'};

/* The tenant in the paper is the tenant in the cut (Ned, 19 Dec 2026): a widow has her own, Mrs Thorne hers, and the men take three by turns. */
const LET_CUTS = ['leaseFalls', 'letting-yard', 'letting-sign'];
function letCut(f){ if (!f) return 'leaseFalls'; if (f.tenant === 'Mrs Thorne') return 'thorneLease'; if (f.she) return 'letting-widow'; let h = S.t; for (const c of f.id) h += c.charCodeAt(0); return LET_CUTS[h % LET_CUTS.length]; }
ev({ id:'leaseFalls', follow:true, cond:() => !!letting(), cut:() => letCut((letting() || {}).f),
  get title(){ const x = letting(); return x ? 'The Letting of ' + x.f.name : 'A Letting'; },
  text:() => { const {f, why} = letting(), p = pro(f), st = steward(), val = asPaid(lettingValue(f, S.year)), bid = fmt(asPaid(five(lettingValue(f, S.year) * 1.13))), had = fmt(asPaid(f.rent));
    if (f.tenant === 'Mrs Thorne') meet('thorne');
    if (why === 'offer') return `You have sent word to ${f.tenant}, who holds ${f.name} from year to year at ${had}, that ${p.he} may have a lease of it.

${p.He} comes up to the Hall on Saturday in ${p.his} market coat, by which time ${st} has the valuation ready upon a half sheet; and this puts the farm at ${fmt(val)} upon a lease, though a stranger, he says, would give ${bid}.

“What term, sir?” says ${f.tenant}.`;
    /* Leases that are out together are settled at one sitting, the tenants coming in one after another (pacing.js, next). The second and the later ones are let in by these. Ned, 29 Nov 2026. */
    const sat = S.sitting && S.sitting.t === S.t ? S.sitting.n : 0;
    if (sat === 1 || (sat > 1 && S.letQueue.length > 1)) return `${capYoung(f.tenant)} of ${f.name} has waited in the passage through the whole of the last, and comes in as the door is held; ${p.his} lease of the ${f.acres} acres, at ${had} a year, being out upon the same Lady Day.

${st} turns his half sheet over. Upon this side of it he has ${f.name} at ${fmt(val)} to a good tenant upon a lease, and against that, in pencil, the ${bid} which a stranger has offered by letter.

${capYoung(f.tenant)} has brought the old lease in ${f.she ? 'her basket' : 'his hat'}.`;
    if (sat > 1) return `There remains ${f.name}, of ${f.acres} acres, which ${f.tenant} has had at ${had}; and ${f.tenant}, having been the last to come up the drive, is the last to be called in.

${st}, who has by this time no need of his half sheet, puts the farm at ${fmt(val)} upon a lease, and has a letter in his pocket for ${bid}.

The old lease is laid upon the table, and ${f.tenant} stands back from it.`;
    return `The lease of ${f.name} ${S.season === 0 ? 'is out this Lady Day' : 'ran out at Lady Day'}, ${f.tenant} having had the ${f.acres} acres at ${had} a year.

${st} has walked the farm, and brings his valuation upon a half sheet, by which he puts it at ${fmt(val)} to a good tenant upon a lease; and he has two letters in his pocket from men who would give ${bid}.

${f.tenant} is in the hall, and has brought the old lease with ${p.him}.`; },
  choices:[
    /* Ned, 4 Dec 2026: five answers when a lease is out. Seven years; fourteen with the mending; from year to year at a corn rent; farm it; the best bidder.
       The plain fourteen years and the fourteen at a corn rent are gone, though leases of either kind already signed run their term. This first answer is seen only where the squire has sent for a tenant who holds from year to year, and it leaves him as he is. */
    {t:'Leave things as they are.', if:() => letting().why === 'offer', note:() => { const {f} = letting(); return f.lease.corn ? rentNote(f, f.rent, 'as wheat sells at Wyvern') : rentNote(f, willNext(f), 'and moved again each Lady Day'); }, go:() => { const {f} = letting(), p = pro(f), corn = f.lease.corn, lvl = f.level; sign(f, 'will', 0, corn ? lvl : 'fair'); if (corn) f.lease.corn = true;
      return `Nothing is signed. ${f.tenant} pays the half-year, and asks whether the barn roof is ${p.his} to mend or yours; and ${steward()} enters ${f.name} in the book as held from year to year.`; }},
    {t:'A lease of seven years.', note:() => rentNote(letting().f, lettingValue(letting().f, S.year), 'fixed for seven years'), go:() => { const {f} = letting(), r = lettingValue(f, S.year); sign(f, 'term', 7, 'fair', r);
      return `The lease, being engrossed upon one skin at Wyvern, is read over in the steward’s room, and ${f.tenant} signs. The rent is ${fmt(asPaid(r))} until Lady Day ${S.year + 7}.`; }},
    {t:() => `Fourteen years at an easy rent, the tenant ${mendOf(letting().f).t}.`, note:() => rentNote(letting().f, five(0.88 * lettingValue(letting().f, S.year)), 'fixed for fourteen years. +Goodwill; the farm a step better by Lady Day'), go:() => { const {f} = letting(), p = pro(f), r = five(0.88 * lettingValue(f, S.year)); sign(f, 'term', 14, 'easy', r); f.lease.drain = true; add({goodwill:3});
      if (f.tenant === 'Mrs Thorne') reg('thorne', 1, 'You gave her fourteen years at a rent she could mend the farm on');
      return `The rent is set at ${fmt(asPaid(r))} for fourteen years, ${f.tenant} covenanting ${mendOf(f).cov}; and ${p.he} asks to take the lease home and read it.

On Monday ${mendOf(f).seen(p)}.`; }},
    {t:'Advertise the farm and take the best bidder.', note:() => rentNote(letting().f, five(1.13 * lettingValue(letting().f, S.year)), 'fixed for seven years, with a new tenant. −Goodwill'), go:() => { const {f} = letting(), r = five(1.13 * lettingValue(f, S.year)), old = f.tenant, n = incomer();
      if (old === 'Mrs Thorne') reg('thorne', -4, 'You advertised Long Barrow over her head'); if (old === 'Edmund') { reg('edmund', -3, 'You let Kennet Bottom over his head'); add({family:-6}); f.edmundOut = true; }
      f.tenant = n[0]; f.she = false; f.K = 0.3 * r; f.arrears = 0; f.since = S.year; sign(f, 'term', 7, 'rack', r); add({goodwill:-5});
      return `The notice being in the Mercury two Saturdays running, nine letters come; of which the best is from a ${n[0]} of ${n[1]}, who offers ${fmt(asPaid(r))}, and has not seen the farm.

${old} leaves with two wagons and a crate of fowls, and ${n[0]} signs for seven years.`; }},
    {t:() => letting().why === 'offer' ? 'From year to year still, but at a corn rent.' : `Let ${pro(letting().f).him} hold on from year to year, at a corn rent.`, if:() => !letting().f.lease.corn, note:() => rentNote(letting().f, cornNow(letting().f), 'this year, and after that as wheat sells at Wyvern. No lease signed'), go:() => { const {f} = letting(), p = pro(f), st = steward(); sign(f, 'will', 0, 'fair'); f.lease.corn = true;
      f.rent = cornNow(f);
      return `No lease is drawn. ${st}, having the Wyvern prices of the last three market days out of the Mercury, turns the rent of ${f.name} into quarters of wheat, and the wheat back again into money; by which working, gone through twice upon his half sheet, it comes this year to ${fmt(asPaid(f.rent))}.

${f.tenant}, who is to hold from year to year and to pay as the market pays ${p.him}, asks what wheat made on Thursday; and is told ${numWords(wheatOf(handYear()))} shillings the quarter.`; }},
    /* A lease that has run its term gives the tenant no claim, and the farm may be taken in hand without a notice to quit: his stock at a valuation if the purse will stand it, and a caretaker if it will not. Ned, 30 Nov 2026. */
    {t:'Give no new lease. Take the stock at a valuation, and farm it yourself.', if:() => letting().why !== 'offer',
      note:() => { const {f} = letting(), cost = stockCost(f), m = five(farmedMakes(f, handYear())); return S.money >= cost ? MINUS + fmt(cost) + ' for the stock. ' + (m < 0 ? MINUS : '+') + fmt(Math.abs(m)) + ' this year, wheat being at ' + wheatOf(handYear()) + 's.; more when it is dearer, and a loss when it is cheap. −Goodwill' : 'The purse will not stand ' + fmt(cost) + ' for the stock. In hand a year, then let in worse order. −Goodwill'; },
      go:() => { const {f} = letting(), p = pro(f), st = steward(), old = f.tenant, cost = stockCost(f), can = S.money >= cost;
        if (old === 'Mrs Thorne') reg('thorne', -4, 'You took Long Barrow in hand when her lease was out'); if (old === 'Edmund') { reg('edmund', -3, 'You took Kennet Bottom in hand over his head'); add({family:-6}); f.edmundOut = true; }
        S.letQueue.shift(); S.payQueue = S.payQueue.filter(x => x !== f.id); Object.assign(f, {void:2, arrears:0, lease:{type:'will'}, level:'fair'}); delete f.rebate; add({goodwill:-4});
        if (!can) return `“There will be no new lease, ${old}.”

As the purse will not stand ${pounds(cost)} for ${p.his} stock, ${p.he} drives it before ${p.him} to Wyvern market, and is out by the month’s end.

${st} puts a man in. ${f.name} is in hand.`;
        add({money:-cost}); S.laid = S.t; f.hand = {t:S.t, paid:cost};
        return `“There will be no new lease, ${old}; I mean to farm it.”

${p.He} takes up the old one from the table, and asks only who is to value.

Two valuers walk ${f.name} upon the Wednesday, one for each side, with a third man from Hungerford to stand between them; and what they cannot agree in the rickyard they agree at the Bear, the ewes, the horses and the wheat in the ground being put at ${pounds(cost)}. ${old} is paid upon the Friday in notes, counts them twice in the porch, and leaves by the Hungerford road.

${st} has a bailiff out of Wiltshire by the month’s end, at forty pounds a year and his house.`; }}
  ]});
/* A rent settled in the hall the same quarter makes Crabbe's memorandum of it upon Lady Day stale: the farm's name comes out of that note, and the note with it if no other farm is left in it. */
{ const head = 'Rents from year to year, moved this Lady Day: ';
  const unsay = f => { if (!f || !Array.isArray(S.notes)) return; S.notes = S.notes.map(n => { if (typeof n !== 'string' || !n.startsWith(head)) return n;
    const rest = n.slice(head.length).replace(/\.$/, '').split('; ').filter(x => !x.startsWith(f.name + ' to ')); return rest.length ? head + rest.join('; ') + '.' : null; }).filter(n => n !== null); };
  const e = byId('leaseFalls'); if (e) e.choices.forEach(c => { const g = c.go; c.go = function(){ const l = letting(), f = l && l.f, r = g.apply(this, arguments); unsay(f); return r; }; }); }

/* The steward's rule for arrears. A player's report, 29 Nov 2026: the same asking, one farm at a time, through the last two years, crowded out the family's papers.
   Ned the same day: the steward is not to settle leases, which come up to the squire as they always did; he is to deal only with arrears, where each man asks what the last one asked.
   So the squire may give the steward a rule once. S.orders = {k, pay:'stand'|'half'|'note'}, or nothing. An arrear is then dealt with twice by the rule and noted in the ledger,
   and the third time the man is brought up as before (the third arrears paper has the notices and the bailiff in it, which are the squire's to send).
   The paper crabbeOrders asks for the rule: once, when a man is behind and the squire has had an arrears paper already; again after the Sunday Coats of 1814;
   and whenever it is sent for from a farm's page (ordersAsk). S.ordersAsked 1 or 2, S.ordersWhy 'pile', 'coats' or 'sent'. */
const ORDERS = {
  stand:{pay:'stand', line:'Carried forward against the name'},
  half:{pay:'half', line:'The half struck off, and the rest carried forward'},
  note:{pay:'note', line:'A note of hand taken at five per cent'} };
const ruleOwes = f => !!(S.orders && S.orders.pay) && pastOf(f).n < 2;
function ruleOwed(f, brief){ const k = S.orders.pay, st = steward(), a = fmt(f.arrears), who = f.tenant.replace(/^young /, 'Young '); if (pastOf(f).n) f.past.again = true;
  if (k === 'half') { const half = Math.round(f.arrears / 2); spared(f, 'forgiven', half); f.arrears -= half; add({goodwill:2}); if (f.tenant === 'Mrs Thorne') reg('thorne', 1, 'You struck off the half of her arrears');
    return brief ? `${who}, ${a} behind, the half struck off.` : capYoung(`${f.tenant} of ${f.name} being ${a} behind, ${st} has struck off the half, by the rule, and carried forward ${fmt(f.arrears)}.`); }
  if (k === 'note') { spared(f, 'stood', f.arrears); f.arrears = Math.round(f.arrears * 1.05);
    return brief ? `${who}, ${a} behind, note of hand for ${fmt(f.arrears)}.` : capYoung(`${f.tenant} of ${f.name} being ${a} behind, ${st} has taken ${pro(f).his} note of hand, by the rule, for ${fmt(f.arrears)}.`); }
  spared(f, 'stood', f.arrears);
  return brief ? `${who}, ${a} behind, stands over.` : capYoung(`${f.tenant} of ${f.name} being ${a} behind, ${st} has carried it forward, by the rule.`); }
const ruleShort = () => S.payQueue.map(farm).filter(f => f && !f.void && f.arrears >= 1);
function ordersDue(coats){ if (S.orders || S.dead || S.phase === 'end') return;
  if (coats ? (S.ordersAsked || 0) >= 2 : S.ordersAsked || S.seen.cannotPay === undefined) return;
  S.ordersAsked = coats ? 2 : 1; S.ordersWhy = coats ? 'coats' : 'pile'; if (!S.queue.some(x => x.id === 'crabbeOrders')) later('crabbeOrders', 0); }
/* For a farm's page: what rule stands, and whether the steward has been sent for. ordersAsk() sends for him, and the paper comes with the next quarter's. */
const ordersNow = () => ({line:S.orders && ORDERS[S.orders.k] ? ORDERS[S.orders.k].line : '', sent:S.queue.some(x => x.id === 'crabbeOrders') || (S.pending === 'crabbeOrders' && S.phase === 'event'), can:S.phase !== 'end' && !S.dead, who:steward()});
function ordersAsk(){ if (!ordersNow().can || ordersNow().sent) return; S.ordersWhy = 'sent'; S.ordersAsked = Math.max(1, S.ordersAsked || 0); later('crabbeOrders', 0);
  S.journal.unshift({when:stamp(), title:'The Rent Roll', did:'Sent for ' + steward() + ' about a rule for arrears'}); save(); render(); }
/* The rule is given: any man who lies waiting, and whom it covers, is dealt with there and then, and entered. */
function ordersSet(k){ const out = []; S.orders = {k, pay:ORDERS[k].pay};
  for (const f of ruleShort()) if (ruleOwes(f)) { S.payQueue = S.payQueue.filter(x => x !== f.id); f.asked = S.t; out.push(ruleOwed(f, true)); }
  return !out.length ? '' : `\n\nBy Saturday there ${out.length > 1 ? 'are ' + numWords(out.length) + ' new entries' : 'is a new entry'} in the arrears book, in his hand: “${out.join(' ')}”`; }
const listOf = a => a.length < 2 ? a[0] || '' : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
ev({ id:'crabbeOrders', follow:true, keep:true, theme:'none', cond:() => !S.dead, cut:() => 'cannotPay-note',
  get title(){ return 'A Rule for Mr ' + steward(); },
  text:() => { const st = steward(), owe = ruleShort(), coats = S.ordersWhy === 'coats', sent = S.ordersWhy === 'sent';
    if (coats) return `The hall is clear of Sunday coats by noon; but ${st}, who stood through the whole of it at the foot of the stairs with the arrears book under his arm, has not gone down the drive with them.

He opens the book upon your table at a page new ruled, down the margin of which he has written the name of every tenant upon the estate, with nothing as yet against any of them.

“With wheat where it is, sir, I look to fill that page by Lady Day; and if each man is to come up with his hat in his hand, and ask what the man before him asked, you will give the one answer as often as there are names there, and I shall write it as often. If I might have a rule for a man who is behind, sir, I would work to it, and would bring up none but him it did not fit.”

He takes the pen from behind his ear.`;
    return `${sent ? `You have sent down for ${st}, who comes up to the book-room with the arrears book` : `${st} comes up to the book-room with the arrears book`}${owe.length ? `, and with a boy from ${owe[0].name}, whom he leaves upon the mat in the passage.

${capYoung(listOf(owe.map(f => f.tenant)))} ${owe.length > 1 ? 'are' : 'is'} behind with the rent, and ${owe.length > 1 ? 'have' : 'has'} sent to ask for time.` : `, which falls open at a page that has nobody upon it this quarter.`}

${S.orders ? `“I have worked to the rule you gave me, sir, and have brought up none but him it did not fit; but if it is to be changed, I had rather write the new one at the head of a fresh page.”` : `“It has been the custom, sir, to bring each man up to you as he fell behind, and I should be the last to speak against a custom; but they fall behind oftener than they did, and each asks what the last one asked. If I might have a rule for such a man, sir, I would work to it, and would bring up none but him it did not fit.”`}`; },
  choices:[
    {t:'What a man cannot pay is to be carried forward against his name.', note:'Arrears stood over by him twice. The third time, the man is brought to you', go:() => { const st = steward(), done = ordersSet('stand');
      return `${st} writes “stands over” at the head of the page, where it will serve for every name beneath it, and reads the rule back to you: that what a man cannot pay upon the day shall be carried forward, and nobody sent for.

“And if the same man be short a third time, sir?”

“Then you may bring him up.”

He adds four words, and sands them.${done}`; }},
    {t:'The half of it is to be struck off, and the rest carried forward.', note:'The half of an arrear forgiven by him twice. +Goodwill. The third time, the man is brought to you', go:() => { const st = steward(), done = ordersSet('half');
      return `“The half struck off,” says ${st}, who writes it smaller than he is used to write, and looks at it for some time afterwards.

Of any arrear he is to draw his pen through the one half and carry forward the other, without coming upstairs about it until the same name has been three times in the book; and upon his asking whether the half is to be reckoned to the nearest shilling or the nearest pound, he is told the pound.${done}`; }},
    {t:'He is to take a note of hand for it, at five per cent.', note:'Arrears put upon a note of hand by him twice, with the interest. The third time, the man is brought to you', go:() => { const st = steward(), done = ordersSet('note');
      return `For this ${st} has a form, and has, it appears, come upstairs with one in his pocket. A man who is short is to sign a note of hand for the sum at five per cent; the note is to go into the tin box, among the land tax receipts; and nobody is to be sent for until the third.

Of these forms, as he now recollects, the printer at Wyvern struck him off a quire in the spring.${done}`; }},
    {t:() => S.orders ? 'Strike out the rule. Every man is to come up, as before.' : 'No rule. Every man is to come up, as before.', note:'Each arrear is brought to you', go:() => { const st = steward(), had = !!S.orders, boy = S.ordersWhy !== 'coats' && ruleShort().length > 0; delete S.orders;
      return `“As you please, sir.”

${had ? `${st} draws his pen twice across the head of the page. He` : `${st}`} shuts the arrears book, and puts the pen back behind his ear${boy ? '; and from the passage you hear him tell the boy that the farmers are to come up one at a time, as they always did, and that the mat is to be put back in the hall' : ''}.`; }}
  ]});

/* The arrears paper is three papers. The first time a tenant is behind it is as it always was. The second time he comes up himself, the book is turned back to what was done before,
   and the terms are harder: half struck off, a note of hand at interest, or the whole forgiven again with the market looking on. The third time and after there is no forgiving:
   a new man with the old one kept on at wages, a surety, notice, or the bailiff. Distraint is blamed less each time (blame()). */
const owedRound = () => { const f = owing(); return f ? Math.min(2, pastOf(f).n) : 0; };   // nobody owing: the paper is about to be withdrawn, and its answers are not to throw meanwhile
const notOwing = f => (S.farms.find(x => x !== f && !x.void && x.tenant && x.arrears < 1 && x.tenant !== 'Edmund') || {tenant:'a tenant of Lord Cullerne’s'});
const distrained = f => { const got = five(Math.min(f.arrears, 0.45 * f.rent)), who = f.tenant; S.payQueue.shift();
  if (who === 'Mrs Thorne') reg('thorne', -4, 'You sold her up for the rent'); if (who === 'Edmund') { reg('edmund', -4, 'You distrained on your own son'); add({family:-10}); f.edmundOut = true; }
  add({money:got, goodwill:-blame(f, 7)}); quit(f); return got; };
ev({ id:'cannotPay', follow:true, cond:() => !!owing(), cut:() => { const f = owing(), n = f ? owedRound() : 0; return n === 1 ? 'cannotPay' : n === 2 ? 'cannotPay-note' : !f || (S.t + f.acres) % 2 ? 'cannotPay' : 'cannotPay-note'; },   // the tenant at the table, or his boy with a note
  get title(){ const f = owing(); return f ? ['Arrears at ', 'Behind Again at ', 'The Old Story at '][owedRound()] + f.name : 'Arrears'; },
  text:() => { const f = owing(), p = pro(f), st = steward(), a = fmt(f.arrears), h = pastOf(f), n = owedRound();
    if (f.tenant === 'Mrs Thorne') meet('thorne');
    if (n === 1) return `${f.tenant} of ${f.name} is behind again, by ${a}; and as ${h.last === 'stood' ? `the same page has carried a sum forward against ${p.his} name since ${h.year}` : `${st} drew his pen through ${fmt(h.sum)} upon the same page ${S.year - h.year <= 1 ? 'so lately as' : 'in'} ${h.year}`}, ${p.he} has come up to the Hall in ${f.she ? 'her Sunday bonnet' : 'his best coat'}, and stands to count out what ${p.he} has brought.

“I had not thought to stand here twice, sir,” ${p.he} says; and the last coin that ${p.he} lays down is a crooked sixpence.

${st} turns back a leaf, and keeps his thumb in the place.`;
    if (n === 2) return `As it is ${st}’s experience that a note from ${f.name} will keep, the boy who has brought this one stands a good while by the door with his hat in his hands before you break the wafer. It is shorter than the last, ${f.tenant} having less to say each time: ${p.he} is ${a} behind, the wheat made ${PRICES[S.year]}s. the quarter, and ${p.he} asks for what ${p.he} asked before.

“The ${['third', 'fourth', 'fifth', 'sixth'][Math.min(3, h.n - 2)]} time of asking, sir,” says ${st}, at whose touch the book falls open of itself. “${h.last === 'stood' ? 'It stood over' : h.last === 'abated' ? 'Forgiven, and a fifth taken off the rent,' : 'It was forgiven'} in ${h.year}. I have spoken to the bailiff, in case.”

The boy, being asked whether he has breakfasted, says that he has not.`;
    return (S.t + f.acres) % 2 ? `${f.tenant}, being ${a} behind with the rent of ${f.name}, comes up on rent day, and counts what ${p.he} has on to the table in notes and silver.

“That is what the corn made, sir,” ${p.he} says. “There is no more till the lambs are sold.”

${st} has the arrears book open, with a pencil cross against the name.` : `${st} brings the arrears book. ${f.tenant} of ${f.name} owes ${a}, and has sent a boy with a note in place of the money; and the note, having said that the wheat was sold at ${PRICES[S.year]}s. the quarter, and that the poor rate was paid out of it first, asks for time.

“There are eleven beasts and two ricks down there, sir,” says ${st}. “They would cover it.”`; },
  choices:[
    {t:'Forgive the arrears.', if:() => !owedRound(), note:() => 'Strike off ' + fmt(owing().arrears), go:() => { const f = owing(), p = pro(f), a = fmt(f.arrears); spared(f, 'forgiven', f.arrears); f.arrears = 0; S.payQueue.shift(); add({goodwill:3});
      if (f.tenant === 'Mrs Thorne') reg('thorne', 1, 'You struck off her arrears');
      return `${steward()} draws his pen through ${a}, and ${f.tenant}, having watched him do it, says the gate on the lane will be hung by Sunday.`; }},
    {t:'Forgive them, and take a fifth off the rent for two years.', note:() => '+' + fmt(Math.round(owing().rent * S.rentAdj * 0.8)) + ' a year until ' + (S.year + 2), if:() => !owedRound() && !owing().rebate, go:() => { const f = owing(); spared(f, 'abated', f.arrears); f.arrears = 0; f.rebate = S.year + 2; f.K += 0.1 * f.rent; S.payQueue.shift(); add({goodwill:5});
      if (f.tenant === 'Mrs Thorne') reg('thorne', 2, 'You abated her rent when wheat fell');
      return `The arrears are struck off, and the rent is to be ${fmt(Math.round(rentDue(f)))} until Lady Day ${f.rebate}. ${steward()} writes the figure upon a slip, and ${f.tenant}, having folded the slip twice, puts it in an inside pocket.`; }},
    {t:'Let the arrears stand over.', if:() => !owedRound(), note:'Owed still', go:() => { const f = owing(), a = fmt(f.arrears); spared(f, 'stood', f.arrears); S.payQueue.shift();
      return `The ${a} is carried forward, ${steward()} writing “stands over” in the margin; and ${f.tenant} thanks you, and goes out by the yard door.`; }},
    {t:'Distrain. Send the bailiff for the stock.', if:() => !owedRound(), note:'The farm falls in hand', go:() => { const f = owing(), who = f.tenant, got = distrained(f);
      return `The bailiff goes down on Monday with two men and a cart, and the sale being held in the yard on Thursday, the beasts, the ricks, and the implements make ${fmt(got)}.

${who === 'Edmund' ? '' : who + ' goes to a brother at Speen. '}${f.name} is in hand, and ${steward()} has put a man in to feed what is left.`; }},

    /* the second time */
    {t:'Strike off the half, and give time for the rest.', if:() => owedRound() === 1, note:() => { const a = owing().arrears, half = Math.round(a / 2); return 'Strike off ' + fmt(half) + '. +' + fmt(a - half) + ' owed still. +Goodwill'; }, go:() => { const f = owing(), p = pro(f), a = fmt(f.arrears), half = Math.round(f.arrears / 2);
      spared(f, 'forgiven', half); f.arrears -= half; S.payQueue.shift(); add({goodwill:2}); if (f.tenant === 'Mrs Thorne') reg('thorne', 1, 'You struck off the half of her arrears');
      return `${steward()} divides ${a} upon the blotting paper, and enters the one half as lost; and ${f.tenant}, whose lips have followed the pen, is to bring the other ${fmt(f.arrears)} upon the next rent day.

“Without fail, sir,” ${p.he} says, from the door.`; }},
    {t:() => `Take ${pro(owing()).his} note of hand for the whole, at five per cent.`, if:() => owedRound() === 1, note:() => '+' + fmt(Math.round(owing().arrears * 1.05)) + ' owed to you, with the interest', go:() => { const f = owing(); spared(f, 'stood', f.arrears); f.arrears = Math.round(f.arrears * 1.05); S.payQueue.shift();
      return `There being a form of words for a note of hand which ${steward()} has by heart, it is written out before ${f.tenant} has well sat down; and ${pro(f).he} signs it, slowly, for ${fmt(f.arrears)} at six months.

It goes into the tin box, among the land tax receipts.`; }},
    {t:'Forgive the whole a second time.', if:() => owedRound() === 1, note:() => 'Strike off ' + fmt(owing().arrears) + '. +Goodwill, −Standing. The other tenants will hear of it', go:() => { const f = owing(), o = notOwing(f); spared(f, 'forgiven', f.arrears); f.arrears = 0; S.payQueue.shift(); add({goodwill:2, standing:-1});
      if (f.tenant === 'Mrs Thorne') reg('thorne', 1, 'You struck off her arrears a second time');
      return `${steward()} rules the line with a ruler this time, and blots it.

By Saturday the thing is known in Wyvern market; where ${called(o)}, who never yet owed you a shilling, asks ${steward()} across a pen of ewes what a ${o.she ? 'body' : 'man'} must do to be so unfortunate.`; }},
    {t:() => `Distrain. ${pro(owing()).He} has had ${pro(owing()).his} warning.`, if:() => owedRound() === 1, note:'The farm falls in hand. The parish will not much blame you', go:() => { const f = owing(), who = f.tenant, got = distrained(f);
      return `The bailiff goes down upon the Monday, and finds the beasts already counted, and the implements drawn out into the yard; ${who}, it appears, having looked for him since rent day. The sale makes ${fmt(got)}.

It is said at the church door on Sunday that the old squire would not have waited so long by a twelvemonth. ${f.name} is in hand.`; }},

    /* the third time, and after */
    {t:() => `Let the farm to another, and keep ${pro(owing()).him} upon it at wages.`, if:() => owedRound() === 2 && !TENANT_IS(owing()), note:() => '+' + fmt(five(0.9 * lettingValue(owing(), S.year))) + ' a year, from a new tenant. −' + fmt(owing().arrears) + ' of arrears lost. +Goodwill', go:() => { const f = owing(), p = pro(f), who = called(f), she = f.she, n = incomer(), r = five(0.9 * lettingValue(f, S.year)); S.payQueue.shift();
      Object.assign(f, {tenant:n[0], she:false, rent:r, K:0.3 * r, arrears:0, lease:{type:'will'}, level:'fair', since:S.year}); delete f.rebate; add({goodwill:2});
      return `${n[0]} of ${n[1]} takes ${f.name} from year to year at ${fmt(asPaid(r))}, and takes ${who} with it; who is to have the cottage by the lane, and ${p.his} old ${she ? 'dairy' : 'team'}, at ${she ? 'five' : 'ten'} shillings a week.

${steward()} enters the one name under the other. He is told by ${n[0]}, upon the first rent day, that the new ${she ? 'dairywoman' : 'carter'} knows the farm better than anybody living, and is of opinion that it cannot be made to pay.`; }},
    {t:() => `Wait once more, if ${pro(owing()).his} brother at Speen will pay a third of it down.`, if:() => owedRound() === 2 && TENANT_IS(owing()) !== 'edmund', note:() => { const a = owing().arrears, third = five(a / 3); return '+' + fmt(third) + ' now. ' + fmt(a - third) + ' owed still'; }, go:() => { const f = owing(), third = five(f.arrears / 3); spared(f, 'stood', f.arrears); f.arrears -= third; S.payQueue.shift(); add({money:third, goodwill:1});
      return `The brother comes over from Speen upon a cob, reads the account twice, and pays ${fmt(third)} in Newbury notes, which he counts out face downward.

“I shall not come again,” he says to ${steward()}; and to ${called(f)}, in the yard, he says a good deal more.`; }},
    {t:'Let it stand over, as before.', if:() => owedRound() === 2 && TENANT_IS(owing()) === 'edmund', note:'Owed still', go:() => { const f = owing(), a = fmt(f.arrears); spared(f, 'stood', f.arrears); S.payQueue.shift();
      return `${steward()} carries the ${a} to a new page, the old one being full; and Edmund, who dines at the Hall upon the Sunday, is helped twice to the beef, and is not asked about the wheat.`; }},
    {t:() => `Give ${pro(owing()).him} notice, and let ${pro(owing()).him} sell ${pro(owing()).his} own stock.`, if:() => owedRound() === 2, note:() => '+' + fmt(five(Math.min(owing().arrears, 0.3 * owing().rent))) + ' toward the arrears. In hand a year. Nobody will blame you', go:() => { const f = owing(), p = pro(f), who = f.tenant, got = five(Math.min(f.arrears, 0.3 * f.rent)); S.payQueue.shift();
      if (who === 'Mrs Thorne') reg('thorne', -2, 'You gave her notice, after the third time of asking'); if (who === 'Edmund') { reg('edmund', -2, 'You gave him notice at Kennet Bottom'); add({family:-5}); f.edmundOut = true; }
      add({money:got}); quit(f);
      return `${who} has the notice read over in the kitchen, and nods at each clause of it, as at a thing long expected. The stock is sold in Wyvern market by ${p.his} own hand, upon three Thursdays; and of what it makes ${p.he} brings ${fmt(got)} up to the Hall, in a stocking.

It is allowed in the parish that time was given. ${f.name} is in hand.`; }},
    {t:'Distrain.', if:() => owedRound() === 2, note:() => '+' + fmt(five(Math.min(owing().arrears, 0.45 * owing().rent))) + ' from the sale. The farm falls in hand', go:() => { const f = owing(), p = pro(f), who = f.tenant, got = distrained(f);
      return `The bailiff, who has had the cart ready this twelvemonth, is in the yard at ${f.name} by eight; and the Wyvern auctioneer, having observed from his wagon that he never sold up a farm so well prepared for it, makes ${fmt(got)} of the beasts, the ricks and the implements.

${who === 'Edmund' ? '' : `${who} goes to ${p.his} brother at Speen. `}${f.name} is in hand.`; }}
  ]});

/* ---------- works that belong to a place ---------- */
PROJECTS.meadows = { fx:["+ Kennet Bottom worth a twelfth more to let"], effects:`Kennet Bottom is worth about a twelfth more to let, for good. Saves the meadow if the peat is ever dug.`, name:'Float the water meadows at Kennet Bottom', line:'Channels carry the river over the grass all winter and keep the frost off it. The ewes have a bite a month early.', seasons:2, cost:() => 300,
  blurb:`Hatches, carriers and drains, to lay the Kennet over forty acres from Christmas to Lady Day.`, gain:'Kennet Bottom worth more to let',
  done:() => { fl('meadows'); if (!farm('kennet')) return `The floating is finished. The farm is no longer yours.`; return `The hatches are drawn at Kennet Bottom for the first time, upon a frosty morning; and by noon the river lies an inch deep over forty acres of grass, and runs off at the bottom into its own bed. The shepherd reckons upon a bite for the ewes by the first week of March.`; }};
PROJECTS.commonpiece = { fx:["+ A new farm of 300 acres", "+£250 a year or so in rent"], effects:`A sixth, seventh or eighth farm of 300 acres, let at about £250 a year to begin.`, name:'Fence Common Piece and build a farmhouse', line:'Your allotment of the old common, as the award left it. It is hedged with quick, and a house and barn are built.', seasons:2, cost:() => 1000, if:() => F('enclosed') && !farm('commonpiece') && S.farms.length < MAX_FARMS,
  blurb:`Three hundred acres of the old common, staked out by the award. No hedge, no barn, no house.`, gain:'A new farm to let',
  done:() => { const f = addFarm('commonpiece', {own:false}); if (!f) { S.money += projCost('commonpiece'); return `The quick is planted round Common Piece, and the land laid to Church Farm. The money for the house is returned to you.`; }
    return `The quick is planted round Common Piece, the farmhouse has its roof on, and ${f.tenant} has taken the three hundred acres from year to year at ${fmt(asPaid(f.rent))}; and before there is a stick of furniture in the house, the furze is burning.`; }};
/* The church. Three works for the vestry, and the tithe lease among the ventures. */
const parson = () => !F('gallDead') ? 'Dr Gall' : F('oakesVicar') ? 'Mr Oakes' : F('edmundVicar') ? 'Edmund' : F('spragg') ? 'Mr Spragg' : 'The Vicar';
const parsonId = () => !F('gallDead') ? 'gall' : F('oakesVicar') ? 'oakes' : F('edmundVicar') && !F('edmundDead') ? 'edmund' : '';
/* A good work about the church or among the poor obliges whoever has the living: Dr Gall while he lives, and after him Mr Oakes or Edmund. A stranger in the pulpit is no person of the book. */
const parsonFx = n => parsonId() ? ['+' + n + ' ' + parson()] : [];
const oblige = (n, note) => { if (parsonId()) reg(parsonId(), n, note); };
PROJECTS.bells = { fx:() => ['+5 Goodwill', '+1 Standing'].concat(parsonFx(1)), effects:`Goodwill rises. Standing rises a little. The parson is obliged.`, name:'Recast the tenor bell and rehang the ring', line:'The tenor bell is cracked and the frame under it is rotten. A founder at Aldbourne recasts the one. A carpenter rehangs all five.', seasons:1, cost:() => 180,
  blurb:`The tenor is cracked from lip to crown. The ringers make do with four.`, gain:'Goodwill',
  done:() => { fl('bells'); add({goodwill:5, standing:1}); oblige(1, 'You recast his tenor, and rehung the ring'); return `The tenor comes home from the founder’s at Aldbourne upon a timber wagon, weighing eleven hundredweight, with the year and your name cast round her shoulder; and the carpenter having hung all five in a new frame, the ringers, for whom a barrel has been set in the tower, ring them upon the Sunday until it is empty, in two hours and forty minutes.

“Her do speak,” says the sexton.`; }};
PROJECTS.churchroof = { fx:() => ['+4 Goodwill', '+2 Standing'].concat(parsonId() ? ['+1 ' + parson()] : []), effects:`Goodwill and standing both rise. The parson is obliged.`, name:'New lead on the church roof, and the tower pointed', line:'The nave is the parish’s to keep up, by a rate on every occupier. You pay the plumber and the mason yourself.', seasons:2, cost:() => 260,
  blurb:`Rain comes in over the font. The churchwardens talk of a rate of ninepence in the pound.`, gain:'Goodwill and standing',
  done:() => { fl('churchRoof'); add({goodwill:4, standing:2}); if (parsonId()) reg(parsonId(), 1, 'You leaded the church roof at your own charge');
    return `The plumber casts his sheets upon a bed of sand in the churchyard, and four tons of new lead go up the ladders, while the mason rakes out the joints of the tower, and points them with lime; and as the bills go to the Hall, the vestry, which met upon the Tuesday to make a rate, finds that it has none to make, enters as much in the book, and adjourns to the Bell.

On Sunday the bucket is gone from beside the font.`; }};
PROJECTS.pew = { fx:['+3 Standing', '+2 Household', '−2 Goodwill'], effects:`Standing rises. The household is pleased. Goodwill falls a little.`, name:'A new Hall pew, with a stove', line:'The family pew is raised a step, panelled in oak and hung with green curtains. A small iron stove stands in the corner.', seasons:1, cost:() => 90,
  blurb:`The old pew is deal. The door has dropped on its hinges.`, gain:'Standing; the household',
  done:() => { fl('hallPew'); add({standing:3, family:2, goodwill:-2}); return `The joiner has the Hall pew finished by the Saturday, in oak panels shoulder high, with green baize curtains upon a brass rail, and a stove in the corner, whose pipe goes out through the north window.

On Sunday the family sits warm; and the two rows behind, who formerly saw the parson, see the curtains, and the top of the sounding board.

Old Dewey moves to the gallery stairs.

“I can hear un from here,” he says.`; }};


/* ---------- credit, and ruin by stages ---------- */
// Years when Consols yielded five per cent or more. The law holds a mortgage to five, so nobody lends on land.
const TIGHT = [1797, 1798, 1799, 1803, 1804, 1805, 1812, 1813, 1815];
const moneyTight = y => TIGHT.includes(y);
/* Credit never shuts altogether. When the bank will not lend at the legal five per cent, a private lender will, and his attorney takes a tenth for finding him.
   When the land will carry no more, there is still an annuity on the squire's life, and the oaks. */
const capWithout = f => { const i = S.farms.indexOf(f); S.farms.splice(i, 1); const c = mortCap(); S.farms.splice(i, 0, f); return c; };
const canBorrow = () => S.mortgage + 500 <= mortCap();
const borrowGets = () => moneyTight(S.year) || F('cut') ? 450 : 500;
const borrowNote = () => !canBorrow() ? '' : F('cut') && !moneyTight(S.year) ? 'Mr Tidmarsh is not at home to you. A lender at Newbury will find £500 on the land, and his attorney keeps £50 of it.' : moneyTight(S.year) ? 'Money is tight. A private lender at Newbury will find £500 on the land, and his attorney keeps £50 of it.' : 'Mr Tidmarsh lends at ' + (F('cheapCredit') ? 'four' : 'five') + ' per cent.';
const borrowWhy = () => canBorrow() ? '' : 'The land will carry no more on mortgage. An annuity may still be sold, or timber.';
const FLIP = 12;   // seasons
const lately = f => !!f.paid && S.t - f.boughtT < FLIP;
const grossPrice = f => { const g = Math.round((moneyTight(S.year) ? 17 : 20) * (f.void ? 0.9 * lettingValue(f, S.year) : Math.min(rentDue(f), lettingValue(f, S.year))) / 10) * 10; return lately(f) ? Math.min(g, f.paid) : g; };
/* A farm under lease is sold with the tenant bought out: a year's rent, and a quarter more for each further year he had to run, up to three years. */
const buyOut = f => f.void || f.lease.type === 'will' ? 0 : Math.round(Math.min(3, 1 + 0.25 * Math.max(0, f.lease.ends - S.year - 1)) * f.rent / 10) * 10;
const salePrice = f => Math.max(0, grossPrice(f) - buyOut(f));
const kingsHouse = f => typeof kingHeld === 'function' && kingHeld() && S.king.id === f.id;   // let to the King's physicians, and not to be sold over their heads
const boughtFarm = () => S.farms.length > 1 ? S.farms.filter(f => f.own && !kingsHouse(f)).sort((a, b) => b.base - a.base)[0] : null;
const settledFarm = () => S.farms.length > 1 ? S.farms.filter(f => !f.own && f.tenant !== 'Edmund' && !kingsHouse(f)).sort((a, b) => b.base - a.base)[0] : null;
const edmundSigns = () => settledFarm() && (F('edmundDead') || S.chars.edmund.r > -3);
function conveyFarm(f){ for (const w of S.works.slice()) { const P = PROJECTS[w.id], of = P && (P.of || {barns:'church', meadows:'kennet', commonpiece:'commonpiece'}[w.id]); if (of === f.id) { S.works.splice(S.works.indexOf(w), 1); delete S.projectsDone[w.id]; } }
  if (live('plough') && VENTURES.plough.of === f.id) delete f.mult; const p = salePrice(f); if (f.hand) { S.money += stockSells(f); delete f.hand; } S.farms.splice(S.farms.indexOf(f), 1);
  for (const id in VENTURES) if ((VENTURES[id].of === f.id || VENTURES[id].farm === f.id) && live(id)) { stopVenture(id, 'Sold with the farm'); if (id === 'plough') delete f.mult; } S.money += p; S.soldFarms = S.soldFarms || {}; S.soldFarms[f.id] = f; return p; }
/* Called each quarter before the season's paper is chosen. Bills first, then the tradesmen, then the land, then the packet to Douglas. */
/* The lines at which the tradesmen meet and the writs come out stand where they did for the estate as it was left (some £1,650 a year), and are farther off in proportion for a greater rental; the debt that sinks three farms being a quarter's inconvenience to eight. Ned, 30 Nov 2026. */
const ruinBy = () => Math.max(1, rentalNow() / 1650), owes = n => S.money < -n * ruinBy();
function creditCheck(){
  const first = id => { S.queue = S.queue.filter(x => x.id !== id); S.queue.unshift({id, at:S.t}); };
  if (owes(3000)) { if (boughtFarm() || edmundSigns()) first('hammer'); else first('lastWrit'); }
  else if (owes(1500) && (S.stoppedAt === undefined || S.t - S.stoppedAt >= 8)) { S.stoppedAt = S.t; first('georgeMeeting'); }
  if (S.year === 1815 && S.season === 0) S.notes.push('Bonaparte is at Paris again; and the Three per Cents, which were at 66 upon Christmas Eve, are done this morning at 57.');
  if (S.year === 1815 && S.season === 2) S.notes.push('The Three per Cents are at 63. Mr Tidmarsh writes that no new loan is looked for, and that his London house has orders to buy from every county in England.');
  if (S.season === 0 && moneyTight(S.year) && !moneyTight(S.year - 1)) S.notes.push('Consols are below sixty. Mr Tidmarsh writes that he can find nothing on mortgage while the Funds pay better than five per cent. An attorney at Newbury knows a private lender, at a price.');
}

ev({ id:'georgeMeeting', follow:true, cond:() => owes(800), title:'The Meeting at the George',
  text:() => `${steward()} brings a paper up from Wyvern, signed by the butcher, the chandler, the coal merchant, the saddler, and nine others; who, having met at the George on Tuesday, and being owed ${fmt(-S.money)} between them, have resolved to send nothing more to the Hall until it is paid.

Mrs Bunce has asked what she is to do about Sunday’s joint.`,
  choices:[
    {t:'Borrow it from Mr Tidmarsh on the land.', note:() => '+' + fmt(Math.ceil(-S.money / 500) * 500) + ' on mortgage', if:() => !moneyTight(S.year) && S.mortgage + Math.ceil(-S.money / 500) * 500 <= mortCap(), go:() => { const a = Math.ceil(-S.money / 500) * 500; S.mortgage += a; S.money += a;
      return `Mr Tidmarsh finds ${fmt(a)} in a week at five per cent.; and ${steward()}, driving into Wyvern with the notes, pays every name upon the paper at his own door. The butcher’s boy is at the kitchen door before the gig is back.`; }},
    {t:'Fell the oaks in Hanger Wood.', note:() => '+' + fmt(Math.round(75 * (1 + 0.035 * (S.year - 1795))) * 10), if:() => (S.timber === undefined ? 3 : S.timber) > 0, go:() => { const t = Math.round(75 * (1 + 0.035 * (S.year - 1795))) * 10; S.timber = (S.timber === undefined ? 3 : S.timber) - 1; add({money:t, standing:-3});
      return `The timber merchant from Reading goes through Hanger Wood with a scribing iron, and having marked two hundred oaks, pays ${fmt(t)} down. The sawyers dig their pit that week; and the fall can be heard from the terrace.`; }},
    {t:'Put down the carriage and shut up half the house.', note:() => '+£200, and ' + fmt(estCost(estIdx(), S.year) - estCost(estIdx() - 1, S.year)) + ' a year saved', if:() => estIdx() > 0, go:() => { const great = estIdx() >= 2; stepEst(-1); add({money:200, standing:-2});
      return `The carriage horses go to Reading fair; ${great ? 'two footmen and the under-gardener are' : 'the footman is'} paid off at the month; and the dining-room shutters being closed, the family dines in the breakfast parlour.

The chandler is paid in part.`; }},
    {t:'Ask them to wait.', go:() => { add({standing:-5});
      return `${steward()} carries the answer down, and the paper is read aloud at the George. On Saturday the butcher sends the joint, with a bill pinned to the cloth, and the bill marked “ready money”.`; }}
  ]});

ev({ id:'hammer', follow:true, cond:() => owes(2000) && (boughtFarm() || edmundSigns()), title:'A Sale by Order',
  text:() => `You owe ${fmt(-S.money)} in Wyvern and Reading upon bills and notes of hand, and two of the holders have taken out writs.

Mr Tidmarsh, coming out from the bank, asks for the estate map; and having unrolled it upon the library table, stands the inkwell upon one corner.

“Something must go, sir,” he says. “The question is what.”`,
  choices:[
    {t:() => 'Sell ' + boughtFarm().name + '.', note:() => { const s = sellState(boughtFarm().id); return 'About ' + fmt(s.sellPrice) + (s.sellToMortgage ? ', of which the mortgagees take ' + fmt(s.sellToMortgage) : '') + '. It is your own to sell'; }, if:() => !!boughtFarm(), go:() => { const f = boughtFarm(), p = conveyFarm(f);
      /* As from the farm's own page (sellFarm): the mortgagees are paid down to what the land that is left will carry. */
      const off = Math.min(S.mortgage, Math.round(Math.max(0, S.mortgage - mortCap()))); S.mortgage -= off; S.money -= off; add({standing:-5});
      return `${f.name} is put up at the George by Mr Skinner in one lot, and knocked down at ${fmt(p)} to a brewer from Reading; ${off && S.money < 0 ? `but as the land that is left will not carry the whole of the mortgage, Mr Tidmarsh keeps back ${fmt(off)} of it for the mortgagees, and there is not enough over to pay off the writs.` : `and Mr Tidmarsh, having ${off ? `kept back ${fmt(off)} for the mortgagees and ` : ''}paid off the writs the same afternoon, brings you a draft for the balance.`}`; }},
    /* The land may carry the debt, as it may at the meeting at the George; and then nothing need go. Ned, 30 Nov 2026. */
    {t:'Ask him what the land will carry.', note:() => '+' + fmt(Math.ceil(-S.money / 500) * 500) + ' on mortgage', if:() => !moneyTight(S.year) && S.mortgage + Math.ceil(-S.money / 500) * 500 <= mortCap(), go:() => { const a = Math.ceil(-S.money / 500) * 500; S.mortgage += a; S.money += a; add({standing:-2});
      return `Mr Tidmarsh takes the inkwell off the map, and casts the rental upon the back of a letter. The land will carry ${fmt(a)} more; and he had rather lend it, he says, than see a Reading brewer in the parish.

The deed is drawn within the week. The writs are paid off at Wyvern upon the Saturday, and nothing is sold.`; }},
    {t:() => 'Sell ' + settledFarm().name + ' out of the settlement.', note:() => 'About ' + fmt(sellState(settledFarm().id).sellPrice) + (F('edmundDead') ? '. The trustees must sign' : '. Edmund must sign'), if:() => !!edmundSigns(), go:() => { const f = settledFarm(), p = conveyFarm(f), r = settleProceeds(p, 200), off = r.off; if (f.id === 'longbarrow') fl('soldLongBarrow'); add({standing:-8, family:-12}); if (!F('edmundDead')) reg('edmund', -2, 'You sold ' + f.name + ' out of his inheritance'); reg('cullerne', 1);
      return `${F('edmundDead') ? 'The trustees meet in Lincoln’s Inn and sign the deed, and their clerk sends it down by the mail.' : 'The deed of consent goes to Edmund by the post, and comes back signed in three weeks, with no letter in it.'}

${f.name} is sold by private treaty to Lord Cullerne’s agent for ${fmt(p)}. ${off ? `The mortgagees take ${fmt(off)} of it. ` : ''}${r.trust ? `The trustees of the settlement put ${fmt(r.trust)} into the Three per Cents${F('edmundDead') ? '' : ' in Edmund’s name'}. ` : ''}The estate map is sent to Wyvern to be drawn again.`; }},
    {t:'Sell nothing.', go:() => { S.dead = 'ruin';
      return `Mr Tidmarsh rolls up the map, and says he is sorry for it. The writs are served on Thursday.`; }}
  ]});

/* When no farm is left to sell, the squire is not sold up unheard (Ned, 28 Nov 2026: "they should be able to sell stuff if they can, and use up the three wood chops in the wood").
   He may fell what oak is left in Hanger Wood, and send to the hammer whatever is his own; and the paper comes again each quarter until he is clear of the writs, or has nothing left. */
const oakFall = () => Math.round(75 * (1 + 0.035 * (S.year - 1795))) * 10;
const oaksLeft = () => S.timber === undefined ? 3 : S.timber;
const ownGoods = () => ({ v:venturesList().filter(x => x.canEnd && ventureSells(x.id) > 0).map(x => x.id), s:societyList().filter(x => x.canEnd && SOCIETY[x.id].sell > 0).map(x => x.id) });
const anyGoods = () => { const g = ownGoods(); return g.v.length + g.s.length > 0; };
const writsAfter = () => owes(3000) ? `It does not clear you; and the under-sheriff’s man, who has found the road, is given a chair in the hall, and his dinner upon a tray.` : `The writs are paid at Wyvern upon the Saturday, with the costs; and the under-sheriff’s man, who had got as far as the lodge, is given a shilling to drink, and goes home.`;
ev({ id:'lastWrit', follow:true, at:'hall', who:() => null, cond:() => owes(2000) && !(boughtFarm() || edmundSigns()), title:'The Under-Sheriff’s Man',
  text:() => { const n = oaksLeft(), goods = anyGoods();
    return `${S.seen.lastWrit !== undefined ? `The under-sheriff’s man has not gone back to Reading. He keeps his chair in the hall, where he has read every Mercury since he came; and ${steward()}, who must go by him to reach the library, does it with the estate book under his arm.` : `${steward()} is up from Wyvern before breakfast, having met the under-sheriff’s man at the turnpike; who asked him the nearest way to the Hall, and was directed round by Inkpen.`}

You owe ${pounds(-S.money)} upon bills and notes of hand, and three of the holders have taken out writs. The estate map is unrolled upon the library table; but there is no farm upon it now that can be sold.

${n > 0 && goods ? `“There is the oak in Hanger Wood, sir, ${n > 1 ? numWords(n) + ' falls' : 'one fall'} of it; and there is what is your own in the house and the yards. After those I find nothing in the book but your person.”`
  : n > 0 ? `“There is the oak in Hanger Wood, sir, ${n > 1 ? numWords(n) + ' falls' : 'one fall'} of it. After that I find nothing in the book but your person.”`
  : goods ? `“The wood is down, sir. There is what is your own in the house and the yards; and after that I find nothing in the book but your person.”`
  : `“I have been twice through the book, sir. The wood is down, and what was your own is sold. There is nothing left in it but your person.”`}`; },
  choices:[
    {t:'Fell every oak that is left in Hanger Wood.', note:() => '+' + fmt(oakFall() * oaksLeft()), if:() => oaksLeft() > 0, go:() => { const n = oaksLeft(), x = oakFall() * n; S.timber = 0; add({money:x, standing:-3 * n});
      return `The timber merchant from Reading goes through Hanger Wood with his scribing iron, marks every oak that will square a foot, and pays ${pounds(x)} upon the nail. The sawyers have three pits open by the week’s end; and from the terrace, where the hanger stood against the sky, you may now see Inkpen church.

${writsAfter()}`; }},
    {t:'Send to Mr Skinner whatever is your own to sell.', note:'What it will fetch', if:() => anyGoods(), go:() => { const g = ownGoods(), was = S.money; for (const id of g.v) endVenture(id); for (const id of g.s) endSociety(id); const x = Math.max(0, Math.round(S.money - was)); add({standing:-4});
      return `Mr Skinner is two days in the house and the yards with his clerk, pasting a number upon everything that does not go with the land; and the whole is sold upon the Thursday, in the yard of the George, for ${x ? pounds(x) : 'what paid his commission'}.

${writsAfter()}`; }},
    {t:'Let the writs be served.', go:() => { S.dead = 'ruin';
      return `The under-sheriff’s man is shown into the library at eleven, and stands, there being papers upon every chair. He reads his writ through from the King’s name to the end, which takes four minutes; and having folded it, he desires to know whether you will ride to Reading, or walk.

By noon ${steward()} has laid the keys of the Hall upon the table, each with a parchment label to it; and Mrs Bunce, who has been thirty years in the house, counts the spoons over to the sheriff’s officer, and takes his receipt for them.`; }}
  ]});

/* ---------- ventures: each can make him, and each can break him ---------- */
const wageIdx = y => 0.55 + 0.45 * trail(y, 5) / 50;
const vent = id => S.vent && S.vent[id];
const live = id => vent(id) && !vent(id).ended;
const VENTURES = {
  plough:{ fx:["+ Long Barrow lets a quarter higher, seven years", "− Three tenths lower after that", "−£300 to lay it down again"], risk:3, odds:{"well": 0.35, "dull": 0.25, "ill": 0.4}, effects:`Long Barrow lets a quarter higher for seven years. After that it lets three tenths lower until the down is laid to grass again, which costs £300 and takes five years.`, name:'Plough up the down', line:'The sheep walk on Long Barrow has never been broken. It is pared, burnt and sown with wheat.', where:'Long Barrow', cost:250, if:() => !!farm('longbarrow'),
    well:'The farm is worth a quarter more to let, from the first crop.', ill:'The shepherd says there are seven crops in that turf and no more.',
    begin:() => { farm('longbarrow').mult = 1.25; }, state:v => 'In corn since ' + v.year,
    endLabel:'Lay it down to grass', endCost:300, end:v => { const lb = farm('longbarrow'); v.heal = S.year + 5; if (lb) lb.mult = S.year - v.year > 7 ? 0.8 : 1;
      return `The down at Long Barrow is sown with sainfoin and rye-grass. The shepherd says it will be five years before it carries a flock.`; }},
  merino:{ fx:["+£110 a year in wool", "+£150 a year in rams, 1806 to 1810", "+£400 to £1,400 if sold in time", "− Worth £60 once the fashion ends"], risk:3, odds:{"well": 0.4, "dull": 0.3, "ill": 0.3}, effects:`About £110 more wool each summer, and £150 a year in rams from 1806. The flock sells for £400 to £1,400 while the fashion lasts. If the fashion ends, the wool and the flock are worth next to nothing.`, name:'Merinos', line:'Spanish sheep of the King’s breed, small and close-woolled. You buy a ram and forty ewes from a flock in Wiltshire.', where:'The home farm', cost:420, no:() => S.year < 1800 ? 'Not before 1800. The King has the only flock in England, and has not yet parted with a ram.' : F('merino') ? 'You have twenty ewes and a ram of the King’s breed already, bought at Kew with Mr Hartopp.' : '',
    well:'Fine wool worth £110 more at each clip, and rams that sell to gentlemen.', ill:'The price of a ram is whatever gentlemen will give this year.',
    begin:() => { fl('merino'); }, state:v => 'A flock since ' + v.year,
    endLabel:'Sell the flock', end:v => { const y = S.year, p = y > 1810 ? 60 : Math.min(y <= 1805 ? 400 : 400 + 200 * (y - 1805), 400 + 200 * (y - v.year)); fl('merino', false); S.money += p;
      return `The merino flock is sold at Reading. It makes ${fmt(p)}.`; }},
  peat:{ fx:["+£170 a year, nine years", "− Kennet Bottom falls a grade after"], risk:2, odds:{"well": 0.6, "dull": 0.2, "ill": 0.2}, effects:`About £170 a year for nine years. Then the peat is gone and Kennet Bottom falls a grade, unless the water meadows have been floated.`, name:'Cut the peat', line:'Peat lies six feet deep under the river meadow. It is cut in summer, dried and sold in Newbury for firing.', where:'Kennet Bottom', cost:300, if:() => !!farm('kennet'),
    well:'About £170 a year in peat and ashes, for nine years or ten.', ill:'The peat lies under the best of the meadow.', state:v => 'Digging since ' + v.year },
  forage:{ fx:["+£130 in a year of war", "−£60 for a refused load", "−£220 in a year of peace"], risk:1, odds:{"well": 0.75, "dull": 0.15, "ill": 0.1}, effects:`£130 in a year of war. A refused delivery now and then, £60 lost. £220 lost in any year of peace.`, name:'Forage for the barracks', line:'A contract with the commissary at Reading. You deliver hay, oats and straw to the cavalry barracks at a fixed price.', where:'The estate', cost:200, no:() => S.year >= 1814 ? 'The commissary signs no new contract after 1813, the cavalry being upon their way home.' : '',
    well:'£130 a year, as long as there is cavalry at Reading.', ill:'The contract binds you to deliver at the price agreed, in peace or war.', state:v => 'Under contract since ' + v.year,
    endLabel:'Give up the contract', end:() => `The forage contract is given up; and the commissary, it appears, has found a man at Theale.` },
  thresher:{ fx:["+£50 a year in wages saved", "− Goodwill", "−£300 if the barn is fired"], risk:2, odds:{"well": 0.6, "dull": 0.2, "ill": 0.2}, effects:`Saves about £50 a year. Goodwill falls. From 1811, if the parish is ill disposed, the barn may be fired: £300 lost.`, name:'A threshing machine', line:'A Scotch machine of drum and beaters, turned by two horses in the great barn. It threshes what six men did with flails.', where:'The home farm', cost:120, no:() => F('thresher') ? 'There is one in the great barn already, upon Mr Hartopp’s plan.' : S.year < 1803 ? 'Not before 1803, when the Reading foundry first undertakes to build one.' : '',
    well:'Saves about £50 a year in winter wages.', ill:'Six men thresh in your barn from Martinmas to Lady Day. They have no other work.',
    begin:() => { fl('thresher'); add({goodwill:-4}); }, state:v => 'In the great barn since ' + v.year },
  bank:{ fx:["+£150 a year", "+ Standing", "−£500 in a run", "−£2,500 to £5,000 if the bank breaks"], risk:4, odds:{"well": 0.45, "dull": 0.1, "ill": 0.45}, effects:`£150 a year and standing. A run on the bank may cost £500. If the bank breaks you lose the £1,000 and are called on for £1,500 to £4,000 more. You may withdraw only when money is easy.`, name:'A partner’s share in Tidmarsh’s Bank', line:'Mr Tidmarsh’s bank at Wyvern issues its own notes. You put in a thousand pounds and sign as a partner.', where:'The estate', cost:1000, begin:v => { v.paid = VENTURES.bank.cost; },
    well:'Fifteen per cent, and a seat in the bank parlour.', ill:'Every partner answers for the notes with all he has.', state:v => 'A partner since ' + v.year,
    endLabel:'Withdraw from the bank', canEnd:() => !moneyTight(S.year), endWhy:'No partner can be let go while money is tight.',
    end:() => { const paid = vent('bank').paid || 1000; S.money += paid; return `You have withdrawn from Tidmarsh’s Bank. Mr Tidmarsh repays the ${fmt(paid)} and takes your name off the notes.`; }}
};
/* Why a venture cannot be begun: the farm it belongs to is not held, or the year or the state of the parish forbids it. Each venture says so itself in no(). */
const ventFarm = (id, d) => d.farm || d.of || '';
function ventNo(id, d){ const fid = ventFarm(id, d);
  if (fid && !farm(fid)) { const nm = landFor(fid).name, sale = typeof farmsForSale === 'function' && farmsForSale().find(f => f.id === fid);
    return sale ? nm + ' is not yours. It is to be bought for ' + fmt(sale.price) + ', and this may be begun the day it is conveyed.' : fid === 'commonpiece' ? (F('covenant') ? 'Common Piece is no farm, nor ever to be one: you have covenanted never to inclose the common.' : 'Common Piece is not yet a farm. The common must first be inclosed, and your allotment of it fenced.') : nm + ' is not yours, and nobody at present offers it for sale.'; }
  if (id === 'merino' && F('merino') && !live('merino')) return 'Already yours.';
  if (id === 'thresher' && F('thresher') && !live('thresher')) return 'Already yours.';
  if (d.no) return d.no();
  return d.if && !d.if() ? 'Not to be had this year.' : ''; }
function venturesList(){ const open = S.phase !== 'end' && !S.dead;
  return Object.keys(VENTURES).map(id => { const d = VENTURES[id], v = vent(id), state = !v || (v.ended && d.again) ? 'open' : v.ended ? 'ended' : 'inHand';
    const off = state === 'open' && !!soldWhy(d); let why = ''; if (state === 'open') { if (off) why = soldWhy(d); else if (!open) why = 'The books are closed.'; else if (ventNo(id, d)) why = ventNo(id, d); else if (S.money < d.cost) why = 'The purse will not stand ' + fmt(d.cost) + '.'; }
    const canEnd = open && state === 'inHand' && !!d.end && (!d.canEnd || d.canEnd()) && (!d.endCost || S.money >= d.endCost);
    return {id, name:d.name, where:d.where, line:d.line, cost:d.cost, tag:d.tag || '', btns:d.buttons ? d.buttons(state) : null, well:d.well, ill:d.ill, effects:d.effects, fx:state === 'inHand' && d.worth && !d.again ? (fxOf(d.fx) || []).filter(x => !/price of the day/.test(x)) : fxOf(d.fx), risk:d.risk, odds:d.odds, state, off, notYet:state === 'open' && !off && open && !!ventNo(id, d), can:state === 'open' && !why, why:d.buttons && S.money >= 100 && /^The purse/.test(why) ? '' : why,
      worth:state === 'inHand' && d.worth ? d.worth(v) : null, note:state === 'inHand' ? d.state(v) : state === 'ended' ? (v.how || 'Given up') + ', ' + v.ended : '',
      canEnd, endLabel:state === 'inHand' && d.end ? d.endLabel + (d.endCost ? ', ' + fmt(d.endCost) : '') : '', endWhy:state === 'inHand' && d.end && !canEnd && d.canEnd && !d.canEnd() ? d.endWhy : ''}; }); }
function beginVenture(id){ const x = venturesList().find(v => v.id === id); if (!x || !x.can) return false; const d = VENTURES[id]; S.laid = S.t;
  S.vent = S.vent || {}; const v = S.vent[id] = {year:S.year, t:S.t}; S.money -= d.cost; if (d.begin) d.begin(v);
  S.journal.unshift({when:stamp(), title:'Ventures', did:'Ventured ' + fmt(d.cost) + ': ' + d.name}); save(); render(); return true; }
function endVenture(id){ const x = venturesList().find(v => v.id === id); if (!x || !x.canEnd) return false; const d = VENTURES[id], v = vent(id);
  S.money -= d.endCost || 0; v.ended = S.year; v.how = d.endLabel; const said = bankSay(d.end(v));
  S.journal.unshift({when:stamp(), title:'Ventures', did:d.endLabel + '. ' + said}); save(); render(); return true; }
function stopVenture(id, how){ const v = vent(id); v.ended = S.year; v.how = how; }

/* The quarter's reckoning of every venture in hand. */
function ventureTick(line){ if (!S.vent) return; const y = S.year, q = S.season, n = id => y - vent(id).year, st = steward(), earn = (label, a) => { line(label, a); if (a > 0) S.yearIncome += Math.round(a); };
  const lb = farm('longbarrow'), kb = farm('kennet');
  if (vent('plough') && lb && q === 0) { const v = vent('plough');
    if (!v.ended) { lb.mult = n('plough') <= 7 ? 1.25 : 0.7; if (n('plough') === 8) S.notes.push(`The wheat on the down at Long Barrow has come up thin and yellow. ${st} has taken near half off his valuation of the farm.`); }
    else if (lb.mult !== 1 && y >= v.heal) { lb.mult = 1; S.notes.push('There are sheep on the down at Long Barrow again.'); } }
  if (live('merino') && q === 1 && y >= 1806 && y <= 1810 && n('merino') >= 1) earn('Merino rams sold at the shearing', 150);
  if (live('merino') && !F('merino')) stopVenture('merino', 'The flock gone');
  if (live('peat') && q === 2 && n('peat') >= 1) { if (n('peat') <= 9) earn('Peat and ashes from Kennet Bottom', 170 * (0.8 + 0.4 * Math.random()));
    else { stopVenture('peat', 'Dug out'); if (kb && !F('meadows')) kb.cond = Math.max(0, kb.cond - 1);
      S.notes.push(`The peat at Kennet Bottom is dug out. Forty acres of the old meadow are water and rushes.${F('meadows') ? ' The floated meadows above are untouched.' : ''}`); } }
  if (live('forage') && q === 3 && n('forage') >= 1) {
    if (y === 1802 || y === 1814) { line('Forage left on hand at the peace', -220); S.notes.push('The cavalry have marched out of Reading barracks. The hay bought for them is sold at Newbury for what it will fetch.'); if (y === 1814) stopVenture('forage', 'Ended with the war'); }
    else if (chance(0.1)) { line('Forage refused by the commissary', -60); S.notes.push('The commissary has refused two loads of hay as mouldy.'); }
    else earn('Forage contract, Reading barracks', 130); }
  if (live('thresher') && q === 3) { if (!F('steam')) earn('Wages saved by the threshing machine', 45 * wageIdx(y));
    if (y >= 1811 && S.goodwill < 45 && chance(0.25)) { stopVenture('thresher', 'Broken and burnt'); fl('thresher', false); line('The great barn, and the machine in it', -300); add({goodwill:-2});
      S.notes.push('The threshing machine was broken up in the night and the great barn fired. Nobody in Hatherley saw anything.'); } }
  /* The bank that stopped in 1797 (src/events1.js) pays no partner afterwards. A share taken later is in the house that came after it, and runs on. A save without v.t is left as it was. */
  if (live('bank') && F('bankFailed') && vent('bank').t < (S.bankNew === undefined ? S.t : S.bankNew + 1)) { const v = vent('bank'); stopVenture('bank', 'The bank broke'); later('bankCall', 2);
    S.notes.push(`The bank at Wyvern having stopped payment, your share of ${fmt(v.paid || 1000)} as a partner is lost in it.`); }
  if (live('bank')) { const v = vent('bank');
    if (q === 3) { earn('Share of profits, Tidmarsh’s Bank', 150); add({standing:1}); }
    if (q === 1 && ((y === 1797 && chance(0.2)) || (y === 1810 && chance(0.15))) && v.year < y) { line('Paid in to meet a run on Tidmarsh’s Bank', -500); S.notes.push('There was a run on Tidmarsh’s Bank on Saturday. Each partner has paid in £500 to meet it.'); }
    if (q === 2 && y === 1815 && chance(0.45)) { const c = 1500 + Math.round(Math.random() * 25) * 100; stopVenture('bank', 'The bank broke'); line('Call on the partners of Tidmarsh’s Bank', -c); add({standing:-8});
      S.notes.push(`Tidmarsh’s Bank stopped payment on Tuesday. The shutters are up and there is a crowd in the market place holding its notes. Your share of ${fmt(v.paid || 1000)} is gone and the partners are called on for ${fmt(c)} each.`); } }
}

/* ---------- the establishment: what the Hall costs to keep, and what the county thinks of it ---------- */
const EST = [
  {id:'retrenched', name:'a retrenched household', cost:700, standing:25, line:`Half the rooms are shut, and the horses are cut to a pair. A cook, one maid and a footman.`},
  {id:'plain', name:'a plain establishment', cost:1000, standing:42, line:`A cook, two maids, a footman and a gardener. One joint a day, and company once a month.`},
  {id:'handsome', name:'a handsome establishment', cost:1400, standing:60, line:`A butler, a footman and a housekeeper. Two courses at dinner, a carriage and pair, and the county asked to dine.`},
  {id:'splendid', name:'a splendid establishment', cost:2000, standing:80, line:`Eleven indoor servants in livery and a French cook. Wax candles in every room and the house open to the county.`}
];
const estIdx = () => Math.max(0, EST.findIndex(e => e.id === (S.est || 'plain')));
const priceRise = y => 1 + 0.032 * (y - FIRST_YEAR);
const estCost = (i, y) => Math.round(EST[i].cost * priceRise(y) * (T('figures') ? 0.9 : 1) * (T('captain') && !F('crewGone') ? 0.9 : 1) / 10) * 10;
function establishment(){ const i = estIdx(); return {id:EST[i].id, name:EST[i].name, cost:estCost(i, S.year), levels:EST.map((e, k) => ({id:e.id, name:e.name, cost:estCost(k, S.year), now:k === i}))}; }
/* Said when the step is taken, so that each may look at who is at home and what is held in town. */
const EST_DOWN = [
  () => `Two of the carriage horses are sold; three servants are paid off at the month; and the family dines upon one course in the breakfast parlour. ${hh('Henrietta returns', 'You return')} such calls as may be returned on foot.`,
  () => `The second footman goes, and the under-gardener with him; the claret is kept for company; and ${hh('Henrietta', 'you')}, having gone through Mrs Bunce’s book line by line, ${hh('strikes', 'strike')} out the wax candles.`,
  () => `The man cook is given his wages and his coach fare, and ${inTown() ? 'two of the four carriage horses go to Reading fair' : 'the house in Brook Street is given up at Lady Day'}; but there are still two footmen in the hall.`];
const EST_UP = [null,
  () => `The shutters are opened in the dining room. A footman is hired at Wyvern, and a pair of carriage horses bought at Reading fair for sixty guineas.`,
  () => `A second footman is hired, and put into livery; the carriage is new painted, with the arms upon the door; and ${hh('Henrietta sends out cards', 'cards are sent out')} for a dinner of sixteen.`,
  () => `A man cook comes down from London at eighty guineas a year. There are four horses to the carriage and ${inTown() ? 'the house in Brook Street is opened' : 'a house taken in Brook Street'} for the season. The Mercury notices the family’s arrival in town.`];
const EST_SETUP = [0, 150, 250, 400];
function stepEst(d){ const i = estIdx() + d; S.est = EST[i].id;
  if (d < 0) { add({standing:-4, family:i === 0 ? -6 : -4}); reg('henrietta', -1, i === 0 ? 'You sold her carriage' : undefined); return EST_DOWN[i](); }
  add({money:-EST_SETUP[i], standing:3, family:4}); reg('henrietta', 1); return EST_UP[i](); }
/* The quarter's cost of the Hall, and the pull of the establishment on the county's opinion. */
function householdQuarter(line){ const i = estIdx(), tgt = clamp(EST[i].standing + societyMark() - 6 * (S.settledSold || 0), 5, 95);
  if (S.annuities) line(S.annuities > 1 ? 'Annuities on your life, ' + numWords(S.annuities) : 'Annuity on your life', -25 * S.annuities);
  line('The Hall: ' + EST[i].name, -(estCost(i, S.year) / 4 - (F('bricked') ? 3 : 0)));
  if (T('jointure') && !F('jointureOut')) line('Your uncle’s widow, her jointure', -30);
  if (T('taste')) line('Milliners and mantua-makers', F('tasteNewbury') ? -10 : F('tasteAllow') ? -20 : -30);
  if (T('bottle') && !F('abstemious')) line('The wine merchant', -10);
  if (T('lawsuit') && !F('pewEnded') && S.season === 3) line('Costs in the matter of the pew', -40);
  if (T('brother') && !F('fredAbroad') && S.season === 0) line('Lent to Henrietta’s brother', -(40 + Math.floor(Math.random() * 12) * 10));
  { const sc = houseCost('schoolroom'); if (sc) line(sc > 0 ? 'The schoolroom: governess and masters' : 'Saved by sending the governess away', -sc / 4); }
  { const sv = houseCost('servants'), sb = houseCost('stables'); if (sv) line(sv > 0 ? 'Servants’ wages above the county rate' : 'Saved on servants’ wages', -sv / 4); if (sb) line(sb > 0 ? 'The stables: corn, a second groom, the farrier' : 'Saved in the stables', -sb / 4); }
  if (S.t > 0) societyQuarter(line); }
/* The home farm pays its men by the week, and the vicar his tenth. */
const weekWage = y => Math.round(9 * wageIdx(y) / wageIdx(FIRST_YEAR));
function homeFarmCosts(line){ const y = S.year, s = weekWage(y);
  const paid = s + houseOf('labour').shillings; line('Home farm wages, nine men at ' + paid + 's. the week', -(9 * paid * 13 / 20) * (live('thresher') ? 0.94 : 1));
  if (S.season === 3 && !F('enclosed')) line('Tithe on the home farm', -45 * PRICES[y] / 75, 'For the year.'); }

/* ---------- the land market: buy at any time, sell any farm ---------- */
const MARKET_FARMS = ['coldharbour', 'rooksnest', 'withymead', 'maddle'];
const landFor = id => (S.soldFarms && S.soldFarms[id]) || Object.assign({id, level:'fair', arrears:0, lease:{type:'will'}}, NEW_FARMS[id]);
const askPrice = (f, years) => Math.round((years || (moneyTight(S.year) ? 19 : 22)) * lettingValue(f, S.year) / 10) * 10;
const loanOn = price => moneyTight(S.year) ? 0 : Math.floor(price * 0.6 / 100) * 100;   // the bank lends half on the farm itself, when it lends at all
/* What the whole estate would carry with this farm added to it; and what must be raised on that to make up a short purse. In a tight year, or when the county has cut him, the bank pays out nine tenths, as on any other borrowing. */
const capWith = f => { S.farms.push(Object.assign({}, f, {own:true})); const c = mortCap(); S.farms.pop(); return c; };
const raiseFor = short => short <= 0 ? 0 : Math.ceil(short * 500 / borrowGets() / 100) * 100;
function farmsForSale(){ estateSync(); const open = S.phase !== 'end' && !S.dead;
  const ids = MARKET_FARMS.concat(Object.keys(S.soldFarms || {}).filter(id => !MARKET_FARMS.includes(id))).filter(id => !farm(id));
  return ids.map(id => { const f = landFor(id), price = askPrice(f), trust = Math.min(S.trust || 0, price), loan = loanOn(price - trust), down = price - trust - loan;
    const more = raiseFor(down - Math.max(0, S.money)), room = capWith(f) - S.mortgage - loan, purse = Math.max(0, Math.round(down - more * borrowGets() / 500));
    const why = !open ? 'The books are closed.' : S.farms.length >= MAX_FARMS ? 'Eight farms is as much as one steward can ride.' : more > room ? 'The purse will not stand ' + fmt(down) + ' down, and the land will not carry ' + fmt(more) + ' more on mortgage.' : '';
    return {id, name:f.name, land:LAND[id], acres:f.acres, price, down, loan, trust, settles:trust > 0 && trust * 2 >= price, more, purse, borrowed:loan + more, interest:Math.round((loan + more) * (F('cheapCredit') ? 0.04 : 0.05)), order:ORDER_W[f.cond], value:asPaid(five(0.95 * lettingValue(f, S.year))), can:!why, why}; }); }
function takeFarm(id, loan, paid){ const f = landFor(id); f.paid = paid; f.boughtT = S.t; if (S.soldFarms) delete S.soldFarms[id];
  Object.assign(f, {own:true, arrears:0, level:'fair', lease:{type:'will'}, since:S.year}); const empty = !!f.void; delete f.void; delete f.rebate; delete f.past; delete f.asked; if (!f.tenant || f.tenant === 'Edmund' || empty) { f.tenant = incomer()[0]; f.she = false; }   // a farm sold in hand comes back with a new man, and not the one who left it
  f.rent = five(0.95 * lettingValue(f, S.year)); f.K = 0.5 * f.rent; if (loan) S.mortgage += loan;
  S.farms.push(f); return f; }
function buyFarm(id){ const x = farmsForSale().find(r => r.id === id); if (!x || !x.can) return false; S.laid = S.t;
  S.money -= x.purse; const f = takeFarm(id, x.borrowed, x.price); if (x.trust) { S.trust -= x.trust; if (x.settles) { f.own = false; S.settledSold = Math.max(0, (S.settledSold || 0) - 1); } }   // the land is settled only when the trustees found half the price or more
  S.journal.unshift({when:stamp(), title:'Land', did:'Bought ' + f.name + ', ' + f.acres + ' acres, for ' + fmt(x.price) + (x.borrowed ? ', ' + fmt(x.borrowed) + ' of it on mortgage' : '') + (x.trust ? ', ' + fmt(x.trust) + ' of it the trustees’ money' : '')}); save(); render(); return true; }
function sellState(id){ const f = farm(id), open = S.phase !== 'end' && !S.dead, settled = !f.own;
  const why = !open ? 'The books are closed.' : S.farms.length <= 1 ? 'The last farm cannot be sold.' : f.id === 'grange' ? 'The Grange is the estate’s own house, and goes with the Hall.' : f.tenant === 'Edmund' && !f.void ? 'Edmund farms it himself.' : settled && !F('edmundDead') && S.chars.edmund.r <= -3 ? 'Settled land. Edmund will not sign.' : '';
  /* The quote is cast as the sale will go (conveyFarm, sellFarm): the down priced without its corn when it is sold in corn, and the mortgagees paid down to what the land that is left will carry. */
  const corn = live('plough') && VENTURES.plough.of === f.id && f.mult !== undefined, m = f.mult; if (corn) delete f.mult;
  const p = salePrice(f), gross = grossPrice(f); if (corn) f.mult = m;
  const sp = settled ? splitSettled(p, S.money, 0) : {free:p, off:0, trust:0}, over = Math.round(Math.max(0, S.mortgage - sp.off - capWithout(f)));
  return {canSell:!why, sellPrice:p, sellGross:gross, sellPayout:buyOut(f), sellToYou:sp.free - over, sellToMortgage:sp.off + over, sellToTrust:sp.trust, sellWhy:why, settled,
    sellEffects:(buyOut(f) ? 'The tenant is paid ' + fmt(buyOut(f)) + ' to give up the lease. ' : '') + (settled ? 'Settled land: ' + (F('edmundDead') ? 'the trustees must sign' : 'Edmund must sign') + '. The price clears your debts and the mortgage. The rest goes to the trustees, who keep it in the Funds' + (F('edmundDead') ? '' : ' for Edmund') + ' and pay you the dividends. Standing and the household suffer, and the estate will carry ' + fmt(mortCap() - capWithout(f)) + ' less on mortgage.' : 'Your own to sell. The money is yours. Standing falls a little.')}; }
/* Settled land is not the squire's to spend. Its price clears what he owes, then the mortgage, and the rest goes to the trustees of the settlement,
   who hold it in the Funds for Edmund and pay the squire the dividends. floor: the cash he is left holding when he was in debt. */
function splitSettled(p, before, floor){ const free = Math.round(Math.min(p, Math.max(0, floor - before))), off = Math.min(S.mortgage, p - free); return {free, off, trust:p - free - off}; }
function settleProceeds(p, floor){ const r = splitSettled(p, S.money - p, floor); S.money -= p - r.free; S.mortgage -= r.off; S.trust = (S.trust || 0) + r.trust; S.settledSold = (S.settledSold || 0) + 1; return r; }
const trustFund = () => ({sum:S.trust || 0, income:Math.round((S.trust || 0) * (CONSOL_YIELD[S.year] || 5) / 100)});
function sellFarm(id){ const f = farm(id); if (!f || !sellState(id).canSell) return false; const settled = !f.own, p = conveyFarm(f);
  let r = null; if (settled) { r = settleProceeds(p, 0); add({standing:-5, family:-8}); if (!F('edmundDead')) reg('edmund', -2, 'You sold ' + f.name + ' out of his inheritance'); if (f.id === 'longbarrow') fl('soldLongBarrow'); }
  else add({standing:-2});
  if (f.tenant === 'Mrs Thorne') reg('thorne', -1, 'You sold Long Barrow over her head');
  const off = Math.min(S.mortgage, Math.round(Math.max(0, S.mortgage - mortCap()))); S.mortgage -= off; S.money -= off;
  S.journal.unshift({when:stamp(), title:'Land', did:'Sold ' + f.name + ' for ' + fmt(p) + (r ? (r.off ? '. ' + fmt(r.off) + ' to the mortgagees' : '') + (r.trust ? '. ' + fmt(r.trust) + ' to the trustees of the settlement' : '') : off ? '. The mortgagees took ' + fmt(off) : '')}); save(); render(); return true; }

/* A fourth farm, early and on easy terms. Once, in the second year. */
const offerId = () => ['coldharbour', 'rooksnest'].find(id => !farm(id));
ev({ id:'farmOffered', follow:true, cond:() => !!offerId() && S.farms.length < MAX_FARMS, title:'The Executors’ Offer',
  text:() => { const f = landFor(offerId()), p = askPrice(f, 13);
    return `Mr Ayliffe of ${f.name} died at Bath in February, having left the farm to three nieces in equal shares; and the nieces want money.

Their attorney rides over from Newbury, and will take ${fmt(p)} for the ${f.acres} acres, if the conveyance is signed this term; for put up at the George, he says, it would fetch ${fmt(askPrice(f))}, and take till Christmas.

${f.tenant} has the farm from year to year at ${fmt(five(0.95 * lettingValue(f, S.year)))}. Mr Tidmarsh has sent a note by the attorney, to say that he will lend the whole sum upon the farm itself at five per cent.`; },
  choices:[
    {t:'Buy it on Mr Tidmarsh’s money.', if:() => S.mortgage + askPrice(landFor(offerId()), 13) <= capWith(landFor(offerId())), note:() => fmt(askPrice(landFor(offerId()), 13)) + ', all of it on mortgage', go:() => { const p = askPrice(landFor(offerId()), 13), f = takeFarm(offerId(), p, p); add({standing:2});
      return `The conveyance is signed in the attorney’s office at Newbury, where Mr Tidmarsh’s clerk counts ${fmt(p)} in notes on to the table, and the attorney counts them again.

${steward()} rules a new page in the book, and writes “${f.name}” at the head of it.`; }},
    {t:'Buy it with your own money.', note:() => fmt(askPrice(landFor(offerId()), 13)), if:() => S.money >= askPrice(landFor(offerId()), 13), go:() => { const p = askPrice(landFor(offerId()), 13); S.money -= p; const f = takeFarm(offerId(), 0, p); add({standing:2});
      return `You give the attorney a draft upon Tidmarsh’s for ${fmt(p)}, and he, having read it twice, puts it in his pocket-book.

${f.name} is yours from quarter day, and ${f.tenant} sends up a goose.`; }},
    {t:'Let it go to the hammer.', go:() => { const f = landFor(offerId());
      return `The attorney bows, and rides back to Newbury; and on Saturday ${f.name} is in the Mercury, to be sold by private contract, the price asked being ${fmt(askPrice(f))}.`; }}
  ]});

/* ---------- more works ---------- */
PROJECTS.barns = { fx:["+ Church Farm up a grade", "+ About a seventh more rent"], effects:`Church Farm goes up a grade: worth about a seventh more to let.`, name:'A new barn and yards at Church Farm', line:'A tiled barn with a plank threshing floor, and walled yards where the cattle winter on straw.', seasons:2, cost:() => 450, if:() => !!farm('church') && farm('church').cond < 4,
  blurb:`The old barn is thatch on crucks. The corn is threshed on an earth floor and the beasts winter in the lane.`, gain:'Church Farm in better order',
  done:() => { const f = farm('church'); if (!f) return `The barn is finished. The farm it stands on is no longer yours.`; f.cond = Math.min(4, f.cond + 1);
    return `The new barn at Church Farm is tiled, with a threshing floor of oak plank and yards walled round for forty beasts. ${f.void ? 'It stands empty until the farm is let' : f.tenant + ' has carried the wheat in'}.`; }};
PROJECTS.chalk = { fx:["+ Long Barrow up a grade", "+ About a seventh more rent"], effects:`Long Barrow goes up a grade: worth about a seventh more to let.`, name:'Chalk the thin ground at Long Barrow', line:'Chalk is dug from pits on the down and spread over the sour fields. Frost breaks it and the plough turns it in.', seasons:2, cost:() => 350, if:() => !!farm('longbarrow') && farm('longbarrow').cond < 4,
  blurb:`Pits sunk on the down, and the chalk drawn out and spread at two hundred loads to the acre.`, gain:'Long Barrow in better order',
  done:() => { const f = farm('longbarrow'); if (!f) return `The chalking is finished. The farm is no longer yours.`; f.cond = Math.min(4, f.cond + 1);
    return `Four pits are open upon the down at Long Barrow, and the chalk out of them lies white over ninety acres, where the frost has broken it small; and ${steward()} enters the farm as ${ORDER_W[f.cond].toLowerCase()}.`; }};

/* ---------- more ventures ---------- */
const CONSOL_YIELD = {1795:4.52,1796:4.88,1797:5.91,1798:5.93,1799:5.09,1800:4.70,1801:4.90,1802:4.23,1803:5.14,1804:5.25,1805:5.07,1806:4.89,1807:4.77,1808:4.52,1809:4.38,1810:4.41,1811:4.67,1812:5.01,1813:5.11,1814:4.52,1815:5.04};
const consolPrice = y => 300 / (CONSOL_YIELD[y] || 5);
const atWar = y => y !== 1802;
/* The Three per Cents by the quarter. Each year stands at its mean (300 over the yield), but 1815 is told season by season: Bonaparte at Paris in the spring,
   Waterloo in June, and the rise that followed. The 57 and the 60 are near the truth; the 63 and 66 of the autumn and winter are some four points above it,
   a part of the great rise of 1817 (when Consols passed 80) being brought forward into the book. CONSOL_PEACE is what the stock is reckoned at in 1816 (estateLeft). */
const CONSOL_1815 = [57, 60, 63, 66], CONSOL_PEACE = 80, LOAN_OFF = 3, FUNDS_SUMS = [100, 500, 1000, 5000];
const consolAt = (y, q) => y >= 1815 ? CONSOL_1815[y > 1815 ? 3 : q] : Math.round(consolPrice(y));
const consolNow = () => consolAt(S.year, S.season);
/* In a year of war the Government borrows, and the contractors let their friends into the new loan under the price of the day: of record, though not that a Wyvern banker had a share of it every year, nor that it was always three.
   Scrip is paid up by instalments, and until it is a twelvemonth old it sells at the same three under; so that nothing is to be made by turning it over. None after Waterloo. */
const loanOff = (y, q) => !atWar(y) || y > 1815 || (y === 1815 && q > 1) ? 0 : LOAN_OFF;
/* A book from before stock was bought in parcels has only v.stock and v.paid: it is one parcel, long paid up. */
const fundsLots = v => v.lots || [{t:-99, stock:v.stock || 0, off:0}];
const fundsRaw = l => S.t - l.t < 4 ? l.off : 0;
const fundsWorth = v => Math.round(fundsLots(v).reduce((a, l) => a + l.stock * (consolNow() - fundsRaw(l)) / 100, 0));
const fundsGreen = v => fundsLots(v).reduce((a, l) => a + (fundsRaw(l) ? l.stock : 0), 0);
function fundsAdd(v, sum){ if (!v.lots) { v.lots = v.stock ? [{t:-99, stock:v.stock, off:0}] : []; v.paid = v.stock ? v.paid || 500 : 0; }
  const off = loanOff(S.year, S.season), stock = Math.round(sum / (consolNow() - off) * 100), l = v.lots.find(x => x.t === S.t && x.off === off);
  if (l) l.stock += stock; else v.lots.push({t:S.t, stock, off}); v.stock = (v.stock || 0) + stock; v.paid = (v.paid || 0) + sum; return stock; }
const fundsCan = n => !!S && S.phase !== 'end' && !S.dead && S.money >= n;
const fundsSold = (stock, p, green) => `Mr Tidmarsh’s London agent has sold ${fmt(stock)} Three per Cents at ${consolNow()}${green ? `, and the scrip among them at ${consolNow() - LOAN_OFF}` : ''}. It comes to ${fmt(p)}.`;
/* Any sum in the Funds, and as often as he likes. The first parcel opens the account as any venture is begun (and has the paper in the Rotunda); what is added after is entered without one. */
function buyFunds(sum){ sum = Math.round(+sum); if (!(sum >= 100) || !fundsCan(sum)) return false; const d = VENTURES.funds;
  if (!live('funds')) { const was = d.cost; d.cost = sum; try { return beginVenture('funds'); } finally { d.cost = was; } }
  const v = vent('funds'), stock = fundsAdd(v, sum); S.money -= sum; S.laid = S.t;
  S.journal.unshift({when:stamp(), title:'Ventures', did:'Laid out ' + fmt(sum) + ' more in the Three per Cents: ' + fmt(stock) + ' of stock'}); save(); render(); return true; }
function sellFunds(){ const v = vent('funds'); if (!live('funds') || !fundsCan(0) || v.stock < 200) return false; fundsAdd(v, 0); v.lots = v.lots.filter(l => l.stock > 0);
  const keep = v.lots.map(l => Object.assign({}, l, {stock:Math.floor(l.stock / 2)})), all = fundsWorth(v), green = fundsGreen(v), st = v.stock;
  v.lots = keep; v.stock = keep.reduce((a, l) => a + l.stock, 0); const p = all - fundsWorth(v), sold = st - v.stock; v.paid = Math.round((v.paid || 0) * v.stock / st); S.money += p;
  S.journal.unshift({when:stamp(), title:'Ventures', did:'Sold half out of the Funds. ' + bankSay(fundsSold(sold, p, green - fundsGreen(v)))}); save(); render(); return true; }
Object.assign(VENTURES, {
  funds:{ fx:["+£25 a year or so upon every £500", "+ or − the price of the day when sold"], risk:0, odds:{"well": 0.4, "dull": 0.4, "ill": 0.2}, again:true, tag:'From £100',
    effects:`Three pounds a year on every £100 of stock. Sold at the price of the day, which has stood anywhere between 50 and 71. In a year of war it is bought three under that price, as scrip of the new loan; and scrip sells three under until it is a twelvemonth old.`,
    name:'The Three per Cents', line:'Government stock, entered in your name in the books at the Bank. It pays three pounds a year on every hundred of stock, and may be bought to any amount.', where:'The Bank of England', cost:500,
    well:'The dividend is paid in January and July, in war or peace.', ill:'The price moves with every despatch from the Continent.',
    begin:v => { v.stock = 0; v.paid = 0; v.lots = []; fundsAdd(v, VENTURES.funds.cost); }, state:v => fmt(v.stock) + ' stock. Cost ' + fmt(v.paid || 500) + ', worth ' + fmt(fundsWorth(v)) + ' to-day',
    worth:v => { const at = consolNow(), q = S.year >= 1815 && S.season > 0, last = q ? consolAt(S.year, S.season - 1) : at, was = q ? last : CONSOL_YIELD[S.year - 1] ? Math.round(consolPrice(S.year - 1)) : at, green = fundsGreen(v);
      return {paid:v.paid || 500, now:fundsWorth(v), got:fmt(v.stock) + ' of stock', at, per:'for each £100 of stock', par:green ? fmt(green) + ' of it is scrip, and sells ' + numWords(LOAN_OFF) + ' under' : '', was, since:q ? 'last quarter' : 'last year'}; },
    buttons:st => (st === 'ended' ? [] : FUNDS_SUMS.map((n, i) => ({t:(i ? '' : 'Lay out ') + fmt(n), call:'buyFunds(' + n + ')', can:fundsCan(n)}))).concat(st === 'inHand' ? [{t:'Sell half', call:'sellFunds()', can:fundsCan(0) && vent('funds').stock >= 200, sign:1}] : []),
    endLabel:'Sell out of the Funds', end:v => { const st = v.stock, p = fundsWorth(v), green = fundsGreen(v); S.money += p; return fundsSold(st, p, green); }},
  malthouse:{ fx:["+£90 a year", "+£140 when barley is cheap", "−£40 in a year of famine prices", "+£400 if sold"], risk:1, odds:{"well": 0.7, "dull": 0.15, "ill": 0.15}, effects:`£90 a year, £140 when wheat is under seventy shillings. £40 lost in a year of famine prices. Sells for £400.`, name:'A malthouse at Wyvern', line:'A kiln and two malting floors at Wyvern. Barley is steeped, sprouted and dried there for the brewers.', where:'The estate', cost:700,
    well:'About £90 a year, and more when barley is cheap.', ill:'In a dear year the justices stop the malting to save the grain for bread.', state:v => 'Malting since ' + v.year,
    endLabel:'Sell the malthouse', end:() => { S.money += 400; return `The malthouse is sold to a brewer at Newbury for £400, with the kiln and the cistern.`; }},
  brickkiln:{ fx:["+£60 a year", "+£120 in a year of building"], risk:0, odds:{"well": 0.9, "dull": 0.1, "ill": 0}, effects:`£60 a year, £120 in a year when works are in hand.`, name:'A brick kiln at Kennet Bottom', line:'The clay at Kennet Bottom burns to a sound red brick. You build a kiln by the pit and hire a brickmaker.', where:'Kennet Bottom', cost:350, if:() => !!farm('kennet'),
    well:'£60 a year, and twice that in any year you are building.', ill:'No carrier will take bricks beyond Wyvern at the price.', state:v => 'Burning since ' + v.year },
  privateer:{ fx:["+£300 to £1,200 for a prize", "−£80 for a refit", "− The share lost if she is taken", "+£250 if sold"], risk:3, odds:{"well": 0.35, "dull": 0.2, "ill": 0.45}, effects:`In a year of war: perhaps a prize, £300 to £1,200 to your share. Perhaps a refit, £80. Perhaps she is taken and the share is lost. Sells for £250.`, name:'A sixteenth of a Bristol privateer', line:'The Hetty sails from Bristol under a letter of marque to take French merchantmen. Her owners divide what the prizes fetch.', where:'The Hetty, 14 guns', cost:600, no:() => S.year >= 1814 ? 'No letters of marque are granted after 1813.' : !atWar(S.year) ? 'No letters of marque are granted in a year of peace. She may be had again when the war is renewed.' : '',
    well:'A sixteenth of whatever she takes.', ill:'She carries fourteen guns. A French frigate carries forty.', state:v => 'At sea since ' + v.year,
    endLabel:'Sell the share', end:() => { S.money += 250; return `Your sixteenth of the Hetty is sold on the Bristol quay for £250.`; }}
});
const ventureTickOne = ventureTick;
ventureTick = function(line){ ventureTickOne(line); bubbleClock(line); if (!S.vent) return; const y = S.year, q = S.season, P = PRICES[y], earn = (label, a) => { line(label, a); if (a > 0) S.yearIncome += Math.round(a); };
  if (live('funds') && q % 2 === 0) earn('Dividend on the Three per Cents', vent('funds').stock * 0.015);
  if (live('malthouse') && q === 3 && y > vent('malthouse').year) { if (P >= 100) { line('The malthouse, standing empty', -40); S.notes.push('The justices have asked the maltsters to stop steeping while bread is at this price. The malthouse at Wyvern has been shut since Christmas.'); } else earn('The malthouse at Wyvern', 90 + (P < 70 ? 50 : 0)); }
  if (live('brickkiln') && q === 1 && y > vent('brickkiln').year) earn('Bricks from the Kennet Bottom kiln', S.works.length ? 120 : 60);
  if (live('privateer') && q === 2 && y > vent('privateer').year) { const r = Math.random();
    if (!atWar(y)) S.notes.push('The Hetty is laid up at Bristol for the peace. Her guns are in store.');
    else if (r < 0.12) { stopVenture('privateer', 'Taken'); S.notes.push('The Bristol agents write that the Hetty was taken off Ushant by a French frigate, and that her people are at Brest; your sixteenth is lost.'); }
    else if (r < 0.30) { const prize = (3 + Math.floor(Math.random() * 10)) * 100; earn('A sixteenth of the Hetty’s prize money', prize); S.notes.push('The Hetty has sent a brig into Bristol with hides and cochineal. The Admiralty Court has condemned ship and cargo as prize.'); }
    else if (r < 0.45) line('The Hetty, refitting', -80);
    if (y >= 1814 && live('privateer')) { stopVenture('privateer', 'Paid off at the peace'); line('A sixteenth of the Hetty’s hull', 150); S.notes.push('The Hetty is paid off and sold out of the service. Your sixteenth of the hull comes to £150.'); } }
};

/* Three things to be done beyond the park pale: a gate on the London road, a race meeting and a telegraph station on the Down. Each moves a mark while it stands (see marks()). */
const telegraphWanted = y => y >= 1796 && y <= 1813 && y !== 1802;
Object.assign(VENTURES, {
  turnpike:{ fx:["+£35 a year in tolls", "+2 Standing", "−2 Goodwill", "+£400 if sold"], risk:0, odds:{"well": 0.9, "dull": 0.1, "ill": 0}, effects:`About £35 a year in tolls. Standing rises a little. Goodwill falls a little while the gate stands. The share sells for £400.`, name:'A turnpike gate on the London road', line:'A white gate across the London road, a keeper’s cottage and a painted board of tolls. The trust takes your five hundred pounds.', where:'The London road', cost:500,
    well:'About £35 a year out of the tolls, and a trustee’s seat at the George.', ill:'Every cart from Hatherley to Wyvern market pays at the gate.', state:v => 'Taking toll since ' + v.year,
    endLabel:'Sell the share', end:() => { S.money += 400; return `Your share in the Wyvern Turnpike Trust is sold to Mr Tidmarsh for £400. The gate-keeper is told on Monday.`; }},
  racecourse:{ fx:["+3 Standing", "+1 Goodwill", "−£60 a year for the Plate"], risk:0, odds:{"well": 0.8, "dull": 0.2, "ill": 0}, effects:`Two days’ racing on the Down every August. Standing rises, and goodwill a little, while the meeting is kept up. The Hatherley Plate and the ordinary cost £60 a year.`, name:'A race meeting on the Down', line:'A course roped out on the Down, with a judge’s box and a stand of boards. The horses run in heats.', where:'The Down', cost:300,
    well:'A two-mile course on the old turf. The county comes for two days in August.', ill:'A Plate of fifty pounds must be found every year.', state:v => 'Run every August since ' + v.year,
    endLabel:'Give up the meeting', end:() => `The meeting is given up; the posts and rails are sold to Mr Hartopp for hurdles, and the stand goes for firewood.` },
  telegraph:{ fx:["+£25 a year while the war lasts", "+1 Standing"], risk:0, odds:{"well": 0.9, "dull": 0.1, "ill": 0}, effects:`The Admiralty pays £25 a year for an acre on the Down while the war lasts. Standing rises a little.`, name:'An Admiralty telegraph on the Down', line:'A wooden hut with six shutters in a frame on its roof. It passes the Admiralty’s signals from London to the ports.', where:'The Down', cost:150, no:() => telegraphWanted(S.year) ? '' : S.year < 1796 ? 'Not until 1796, when the Admiralty carries its line of shutters across the Down.' : S.year > 1813 ? 'The Admiralty takes no new ground after 1813.' : 'The Admiralty has shut its line for the peace, and will want the ground again when the war is renewed.',
    well:'£25 a year from the Navy Board for one acre of turf.', ill:'A lieutenant and two seamen live in a hut on your hill. They have a telescope.', state:v => 'Six shutters on the hill since ' + v.year }
});
VENTURES.tithes = { fx:() => ['+£60 a year, clear of the rent', '−3 Goodwill'].concat(F('gallDead') ? [] : ['+1 Dr Gall']), risk:0, odds:{"well": 0.8, "dull": 0.2, "ill": 0}, effects:`About £60 a year clear, after the vicar has his rent. Goodwill falls while your wagon takes the tenth. The lease ends if the parish is inclosed.`, name:'The vicar’s tithes, on lease', line:'The vicar is owed a tenth of every crop in the parish. He lets the gathering of it to you for a fixed sum a year.', where:'The church', cost:150, no:() => F('enclosed') ? 'The award gave the vicar land in place of his tithes, and there are none left to lease.' : '',
  well:'About £60 a year clear, after the vicar has his three hundred.', ill:'Your wagon stands in every farmer’s gateway at harvest and takes the tenth shock.',
  begin:() => { if (!F('gallDead')) reg('gall', 1, 'You took the tithes off his hands'); }, state:v => 'Gathering the tenth since ' + v.year,
  endLabel:'Give up the lease', end:() => `The tithe lease is given up. ${parson()} sends his own wagon round the parish again at harvest.` };
const ventureTickTwo = ventureTick;
ventureTick = function(line){ ventureTickTwo(line); if (!S.vent) return; const y = S.year, q = S.season, earn = (label, a) => { line(label, a); if (a > 0) S.yearIncome += Math.round(a); };
  if (live('turnpike') && q === 1 && y > vent('turnpike').year) earn('Tolls at the London road gate', 35);
  if (live('racecourse') && q === 2 && y > vent('racecourse').year) line('The Hatherley Plate, and the ordinary', -60);
  if (live('tithes')) { if (F('enclosed')) { stopVenture('tithes', 'Ended by the award'); S.notes.push('The award gives the vicar land in place of his tithes, so that your lease of them is at an end; and the tithe wagon is sold at Wyvern.'); }
    else if (q === 3 && y > vent('tithes').year) earn('The tithes, over the vicar’s rent', 60); }
  if (live('telegraph') && q === 3 && y > vent('telegraph').year) {
    if (y >= 1814) { stopVenture('telegraph', 'Shut at the peace'); S.notes.push('The Admiralty has shut the telegraph, and the lieutenant is gone upon half-pay; the frame and the hut upon the Down are left to you, for the carting.'); }
    else if (y === 1802) S.notes.push('The shutters on the Down are lashed down for the peace. The Navy Board pays no rent this year.');
    else earn('The Navy Board, for the telegraph ground', 25); }
};

/* ---------- society: what money buys in the county and in town, and what can be sold out of the house ---------- */
/* mark: how far the thing raises (or, sold, lowers) the level the county's opinion settles at. keep: its cost a year in 1795 money. */
const beechey = () => S && (S.year > 1798 || (S.year === 1798 && S.season >= 1)) ? 'Sir William Beechey' : 'Mr Beechey';   // knighted in May 1798
/* The standing asked for an honour. Ned, 5 Dec 2026: the Deputy Lieutenancy a little higher, the Royal Society a great deal, the baronetcy a little; and the county's address for a knighthood higher too (64, was 58).
   A Member has the baronetcy of the Minister at the Deputy Lieutenant's mark, if he comes to the House and does not vote with Opposition; any other gentleman at the county's. */
const BAR = {deputy:54, knight:64, frs:70, baronet:72};
const SOCIETY = {
  plate:{ fx:["+£420 if sold", "− Standing, if sold", "− Henrietta, if sold"], effects:`Sold: £420. Standing settles four lower. Henrietta and the household take it hard.`, name:'The family plate', line:'The silver for the dining table, bought by four generations and engraved with the rooks.', where:'The strong room', heir:true, mark:4, held:'In the strong room',
    well:'Two tureens, four dozen plates and the Queen Anne salvers, with the arms on every piece.', ill:'Henrietta counts it herself on the first of the month.',
    endLabel:'Send it to Rundell’s to be sold', sell:420, end:() => { add({family:-4}); reg('henrietta', -2, 'You sold the plate'); return `The plate goes up to Ludgate Hill in two chests, where Rundell’s pay for it by weight, at five and sixpence the ounce; and dinner at the Hall is served upon Staffordshire ware.`; }},
  cellar:{ fx:["+£260 if sold", "− Standing, if sold"], effects:`Sold: £260. Standing settles two lower.`, name:'Your uncle’s cellar', line:'Your uncle laid down a pipe of port every second year. The bins run the length of the east wing.', where:'Under the east wing', heir:true, mark:2, held:'Ninety dozen, laid down',
    well:'Port of 1775, claret, and a pipe of Madeira that has been twice to the Indies.', ill:'The county has been drinking it for twenty years and knows the bins.',
    endLabel:'Sell it to a wine merchant', sell:260, end:() => `A wine merchant from Reading takes the whole cellar at a valuation, and carries it away in three wagons; the butler keeps the key.` },
  hunters:{ fx:["−£60 a year to keep", "+£180 if sold", "− Standing, if sold"], effects:`Kept: £60 a year. Sold: £180, standing settles three lower, the household a little put out. No harriers without them.`, name:'Four hunters', line:'Four horses bred to gallop and jump, kept for the hunting field and used for nothing else.', where:'The stables', heir:true, mark:3, held:'In the stables', keep:60,
    well:'They carry you with the Craven twice a week from November.', ill:'Each eats as much as a labourer earns.',
    endLabel:'Send them to Tattersall’s', sell:180, end:() => { add({family:-2}); return `The four hunters go up to Hyde Park Corner with a groom, and make forty-five guineas apiece under Mr Tattersall’s hammer; and you go to the next meet upon the cob.`; }},
  library:{ fx:["+£240 if sold", "− Household, if sold", "− Kitty, if sold"], effects:`Sold: £240. Standing settles one lower. The household minds, and Kitty most.`, name:'The library', line:'A long room on the north side, shelved to the cornice. Your grandfather bought most of the books and the globes.', where:'The Hall', heir:true, mark:1, held:'Two thousand volumes',
    well:'Your grandfather’s county histories, the sermons, and a first folio of something.', ill:'Nobody has had the top shelves down since 1760.',
    endLabel:'Sell it to a London bookseller', sell:240, end:() => { add({family:-3}); if ((S.flags.kitty || 'free') === 'free') reg('kitty', -1, 'You sold the library'); return `A bookseller from Pall Mall is three days in the library, with a ladder and a clerk, and takes everything but the sermons; after which the shelves are dusted, and the door is kept shut.`; }},
  chariot:{ fx:["+ Standing", "+ Henrietta", "−£50 a year to keep", "+£80 if sold"], effects:`Standing settles three higher. Henrietta pleased. £50 a year to keep. Sells for £80.`, name:'A new chariot from Long Acre', line:'A closed carriage for two, hung on steel springs and drawn by a pair. The coachmaker wants eight weeks.', where:'The coach house', cost:190, keep:50, mark:3, held:'In the coach house', verb:'Order it',
    well:'Yellow panels, the arms on the door, and springs that let Henrietta arrive unshaken.', ill:'There is a duty on it, on the horses, and on the man who drives.',
    begin:() => { add({family:2}); reg('henrietta', 1, 'You bought her a London chariot'); },
    endLabel:'Sell it', sell:80, end:() => { reg('henrietta', -1); return `The chariot is sold to a coach master at Reading for eighty pounds. He paints out the arms the same week.`; }},
  portraits:{ fx:["+ Standing", "+ Henrietta", "+ Household"], effects:`Standing settles two higher. Henrietta and the household pleased. Nothing to keep.`, get name(){ return 'Two portraits by ' + beechey(); }, get line(){ return beechey() + ' is portrait painter to the Queen. ' + this.lineRest; }, lineRest:'Your likeness and Henrietta’s go on two canvases, fifty inches by forty.', where:'The dining room', cost:130, mark:2, held:'Over the sideboard', verb:'Sit for him',
    well:'Yourself in a brown coat, and Henrietta with a harp she does not play.', ill:'Sixty guineas each, and five sittings in Harley Street.',
    begin:() => { add({family:3}); reg('henrietta', 1, 'You had her painted by Beechey'); }},
  cup:{ fx:["+ Standing", "−£50 every year"], effects:`Standing settles two higher. £50 every year until you stop.`, name:'A cup at Newbury races', line:'A silver-gilt cup with your name on the foot, given each year to the owner of the winning horse.', where:'The county', cost:50, keep:50, mark:2, held:'Given yearly', verb:'Give it',
    well:'Fifty guineas in silver gilt, run for in your name every August.', ill:'A cup once given is looked for every year.',
    endLabel:'Give no cup this year', sell:0, end:() => `The stewards of the course are told there will be no Hatherley Cup. The race is run for a sweepstake.` },
  harriers:{ fx:["+ Standing", "−£210 a year to keep", "− Goodwill", "+£130 if sold"], effects:`Standing settles five higher. £210 a year to keep. Goodwill falls a little. Sells for £130.`, name:'A pack of harriers', line:'Hounds bred to hunt the hare. They go out two days a week over your own farms and your neighbours’.', where:'Kennels at the home farm', cost:320, keep:210, mark:5, held:'Twenty couple', verb:'Buy the pack', if:() => !ended('hunters'), ifWhy:'You have no horses to follow them on.',
    well:'Twenty couple, a huntsman and a whipper-in. The young men of the county come to you.', ill:'They are fed on horseflesh and oatmeal every day of the year, and they run over growing corn.',
    begin:() => { add({goodwill:-2}); },
    endLabel:'Sell the pack', sell:130, end:() => `The harriers are sold to a gentleman in Hampshire, and the huntsman goes with them; the kennels are let to a man who keeps pigs.` },
  townhouse:{ fx:["+ Standing", "+ Henrietta", "+ Household", "−£260 a year to keep", "+£520 if sold"], effects:`Standing settles six higher. Henrietta much pleased. £260 a year to keep. The lease sells for £520.`, name:'A house in Upper Brook Street', line:'A narrow house near Grosvenor Square, held on lease. The family goes up to it in the spring for the season.', where:'London', cost:900, keep:260, mark:6, held:'On lease', verb:'Take the lease',
    well:'Three windows wide, on lease, with a door Henrietta may write on her cards.', ill:'The servants there are paid all the year and the house is lived in for ten weeks.',
    begin:() => { fl('townHouse'); add({family:4}); reg('henrietta', 2, 'You took a house in town'); },
    endLabel:'Sell the lease', sell:520, end:() => { fl('townHouse', false); add({family:-3}); reg('henrietta', -2, 'You gave up the house in town'); return `The lease of the Brook Street house is sold to an East India captain. The furniture comes down by the wagon.`; }},
  operabox:{ fx:["+ Standing", "+ Henrietta", "−£210 every season"], effects:`Standing settles three higher. Henrietta pleased. £210 every season.`, name:'A box at the King’s Theatre', line:'The King’s Theatre is the Italian opera house. A box there is hired for the season, Tuesdays and Saturdays.', where:'The Haymarket', cost:210, keep:210, mark:3, held:'For the season', verb:'Subscribe', if:() => held('townhouse'), ifWhy:'A box wants a house in town to go home to.',
    well:'Second tier, six chairs. Everyone Henrietta wishes to be seen by is opposite.', get ill(){ return 'Two hundred guineas, every season, whether ' + (!S || S.year >= 1807 ? 'Catalani' : S.year >= 1802 ? 'Mrs Billington' : 'Banti') + ' sings or not.'; },
    begin:() => { reg('henrietta', 1); },
    endLabel:'Give up the box', sell:0, end:() => `The box is given up at the end of the season. It is taken the same day by a banker’s wife.` },
  presentation:{ fx:["+ Kitty’s prospects", "+ Household", "+ Standing"], effects:`Kitty is out in the world. The household pleased. Standing settles one higher.`, name:'Present Kitty at a Drawing Room', line:'The Queen holds her Drawing Rooms at St James’s. A girl led up to her in court dress may afterwards go into company.', where:'St James’s', cost:260, mark:1, held:'Presented', verb:'Present her', if:() => (S.flags.kitty || 'free') === 'free', ifWhy:'She is spoken for.',
    well:'A hoop, a train, three feathers, and her name called to the Queen.', ill:'The gown is worn once.',
    begin:() => { fl('kittyPresented'); add({family:3}); reg('kitty', 1); reg('henrietta', 1); }},
  deputy:{ fx:["+ Standing", "+ Lord Cullerne"], effects:`Standing settles four higher. Lord Cullerne a little warmer. Nothing to keep.`, name:'A Deputy Lieutenant’s commission', line:'The Lord Lieutenant names gentlemen of the county to act under him. They raise the militia and sign its returns.', where:'The county', cost:90, mark:4, held:'In commission', verb:'Take it out', needs:() => [standNeed(BAR.deputy, 'The Lord Lieutenant names none but gentlemen of settled consequence in the county')],
    well:'A scarlet coat with silver lace, and your name in the list after the peers.', ill:'Fees to the Clerk of the Peace, and the uniform at your own charge.',
    begin:() => { reg('cullerne', 1); }},
  knight:{ fx:["+ Standing", "+ Henrietta", "+ Household"], effects:`Standing settles six higher. Henrietta is Lady. Nothing to keep.`, name:'A knighthood', get line(){ return 'A knighthood is not to be bought: it falls to the gentleman whom the county sends up to the Levee with its loyal address, upon whose shoulder ' + (S && S.year >= 1811 ? 'the Prince Regent' : 'the King') + ' lays a sword; and it ' + (S && S.flags && S.flags.edmundDead ? 'dies with him.' : 'does not pass to Edmund.'); }, get where(){ return S && S.year >= 1811 ? 'Carlton House' : 'St James’s'; }, cost:110, mark:6, held:'Sir, and Lady', verb:'Carry up the address',
    needs:() => [standNeed(BAR.knight, 'The county must choose you to carry its address, and it chooses a man of whom it thinks well')].concat(held('baronet') ? [{t:'A baronet is Sir already, and cannot be knighted into the bargain.', ok:false}] : []),
    well:'You carry the county’s loyal address to the Levee and rise Sir. Henrietta is Lady from that day.', ill:'A hundred and ten pounds in fees to the Heralds, the Lord Chamberlain’s office and eleven doorkeepers.',
    begin:() => { fl('knight'); add({family:5}); reg('henrietta', 2, 'You made her Lady'); }},
  baronet:{ fx:["+ Standing, a great deal", "+ Henrietta", "+ Household", "+ Edmund"], get effects(){ return `Standing settles ten higher. Henrietta gets what she hoped for. ${S && S.flags && S.flags.edmundDead ? 'The title goes to heirs male.' : 'Edmund inherits the title.'}`; }, name:'A baronetcy', get line(){ return 'A baronetcy is asked of ' + (S && S.year >= 1811 ? 'the Prince Regent by the' : 'the King by his') + ' Minister, who asks it for gentlemen whose names he has reason to know: a Member who votes with him, or one of the first men of a county. It passes under the Great Seal, upon vellum, in a red box; and ' + (S && S.flags && S.flags.edmundDead ? 'it descends to the heirs male of your body.' : 'Edmund is Sir after you.'); }, where:'The Patent Office', cost:1200, mark:10, held:'By patent, to heirs male', verb:'Pay the fees',
    needs:() => { const n = Math.round(S.standing), poll = [1796, 1802, 1806, 1807, 1812].find(y => y > S.year), top = BAR.baronet, low = BAR.deputy, mp = !!F('mp');
      const opp = mp && typeof parlAt === 'function' && parlAt('votes') === 'opp', paired = mp && typeof parlAway === 'function' && parlAway();   // a Member who votes with Opposition is known to the Minister, and not as a friend; one who is paired gives him no vote to count
      const sits = mp && !opp && !paired, king = S.year >= 1811 ? 'the Regent' : 'the King';
      return [{ok:(sits && S.standing >= low) || S.standing >= top, t:sits && S.standing >= low ? 'The Minister must know your name. You sit for Wyvern, and he counts your vote.'
        : S.standing >= top ? 'The Minister must know your name. Your standing in the county is ' + n + ', and at ' + top + ' he cannot help knowing it.'
        : sits ? 'The Minister knows your name, and counts your vote. But before he lays a name before ' + king + ' he writes into the county to learn what is thought of the gentleman there; and for a Member he is content with a standing of ' + low + '. Yours is ' + n + '.'
        : paired && !opp ? 'The Minister knows your name: you sit for Wyvern, are paired for the session, and have given him no vote that he can count. He would overlook it if your standing in the county, which is ' + n + ', were ' + top + '.'
        : opp ? 'The Minister knows your name: you sit for Wyvern, and vote with Opposition. He would overlook it if your standing in the county, which is ' + n + ', were ' + top + '.'
        : 'The Minister must know your name, and does not. He would know it if you sat for Wyvern' + (poll ? ', which is next polled in ' + poll : '') + ', and stood at ' + low + ' in the county; or if your standing there, which is ' + n + ', were ' + top + '.'}]; },
    get well(){ return S && S.flags && S.flags.edmundDead ? 'Sir, by patent, to you and the heirs male of your body.' : 'Sir, by patent, and Edmund Sir after you.'; }, ill:'The fees on the patent are near twelve hundred pounds. What the Minister expects besides is not written down.',
    begin:() => { fl('baronet'); add({family:8}); reg('henrietta', 3, 'You made her a baronet’s lady'); reg('edmund', 1); }}
};
/* What an honour asks for beside its fees. Each row is a sentence and whether the squire answers it; the page prints them all, and the lot is refused while any is wanting. */
const standNeed = (at, because) => { const n = Math.round(S.standing); return {ok:S.standing >= at || FAV_WAIVE, t:because + ': a standing of ' + at + ' or better. Yours is ' + n + '.'}; };
function socNeeds(id){ const d = SOCIETY[id]; if (!d.needs) return null;
  return d.needs().concat(d.cost ? [{ok:S.money >= d.cost, t:fmt(d.cost) + ' in your purse, for the fees. You have ' + fmt(Math.max(0, Math.floor(S.money))) + '.'}] : []); }
const socLacks = id => { const n = socNeeds(id); if (!n) return ''; const x = n.find(r => !r.ok); return x ? x.t : ''; };
const soc = id => S.soc && S.soc[id];
const ended = id => !!(soc(id) && soc(id).ended);
const held = id => !ended(id) && (SOCIETY[id].heir || !!soc(id));
const societyMark = () => Object.keys(SOCIETY).reduce((a, id) => a + (held(id) && !SOCIETY[id].heir ? SOCIETY[id].mark : ended(id) && SOCIETY[id].heir ? -SOCIETY[id].mark : 0), 0);
const socKeep = id => Math.round((SOCIETY[id].keep || 0) * priceRise(S.year) / 10) * 10;
function societyList(){ const open = S.phase !== 'end' && !S.dead;
  return Object.keys(SOCIETY).map(id => { const d = SOCIETY[id], state = ended(id) ? 'ended' : held(id) ? 'inHand' : 'open', keep = socKeep(id);
    const needs = state === 'open' ? socNeeds(id) : null;
    const why = state !== 'open' ? '' : !open ? 'The books are closed.' : needs && socLacks(id) ? socLacks(id) : d.if && !d.if() ? d.ifWhy : S.money < d.cost ? 'The purse will not stand ' + fmt(d.cost) + '.' : '';
    const canEnd = open && state === 'inHand' && !!d.end;
    return {id, house:!!d.house, name:d.name, where:d.where, line:d.line, cost:d.cost || 0, keep, sell:d.sell || 0, well:d.well, ill:d.ill, effects:d.effects, fx:societyFx(id), needs, state, can:state === 'open' && !why, why:d.buttons && S.money >= 100 && /^The purse/.test(why) ? '' : why, verb:d.verb || 'Pay for it',
      held:state === 'inHand' ? d.held : '', note:state === 'inHand' ? (keep ? 'Costs ' + fmt(keep) + ' a year to keep' : d.heir ? 'Came with the house' : 'Since ' + soc(id).year) : state === 'ended' ? (d.sell ? 'Sold' : 'Given up') + ', ' + soc(id).ended : keep ? fmt(keep) + ' a year to keep' : '',
      canEnd, endLabel:state === 'inHand' && d.end ? d.endLabel + (d.sell ? ', ' + fmt(d.sell) : '') : '', endWhy:''}; }); }
function beginSociety(id){ const x = societyList().find(r => r.id === id); if (!x || !x.can) return false; const d = SOCIETY[id];
  S.soc = S.soc || {}; S.soc[id] = {year:S.year}; S.money -= d.cost; add({standing:Math.ceil(d.mark / 2)}); if (d.begin) d.begin();
  S.journal.unshift({when:stamp(), title:'Society', did:d.name + (d.cost ? ', ' + fmt(d.cost) : '')}); save(); render(); return true; }
function endSociety(id){ const x = societyList().find(r => r.id === id); if (!x || !x.canEnd) return false; const d = SOCIETY[id];
  S.soc = S.soc || {}; S.soc[id] = Object.assign(S.soc[id] || {year:FIRST_YEAR}, {ended:S.year}); S.money += d.sell || 0; add({standing:-Math.ceil(d.mark / 2)}); const said = d.end();
  if (id === 'townhouse' && held('operabox') && soc('operabox')) S.soc.operabox.ended = S.year;
  if (id === 'townhouse' && typeof SOCIETY.almacks === 'object' && held('almacks') && soc('almacks')) S.soc.almacks.ended = S.year;   // the Patronesses give no voucher to a family without a door in town
  if (id === 'hunters' && held('harriers') && soc('harriers')) { S.soc.harriers.ended = S.year; S.money += SOCIETY.harriers.sell; }
  S.journal.unshift({when:stamp(), title:'Society', did:d.endLabel + '. ' + said}); save(); render(); return true; }
/* The quarter's cost of keeping what is kept. */
function societyQuarter(line){ for (const id in SOCIETY) if (held(id) && SOCIETY[id].keep) line(SOCIETY[id].name, -socKeep(id) / 4); }
/* Land he bought is his own, and counts in what he is worth. Settled land is Edmund's, and does not. */
/* What the bought land stands for in the squire's worth. Nobody is selling it: it is reckoned at twenty years' purchase of what it lets for, whatever a forced sale would fetch in a year when money is tight, and with no tenant to buy out. */
const ownLandValue = () => S.farms.filter(f => f.own).reduce((a, f) => a + Math.round(20 * (f.void ? 0.9 * lettingValue(f, S.year) : Math.min(rentDue(f), lettingValue(f, S.year))) / 10) * 10, 0);

/* ---------- what he was left, and what he leaves ---------- */
/* The estate's worth as a valuer would cast it in 1816: every farm, settled or bought, at twenty years' purchase of what it would let for; the purse, less the mortgage and the
   annuities on his life; the trustees' money; his stock and shares at the price of the day, and whatever else of his ventures a buyer would give money for; the plate, the cellar
   and their like at what they would fetch. What he was left is the same sum for the day he came in, with the farms priced at this year's rents and in the order they then stood,
   so that the war's rise in corn earns him nothing. The Grange is the estate's own house, let or not, and is left out of both. */
const HEIRLOOMS = () => Object.keys(SOCIETY).filter(id => SOCIETY[id].heir).reduce((a, id) => a + (SOCIETY[id].sell || 0), 0);
const foundBook = () => S.found || {net:1500 - 4000 - ((S.traits || []).includes('coldharbour') ? 3000 : 0), farms:startFarms().concat((S.traits || []).includes('coldharbour') ? [Object.assign({id:'coldharbour'}, NEW_FARMS.coldharbour)] : []).map(f => ({id:f.id, base:f.base, cond:f.cond}))};
/* The order a farm stood in on the day he came to it, for the bar on its page; nothing for a farm he was not left. A book begun before the ids were kept is read by the usual inheritance. */
const foundOrder = id => { const fs = S.found && S.found.farms.every(f => f.id) ? S.found.farms : startFarms().concat((S.traits || []).includes('coldharbour') ? [Object.assign({id:'coldharbour'}, NEW_FARMS.coldharbour)] : []), f = fs.find(x => x.id === id); return f ? f.cond : null; };
const foundRental = () => foundBook().farms.reduce((a, f) => a + five(market(S.year) * COND[f.cond] * f.base), 0);
const leftRental = () => S.farms.filter(f => f.id !== 'grange').reduce((a, f) => a + (f.void ? 0.9 : 1) * lettingValue(f, S.year), 0);
/* What a venture in hand would bring if it were sold to-day. A holding with a price has it; for the rest the sale is tried upon a copy of the book, and the book put back. */
function ventureSells(id){ const d = VENTURES[id], v = vent(id); if (!d || !v || v.ended) return 0;
  if (d.worth) { const w = d.worth(v); return w && w.now > 0 ? w.now : 0; }
  if (!d.end) return 0; const keep = S; let got = 0;
  try { S = JSON.parse(JSON.stringify(keep)); const was = S.money; d.end(S.vent[id]); got = Math.max(0, Math.round(S.money - was - (d.endCost || 0))); } catch (e) { got = 0; }
  S = keep; return got; }
/* Stock in the Funds is reckoned in 1816 at what the peace will make it, and not at the price of the day: Consols passed 80 in 1817. What that adds to the price of the day. */
const fundsPeace = () => live('funds') ? Math.max(0, Math.round(vent('funds').stock * CONSOL_PEACE / 100) - ventureSells('funds')) : 0;
const estateFound = () => 20 * foundRental() + foundBook().net + HEIRLOOMS();
const estateLeft = () => Math.round(20 * leftRental() + S.farms.reduce((a, f) => a + stockSells(f), 0) + S.money - S.mortgage - 800 * (S.annuities || 0) + (S.trust || 0)
  + Object.keys(S.vent || {}).reduce((a, id) => a + ventureSells(id), 0) + fundsPeace() + Object.keys(SOCIETY).reduce((a, id) => a + (held(id) ? SOCIETY[id].sell || 0 : 0), 0));
const estateRatio = () => estateLeft() / Math.max(1, estateFound());
/* The fourth leg of the reckoning. Fifty when he leaves what he was left; nothing when he has halved it; a hundred at two and a half times. A grandson adds five, and the button-maker takes ten away. */
function estateLeg(){ const r = estateRatio(), heir = S.flags.heir === 'cousin' ? -10 : S.flags.edmSon ? 5 : 0;
  return clamp(Math.round((r < 1 ? 100 * (r - 0.5) : 50 + 50 * (r - 1) / 1.5) + heir), 0, 100); }

/* ---------- the Brazil Association: a bubble in four papers, 1808 to 1810 ---------- */
/* Three fates, fixed when the prospectus arrives and hidden. made: the ship comes home full. glut: the market breaks with the rest in 1810.
   gone: the secretary goes abroad and the proprietors answer for the debts. The letter of 1809 tells which, to anyone who reads it closely. */
const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function numWords(n){ n = Math.round(n); if (n === 0) return 'nothing';
  const under = k => { const h = Math.floor(k / 100), r = k % 100, a = []; if (h) a.push((h === 1 ? 'a' : ONES[h]) + ' hundred'); if (r) a.push(r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? '-' + ONES[r % 10] : '')); return a.join(' and '); };
  if (n >= 1100 && n < 2000 && n % 100 === 0) return ONES[n / 100] + ' hundred';
  const th = Math.floor(n / 1000), r = n % 1000;
  return (th ? under(th).replace(/^a hundred/, 'one hundred') + ' thousand' : '') + (th && r ? (r < 100 ? ' and ' : ' ') : '') + (r ? (th ? under(r).replace(/^a hundred/, 'one hundred') : under(r)) : ''); }
const pounds = n => numWords(n) + ' pounds';
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
const bub = () => S.bub || {shares:0};
function bubbleClock(line){ if (!S.bub && S.t >= 52 && S.t <= 54) { const r = Math.random(); S.bub = {shares:0, fate:r < 0.2 ? 'made' : r < 0.65 ? 'glut' : 'gone'}; later('bubbleTip', 0); }
  const b = S.bub; if (!b) return;
  if (!b.done && S.t >= 61) { b.done = true;
    if (b.shares > 0) later('bubbleEnd', 0);
    else if (b.fate === 'made') S.notes.push('The Brazil Association has paid its proprietors two hundred and fifty pounds a share. Hartopp held twenty.');
    else if (b.fate === 'glut') S.notes.push('Brickwood’s bank has stopped in London, and five Manchester houses after it; and Brazils, for which Hartopp gave seventy, are at twenty.');
    else S.notes.push('The Brazil Association has stopped, and its secretary is at Calais; the proprietors are called on for seventy pounds a share, and Hartopp is upon the register for twenty.'); }
  if (b.kept && S.t >= 72 && line) { const p = 22 * b.kept; line('The Brazil Association, wound up', p); b.kept = 0; S.notes.push(`The Brazil Association is wound up, the proprietors being paid twenty-two pounds a share; and ${pounds(p)} is passed to your account at Tidmarsh’s.`); } }

ev({ id:'bubbleTip', follow:true, cond:() => !!S.bub && !S.bub.tipped, title:'The Brazil Association',
  text:() => `A printed paper comes by the London mail under a frank, being four pages, with a map of South America upon the fourth.

“THE BRAZIL ASSOCIATION, for supplying the Dominions of His Royal Highness the PRINCE REGENT of PORTUGAL with British Manufactures. Capital £200,000, in Shares of £50 each. The Court of Lisbon being now happily removed to RIO DE JANEIRO, and the Ports of that vast Continent opened to our Flag, the Directors have chartered three Ships. A Dividend of Twenty per Cent. is confidently expected upon the first Returns. Early Application is recommended to Mr Quill, Secretary, at the Jerusalem Coffee-house, Cornhill.”

Hartopp, having had one too, brings it over folded in his hat.

“I have been to Marlborough, sir. I know a cold collation when I read one.”

${hh('Henrietta has read the list of Directors, in which there is a baronet, and two Members.', 'Another has gone to Gay Street; and Henrietta writes that she has read the list of Directors, in which there is a baronet, and two Members.')}`,
  choices:[
    {t:'Take ten shares.', note:'£500', if:() => S.money >= 500, go:() => { const b = S.bub; b.tipped = true; b.shares = 10; b.paid = 500; S.money -= 500; later('bubbleRise', 3);
      return `You write to Mr Quill for ten shares, and enclose a draft upon Tidmarsh’s for five hundred pounds.

The scrip comes back in a week, engraved with a ship under full sail, and a native holding a cornucopia; and Mr Quill begs to add that the list closed on Friday, three times over.`; }},
    {t:'Take thirty.', note:'£1,500', if:() => S.money >= 1500, go:() => { const b = S.bub; b.tipped = true; b.shares = 30; b.paid = 1500; S.money -= 1500; later('bubbleRise', 3); reg('henrietta', 1);
      return `You write to Mr Quill for thirty shares, and enclose a draft upon Tidmarsh’s for fifteen hundred pounds; and Mr Tidmarsh pays it, but sends a note with the pass-book, asking whether the figure is right.

The scrip comes in a week, in thirty sheets, each having a ship under full sail, and a native holding a cornucopia.`; }},
    {t:'Put it behind the clock.', go:() => { S.bub.tipped = true; later('bubbleRise', 3);
      return `You put it behind the clock upon the chimney-piece.

On market day Mr Tidmarsh says that nine of his customers have drawn upon him for Cornhill in a week, and that one of them is the rector of Kintbury.`; }}
  ]});

ev({ id:'bubbleRise', follow:true, cond:() => !!S.bub && !S.bub.rose && !S.bub.done, title:'Brazils at Ninety',
  text:() => { const n = bub().shares;
    return `The Mercury prints the price of shares below the price of corn, and this Saturday it reads: “Brazil Association, £50 paid, 90.”

${n ? `Your ${numWords(n)} shares, having cost ${pounds(S.bub.paid)} in the spring, would fetch ${pounds(90 * n)} to-day.` : `The ten shares you did not take would fetch nine hundred pounds to-day.`}

Mr Quill has written to the proprietors, that the Three Brothers has cleared from Bristol for Rio with hardware, Manchester cottons, and four hundred pair of skates; and that a second issue is to be made at the market price.

Hartopp bought twenty at seventy, and told nobody until they were at eighty.`; },
  choices:[
    {t:'Sell them all.', note:() => '+' + fmt(90 * bub().shares), if:() => bub().shares > 0, go:() => { const b = S.bub, n = b.shares, p = 90 * n; b.rose = true; b.shares = 0; b.off = b.paid; S.money += p; fl('bubbleOut');
      return `Tidmarsh’s London agent sells the ${numWords(n)} at ninety. ${cap1(pounds(p))} is passed to your account, less his eighth per cent.

Hartopp asks you at the Bench whether you are unwell.`; }},
    {t:'Sell half.', note:() => '+' + fmt(45 * bub().shares), if:() => bub().shares > 0, go:() => { const b = S.bub, n = b.shares / 2, p = 90 * n; b.rose = true; b.shares = n; b.off = (b.off || 0) + (b.paid - (b.off || 0)) / 2; S.money += p; later('bubbleCall', 3);
      return `${cap1(numWords(n))} are sold at ninety, and ${pounds(p)} goes to your account; the rest of the scrip stays in the deed box.`; }},
    {t:'Hold.', if:() => bub().shares > 0, go:() => { S.bub.rose = true; later('bubbleCall', 3);
      return `The scrip stays in the deed box; and on Saturdays you turn to the share list before the corn.`; }},
    {t:() => bub().shares ? 'Take as many again at ninety.' : 'Buy ten at ninety.', note:() => fmt(90 * (bub().shares || 10)), if:() => S.money >= 90 * (bub().shares || 10), go:() => { const b = S.bub, n = b.shares || 10, had = b.shares; b.rose = true; b.shares += n; b.paid = (b.paid || 0) + 90 * n; S.money -= 90 * n; later('bubbleCall', 3);
      return `Mr Quill allots you ${numWords(n)} of the second issue at ninety, and you send ${pounds(90 * n)}.

The new scrip has the same ship; but the native has been given a second cornucopia.${had ? '' : ' Hartopp says he is glad to see you come to your senses.'}`; }},
    {t:'Leave it alone.', if:() => !bub().shares, go:() => { S.bub.rose = true;
      return `${hh('You leave it alone; and Henrietta, reading the share list aloud at breakfast on Saturdays, goes down to Brazils, and stops there.', 'You leave it alone; and Henrietta, who has the Mercury sent on to Gay Street, cuts out the share list on Saturdays, and encloses it.')}`; }}
  ]});

ev({ id:'bubbleCall', follow:true, cond:() => !!S.bub && S.bub.shares > 0 && !S.bub.called && !S.bub.done, title:'A Call of Ten Pounds',
  text:() => { const b = S.bub, bad = b.fate === 'gone', price = bad ? 75 : 95;
    return `A letter from Cornhill. ${bad ? 'It is not franked, and the postboy wants eightpence for it.' : 'It is franked by one of the Members.'}

“Sir, I am directed to acquaint you that the Court of Directors have this Day made a Call of Ten Pounds per Share, payable on or before the 1st proximo, the Three Brothers being detained at Rio for want of a Return Cargo. ${bad ? 'The Dividend declared at Midsummer will be satisfied in new Shares.' : 'A Dividend Warrant for Three Pounds per Share is enclosed.'} I have the Honour to be, &c., J. QUILL, Sec.”

Brazils are at ${numWords(price)} in Saturday’s paper, that were at a hundred and ten in July.

${steward()} has worked the call upon your ${numWords(b.shares)} shares, and it comes to ${pounds(10 * b.shares)}.`; },
  choices:[
    {t:'Pay the call.', note:() => fmt(10 * bub().shares) + (bub().fate !== 'gone' ? ', less the dividend of ' + fmt(3 * bub().shares) : ''), go:() => { const b = S.bub; b.called = true; S.money -= 10 * b.shares; b.paid += 10 * b.shares; if (b.fate !== 'gone') S.money += 3 * b.shares;
      return `You send the draft, and a receipt comes back by return, signed by a clerk, Mr Quill being at Bristol upon the Association’s business.`; }},
    {t:'Sell at the price in the paper.', note:() => 'About ' + fmt((bub().fate === 'gone' ? 73 : 94) * bub().shares) + (bub().fate !== 'gone' ? ', and the dividend of ' + fmt(3 * bub().shares) : ''), go:() => { const b = S.bub, n = b.shares, at = b.fate === 'gone' ? 73 : 94, p = at * n; b.called = true; b.shares = 0; b.off = b.paid; S.money += p + (b.fate !== 'gone' ? 3 * n : 0); fl('bubbleOut');
      return `The agent sells at ${numWords(at)}, and writes that buyers were shy of so many together, and that the call goes with the shares. ${cap1(pounds(p))} is passed to your account.`; }},
    {t:'Send nothing, and let the shares be forfeit.', go:() => { const b = S.bub; b.called = true; b.shares = 0; add({standing:-2});
      return `You do not answer; and in November the Courier prints a list of proprietors in default, in which your name stands between a hop factor and a clergyman of Devizes.

The shares are declared forfeit to the Association.`; }}
  ]});

ev({ id:'bubbleEnd', follow:true, cond:() => !!S.bub && S.bub.shares > 0 && !S.bub.ended,
  get title(){ const f = bub().fate; return f === 'made' ? 'The Three Brothers' : f === 'glut' ? 'Brazils at Twenty' : 'Mr Quill Is Not at Cornhill'; },
  text:() => { const b = S.bub, n = b.shares;
    if (b.fate === 'made') return `Hartopp rides into the yard without his hat.

The Three Brothers is in King Road, below Bristol, with hides, tallow, eleven hundred bags of cotton, and Spanish dollars in kegs under the captain’s cot; having sold her whole outward cargo at Rio in a fortnight, to the Court.

The Directors have declared a return of two hundred and fifty pounds a share, and mean to wind up while the price holds.

You have ${numWords(n)} shares. ${steward()} works the sum twice, and it is ${pounds(250 * n)}.`;
    if (b.fate === 'glut') return `Brickwood’s bank has stopped in London, and five Manchester houses in the South American trade have stopped after it, so that every share upon the list has fallen.

The Three Brothers came home in May with half a cargo of hides; and her captain says that the warehouses at Rio are full of English goods to the rafters, and that there is nobody left there to buy them.

Brazils are at twenty. You have ${numWords(n)} shares, and they have cost you ${pounds(b.paid)}.

Mr Quill writes that the Association will trade on in a smaller way.`;
    return `The office at the Jerusalem Coffee-house is shut, Mr Quill having gone down to Dover upon the 9th, since when he has not written.

The Three Brothers sold her cargo at Rio for less than the freight, and the Association’s bills having come back unpaid from three houses, an attorney in Bucklersbury writes on behalf of the holders.

“The Association was never incorporated by Charter or Act. Every Proprietor upon the Register is therefore answerable for its Engagements as a Partner, to the whole Extent of his Property.”

He names the sum, and it is seventy pounds a share. You are upon the register for ${numWords(n)}.`; },
  choices:[
    {t:'Take the money.', note:() => '+' + fmt(250 * bub().shares), if:() => bub().fate === 'made', go:() => { const b = S.bub, p = 250 * b.shares; b.ended = true; b.shares = 0; fl('bubbleMade'); add({money:p, standing:3, family:4}); reg('henrietta', 1); reg('hartopp', 1);
      return `The draft is upon Smith, Payne and Smiths, and Mr Tidmarsh holds it up to the window before he enters it.

${hh('Henrietta asks what ', 'Henrietta, having the news at Gay Street by Tuesday, writes to ask what ')}${!inTown() ? 'a house in town' : !held('operabox') ? 'a box at the Opera' : 'a house at Brighton'} costs; and Hartopp has a new prospectus in his hat, for lighting Reading with the smoke of coal.`; }},
    {t:'Take it, and pay down the mortgage.', note:() => '+' + fmt(250 * bub().shares) + ', off the debt', if:() => bub().fate === 'made' && S.mortgage > 0, go:() => { const b = S.bub, p = 250 * b.shares, off = Math.min(S.mortgage, Math.floor(p / 100) * 100); b.ended = true; b.shares = 0; fl('bubbleMade'); S.mortgage -= off; add({money:p - off, standing:3, family:2}); reg('hartopp', 1);
      return `The draft is upon Smith, Payne and Smiths, and Mr Tidmarsh, writing off ${pounds(off)} of the mortgage with his own pen, blots it.

“I had not thought to see that money again, sir,” he says. “From Brazil least of all.”`; }},
    {t:'Sell at twenty.', note:() => '+' + fmt(20 * bub().shares), if:() => bub().fate === 'glut', go:() => { const b = S.bub, p = 20 * b.shares; b.ended = true; b.shares = 0; S.money += p;
      return `The agent sells at twenty, and ${pounds(p)} is passed to your account.

The scrip goes to the buyer, ${K() === 'free' ? 'though Kitty had asked for one sheet, for the ship' : 'with the ship upon every sheet of it'}.`; }},
    {t:'Keep them.', if:() => bub().fate === 'glut', go:() => { const b = S.bub; b.ended = true; b.kept = b.shares; b.shares = 0;
      return `The scrip stays in the deed box, ${S.canal ? 'under the canal share' : 'under the land tax receipts'}; and in the autumn the Mercury drops Brazils from its list, to make room for the price of oats.`; }},
    {t:'Pay it.', note:() => fmt(70 * bub().shares), if:() => bub().fate === 'gone', go:() => { const b = S.bub, p = 70 * b.shares; b.ended = true; b.shares = 0; fl('bubbleBurnt'); add({money:-p, standing:-1});
      return `You pay ${pounds(p)} to the attorney in Bucklersbury, who sends a release upon stamped paper.

Hartopp has paid too, and does not bring anything over in his hat that winter.`; }},
    {t:'Offer ten shillings in the pound, for a quick end.', note:() => fmt(35 * bub().shares) + ', if they take it', if:() => bub().fate === 'gone', go:() => { const b = S.bub, n = b.shares, ok = chance(0.5); b.ended = true; b.shares = 0; fl('bubbleBurnt'); add({money:-(ok ? 35 : 70) * n - 60, standing:-3});
      return ok ? `Your attorney at Newbury offers ten shillings in the pound, money down; and the holders, meeting at the London Tavern, take it. It costs you ${pounds(35 * n)}, and sixty for the attorney.

The Courier prints the composition, with the names.` : `Your attorney at Newbury offers ten shillings in the pound; but the holders, meeting at the London Tavern, and having seen a map of Hatherley, refuse it.

You pay ${pounds(70 * n)}, and sixty for the attorney.`; }}
  ]});

/* ---------- the rungs of credit, for the book ---------- */
const timberLeft = () => S.timber === undefined ? 3 : S.timber;
const timberNow = () => Math.round(75 * (1 + 0.035 * (S.year - FIRST_YEAR))) * 10;
function creditList(){ const rate = F('cheapCredit') ? 4 : 5; const open = S.phase !== 'end' && !S.dead, shut = open ? '' : 'The books are closed.', n = S.annuities || 0, g = borrowGets(), off = Math.min(500, S.mortgage), last = off > 0 && off === S.mortgage;
  return [
    {id:'mortgage', name:'Borrow £500 on the land', line:'A lender advances money on the security of the estate. The deeds lie with his attorney until he is paid.', gets:g, verb:'Borrow', can:open && canBorrow(), why:shut || borrowWhy(), note:borrowNote(),
      effects:(rate === 4 ? 'Four' : 'Five') + ' per cent a year until it is paid off. The estate will carry ' + fmt(mortCap()) + ' in all.' + (g < 500 ? ' This year £50 of every £500 goes to the attorney who finds the lender.' : ''),
      fx:['+' + fmt(g), '−' + fmt(5 * rate) + ' a year in interest']},
    {id:'repay', name:last ? 'Pay off the last ' + fmt(off) + ' of the mortgage' : 'Pay off £500 of the mortgage', line:last ? 'A draft on Tidmarsh’s bank for the whole of what is left goes to the lender. His attorney sends back the deeds.' : 'A draft on Tidmarsh’s bank for five hundred pounds goes to the lender. His attorney writes the payment on the deed.', gets:-(off || 500), verb:last ? 'Pay it off' : 'Pay off', can:open && off > 0 && S.money >= off, why:shut || (!off ? 'Nothing is owing.' : S.money < off ? 'There is not ' + fmt(off) + ' in hand.' : ''), note:'',
      effects:last ? 'Clears the estate of debt, and saves ' + fmt(Math.round(off * rate / 100)) + ' a year in interest.' : 'Saves ' + fmt(5 * rate) + ' a year in interest.', fx:[MINUS + fmt(off || 500), '+' + fmt(Math.round((off || 500) * rate / 100)) + ' a year saved'].concat(last ? ['+ The deeds come home'] : [])},
    {id:'annuity', name:'Sell an annuity on your life', line:'A deed binding you to pay a hundred a year for life. The office has a surgeon examine you before it signs.', gets:700, verb:'Sell one', can:open && n < 4, why:shut || (n >= 4 ? 'Nobody will buy a fifth on one life.' : ''), note:n ? cap1(numWords(n)) + ' granted already' : '',
      effects:'A London office pays £700 down. You pay £100 a year for as long as you live. It is outside the usury law and needs no land.', fx:['+£700', '−£100 a year for life']},
    {id:'redeem', name:'Buy back an annuity', line:'The office names its price for giving up the deed. The parchment comes back with the seals cut off.', gets:-800, verb:'Buy it back', can:open && n > 0 && S.money >= 800, why:shut || (!n ? 'None is granted.' : S.money < 800 ? 'There is not £800 in hand.' : ''), note:'',
      effects:'The office takes £800 to cancel the deed.', fx:['−£800', '+£100 a year saved']},
    {id:'timber', name:'Fell the oaks in Hanger Wood', line:'Hanger Wood is oak of your great-grandfather’s planting. A merchant buys the trees standing and fells them with his own men.', gets:timberNow(), verb:'Send for the timber merchant', can:open && timberLeft() > 0, why:shut || (timberLeft() ? '' : 'There is nothing left standing worth the felling.'), note:timberLeft() + (timberLeft() === 1 ? ' fall left' : ' falls left'),
      effects:'Two hundred oaks, paid for standing. Standing in the county falls. There are three falls in the wood and no more in your lifetime.', fx:['+' + fmt(timberNow()), '− Standing']}
  ]; }
function takeCredit(id){ const x = creditList().find(r => r.id === id); if (!x || !x.can) return false; let did = x.name;
  if (id === 'mortgage') { S.mortgage += 500; S.money += x.gets; }
  else if (id === 'repay') { const off = Math.min(500, S.mortgage); S.mortgage -= off; S.money -= off; if (!S.mortgage) did = 'Paid off the last ' + fmt(off) + ' of the mortgage'; }
  else if (id === 'annuity') { S.annuities = (S.annuities || 0) + 1; S.money += 700; add({standing:-1}); }
  else if (id === 'redeem') { S.annuities--; S.money -= 800; }
  else if (id === 'timber') { S.timber = timberLeft() - 1; add({money:x.gets, standing:-3}); }
  S.journal.unshift({when:stamp(), title:'Credit', did}); save(); render(); return true; }

/* ---------- effects in figures, for the book to print ---------- */
const fxOf = x => typeof x === 'function' ? x() : x;
const MINUS = '−';
/* What a farm would let for if something about it were changed, less what it lets for now. */
function rentGain(id, change){ const f = farm(id); if (!f) return 0; const now = lettingValue(f, S.year), was = {cond:f.cond, mult:f.mult}; change(f); const then = lettingValue(f, S.year); f.cond = was.cond; f.mult = was.mult; if (was.mult === undefined) delete f.mult; return then - now; }
const whenOf = id => { const f = farm(id); return f && !f.void && f.lease.type !== 'will' ? ', once the lease is out in ' + f.lease.ends : ''; };
const rentLine = (id, gain) => gain > 0 ? ['+' + fmt(gain) + ' a year in rent' + whenOf(id)] : gain < 0 ? [MINUS + fmt(-gain) + ' a year in rent'] : [];
const share = (id, part) => { const f = farm(id); return f ? five(lettingValue(f, S.year) * part) : 0; };
const allRents = part => five(S.farms.reduce((a, f) => a + lettingValue(f, S.year), 0) * part);
Object.assign(PROJECTS.enclosure, {fx:() => rentLine('church', share('church', 0.3)).concat(['+3 Standing', MINUS + (F('allotments') ? '6' : '16') + ' Goodwill', '+ The common, to fence into a farm'])});
Object.assign(PROJECTS.drain, {fx:() => rentLine('kennet', rentGain('kennet', f => { f.cond = Math.max(f.cond, 2); })),
  done:(was => () => farm('kennet') ? was() : `The draining is finished. The farm is no longer yours.`)(PROJECTS.drain.done)});   // the farm may be sold while the trenches are open, as at Church Farm and Long Barrow
Object.assign(PROJECTS.fourcourse, {fx:() => ['+' + fmt(Math.round(140 * 0.06 * PRICES[S.year] / 20 / 5) * 5) + ' a year in home farm wheat', '+' + fmt(allRents(0.025)) + ' a year in rent, across the farms']});
Object.assign(PROJECTS.mill, {fx:() => rentLine('kennet', share('kennet', 0.06)).concat(['+3 Goodwill'])});
Object.assign(PROJECTS.cottages, {fx:() => ['+9 Goodwill'].concat(parsonFx(1)), effects:`Goodwill rises a good deal. The parson is obliged.`});
Object.assign(PROJECTS.school, {fx:() => ['+6 Goodwill'].concat(F('gallDead') ? [] : [MINUS + '1 Dr Gall'])});
Object.assign(PROJECTS.road, {fx:['+3 Goodwill', '+3 Standing']});
Object.assign(PROJECTS.front, {fx:['+9 Standing', '+4 Household', '+2 Henrietta']});
Object.assign(PROJECTS.pinery, {fx:['+4 Standing', '+2 Household']});
Object.assign(PROJECTS.oaks, {fx:['+2 Standing']});
Object.assign(PROJECTS.icehouse, {fx:['+5 Household', '+1 Henrietta']});
Object.assign(PROJECTS.meadows, {fx:() => rentLine('kennet', share('kennet', 0.08))});
Object.assign(PROJECTS.commonpiece, {fx:() => ['+' + fmt(five(0.95 * lettingValue(landFor('commonpiece'), S.year))) + ' a year in rent', '+ A farm of 300 acres']});
Object.assign(PROJECTS.barns, {fx:() => rentLine('church', rentGain('church', f => { f.cond = Math.min(4, f.cond + 1); }))});
Object.assign(PROJECTS.chalk, {fx:() => rentLine('longbarrow', rentGain('longbarrow', f => { f.cond = Math.min(4, f.cond + 1); }))});
Object.assign(VENTURES.plough, {fx:() => (share('longbarrow', 0.25) ? ['+' + fmt(share('longbarrow', 0.25)) + ' a year in rent, for seven years' + whenOf('longbarrow'), MINUS + fmt(share('longbarrow', 0.3)) + ' a year in rent after that'] : []).concat([MINUS + '£300 to lay it down again'])});
Object.assign(VENTURES.peat, {fx:() => ['+£170 a year, for nine years'].concat(F('meadows') || !rentGain('kennet', f => { f.cond = Math.max(0, f.cond - 1); }) ? [] : [MINUS + fmt(-rentGain('kennet', f => { f.cond = Math.max(0, f.cond - 1); })) + ' a year in rent when it is dug out'])});
Object.assign(VENTURES.thresher, {fx:() => ['+' + fmt(Math.round(45 * wageIdx(S.year))) + ' a year in wages saved', MINUS + '4 Goodwill', MINUS + '£300 if the barn is fired']});
Object.assign(VENTURES.bank, {fx:['+£150 a year', '+1 Standing a year', MINUS + '£500 in a run', MINUS + '£2,500 to £5,000 if the bank breaks']});
Object.assign(VENTURES.funds, {fx:() => { const at = consolNow(), off = loanOff(S.year, S.season);
  return ['+' + fmt(Math.round(500 / (at - off) * 3)) + ' a year in dividends, upon every £500 laid out', off ? 'Bought at ' + (at - off) + ', as scrip of the new loan. The market is at ' + at : 'Bought at ' + at + ', as the market stands', '+ or ' + MINUS + ' the price of the day when sold'].concat(off ? ['Scrip sells ' + numWords(off) + ' under the market until it is a twelvemonth old'] : []); }});
const SOCIETY_FX = {
  plate:[MINUS + '4 Household if sold', MINUS + '2 Henrietta if sold'], hunters:[MINUS + '2 Household if sold'], library:[MINUS + '3 Household if sold', MINUS + '1 Kitty if sold'],
  chariot:['+2 Household', '+1 Henrietta'], portraits:['+3 Household', '+1 Henrietta'], harriers:[MINUS + '2 Goodwill'], townhouse:['+4 Household', '+2 Henrietta'], operabox:['+1 Henrietta'],
  presentation:['+3 Household', '+1 Kitty', '+1 Henrietta'], deputy:['+1 Lord Cullerne'], knight:['+5 Household', '+2 Henrietta'], baronet:['+8 Household', '+3 Henrietta', '+1 Edmund'] };
function societyFx(id){ const d = SOCIETY[id], k = socKeep(id), x = (SOCIETY_FX[id] || []).filter(s => !(F('edmundDead') && /Edmund/.test(s)));
  if (d.heir) return (d.sell ? ['+' + fmt(d.sell) + ' if sold'] : []).concat([MINUS + d.mark + ' Standing if sold'], x, k ? [MINUS + fmt(k) + ' a year to keep'] : []);
  return ['+' + d.mark + ' Standing'].concat(x, k ? [MINUS + fmt(k) + ' a year to keep'] : [], d.sell ? ['+' + fmt(d.sell) + ' if sold'] : []); }

/* A work or venture that belongs to one farm stays on its page when the farm is sold, greyed, with the reason. */
const soldWhy = d => d && d.of && !farm(d.of) ? landFor(d.of).name + ' is sold.' : '';
for (const [id, of] of [['drain', 'kennet'], ['mill', 'kennet'], ['meadows', 'kennet'], ['barns', 'church'], ['chalk', 'longbarrow']]) PROJECTS[id].of = of;
for (const [id, of] of [['plough', 'longbarrow'], ['peat', 'kennet'], ['brickkiln', 'kennet']]) VENTURES[id].of = of;

/* ---------- standing, goodwill and peace ----------
   Each of the three has a mark it settles at, set by how the squire lives: his establishment and honours, his rents and what he has built for the parish,
   his wife's regard and the state of the purse. What he does in a season lifts a figure above its mark for a while, and it sinks back, faster the higher it stands.
   One undertaking a season will not hold all three up. To keep a figure high he must move its mark, and every mark is moved with money or at the cost of another.
   Below a line each of the three bites: the parish breaks and burns, the county shuts its doors and the bank calls for its money, and Henrietta goes to Bath. */
function marks(){ const i = estIdx(), why = {standing:[], goodwill:[], family:[]}; const put = (k, n, t) => { if (n) why[k].push((n > 0 ? '+' : MINUS) + Math.abs(n) + ' ' + t); return n; };
  let st = EST[i].standing; why.standing.push(EST[i].standing + ' ' + cap1(EST[i].name));
  st += put('standing', societyMark(), 'Society'); st += put('standing', -6 * (S.settledSold || 0), 'Settled land sold');
  st += put('standing', live('turnpike') ? 2 : 0, 'A trustee of the turnpike'); st += put('standing', live('racecourse') ? 3 : 0, 'Hatherley races'); st += put('standing', live('telegraph') ? 1 : 0, 'The Admiralty on the Down'); st += put('standing', F('hallPew') ? 1 : 0, 'The Hall pew'); st += put('standing', F('mp') ? 4 : 0, 'Member for Wyvern, and a point more each quarter you sit'); st += put('standing', F('churchRoof') ? 1 : 0, 'The church roof');
  st += put('standing', F('wages') ? -2 : 0, 'The farmers dislike your wages'); st += put('standing', idle('county', 4) ? -4 : 0, 'Not seen in the county this twelvemonth'); st += put('standing', S.money < 0 && S.red ? -4 : 0, 'Living on credit'); st += put('standing', F('henriettaAway') ? -5 : 0, 'Henrietta at Bath');
  let g = 44; why.goodwill.push('44 The parish as you found it');
  /* The word upon the farm's page is not the rent: a rent racked in winter and called Easy in spring is a racked rent until Lady Day brings it down. So a farm is easy only when the rent paid is truly under the land's worth, and racked when it is truly over, whatever it is called. Ned, 30 Nov 2026. */
  const over = f => f.void || !f.rent ? 1 : f.rent / lettingValue(f, S.year), rack = S.farms.filter(f => f.level === 'rack' || (f.lease.type === 'will' && !f.lease.corn && over(f) > 1.1)).length, easy = S.farms.filter(f => f.level === 'easy' && over(f) <= 0.95).length;
  g += put('goodwill', -4 * Math.min(4, rack), 'Rack rents'); g += put('goodwill', 2 * Math.min(4, easy), 'Easy rents'); g += put('goodwill', idle('ride', 4) ? -5 : 0, 'The tenants have not seen you this twelvemonth');
  g += put('goodwill', F('cottages') ? 4 : 0, 'The cottages'); g += put('goodwill', F('school') ? 3 : 0, 'The school'); g += put('goodwill', F('wages') ? 5 : 0, 'Wages by the loaf'); g += put('goodwill', F('soup') ? 2 : 0, 'The soup kitchen');
  g += put('goodwill', F('enclosed') ? (F('allotments') ? -3 : -9) : 0, 'The common inclosed'); g += put('goodwill', vent('thresher') && !vent('thresher').ended ? -5 : 0, 'The threshing machine');
  g += put('goodwill', live('turnpike') ? -2 : 0, 'The gate on the London road'); g += put('goodwill', live('racecourse') ? 1 : 0, 'Hatherley races'); g += put('goodwill', F('bells') ? 2 : 0, 'The bells'); g += put('goodwill', F('churchRoof') ? 1 : 0, 'The church roof'); g += put('goodwill', F('hallPew') ? -1 : 0, 'The Hall pew'); g += put('goodwill', live('tithes') ? -3 : 0, 'Your wagon takes the tenth'); g += put('goodwill', -4 * Math.min(2, S.evicted || 0), 'Tenants turned out');
  g += put('goodwill', held('harriers') ? -2 : 0, 'Harriers over the wheat'); g += put('goodwill', i === 3 ? -4 : i === 0 ? 2 : 0, i === 3 ? 'A splendid house in a hungry parish' : 'A plain table');
  g += put('goodwill', PRICES[S.year] >= 95 && !F('soup') && !F('wages') && house('labour') !== 'high' ? -8 : 0, 'Bread at famine price');
  let fm = 48; why.family.push('48 The house as you found it');   /* forty-five until 19 Dec 2026: regard is now slower won, Henrietta's with the rest, and the three points keep the careless squire's house where it was */ fm += put('family', idle('home', 3) ? -6 : 0, 'You have not kept at home these three quarters');
  fm += put('family', 3 * S.chars.henrietta.r, 'Henrietta’s regard'); fm += put('family', F('edmundDead') ? 0 : S.chars.edmund.r, 'Edmund’s regard');
  fm += put('family', [-8, 0, 4, 7][i], cap1(EST[i].name)); fm += put('family', F('newFront') ? 3 : 0, 'The new front'); fm += put('family', F('icehouse') ? 2 : 0, 'The ice-house');
  fm += put('family', S.money < 0 && S.red ? -6 : 0, 'Duns at the door'); fm += put('family', T('gout') && !F('goutEased') ? -4 : 0, 'The gout');
  for (const dial in HOUSE) { const h = houseOf(dial), nm = HOUSE[dial].name + ', ' + h.label.toLowerCase(); st += put('standing', h.standing || 0, nm); g += put('goodwill', h.goodwill || 0, nm); fm += put('family', h.family || 0, nm); }
  if (typeof castleMark === 'function') for (const [k, n, t] of castleMark()) { const v = put(k, n, t); if (k === 'standing') st += v; else if (k === 'goodwill') g += v; else fm += v; }
  if (typeof parlMark === 'function') for (const [k, n, t] of parlMark()) { const v = put(k, n, t); if (k === 'standing') st += v; else if (k === 'goodwill') g += v; else fm += v; }
  if (typeof purseMark === 'function') for (const [k, n, t] of purseMark()) { const v = put(k, n, t); if (k === 'standing') st += v; else if (k === 'goodwill') g += v; else fm += v; }
  // what the squire was born or married to stays with him: each choice at the start moves its mark for good by what its card says
  const born = {standing:st, goodwill:g, family:fm}; for (const k in TRAIT_MARK) for (const id in TRAIT_MARK[k]) if (T(id) && !(id === 'court' && (F('courtLost') || F('courtSold'))) && !(id === 'captain' && k === 'family' && F('crewGone'))) born[k] += put(k, TRAIT_MARK[k][id], traitById(id).name);
  return {standing:clamp(born.standing, 5, 95), goodwill:clamp(born.goodwill, 5, 95), family:clamp(born.family, 5, 95), why}; }
const TRAIT_MARK = {
  standing:{soldier:5, captain:4, court:12, connexions:15, enemy:-3, whig:-10, dean:6, hunt:7, trade:-12, oxford:-4, lawsuit:-4},
  goodwill:{beloved:15, stranger:-12, hunt:-3},
  family:{captain:-5, lovematch:12, portion:-12, mother:-10, bottle:-6} };
const SINK = 5, HOLD = 3;   // regard well earned holds: nothing is lost within three of the mark, and beyond that a point a season for every five (it was seven until 19 Dec 2026, when Ned found all three too easily kept at the top)
const THIN = v => v > 90 ? 3 : v > 80 ? 2 : v > 70 ? 1 : 0;   // and the higher a figure stands above its mark the faster it comes down: a point more a season above seventy, two above eighty, three above ninety
/* The three duties: the tenancies, the county, the family. Each goes stale if the squire lets it lie. */
const idle = (k, seasons) => S.t - ((S.duty && S.duty[k]) || 0) >= seasons;
/* A ride taken second in the season (HASTE, engine.js) is ridden against the clock: it is worth its goodwill, and does not count as the landlord's eye upon the farms. */
function duty(k){ if (k === 'ride' && typeof HASTE !== 'undefined' && HASTE) return; S.duty = S.duty || {}; S.duty[k] = S.t; }
function regardQuarter(line){ const m = marks(), q = S.season, d = {};
  for (const k of ['standing', 'goodwill', 'family']) { const over = S[k] - m[k]; d[k] = over > HOLD ? -Math.ceil((over - HOLD) / SINK) - THIN(S[k]) : over <= -20 ? 2 : over <= -5 ? 1 : 0; }
  if (F('mp') && !(typeof parlAway === 'function' && parlAway())) d.standing += 1;   // a Member is somebody in the county for as long as he sits
  add(d); regardCools();
  // the parish
  if (S.goodwill < 38 && !F('sullen')) { fl('sullen'); S.notes.push(`No hat is touched in Hatherley street this morning; and the eleven men who stand at the door of the Bell, as you ride by, look at the road.`); }
  else if (S.goodwill >= 46 && F('sullen')) fl('sullen', false);
  if (F('sullen')) { if (S.goodwill < 28 && S.seen.rickFire === undefined && !S.queue.some(x => x.id === 'rickFire')) later('rickFire', 1);
    if (q === 3 || (S.goodwill < 22 && q === 1)) { const [what, cost] = pick([['Gates lifted and hedges broken in the night', 35], ['A hayrick fired at the home farm', 95], ['Harness cut in the cart-house', 25], ['Two ewes found with their throats cut', 6], ['Young oaks barked in Hanger Wood', 40]].filter(x => x[1] !== 40 || timberLeft() > 0 || F('oaks'))); line(what, -cost); } }
  // the county
  if (S.standing < 33 && !F('cut')) { fl('cut'); S.notes.push(`The Tamworths give a ball at Wyvern, for which no card comes to the Hall.`); }
  else if (S.standing >= 40 && F('cut')) fl('cut', false);
  if (F('cut') && !F('castleDebt') && S.standing < 24 && q === 1 && S.mortgage >= 500) { line('Mr Tidmarsh calls in £500 of his principal', -500); S.mortgage -= 500; S.notes.push(`Mr Tidmarsh writes for five hundred pounds of his principal, and gives six weeks.`); }
  if (S.standing >= 70 && q === 1) line('Subscriptions: the Infirmary, the hunt, the Assembly Rooms', -Math.round((S.standing - 52) * 3 / 5) * 5);
  // the house
  if (S.family < 35 && !F('henriettaAway')) { fl('henriettaAway'); reg('henrietta', -1, 'Went to Bath sooner than stay in the house'); S.notes.push(`Henrietta has her trunks brought down, having taken lodgings in Gay Street, Bath; for how long, she does not say.`); }
  else if (S.family >= 46 && F('henriettaAway')) { fl('henriettaAway', false); S.notes.push(`A chaise from Bath sets Henrietta down at the door. Mrs Bunce has had the fire lit in the blue room since Tuesday.`); }
  if (F('henriettaAway')) line('Lodgings in Gay Street, Bath, and a chair', -55); }

/* ---------- the household page ----------
   The establishment, three rates of pay, and the things that came with the house. Each rate is low, standard or high.
   A rate moves a mark for as long as it stands, costs or saves money every quarter, and stings or pleases once on the day it is changed. */
const HOUSE = {
  servants:{name:'Servants’ wages', base:250, what:'The indoor people: butler, cook, footmen, maids',
    low:{label:'Low', name:'A fifth under the county rate', cost:-50, family:-5, once:{family:-3}},
    standard:{label:'Standard', name:'The county rate: a cook at fourteen guineas, a footman at twenty-four'},
    high:{label:'High', name:'A quarter over, with tea and beer money', cost:65, family:4, once:{family:2}}},
  labour:{name:'Labourers’ wages', what:'Nine men on the home farm',
    low:{label:'Low', name:'Two shillings under the going rate', shillings:-2, goodwill:-6, wheat:-0.04, once:{goodwill:-3}},
    standard:{label:'Standard', name:'The going rate', shillings:0, wheat:0},
    high:{label:'High', name:'Two shillings over the going rate', shillings:2, goodwill:5, standing:-2, wheat:0.03, once:{goodwill:2}}},
  stables:{name:'The stables', base:300, what:'Coach horses, hacks, grooms and corn',
    low:{label:'Low', name:'One groom, and hay', cost:-50, standing:-3, once:{standing:-2}},
    standard:{label:'Standard', name:'As your uncle kept them'},
    high:{label:'High', name:'A second groom, oats and new harness', cost:70, standing:4, once:{standing:2}}},
  schoolroom:{name:'The schoolroom', base:32, what:'Kitty’s education, while she is at home', if:() => kittyHome(), gone:'Kitty has left the schoolroom.',
    low:{label:'Low', get name(){ return S && S.flags && S.flags.henriettaAway ? 'No governess' : 'No governess. Henrietta hears her lessons'; }, cost:-32, family:-4, once:{family:-2}, kitty:-1},
    standard:{label:'Standard', name:'A governess at thirty guineas'},
    high:{label:'High', name:'A governess at sixty, and masters from Reading for music and drawing', cost:75, family:3, standing:2, once:{family:2}, kitty:1}} };
const houseOn = dial => !HOUSE[dial].if || HOUSE[dial].if();
const house = dial => (houseOn(dial) && S.house && S.house[dial]) || 'standard';
const houseOf = dial => Object.assign({cost:0, shillings:0, wheat:0}, HOUSE[dial][house(dial)]);
const houseCost = dial => Math.round((houseOf(dial).cost || 0) * priceRise(S.year) / 20) * 20;   // a year, at this year's prices
/* What a rate comes to in a year, all told. The Hall's line in the account already holds the standard rates; these figures show its parts. */
const houseBase = dial => houseOn(dial) && HOUSE[dial].base ? Math.round(HOUSE[dial].base * priceRise(S.year) / 5) * 5 : 0;
function houseYear(dial, lvl){ const h = HOUSE[dial][lvl];
  if (dial === 'labour') return Math.round(9 * (weekWage(S.year) + (h.shillings || 0)) * 52 / 20 / 5) * 5;
  return houseBase(dial) + Math.round((h.cost || 0) * priceRise(S.year) / 20) * 20; }
const signed = (n, t) => (n > 0 ? '+' : MINUS) + Math.abs(n) + ' ' + t;
const METER = {standing:'Standing', goodwill:'Goodwill of the parish', family:'Peace of the household'};
function houseFx(dial, lvl){ const h = HOUSE[dial][lvl], out = [], y = S.year;
  if (h.cost) { const c = Math.round(h.cost * priceRise(y) / 20) * 20; out.push((c > 0 ? MINUS : '+') + fmt(Math.abs(c)) + ' a year'); }
  if (h.shillings) { const c = Math.round(9 * Math.abs(h.shillings) * 52 / 20 / 5) * 5; out.push((h.shillings > 0 ? MINUS : '+') + fmt(c) + ' a year, nine men at ' + (weekWage(y) + h.shillings) + 's. the week'); }
  for (const k in METER) if (h[k]) out.push(signed(h[k], METER[k])); if (h.kitty && !F(lvl === 'high' ? 'schoolHigh' : 'schoolLow')) out.push(signed(h.kitty, 'in Kitty’s regard'));
  if (h.wheat) out.push(signed(Math.round(h.wheat * 100), '% home farm wheat').replace(' %', '%'));
  return out.length ? out : ['No change']; }
function setHousehold(dial, lvl){ const row = householdList().wages.find(w => w.id === dial), o = row && row.levels.find(l => l.id === lvl); if (!o || !o.can) return false;
  const order = ['low', 'standard', 'high'], up = order.indexOf(lvl) > order.indexOf(house(dial)), h = HOUSE[dial];
  S.house = S.house || {}; S.houseT = S.houseT || {}; const was = house(dial); S.house[dial] = lvl; S.houseT[dial] = S.t;
  // the day's sting or pleasure: going down hurts by the lower rung's figure, going up pleases by the higher one's
  const once = up ? (h[lvl].once || h[was].once && Object.fromEntries(Object.entries(h[was].once).map(([k, v]) => [k, Math.ceil(-v / 2)]))) : (h[lvl].once || h[was].once && Object.fromEntries(Object.entries(h[was].once).map(([k, v]) => [k, -v])));
  if (once) add(once); if (h[lvl].kitty && !F(lvl === 'high' ? 'schoolHigh' : 'schoolLow')) { fl(lvl === 'high' ? 'schoolHigh' : 'schoolLow'); reg('kitty', h[lvl].kitty, h[lvl].kitty > 0 ? 'You gave her masters for music and drawing' : 'You sent her governess away'); }   // her regard moves once for each rung, however often the dial is turned
  S.journal.unshift({when:stamp(), title:'Household', did:h.name + ': ' + h[lvl].name.charAt(0).toLowerCase() + h[lvl].name.slice(1)}); save(); render(); return true; }
function setEstablishment(id){ const row = householdList().establishment.find(e => e.id === id); if (!row || !row.can) return false;
  const text = stepEst(EST.findIndex(e => e.id === id) - estIdx()); S.estT = S.t; S.notes.push(text);
  S.journal.unshift({when:stamp(), title:'Household', did:(row.verb === 'Set up' ? 'Set up ' : 'Reduced to ') + row.name}); save(); render(); return true; }
function householdList(){ const open = S.phase !== 'end' && !S.dead, i = estIdx(), y = S.year, shut = open ? '' : 'The books are closed.';
  const FAM = [-8, 0, 4, 7], GW = [2, 0, 0, -4];
  const establishment = EST.map((e, k) => { const d = k - i, dc = estCost(k, y) - estCost(i, y), fx = [];
    if (d) { fx.push((dc > 0 ? MINUS : '+') + fmt(Math.abs(dc)) + ' a year'); if (d > 0) fx.push(MINUS + fmt(EST_SETUP[k]) + ' to set up');
      fx.push(signed(e.standing - EST[i].standing, 'Standing')); if (FAM[k] - FAM[i]) fx.push(signed(FAM[k] - FAM[i], METER.family)); if (GW[k] - GW[i]) fx.push(signed(GW[k] - GW[i], METER.goodwill)); }
    const why = !d ? '' : shut || (Math.abs(d) > 1 ? 'One step at a time.' : S.estT === S.t ? 'The house has been turned over once this season.' : d > 0 && S.money < EST_SETUP[k] ? 'The purse will not stand ' + fmt(EST_SETUP[k]) + ' down.' : '');
    return {id:e.id, line:e.line, name:cap1(e.name), cost:estCost(k, y), now:!d, verb:d > 0 ? 'Set up' : d < 0 ? 'Reduce' : '', can:!!d && !why, why, fx:d ? fx : [MINUS + fmt(estCost(k, y)) + ' a year']}; });
  const wages = Object.keys(HOUSE).map(dial => ({id:dial, name:HOUSE[dial].name, what:HOUSE[dial].what, now:house(dial), off:!houseOn(dial),
    levels:['low', 'standard', 'high'].map(lvl => { const now = house(dial) === lvl, why = now ? '' : shut || (!houseOn(dial) ? HOUSE[dial].gone : '') || ((S.houseT || {})[dial] === S.t ? 'Changed once this season already.' : '');
      return {id:lvl, label:HOUSE[dial][lvl].label, name:HOUSE[dial][lvl].name, now, can:!now && !why, why, fx:houseFx(dial, lvl), yearly:houseYear(dial, lvl)}; })}));
  const parts = houseBase('servants') + houseBase('stables') + houseBase('schoolroom'); for (const e of establishment) e.table = e.cost - parts;
  const lots = societyList().filter(r => SOCIETY[r.id].house);
  return {establishment, wages, lots, cost:estCost(i, y) + houseCost('servants') + houseCost('stables') + houseCost('schoolroom'), total:estCost(i, y) + houseCost('servants') + houseCost('stables') + houseCost('schoolroom') + houseYear('labour', house('labour'))}; }
for (const id of ['plate', 'cellar', 'hunters', 'library']) SOCIETY[id].house = true;
