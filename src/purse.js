/* Money that lies. Ned, 19 Dec 2026: a squire who bought nothing and answered what he was asked ended the book with seventeen thousand pounds at the bank and the mortgage he was born to.
   So money lying at Tidmarsh's is now noticed by the people who would have noticed it. The county and the house expect of a man what he is known to have (purseMark, read by marks() in estate.js);
   a subscription paper comes round with a sum looked for that goes by the balance; the banker speaks of the mortgage; three of the four cousins write; and Henrietta has seen the ledger.
   Nothing here touches money put to work: land, works, ventures, the Funds and the mortgage paid down are all out of the bank, and out of this reckoning. */
const LYING_KEPT = 1500;   // a year of the house, which any prudent man keeps by him
const lying = () => Math.max(0, (S ? S.money : 0) - LYING_KEPT);
function purseMark(){ const l = lying(), i = estIdx(), out = [];
  if (l >= 8000 && i < 3) out.push(['standing', -7, 'A great balance at the bank, and no figure made with it']); else if (l >= 3000 && i < 2) out.push(['standing', -4, 'Money lying at the bank, and a plain table']);
  if (l >= 8000 && i < 3) out.push(['family', -8, 'Henrietta has seen the bank book']); else if (l >= 2500 && i < 2) out.push(['family', -5, 'Henrietta has seen the bank book']);
  if (l >= 4000 && S.t - (S.laid || 0) >= 8) out.push(['goodwill', -4, 'Money at the bank, and nothing laid out upon the parish these two years']);
  return out; }
/* A full purse is spent from. Every quarter the house, the stable and the tradesmen of Wyvern take a fortieth of what lies idle above a year's keep; the ledger says so in a line of its own.
   Money in the Funds, in land, or gone to the mortgage is not at the bank, and pays nothing here. */
const PURSE_DRIFT = 0.025;
function purseQuarter(line){ const l = lying(); if (S.t < 4 || l < 1000) return; const n = Math.max(5, five(l * PURSE_DRIFT)); const first = !F('purseSeen'); if (first) fl('purseSeen');
  line('Bills of the house, the stable and the tradesmen, above the footing', -n, 'They follow the balance at Tidmarsh’s. Money in the Funds or in land is not seen.', first); }

/* ---------- the paper that comes round ---------- */
const subAsk = () => Math.max(10, five(0.04 * Math.max(0, S.money))), subHi = () => 2 * subAsk(), subLo = () => Math.max(5, five(subAsk() / 4)), subTop = () => five(2.5 * subAsk());
const SUBS = [
  { id:'sub-dispensary', title:'A Line Left', cut:'vaccine', parish:true, w:() => S.year >= 1802,
    x:() => `A Dispensary is to be opened at Reading, where the sick poor of the county may have advice and physic for nothing, upon the letter of a subscriber; and Mr Ferris the surgeon, who is to attend there upon Tuesdays, carries the paper round the gentlemen himself.

A subscriber of two guineas a year may recommend four patients. A benefactor of ${fmt(subAsk())} at one payment is a Governor for life, and has his name painted upon a board in the hall; and there are six names for the board already, of which Lord Cullerne’s, at ${fmt(subHi())}, is the first, and the Mayor of Reading’s the second.

“I have left a line, sir,” says Mr Ferris, “between Mr Loveday and the brewer.”`,
    a:() => `You fill the line. Mr Ferris blots it with his own sleeve, the pounce being left at Newbury; and within the month a letter comes from the Committee, by which you are informed that you are a Governor, that the Governors meet upon the first Monday, and that nobody attends.`,
    b:() => `You write above the line, and not upon it. Mr Ferris reads the sum twice, and puts the paper in his breast; and when the board is painted, the sign-writer, who has ruled it for seven names of a size, is obliged to begin again upon the other side.`,
    c:() => `“A guinea,” says Mr Ferris, and writes it for you, small. He recommends, as he gets upon his horse, that you will be careful of your health; a subscriber at that rate having no letters to give away, and least of all to himself.`,
    d:() => `Mr Ferris folds the paper. He hopes that the family is well, and is told that it is; upon which he observes that it is a great blessing, bows, and rides on to Mr Hartopp, who gives five guineas and a receipt for the mange.` },
  { id:'sub-clock', title:'Twenty Minutes Past Four', cut:'georgeMeeting',
    x:() => `The clock upon the market house at Wyvern has stood at twenty minutes past four since the hard frost of ’89; and the town, which has in that time been late for the London coach, as it computes, upon some two thousand mornings, is resolved to have another.

Mr Vulliamy of Pall Mall will make one, with two faces, and a bell that may be heard at Hatherley. The Mayor keeps the paper at the George, upon the table in the bow window; and there are upon it by Saturday the Corporation, for twenty pounds; Lord Cullerne, for ${fmt(subHi())}; the brewer, for ${fmt(subLo())}, upon condition that one face shall look towards the brewery; and a line with nothing in it, which the waiter has been told to show to any gentleman from Hatherley.`,
    a:() => `The waiter brings the ink, and you put down ${fmt(subAsk())}. The clock is up by Michaelmas; and as it is found, upon the first market day, to be seven minutes before the church, the Mayor walks up to the vicarage with his watch in his hand, and the church is put forward.`,
    b:() => `You put down ${fmt(subTop())}; and the waiter, who can read figures, carries the paper to the bar. Mr Vulliamy is written to for a third face. It looks up the Hatherley road, where nobody lives but yourself; and the carriers set their watches by it as they come in.`,
    c:() => `You write a guinea under the brewer. The clock is put up at Michaelmas with its two faces; and it is remarked in the bow window, by gentlemen who have the paper before them, that Mr ${S.sur} will now have the hour from Wyvern at a cheaper rate than any man in the county.`,
    d:() => `You dine, and pay for your dinner, and ride home. The waiter has the paper back in the window before you are out of the yard; and the line is still upon it at Christmas, when the clock is up, and when the Mayor, in returning thanks, reads the list of subscribers through, with the sums.` },
  { id:'sub-history', title:'Proposals for Printing by Subscription', cut:'sub-history', w:() => S.year >= 1804,
    x:() => `The Reverend Mr Wightwick, of Shefford, has been nineteen years upon a History and Antiquities of the County of Berks, in two volumes quarto; and he now puts out his proposals, by which the work is to go to the press so soon as three hundred subscribers shall have paid their first two guineas.

Gentlemen’s seats will be given in copper-plate, “at the expense of the respective proprietors”. Cullerne Castle is to have two plates, from the north and from the lake, at ${fmt(subHi())}; and Mr Loveday has bespoken his new lodge.

Mr Wightwick, who has walked over with his proposals under his arm, stands upon the gravel before the Hall with one hand held up to his eye, and steps backward until he is in the ha-ha. A plate of Hatherley, with the rooks, is ${fmt(subAsk())}.`,
    a:() => `A young man comes down from London with a camera obscura, and is three days upon the lawn under a green cloth. The plate, when the proof is sent, has the Hall very exact, and the rooks; and it has in the foreground a gentleman pointing with a cane, whom nobody in the house can name, and who is charged in the bill at five shillings.`,
    b:() => `You bespeak two plates, and the dedication of the second volume. It is printed upon a leaf by itself, in four sizes of letter; and Mr Wightwick, who had written under Hatherley in his first draught “a plain brick mansion”, is found in the published work to have discovered that it is “a venerable and commodious pile”.`,
    c:() => `You subscribe for one copy, upon small paper, and pay the first guinea of it. Hatherley has four lines in the second volume, between a tumulus and a turnpike, of which two are given to your uncle’s pike.`,
    d:() => `Mr Wightwick is helped out of the ha-ha, and given a glass of wine. The work appears in its time, with nine-and-thirty plates; and the reader who looks in it for Hatherley is referred by the index to Kintbury, “near which are some inconsiderable seats”.` },
  { id:'sub-fire', title:'Eleven Houses in Bridge Street', cut:'sub-fire', parish:true,
    x:() => `There has been a fire at Wyvern, in Bridge Street, which began upon Tuesday night in a baker’s faggot-pile; and as the town engine was found, when it had been dragged to the place, to have no leather to its pump, eleven houses under thatch were down to their chimneys by morning.

Nobody is dead. There are three-and-forty persons in the Town Hall, with what they carried out; which in the case of one old man is a warming-pan, and a single boot.

The brief is read from the pulpit upon Sunday. No plate goes round after it; for the churchwardens have pinned a paper to the vestry door, ruled in two columns, where every man’s sum may be read against his name by the whole parish as it goes out. Lord Cullerne’s is at the head of it, for ${fmt(subHi())}; and the churchwardens have each put ${fmt(subLo())}.`,
    a:() => `You write ${fmt(subAsk())} upon the vestry door, with the clerk’s pencil, and the parish reads it over your shoulder. The eleven houses are built again by midsummer, in brick, and slated; and the old man, being given the first of them, hangs up the warming-pan before he has a bed.`,
    b:() => `You write ${fmt(subTop())}; and as it stands above the Earl’s in amount, and beneath it upon the paper, the clerk is some minutes considering whether he ought to copy the list fair. The houses go up in brick. The town, having something over, buys leather for the pump.`,
    c:() => `You put a guinea upon the door, under the churchwardens, who are a wheelwright and a maltster. The parish, in going out, stops to read; and it is noticed that the wheelwright, who is commonly the last man to leave the porch, waits to walk down the path beside you.`,
    d:() => `You go out by the chancel door. The paper hangs a fortnight, and is then carried to Wyvern, where the Mayor reads it aloud in the Town Hall to the three-and-forty; and the old man with the warming-pan, who is hard of hearing, asks to have the Hatherley names again.` },
  { id:'sub-hunt', title:'Between the Punch and the Cheese', cut:'hunt',
    x:() => `Mr Lydiard, who has hunted the Craven country nine seasons at his own charge, with forty couple of hounds and three men in his livery, lets it be known after the last meet of the year that he can do so no longer; and at the hunt dinner a paper is laid upon the table of the George, between the punch and the cheese.

It asks for the covert rents, for the earth-stoppers, and for the poultry fund, out of which a farmer’s wife is paid for every hen that she can swear to the fox. Each gentleman who has ridden with him is to write his name; and as the paper goes down the table by acreage, it comes to you the third, with ${fmt(subHi())} above your line, and the pen in it.`,
    a:() => `You write ${fmt(subAsk())}, and send the paper down. Mr Lydiard drinks to you across two decanters; and in November, when the hounds draw Hanger Wood, he waits at the covert side with his watch out, which he has not been known to do for any man under a baronet.`,
    b:() => `You write ${fmt(subTop())}, and the gentleman upon your left, who was to have followed you, asks for a fresh pen. The hounds meet at Hatherley upon the first Monday of the season. There is breakfast for sixty in the hall; and the fox, being found in your own laurels, is killed in the kitchen garden.`,
    c:() => `You write a guinea, and send it down. The paper is read out at the foot of the table by the secretary, who gives every sum in the same voice; and Mr Lydiard, at the next meet, takes off his hat to you from the far side of a field of turnips.`,
    d:() => `You pass the paper to your left with the pen still in it; and the gentleman who receives it looks first at the line, and afterwards at you. The hounds are kept. They do not draw Hanger Wood that season, nor the next; and Mudge reports a litter of cubs in it, and eleven hens gone from the Home Farm, for which there is no fund.` }
];
const subNow = () => drawPiece(SUBS, 'sub', 'sub-clock');
const subKnown = () => Math.min(4, Math.floor(lying() / 2500));
ev({ id:'subList', from:1796, to:1815, get weight(){ return S ? 2 + Math.min(10, Math.floor(lying() / 1000)) : 2; }, repeatGap:7, at:'wyvern', who:() => null, hen:false,
  cond:() => S.money >= 300 && SUBS.some(p => (!p.w || p.w()) && (S.did || {})[p.id] === undefined),
  get title(){ return subNow().title; },
  cut:() => subNow().cut,
  text:() => subNow().x(),
  choices:[
    {t:'Put down what is looked for.', note:() => fmt(subAsk()), if:() => S.money >= subAsk(), go:() => { const p = subNow(), t = p.a(); add({money:-subAsk(), standing:2, goodwill:p.parish ? 1 : 0}); return t; }},
    {t:'Write the largest sum upon the paper.', note:() => fmt(subTop()), if:() => S.money >= subTop(), go:() => { const p = subNow(), t = p.b(); add({money:-subTop(), standing:4, goodwill:p.parish ? 2 : 0}); reg('cullerne', -1, 'You wrote a larger sum than his upon a county paper'); return t; }},
    {t:'Put down a guinea.', note:'£1', go:() => { const p = subNow(), t = p.c(); add({money:-1, standing:-1 - subKnown()}); return t; }},
    {t:'Let the paper go by.', go:() => { const p = subNow(), t = p.d(); add({standing:-2 - subKnown(), goodwill:p.parish ? -2 : 0}); return t; }}
  ]});

/* ---------- the banker ---------- */
const offNow = () => Math.min(S.mortgage, Math.floor((S.money - 500) / 500) * 500);
ev({ id:'idleBalance', from:1796, to:1815, weight:9, repeatGap:12, at:'wyvern', who:() => null, hen:false,
  cond:() => S.mortgage >= 500 && S.money >= 2500 && S.money >= S.mortgage / 2 && !F('bankFailed'),
  title:'The Back Parlour',
  text:() => `Mr Tidmarsh has desired that you will step into the back parlour of the bank; where there is a fire, a decanter, and your own account, copied fair upon one sheet.

Upon the left of the sheet stands the mortgage, ${fmt(S.mortgage)}, for which you pay ${F('cheapCredit') ? 'four' : 'five'} per cent at Lady Day and at Michaelmas. Upon the right stands your balance in his house, ${fmt(S.money)}, for which he pays you nothing; and between the two he has drawn a line, lightly, in pencil.

“I am a banker, sir, and it is not for me to complain of it. But I was your uncle’s banker; and he would have had my ears.”`,
  choices:[
    {t:() => offNow() >= S.mortgage ? 'Pay off the whole mortgage upon the spot.' : `Pay off ${fmt(offNow())} of it upon the spot.`, note:() => fmt(offNow()) + '. ' + fmt(Math.round(offNow() * (F('cheapCredit') ? 4 : 5) / 100)) + ' a year the less in interest', go:() => { const x = offNow(), all = x >= S.mortgage; S.mortgage -= x; S.money -= x; fl('balanceSaid');
      return `The draft is written at his desk, and with his pen; and the clerk, being called in, carries ${fmt(x)} from the right of the sheet to the left, where it goes out against ${all ? 'the whole of the mortgage' : 'so much of the mortgage'}.

${all ? `The deeds of Hatherley are brought up from the iron chest in their tin box, and set upon the table between you. Mr Tidmarsh, having had the keeping of them longer than he has had his wife, turns the box once round before he lets it go.` : `Mr Tidmarsh blots the entry himself. He observes, in filling your glass, that there are not three gentlemen in the county who have been asked into this room to be told that they have too much money in it.`}`; }},
    {t:() => `Pay off ${fmt(five(offNow() / 2))}, and keep the rest by you.`, note:() => fmt(five(offNow()) / 2), if:() => offNow() >= 1000, go:() => { const x = five(offNow() / 2); S.mortgage -= x; S.money -= x; fl('balanceSaid');
      return `“The half, then.” The clerk carries ${fmt(x)} across the sheet; and Mr Tidmarsh, who has rubbed out his pencil line, draws it again lower down.

He sees you to the street door, which he does for depositors; and he hopes, upon the step, that he may have the pleasure of drawing it lower still.`; }},
    {t:'Tell him that you have a use for it.', go:() => { fl('balanceSaid');
      return `“Then I have said my say, sir.”

He folds the sheet in three, and gives it you to carry home. As you go out through the shop, the clerk who weighs the guineas looks up from his scales; and he is still looking when you have your foot in the stirrup.`; }}
  ]});

/* ---------- three cousins ---------- */
const cousinAsk = () => Math.max(40, five(0.05 * Math.max(0, S.money)));
const COUSINS = [
  { id:'cousin-ring', title:'A Letter from Marlborough',
    x:() => `There is a letter upon the hall table with the Marlborough mark, in a hand that you have not seen since your uncle’s will was read.

“Marlborough, Tuesday.

Dear Cousin, It is said in this town, by a person who had it of Mr Tidmarsh’s clerk, that Hatherley does better in your hands than ever it did in my uncle’s; and I am sure that nobody can be gladder of it than one who has nothing out of that house but a ring, which she is not able to wear, my uncle’s finger having been so much larger than her own.

My son Barnaby, who was named for him, and has never had sixpence by it, is sixteen. Mr Hillier the apothecary will take him for seven years; but he must have ${pounds(cousinAsk())} with him, paid down, and I have not the half of it in the world.

I ask it as a loan, and I do not know when I shall pay it. Your affectionate cousin, Honor Vizard.”`,
    a:() => `The draft goes to Marlborough by return of post. Barnaby Vizard is bound in June; and at Christmas there comes by the carrier a gallipot, tied down with bladder, and a label in a boy’s round hand: “For Chilblains. Made by Me.”`,
    b:() => `You send the half, and recommend that Mr Hillier be asked to wait for the remainder. Mr Hillier waits. Mrs Vizard writes one line of thanks, upon half a sheet; and the ring, as you afterwards hear from Mr Spurling, is in the window of a silversmith at Devizes, among the spoons.`,
    c:() => `You write that the estate is not what Marlborough supposes it. The answer is from Mr Hillier, who begs to know, as a man of business, whether the family is to be considered as declining to treat; and Barnaby Vizard goes to a linen-draper at Calne, who asks only twenty.` },
  { id:'cousin-box', title:'A Letter from Bath',
    x:() => `The post brings a letter from Bath, charged double, and sealed with a crest to which the writer has no right that you ever heard of.

“Bath, at the White Hart, Friday.

My dear ${S.sur}, You will have heard that I am a ruined man, since I hear from every quarter that you are a made one; and it is only between two such persons that a letter of this kind can pass with any decency.

I have accepted a bill for a friend, who is gone to the Isle of Man. It falls due upon the first of the month, for ${pounds(cousinAsk())}; and the holder of it, who is a corn-chandler, tells me in the plainest manner that he will have either the money or my person. I have offered him our uncle’s snuff-box. He has had it weighed.

A draft by return will find, and very much oblige, your faithful cousin, Philip Stiles.”`,
    a:() => `The draft goes down by the Friday mail, and is acknowledged in three lines from the Pump Room. The corn-chandler has his money. Your cousin has the snuff-box still; and he is seen with it that winter at the Lower Rooms, where he offers it, open, to a widow from Jamaica.`,
    b:() => `You send the half. The corn-chandler takes it upon account, and takes the snuff-box for the rest; and your cousin writes from the White Hart that he would not for the world have it thought, at Hatherley, that he was ever so pressed as to part with a legacy.`,
    c:() => `You write that you accept no bills, and pay none. The next letter is dated from the Fleet, where he has a room upon the Master’s side at a guinea a week, and has found, he says, a very gentlemanlike set; and it is charged, like the first, double.` },
  { id:'cousin-crayon', title:'A Letter from Speenhamland',
    x:() => `The letter is from Speenhamland, and has come by a carrier’s boy to save the postage; so that Mrs Bunce has given him bread and cheese, and he is eating it in the yard while you read.

“Speenhamland, Monday.

Dear Sir, I should not write if the roof had waited. I have kept school in this house eleven years, for the daughters of tradesmen, at sixteen guineas, with washing; and I have never in that time owed any person a shilling, nor asked a favour of my family, of whose prosperity I hear, I assure you, with sincere pleasure.

The slater puts the whole at ${pounds(cousinAsk())}. Until it is done the young ladies learn the use of the globes in the kitchen, the rain coming in upon Asia; and two have been taken away.

My uncle’s likeness hangs in the parlour, where the parents wait. It is thought very like. I am, Sir, your obedient cousin, Lydia Garth.”`,
    a:() => `The boy carries the draft back in his hat. The slater is upon the roof within the week; and in the autumn there come to the Hall, by the same boy, six pocket-handkerchiefs, hemmed by the first class, and marked in the corner with the rooks, of which no two are of a size.`,
    b:() => `You send the half; and Miss Garth, having laid it out upon the side of the roof that is over the schoolroom, moves her own bed into the kitchen. She writes that she is perfectly dry, and much obliged; and the letter is paid.`,
    c:() => `You write that the calls upon the estate are heavy. The boy takes the letter back with the rind of the cheese in his pocket. Miss Garth does not write again; and it is from Mr Spurling that you learn, at Lady Day, that a likeness of the late Mr ${S.sur}, in crayons, has been sold at Newbury, in its frame, for the price of four hundred slates.` }
];
const cousinNow = () => drawPiece(COUSINS, 'cousin', 'cousin-ring');
ev({ id:'cousinWrites', from:1797, to:1815, get weight(){ return S ? 2 + Math.min(6, Math.floor(lying() / 1500)) : 2; }, repeatGap:9, at:'hall', who:() => null, hen:false,
  cond:() => lying() >= 2500 && COUSINS.some(p => (S.did || {})[p.id] === undefined),
  get title(){ return cousinNow().title; },
  text:() => cousinNow().x(),
  choices:[
    {t:'Send the whole by return of post.', note:() => fmt(cousinAsk()), go:() => { const t = cousinNow().a(); add({money:-cousinAsk(), family:2, standing:1}); return t; }},
    {t:'Send the half, with your advice.', note:() => fmt(five(cousinAsk()) / 2), go:() => { const t = cousinNow().b(); add({money:-five(cousinAsk() / 2)}); return t; }},
    {t:'Write that the estate is not so rich as it is said to be.', go:() => { const t = cousinNow().c(); add({family:-2, standing:-1 - Math.min(2, subKnown())}); return t; }}
  ]});

/* ---------- Henrietta has seen the ledger ---------- */
const stepUp = () => { const i = estIdx(), row = i < 3 && typeof householdList === 'function' ? householdList().establishment.find(e => e.id === EST[i + 1].id) : null; return row && row.can ? row : null; };
const giftNow = () => Math.max(60, five(0.04 * Math.max(0, S.money)));
ev({ id:'bankBook', from:1796, to:1815, weight:10, repeatGap:10, at:'hall', who:() => 'henrietta', cut:() => 'henrietta',
  cond:() => !F('henriettaAway') && !!stepUp() && ((estIdx() === 1 && lying() >= 3000) || (estIdx() === 2 && lying() >= 9000)),
  title:'The Letter M',
  text:() => { const i = estIdx(), more = estCost(i + 1, S.year) - estCost(i, S.year);
    return `Henrietta has been to Wyvern for ribbon; and she comes home without any, having sat a quarter of an hour in Mr Tidmarsh’s shop while the clerk, who had the great ledger open before him at the letter ${S.sur.charAt(0)}, was called away to weigh a guinea.

She says nothing of it at dinner. After dinner she brings her work into the library, which she has not done since the spring; and she lays upon the corner of your desk a list, in pencil.

${i === 1 ? `“A butler, ${S.name.split(' ')[0]}. A second footman. Carriage horses that are a pair. And two courses, when the Lovedays dine.”` : `“A French cook, ${S.name.split(' ')[0]}. Wax in the passages. And livery for eleven; I have counted them.”`}

It is the footing which Wyvern calls ${EST[i + 1].name}; and by her reckoning, which she has cast twice, it comes to ${fmt(more)} a year above what is spent.`; },
  choices:[
    {t:'Let her have the whole list.', note:() => { const i = estIdx(); return fmt(EST_SETUP[i + 1]) + ' to set up, and ' + fmt(estCost(i + 1, S.year) - estCost(i, S.year)) + ' a year more'; }, go:() => { const i = estIdx(), up = i === 1; (typeof setEstablishmentPlain === 'function' ? setEstablishmentPlain : setEstablishment)(EST[i + 1].id);   /* the plain one: this paper is the paper, and wants no second struck over it */ reg('henrietta', 1, 'You let her keep the house as the purse allowed');
      return up ? `“Very well.”

She takes the list back, and writes upon the foot of it, before she is out of the room, the name of a butler; who, it appears, has been these six weeks out of a place at Newbury, and has known it.`
        : `“Very well.”

The cook comes down from London by the coach, inside, with his own knives. He is called Monsieur Achille; he is from Jersey; and upon the first Sunday he sends up, between the fish and the mutton, a dish that Mr Loveday takes for a pudding.`; }},
    {t:() => `Give her ${fmt(giftNow())} for the drawing-room, and keep the table as it is.`, note:() => fmt(giftNow()), go:() => { add({money:-giftNow(), family:3});
      return `She has the draft in her work-bag before you have sanded it.

The drawing-room is hung with a paper of birds, from London. There are new curtains to the three windows; the old ones go to the housekeeper’s room; and the list, which was left upon your desk, is found there a month afterwards, with a line drawn through the footman and nothing else.`; }},
    {t:'Tell her that the ledger is Mr Tidmarsh’s business, and yours.', go:() => { add({family:-3}); reg('henrietta', -1, 'You kept a plain house upon a full purse');
      return `“Certainly.”

She takes up the list, folds it, and puts it in the fire; and she sits out the evening with her work, at the far side of the lamp. On Thursday, the Lovedays dining, there is one course. She helps Mrs Loveday to the mutton twice, and tells her each time that it is all there is.`; }}
  ]});
