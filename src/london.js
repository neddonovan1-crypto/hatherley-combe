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
    text:() => `Mr Beechey paints in Harley Street, in a room with one window and that to the north, and he paints standing. You sit five mornings in the brown coat, with your hand upon a book which is not yours; Henrietta sits five afternoons beside a harp, which is Mr Beechey’s, and which has been played upon in that room, he says, by nobody since he took it with the lease.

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
function townPaper(id, cost){ const p = TOWN_PAPERS[id]; if (!p) return; const text = p.text();
  if (typeof document === 'undefined' || typeof printHTML !== 'function') return;
  if (!S.plates) S.plates = [];
  const src = artURL('london/' + id) ? 'london/' + id : placeCut('london');
  S.plates.push({key:'town:' + id + ':' + S.t + ':' + S.plates.length, title:p.title, src, did:(S.journal[0] || {}).did || '', pub:quarterDay(), say:sayOf(text)}); save();
  VENTUP = {text, n:S.plates.length, cost:cost || 0}; showVentPaper(); }
const beginSocietyTown = beginSociety;
beginSociety = function(id){ const ok = beginSocietyTown(id); if (ok && TOWN_PAPERS[id]) townPaper(id, SOCIETY[id].cost); return ok; };
const takeCreditTown = takeCredit;
takeCredit = function(id){ const ok = takeCreditTown(id); if (ok && TOWN_PAPERS[id]) townPaper(id, id === 'redeem' ? 800 : 0); return ok; };
