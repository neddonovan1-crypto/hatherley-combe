/* ventpapers2: papers for four ventures that had none. The brewery, the coach, the merinos and the gas shares each open a paper upon the day they are undertaken,
   and each sends a second to the Hall some seasons afterwards, as the twelve in ventpapers.js do. Plates: art/ventures/<venture id>.jpg and art/events/<event id>.jpg.
   Nothing here alters what a venture costs or pays. The sums moved by the second papers are their own.
   Sources. Brewery: 7 & 8 Will. III c. 30, s. 18 (five pounds upon the brewer or innkeeper who mixes small beer with strong); the duties of 1802, ten shillings the barrel
   upon strong beer and two upon table; Accum (1820) upon publicans convicted of mixing the two. Coach: the Stage Coaches Act of 1790, in force until June 1810, which gave
   five shillings for every outside above the number to the collector at each turnpike gate. Merino: the Negrette flock at Kew, the King's gifts of rams through Banks, the
   sales at Kew every August from 1804 to 1810; Dr Parry of Bath upon wool in the yolk (three fifths lost in washing; scoured at 144 degrees; twenty-six yards of cloth from
   forty-two pounds; the clothiers' prejudice against English-grown Spanish wool). Gas: the charter of 30 April 1812; the works in Great Peter Street; Westminster Bridge lit
   on 31 December 1813; the call of five pounds a share in August 1814; Mr Winsor's annuity of six hundred pounds, voted in 1813 and stopped in January 1815, and his promise
   in 1807 of five hundred and seventy pounds a year upon every five pounds; coal gas made in the bowl of a tobacco pipe. */

VENT_PAPERS.brewery = { title:'Sims’s Entire',
  text:() => `The brewhouse stands in the Butts at Wyvern, behind a pair of gates wide enough for a dray; and for your draft of three thousand five hundred pounds, which the widow’s attorney holds up to the window before he will part with the keys, you are master of a copper of forty barrels, set in brick; of a mash tun in which a man might stand to the neck; of coolers, squares, and a well of sixty feet; of four drays, with the eight horses that draw them; and of some three hundred casks, every vessel among which, from the copper to the least firkin, has been gauged by the Excise to the gallon, and stands entered in a book that is not yours. It brews upon Tuesdays and Fridays.

With these you have Mr Vokins, the brewer, who was thirty-one years with old Mr Sims, and who has his fire under the copper by two in the morning. His malt comes ${live('malthouse') ? 'two hundred yards, from your own floors' : 'from Newbury by the wagon'}; his hops ${live('hops') ? 'from your own oast' : 'from Farnham'}; and his water from the well, of which he drinks a glass every day before he will taste anything else.

The widow receives you in the counting-house. She is in her weeds, and stands at the desk where she has kept her husband’s books since the year of the American peace; and having opened before you a ledger with brass corners, in which every one of the nine houses has a leaf to itself, she lays her finger upon the first of them, and then upon the second.

“The Lamb pays, sir. The Three Tuns pays when he is spoke to. The rest is in the book.”

The rest are the Catherine Wheel, the Cross Keys, the Wheatsheaf, the Plough, the Swan, the Marquis of Granby, and the Row Barge at the wharf. Each is let upon a covenant to draw no beer but what comes to its door upon your drays; and each landlord stands besides in the ledger for money lent him by Mr Sims upon his note of hand. Mrs Sims turns to the last leaf, where the nine debts are cast up together at six hundred and forty pounds; makes you a curtsey; and goes out, leaving the pen in the ink.

The board over the gates is taken down that week to be painted. Mr Vokins, being asked what should go upon it, gives it as his opinion that the nine houses know very well whose beer they have drunk these forty years; and it is hung again as SIMS’s ENTIRE, with your own name beneath, in letters of two inches.` };
VENT_AFTER.brewery = {ev:'ventBrewery', wait:3};
ev({ id:'ventBrewery', follow:true, at:'wyvern', who:() => null, cond:() => live('brewery'), title:'Pizzey’s Fourth Barrel',
  text:() => `Mr Vokins has two glasses of beer standing upon the counting-house desk when you come in, with a slip of paper under each; and before he will let you sit, he puts into the one glass, and then into the other, the brass saccharometer that Mr Sims had down from London in the year ’91, which swims in beer according to what the beer has in it. In the first it stands at six pounds. In the second it stands at four and a half.

“That is your beer as I sent it out, sir; and that is your beer as Pizzey sells it.”

The second glass was fetched from the Wheatsheaf in a jug, by a boy. Pizzey has from the brewery every week three barrels of strong beer, at forty-five shillings, and one of table beer, at sixteen, entered in the book as being for his family; and his family are a wife, and a daughter who draws. Mr Vokins has sat two Saturday nights in the tap of that house with a pipe, counting the pots as they were carried past him; and he makes it four barrels of strong beer sold in the week, and of table beer not one pint.

There is a statute of King William that lays five pounds upon the innkeeper who mixes small beer with strong; and the King, who has ten shillings of duty upon every barrel of the one, and two upon the other, is a loser by Pizzey’s cellar as well as yourself. But the Wheatsheaf stands in the lane behind the tan-yard. It is used by the tanners, and by the men from the wharf, to whom Pizzey sells his pot at fourpence halfpenny, where the other eight houses ask five; and Mr Vokins allows that in all the time he sat there, not a man of them sent back his pot.

Pizzey holds from year to year, and owes the brewery forty pounds upon his note.`,
  choices:[
    {t:'Give Pizzey warning for Lady Day.', note:'£10', go:() => { add({money:-10, standing:1, goodwill:-1});
      return `Pizzey goes out at Lady Day, having paid eleven pounds of his forty, and is followed at the Wheatsheaf by a sober man from Thatcham, who sells strong beer for strong, at the price of the other eight houses. The tanners give him a week. Mr Vokins, who goes down upon a Saturday night to count the pots again, has the settle to himself; and the house, which took four barrels a week under Pizzey, takes by Midsummer two and a half, to the loss of the brewery, upon the year, of ten pounds.`; }},
    {t:'Have him sell the table beer for what it is, at twopence the pot.', go:() => { add({goodwill:2});
      return `Mr Vokins carries the message, with the two glasses. Pizzey chalks TABLE upon the head of one cask and STRONG upon the other, and sells the first at twopence the pot to whoever asks for it; and the tanners, being now at liberty to mix their beer for themselves, are found, upon the next Saturday that Mr Vokins sits among them, to be calling for it in the proportion to which Pizzey had brought them up, of three parts to one. The brewery book stands exactly as it did. Nobody is the poorer by the change but Pizzey, who had fifty-four shillings for his barrel of table beer, and has now twenty-four.`; }},
    {t:'Say nothing, and put twelve pounds upon his rent.', note:'+£12', go:() => { add({money:12, goodwill:-1});
      return `Nothing is said of the two glasses. Pizzey has notice that the rent of the Wheatsheaf is raised by twelve pounds, upon no ground given; and being as good an arithmetician as Mr Vokins, he pays it at the counting-house upon the day, in silver, without asking for one. From that quarter the brewery book shows him taking every week, with his three barrels of strong beer, two of table.`; }}
  ]});

VENT_PAPERS.coach = { title:'The Hatherley Stage',
  text:() => `The Defiance is the property of six persons, of whom the landlord of the George is one, and the keeper of the Bell Savage upon Ludgate Hill another. Each of the six, by the articles, finds horses over his own piece of the road, and is paid for it out of the fares at so much a mile, when the accounts are made up at the George upon the first Monday of the month. Your piece is the nine miles next to Wyvern, with Speen hill in them; and for this you are to find eight horses, that four may work while four rest.

As no proprietor yet gave forty guineas for an animal that is to trot nine miles a day before two tons of coach, they are bought at Reading upon a Saturday, of a dealer who has the selling of whatever the hunting stables and the carriages of three counties have done with. ${steward()} brings home, for a hundred and seventy pounds, a grey mare that is blind of the near eye; two bays out of a nobleman’s chariot, one of whom makes a noise in his wind; a chestnut who was parted with for kicking a gig to pieces at Theale; and four more, against whom nothing is known but their age.

The coachman is one Stride, who has driven the Bath road these twenty-two years, in a coat of four capes. He walks down the stable upon the first morning with the horsekeeper’s lantern, looks into every stall, lifts no foot, and asks nothing but upon which side the grey is blind.

“Near eye, is it? Then she goes off wheel, sir; and what she can’t see she’ll not shy at.”

She leaves the George at six by the market clock: yellow, with her name upon the hind boot; four inside, ten out, the guard blowing, and the grey mare going very steadily upon the off side of the pole. Stride is allowed an hour and a quarter over your ground, and is over it in an hour and eleven minutes. When the six proprietors divide at the month’s end, there is paid to you across the table, the corn, the shoeing and the horsekeeper being first taken out, five pounds sixteen shillings and eightpence.` };
VENT_AFTER.coach = {ev:'ventCoach', wait:3};
ev({ id:'ventCoach', follow:true, at:'turnpike', who:() => null, cond:() => live('coach'), title:'The Highflyer',
  text:() => `The opposition is called the Highflyer. She was put upon the road six weeks since by two brothers of Newbury, who horse her throughout themselves; she leaves Wyvern a quarter of an hour after the Defiance, at a halfpenny a mile under; and as a new coach has but one advertisement that costs it nothing, which is to be seen going past the old one, her coachman has his orders to come up with Stride every morning before Reading.

You are upon the box beside him, having business at Reading, when the horn is heard behind. Upon the level mile above the turnpike she draws out, and comes alongside, so near that her outsides, of whom there are fourteen, may be counted by their hats. Both coaches are now upon the crown of the road; and the gate, which stands open four furlongs off, will admit one.

Stride has not yet taken his whip from the socket. He looks straight between his leaders’ ears, and speaks without turning his head.

“They are your horses, sir. Say the word.”

Within the coach an old lady has let down the glass, and is enquiring of the guard whether this is usual.`,
  choices:[
    {t:'Tell him to spring them.', note:'+£30 or −£45', go:() => { const won = chance(0.5); add({money:won ? 30 : -45});
      return won ? `Stride lets them out; and for half a mile the two coaches go wheel and wheel, at sixteen miles in the hour, with the guards blowing against one another, and a sailor upon the Highflyer’s roof offering five to one in shillings. At two hundred yards from the gate the grey mare, who cannot see what is beside her, and has consequently no opinion of it, lays herself down to her collar; and the Defiance goes through by her own length, taking a foot of the gate-post with her. It is told in Reading before you have got down from the box. For a month there is not a place to be had upon her roof; and your share of the fares, at the next dividing, is thirty pounds above the common.`
        : `Stride lets them out; and for half a mile the two coaches go wheel and wheel, at sixteen miles in the hour, with the guards blowing against one another, and a sailor upon the Highflyer’s roof offering five to one in shillings. At two hundred yards from the gate the near leader, a bay of fifteen years, who has not been asked to gallop since he left his lordship’s chariot, comes down upon his head. The Highflyer goes through alone, cheering. Nobody is hurt but the horse, who is shot upon the road; the old lady is sent on to Reading in a post-chaise, at the charge of the proprietors; and a leader to match the other costs you forty-five pounds.`; }},
    {t:'Tell him to keep his time.', note:'£12', go:() => { add({money:-12, standing:1});
      return `Stride touches his hat with the crop of his whip, and takes a pull. The Highflyer goes by upon the off side with all fourteen of her outsides standing up to cheer, and is through the gate while the Defiance is yet a furlong short of it; and your own ten, who have paid a halfpenny a mile more to be passed, say nothing whatever between that and Reading. Three of them are seen upon the other coach within the week, and the month’s dividing is twelve pounds short. The old lady, in getting down at the Crown, desires that the coachman may have a shilling from her; and it appears upon the Saturday that she is aunt to the Chairman of Quarter Sessions.`; }},
    {t:'Hold them in, and count her outsides for the gate-keeper.', note:'+£15', go:() => { add({money:15});
      return `Stride takes a pull, and the Highflyer goes by cheering; but before she is at the gate you have stood up upon the box, and called the tale of her roof to the keeper. ${S.year < 1810 ? `He knows the Act as well as any coachman upon the road, it being the Act that gives to the collector, at his own gate, five shillings for every outside above the number. He shuts the gate across her leaders’ noses, and the Defiance is let through at a trot while the money is counting` : `He counts them through for a witness; and her coachman is convicted at Reading upon the Saturday, before two justices, in the penalty of the Act for every head above his number`}. The Highflyer had lived by what she carried over it, and her fares are put up to the Defiance’s before the month is out; and your share of the difference, at the quarter’s dividing, is fifteen pounds. Stride, who had himself been used to take up an eleventh outside at the Hatherley turn, and to put the shilling into his own pocket, drives you home that evening without once opening his mouth.`; }}
  ]});

VENT_PAPERS.merino = { title:'The Spanish Flock',
  text:() => `They come out of Wiltshire by the road, and are four days upon it, at a pace that shall not heat them: forty ewes before a dog, and the ram behind in a tilted cart, lying upon straw. ${S.year >= 1805 ? 'He was bought a lamb at the King’s own sale at Kew, under the hammer' : 'He was got by one of those rams which the King gives, through Sir Joseph Banks, to such gentlemen as will engage to breed from them'}; and the shepherd who has brought the flock hands you with it a paper, in which every ewe is set down by the number upon her ear, and the whole are certified to be of the Negrette blood, from His Majesty’s Spanish flock, without a cross.

Your own shepherd, who has kept the Berkshire sheep upon this down for thirty years, and has never had one that he was obliged to stoop to, goes in among them without a word. He takes the nearest ewe between his knees, and parts the wool upon her shoulder with his two thumbs. Without, it is as black as a cart-cover, and as stiff with grease; within, it is white, and stands so close that the skin is hardly to be come at.

“You’ll not wash them, sir. The King don’t wash his, and no more don’t the Spaniard.”

This is from the Wiltshire man, who has seen him look towards the sheep-wash. A Spanish fleece, he says, is shorn as it grows, and weighed as it is shorn; and of every five pounds that go into the scale, three are what your shepherd has upon his thumbs.

Your shepherd wipes them upon his frock. He walks once round the cart, in which the ram, who has horns of two turns and a half, is standing up among the straw; and having asked ${steward()} what was given, and been told that it comes to ten pounds a head and something over, he considers of it until the cart has been backed out of the yard, and then enquires whether that was with the dog.` };
VENT_AFTER.merino = {ev:'ventMerino', wait:2, q:1};
ev({ id:'ventMerino', follow:true, at:'home', who:() => null, cond:() => live('merino') && S.year <= 1810, title:'Wool in the Yolk',
  text:() => `The forty-one are shorn in the great barn, unwashed, as the Wiltshire man directed, and the fleeces are laid out upon the floor for Mr Winterbourne, wool-stapler, of Newbury; who has bought the Hatherley clip these twenty years, and who puts on a pair of gloves, for the first time in that barn, before he will handle it. He lifts one fleece by the corner, lets it fall again, and looks at the fingers of the glove.

“I buy wool, sir. I never yet set up in the tallow trade.”

He allows the staple to be fine. He has heard of the King’s sheep, and of the six shillings a pound that Spanish wool makes at Bradford; but the Spaniard, as he observes, sends his wool over scoured, and this is as it left the sheep, so that three pounds in every five of it will go down the clothier’s brook before there is a yard spun. It grew, besides, in Berkshire; and he has it from the clothiers themselves, that there is not a man among them who will believe in Spanish wool grown under English rain.

${steward()}, who had cast up the clip at the Bradford price, stands by with his book shut. Mr Winterbourne will give eighteenpence the pound for it as it lies; and he has his wagon in the yard.`,
  choices:[
    {t:'Take his eighteenpence.', note:'£25', go:() => { add({money:-25});
      return `He pays in Newbury notes upon the barn floor, twenty-five pounds short of what ${steward()} had written in his book, and has the forty-one fleeces sheeted and upon his wagon by noon. In October a draper at Reading advertises a superfine blue cloth, at twenty-four shillings the yard, warranted of the best Spanish wool; and ${steward()}, who goes in to feel it, and to enquire at what port the wool was landed, is told at Newbury.`; }},
    {t:'Scour it at home, by Dr Parry’s receipt.', note:'+£20 or −£30', go:() => { const won = chance(0.55); add({money:won ? 20 : -30});
      return won ? `Dr Parry of Bath has printed the whole method: water heated to a hundred and forty-four degrees by the thermometer, in which the wool is to lie eight hours. The brewhouse copper is filled; the apothecary’s thermometer is borrowed, and hung in it by a string; and ${steward()} sits beside it the whole of one night with his watch upon his knee. The wool comes out as white as curd, and at something under half its weight. It goes to a clothier at Trowbridge without one word of where it grew; and he returns for it, at six shillings the pound, twenty pounds more than Mr Winterbourne had bid.`
        : `Dr Parry of Bath has printed the whole method: water heated to a hundred and forty-four degrees by the thermometer, in which the wool is to lie eight hours. The brewhouse copper is filled; the apothecary’s thermometer is borrowed; and the fire is given in charge to the brewhouse boy, whom nobody has thought to instruct in the use of it. He keeps the copper upon the boil until morning. The forty-one fleeces come out of it in one piece, of the thickness of a saddle-cloth, which no comb will enter; Mr Winterbourne declines it at any price; and it is cut up at last into door-mats for the Hall, at a loss of thirty pounds.`; }},
    {t:'Send it to a clothier at Trowbridge, and wear it.', note:'£15', go:() => { add({money:-15, standing:2});
      return `The clip goes to Trowbridge in the yolk, and comes back in November as six-and-twenty yards of blue broadcloth, with the clothier’s bill for scouring, spinning, weaving, milling and dyeing it, of fifteen pounds. A coat is cut from it for yourself, and another for ${steward()}. Upon the first day of the next Sessions Mr Winterbourne, who is of the grand jury, takes your cuff between his finger and thumb in the yard of the George, holds it so for some time, and gives it as his opinion that there is nothing, after all, to come up to the real Spanish.`; }}
  ]});

VENT_PAPERS.gaslight = { title:'Light without a Wick',
  text:() => `The ten shares come down from London upon a single sheet of stout paper; in which, under the arms of the Company, and a seal of the bigness of a crown piece, the Governor and Court of Directors certify that ${S.name}, Esquire, is proprietor of ten shares, of fifty pounds each, in the Gas Light and Coke Company, incorporated by Royal Charter. Of a dividend the paper says nothing.

Hartopp, who has ten of his own, rides over the same morning with a clay pipe in his hat-band and a piece of Newcastle coal in his pocket; for he has it from a chymist in London, that any gentleman may make the gas for himself at his own fire. He breaks the coal small upon your hearth with the poker; fills the bowl of the pipe; stops it with a lump of wet clay, which he has brought in a paper; and lays it in the red of the library fire, with the stem standing out between the bars.

For some minutes there is nothing but a smell. A yellow smoke then comes from the end of the stem, to which Hartopp puts a lighted spill; and there stands upon it a flame of the length of a finger, very white, which has no wick, wants no snuffing, and is bright enough for him to hold the certificate to.

“There, sir! That is your property burning; and you may read your own name by it.”

The flame lasts eleven minutes. Mrs Bunce, who was not sent for, is reported to have had every window upon that side of the house thrown up before the twelfth, and the pipe carried out to the ash-pit with the tongs.` };
VENT_AFTER.gaslight = {ev:'ventGas', wait:4};
ev({ id:'ventGas', follow:true, at:'london', who:() => null, cond:() => live('gaslight'), title:'A General Court',
  text:() => `The proprietors are summoned to a General Court at the Company’s house in Westminster, where Hartopp has kept you a chair. There are some sixty present: three aldermen, two physicians, a row of gentlemen from the Stock Exchange with their hats on; and at the end of the directors’ table, in a white waistcoat, Mr Winsor, who first lit Pall Mall, and who has of the Company six hundred pounds a year for having thought of it.

The Governor reads his report standing. The works in Peter Street are at heat night and day; ${S.year >= 1815 ? 'near thirty' : S.year === 1814 ? 'fifteen' : 'four'} miles of iron pipe lie under the pavement; ${S.year >= 1814 ? 'Westminster Bridge has been lit since the last night of the year ’13' : 'the parish of St Margaret is in treaty for its lamps'}; and the Company has not yet been asked for a light that it was unable to give. He then turns over the leaf.

“We have four hundred pounds at the banker’s; and I must ask you for five pounds a share.”

A proprietor in a brown wig, who is understood to be a sugar-baker of Ratcliff, rises to say that before he pays five pounds he would be glad to learn why the Company pays six hundred; and he moves that Mr Winsor’s annuity be stopped. Mr Winsor is upon his legs before the motion can be seconded. His English being of his own making, his answer is read for him by a friend: it reminds the Court that he promised, in the year 1807, five hundred and seventy pounds a year upon every five pounds laid out; and it gives his word of honour that he sees no reason to alter the figure.

Hartopp cries “Hear!” The question is put upon the annuity first, by a show of hands.`,
  choices:[
    {t:'Hold up your hand for Mr Winsor, and pay the call.', note:'£50', go:() => { add({money:-50}); reg('hartopp', 1, 'You voted Mr Winsor his six hundred a year');
      return `The annuity is kept, by thirty-four hands to twenty-nine; the call is carried after it without a division; and you write your draft for fifty pounds upon a corner of the directors’ table. Mr Winsor comes down the room to shake hands with every gentleman who voted for him. He has shaken yours twice, and Hartopp’s three times, when the clerk overtakes him with the receipts.`; }},
    {t:'Vote against the annuity, and pay the call.', note:'£48 10s.', go:() => { add({money:-48.5}); reg('hartopp', -1, 'You voted to stop Mr Winsor’s annuity');
      return `The annuity is stopped, by thirty-two hands to thirty-one. Mr Winsor bows to the chair, takes up his hat, and is next heard of at Paris. The saving to the Company, when the clerk has divided six hundred pounds among the proprietors, is found to be three shillings a share; the call is made accordingly at four pounds seventeen; and Hartopp, who pays his at the same table and in the same minute as yourself, finds that he has business in the City, and walks there by the other side of the street.`; }},
    {t:'Pay the call; and buy the sugar-baker’s two shares, to sell again.', note:'£50, then +£40 or −£30', go:() => { const up = chance(0.5); add({money:-50 + (up ? 40 : -30)});
      return `You keep your hand down upon the annuity, which is saved without you; pay your fifty pounds; and at the door give the sugar-baker thirty pounds apiece for two shares, which he has been offering upon the stairs to every gentleman who went out. ` + (up ? `Within the quarter a second parish has agreed with the Company for its lamps. The price is at fifty; Mr Tidmarsh’s London agent sells the two; and the sugar-baker, as Hartopp hears in the City, has laid out his sixty pounds in whale oil.`
        : `Within the quarter a retort has burst in Peter Street, and put out the windows of nine houses. Nobody is hurt; but the price is at fifteen before the glazier has done, and at fifteen Mr Tidmarsh’s London agent sells the two. The sugar-baker, as Hartopp hears in the City, has laid out his sixty pounds in whale oil.`); }}
  ]});
