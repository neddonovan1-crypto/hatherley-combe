/* ventpapers3: first papers for ten ventures that had none: the tithes, the down ploughed, the peat, the forage contract, the bank, the brick kiln,
   the Southdowns, the cheese dairy, the potatoes and the cherry orchard. Each is held up over the plan upon the day the venture is undertaken, as the
   others are; its plate is art/ventures/<venture id>.jpg. No second paper follows any of them, and nothing here alters a sum, a flag or a name.
   Sources. Tithes: 2 & 3 Edw. VI c. 13 (the tenth to be set out before the farmer carries his own); the Highway Act of 1773, 13 Geo. III c. 78 (the owner's
   name painted upon every wagon); Sutherland, "Tithes and the Rural Clergyman" (Persuasions 16), for corn left to spoil by notice kept back. Plough: Davis,
   Wiltshire (1794), and V.C.H. Wilts iv, upon burn-baking the downs in the war, the quick crops after it, and thirty-six shillings an acre given for breaking
   turf; the breast-plough and its thigh-boards. Peat: Dr Collet's account of the peat-pit near Newbury (Phil. Trans. 1757): the spade, the pieces laid to
   dry, ten shillings the wagon-load, the ashes at fourpence to sixpence a bushel, the oaks, the horns of deer and the heads and tusks of boars. Forage:
   the Commissary-General's notices in the London Gazette, 1808 and 1809 (printed form, prices in words, two persons bound with the tenderer, six months);
   the Ordnance notice of 3 March 1808 for the ration (10 lb. oats, 12 lb. hay, 8 lb. straw) and the stable dung going to the contractor; 36 Geo. III c. 88
   for the truss of fifty-six pounds and the load of thirty-six trusses. Bank: the Bank of England Act of 1708 (no other bank of issue above six partners);
   17 Geo. III c. 30 and the Restriction of 1797 (no country note under five pounds before, one and two pound notes after); every partner liable to the
   whole of his estate. Bricks: the duty laid upon the green brick, 2s. 6d. the thousand in 1784, 4s. in 1794, 5s. in 1797, 5s. 10d. in 1805. Southdown:
   Ellman of Glynde; the polled, dusky-faced, short-legged sheep; the Wiltshire saying, in V.C.H. Wilts iv, that three hundred Southdowns would feed where
   two hundred of the old sort fed; the drover's account is invented, at the Wyvern trust's own toll of fivepence the score. Dairy: V.C.H. Wilts iv and
   Gloucestershire Historical Studies (glosdocs.org.uk) upon the thin cheese of nine to twelve pounds, under three inches, the rennet made by the dairymaid
   from a calf's stomach, every cheese dyed with annatto, and the sale through factors and at Reading in the autumn. Potatoes: the Board of Agriculture's
   "Hints respecting the Culture and the Use of Potatoes" (1795) and its account of experiments in mixed breads of the same year; Eden (1797) upon the
   southern labourer's dislike of the root. Cherries: the Harwell orchards, whose fruit the Loders sold at Abingdon in the 1610s; standards at thirty feet.
   Invented: every person named here but Mr Ellman, and every particular sum not given above. */

VENT_PAPERS.tithes = { title:'The Tenth Shock',
  text:() => `The lease is of one skin, and is read over in the vestry by a Wyvern attorney, with ${vicarNow()} upon one side of the table and yourself upon the other. By it you are to have, from year to year, every tenth sheaf of corn that shall be grown in the parish of Hatherley, and every tenth cock of its hay; for which you are to pay him three hundred pounds a year, whether the harvest be got in dry or no.

With the lease, for ${pounds(VENTURES.tithes.cost)} paid down, go the tithe barn behind the churchyard, as it stands; a wagon and two horses; and a quarto book bound in calf, wherein every close in the parish has a leaf to itself, and every harvest its count of shocks.${F('gallDead') ? '' : ' The counts are in Dr Gall’s own hand.'}

There goes with the wagon, besides, its carter, Eli Kimber, who has led it into every gateway of Hatherley since he was a boy. The farmer, having cut and shocked his corn, may not carry a sheaf of his own until he has set out the tenth, and sent word; a green bough is then put into each shock that is yours; and it is for you to fetch it away before the rooks have had it.

“You’ll find, sir, the tenth shock is mostly him as stood under the hedge.”

The wagon bears upon its side, as the Highway Act requires, the name of its owner. The Wyvern painter has half a crown to change it; and as Kimber is of opinion that a farmer ought to know, from the far side of ten acres, whose wagon is in his gateway, yours is done in white upon black, in letters of three inches.` };

VENT_PAPERS.plough = { title:'Burn-Baking',
  text:() => `“You’ll not see that turf again, sir. A thousand year her was a-making.”

This is from the shepherd of Long Barrow, who has had his hut drawn off to the edge of the work, and who stands before the door of it with his dog between his feet.

Twelve men have come over the hill from the Wiltshire side with their ploughs upon their shoulders, there being no horse in the business. A breast-plough is a blade of iron a foot broad, set at the end of an ash shaft with a cross-handle; and the man who drives it, having two boards of elm strapped before his thighs, leans his whole weight upon these, and so thrusts the turf from the chalk beneath it, an inch and a half thick, for as many yards as he has breath. They have thirty shillings an acre for the paring, the burning, and the spreading of the ashes.

The turf is set up on edge to dry; it is then drawn into heaps, and fired upon the windward side; and for nine days together the smoke of some hundreds of heaps goes down the valley before the wind, so that the linen is taken in at the Hall, and the thing is smelt in Wyvern market.

Wheat is ploughed in upon the ashes while they are yet warm, at two bushels and a half to the acre; the whole, with the seed, standing you in ${pounds(VENTURES.plough.cost)}. ${steward()} puts the first crop at four quarters; and the shepherd, having six hundred sheep as before, and one half of the down to keep them upon, is to be met every morning in Long Barrow lane, with the whole flock eating both sides of it.` };

VENT_PAPERS.peat = { title:'Under the River Meadow',
  text:() => `${steward()} has an iron rod of nine feet, with a ring at the top; and in the river meadow at Kennet Bottom, upon his leaning on it, it goes down through a foot of sward, through six feet more of something that resists it no better than butter, and stops upon the gravel. It comes up black to the ring.

The cutters are Newbury men, and bring the spade of the country with them: a long narrow iron, with a wing to one edge, which takes out the peat in pieces of a yard, as square as a gate-post. These are dried upon the grass, and go to Newbury at ten shillings the wagon-load, for firing. What is too foul to sell is burnt where it lies; and the ashes fetch fourpence a bushel from the farmers, for their clover.

Whole oaks lie along the bottom of the pit, black to the heart, with their roots upon them; and upon the third morning a cutter named Pither, standing to his knees in the pit, hands up to you a stag’s horn near a yard long, of seven points, with a piece of the skull to it.

“I had a boar out of Newbury moor, sir, tusks and all. The Flood left him, Parson said.”

Mudge, being sent for, turns the horn over twice, and will say only that there is nothing now alive in Berkshire to carry it. It is hung in the hall, above the barometer; ${pounds(VENTURES.peat.cost)} are entered by ${steward()} for the spades, the barrows, and a road of faggots across the meadow; and the hole out of which the horn came, being ten yards by four, has by Saturday filled with water to the brim, and has a moorhen upon it.` };

VENT_PAPERS.forage = { title:'The King’s Ration',
  text:() => `The tender goes up to the Commissary-General’s office upon the printed form, with every price written in words at length; and with it, as the form requires, the letter of two respectable persons who engage to be bound with you. Mr Hartopp is the first of them, and reads the form through twice before he signs.

It is accepted for six months. For every troop horse in Reading barracks you are to deliver, at a price that shall stand whatever the markets may do, ten pounds of oats a day, twelve of hay, and eight of straw; the hay to be sweet, and in trusses of fifty-six pounds, six-and-thirty to the load; and by a clause near the foot, which ${steward()} has underlined, the dung of the stables is yours to fetch away.

Before a truss is delivered ${pounds(VENTURES.forage.cost)} are laid out: in hay bought of your own tenants, in oats from Wyvern market, in a steelyard, and in a binder at half a crown the load. The first three wagons go in to Reading upon a Monday; where the Quartermaster has a truss thrown down from each, cuts the bands with his own knife, thrusts in his arm to the shoulder, and carries what he brings out from the heart of it to his nose.

“I buy for four hundred noses, sir, and every one of them nicer than mine.”

He passes all three, though the third not until every truss of it has hung upon his own steelyard. Your receipt is for one hundred and eight trusses; and the wagons, that nothing in the contract may be lost, come home to Hatherley the same evening with the dung.` };

VENT_PAPERS.bank = { title:'The Bank Parlour',
  text:() => bankSay(`The parlour of the bank is behind the counter, and up one step: a room twelve feet square, with a Turkey carpet, a fire, and an iron chest built into the thickness of the chimney, the key of which Mr Tidmarsh wears upon the same ribbon as his watch.

The articles lie upon the table. As the law that guards the Bank of England will suffer no other house in the kingdom to have above six partners, and as this house has hitherto had three, there is room for your name beneath theirs; and you sign after Mr Tidmarsh himself, after his wife’s brother, who is a corn-factor, and after a maiden lady of Newbury, who has not been seen in the parlour since the year she came into it. Your draft for ${pounds(VENTURES.bank.cost)}${F('cheapCredit') && !bankIsNew() ? ', where another man must have found a thousand,' : ''} is entered under Capital. The clerk then brings in upon a tray the first of the new notes; each of which promises to pay the bearer ${S.year < 1797 ? 'five pounds' : 'one pound'} on demand, here or in Lombard Street, and has your name engraved in the corner with the other three.

Mr Tidmarsh takes up the topmost, reads it through, and lays it down again before you.

“It is not your money I wanted, sir. Any man has money. It is the acres behind the name.”

The articles, which you have now leisure to read, divide the profits of the house by shares; and its debts they leave where the law has put them, upon each partner to his last acre. Ten of the notes go home in your pocket-book. The first of them is changed that afternoon by the Wyvern saddler, who reads it through at his shop door; finds the new name in the corner; looks from it to you; and gives you your change.`) };

VENT_PAPERS.brickkiln = { title:'Thirty Thousand at a Burning',
  text:() => `As it is the first circumstance of every brick kiln that it must be built of another man’s bricks, eleven thousand are brought up from the Reading yards by water; and with these, ${pounds(VENTURES.brickkiln.cost)} being laid out upon the whole, there are raised at Kennet Bottom a kiln of four walls, open to the sky, a shed of hurdles for the drying, and a cottage of two rooms for the brickmaker.

He is Jabez Frewin, out of those same yards, and he brings his whole family to the work. The eldest boy digs the clay, and treads it; the wife cuts it, and rolls it in sand; Frewin, standing at a table, throws each lump into the mould, strikes it level with a wet stick, and turns out a brick, which the youngest child, who is six, carries off upon a board to the hack. In this manner they make three thousand between light and dark.

The bricks stand a month in the hacks, under straw; and it is here, while they are yet green, that the officer of Excise goes down the rows with his book, and takes ${S.year < 1797 ? 'four shillings' : S.year < 1805 ? 'five shillings' : 'five shillings and tenpence'} upon every thousand for the King. Frewin looks less at the officer than at the sky.

“Give me a dry May, sir, and you may build what you’ve a mind to by Michaelmas.”

The kiln holds thirty thousand, and is a week in burning, and three days in growing cool. Upon the tenth evening Frewin has the first course off; takes a brick out of the middle in either hand; and knocks the two together close beside his ear. He then sets them down upon the wall of the kiln, and sends the boy for the cart.` };

VENT_PAPERS.southdown = { title:'From Lewes Fair',
  text:() => `Lewes sheep fair is held upon the second of October; and ${steward()}, who was sent into Sussex with a letter of credit in his hat, has brought away from it two rams of Mr Ellman’s blood and sixty ewes, which with their journey stand you in ${pounds(VENTURES.southdown.cost)}. They are nine days upon the road into Berkshire, at ten miles a day, behind a Sussex drover of the name of Verrall, and a dog that has no tail.

“Three of these eats what two of yourn does, master; and I know which I’d sooner dine off.”

He says it at the gate of the fold, across which the old Berkshire sheep, who are tall enough to look over a hurdle, are doing so. What goes in under their noses is a small, close sheep, without a horn in the whole sixty-two, dusky in the face, round in the barrel, and very near the ground; and your shepherd, who counts them through by the score, lays his hand upon the back of every third as it passes him.

Verrall has his account ready upon a paper:

“To driving 62 Sheep from Lewes to Hatherley, 9 Days, 1l. 7s. 0d. To Grass and Penning, 8 Nights, 0l. 16s. 0d. To Turnpikes, 14 Gates, 0l. 17s. 6d. To the Dog his Meat, 0l. 1s. 6d.”

It comes to three pounds two shillings, or a shilling a sheep, and is paid him in the kitchen; where a leg of the Berkshire mutton being set before him for his supper, he is observed to be helped to it three times, and to give no opinion.` };

VENT_PAPERS.dairy = { title:'The North Window',
  text:() => `Thirty cows are bought at Hungerford fair; and behind them into the yard of Church Farm, upon the carrier’s cart, sitting upon her own cheese-press, comes Mrs Ody, dairy-woman, out of Wiltshire, who is to have ten guineas a year, her tea, and the room over the dairy.

She is an hour in the place before she will speak to anybody. In that hour she has laid her hand flat upon every shelf of the new cheese-room; has emptied a pail upon the dairy floor, to see which way the water will run; and has had the carpenter back, to stop with a board the one pane through which the afternoon sun could come.

The milk of the thirty goes twice a day into one tub, with a rennet that she has made herself from the stomach of a calf, and keeps in a jar which nobody else is to touch; and it would come out of the press, if it were let alone, a cheese of the colour of a tallow candle. Into every tub, therefore, she rubs down a piece of annatto the size of a nutmeg.

“The factor won’t look at a white cheese, sir. So we colours ’em, and he’s satisfied.”

The first is out of the press upon the third day: a thin cheese, under three inches, of eleven pounds, and as yellow as the factor could wish. ${cap1(pounds(VENTURES.dairy.cost))} stand against it in ${steward()}’s book. It is laid upon the top shelf, under the north window, with the day of the month scratched in its rind, there to be turned every morning until Michaelmas; and the cheese-room having but one key, that key goes to church upon Sunday in Mrs Ody’s pocket.` };

VENT_PAPERS.potatoes = { title:'Ox-Nobles',
  text:() => `The Board of Agriculture, having taken the price of bread into its consideration, has recommended the potato to every gentleman in the kingdom, in a pamphlet of Hints respecting its Culture and Use; and upon the strength of the Hints twenty acres of Common Piece, which bore nothing within memory but furze and geese, are ploughed up into ridges a yard asunder.

The seed comes from the wharf in sacks, at a cost, with the dung and the setting, of ${pounds(VENTURES.potatoes.cost)}: ox-nobles for the most part, a root the size of a man’s two fists. Women cut them in the barn, leaving one eye to every piece; and the same women, with their children after them, drop the pieces a foot apart along the furrows, at eightpence a day, while Daniel Akers, who has followed a plough in Hatherley these forty years, comes behind with one horse and turns the ridge back upon them.

He is asked at the headland how he likes the crop.

“I’ll set ’em for you, sir, and I’ll dig ’em. I han’t been asked to eat ’em.”

The Board has thought of this likewise, and has printed a receipt for a loaf of two parts wheaten flour and one of potatoes, boiled and rubbed through a sieve. Mrs Bunce is reported to have baked it once; to have set it upon the table of the servants’ hall at supper; to have found it there, wanting one slice, at breakfast; and to have carried it out herself to the pig.` };

VENT_PAPERS.cherries = { title:'Black Hearts and White',
  text:() => `They come from Harwell, where there have been cherry orchards since King James’s time, in a wagon bedded with wet straw: three hundred and ninety maiden trees, worked standard-high upon the wild stock, every one of them with its name upon a slip of lead, and none thicker than a walking-cane. ${cap1(pounds(VENTURES.cherries.cost))} have been given for them, for their stakes, and for the planting.

Mr Bosley, nurseryman, who has ridden beside the wagon upon a pony, is in his seventy-fourth year, and has brought his own line and his own spade. He has the eight acres under the hanger at Rooksnest pegged out at thirty feet every way; he sees each hole dug a yard across, and the turf chopped into the bottom of it; and he will suffer no hand but his own to spread a root.

You ask him, as he kneels at the eleventh tree, when they may be expected to bear.

“The fourth summer, sir, if I’m spared; and the blackbirds will have the first of it.”

Each tree is tied to its stake with a band of hay, and bushed about with thorns against the sheep, who are to have the grass beneath. He will take no money until the last is trodden in. He then hands to ${steward()} a sheet of paper, upon which the eight acres are ruled into squares, with a B or a W in every square; and against nine of the squares, where he did not like the look of the root, a cross.` };
