/* London papers. Whatever is bought or signed in town holds up a paper and a plate upon the day, as the twelve ventures and the two honours do
   (ventpapers.js, honours.js): the four things had in the City, the five had at the west end, and the annuity sold or bought back at the office.
   No sum or flag of the lots themselves is altered here. Plates: art/ventures/<id>.jpg for the four, art/london/<id>.jpg for the rest. */
VENT_PAPERS.funds = { title:'In the Rotunda',
  text:() => `The Three per Cents are not bought at the Bank, but in it; for the brokers have had the use of the Rotunda since before your father was born, and stand there under the dome from eleven till three, every man of them calling a price, and no two the same price together. Mr Tidmarsh’s London correspondent finds you among them a little person named Pim, with a pencil behind his ear, who goes away into the noise with your draft, and comes out of it again in four minutes.

“Done, sir, and done well. They are an eighth dearer already.”

You are walked through to the Consols office, where a clerk turns a book round upon the counter, and puts his finger to the place; and when you have signed there, between a widow of Clapham and the trustees of a turnpike, the nation is your debtor, and will pay you for the loan in January and in July.` };

VENT_PAPERS.gaslight = { title:'The Chartered Company',
  text:() => `The office of the Gas Light and Coke Company is in Pall Mall, up one pair of stairs; and the stairs are lit, at two in the afternoon, by a flame without a wick, which stands upon the end of a brass pipe, and which the clerk begs you will not blow out.

He has the charter in a tin box, and shows you the Great Seal; he has a plan of Westminster, with the mains drawn upon it in red, from the works in Peter Street to the Parliament House; and he has a list of proprietors, in which you look for a name you know, and find a bishop.

You pay five hundred pounds for ten shares. The street outside is up for sixty yards, with an iron pipe lying beside the trench; and an old woman who sells apples at the corner of St James’s Square tells you, without being asked, that it has killed every tree in the square.` };

VENT_PAPERS.brazil = { title:'At the Jerusalem',
  text:() => `The Jerusalem Coffee-house is in Cowper’s Court, Cornhill, and is so full at one o’clock of captains, supercargoes, and gentlemen who have a cousin at Madras, that a stranger is a quarter of an hour in getting from the door to the bar. Mr Quill has the box under the window. He rises before you have been named to him; and he has your hand in both of his before you have said what county you are of.

“Berkshire! We have not three proprietors in Berkshire, sir; and I had said to the Directors, no later than Tuesday, that Berkshire was wanted.”

Ten shares are seven hundred pounds at the price of the day. Mr Quill writes the transfer himself, with a gold pen; a waiter witnesses it, and appears to have witnessed others; and you are shown, upon the wall behind the box, a chart of the coast of Brazil, in which the port of Rio is marked with a wafer.` };

VENT_PAPERS.hamburg = { title:'For the Elbe',
  text:() => `Your share of the cargo is a twelfth, and is bought in a counting-house upon the Welsh Back at Bristol, of Messrs Daubeny and Pope, who have the brig Ann lying at the quay with her hatches off. There go into her, while you stand by, sixty hogsheads of Jamaica sugar, coffee in bags, and Manchester cottons in bales sewn up in oilcloth; and the supercargo, who was nine years in a house at Altona before the French came, checks every package twice against the manifest.

Six hundred pounds is your part, and you pay it by a draft at sight.

There are, between the Ann and the drawbridge, nine vessels loading. You ask the wharfinger where they are bound; and he tells you that seven are for the Elbe, and that the other two have not yet made up their minds.` };

const TOWN_PAPERS = {
  chariot:{ title:'Yellow, with the Arms',
    text:() => `Mr Hatchett’s shop in Long Acre is a hundred and twenty feet deep, and has in it this morning nine carriages without wheels, four wheels without a carriage, and a duke’s coach, which is in for a new lining. ${hh('Henrietta chooses the yellow', 'The yellow is chosen by a letter from Bath')}; you choose the springs, upon the foreman’s assurance that there are no others; and the herald painter, who is sent for from the back, asks to have the arms in writing, having once put a baronet’s hand upon a brewer.

A hundred and ninety pounds is the price, with the lamps, and without the hammer-cloth.

It is to be eight weeks. The foreman writes the day in a book, and is observed to write it in pencil.` },
  portraits:{ title:'Fifty Inches by Forty',
    text:() => `${beechey()} paints in Harley Street, in a room with one window and that to the north, and he paints standing. You sit five mornings in the brown coat, with your hand upon a book which is not yours; ${hh('Henrietta sits five afternoons beside a harp', 'Henrietta is taken from a miniature sent up from Bath, and is set beside a harp')}, which is ${beechey().replace(' Beechey', '').replace('Mr', 'Mr Beechey')}’s, and which has been played upon in that room, he says, by nobody since he took it with the lease.

He does not talk of likeness. He talks of the Queen, whom he has painted, and of the Princesses, whom he has painted oftener; and upon the fifth morning he steps back, shuts one eye, and asks whether you keep a dog.

The two canvases come down by the wagon within the month, in one case, at a hundred and thirty pounds, frames included.` },
  townhouse:{ title:'Upper Brook Street',
    text:() => `The house is the fourth from the Park, upon the north side, and is three windows wide. Mr Christie’s clerk goes before you with the keys; and as he opens each door he names the room, there being no other way of knowing the dining-parlour from the library, since both have been stripped to the bell-pulls by the outgoing tenant, who was a nabob.

${hh(`Henrietta goes up to the drawing-room floor, and stands at the middle window, from which there may be seen, by a person who leans a little, one corner of Grosvenor Square. She does not lean. She asks the clerk who lives opposite; and upon his answering that it is a Dowager Countess, sits down upon the only chair.`, `From the middle window of the drawing-room floor there may be seen, by a person who leans a little, one corner of Grosvenor Square; and the clerk, being asked who lives opposite, answers that it is a Dowager Countess. You write both particulars to Bath by that night’s post.`)}

The lease has nineteen years to run. Nine hundred pounds is paid for it at Mr Christie’s the same afternoon, and the name is sent to the engraver for the cards.` },
  operabox:{ title:'Second Tier, Six Chairs',
    text:() => `The box is upon the second tier at the King’s Theatre, the ninth from the stage, and is had of Mr Ebers the bookseller in Bond Street, for two hundred guineas, with an ivory ticket that admits six. It has six chairs, a looking-glass, and a curtain; and it commands the whole of the opposite tier, and about a third part of the stage.

${hh('Upon the first Saturday Henrietta has counted, before the overture is done, four duchesses, the Portuguese Minister, and Mrs Tamworth’s sister, who is in the pit.', 'Upon the first Saturday you count, for Henrietta’s information at Bath, four duchesses, the Portuguese Minister, and Mrs Tamworth’s sister, who is in the pit.')} The opera is by Signor Paisiello. A lady sings for some time in a grotto; and you are woken, at the falling of the curtain, by the footmen calling the carriages.` },
  presentation:{ title:'Three Feathers',
    text:() => `The hoop is four feet and a half across, and will go into no carriage; so that Kitty is carried to St James’s in a chair, with the roof put back for the feathers, and ${hh('Henrietta', 'Mrs Tamworth')} follows in another. They are two hours upon the stairs. A general’s lady treads upon the train at the first landing, and a page at the second; and in the ante-room a girl from Shropshire, who has stood since noon, is taken out by a window.

The Lord Chamberlain reads the card. Kitty goes forward the eleven steps which she has practised in the gallery at home with a tablecloth pinned to her shoulders, and goes down; the Queen says that it is a warm day, and gives her hand; and Kitty, coming up again with nobody to help her, goes out backward, as she was taught, with the train over her arm, past the whole Royal Family, and does not touch one of them.

The gown was two hundred and sixty pounds, with the lappets. It is put away that night in silver paper.` },
  annuity:{ title:'A Good Life',
    text:() => `The office is in New Bridge Street, Blackfriars; and it will give seven hundred pounds for a hundred a year upon your life, provided that the life be one which its surgeon can recommend. You are accordingly shown into a back room, and desired to take off your coat.

The surgeon, who is a young man with cold hands, lays his ear to your chest, looks at your tongue, presses you under the ribs, and asks at what age your father died, and of what; whether you hunt; and how much port is drunk at your table, by yourself. He writes for some time.

“A good life, sir. Sixty-eight, I should say; or seventy, if you will give up the port.”

The clerk, who has waited with his pen in the air, fills in the deed upon hearing it. You are to pay the office a hundred pounds upon every Lady Day that you live to see; and it has, by its surgeon’s reckoning, bought a great many of them for seven hundred.` },
  redeem:{ title:'The Seals Cut Off',
    text:() => `The office does not part willingly with a good life; and having given seven hundred pounds for the deed, it asks eight to give it up. The clerk counts your draft as though it were coin; goes to an iron chest; and comes back with the parchment, which he lays upon the desk, and holds flat with his left hand.

He cuts the seals off with a pair of scissors, yours first and then the office’s, and drops them into a drawer in which there are a good many others.

“You are your own man again, sir, to that amount.”

The surgeon is upon the stairs as you go down. He looks at you with some attention, and wishes you your health.` }
};
function townPaperPlain(id, cost){ const p = TOWN_PAPERS[id]; if (!p) return; const text = p.text();
  if (typeof document === 'undefined' || typeof printHTML !== 'function') return;
  if (!S.plates) S.plates = [];
  const src = artURL('london/' + id) ? 'london/' + id : placeCut('london');
  S.plates.push({key:'town:' + id + ':' + S.t + ':' + S.plates.length, title:p.title, src, did:(S.journal[0] || {}).did || '', pub:quarterDay(), say:sayOf(text)}); save();
  VENTUP = {text, n:S.plates.length, cost:cost || 0}; showVentPaper(); }
const beginSocietyTown = beginSociety;
beginSociety = function(id){ const ok = beginSocietyTown(id); if (ok && TOWN_PAPERS[id]) townPaper(id, SOCIETY[id].cost); return ok; };
const takeCreditTown = takeCredit;
let REPAID = 500; /* what the last draft upon the mortgage came to: five hundred, or whatever less was left owing */
takeCredit = function(id){ const owed = S.mortgage, told = !!(S.shown || {}).clear, ok = takeCreditTown(id); if (ok && id === 'repay') REPAID = owed - S.mortgage;
  /* the draft that clears the land has a paper of its own (clearWatch, below), and the common one is kept for another day */
  if (ok && id === 'repay' && !S.mortgage && !told) { clearWatch(true); return ok; }
  if (ok && TOWN_PAPERS[id]) townPaper(id, id === 'redeem' ? 800 : id === 'repay' ? REPAID : 0); return ok; };

/* ---------- the county, the house, the bank and the land ---------- */
/* Whatever else the purse is opened for holds up a paper likewise. Where the game had words for the thing already (the household raised or reduced,
   a notice to quit, a lot sold or given up) those words are held up as they stand; the rest are written here. Plates: art/spend/<id>.jpg.
   Borrowing and repaying are done five hundred pounds at a time, and often several times together: one paper serves them both, and is shown once in a game. */
const buyers = ['a Mr Jephson, who was a factor in the Baltic trade', 'a Mr Oldacre, who had the contract for the biscuit at Portsmouth', 'a Mr Sim, who was nineteen years at Madras'];
Object.assign(TOWN_PAPERS, {
  cup:{ title:'Silver Gilt, with a Cover',
    text:() => `The cup is had of Mr Rundell upon Ludgate Hill, by a letter and a drawing; and it comes down in a deal box filled with bran, of silver gilt, with two handles, a cover, a horse upon the cover, and your name round the foot in letters which the stewards at Newbury are a full minute in finding.

It is run for upon the second day, in heats of two miles, by five horses, of which three belong to one gentleman. He wins it. He is a brewer at Reading, who came into the county in the year ’89; and he receives the cup from your hand upon the stand, before the whole course, with a bow which is thought by those nearest to be sufficient.

The clerk of the course takes occasion to mention, as you go down the steps, that the cup is in the bills for next August.` },
  harriers:{ title:'Twenty Couple',
    text:() => `The hounds come from a gentleman in Wiltshire who is giving up, at fifteen guineas the couple, and are walked the thirty miles by their own huntsman, a spare man in a green coat named Tarrant, who comes with them at twenty-five pounds a year and his cottage. They are in the new kennels at the home farm by dusk, twenty couple, of the old southern blood crossed with the beagle, blue-mottled, and not one of them above nineteen inches.

Tarrant boils the first copper of oatmeal that night, with a horse in it which he has bought of the Wyvern knacker for nine shillings.

They are taken out upon the Thursday. A hare is found in Mr Hartopp’s turnips at ten; she runs a ring of two miles by the Down, and across forty acres of Mr Hartopp’s young wheat; and she is killed at twenty minutes past eleven in Mr Hartopp’s rick-yard, with Mr Hartopp looking on from the gate.` },
  mortgage:{ title:'Five Hundred upon the Land',
    text:() => { const owing = S.mortgage > 500; /* the deeds lie at Wyvern already while anything is owing upon them */
      return `Mr Spurling has a client at Reading, a maltster’s widow, with five hundred pounds which she will not trust to the Funds; and she is willing to lay it out upon land at five per cent., provided that the land be within a ride of her own door.

${owing ? 'The deeds lie at Wyvern already, forty-one skins of them, the eldest in Latin, in a tin box with your name upon the lid.' : 'The deeds are fetched from the muniment chest in the steward’s room, forty-one skins of them, the eldest in Latin, and are carried over to Wyvern in a clothes-basket.'} Mr Spurling reads the abstract aloud; you sign in two places, and put your finger upon two wafers; and the widow’s money is paid across his table in notes of Tidmarsh’s bank.

${owing ? 'The tin box is locked again, and put back upon its shelf. The deeds are to lie in it until she is paid.' : 'The basket comes home empty. The deeds are to lie at Wyvern, in a tin box with your name upon the lid, until she is paid.'}`; } },
  repay:{ title:'Written upon the Deed',
    text:() => `You ride into Wyvern with a draft upon Tidmarsh’s for ${pounds(REPAID)}, and are shown up to Mr Spurling, who has the mortgage deed out upon the table before you are well seated, having heard of the draft, it would appear, from Mr Tidmarsh.

He turns the skin over, and writes upon the back of it, under three such entries in his father’s hand which concern your uncle, that so much of the principal within mentioned was this day received. The clerk witnesses it. Mr Spurling sands it, and lets you read it; and he observes, as he folds the skin, that it is a species of writing in which he has had very little practice.${S.mortgage ? '' : `

The clothes-basket goes over to Wyvern upon the Saturday, and comes home full.`}` },
  timber:{ title:'Two Hundred Oaks',
    text:() => `Mr Blandy, timber merchant, of Reading, walks Hanger Wood for the whole of one morning with a scribing iron and a boy, and says nothing in it; but he lays his hand upon a good many trees, as a man does upon a horse, and the boy, wherever the hand has been, takes off a square of bark with a hatchet.

He bids at the gate. The price is for the oaks as they stand, to be felled by his own men, barked for the tanners at Wantage, and drawn out by the green ride before it is soft; and it is paid in a draft upon a London house, which Mr Tidmarsh looks at upon both sides, and accepts.

The sawyers have their pit dug by Thursday. From the terrace, where your great-grandfather set a seat that he might watch them grow, the first can be heard to fall a little after seven.` },
  buyfarm:{ title:'In the Long Room at the George',
    text:x => { const f = x.f, p = pro(f); return `${f.name} is sold at the George at Wyvern, in the long room, at two in the afternoon, by Mr Skinner the auctioneer; who reads the particulars from a table, describes ${f.acres} acres, of which eleven lie upon the far side of a road, as within a ring fence, and declares, with his eye upon you, that a gentleman whose land marches with a lot has never yet been known to see it go to a stranger.

There is against you an attorney from Newbury, bidding for a client whom he will not name. He leaves off at ${fmt(x.price - 50)}; and the hammer comes down upon your nod at ${fmt(x.price)}${x.borrowed ? `, of which ${fmt(x.borrowed)} is to be found upon mortgage` : ''}.

${f.tenant}, who has stood at the back of the room throughout with ${p.his} hat on, comes forward when the company is gone down; says that ${p.he} supposes the rent will be looked into; and is told by ${steward()}, before you can answer, that everything will be looked into.`; } },
  sellfarm:{ title:'A Line in the Rent Book',
    text:x => { const f = x.f, p = pro(f), st = steward(); return `The particulars of ${f.name} are printed at Wyvern upon a half-sheet, and are in the window of the George, and upon the door of the corn market, ${x.tenant ? `before ${f.tenant} has been told; ${st}, who had undertaken to tell ${p.him} upon the Monday, rides down upon the Thursday` : 'within the week'}.

It is bought by private contract, for ${fmt(x.price)}, by ${buyers[x.n % buyers.length]}, and who has been two years looking for land that he could see from a road. He comes over it once in a post-chaise, with a surveyor; asks whether the rooks go with it; and signs.

${x.edmund ? 'Edmund signs after him, the land being in the settlement, and says nothing while he does it. ' : ''}${st} rules a line in the rent book under ${f.name}, and writes against it the word Sold; and at the next audit dinner there is a chair fewer.`; } }
});
function holdUp(title, text, src, cost){ if (!text || typeof document === 'undefined' || typeof printHTML !== 'function') return;
  if (!S.plates) S.plates = [];
  S.plates.push({key:'paid:' + S.t + ':' + S.plates.length, title, src, did:(S.journal[0] || {}).did || '', pub:quarterDay(), say:''}); save();
  if (VENTUP && VENTUP.clear) LOTUP.unshift(VENTUP);   /* a farm sold may clear the land: the sale is read first, and the clear estate after it */
  VENTUP = {text, n:S.plates.length, cost:cost || 0}; showVentPaper(); }
const onPage = () => typeof document !== 'undefined' && typeof artURL === 'function' && typeof placeCut === 'function';
const spendCut = (id, place) => !onPage() ? '' : artURL('spend/' + id) ? 'spend/' + id : placeCut(place || 'hall');
/* the county's two lots, and the three matters of credit */
function townPaper(id, cost){ const p = TOWN_PAPERS[id]; if (!p || !onPage()) return;
  /* borrowing upon the land and paying it off: one paper between them, held up the first time either is done, and never after */
  if (id === 'mortgage' || id === 'repay') { S.shown = S.shown || {}; if (S.shown.loan) return; S.shown.loan = 1; }
  if (artURL('london/' + id)) return townPaperPlain(id, cost);
  holdUp(p.title, bankSay(p.text()), spendCut(id, id === 'timber' ? 'hanger' : 'wyvern'), cost); }
/* ---------- the land clear ---------- */
/* Hardly an estate in the county had nothing charged upon it, and the squire who pays off the last of his mortgage is a wonder. The paper is held up the moment it is done,
   by whatever road the money went: a draft at Wyvern, a farm sold, prize money, a call from the lender. It is no paper of the quarter and takes no place from one (pacing.js never hears of it);
   it is shown once in a game. S.shown.owed remembers that something was owing, and whether to the Castle (2), since the flag is taken off before the page is drawn again.
   A debt paid in the answer to a paper, or upon quarter day, waits until that paper or the ledger has been read. */
const CLEAR = { title:'A Clear Estate',
  text:castle => `${castle ? `The last of the principal is paid at the Castle, into the hands of his lordship’s agent, who writes a receipt for it readily enough; but as nobody there had looked to be asked for the deeds of Hatherley again, it is an hour and ten minutes before the tin box is found, in the gun-room, under four years of the Racing Calendar.` : `The last of the principal is paid across Mr Spurling’s table, and the receipt for it written upon the back of the deed; and Mr Spurling, who had the charging of Hatherley from his father, and who knows of one reason only for which a gentleman takes up his mortgage, does not sit down again, but stands with his hand flat upon the lid of the tin box.

“And to which gentleman at Newbury, sir, am I to send the deeds?”

“To Hatherley.”

Mr Spurling sits down.`}

It is known at the George by market day; and as no company at an ordinary was ever yet brought to believe that a debt upon land had been paid out of the rents of it, this one has settled before the cloth is drawn that an aunt is dead at Bath, and before the punch is out that the Hall is to be let, and the family to live in lodgings at Cheltenham. Three tradesmen of Wyvern send in their accounts within the week.

Lord Cullerne, whose own estates carry ninety thousand pounds, and whose father’s carried sixty, has it from his agent at breakfast.

“Paid? What, the whole of it? Ain’t he well?”

Mr Tidmarsh drives out from Wyvern upon the Tuesday in a hired chaise; drinks one glass of your Madeira; says that ${typeof moneyTight === 'function' && moneyTight(S.year) ? 'money is very scarce, but that for an old friend of the house a little might always be found' : 'money was never so plentiful, nor land so good a security'}; and leaves upon the hall table, under his card, a bond of the bank’s, filled up in every part but the sum.` };
function clearWatch(now){ if (!S || S.dead || S.phase === 'end') return; const sh = S.shown = S.shown || {};
  if (S.mortgage > 0) { sh.owed = F('castleDebt') ? 2 : 1; return; }
  if (!sh.owed || sh.clear || !onPage() || typeof printHTML !== 'function') return;
  if (!now && /^(ledger|event|outcome)$/.test(S.phase)) return;
  sh.clear = 1; if (!S.plates) S.plates = [];
  S.plates.push({key:'clear:' + S.t, title:CLEAR.title, src:sh.owed === 2 ? placeCut('castle') : spendCut('clear', 'wyvern'), did:'Paid off the last of the mortgage', pub:quarterDay(), say:''}); save();
  LOTUP.push({text:bankSay(CLEAR.text(sh.owed === 2)), n:S.plates.length, cost:0, clear:true}); if (!VENTUP) nextLotPaper(); }
/* the household raised or reduced: the words it had already */
const setEstablishmentPlain = setEstablishment;
setEstablishment = function(id){ const was = estIdx(), ok = setEstablishmentPlain(id); if (!ok || !onPage()) return ok; const now = estIdx(), e = EST[now];
  holdUp(e.name.replace(/^a /, 'A '), S.notes[S.notes.length - 1], artURL('spend/' + e.id) ? 'spend/' + e.id : now < was ? 'spend/retrenched' : placeCut('hall'), now > was ? EST_SETUP[now] : 0); S.notes.pop(); return ok; };
/* a notice to quit */
const evictTenantPlain = evictTenant;
evictTenant = function(id, quiet){ const f = farm(id), name = f && f.name, paid = f ? evictCost(id).buy || 0 : 0, said = evictTenantPlain(id, quiet); if (said && !quiet && typeof said === 'string') holdUp('Notice to Quit at ' + name, said, spendCut('evict', 'hall'), paid); return said; };
/* land bought and sold */
const buyFarmPlain = buyFarm;
buyFarm = function(id){ const x = farmsForSale().find(r => r.id === id), ok = buyFarmPlain(id); if (ok && x) holdUp(TOWN_PAPERS.buyfarm.title, bankSay(TOWN_PAPERS.buyfarm.text({f:farm(id), price:x.price, borrowed:x.borrowed})), spendCut('buyfarm', 'wyvern'), x.purse); return ok; };
const sellFarmPlain = sellFarm;
sellFarm = function(id){ const f0 = farm(id), st = f0 && sellState(id), x = f0 && {f:Object.assign({}, f0), price:st.sellPrice, tenant:!f0.void && !!f0.tenant, edmund:!f0.own && !F('edmundDead') && ['navy', 'army', 'prisoner'].indexOf(edmundAt()) < 0, n:S.soldN || 0}, ok = sellFarmPlain(id);
  if (ok && x) { S.soldN = x.n + 1; holdUp(TOWN_PAPERS.sellfarm.title, bankSay(TOWN_PAPERS.sellfarm.text(x)), spendCut('sellfarm', 'wyvern'), 0); } return ok; };
/* a lot sold or given up: what was said of it */
const endSocietyPlain = endSociety, endVenturePlain = endVenture;
const endSaid = label => { const d = (S.journal[0] || {}).did || ''; return d.indexOf(label + '. ') === 0 ? d.slice(label.length + 2) : ''; };
endSociety = function(id){ const d = SOCIETY[id], label = d && d.endLabel, ok = endSocietyPlain(id); if (ok && label && onPage()) holdUp(d.name, endSaid(label), ['london/', 'dogs/', 'honours/', 'spend/'].map(k => k + id).find(artURL) || placeCut('hall'), 0); return ok; };
endVenture = function(id){ const d = VENTURES[id], label = d && d.endLabel, ok = endVenturePlain(id); if (ok && label && onPage()) holdUp(d.name, endSaid(label), artURL('ventures/' + id) ? 'ventures/' + id : placeCut(typeof ventAt === 'function' ? ventAt(id) : 'hall'), 0); return ok; };
/* the Castle's letter, and the mortgage taken out of his lordship's hands: what was said there, held up. The copse and the manor have their own papers. */
if (typeof takeCastle === 'function') { const takeCastlePlain = takeCastle;
  takeCastle = function(id){ const x = (id === 'letter' || id === 'redeem') && onPage() ? castleList().lots.find(l => l.id === id) : null, ok = takeCastlePlain(id);
    if (ok && x && castle().said) holdUp(x.name, castle().said, placeCut('castle'), x.cost || 0); return ok; }; }
