/* Four ventures at the Hall, in the room of the Hatherley Spa, which is taken out of the book (30 Nov 2026).
   dovecote  the old pigeon-house in the stable yard, stocked again. Open from the first year.
   poppies   two acres of white poppy under the kitchen-garden wall, for opium. From 1797.
   pines     the fruit of the pinery sent to Mr Gunter in Berkeley Square. Wants the pinery built.
   sauce     Mrs Bunce's fish sauce, put up in bottles for the Strand. From 1803; it takes, half takes or fails by luck, as the Spa did.
   Of record (from memory, and to be checked before any of it is leaned upon): the Society of Arts voted fifty guineas to Mr John Ball, of Williton in Somerset,
   for English opium in 1796, and the same to Mr Thomas Jones in 1800, who had the heads scored in the evening by boys and scraped in the morning;
   Turkey opium at about a guinea the pound. Pigeon-houses of brick with a lantern, and a ladder turning upon a post (the potence); salt-cat set down for the birds;
   their dung used by tanners; the complaint of every agricultural writer of the time that they are fed by the neighbours. Pines raised upon tanner's bark,
   and bought in London at a guinea and upwards; Mr James Gunter, confectioner, at the Pot and Pine Apple in Berkeley Square.
   Cocks's Reading Sauce, first put up by James Cocks, fishmonger, of Reading, in 1802, with an orange label.
   Invented: Eli Wickens, M‘Nab, Mr Pettifer and his number in the Strand, Mr Gunter's letter and his prices, the Hatherley Sauce and all that goes into it,
   every sum, and that the Society ever heard of Hatherley. Mr Jessop is the apothecary of Wyvern, as elsewhere. Mrs Bunce does not speak. */

LATE.poppies = { when:() => S.year >= 1797,
  news:() => `The Society of Arts, in the Adelphi, has voted fifty guineas to a Mr Ball, of Somersetshire, for opium of his own growing, which the Faculty have tried, and find as good as the Turkey; and the same is promised to any other gentleman who shall send up a sample, with a certificate.` };
LATE.sauce = { when:() => S.year >= 1803,
  news:() => `Mr Cocks, the fishmonger in Reading, has put up a sauce of his wife’s making in half-pint bottles, with an orange label; and the London coach, which used to bring fish down to him, now carries sauce up.` };

Object.assign(VENTURES, {
  dovecote:{ fx:['+£32 a year', MINUS + ' Goodwill', '+£20 if sold'], risk:0, odds:{"well": 0.9, "dull": 0.1, "ill": 0}, effects:`About £32 a year at Michaelmas, in young birds and in dung. Goodwill falls when it is stocked, and may fall again in any spring. The birds sell for £20.`,
    name:'Stock the old pigeon-house', line:'An eight-sided house of brick in the stable yard, with six hundred holes, and nothing in them. A hundred pair of blue rocks are put in, and shut up for a month.', where:'The stable yard', cost:45,
    well:'They breed nine times in the year, and find their own living.', ill:'They find it within two miles of the house, upon other men’s seed.',
    begin:() => { add({goodwill:-2}); }, state:v => 'Stocked in ' + v.year,
    endLabel:'Sell the birds, and stop the holes', end:() => { S.money += 20; add({goodwill:1});
      return `The pigeons are taken in a net at the lantern, upon a wet night, and sold by the dozen for a shooting match at Reading, where they make £20. The holes are stopped with tiles; and the white owl, which has sat through the whole of it, is left where she was.`; }},
  poppies:{ fx:['+£34 in a dry summer', '+£6 in a wet one', '+£52 10s. and Standing, once, from the Society of Arts'], risk:1, odds:{"well": 0.75, "dull": 0.25, "ill": 0}, effects:`About £34 at Michaelmas after a dry summer, and £6 after a wet one, when there are only the heads to sell. The first dry summer brings the Society’s premium of fifty guineas, and Standing.`,
    name:'White poppies, for opium', line:'The two-acre paddock under the kitchen-garden wall is sown with the white poppy. The heads are cut round with a knife in July, and what runs out of them is gathered, dried, and sold as opium.', where:'The kitchen garden', cost:80,
    well:'The Turkey sort is a guinea the pound, and the Society of Arts gives fifty guineas to whoever will grow it at home.', ill:'It must stand a night upon the head; and it rains in July.', state:v => 'Sown every March since ' + v.year,
    endLabel:'Put the ground under cabbages', end:() => `The paddock under the garden wall is dug over, and planted with cabbages; and for two summers after there are white poppies among them.` },
  pines:{ fx:['+£95 a year', MINUS + '1 Standing', MINUS + ' Little in a year of blight', MINUS + '£40 if the fire goes out in a frost'], risk:1, odds:{"well": 0.8, "dull": 0.15, "ill": 0.05}, effects:`About £95 a year at Lady Day. £25 in a year when the bug is in the stove. A hard frost may kill every plant, and £40 buys more. Standing falls a little: it is known that you sell your fruit.`,
    name:'Pines for Mr Gunter', line:'A second pit is added to the pine stove, and filled. What the house does not eat goes up to the confectioner in Berkeley Square, by the night coach, at a guinea and a half the fruit.', where:'The kitchen garden', cost:150,
    no:() => F('pinery') ? '' : 'There is no pine stove at Hatherley. The pinery must first be built, which is among the works.',
    well:'Forty fruit ripen in the year, and the dining-room has never yet eaten four.', ill:'A pine is two years in coming, and wants a fire every night of them.',
    begin:() => { add({standing:-1}); }, state:v => 'Sent to Berkeley Square since ' + v.year,
    endLabel:'Keep the pines for the house', end:() => `Mr Gunter is written to, that there will be no more pines from Hatherley; and M‘Nab, having read the letter before it is sealed, cuts the next one himself, and carries it to the dining-room door.` },
  sauce:{ fx:['+£180 a year rising to £480, if the town takes to it', '+£40 a year if only the county does', MINUS + '£30 a year if nobody does', '+ What the name will fetch, if sold'], risk:3, odds:{"well": 0.3, "dull": 0.45, "ill": 0.25}, effects:`If London takes to it: £180 a year rising to £480. If only the county does: £40 a year. If nobody does: £30 a year lost until it is given up. The name and the copper sell for £900, £160 or £40, as it has answered.`,
    name:'The Hatherley Sauce', line:'Mrs Bunce’s fish sauce has stood upon the Hall sideboard these thirty years. It is put up in half-pint bottles, with a label, and sold by an oilman in the Strand at two shillings.', where:'The still-room', cost:550,
    well:'If the town takes to it, £180 a year rising to £480.', ill:'Nobody but Mrs Bunce knows what is in it, and she is sixty-four.',
    begin:v => { const r = Math.random(); v.fate = r < 0.3 ? 'hit' : r < 0.75 ? 'dull' : 'flop'; }, state:v => 'Bottled since ' + v.year,
    endLabel:'Sell the name and the copper', end:v => { const x = v.fate === 'hit' ? 900 : v.fate === 'dull' ? 160 : 40; S.money += x;
      return v.fate === 'hit' ? `Mr Pettifer gives £900 for the name, the label and the copper, and engages a cook of his own; so that the Hatherley Sauce is made henceforward in a cellar behind the Strand, from what he has been able to learn by tasting it.`
        : `The copper, the corks and eleven gross of empty bottles are sold at Wyvern for ${fmt(x)}; and the cruet with the silver label goes back to the sideboard.`; }}
});

VENT_PAPERS.dovecote = { title:'Six Hundred Holes',
  text:() => `The pigeon-house stands in the stable yard: an eight-sided tower of the old red brick, with a lantern upon the roof for the birds to go in at; and within, from the floor to the eaves, six hundred holes, the topmost of which are come at by a ladder hung from a beam, that travels round the wall at the push of a hand. Your uncle let it go. It has had no tenants these twenty years but jackdaws, and one white owl, who is suffered to remain.

A hundred pair of blue rocks come out from a dealer in Reading, in four hampers; and are shut up for a month with a trough of barley, and a lump of salt-cat, until they have learnt which house is their own. After that month they are to cost nothing. The young ones will go to the poulterer at Wyvern at five shillings the dozen; and what is shovelled from the floor, which a tanner sets above anything that comes out of a stable, is bespoke by the yard below the bridge at a shilling the bushel.

On the morning that the lantern is opened they go up over the stable clock in a body, turn twice about the church tower, and come down beyond it.

By ten o’clock Eli Wickens, who has eleven acres of his own beside the common, and sowed four of them with pease upon Monday, is at the yard gate, with a dead pigeon in one hand and a saucer in the other. He has opened the bird’s crop with his knife; and whatever was in it lies in the saucer, counted.

“Three-and-forty, sir. They be my pease, and that be your pigeon.”

He stays until the saucer has been looked into. He then picks the pease out of it, one at a time, and puts them back into his pocket to be sown again.` };

VENT_PAPERS.poppies = { title:'Two Acres of White Poppy',
  text:() => `Mr Jessop, the apothecary of Wyvern, has dealt in opium for six-and-twenty years, by the ounce, and has never until this summer seen any of it out of doors. He comes up to the paddock every evening at six, with the Transactions of the Society of Arts under his arm, open at Mr Ball’s letter; and he stands with it upon the gate.

“Once round the head, and no deeper than the rind!”

Two acres under the south wall, which were dug and dunged in February, and sown in March, are now breast high in white poppies, with the flower fallen, and a green head upon every stalk as big as a hen’s egg. Down the rows go twenty children of the parish, at threepence a day, each with three blades of a penknife set in a cork, which is drawn once about the head; upon which a white milk starts out along the cut, and stands there in drops.

At five in the morning, before the sun is over the wall, the same twenty go down again with a blunt knife and a gallipot. What was white is found brown, and as thick as treacle; and it is scraped off, a head at a time, carried to the apple-loft, and laid out upon plates in the shade.

This is done for five weeks. At the end of them Mr Jessop has the whole into his own scales, where it weighs nine pounds and a half; the Turkey sort being then two-and-twenty shillings the pound at Apothecaries’ Hall, and the children having had seven pounds ten. There are the heads besides, he says, which the druggists will buy by the thousand for syrup.

He carries away a piece of the bigness of a nutmeg, wrapped in a vine leaf, in order to a trial; and to those who ask for him at the shop upon Wednesday, his boy answers that Mr Jessop is not yet come down.` };

VENT_PAPERS.pines = { title:'With the Crown On',
  text:() => `M‘Nab came to Hatherley in the same wagon as the first pine plants, and has not since been seen to eat fruit. He walks you down the new pit with his hat off, on account of the heat, and counts as he goes.

“There’s forty, sir; and the house canna eat four.”

The answer from London lies in the seed-room, under a flower-pot:

“Berkeley Square, 9th March.

Sir,

I am favoured with yours, and with the Fruit, which came safe. For Pines of the Queen sort, sound, not under three pounds weight, and sent with the Crown on, I will give a guinea and a half each, and pay the carriage; for smaller in proportion. I can take as many as you may have to send between this and the end of July.

I am, Sir, your most obedient servant,

James Gunter.”

Every pine is cut with six inches of its stalk, and laid in dry moss, in a hamper made to hold four; and as M‘Nab will not hear of the roof, the hamper goes up from the George by the night coach as an inside passenger, at fourteen shillings, with the blind drawn upon its side.

It is known at Marsh Court by Sunday. Mrs Tamworth, who was never in her life paid for anything but a pony, sends her compliments by the footman upon the Monday morning, and desires to be informed what ${held('baronet') || held('knight') ? sirNow() : 'Mr ' + S.sur} is asking for a peach.` };

VENT_PAPERS.sauce = { title:'Prepared Only at Hatherley Hall',
  text:() => `There is a cruet upon the Hall sideboard with a silver label about its neck, engraved FISH; and what is in the cruet has been asked after, in thirty years, by two bishops, a judge of assize, and an admiral who sent his servant round to the kitchen door with half a guinea. None of them had the receipt. No such paper exists. Mrs Bunce makes the sauce twice in the year, in the still-room, with the key turned; and the kitchen is able to say only that walnuts go in green at the latter end of July, and that for two days afterwards nobody can pass the door without sneezing.

Mr Pettifer, oilman, of the Strand, who has seen what Mr Cocks is doing at Reading, comes down by the coach to taste it. He has it upon cold beef, standing, in the housekeeper’s room; and he then has it upon nothing, from the spoon.

“I can sell it, sir, wherever there is a chop. I must have five hundred dozen.”

A copper of sixty gallons is set in the back kitchen. Bottles come from a glass-house at Bristol, by the canal; and the label is struck off at Wyvern, in black upon yellow:

“THE HATHERLEY SAUCE, for Fish, Game, Steaks, Hashes and Made Dishes; prepared only at HATHERLEY HALL, in the County of Berks, from a Receipt above Thirty Years in one Family. None is genuine but what bears a ROOK upon the Wax. Sold Wholesale by PETTIFER and SON, No. 211, Strand; and Retail by the principal Oilmen and Grocers in Town and Country. Price 2s.”

Mrs Bunce hears the whole of this read. Her conditions are brought up by the footman. She will make it in the copper, as she has made it in the saucepan, by herself; the door is to be locked; and the kitchen-maid may carry what is wanted to the mat, and come away. Mr Pettifer, who has offered twenty guineas for one sight of the paper, is given to understand a second time that there is no paper.

The first boiling is upon a Monday. By her order the grocer at Wyvern delivers at the still-room door, on the Saturday before, fourteen parcels; of which, as she lets the kitchen-maid know, there are three that she does not want.` };

/* ---------- the quarter's reckoning ---------- */
{ const tick = ventureTick;
  ventureTick = function(line){ tick(line); if (S.dead || S.phase === 'end' || !S.vent) return; const y = S.year, q = S.season, n = id => y - vent(id).year, earn = (label, a) => { line(label, a); if (a > 0) S.yearIncome += Math.round(a); };
    if (live('dovecote') && n('dovecote') >= 1) { const v = vent('dovecote');
      if (q === 2) earn('Young pigeons, and dung from the pigeon-house', 32);
      if (q === 0 && chance(0.3)) { add({goodwill:-1});
        if (!v.told) { v.told = y; S.notes.push(`Four of the farmers have been to ${steward()} about the pigeons, each with his seed-lip in his hand, to show how much he sowed; and the vestry, which meets upon Thursday, has the pigeons upon its paper next after the roads.`); } } }
    if (live('poppies') && q === 2 && n('poppies') >= 1) { const v = vent('poppies');
      if (WEATHER[y] <= 0.85) { earn('Poppy heads, after a wet summer', 6);
        if (!v.wet) { v.wet = y; S.notes.push(`It rained upon the poppies for nineteen days of July; and the milk, which must stand a night upon the head before it is worth the gathering, was washed into the ground by morning, so that there is nothing for the druggist this year but the heads.`); } }
      else { earn('Opium and poppy heads', 34);
        if (!v.medal) { v.medal = y; earn('The Society of Arts, their premium for opium', 52.5); add({standing:2});
          S.notes.push(`A sample of the Hatherley opium has been laid upon the table of the Society of Arts, in the Adelphi, with a certificate; and the Society has voted you its premium of fifty guineas. Mr Jessop, who is named in the Transactions as the gentleman by whom it was tried, has written for six copies.`); } } }
    if (live('pines') && q === 0 && n('pines') >= 1) { const v = vent('pines');
      if (y === 1814) { line('Pine plants, to fill the stove again', -40);
        S.notes.push(`The fire in the pine stove was kept in through eleven weeks of frost, M‘Nab lying beside it upon a hurdle; and upon the one night that he went home to his bed the glass fell to nine degrees, and every plant in both pits was black by the morning.`); }
      else if (chance(0.12)) { earn('Pines, of Mr Gunter', 25);
        if (!v.bug) { v.bug = y; S.notes.push(`The white bug is in the pine stove, having come upon a plant that was sent over from Marsh Court as a present. M‘Nab has washed every leaf in the house with soft soap and tobacco water; and there have gone to Berkeley Square eleven pines, where forty were promised.`); } }
      else earn('Pines, of Mr Gunter', 95); }
    if (live('sauce') && q === 3 && n('sauce') >= 1) { const v = vent('sauce'), k = n('sauce');
      if (v.fate === 'hit') { earn('The Hatherley Sauce', Math.min(480, 180 + 60 * (k - 1)));
        if (k === 1) S.notes.push(`Mr Pettifer writes from the Strand that the five hundred dozen are gone, and that he must have a thousand before the oysters come in; the sauce being now called for by its name at two of the clubs in St James’s Street, and charged in the bill at sixpence.`); }
      else if (v.fate === 'dull') { earn('The Hatherley Sauce', 40);
        if (k === 1) S.notes.push(`The Hatherley Sauce has cleared forty pounds in its first year. It is bought at Wyvern, at Newbury and at Reading; and in the Strand, by Mr Pettifer’s account, it stands upon the shelf where he first set it down.`); }
      else { line('The Hatherley Sauce, bottles and carriage', -30);
        if (k === 1) S.notes.push(`Two hundred dozen of the Hatherley Sauce have come back from the Strand by the wagon, carriage unpaid, the corks having blown in the warm weather; and Mrs Bunce, to whom one of the bottles was shown, has desired to know who corked it.`); } }
  }; }
