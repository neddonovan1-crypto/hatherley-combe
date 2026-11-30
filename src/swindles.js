/* Two swindles, kept for a squire with money lying at his banker's (Ned, 28 Nov 2026: "a historically accurate scam or two that has the extremely high potential to ruin the player if selected,
   maybe even 95% chance of all their money going - something like silver mining").
   The fate of each is drawn when the paper is sent for, nineteen times in twenty against him, and nothing he does afterwards mends it.

   Of record. Georgia: between 1789 and 1796 three Governors passed grants under the great seal for 29,097,866 acres, in counties that held 8,717,960; in Montgomery County, which is 407,680 acres
   and mostly pine barren, the grants came to 7,436,995. Peru: Francisco Uville's company of 1812 for draining the Pasco mines; Trevithick's nine engines, shipped from Portsmouth in the Wildman,
   South Sea whaler, on 1 September 1814, with Vivian, Trevarthen and Bull; the Santa Rosa mine; shares sold in England "without sufficient authority". The Cornish cost-book, its sixty-four parts,
   its calls, the forfeit of a part upon which a call is not paid, and the adventurer answerable for the debts while his name stands in the book. Sterling silver at 11 oz. 2 dwt. in the pound.
   Invented: Mr Pettibone and that any Georgia grant was hawked in Berkshire; Captain Nankivell, San Judas, Mr Hocking, Darnell and Whitlock of Lombard Street, Daubeny and Coles of Bristol; the town upon the Oconee; every sum. */
const SWIN_X = 5;
const swin = k => (S.swin && S.swin[k]) || {};
const landStake = () => Math.min(12000, Math.floor((S.money - 300) / 1000) * 1000);
const silverParts = () => Math.min(30, Math.floor((S.money - 300) / 500));
const landBuy = (stake, deep) => { const w = S.swin.land; w.stake = stake; w.deep = deep; S.money -= stake; later('landEnd', 3); };
const silverBuy = (n, deep) => { const w = S.swin.silver; w.parts = n; w.stake = 500 * n; w.deep = deep; S.money -= 500 * n; later('silverCall', 1); };
const silverDebt = () => Math.min(1500, Math.round(swin('silver').stake * 0.15 / 10) * 10);

{ const tick = ventureTick;
  ventureTick = function(line){ tick(line); if (S.dead || S.phase === 'end') return; const y = S.year, q = S.season; S.swin = S.swin || {};
    const fate = () => chance(0.05) ? 'made' : 'gone', busy = S.queue.some(x => x.at <= S.t);
    if (!S.swin.land && y >= 1797 && y <= 1800 && S.money >= 4500 && !busy && chance(0.3)) { S.swin.land = {fate:fate(), due:S.t + 3}; later('landLure', 0); }
    else if (!S.swin.silver && (y === 1813 ? q >= 2 : y === 1814 && q <= 1) && S.money >= 8000 && !busy && chance(0.55)) { S.swin.silver = {fate:fate(), due:S.t + 4}; later('silverLure', 0); }
    const L = S.swin.land, V = S.swin.silver;
    if (L && !L.stake && !L.told && S.t >= L.due) { L.told = true;
      S.notes.push((L.wrote ? 'Your correspondent at Bristol answers, four months and a fortnight after he was asked. ' : '') + (L.fate === 'made'
        ? 'Hartopp has sold his five thousand acres in Georgia, at five shillings the acre, to a gentleman of Augusta who means to build a town upon them; and he has ordered a drill plough from Norfolk upon the strength of it.'
        : 'Hartopp has had a letter from Bristol upon the subject of his five thousand acres in Georgia; from which it appears that the county where they lie contains four hundred thousand acres, and has been granted, under the great seal of the State, to the amount of seven millions.')); }
    if (V && V.assay && !V.assayed && S.t > V.assay) { V.assayed = true;
      S.notes.push(V.fate === 'made' ? 'The refiner in Foster Lane returns the Captain’s button of silver, with his account for seven shillings. He finds it a good deal better than sterling, with a trace of lead in it, as silver commonly is that was lately in the ore.'
        : 'The refiner in Foster Lane returns the Captain’s button of silver, with his account for seven shillings. He finds it of the sterling standard exactly, eleven ounces two pennyweights in the pound; which he has never known to come out of the ground, and has often known to come out of a teapot.'); }
    /* The last year is crowded with dated papers. If the end of San Judas has not been read by Christmas 1815, it is settled in the ledger. */
    if (V && V.parts && V.called && !V.out && !V.ended && S.t >= 83) { V.ended = true; S.queue = S.queue.filter(x => x.id !== 'silverEnd');
      if (V.fate === 'made') { const p = SWIN_X * V.stake; fl('silverFate', 'made'); line('San Judas: your parts sold in Lombard Street', p);
        S.notes.push(`A company forming in the City to take every sett upon the hill of Pasco has bought your ${numWords(V.parts)} parts of San Judas, by the house of Darnell and Whitlock in Lombard Street, at two thousand five hundred pounds a part; the Captain, who came up in a post-chaise to advise against it, having been given his dinner.`); }
      else { const d = silverDebt(); fl('silverFate', V.deep ? 'ruin' : 'bit'); line('San Judas: debts of the adventure, paid at Truro', -d); add({standing:-2, family:V.deep ? -8 : -3});
        S.notes.push(`Captain Nankivell went on board the Lisbon packet upon the 9th, with his leather bag; and an attorney at Truro, into whose hands the cost-book has come, finds three names in it, of which yours is the first. By the custom of the Stannaries you answer for the founder at Hayle and for seven months of the Captain’s board, and ${pounds(d)} is paid.`); } }
    if (V && V.ended && V.fate === 'made' && S.flags.silverKept && !V.keptPaid && S.t >= 83) { V.keptPaid = true; const k = S.flags.silverKept; fl('silverKept', 0); line('San Judas: the half you kept, sold in Lombard Street', SWIN_X * V.stake * k / V.parts);
      S.notes.push(`Darnell and Whitlock have bought the ${numWords(k)} parts that you kept in San Judas, at the same price as before.`); }
    if (V && !V.ended && !V.told && S.t >= V.due && (!V.parts || V.out)) { V.told = true; const rp = V.out && V.lost < V.stake ? V.parts + 1 : 0;
      S.notes.push(V.fate === 'made' ? (rp ? `The Rector of Wyvern has sold his ${numWords(rp)} sixty-fourths of San Judas to a house in Lombard Street, at two thousand five hundred pounds a part; and he has given his church a new weathercock.` : 'The Rector of Wyvern has sold his sixty-fourth part of San Judas to a house in Lombard Street, for two thousand five hundred pounds; and he has given his church a new weathercock.')
        : 'The Rector of Wyvern, who had ' + (rp ? numWords(rp) + ' sixty-fourths' : 'a sixty-fourth part') + ' of a silver mine in Peru, is written to by an attorney at Truro for the debts of it; Captain Nankivell having gone on board the Lisbon packet with his leather bag, and left at Falmouth his cost-book, and a pair of boots.'); } }; }

/* ---------- Georgia, 1797 to 1800 ---------- */
ev({ id:'landLure', follow:true, at:'hall', who:() => 'hartopp', cond:() => !!swin('land').fate && !swin('land').seen, title:'A Marked Hickory',
  text:() => `Hartopp brings him over from the George, where he has dined three days at the ordinary: a Mr Pettibone, of Savannah in Georgia, who wears his own hair, calls nobody sir, and carries under his arm a roll of parchments, each having a seal of yellow wax to it as large as a saucer.

He spreads the uppermost upon your library table, and puts the inkstand upon one corner of it and Burn’s Justice upon another. It is a grant, under the hand of the Governor of that State, of one thousand acres in the county of Montgomery; and it is bounded, as he shows you with a very clean forefinger, by a marked hickory, a marked pine, a second pine, and the lands of persons unknown.

“Black mould, Squire, two foot deep. A man there don’t plough; he scratches. I am empowered to part with these at one shilling the acre, to gentlemen only; and I sail from Bristol upon the nineteenth.”

Hartopp, who has measured the Indian corn in the engraving against the man that stands beside it, and made it fourteen feet, has taken five thousand acres. ${steward()}, having been sent for to bring the map of North America out of the atlas, asks leave to put one question; which is, in what part of the plat the river is drawn.

“The river, friend, is upon the next grant.”`,
  choices:[
    {t:'Take twenty thousand acres.', note:'£1,000', if:() => S.money >= 1000, go:() => { S.swin.land.seen = true; landBuy(1000, false);
      return `You take twenty of the parchments, and give him a draft upon Tidmarsh’s for a thousand pounds; which he reads through, folds twice, and puts into the lining of his hat.

The seals being too large for the deed box, ${steward()} lays the grants in the plate chest${ended('plate') ? '' : ', between the fish slice and the second-best candlesticks'}. Mr Pettibone goes by the Bath coach upon Thursday, outside, with Hartopp’s draft in the same hat.`; }},
    {t:'Take every grant that he has left in the roll.', note:() => 'Lays out ' + fmt(landStake()), if:() => landStake() >= 3000, go:() => { const stake = landStake(), n = stake / 50; S.swin.land.seen = true; landBuy(stake, true); add({family:-3}); reg('hartopp', 1);
      return `Mr Pettibone counts what is left in the roll, twice over, wetting his thumb; and makes it ${numWords(n)} grants, or ${numWords(n * 1000)} acres, which is the estate of Hatherley ${numWords(Math.round(n / 2))} times told.

A draft for ${pounds(stake)} is more than he cares to carry to Bristol in his hat. Tidmarsh pays it in Bank paper, there not being so much gold in Wyvern; and the clerk who brings the notes to the George in a hat-box is desired to sit down while Mr Pettibone counts them.

The parchments fill the plate chest${ended('plate') ? '' : ', and the plate has gone into a linen press'}.`; }},
    {t:'Tell him you will write to Bristol before you pay a shilling.', go:() => { S.swin.land.seen = true; S.swin.land.wrote = true;
      return `You tell him that you have a correspondent at Bristol in the Carolina trade, and shall have an answer within the fortnight. Mr Pettibone says that he honours a careful man; that the nineteenth is nevertheless the nineteenth; and that the Dean of Wells did not ask for a fortnight.

He goes by the Bath coach upon Thursday, outside.`; }},
    {t:'Wish him a fair wind.', go:() => { S.swin.land.seen = true;
      return `Mr Pettibone rolls up his parchments without the least ill humour, and observes that the land in Berkshire appears to be all owned already.

Hartopp walks him back to the George; and from the library window you see them stop twice in the avenue, for Hartopp to look again at the corn.`; }}
  ]});

ev({ id:'landEnd', follow:true, at:'hall', who:() => null, cond:() => swin('land').stake > 0 && !swin('land').ended,
  cut:() => swin('land').fate === 'made' ? 'landEnd-made' : 'landEnd',
  get title(){ return swin('land').fate === 'made' ? 'A Bluff upon the Oconee' : 'The County of Montgomery'; },
  text:() => { const w = swin('land'), n = w.stake / 50;
    if (w.fate === 'made') return `A letter from Bristol, charged double, from the house of Daubeny and Coles in the Carolina trade, to whom Tidmarsh wrote upon your behalf; and folded within it a second, from their correspondent at Savannah, who has been to the Surveyor-General’s office with your numbers.

The county of Montgomery, he writes, has been granted eighteen times over, and the most of it is pine barren. But your parchments are of the year ’89, than which there is no older date upon the book; they lie together along a bluff of the Oconee river, above the floods; and a Mr Kettle of Augusta, who wants the bluff for a town, a tobacco warehouse and a ferry, will give five shillings the acre for a title that nobody can get behind.

“Mr Hartopp’s Grants, I am sorry to say, are of 1794, and lie under yours.”

${steward()} works the sum twice upon the back of a rent receipt; and ${numWords(n * 1000)} acres, at five shillings, are ${pounds(SWIN_X * w.stake)}.`;
    return `A letter from Bristol, charged double, from the house of Daubeny and Coles in the Carolina trade, to whom Tidmarsh wrote upon your behalf; and with it a sheet of figures, copied by their correspondent at Savannah out of the Surveyor-General’s books.

“Sir, The County of Montgomery, in the State of Georgia, contains by Survey 407,680 Acres, the greater Part of it Pine Barren, which will bear nothing but Pine. The Grants passed upon the said County, under the Great Seal, amount to 7,436,995 Acres. Your Parchments are perfectly genuine; and so are all the rest. Of a Mr Pettibone nothing is known at Savannah.”

${steward()}, to whom you hand the sheet, divides the greater figure by the less upon the back of a rent receipt, and finds that every acre in the county has been granted eighteen times. Hartopp has had the same letter by the same post, and was seen from the road this forenoon, walking his own turnips with his hands behind him.

You hold ${numWords(n)} of the parchments, for which ${pounds(w.stake)} was paid.`; },
  choices:[
    {t:'Sell the whole to the gentleman at Augusta.', note:() => '+' + fmt(SWIN_X * swin('land').stake), if:() => swin('land').fate === 'made', go:() => { const w = S.swin.land, p = SWIN_X * w.stake; w.ended = true; fl('landFate', 'made'); fl('landAcres', w.stake * 20); add({money:p, standing:2, family:4});
      return `The grants go down to Bristol in the plate chest, there being nothing else at the Hall that will hold the seals; and in the fourth month a bill for ${pounds(p)}, drawn at Savannah upon a house in Liverpool, is accepted and paid.

Tidmarsh enters it with his own hand. Hartopp, who called to wish you joy, staid four minutes, and did not sit down.`; }},
    {t:'Sell, but keep back one thousand acres for the name of the thing.', note:() => '+' + fmt(SWIN_X * swin('land').stake - 250), if:() => swin('land').fate === 'made', go:() => { const w = S.swin.land, p = SWIN_X * w.stake - 250; w.ended = true; fl('landFate', 'made'); fl('landKept'); fl('landAcres', w.stake * 20); add({money:p, standing:3, family:3});
      return `One parchment is kept out of the chest, and hung in the library; the rest go down to Bristol, and are paid for in the fourth month with a bill for ${pounds(p)}.

Mr Kettle writes, in acknowledgment of a neighbour, that the principal street of his town is to be called ${S.sur} Street; and that it is at present a row of stakes, with a hog tied to the last of them.`; }},
    {t:'Have one framed for the justice room, and burn the rest.', if:() => swin('land').fate !== 'made', go:() => { const w = S.swin.land; w.ended = true; fl('landFate', w.deep ? 'ruin' : 'bit'); fl('landBurnt'); fl('landAcres', w.stake * 20); add({goodwill:1, family:w.deep ? -6 : -2});
      return `The glazier at Wyvern frames it in black for four shillings, seal and all; and it is hung in the justice room, upon the wall that a man faces while he is examined.

A hedger from Inkpen, brought up in March with two wires in his pocket, and not able to read, asks Mudge upon the stairs what the gentleman did to be given it.`; }},
    {t:'Send your attorney after Mr Pettibone.', note:'£40', if:() => swin('land').fate !== 'made', go:() => { const w = S.swin.land; w.ended = true; fl('landFate', w.deep ? 'ruin' : 'bit'); fl('landAcres', w.stake * 20); add({money:-40, family:w.deep ? -6 : -2});
      return `Your attorney at Wyvern writes to Bristol, to Liverpool, and to the American Minister in London; and he learns, for forty pounds, that a person answering the description went on board the brig Sally upon the nineteenth, for Charleston, having paid for the best cabin in Bank paper.

The Minister’s secretary adds that Mr Pettibone has broken no law of Georgia that he is acquainted with.`; }},
    {t:'Leave them in the plate chest, and say nothing.', if:() => swin('land').fate !== 'made', go:() => { const w = S.swin.land; w.ended = true; fl('landFate', w.deep ? 'ruin' : 'bit'); fl('landAcres', w.stake * 20); add({family:w.deep ? -8 : -3});
      return `Nothing is said at the Hall, and nothing at Hartopp’s; and through the whole of that winter, when the two of you meet at the Bench, each asks very particularly after the other’s turnips.

${w.deep && !ended('plate') ? 'The plate is brought back out of the linen press at Christmas, and the parchments are carried up to the lumber room.' : 'The parchments are carried up to the lumber room at Christmas.'}`; }}
  ]});

/* ---------- Peru, Michaelmas 1813 to Midsummer 1814 ---------- */
ev({ id:'silverLure', follow:true, at:'hall', who:() => null, cond:() => !!swin('silver').fate && !swin('silver').seen && S.year <= 1814, title:'Captain Nankivell’s Stone',
  text:() => `The card sent in is a printed one: “Capt. T. Nankivell, Mine Agent, Gwennap.” The Captain, who follows it before he is asked, is a short broad man in a blue coat, with a leather bag; and out of the bag he takes, and sets down upon your table in the order named, a lump of grey stone that scratches the mahogany, a button of silver the size of a crown piece, and a column cut from the Courier.

The column you have read already, at breakfast. Mr Trevithick, the Cornish engineer, has nine of his fire-engines making for the silver mines of Pasco, in Peru, which have stood these many years under water; and they are to go out from Portsmouth in a South Sea whaler, with three Camborne men to set them to work.

“San Judas, sir, is the next sett to Santa Rosa, and forty fathom deeper. When they have forked Santa Rosa they have forked we. There’s the stone; and there’s what come out of the fellow to it.”

The adventure is in sixty-four parts, upon the cost-book, at five hundred pounds a part; the Rector of Wyvern has taken one, and the surgeon the half of another. ${steward()}, who has had the button in the scales that are kept for light guineas, and found it two ounces and a half, asks who keeps the book.

“I keep un myself, sir. I never yet knew the purser I could trust.”

“And an adventurer answers for the costs, Captain, as long as his name stands in it?”

“So long as he is an adventurer, sir.”`,
  choices:[
    {t:'Take two sixty-fourths.', note:'£1,000', if:() => S.money >= 1000, go:() => { S.swin.silver.seen = true; silverBuy(2, false);
      return `The Captain enters you in the book for two parts, wetting his pencil, and takes the thousand pounds in Tidmarsh’s notes; a draft being of no use, he says, to a man who must pay Cornish founders upon the nail.

He leaves you the stone. The button he puts back into the bag.`; }},
    {t:() => `Take ${numWords(silverParts())} sixty-fourths, and stand first in the book.`, note:() => 'Lays out ' + fmt(500 * silverParts()), if:() => silverParts() >= 8, go:() => { const n = silverParts(); S.swin.silver.seen = true; silverBuy(n, true); add({family:-3});
      return `He has, as it falls out, exactly ${numWords(n)} parts not yet spoken for. Your name goes into the book at the head of a clean page, with “${styleAfter()}” after it, and ${pounds(500 * n)} against it; and as Tidmarsh has not so much paper in the house, his clerk is two days fetching it from Reading. The Captain waits at the George, at your charge, and has a fowl each day to his dinner.

He leaves you the stone, which Mrs Bunce is forbidden to move, and a receipt signed “T. Nankivell, for the Adventurers.”`; }},
    {t:'Keep the button, and send it to a refiner in London before you answer.', go:() => { const w = S.swin.silver; w.seen = true; w.assay = S.t;
      return `The Captain gives up the button very readily, having, he says, the fellow to it at Falmouth; but he cannot keep parts open for a gentleman who wants a fortnight, there being a clergyman at Devizes who wants none.

He is shown out by the front door, and goes down the avenue on foot with his bag; and the button is sent up to Foster Lane by the mail, in a pill box.`; }},
    {t:'Ring for his horse.', go:() => { S.swin.silver.seen = true;
      return `The Captain has no horse. He puts the stone, the button and the Courier back into the bag, in that order; says that he bears no malice, his own father having refused a part in Dolcoath; and walks back to Wyvern.

There is a white scratch upon the library table, nine inches long, which the beeswax does not take out.`; }}
  ]});

ev({ id:'silverCall', follow:true, at:'hall', who:() => null, cond:() => swin('silver').parts > 0 && !swin('silver').called && !swin('silver').out, title:'The First Call',
  text:() => { const n = swin('silver').parts;
    return `A letter with the Falmouth mark, single, and not paid.

“Falmouth, the 3d. Sir, The Adventurers in SAN JUDAS are hereby called on for One Hundred Pounds upon each Sixty-fourth Part, to meet the Freight of a pumping Engine, and seventy Fathom of Pumps, now lying at this Port. The Account was passed at a Meeting held here upon the 1st inst., at which I had the Honour to be the only Adventurer present. A Part upon which the Call is not paid in thirty Days is forfeit to the rest. I am, Sir, your most obedt. Servt., T. NANKIVELL.”

Underneath, in another ink, it is desired that the money may be sent in Bank notes to a Mr Hocking, Purser, at the Green Bank Hotel. ${steward()} reads this line aloud a second time, and lays the letter down beside the stone.

Upon your ${numWords(n)} parts the call is ${pounds(100 * n)}.`; },
  choices:[
    {t:'Pay the call.', note:() => fmt(100 * swin('silver').parts), go:() => { const w = S.swin.silver; w.called = true; w.paid = 100 * w.parts; S.money -= w.paid; later('silverEnd', 1);
      return `The notes are cut in halves, and go down to Falmouth by two posts, as Tidmarsh advises. A receipt comes for the first halves within the week, and for the second none at all; but the Captain writes in a month that the engine is shipped, and that he is having the pumps cast over again a size larger.`; }},
    {t:'Offer your parts to the Rector, at half what you gave.', go:() => { const w = S.swin.silver, sold = chance(0.25), p = w.stake / 2; w.called = true; w.out = true; w.lost = w.stake - (sold ? p : 0); fl('silverFate', 'out'); if (sold) S.money += p;
      return sold ? `The Rector of Wyvern, who has dined upon his sixty-fourth in every house within six miles, takes the whole of yours at ${pounds(p)}, and pays the call upon them the same day. He asks, with his hand upon the bell, whether you have had bad news from Peru; and being told that you have had none of any kind, he is perfectly satisfied.`
        : `The Rector of Wyvern hears you out; observes that a gentleman does not commonly part with silver at ten shillings in the pound unless he has heard something; and asks what you have heard. He will not buy. The thirty days run out while the surgeon is considering of it, and your parts are forfeit to the adventure.`; }},
    {t:'Send nothing, and let the parts be forfeit.', go:() => { const w = S.swin.silver; w.called = true; w.out = true; w.lost = w.stake; fl('silverFate', 'out');
      return `You send nothing. In five weeks a printed slip comes from Falmouth, to acquaint you that your parts in San Judas are relinquished, and your name struck out of the book; and ${steward()} carries the stone down to the stable yard, where it is used to prop the coach-house door.`; }}
  ]});

ev({ id:'silverEnd', follow:true, at:'hall', who:() => null, cond:() => swin('silver').parts > 0 && !swin('silver').out && !swin('silver').ended,
  cut:() => swin('silver').fate === 'made' ? 'silverEnd-made' : 'silverEnd',
  get title(){ return swin('silver').fate === 'made' ? 'Lombard Street Bids' : 'A Pair of Boots at Falmouth'; },
  text:() => { const w = swin('silver'), n = w.parts;
    if (w.fate === 'made') return `The Captain comes up the avenue in a post-chaise, and in a new coat; and he has in his hand a letter which, he says, he would as soon have put in the fire.

It is from the house of Darnell and Whitlock, in Lombard Street. A company is forming in the City to take every sett upon the hill of Pasco before Mr Trevithick’s engines can be got to work there; San Judas lies in the middle of their map, between Santa Rosa and a chapel; and for each sixty-fourth part of it, the call being paid, they are authorised to give two thousand five hundred pounds.

“Don’t you take it, sir. They have never seen the stone.”

${steward()}, who has not been asked, has worked it already upon his cuff; and for your ${numWords(n)} parts it is ${pounds(SWIN_X * w.stake)}.`;
    return `The Captain’s cost-book has been found in his room at the Green Bank Hotel, and nothing else of his with it but a pair of boots. He went on board the Lisbon packet upon the 9th, with a leather bag, having told the waiter that he was going out to view the sett; and Mr Hocking, who is the landlord, and was never purser to any mine, has put the book into the hands of an attorney at Truro.

The attorney writes civilly. Of San Judas he can learn only that it is the name of a saint. But a founder at Hayle has cast seventy fathom of pumps to the Captain’s order, and is paid for none of them; there are besides a ropemaker, a ship-chandler, and seven months of the Captain’s board; and by the custom of the Stannaries every adventurer whose name stands in a cost-book must answer for the debts of the adventure.

“There are sixty-four Parts, Sir, and I find three Names.”

Yours is the first of the three, for ${numWords(n)} parts, with ${pounds(w.stake + (w.paid || 0))} paid upon them; and your share of what is owing at Falmouth comes to ${pounds(silverDebt())} more.`; },
  choices:[
    {t:'Sell every part to Lombard Street.', note:() => '+' + fmt(SWIN_X * swin('silver').stake), if:() => swin('silver').fate === 'made', go:() => { const w = S.swin.silver, p = SWIN_X * w.stake; w.ended = true; fl('silverFate', 'made'); add({money:p, standing:2, family:4});
      return `The transfer is signed in your library, upon the scratched table; and the Captain, who witnesses it, writes his name with the air of a man signing away his own.

Darnell’s draft for ${pounds(p)} is paid at sight. The stone goes up to Lombard Street with the parts, in a box made for it by the estate carpenter, the purchasers having asked for everything that belongs to the mine.`; }},
    {t:'Sell half, and hold the rest as the Captain advises.', note:() => '+' + fmt(SWIN_X * swin('silver').stake * Math.floor(swin('silver').parts / 2) / swin('silver').parts), if:() => swin('silver').fate === 'made' && swin('silver').parts >= 2, go:() => { const w = S.swin.silver, sold = Math.floor(w.parts / 2), p = SWIN_X * w.stake * sold / w.parts; w.ended = true; fl('silverFate', 'made'); fl('silverKept', w.parts - sold); add({money:p, standing:2, family:2});
      return `Half are transferred, and Darnell’s draft for ${pounds(p)} is paid at sight. The Captain shakes your hand for the other half, twice; and sails from Falmouth in the next packet, to see that Lombard Street does not drive under your boundary.

He has left the stone, and taken the button.`; }},
    {t:'Pay what is owing.', note:() => fmt(silverDebt()), if:() => swin('silver').fate !== 'made', go:() => { const w = S.swin.silver, d = silverDebt(); w.ended = true; fl('silverFate', w.deep ? 'ruin' : 'bit'); add({money:-d, standing:-2, family:w.deep ? -8 : -3});
      return `You pay ${pounds(d)} to the attorney at Truro, who sends a release, and with it, as the property of the adventurers, the Captain’s boots.

The Rector has paid also. He preaches upon the Sunday from the sixth of Matthew, where treasure is laid up, and looks at nobody.`; }},
    {t:'Deny the custom, and let them bring it before the Vice-Warden.', note:'A hazard', if:() => swin('silver').fate !== 'made', go:() => { const w = S.swin.silver, d = silverDebt(), won = chance(0.3); w.ended = true; fl('silverFate', w.deep ? 'ruin' : 'bit'); add({money:won ? -60 : -(d + 120), standing:won ? -1 : -4, family:w.deep ? -8 : -3});
      return won ? `Your attorney takes the point that no adventure can be shown to have existed, there being no sett, no shaft, and no ore but one stone in Berkshire; and the Vice-Warden of the Stannaries, sitting at Truro, having asked to see the stone, and been told what table it lies upon, dismisses the founder’s bill. It costs you sixty pounds.`
        : `The Vice-Warden of the Stannaries, sitting at Truro, finds that a gentleman who paid five hundred pounds a part to be an adventurer, and signed for it, was one. You pay ${pounds(d)}, and a hundred and twenty more in costs; and the West Briton prints the hearing, with the names.`; }}
  ]});

/* What the Mercury recollects of them in 1815. */
{ const notes = hazardNotes;
  hazardNotes = function(){ const P = notes(), f = S.flags, acres = n => numWords(n) + ' acres';
    if (f.landFate === 'made') P.push(`He bought ${acres(f.landAcres)} in the State of Georgia at a shilling, and sold them at five. A town is building upon them${f.landKept ? `, in which there is a ${S.sur} Street` : ''}.`);
    else if (f.landFate === 'ruin') P.push(`He bought ${acres(f.landAcres)} in the State of Georgia, of a gentleman who dined three days at the George. ${f.landBurnt ? 'One of the grants hangs in the justice room at the Hall, with the seal upon it.' : 'The grants are in the lumber room at the Hall, with the seals upon them.'}`);
    if (f.silverFate === 'made') P.push(`He sold out of the San Judas silver mine, in Peru, at five for one${f.silverKept ? `, and holds ${numWords(f.silverKept)} sixty-fourths of it yet` : ''}. The purchasers have a clerk at Lima, who is looking for it.`);
    else if (f.silverFate === 'ruin') P.push(`His name stood first in the cost-book of the San Judas silver mine. The Captain who kept the book is believed to be at Lisbon.`);
    return P; }; }
