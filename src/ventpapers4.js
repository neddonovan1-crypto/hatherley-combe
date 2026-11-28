/* ventpapers4: first papers for nine ventures that had none. Each is held up over the plan, with a plate, upon the day the venture is undertaken (ventPaper, ventpapers.js);
   its plate is art/ventures/<venture id>.jpg. There are no second papers here, and nothing alters what a venture costs or pays.
   The first words spoken in each paper go into the balloon. The Hetty's paper is a letter, and has no speech. The lottery ticket may be bought again and again,
   and draws one of four papers in turn, by the count of tickets taken (S.flags.lotTickets), so that the same is not seen twice running.
   Sources. Plait: Arthur Young, General View of the Agriculture of Hertfordshire (1804), "the farmers complain of it as doing mischief, for it makes the poor saucy";
   the straw-splitter of about 1800, plait sold by the score of yards, straws carried under the left arm and wetted in the mouth (prestonherts.co.uk, Straw plaiting).
   Paper: the excise upon paper by weight, the classes of the Act of 1794 and the ream stamp "First Class" (Maidstone Museum, Whatman's stamp); the date in the mould,
   by which duty was drawn back (Ivybridge Heritage, The early Watermarks); threepence the pound upon the first class from 1803, and the vatman, coucher and layer, from memory.
   Canal: the Kennet and Avon open throughout 28 December 1810, for craft of sixty tons; fifty-seven miles and seventy-nine locks from Newbury to Bath, twenty-nine of them
   in the flight at Devizes; the Bruce tunnel at Savernake, 502 yards, without a towing-path, the boats drawn through by chains along the wall
   (Victoria County History of Wiltshire, iv, Canals; the tunnel's own plaque). Puddled clay is Brindley's method, from memory.
   India: 53 Geo. III c. 155, the trade open to private ships under the Company's licence from 10 April 1814; the Kingsmill of Liverpool, sent to Calcutta in March 1814
   (Wardle, Trans. Hist. Soc. Lancs. and Cheshire, 99); Horsburgh's Directions for Sailing to and from the East Indies (1809 to 1811, two volumes), and painted ports, from memory.
   Posting: the Act of 1779 and "Licensed to let Post Horses" over the door, under a penalty of five pounds; eighteenpence a mile for a chaise and pair, and threepence
   a mile to the boy (Harper, Stage-coach and Mail in Days of Yore; Hoult, Travelling Post, THSLC 72). The Pelican at Speen is a real house. The hot breakfast is the
   coaching-inn trick commonly told of the soup.
   Lottery: Sussex Weekly Advertiser, 1 November 1813: 8,000 tickets, two prizes of 20,000l., drawn from 3 November; "BISH, Stock-Broker, 4, Cornhill, and 9, Charing-Cross",
   who sold "the very last Twenty Thousand Pound Prize"; Swift and Co., 11, Poultry; Richardson, Goodluck and Co.; country agents who were booksellers, druggists and perfumers.
   Hazard, Burne and Co., 93, Royal Exchange (Salopian Journal, 8 September 1813).
   Greatcoats: three yards of dark grey kersey, "loose made", a cape to the elbow, five buttons, white serge across the shoulders, sealed patterns, four sizes by 1812 with
   one coat in thirty-one of the largest, and the contractors of 1808 who hid clippings in the facings to make weight (warof1812.ca, British Army Greatcoats).
   Horses: the game's own premise (hazards.js). Ramsgate was the port of embarkation for Ostend in the spring of 1815.
   Invented: every person named here but Mr Bish, Mr Young, Mr Rennie and Mr Horsburgh; the boats and their names; the tenant's terms at the Bell; the sewing at ninepence;
   the dealer's guinea a head; and the wording of Mr Bish's bill, which is put together from his advertisements. */

VENT_PAPERS.plait = { title:'Fourteenpence the Score',
  text:() => `The room over the wheelwright’s in Kintbury Lane has been whitewashed, and fitted with six forms of deal; and upon these there sit forty girls of the parish, the eldest of them fourteen and the youngest not yet five, each with a bundle of wheat straws under her left arm, and three or four more held ready in the corner of her mouth.

Their mistress is a Mrs Impey, of Dunstable, who came down by the coach with one box, a bonnet of her own plaiting, and a little engine of bone, no longer than a thimble, which parts a straw into seven. She goes along behind the forms with a yard-wand; and as her own fingers are plaiting the whole time, without her once looking at them, a girl has no means of knowing when she is observed.

“Wet it in your mouth, child. A dry straw cracks, and a crack is a penny off the score.”

For the score of yards the Dunstable dealer gives fourteenpence; at which price a girl of nine, when she has got her hand in, may carry home three shillings a week, the school having first stopped its penny in the shilling. ${cap1(pounds(VENTURES.plait.cost))} have found the room, the forms, and Mrs Impey’s fare.

Hartopp, who has it from Mr Young that in Hertfordshire the plait has made the poor saucy, and that a farmer there cannot get a servant, rides over to count the forms. The first to feel it at the Hall is Mrs Bunce; for three shillings a week are seven pounds sixteen in the year, and her scullery girl, who was hired at five pounds and her tea, gives warning upon the Saturday.` };

VENT_PAPERS.papermill = { title:'First Class',
  text:() => `Linen that has been a shirt, a sheet, and at last a clout, comes up from the rag-merchants at Reading in sacks; and in the rag-house below Hatherley Mill six women stand at a bench, each before a scythe-blade set upright with its back towards her, upon which she rips the seams, cuts away the buttons, and sorts what remains into fine, seconds and blue.

The wheel beats them a day and a night in water, until they are a white broth; and this is run into the vat, about which Mr Bew, the Thatcham maker, has set the three men without whom, he says, there is no paper: a vatman to dip the mould, a coucher to turn the wet sheet off it upon a felt, and a layer to part sheet from felt after the press. The mould is a sieve of brass wire, into which the name of your mill, and the figures of the year, have been sewn in wire finer still.

“It’s all in the shake, sir; and a man is born with the shake, or he goes for a coucher.”

The vatman, who says it, is a Maidstone man; and he dips, lifts and shakes, between six and six, some three thousand times.

Nothing leaves the mill but through the hands of the Excise, whose officer rides over from Newbury to weigh every ream in its wrapper, and to strike upon it First Class; for which the King has threepence upon the pound. The mill has had ${pounds(VENTURES.papermill.cost)} of you; and the first ream so stamped goes to Mr Spurling at Wyvern, who holds a sheet of it to his window, reads your name there, and writes upon it, the same afternoon, his account for the agreement with the miller as to the water, of six pounds eleven.` };

VENT_PAPERS.wharf = { title:'Hatherley Cut',
  text:() => `The line is a mile and three furlongs, from the nearest pound of the Kennet and Avon to a wharf below the mill; and though the Company’s engineer ruled it upon the map in an afternoon, the cutting of it is seven months’ work for ninety navigators, who come up from the Devizes locks with their barrows, and build themselves a street of turf huts in the mill meadow.

They dig it five feet deep, and wheel the spoil up planks to the bank. Then the whole bed is lined with clay, wetted, chopped with the spade, and trodden down a few inches at a time by the men’s own boots, until it is three feet thick; and their ganger, a Lancashire man who was upon Mr Rennie’s aqueducts, walks the length of it dry upon the day before the stop-planks are drawn.

“She’ll hold, sir. There’s not a yard of her bottom but I’ve trod it myself.”

She holds. The two locks are another matter with Pocock the miller, who stands upon the upper gate with his watch out while the first boat is passed down, and is understood to be measuring the lockful in sacks of flour.

That boat is the Friendship, of Bath, with fifty tons of coal from the Paulton pits. ${cap1(pounds(VENTURES.wharf.cost))} are sunk in the cut; and the coal that was thirty shillings the ton by wagon is sold over her side at eighteen, the first hundredweight of it being wheeled up the lane, in his master’s barrow, by the wheelwright’s boy.` };

VENT_PAPERS.barges = { title:'Fifty Tons and a Horse',
  text:() => `They lie at West Mills, at Newbury, one astern of the other: the Good Intent and the Perseverance, each of them seventy feet in length and thirteen in the beam, tarred to the gunwale, with a cabin aft in which a man and a boy may sleep, if neither of them turns. Their late owner, who is going out of the trade, is paid ${pounds(VENTURES.barges.cost)} for the two, with their lines, their poles, their horses, and the horses’ collars.

With each boat you take her captain. The captain of the Good Intent is Eli Maslen, who was thirty years upon the old river to Reading, and has been twice to Bristol since the canal was opened; and he gives you the road. It is seven-and-fifty miles from Newbury to Bath, with seventy-nine locks, nine-and-twenty of them in one hill at Devizes; and at Savernake there is a tunnel of five hundred yards, in brick, with no path through it.

“The horse goes over the hill, sir, and I goes under it; and he has the best of that.”

A chain is made fast along the tunnel wall; and by this, hand over hand, in the dark, one man draws fifty tons under Savernake forest, while the boy leads the horse across the top.

Both boats come up to Hatherley wharf upon the Tuesday, and load two hundred quarters of Hartopp’s wheat for Bristol. The horse of the Good Intent, who has at some period of his life drawn two tons upon the Bath road, leans once into the collar; and fifty tons go after him at two miles in the hour.` };

VENT_PAPERS.bellinn = { title:'Licensed to Let Post Horses',
  text:() => `The executors of the late landlord convey the Bell to you in Mr Spurling’s office, for ${pounds(VENTURES.bellinn.cost)}; and you have with it nine beds, a tap, four yellow post-chaises, stalls for thirty horses upon the Bath road, and over the door the five words, in white paint, that the law requires of every man who lets a horse by the mile.

Your tenant is one Titcomb, who was eleven years head waiter at the Pelican at Speen, and has married the cook. He is to pay a hundred pounds a year, and a shilling upon every pair of horses that goes out of the yard; and he will himself have of the traveller eighteenpence a mile for a chaise and pair, with threepence a mile to the boy.

As a house upon the road lives less by its chaises than by its coaches, you move, at the next meeting of the six proprietors at the George, that the Defiance change horses at the Bell, and that her passengers breakfast there. It is carried; and upon the Monday Stride pulls up under the sign at eleven minutes past seven, with his watch already in his hand.

“Twenty minutes, gentlemen. I never yet gave a house nineteen, nor twenty-one.”

Titcomb, who learnt at the Pelican what may be done with twenty minutes, has made the tea with water that was boiling when the horn was heard upon the hill. Fourteen breakfasts are paid for, at two shillings a head; and the ham, which was set before the whole fourteen, and was cut by three, goes back to the larder for the down coach.` };

VENT_PAPERS.indiaman = { title:'Twelve Guns in Paint',
  text:() => `For two hundred and fourteen years no English ship might double the Cape of Good Hope to trade, unless she were the Company’s own; and it is by a licence from the Court of Directors, had upon application in Leadenhall Street under the late Act, that the Hetty of Bristol is now permitted to carry hardware to Bombay. Messrs. Farr and Penny have your draft for ${pounds(VENTURES.indiaman.cost)}, and have entered you for a sixteenth of ship and cargo. Her master, who had her when she was a privateer, writes to each of the owners from the quay.

“Bristol, Tuesday.

Sir,

I am desired by the agents to acquaint you how the ship stands. Her guns are out, all but two that the underwriters would have kept; and where the people slung their hammocks there are stowed four hundred cases from Birmingham, of locks, hinges, buttons and candlesticks, with forty tons of bar iron under them. I have thirty hands where I had eighty, and every man of the thirty is upon wages.

As the Americans are out, we go with ${S.season >= 2 ? 'the convoy that is now making up' : 'the September convoy'}; and I am to look for Bombay in five months. I never was to the eastward of the Cape, nor was my mate; but I have bought Mr Horsburgh’s Directions, in two volumes, by which the Company’s own officers sail, and I read in them every night.

The twelve guns that were landed I have had painted again upon her side, in black upon a white streak. At a mile I should not know the difference myself; and I never yet met the privateer that came nearer than a mile to count.

I am, Sir, your obedient servant,
Thos. Tamlyn.”` };

VENT_PAPERS.contract = { title:'Three Yards of Kersey',
  text:() => `The pattern hangs from a beam in Mr Cripps’s warehouse at Reading, with the Board’s seal upon a tape through its top button-hole: a greatcoat of dark grey kersey, loose made, with a cape that comes down to the elbow, five buttons, and a breadth of white serge within, across the shoulders. Six thousand are to be made exactly like it, at thirty-one shillings the coat; and Hartopp, whose sister Mr Cripps married, and who has brought you over in his gig, walks twice round it with his hands behind him, as he would round a bull.

“Three yards to a man, sir, and four sizes of man. The Board allows of no others.”

Mr Cripps has the proportions by heart. One coat in every thirty-one is to be of the largest size, and the rest are divided equally among the other three; the kersey is cut out upon his own boards, and is sewn in two hundred kitchens of the town, at ninepence the coat.

Your ${pounds(VENTURES.contract.cost)} buy cloth, and make you a partner for a third. The Board pays in bills at ninety days, upon delivery at the Tower; where an Inspector weighs the coats, there having been a house in the trade that made up its weight with clippings sewn into the facings, and then wets one, to measure it when it is dry.

The first bale, of fifty, goes down to the Kennet wharf upon the Monday. Hartopp sees it into the barge; and he is heard to observe to the bargeman, who has not asked, that an army of sixty thousand men presents very great capabilities.` };

VENT_PAPERS.remounts = { title:'Fifteen Hands and Upward',
  text:() => `The Duke’s army wants horses for its wagons; the Commissary at Ostend gives forty pounds for every one landed there sound, of fifteen hands and upward; and as the same horse is to be had in Berkshire for eighteen, you are at Ilsley by eight o’clock upon the market morning, with ${steward()}, who carries a measuring-standard, and with Mr Toomer of Reading, who carries nothing, and looks into mouths.

He is a dealer of forty years’ standing, and is to have a guinea a head for walking them to Ramsgate. A brown gelding is run out before him by a carter’s boy; and the farmer who owns it, being asked the age, replies that it is rising seven.

“Seven, sir. He was seven when I sold him to the brewer, and I’ll not go back on it now.”

The gelding is fifteen hands and an inch by the standard, and is bought, the farmer coming down two pounds. By four o’clock there are forty tied along the rails of the sheep-pens, among them a pair that drew the Oxford wagon, and a grey mare who has stood in a mill. They come, one with another, to eighteen pounds; and the forty being seven hundred and twenty, there remain of your ${pounds(VENTURES.remounts.cost)} ${numWords(VENTURES.remounts.cost - 720)} for shoes, for corn upon the road, for Mr Toomer and his four lads, and for the transport.

They go out of Ilsley the next morning at a walk, in four strings of ten, each horse made fast to the tail of the one before him. It is a hundred and forty miles to Ramsgate pier; and Mr Toomer, who rides behind the last string upon a pony of thirteen hands, undertakes to be upon it by Thursday week.` };

/* The ticket: four papers, taken in turn. The barber at Wyvern is Mr Bish's agent in all of them. */
const LOT_PATTER = [
  () => `The barber at Wyvern has the State Lottery in his window, between a wig-block and a pot of bear’s grease: a bill in red letters, and under it a row of tickets, each of them stamped, and each signed for Mr Bish with a flourish that takes up half the paper. He leaves a farmer lathered in the chair to serve you.

“A whole ticket, sir? I have sold nothing but sixteenths this twelvemonth.”

${cap1(pounds(VENTURES.lottery.cost))} are counted out beside the basin. He writes your name in a copy-book, opposite the number; folds the ticket into a curl-paper; and goes back to the farmer, upon whose chin the lather has by this time dried.`,
  () => `There is a new bill upon the barber’s door at Wyvern, come down from London in the same parcel with his hair-powder; and as he holds that a gentleman ought not to stand reading in the street, he fetches it in, and reads it to you himself, with the razor in his other hand.

“Two of twenty thousand, sir; and Mr Bish says here that he sold the last.”

“BISH, Stock-Broker, 4, Cornhill, and 9, Charing-Cross, begs Leave to remind the Public, that the very last Prize of £20,000 was sold at his fortunate Offices. Tickets and Shares are selling by all his Agents in the Country.”

You pay ${pounds(VENTURES.lottery.cost)} for a whole ticket; and the bill goes back upon the door, with four tacks.`,
  () => `The druggist over the way has turned agent for Swift and Co., of the Poultry, and has put their bill in his window among the leeches; a circumstance which the barber at Wyvern, who had Mr Bish’s tickets before the druggist had any, mentions before you are well through his door.

“Swift is a name, sir, and so is Hazard, and so is Goodluck; but Bish is the office that pays.”

He has the proof of it upon his own shutter, in chalk, where the number of every prize that was sold across his counter is set down; and having allowed you time to count them, he takes your ${pounds(VENTURES.lottery.cost)}, and brings a whole ticket out of the tin box.`,
  () => `The tickets lie spread upon the barber’s counter at Wyvern like a hand at whist, that every customer may choose his own number; and upon this point, he says, no two persons in the town are agreed. The miller’s wife would have the year of her birth, and went away when it was not to be had; the curate took the number of a hymn; and a drover from Ilsley laid his finger upon one with his eyes shut.

“They all come out of the one wheel, sir. I tell them so, and they choose the longer for it.”

You take the ticket that lies nearest, and pay him ${pounds(VENTURES.lottery.cost)} for it.`
];
VENT_PAPERS.lottery = { title:'A Whole Ticket', text:() => LOT_PATTER[((S.flags.lotTickets || 1) - 1) % LOT_PATTER.length]() };
