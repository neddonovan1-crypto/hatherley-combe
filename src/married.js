/* The married children, after the wedding (Ned, 19 Dec 2026: "Once Kitty marries Wray, we only ever hear from her once again. I presume it's the same with
   the other marriages"). In fifteen hundred lives Mrs Wray was sixteen years married and wrote home 0.8 times; and each of the newer husbands had one letter,
   which came round again word for word. Loaded after sheriff.js. Written in the Hatherley hand (docs/voice/VOICE.md).

   Every marriage has a rail of its own, as Mrs Edmund has at the Hall (src/family.js): papers sent for from the wedding day, some two years apart, which come
   whatever else the quarter holds. The old letters stay in the pool between them.

     Mrs Wray       wrayGibbon, wrayTimber, wrayFont, wrayCoronet (1811 or after: she is a Viscountess)
     Mrs Purefoy    purWheat, purBook, purPony, purPack
     Mrs Peverell   pevPin, pevPrize, pevProxy, pevHalfPay (the peace: a farm in hand may be let to him)
     Mrs Vane       vaneBoy, vaneGeorge (after the carrier's cart)
     Mrs Pinch      pinTurtle, pinSugar; and when she is a widow pinCards, pinOffer (the mortgage)
     Mrs Oakes      oakForty, oakSermon, oakSlates, oakFever
     Mrs Lyde       lydBox, lydNames, lydLinnaea, lydWall; at Verdun lydPerregaux, lydWirion
     Mme Dubreuil   dubHundred (the spring of 1815)
     Mrs Edmund     under her own roof meCall, mePew, meWalk; for any wife meCradle; for Miss Loveday meLoveday
     famChristmas   who sits down at the Hall, in the pool

   Kept in S.flags: kitWedT (the quarter she married), kitLast, kitBoy, kitGirl (names), wrayLoan, wrayTrees, wrayPeer, purBooks, purPack (hounds, land, both),
   pevPrize (won, lost, let, note), pevFarm (the farm's id), barnabyHall, pinKnown, pinSugar, pinCards (oakes, home, none), pinOffer, oakCoals, oakSchool, oakFever,
   lydNames, lydWall, lydPaid, lydWirion, dubHundred, edmWedT, meOwnLast, mePew, edmGirl2 (her name), meLoveday.
   Invented: every person and house not already in the game. Of record: the dry fog of the summer of 1783; Dr James's Powder; Dr Valpy of Reading School;
   the banker Perregaux at Paris, through whom the prisoners had their money; General Wirion, who commanded at Verdun until 1810 and was paid by the prisoners
   for most things; the fortress of Bitche; the window tax; the Linnean Society, which admitted no lady. */

const kitWed = () => S.flags.kitWedT === undefined ? 0 : S.t - S.flags.kitWedT;
const kitChild = () => S.flags.kitBoy || S.flags.kitGirl || '';
const squireFirst = () => S.name.split(' ')[0];
const letFarm = () => (S.farms || []).find(f => !f.void && f.tenant && !TENANT_IS(f) && !f.flush && f.id !== 'grange') || null;
const voidFarm = () => (S.farms || []).find(f => !!f.void && handOpen(f)) || null;

/* ================= The Hon. Mrs Wray, at Stanmere ================= */

ev({ id:'wrayGibbon', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-stanmere', say:'', who:() => 'wray', cond:() => K() === 'wray' && !F('wrayPeer'), title:'The Fifth Volume',
  text:() => `Mr Wray is come to Hatherley for a week of the partridges, with two guns, a servant, and the fifth volume of Mr Gibbon in the lid of his dressing-case; and as he has engaged to Kitty that he will read ten pages a day wherever he may be, he reads them at your table when the cloth is drawn, with his finger under the line.

Upon the Wednesday the finger stops.

“There is a thing here, sir, that I cannot get over. They are killing one another at Alexandria about a word; and Kitty says that the whole difference is one letter in the middle of it. She has written out the two words upon a card.” He lays the card beside your glass. “I was to ask you which party was in the right. She said that you would know.”

The two words are in Greek${T('oxford') ? '; and you left Oxford in your fifth term' : ''}. The servants have not yet gone out of the room.`,
  choices:[
    {t:'Tell him what you remember of it.', go:() => { add({family:2}); reg('wray', 1, 'You explained the Arians to him'); reg('kitty', 1);
      return `You tell him that the one party held the Son to be of the same substance with the Father, and the other of a like substance; that the Church declared for the first at Nicaea; and, your recollection giving out at about that place, that the Emperors were afterwards of both opinions by turns.

He hears you with his mouth a little open, and writes “same” upon the card.

“Then I am for the same, sir. I should not care to be thought only like a thing.”

Kitty writes from Stanmere within the fortnight, that he has explained the Arian heresy to his father at dinner, before eleven people; and that Lord Stanmere, having heard him to the end, said that there was a great deal of fog in the year ’83.`; }},
    {t:() => 'Send down for ' + vicarNow() + '.', if:() => parson() !== 'Edmund', go:() => { add({family:1}); if (parsonId()) reg(parsonId(), 1, 'You sent for him to explain the Arians');
      return `${cap1(vicarNow())} is fetched up from his own dinner, and is given a glass, and the card.

He speaks for fifty minutes by the clock upon the chimney-piece; in which time he has the Council of Nicaea assembled, heard, and dissolved, and three Emperors buried. Augustus follows him as far as the first Emperor. His eyes are then seen to close; and his finger, which has not left the page, keeps the place for him until the tea comes in.

“A very attentive young man,” says ${vicarNow()} at the door. “He did not once interrupt.”`; }},
    {t:'Shut the book, and take him out after the birds.', go:() => { add({family:1}); reg('wray', 2, 'You shut Mr Gibbon and took him shooting');
      return `You shut the volume upon the card, and tell him that the Arians have waited fourteen hundred years, and may wait until the frost.

He shoots as he reads, slowly, and with great attention to each bird; and you bring home nineteen brace in the four days. The fifth volume is found upon the hall table after his chaise is gone, and is sent after him by the carrier, for one shilling and twopence.

“He is forty pages behind,” Kitty writes, “and says that it was by your orders. I have fined you both.”`; }}
  ]});

ev({ id:'wrayTimber', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'suitWray', say:'', who:() => 'wray', cond:() => K() === 'wray' && !F('wrayPeer'), title:'What Is Charged upon It',
  text:() => `Mr Pettiward gets down from the Bath coach a second time; is given the same sherry; and lays upon the library table a half-sheet, which you take to be own brother to the last.

“His lordship’s roof, sir, of which you have heard, is come through into the long gallery; and the plumber will not go up without two hundred pounds in his hand. It is proposed that the family should be accommodated with eight hundred pounds, for three years, at five per cent., upon the security of the timber in Stanmere Park; where there are, by the woodward’s book, eleven hundred oaks fit to fell.”

There is a line from Kitty by the same coach, which has not been shown to Mr Pettiward.

“Papa, It rained into the gallery on Sunday, upon a Wray in armour, and they have set a foot-bath under him. I am told that I know nothing about the trees.”`,
  choices:[
    {t:'Lend the eight hundred.', note:'£800', go:() => { fl('wrayLoan', S.t); add({money:-800, standing:1}); reg('wray', 2, 'You lent Stanmere eight hundred pounds'); reg('henrietta', 1);
      return `The draft is upon Tidmarsh’s; and Mr Pettiward, having read it once, folds it into the same pocket-book.

A bond comes down from Lincoln’s Inn within the week, upon which his lordship’s name is written very large, and the word “timber” very small. The plumber goes up. The Wray in armour is taken out of the foot-bath, and wiped.

The first year’s interest is paid at Lady Day, in a draft of Mr Pettiward’s. The second comes in Kitty’s hand, a fortnight late, in two notes of the Hertford bank and nine guineas.`; }},
    {t:() => `Send ${steward()} into Hertfordshire to count the oaks.`, note:'£12', go:() => { fl('wrayTrees'); add({money:-12}); stewReg(1, 'You sent him to count Lord Stanmere’s oaks'); reg('kitty', 2, 'You had the Stanmere timber counted');
      return `${steward()} is six days gone, with a tape, and comes home with his boots ruined.

“There are six hundred and forty oaks standing, sir, where the book has eleven hundred. Four hundred of them carry a red cross, for a timber-merchant at Hertford, who paid for them in the year ’98 and has not yet sent his wagons. The rest have a white one. I could not learn the name of the white gentleman; but he is of Lincoln’s Inn, and I believe it to begin with a P.”

Mr Pettiward, to whom you repeat this, finishes his sherry, and desires to know at what hour the up coach goes through Wyvern.

“I walked round with Mr ${steward()}, Papa,” Kitty writes, “and held the other end of the tape. I am still told that I know nothing about the trees.”`; }},
    {t:'Decline. You do not lend upon another man’s trees.', go:() => { reg('wray', -1, 'You would not lend upon the Stanmere timber');
      return `“I do not lend upon trees, Mr Pettiward, which I have not seen, in a park which is not mine.”

He bows, and takes up the half-sheet.

The plumber does not go up. The long gallery is locked, and the key hung in the steward’s room; and the Wray in armour is carried down by four men into the hall, where he stands at the foot of the great stair, a good deal in the way of the footmen.`; }}
  ]});

ev({ id:'wrayFont', follow:true, hen:false, rank:'family', at:'hall', who:() => 'wray', cond:() => K() === 'wray' && !F('wrayPeer') && !kitChild(), title:'A Fourth Remark from Lord Stanmere',
  text:() => `Kitty was brought to bed of a boy upon the ninth; and you are at Stanmere for the christening, where there are a hundred and four windows, and where, as the carriage comes up the avenue, you count one-and-thirty of them with the shutters up.

Lord Stanmere, who is seventy-three, receives you in the library, standing, with his back to a grate in which there is no fire.

“There was a fog in the year ’83, sir, that lasted the summer through. The sun was the colour of a new halfpenny. My turnips never came up.”

He then rings for his man. You learn upon the stairs, from Lady Stanmere, that the child is to be Marmaduke, there having been a Marmaduke Wray at Stanmere since Bosworth; and in the stable-yard, from Augustus, that Kitty has another name in her head, which he has promised not to say.`,
  choices:[
    {t:'Marmaduke let it be; and fifty guineas put by for the boy.', note:'£52', go:() => { fl('kitBoy', 'Marmaduke'); add({money:-52, standing:1}); reg('wray', 1, 'You put by fifty guineas for his son');
      return `The Viscount’s brother, who is a Dean, christens him Marmaduke Augustus, out of a silver bowl with a dent in it, which was got at Naseby.

The child roars from the first word to the blessing; and Lord Stanmere, who has stood the whole time with his hand to his ear, is heard to tell the Dean in the vestry that it is a very quiet infant.

The fifty guineas go into the Three per Cents, in Kitty’s name as trustee. She has asked that Mr Pettiward may not be troubled with it.`; }},
    {t:'Ask that he may carry your own name after it.', go:() => { fl('kitBoy', 'Marmaduke'); add({family:2}); reg('henrietta', 1, 'Her grandson carries a Hatherley name');
      return `You ask it of Lady Stanmere, who carries it to his lordship; and his lordship, having had it said to him twice, considers of it with his eyes shut.

“${squireFirst()}. Had a coachman of the name. Sober man.”

The Dean christens him Marmaduke ${squireFirst()}. ${hh(`Henrietta writes the two names out that evening upon the fly-leaf of her Prayer Book, the second in rather the larger hand.`, `You send the two names to Gay Street; and Henrietta writes back that she has entered them in her Prayer Book.`)}`; }},
    {t:'Go up, and ask Kitty.', go:() => { fl('kitBoy', 'Edward'); add({family:3, standing:-1}); reg('kitty', 2, 'You asked her what her son should be called'); reg('wray', 1);
      return `Kitty is upon a sofa, with the child in a basket beside her, and the sixth volume open upon her knee.

“Edward, Papa. After Mr Gibbon. Augustus has had more good of him than of any Wray in the gallery; and I think that it should be owned.”

You say at dinner that you have a fancy for the name of Edward; and nobody at that table being willing to ask a guest his reasons, the Dean christens him Edward Marmaduke.

Lady Stanmere learns upon the following morning for whom he is called. She has it from Augustus, who supposed that she knew.`; }}
  ]});

const wrayPaid = () => { if (!F('wrayLoan')) return ''; add({money:920}); delete S.flags.wrayLoan;
  return `\n\nThere comes with it a draft upon Hoare’s for nine hundred and twenty pounds, being the eight hundred lent upon the timber, with the interest that was behind; and the bond, cancelled, with a line through his late lordship’s name.`; };
ev({ id:'wrayCoronet', follow:true, hen:false, rank:'family', at:'hall', who:() => 'kitty', cond:() => K() === 'wray' && !F('wrayPeer') && S.year >= 1811, title:'Black Wax under a Frank', say:noHead,
  text:() => `There is a letter from Kitty, sealed with black, and franked in a hand which you have not seen upon the outside of a letter before. It is Augustus’s; and the one word of it is “Stanmere.”

“My dear Papa, Lord Stanmere died upon Thursday, in his chair, at a quarter before five, having asked whether dinner was late. He had told the physician in the forenoon that it was the wettest season since the year ’83. I have had the books carried up from the steward’s office, which nobody had sent for since Lady Stanmere was a bride. There are the windows; there is the roof; there are two annuities to persons at Brighton, whom nobody will describe to me; and there is an estate in the county of Mayo, which has paid nothing since the Union. Augustus signs whatever is put before him, and asks me afterwards what it was. Might ${steward()} be spared to me for a month? I am, my dear Papa, your affectionate daughter, C. STANMERE.”

It is the first time that she has signed so. ${hh('Henrietta has the letter for three days, and it comes back to you from Marsh Court.', 'You send it on to Gay Street, whence it does not come back.')}`,
  choices:[
    {t:() => `Lend her ${steward()} for the month.`, go:() => { fl('wrayPeer'); add({standing:2, family:2}); stewReg(1, 'You lent him to Lady Stanmere'); reg('kitty', 3, 'You lent her your steward when she came to Stanmere');
      return `${steward()} is seven weeks gone, and comes home in a new hat.

He has seen the two persons at Brighton, who are neither of them young, and has compounded with both. The Mayo estate is let to a Scotchman, upon a lease. Forty-one windows are bricked up, upon the north side, where there was nothing to look at but the laundry.

“Her ladyship casts a column quicker than I do, sir,” he says. “I should not wish it mentioned in the parish.”${wrayPaid()}`; }},
    {t:'Go to Stanmere yourself.', note:'£20', go:() => { fl('wrayPeer'); add({money:-20, standing:2, family:4}); reg('kitty', 3, 'You went to her at Stanmere'); reg('wray', 1);
      return `You are a fortnight at Stanmere, and sit ten days of it at the steward’s table, with Kitty upon the other side, and the books of thirty years between you.

She reads the figures out, and you write them down; and upon the eleventh day there is a single sheet, with what the estate owes upon the left hand, and what it gets upon the right. It is the first such sheet that has been made at Stanmere in the present reign.

Augustus looks in at the door each afternoon, and is sent away. He is in the last volume, and has begun, as he tells you at the carriage step, to read rather slower.${wrayPaid()}`; }},
    {t:'Write that she should shut up the north wing.', go:() => { fl('wrayPeer'); add({standing:2}); reg('kitty', 1);
      return `You write that a house of a hundred and four windows, with two people in it, may very well do with sixty.

The north wing is shut, and the windows of it bricked. The Dowager, whose rooms were there, removes to Bath with her maid and nine trunks, and writes from Laura Place that she has not been so warm since her marriage.

Kitty keeps the books herself; and in the autumn she sends you a brace of pheasants, with a note of what they cost her to rear.${wrayPaid()}`; }}
  ]});

/* What is said of her when she is a peeress. */
{ const role = KITTY_ROLE.wray, bio = KITTY_BIO.wray, end = KITTY_END.wray;
  KITTY_ROLE.wray = () => F('wrayPeer') ? 'The Viscountess Stanmere' : role();
  KITTY_BIO.wray = () => F('wrayPeer') ? `She married Lord Stanmere’s heir, and is now the Viscountess; who keeps the books of Stanmere with her own hand, and has shut up as many of its hundred and four windows as she could not afford to look out of.` : bio();
  KITTY_END.wray = () => F('wrayPeer') ? `His daughter is the Viscountess Stanmere. She keeps the books of that house herself. Her husband has read Mr Gibbon through, aloud.${F('kitBoy') ? ' Their son is ' + F('kitBoy') + '.' : ''}` : end() + (F('kitBoy') ? ' Their son is ' + F('kitBoy') + '.' : '');
  const m0 = marks; marks = function(){ const m = m0(); if (K() === 'wray' && F('wrayPeer')) { m.why.standing.push('+2 Your daughter a Viscountess'); m.standing = clamp(m.standing + 2, 5, 95); } return m; }; }

/* ================= Mrs Purefoy, at Shalbourne ================= */

const purTenant = () => { const f = letFarm(); return f ? {who:f.tenant, at:f.name} : {who:'your bailiff', at:'the home farm'}; };
ev({ id:'purWheat', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'hunt', say:'', who:() => 'purefoy', cond:() => K() === 'purefoy', title:'Ranunculus at Fault',
  text:() => { const p = purTenant(); return `The Shalbourne harriers, having found a hare at ten o’clock upon their own side of the county, are at two in the afternoon upon ${p.at}; where she runs the whole length of the young wheat, with three-and-twenty couple of hounds behind her, and nine gentlemen on horseback behind the hounds.

${cap1(p.who)} is in the book-room by four, with a paper.

“Eleven acre, sir. They went up un, and they come down un. I make it five pound.”

The paper is still in your hand when Giles Purefoy rides in at the gate upon the grey, having come eleven miles round by the turnpike that he might not cross the wheat a second time. He takes off his hat, and keeps his saddle.

“Hounds were wrong, sir. Sorry for it.”

He has now said seven words; and he waits, with the hat against his knee, to learn what they will cost him.`; },
  choices:[
    {t:'Pay the five pounds yourself, and say no more of it.', note:'£5', go:() => { const p = purTenant(); add({money:-5, goodwill:1}); reg('purefoy', 1, 'You paid for the wheat his hounds ran over');
      return `Having paid ${p.who} the five pounds across the table, you tell your son-in-law that wheat grows again; upon which he puts on his hat, and rides home by the turnpike.

In the week following, a boy from Shalbourne leads over a hound puppy upon a string, to be walked at ${p.at} until it is of an age to enter; and with it a line in Kitty’s hand, to say that the puppy is called Rumex, that it is the best of the litter, and that Giles chose it himself.`; }},
    {t:'Send the paper on to Shalbourne.', go:() => { const p = purTenant(); add({goodwill:2});
      return `You put the paper under a cover, and direct it to old Mr Purefoy.

The groom who carried it brings back five guineas and four lines.

“Shalbourne, Friday. Dear Sir, I have hunted this country forty years, and have paid for more wheat in it than ever I ate. Your man has made a fair bill. I have seen them at twice the money for half the ground. Yours &c., JNO. PUREFOY.”

The five guineas are shown at the George upon market day, by ${p.who}, one at a time.`; }},
    {t:() => T('hunt') ? 'Have the hunter saddled, and go out with them on Thursday.' : 'Have the cob saddled, and go out with them on Thursday.', go:() => { add({goodwill:-2, family:2}); reg('purefoy', 2, 'You came out with the Shalbourne harriers'); reg('kitty', 1);
      return `The one is told that he shall be paid at the audit; the other, that you will see for yourself what his hounds can do.

They find upon Thursday in the Shalbourne turnips; and ${T('hunt') ? 'you are up with them the whole of the fifty minutes' : 'the cob, who has not galloped since your uncle’s time, carries you for fifty minutes within sight of the last horse'}. It is Ranunculus that turns her; and Giles, across two fields, takes off his hat.

At the gate there is Kitty upon a pony, with the kennel book open upon the pommel; and before the hounds have done breaking up the hare she has entered the run.`; }}
  ]});

ev({ id:'purBook', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-shalbourne', say:'', who:() => 'kitty', cond:() => K() === 'purefoy' && !F('purPack'), title:'The Kennel Book',
  text:() => `Kitty has driven herself over from Shalbourne in the gig, eleven miles, with the kennel book in a green baize bag; and she opens it upon the library table, at a page that is ruled in her own hand.

“Oatmeal, a hundred and sixty pounds. Flesh, sixty-four. The huntsman, the whip and the feeder, seventy-eight, and their coats. Six horses, at five-and-twenty pounds a horse, which is under the truth. The farrier. The walks. I have cast it three times, Papa. It is four hundred and twelve pounds in the year.”

She shuts the book.

“Mr Purefoy tells everybody that the hounds stand him in ninety. He has said it since the year ’80, and I think that he believes it. Giles has never cast anything in his life. Am I to tell them?”`,
  choices:[
    {t:'She is to tell the old gentleman, with the book open.', go:() => { fl('purBooks'); add({family:2}); reg('kitty', 2, 'You bade her show old Mr Purefoy the kennel book'); reg('purefoy', 1);
      return `She tells him after dinner, with the book open, and a candle moved to his elbow.

Old Mr Purefoy puts on his spectacles, and reads the page from the oatmeal to the foot, moving his lips at the figures. He says nothing whatever. He takes his candle at nine.

At breakfast he lays beside her plate the key of the estate desk, upon a bit of whipcord.

“You had better have the rest, my dear. I have been afraid to look these ten years.”`; }},
    {t:'She is to tell Giles, and nobody else.', go:() => { add({family:1}); reg('kitty', 1);
      return `She tells him in the kennel, that being the one place in which he is known to attend.

“Four hundred?” says Giles; and for some minutes he says nothing else.

Within the month two hunters are gone to a dealer at Marlborough, the second of which he had bred; the feeder is found a place with Lord Cullerne; and the hounds go out two days in the week, where they went out three. His father, observing that the lad is off his feed, sends for the farrier to him.`; }},
    {t:'Tell her that hounds are not kept by arithmetic.', go:() => { reg('kitty', -1, 'You would not have the kennel book shown'); reg('purefoy', 1);
      return `“A pack of hounds, my dear, was never yet kept by arithmetic.”

“No, Papa. It is kept by oatmeal.”

She puts the book into its bag, and drinks a dish of tea, and drives home.

The column is carried on from that day in red ink, upon the last leaves of the book, where nobody at Shalbourne has ever had occasion to look; and at each Christmas she rules it off, and writes the sum below.`; }}
  ]});

ev({ id:'purPony', follow:true, hen:false, rank:'family', at:'hall', who:() => 'purefoy', cond:() => K() === 'purefoy' && !kitChild(), title:'Entered to Hare',
  text:() => `Kitty’s boy, who was christened John Giles at Shalbourne church, and was two years old upon Tuesday, is to be seen this morning in the stable-yard there, in a basket saddle, upon a Shetland pony of eleven hands.

His father has the leading-rein. The old huntsman, who is past his work, and is kept, walks behind with both hands held out; and old Mr Purefoy is at the mounting-block with his watch.

“His father was upon a horse at three, sir. We are a twelvemonth forward.”

Kitty stands at the harness-room door, with her arms folded.

“Say something, Papa. They have heard it from me.”`,
  choices:[
    {t:'Give the boy a silver mug, and hold your tongue.', note:'£6', go:() => { fl('kitBoy', 'John'); add({money:-6}); reg('purefoy', 1);
      return `You say that it is a very pretty pony; and you give the mug.

The boy goes eleven times round the yard, and is lifted down asleep. The mug is put upon the nursery shelf; whence it is taken, before he is three, to measure corn for the pony.

“You were of no use at all, Papa,” says Kitty at the carriage door; and she puts up her face to be kissed.`; }},
    {t:'Tell Giles that the boy may wait until he asks for it.', go:() => { fl('kitBoy', 'John'); add({family:1}); reg('kitty', 1, 'You spoke for her in the stable-yard');
      return `“Let him wait for the saddle, Giles, until he can ask for it.”

Giles considers of this the whole way round the yard.

“He asked this morning, sir.”

“What did he say?”

“He said, Up.”

Kitty laughs, which she had not meant to do. The basket saddle stays; but it is settled before you go that the old huntsman is to walk at the pony’s head, and no longer at his tail.`; }},
    {t:'Send over the old pony from Hatherley.', go:() => { fl('kitBoy', 'John'); add({family:3}); reg('kitty', 2, 'You sent her boy the old Hatherley pony'); reg('purefoy', 1);
      return `There is at Hatherley a grey pony of two-and-twenty, which carried Edmund, and after him Kitty, and has not within the memory of the stable gone out of a walk. You send him over upon the Thursday, with his own saddle.

Giles walks round him twice, and feels his legs.

“He will do, sir,” he says at last. “He will not do anything else.”

The Shetland is sold at Hungerford fair. The grey carries John Giles to the meet at four years old, and stands the whole morning at the covert side, eating the hedge.`; }}
  ]});

ev({ id:'purPack', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-shalbourne', who:() => 'kitty', cond:() => K() === 'purefoy', title:'Dr James’s Powder', say:noHead,
  text:() => `There is a letter from Kitty, of two sheets, and a line upon the second in another hand.

“My dear Papa, The distemper is in the kennel, and we have buried four couple. I have nineteen couple in the laundry, upon straw; and they have Dr James’s Powder in butter every four hours, by the kitchen clock, which I give myself, there being nobody else here who can be trusted to count. Giles sits up with them. I found him this morning asleep against the copper, with Reseda’s head upon his boot.

Old Mr Purefoy died upon Tuesday se’nnight, very easily. He asked how the young hounds did, and was told a lie. The will has been read to us; and with it a mortgage upon Shalbourne of six thousand pounds, at five per cent., of which neither of us had heard. Giles says that we must put down the hounds, or sell the Froxfield farm; that he cannot tell which; and that I am to ask you.”

Below it there are four lines, in a round hand.

“Sir, I should be obliged for your opinion. The hounds have been here since my grandfather. So has the farm. Yours, G. PUREFOY.”`,
  choices:[
    {t:'Sell the farm, and keep the hounds.', go:() => { fl('purPack', 'hounds'); add({family:2}); reg('purefoy', 3, 'You told him to keep his hounds'); reg('kitty', -1);
      return `You write that a farm may be bought again, and a pack that has been ninety years in making may not.

The Froxfield farm is sold in the spring to Miss Bell’s father, for four thousand two hundred pounds. Seventeen couple come through the distemper; and Giles, having read your letter, is observed by Kitty to fold it, and to put it into the pocket where he keeps the list of the entry.

“We have two thousand acres now, and the hounds,” she writes. “I have begun a new page.”`; }},
    {t:'Keep the land, and put down the hounds.', go:() => { fl('purPack', 'land'); add({family:-1}); reg('purefoy', -2, 'You told him to put down his hounds'); reg('kitty', 2, 'You told Shalbourne to keep its land');
      return `You write that land pays a mortgage, and that hounds never paid anything.

Seventeen couple come through the distemper, and go in one lot to a gentleman in Wiltshire, at three guineas the couple. Giles sees them into the cart himself, and calls each over by the whole of its name.

Ranunculus he keeps back. The old hound lies in the hall at Shalbourne, upon the mat; and his master, who has taken to farming, has given the cart-horses their names out of the same book.`; }},
    {t:() => F('purBooks') ? 'Keep both. Kitty has the desk, and may find the money.' : 'Keep both, and let the great house.', go:() => { fl('purPack', 'both'); add({family:3}); reg('kitty', 2, 'You told Shalbourne to keep both, and trusted her to find how'); reg('purefoy', 2);
      return `You write that they need part with neither, if they will part for a time with the house.

Shalbourne is let, furnished, for seven years, to a gentleman come home from Bengal, who gives three hundred and fifty pounds a year for it, and is afraid of the hounds. Giles and Kitty remain at the Lodge, which has six rooms; the pack is brought down to fifteen couple; and the mortgage, by ${F('purBooks') ? 'her own reckoning in the estate desk' : 'Kitty’s reckoning'}, will be off in eleven years.

“The Bengal gentleman has asked whether they bite,” she writes. “Giles has told him that they are harriers.”`; }}
  ]});
{ const end = KITTY_END.purefoy;
  KITTY_END.purefoy = () => (F('purPack') === 'land' ? `His daughter is Mrs Purefoy, of Shalbourne. The hounds are gone into Wiltshire. The cart-horses have Latin names.` : F('purPack') === 'both' ? `His daughter is Mrs Purefoy. Shalbourne is let to a gentleman from Bengal, and she lives at the Lodge. She keeps the kennel book, and the other books.` : end()) + (F('kitBoy') ? ' Her boy rides to the meet.' : ''); }

/* ================= Mrs Peverell, at Gosport ================= */

ev({ id:'pevPin', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-gosport', say:'', who:() => 'kitty', cond:() => K() === 'peverell' && S.year <= 1813, title:'The Pin Has Not Moved',
  text:() => `Kitty is come up from Gosport by the Southampton coach, with one trunk, and the chart rolled in an oilcloth; and the chart is now upon the wall of her old room, where the pin stands off Toulon, as it has stood since the last letter.

That was five months ago. She says nothing of it at dinner, and talks of the price of coals at Gosport, and of a Captain’s lady there who keeps a monkey; but it is known from Mrs Bunce that her candle was burning at two.

She is down before you in the morning, and has made the tea.

“The Mediterranean packet was looked for upon the fourth, Papa. I do not ask you to do anything.”`,
  choices:[
    {t:'Write to the Secretary of the Admiralty.', if:() => !T('captain'), go:() => { add({family:2}); reg('kitty', 2, 'You wrote to the Admiralty when the Captain was not heard of');
      return `You write to the Secretary; and in nine days there is an answer from a clerk, upon a quarter-sheet.

“Sir, I am commanded by my Lords Commissioners to acquaint you, that they have no intelligence of His Majesty’s ship named in your letter later than the 14th ultimo, when she was spoken off Cape Sicié, all well.”

Kitty reads it twice, and moves the pin a quarter of an inch. Upon the Thursday following there are three letters from him by one post, numbered eleven, twelve and fourteen; and she will not be easy, as she tells you, until she knows what was in thirteen.`; }},
    {t:'Write to Sir Digby Frome, at the Board.', if:() => T('captain'), go:() => { add({family:3, standing:1}); reg('kitty', 3, 'You wrote to the Board when the Captain was not heard of');
      return `You write to Sir Digby Frome, who was your First in the Dryad, and has a chair at the Board; and he answers by return, in his own fist, upon a sheet that has been used before for a sum.

“Dear ${S.sur}, Your son-in-law carried away his foremast in a levanter, and is gone into Malta to get another. His letters went by the Smyrna convoy, which is in the Downs, windbound. Tell the young lady from me, that a frigate which is not heard of is a frigate about her business. Yrs &c., D. F.”

Kitty moves the pin to Malta with her own hand; and the letters come on Thursday, three of them, with the sea-water dried white upon the covers.`; }},
    {t:'Go down to Gosport with her, and wait there.', note:'£14', go:() => { add({money:-14, family:4}); reg('kitty', 3, 'You waited with her at Gosport for the Captain’s letters');
      return `You are a fortnight in her lodging at Gosport, where the windows look upon Spithead, and where there is a telescope screwed to the sill.

She names every ship to you as it comes round St Helens, by the cut of the topsails, before the signal station has made out the number; and you find, upon asking the Port Admiral’s secretary at the Sally Port, that she has been right eleven times in twelve.

Upon the twelfth day it is a store-ship from Malta, with a bag for Gosport. There are three letters in it. She reads them at the window, standing, and gives you the second to hold.`; }},
    {t:'Tell her what five months is, at sea.', go:() => { reg('kitty', -1, 'You told her that five months was nothing');
      return `${T('captain') ? 'You tell her that you were once seven months upon the Jamaica station without a line from England, and that your own mother put on black for you in the sixth.' : 'You tell her that Mrs Loveday’s brother was eleven months unheard of in the last war, and came home fat.'}

“Yes, Papa.”

She goes back by Thursday’s coach, with the chart. The letters are at Gosport before her: three of them, a month old, and all well.

“You were quite right,” she writes. “I should be glad, another time, if you could be wrong for a day or two first.”`; }}
  ]});

ev({ id:'pevPrize', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-gosport', who:() => 'kitty', cond:() => K() === 'peverell' && S.year <= 1814, title:'Half a Polacre', say:noHead,
  text:() => `There is a letter from Kitty, from Gosport, with the copy of another inside it.

“My dear Papa, You will remember a polacre laden with oil, which was to new-roof Hatherley church. She was carried into Malta; where a merchant of Trieste has since claimed her for a neutral, upon papers which the Captain’s agent thinks a great deal newer than the ship. The proctor will not appear in the Vice-Admiralty Court without two hundred pounds. The Captain is at sea, and cannot sign; ${F('peverellSettled') ? 'the trustees will not move without him' : 'the Three per Cents stand in his name'}; and if nobody appears, the oil goes back to Trieste, and the captors pay the costs. His share, if she is condemned, the agent sets at nineteen hundred pounds. I have forty-one pounds in the house.”

The copy is of the proctor’s letter. It is in Italian and English, and says the same in both.`,
  choices:[
    {t:'Send the two hundred, and take the chance of the judge.', note:'£200', go:() => { add({money:-200}); reg('kitty', 2, 'You found the proctor’s fee at Malta'); reg('peverell', 2, 'You defended his prize when he could not');
      if (chance(0.6)) { fl('pevPrize', 'won'); add({money:250, family:3});
        return `You send it to the agent at Portsmouth, who has a correspondent at Valletta.

The cause is heard in the autumn. The merchant of Trieste produces his papers; the judge holds them to the window; and the polacre is condemned, with her oil, as good and lawful prize to the captors.

Kitty sends back the two hundred pounds, by the agent’s draft; and with it fifty more, in a separate cover, upon which the Captain has written from sea, “For the church roof, if it should want one.”`; }
      fl('pevPrize', 'lost'); add({family:1});
      return `You send it to the agent at Portsmouth, who has a correspondent at Valletta.

The cause is heard in the autumn; and the judge, having held the papers to the window, finds for the merchant of Trieste, with costs, and demurrage at four dollars a day.

“The oil is gone home,” Kitty writes, “and the Captain is three hundred pounds the worse, beside what is owing to you. He says that he will take the next under the judge’s own windows. I am to pay you twenty pounds at each quarter-day, and I have entered the days.”

She pays the first of them at Christmas.`; }},
    {t:'Lend it to her upon a note of hand, as you would to a neighbour.', note:'£200, to come back with interest', go:() => { fl('pevPrize', 'note'); add({money:10, family:-1}); reg('kitty', -1);
      return `You send the two hundred pounds, and with it a note of hand for her to sign, at five per cent.

She signs it, and sends it back by return of post.

Whether the polacre is condemned you do not learn from her. But upon the same day of the next year there comes to Hatherley, by the Portsmouth carrier, a packet of two hundred and ten pounds, in the notes of a Gosport bank; and she has written her name across the back of every one.`; }},
    {t:'Advise her to let the oil go.', go:() => { fl('pevPrize', 'let'); reg('peverell', -1, 'You let his polacre go back to Trieste');
      return `You write that two hundred pounds in the hand of a Maltese proctor is two hundred pounds at sea, and that she had better keep her forty-one.

Nobody appears. The polacre is restored, and sails for Trieste with her oil; and the captors’ costs come to sixty pounds, of which the Captain’s part is paid by his agent.

His answer is four months in coming. “He says that he would have fought it,” Kitty writes; “and he says that he is glad I did not ask him.”`; }}
  ]});

const pevSta = () => S.year <= 1805 ? 'off Cadiz' : S.year <= 1812 ? 'upon the Toulon station' : 'upon the coast of America';
ev({ id:'pevProxy', follow:true, hen:false, rank:'family', at:'hall', who:() => 'kitty', cond:() => K() === 'peverell' && !kitChild() && S.year <= 1814, title:'By Proxy',
  text:() => `Kitty was brought to bed of a girl at Gosport upon the second; and the child is to be christened in the Dockyard chapel, the Commissioner’s lady having offered to stand.

The Captain is ${pevSta()}. He was written to in the spring, to know what a boy should be called, and what a girl; and as no answer is come, and the chaplain of the Dockyard goes to sea himself upon Friday, you are desired to stand at the font in the father’s place, and to give the name.

“I shall like whatever you say, Papa,” Kitty writes. “I have thought of several, and have gone off them all.”`,
  choices:[
    {t:'Henrietta, for her grandmother.', go:() => { fl('kitGirl', 'Henrietta'); add({family:2}); reg('henrietta', 2, 'You named Kitty’s girl for her');
      return `You name her Henrietta; and the chaplain, who has his sea-chest corded in the vestry, has done with her in nine minutes.

${hh('Henrietta, who was not well enough to travel, has the news by the same night’s post, and is well enough upon the Saturday to drive into Wyvern and mention it.', 'You write to Gay Street the same night; and Henrietta mentions it in the Pump Room upon the Saturday.')}

The Captain’s letter comes in the fourth month after. “If it is a girl,” he writes, “I should wish her to be Jane, after my mother.” She is called Jenny at Gosport from that day; and it is her grandmother alone who writes to her as Henrietta.`; }},
    {t:'Catherine, for her mother.', go:() => { fl('kitGirl', 'Catherine'); add({family:2}); reg('kitty', 1);
      return `You name her Catherine; and the chaplain, who has his sea-chest corded in the vestry, has done with her in nine minutes.

Kitty, who has not been called by that name since her own christening, looks round in the chapel to see who is meant.

The Captain’s letter comes in the fourth month after. “If it is a girl,” he writes, “I should wish her to be Jane, after my mother.” There being now a Catherine in the register, and a Kitty in the house, the child is Jenny to both of them, and to the whole of Gosport.`; }},
    {t:'Sibyl, for the ship that made him.', go:() => { fl('kitGirl', 'Sibyl'); add({family:3}); reg('kitty', 2, 'You named her girl for the Captain’s first ship'); reg('peverell', 2, 'You named his daughter for the Sibyl');
      return `You name her Sibyl; and the Commissioner’s lady, who had supposed that it would be Charlotte, very nearly lets her fall.

Kitty laughs aloud in the chapel, and is looked at by the chaplain.

The Captain’s letter comes in the fourth month after. “If it is a girl,” he writes, “I should wish her to be Jane, after my mother.” But by the next packet there is a second; and it has nothing in it but a sketch of a frigate under all plain sail, in ink, with the name of his daughter lettered upon the stern.`; }}
  ]});

const pevRent = f => five(lettingValue(f, S.year));
ev({ id:'pevHalfPay', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'suitPeverell', say:'', who:() => 'peverell', cond:() => K() === 'peverell' && (S.year === 1815 || (S.year === 1814 && S.season >= 2)), title:'Upon Half-Pay',
  text:() => { const f = voidFarm(); return `The Captain is paid off; and he is at the Hall for a month, with Kitty${F('kitGirl') ? ' and the child' : ''}, upon half-pay of twelve shillings a day.

He rises at four. In the first week he has set the stable clock by his chronometer, it having been eleven minutes slow since your uncle’s time; rove a new line to the kitchen jack; and taken the altitude of the sun from the leads, by which he makes the Hall to lie two miles to the northward of where the county map has put it. Mrs Bunce has asked whether he is to be long ashore.

Upon the Sunday he walks you twice round the kitchen garden.

“I must have something to command, sir. ${f ? `I am told that you have ${f.name} in hand, and nobody upon it. Let it to me` : 'I am told that land is the thing. What am I to do'}?”`; },
  choices:[
    {t:() => `Let him ${voidFarm().name}.`, note:() => '+' + fmt(pevRent(voidFarm())) + ' a year', if:() => !!voidFarm(), go:() => { const f = voidFarm(), r = pevRent(f), sale = f.hand ? stockSold(f) : '';
      delete f.void; delete f.rebate; Object.assign(f, {tenant:'Captain Peverell', she:false, rent:r, arrears:0, since:S.year, flush:true, K:2 * r, lease:{type:'will'}}); fl('pevFarm', f.id);
      add({family:4, goodwill:1}); reg('peverell', 3, 'You let him a farm when he was paid off'); reg('kitty', 2);
      return `${sale}He has ${f.name} from quarter-day, at ${pounds(r)} a year, and pays the first half-year before it is due.

The men are mustered in the yard at six, and told off into two watches. The fields are numbered upon a board in the kitchen; the ploughs go out by the compass; and the wheat is in the ground three days before any other in the parish, where the rooks, having no other to go to, find it.

Kitty keeps the log. “Monday. Wind S.W. Hands employed drilling the Nine Acres. Punished none.”`; }},
    {t:'Advise him to wait for a ship.', go:() => { add({family:-1}); reg('peverell', 1);
      return `You tell him that a post-captain of his standing will not be left long upon the beach.

He writes to the Admiralty upon the first of every month, and has the same answer in the same hand. They go back to Gosport; where he walks upon the Hard each morning from six until eight, and is touched hat to by every waterman in the harbour.

Kitty’s chart is still upon the parlour wall. She has put the pin into Gosport, and left it there.`; }},
    {t:'Bid him take a house in the parish, and command that.', go:() => { add({family:3}); reg('kitty', 2, 'You kept her in the parish when the Captain was paid off'); reg('peverell', 1);
      return `There is a square house upon the Wyvern road, with a walled garden, which has stood empty since the attorney’s widow died; and he has it upon a lease by the end of the week.

A flagstaff goes up before the door within the month, with a yard and a gaff to it. The colours are hoisted at eight, by the Captain, and struck at sunset; and the carrier, who passes at both hours, has learnt to take off his hat.

Kitty walks up to the Hall on most days${F('kitGirl') ? `, with ${F('kitGirl') === 'Sibyl' ? 'Sibyl' : 'Jenny'}` : ''}. The chart is in the parlour, with the pin in Hatherley.`; }}
  ]});
{ const end = KITTY_END.peverell;
  KITTY_END.peverell = () => F('pevFarm') ? `His daughter is Mrs Peverell. The Captain farms under him, by watches. She keeps the log.` : end(); }

/* ================= Mrs Vane ================= */

const barnAge = () => 3 + Math.floor((S.t - (S.seen.kittyDoor === undefined ? S.t : S.seen.kittyDoor)) / 4);
const barnHere = () => (!!F('kittyNorthampton') && !F('barnabyNorth')) || !!F('barnabyHall');
ev({ id:'vaneBoy', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-vane-child', say:'', who:() => 'kitty', cond:() => K() === 'vane' && (F('kittyAllowance') || F('kittyNorthampton')) && barnAge() >= 7 && barnAge() <= 11, title:'The Boy’s Schooling',
  text:() => F('kittyNorthampton') ? `Barnaby is ${inWords(barnAge())}. He has his letters from Mrs Bunce, and his figures from ${steward()}; and from Mudge, as it has lately come out, he has the setting of a wire, which he practised upon the stable cat.

There is a letter from Northampton by this morning’s post.

“My dear Papa, He must go where there are boys. Dr Valpy at Reading takes them at eight, for thirty guineas, and flogs them, I am told, without respect of persons. I have eleven pounds put by out of the lace. I ask that he may be sent; and that his first letter from school may be to me.”

The boy is at the window of the book-room, upon the outside, with his nose flat against the glass.`
    : `Barnaby is ${inWords(barnAge())}; and as he has passed four years of his life under the table in his mother’s schoolroom, among the feet of the young ladies of Wyvern, he has got a good deal of French, the whole use of the globes, and a curtsey.

Kitty has walked out from the town with him upon a weekday, in her bonnet, which she does not do for nothing.

“He must go where there are boys, Papa. Dr Valpy at Reading takes them at eight, for thirty guineas, and flogs them, I am told, without respect of persons. I have eleven pounds put by.”

Barnaby makes his curtsey to you from the hearthrug, and is told by his mother that he is to bow.`,
  choices:[
    {t:'Send him to Dr Valpy, and pay for it.', note:'£130', go:() => { add({money:-130, family:3}); reg('kitty', 3, 'You sent her boy to Reading School');
      return `He goes to Reading upon the outside of the coach, with a box, a cake of Mrs Bunce’s, and four years paid.

${F('kittyNorthampton') ? 'His first letter goes to Northampton, as was promised, and comes on to you from thence, with the folds worn.' : 'His first letter is to his mother, who walks out with it upon the Sunday.'}

“Honoured Madam, I am very well. I have been flogged. A boy named Hartopp said that my Father was run away, and I hit him, and then the Doctor flogged us both the same. I am to do Ovid. Your dutiful Son, E. B. VANE.”`; }},
    {t:() => F('kittyNorthampton') ? `Keep him here, and let ${vicarNow()} have him of a morning.` : `Have him at the Hall, and let ${vicarNow()} have him of a morning.`, if:() => parson() !== 'The Vicar', go:() => { fl('barnabyHall'); add({family:2}); reg('kitty', F('kittyNorthampton') ? -1 : 1); reg('henrietta', 1, 'Her grandson is brought up at the Hall');
      return `${F('kittyNorthampton') ? 'He stays where he is' : 'He comes to the Hall with a box, and has the room over the porch'}; and upon five mornings in the week he is sent down to ${parson() === 'Edmund' ? 'his uncle at the Vicarage' : vicarNow()}, with a slate, to learn his accidence.

He learns it. He learns besides, in the afternoons, every earth and every gap upon the estate, the names of the tenants’ dogs, and what each farm lets for, which he has from ${steward()}’s book when ${steward()} is at dinner.

${F('edmundDead') && !S.flags.edmSon ? 'The tenants take off their hats to him in the lane. The settlement does not know him; but they do not read settlements.' : 'The tenants take off their hats to him in the lane, and he takes off his own.'}`; }},
    {t:() => F('kittyNorthampton') ? 'Send him to his mother, with twenty pounds a year.' : 'Leave him to his mother. She has done well enough.', note:() => F('kittyNorthampton') ? '£20 a year' : '', go:() => { if (F('kittyNorthampton')) { fl('barnabyNorth'); add({money:-20, family:4}); reg('kitty', 4, 'You sent her boy to her at Northampton'); reg('henrietta', -1);
        return `He goes to Northampton by the wagon, upon the seat by the driver, with twenty pounds sewn into his jacket, and the stable cat in a basket, which was not known until Towcester.

“He is taller than the door-latch,” Kitty writes. “Mrs Vane has given up her bed to him, and sleeps in the chair, and will not be argued with. He is to go to the grammar school here in the town, at a guinea the quarter. I have nothing to ask of you, Papa, and I do not know how to end a letter that has nothing in it to ask.”`; }
      reg('kitty', 1);
      return `“He has got French and the globes of you, my dear. I do not know that Dr Valpy has more to sell.”

She looks at you for some time.

“He has no Latin, Papa, and he has never been hit.”

She takes him home. He is put in the winter to the grammar school at Wyvern, at a guinea the quarter, of her own finding; and she pays it in the guineas that the young ladies bring her.`; }}
  ]});

ev({ id:'vaneGeorge', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'vaneDines', say:'', who:() => 'vane', cond:() => K() === 'vane' && !!F('vaneGone') && S.seen.kittyDoor !== undefined && S.t - S.seen.kittyDoor >= 18, title:'A Gentleman at the George',
  text:() => `The landlord of the George has sent his boy up to the Hall, with a pencil note, and his own account of the matter by word of mouth.

A gentleman got down from the Bath coach at noon: a tall man, in a good coat that was made for somebody stouter. He has taken the blue parlour, and bespoken a fowl; and he has asked the way to ${F('kittyAllowance') ? 'the stationer’s' : 'Hatherley Hall'}.

“Sir, I am returned from Ireland, where I have been unfortunate. I desire to see my wife and my son, which I conceive to be my right. A line from you would open the door. L. VANE.”

${F('kittyAllowance') ? 'Kitty has seen him from her window, across the Market Place. The boy says that the blind is down at the stationer’s, and the young ladies sent home.' : barnHere() ? 'Kitty is at Northampton. The boy is in the stable, and has been told nothing.' : 'Kitty is at Northampton, and knows nothing of it.'}`,
  choices:[
    {t:'Go down yourself, and pay his fare to Holyhead.', note:'£25', go:() => { add({money:-25}); reg('vane', -1); reg('kitty', 1, 'You sent the Captain back to Ireland');
      return `You find him at his fowl; and you lay five-and-twenty pounds upon the cloth, by the salt.

He counts it with the one hand, his fork being in the other.

“Does the boy ride, sir?”

“He does.”

“I am glad of that.”

The notes are folded into his waistcoat; and he goes by the night mail, upon the inside.

${F('kittyAllowance') ? 'Kitty has the sum from you upon the Sunday, having asked for it; and she pays it back at two guineas a quarter, which you have not found a way to refuse.' : 'You write to Northampton that he came, and is gone; and Kitty answers in a line, to ask what coat he had on.'}`; }},
    {t:() => F('kittyAllowance') ? 'Carry the note to Kitty, and let her answer it.' : 'Send the note on to Northampton, and keep him waiting.', go:() => { add({family:2}); reg('kitty', 3, 'You let her answer the Captain herself');
      return F('kittyAllowance') ? `She reads it at the stationer’s, standing; and she puts on her bonnet, and takes Barnaby by the hand, and walks across the Market Place to the George.

“This is Captain Vane, Barnaby. Make your bow.”

The boy bows; and the Captain, having looked at him from his boots upward, says that he is grown.

“He was three, sir,” says Kitty.

It lasts ten minutes by the George clock. The Captain goes by the night mail, without being paid to it; and the fowl, at four shillings and sixpence, is charged to the Hall.`
        : `The note goes to Northampton by that night’s post; and the Captain, who is told so, waits for the answer at the George, at nine shillings a day.

It comes upon the fifth morning, under cover to you, unsealed.

“Sir, You have a mother in this town, who is seventy, and makes lace. She has not had a line from you in nine years. You may see your wife at her house, upon any day that you please. C. VANE.”

He reads it at the window of the blue parlour. He goes by the Bath coach, and not by the Northampton; and the bill is sent up to the Hall.`; }},
    {t:'Send Mudge down, to sit in the tap until he is gone.', go:() => { add({standing:1}); reg('vane', -2); reg('kitty', 1);
      return `Mudge goes down with his gun, and takes the settle that faces the parlour door.

He sits there two days, from the opening of the house until the shutting of it, with the gun across his knees; and he drinks, at your charge, eleven quarts. The Captain comes out twice, and looks at him, and goes in again.

Upon the third morning the Captain is gone, by the up coach, upon the roof.

“He give me a look, sir,” says Mudge.`; }}
  ]});

/* ================= Mrs Pinch, at Clifton ================= */

const pinWife = () => K() === 'pinch' && !F('kittyWidow');
const pinRich = () => K() === 'pinch' && !!F('kittyWidow') && !F('kittyManumit');
const pinHome = () => !!F('kittySold');
ev({ id:'pinTurtle', follow:true, hen:false, rank:'family', at:'hall', who:() => 'pinch', cond:pinWife, title:'Turtle',
  text:() => `You dine at Clifton, where fourteen sit down; and the turtle, which came alive from the West India Dock, is dressed by a man from the Bush tavern, who has come up the hill with it, and stands behind the screen.

Mr Pinch’s crest is a hand holding a sugar-loaf. It is upon the spoons, and upon the buttons of nine footmen; it is cut in the glass of the decanters; and it is stamped, as you find upon helping yourself, in the butter.${T('trade') ? `

“Your father shipped under an ${S.sur.charAt(0)} in a diamond, sir,” he says across the table. “I have bought under it.”` : ''}

When the ladies are gone he brings his chair round to yours.

“I have sixty thousand pounds, sir, and a coat of arms that cost me seventy-four at the Heralds’ College; and there is not a lord in three counties has put his legs under this table. You know Lord Cullerne. I should take it kindly.”

The door of the drawing-room stands open; and Kitty, at the tea-urn, has her back to it.`,
  choices:[
    {t:'Write to Lord Cullerne, and bring them together.', go:() => { fl('pinKnown'); add({standing:-1}); reg('pinch', 2, 'You made him known to Lord Cullerne'); reg('cullerne', 1, 'You found him a man with sixty thousand pounds'); reg('kitty', -1);
      return `You write; and Lord Cullerne, who is at the Hot Wells for his liver, dines at Clifton upon the Thursday.

He eats two plates of the turtle, and asks for the man behind the screen.

“Capital turtle, Pinch. Who’s your feller?”

He takes his host by the arm as far as the carriage; and at the step, as it afterwards appears, he borrows two thousand pounds of him upon a note of hand. Mr Pinch shows the note to every gentleman in the African trade. He is believed to have had it framed.`; }},
    {t:'Name him, faintly, when you next dine at the Castle.', go:() => { reg('pinch', 1);
      return `You name him at the Castle over the second bottle, and no louder than you are obliged.

“Sugar feller?” says Lord Cullerne. “Ain’t he dead?”

You say that he is not.

“Then I’ll wait.”

You write to Clifton that his lordship was pleased to hear of him; and Mr Pinch, having read the letter aloud at breakfast, reads it again out of the other hand.`; }},
    {t:'Admire the spoons.', go:() => { reg('pinch', -1, 'You would not name him to Lord Cullerne'); reg('kitty', 1);
      return `“They are very handsome spoons, Mr Pinch.”

He looks at you, and then at the spoon; and he carries his chair back to the head of the table.

In the drawing-room you are given your tea by Kitty, who was not supposed to have heard. She has put in the cream, and the sugar, without asking; and she has remembered how many.`; }}
  ]});

ev({ id:'pinSugar', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-clifton', say:'', who:() => 'pinch', cond:pinWife, title:'No Sugar in Hers',
  text:() => `There is a letter from Clifton, sealed with the hand and the sugar-loaf; and it is not in Kitty’s writing.

“Sir, I must beg that you will write to my wife. She has left off sugar. She takes her tea without it at my own table, before gentlemen in the trade; and when Mr Alderman Daubeny handed her the basin upon Tuesday, she said, ‘I thank you, sir, I know what it costs.’ The boy Scipio was behind her chair, and I believe that he grinned. I have three hundred and four persons to feed in Jamaica, sir, and it is sugar that feeds them. A word from her father would be attended to. I am, Sir, your most obedient, L. PINCH.”

Kitty’s own letter, which came on Monday, was upon the weather.`,
  choices:[
    {t:'Write to Kitty, that a wife takes what is upon her husband’s table.', go:() => { fl('pinSugar', 'east'); reg('pinch', 1); reg('kitty', -1, 'You wrote to her about the sugar');
      return `You write it, in as few lines as it will go into.

“My dear Papa,” she answers, “I take sugar again, and before the Alderman. It comes from a grocer in Wine Street, who has it from Bengal, where it is grown by people who are paid; it is twopence in the pound dearer, and a little grey. Mr Pinch has not asked where it is bought. I find the twopence out of my pin-money, and Scipio fetches it.”`; }},
    {t:'Write to Mr Pinch, that you never could make her eat what she disliked.', go:() => { fl('pinSugar', 'hers'); reg('pinch', -2, 'You would not speak to Kitty about the sugar'); reg('kitty', 2, 'You left her to take her tea as she chose');
      return `“Sir, I had the bringing up of her for eighteen years, and was never able to make her eat a thing that she had taken against. I do not look to succeed by post.”

He does not answer it.

At Christmas there comes to the Hall, as there has come in every year since the wedding, a loaf of his best double-refined, of fourteen pounds, done up in blue paper with the crest. It stands a week upon the hall table before anybody will say whether it is to be opened.`; }},
    {t:'Leave off sugar at Hatherley.', go:() => { fl('pinSugar', 'hall'); add({family:-1}); reg('kitty', 3, 'You left off sugar when she did'); reg('pinch', -2);
      return `You answer neither letter; and from that morning, for a month together, you take your tea as it comes out of the pot, without finding that you like it. ${hh('Henrietta, who has been told why, takes three lumps where she took two.', 'Henrietta, to whom you have written why, replies from Gay Street that the Bath water is quite bitter enough.')} Mrs Bunce sends up the basin every morning as before, and every morning carries it down.

Nothing is said of it to Kitty. But she has it from somebody; and her next letter, which is upon the weather, is signed “your loving daughter.”`; }}
  ]});

const soldHer = () => S.chars.kitty.notes.some(n => /three thousand pounds/.test(n));
const oakFree = () => !F('gallDead') || !!F('oakesVicar') || !!F('edmundVicar');
ev({ id:'pinCards', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-clifton', say:'', who:() => 'kitty', cond:() => pinRich() && S.seen.pinchDies !== undefined && S.t - S.seen.pinchDies >= 4, title:'Three Cards in One Morning',
  text:() => `Kitty ${pinHome() ? 'walks up from the Dower House before breakfast, with three cards in her glove' : 'is come over from Bath for two nights, with her maid, the small dog, and three cards in her glove'}. She has been a twelvemonth in black, and has put on grey.

The first is Colonel Maddox’s, of the Militia, who has six daughters, and asked upon his second call to see her stables. The second is that of a Mr Tuffnell, whom nobody knows, and who has written his income upon the back of it in pencil. The third is no card at all, but a volume of Cowper, which Mr Oakes ${oakFree() ? 'the curate' : 'the late curate'} borrowed of her in the year ’99, and has returned by the hand of a child, with a marker in it.

“I have sixty thousand pounds, Papa, and I am ${inWords(kittyAge())}. I should like to be told which of us it is that they have called upon.”`,
  choices:[
    {t:'Tell her to marry nobody, and to keep her own keys.', go:() => { fl('pinCards', 'none'); add({family:2}); reg('kitty', 2, 'You told her to keep her own keys');
      return `“You have been one man’s property, my dear. I should try what it is to be your own.”

She puts the two cards upon your fire, and watches them out.

${pinHome() ? 'The gate of the Dower House is shut upon Tuesdays from that week, Tuesday being the Colonel’s day.' : 'She is not at home in the Circus upon Tuesdays from that week, Tuesday being the Colonel’s day.'} The Cowper she keeps; and you see it a month afterwards upon her table, with the marker moved.`; }},
    {t:'Tell her that the curate did not come for sixty thousand pounds.', if:oakFree, go:() => { fl('pinCards', 'oakes'); add({family:4, standing:-1}); reg('kitty', 4, 'You spoke for Mr Oakes when she was a widow'); reg('oakes', 3, 'You spoke for him to Kitty');
      return `“He did not come at all, my dear. He sent a child with a book. A man who wanted the sixty thousand would have brought it himself.”

She opens the Cowper at the marker, and reads what is there, and shuts it.

It is observed from the Hall, upon the Thursday, that she walks down the schoolhouse lane with the volume under her arm, to say that he has kept it too long. She is an hour and a half in saying it. They are to be married when she is out of grey; and Mr Oakes, who was told the amount of her fortune by Henrietta, has asked whether it could not be made less.`; }},
    {t:'Tell her to hear the Colonel. Six daughters want a mother.', go:() => { fl('pinCards', 'none'); reg('kitty', -1);
      return `She hears the Colonel upon the Tuesday, in her own drawing-room, with the door open.

He speaks for twenty minutes of the Militia, and for ten of his late wife. Kitty then asks him for the names of his six daughters; and he gets as far as the fourth.

“I told him, Papa, that he should come again when he had them all,” she says. “I do not think that he will have them before Christmas.”`; }}
  ]});

const pinClears = () => Math.round(S.mortgage);
ev({ id:'pinOffer', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-widow', say:'', who:() => 'kitty', cond:() => pinRich() && S.flags.pinCards !== undefined && S.mortgage >= 1000, title:'Mrs Pinch’s Offer',
  text:() => `Kitty has seen Mr Tidmarsh’s half-yearly letter, which lay open upon your table while you were gone to the stable; and for a week she says nothing about it.

Upon the Monday there waits on you a Mr Protheroe, of Bristol, who does her business, with a paper of nine lines. Mrs Pinch desires to pay off the mortgage upon the Hatherley estate, being ${pounds(pinClears())}; and she asks no security for it, and no interest.

She comes in when he has gone.

“It was got out of sugar, Papa, and it has mended nothing yet. ${soldHer() ? 'You had three thousand of it once, upon my wedding day. I should like you to have the rest of that bargain.' : 'I should like to see it in something that I can walk over.'}”`,
  choices:[
    {t:'Take it, and thank her.', note:() => 'Mortgage −' + fmt(pinClears()), go:() => { const m = pinClears(); fl('pinOffer', 'took'); S.mortgage = 0; add({family:2, standing:-1}); reg('kitty', 2, 'You let her clear the mortgage');
      return `You thank her; and it is the first thing that you have had to thank her for which cost her anything.

Mr Protheroe pays ${pounds(m)} into Tidmarsh’s upon the Friday. The deeds of Hatherley come home from the bank in a tin box, with your uncle’s name upon the lid in white paint; and ${steward()}, who has paid the interest upon every quarter-day of his service, is some time in the book-room, looking at the place in the ledger where the line used to be.

Kitty will not have it spoken of. Mrs Tamworth has it within the fortnight, from Mr Protheroe’s clerk.`; }},
    {t:'Take it as a loan of hers, at four per cent.', note:'The mortgage stands, at four per cent.', if:() => !F('cheapCredit'), go:() => { fl('pinOffer', 'loan'); fl('cheapCredit'); add({family:1}); reg('kitty', 1);
      return `“I will owe it to you, my dear, and no longer to a stranger; and I will pay you four per cent., as I should pay any other lady who had money to lay out.”

She considers of it.

“Then I shall want it punctual, Papa.”

Mr Protheroe draws the assignment. The interest goes to the Dower House upon quarter-day by ${steward()}’s hand; and she gives him a receipt for it, upon a stamp, and a glass of wine.`; }},
    {t:'Refuse. Hatherley is not to be cleared by a daughter.', go:() => { fl('pinOffer', 'refused'); add({standing:1}); reg('kitty', -1, 'You would not take her money for the mortgage');
      return `“Hatherley has carried that debt since your great-uncle’s time, and it shall not be taken off by a daughter of the house.”

“Very well, Papa.”

She folds Mr Protheroe’s paper, and puts it in her reticule.

“Then I shall buy the next farm that you are obliged to sell; and I shall give the full price for it, so that you may not say that it was a kindness.”`; }}
  ]});

/* ================= Mrs Oakes, in the village ================= */

const oakHouse = () => F('oakesVicar') ? 'the Vicarage' : 'the schoolhouse';
const oakIncome = () => F('oakesVicar') ? 'the tithe' : F('livingPromised') ? 'forty pounds a year' : 'ninety pounds a year';
ev({ id:'oakForty', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-oakes-mangle', say:'', who:() => 'kitty', cond:() => K() === 'oakes' && !F('oakesVicar'), title:'The Hamper',
  text:() => `It is the first winter of Kitty’s marriage; and ${hh('Henrietta sent down to the schoolhouse upon Monday', 'there went down to the schoolhouse upon Monday, by an order from Gay Street,')} a hamper, in which there were a ham, two fowls, a Stilton, six bottles of port, and four yards of flannel.

By Thursday the ham is known to be at Jem Pryor’s; one of the fowls is with the sexton’s widow; the port is at the bedside of an old carter in Mill Lane, who has tasted none since the peace of ’83; and the flannel has been seen upon three children.

Mrs Bunce, who called with a receipt, reports that there is one scuttle of coals burnt in the day, in the room where Mr Oakes writes; and that Kitty opened the door to her in gloves.

They have ${oakIncome()}.`,
  choices:[
    {t:'Send down two loads of coal, and say nothing.', note:'£3', go:() => { fl('oakCoals'); add({money:-3, goodwill:2, family:2}); reg('kitty', 2, 'You sent coals to the schoolhouse and said nothing'); reg('oakes', 1);
      return `The coals are shot in the schoolhouse yard before it is light, by a carter who has been told to forget where he got them.

It is known by Sunday that there is a fire in six cottages which had none on Saturday. But there is a fire in the schoolhouse parlour also; and Mr Oakes, for the first time since Advent, preaches without his mittens.

Kitty says nothing of it, as you had desired. She looks at you across the church during the second lesson, for as long as it takes to read a verse.`; }},
    {t:'Send thirty pounds at Christmas, into Kitty’s own hand.', note:'£30', go:() => { add({money:-30, goodwill:2, family:3}); reg('kitty', 2, 'You sent her thirty pounds at Christmas'); reg('oakes', 1);
      return `She takes it at the door, and counts it, and thanks you for the whole.

Nine pounds of it buys a cow, which is kept in the churchyard by leave of the wardens, and milked by Kitty before morning prayers. What became of the rest she has not said; but upon Easter Day there are eleven pairs of new shoes in church, and they are heard all the way up the aisle.

Mr Oakes has had his coat turned.`; }},
    {t:'Let them manage. She chose it.', go:() => { add({family:-1}); reg('kitty', -1);
      return `They manage.

In January Mr Oakes is seen to have had his coat turned, and to have got his own garden dug. In February there is a pearl brooch in the window of the silversmith at Newbury, which Mrs Tamworth knows; and a load of coals at the schoolhouse.

${hh('Henrietta buys the brooch, and keeps it in her dressing-case, and does not tell you what she gave for it.', 'Mrs Tamworth writes of the brooch to Gay Street. Henrietta buys it by post, and does not tell you what she gave.')}`; }}
  ]});

ev({ id:'oakSermon', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-oakes-pew', say:'', who:() => 'oakes', cond:() => K() === 'oakes', title:'A Sermon upon Hire',
  text:() => `Mr Oakes, who stammers in a parlour, and has never been known to do so in a pulpit, gives out his text this morning from the fifth chapter of St James.

“Behold, the hire of the labourers who have reaped down your fields, which is of you kept back by fraud, crieth.”

He is twenty minutes upon it. He names nobody; he gives the price of the quartern loaf at Wyvern on Saturday, and what a man with four children is paid in this parish; and he asks the congregation to do the sum. ${F('wages') ? 'As you have paid nine shillings these many years, where your neighbours pay seven, the farmers do it with their eyes upon the Hall pew.' : 'The farmers, in their pews, do it with their eyes upon the Hall pew.'}

Mr Hartopp has you by the sleeve in the porch.

“Is the young man to say that, sir? In your church? I have never kept back a penny by fraud. I have kept it back by agreement.”

Kitty stands behind him, with a child by the hand, and her chin up.`,
  choices:[
    {t:'Shake Mr Oakes by the hand at the door, before them all.', go:() => { add({goodwill:3, standing:-1}); reg('oakes', 2, 'You shook his hand after the sermon upon hire'); reg('hartopp', -1, 'You stood by the curate’s sermon'); reg('kitty', 2);
      return `You wait in the porch until he has got his surplice off; and you shake him by the hand, with Hartopp at your elbow, and half the parish in the churchyard.

“A very plain sermon, Mr Oakes.”

“I c-could not make it plainer, sir.”

Mr Hartopp drives home without his wife, who is obliged to walk. The text is chalked upon the door of his barn before Monday, chapter and verse, in a hand that has never been found.`; }},
    {t:'Have him up on Monday, and ask for a sermon upon patience.', go:() => { add({goodwill:1}); reg('hartopp', 1); reg('oakes', -1);
      return `He comes up on Monday, and turns his hat, and says that he will preach upon patience with all his heart.

He does. He takes the seventh verse of the same chapter, which stands three lines below the other: “Be patient therefore, brethren, unto the coming of the Lord.” He reads on, that the husbandman waiteth for the precious fruit of the earth; and he explains to the labourers of Hatherley who it is that is told to be patient, and until when.

The farmers hear it out. The men at the back of the church are thought to have liked it better than the first.`; }},
    {t:'Be from home next Sunday.', go:() => { add({standing:1, family:-1}); reg('kitty', -1, 'You stayed away from his church'); reg('hartopp', 1);
      return `You drive to Kintbury upon the Sunday, where the Rector reads one of Dr Blair’s, of fifty minutes, upon the duties of the young.

The Hall pew stands empty at Hatherley; and Mr Hartopp, it is said, looked at it with a good deal of satisfaction.

“He missed you, Papa,” says Kitty on the Monday, at the kitchen door, where she has come about a sitting of eggs. “He had made it short on purpose.”`; }}
  ]});

ev({ id:'oakSlates', follow:true, hen:false, rank:'family', at:'hall', who:() => 'kitty', cond:() => K() === 'oakes', title:'Slates',
  text:() => `The old schoolroom, which has been shut since the last master was buried in the year ’88, has eleven children in it; and Kitty, having no slates, is teaching them their letters upon the wall, with a burnt stick.

She wants twelve pounds: for two dozen of slates, a stove, and Mrs Trimmer’s spelling book. She has asked it of you in the lane, with her sleeves turned back, and a smear of charcoal upon her forehead.

Mr Hartopp has heard of it, and has ridden over.

“A boy that reads, sir, wants to know what he is paid. I have had forty years of ploughboys, and never a reader among them, and never a crooked furrow.”

The best of the eleven is said to be Jem Pryor’s girl; who got to the end of the alphabet in nine days, and has begun to write it upon her father’s gate.`,
  choices:[
    {t:'Give the twelve pounds.', note:'£12', go:() => { fl('oakSchool'); add({money:-12, goodwill:3}); reg('kitty', 2, 'You gave her the slates and the stove'); reg('hartopp', -1, 'You set up a school over his head'); reg('pryor', 1, 'His girl is taught her letters');
      return `The slates come from Reading by the carrier, and the stove from Newbury; and there are nineteen children in the schoolroom by Lady Day, at a penny a week, which Kitty takes from those who have it.

Mr Hartopp’s carter’s boy is the twentieth. He comes at six, before his horses, and is gone by seven; and his master has not found it out.

Pryor’s girl has the spelling book by heart; and upon the Sunday after the audit she is brought up to the Hall kitchen, where she reads Mrs Bunce the whole of a receipt for raised pie, without a stop.`; }},
    {t:'Give six, and have the boys kept to their Catechism.', note:'£6', go:() => { fl('oakSchool'); add({money:-6, goodwill:2}); reg('kitty', 1); reg('hartopp', 1);
      return `“Six pounds, my dear; and the boys are to have their Catechism, and their duty to their betters, and no more.”

“Yes, Papa.”

The boys have their Catechism, from Mr Oakes, upon Thursdays. The girls, of whom nothing was said, have reading and writing upon four days in the week, and casting accounts upon the fifth.

Within two years Pryor’s girl is keeping the books of the mercer at Wyvern, at ten pounds a year and her dinner; and Mr Hartopp, who buys his broadcloth there, has had a bill of her making.`; }},
    {t:'Tell her that Mr Hartopp is in the right of it.', go:() => { reg('kitty', -2, 'You would not give her the slates'); reg('hartopp', 1);
      return `“Mr Hartopp has farmed this parish for forty years, my dear, and I think that he knows what it wants.”

She rubs her forehead, and makes it worse.

The burnt stick goes on. There being no more room upon the wall by Saturday, Mr Oakes whitewashes it himself in the evening, with his coat off; and upon the Monday they begin again at the letter A.`; }}
  ]});

const oakN = () => Math.max(1, oakesKids());
ev({ id:'oakFever', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-oakes-mangle', say:'', who:() => 'kitty', cond:() => K() === 'oakes' && oakesKids() >= 1, title:'Six Weeks at the Hall',
  text:() => `There is a low fever in the cottages by the brook, where eleven are down with it; and as Mr Oakes goes into every one of them twice in the day, he will not go near his own children. Kitty is sent up to the Hall with ${oakN() === 1 ? 'the child' : 'all ' + ONES[oakN()]}.

${oakN() === 1 ? 'The child is put into the old nursery' : 'They have the old nursery'}; and it is three days before the house is quiet again. ${apeKept() ? 'The ape has been found in the cradle, and the baby upon the settle. ' : ''}${parrotKept() ? `The parrot has learnt to cry, and does it at night. ` : ''}The eldest has been got down from the stable roof by Mudge; and there are bread and milk at seven, upon the best damask, by Mrs Bunce’s own order.

A note is handed in from the lane, upon the end of a hay-fork.

“Sir, I want bark, and port wine, as much as ten pounds will buy, for people who cannot swallow anything else. I should like to see the children. I do not know whether I ought. J. OAKES.”`,
  choices:[
    {t:'Send down the bark and the wine, and keep him out of the house.', note:'£10', go:() => { fl('oakFever'); add({money:-10, goodwill:3, family:1}); reg('oakes', 1); reg('kitty', 1);
      return `The basket is set down for him at the lodge, and he is told that he is not to come further.

He does not. But at five o’clock each evening he is to be seen in the avenue, at fifty yards from the door, with his hat off; and ${oakN() === 1 ? 'the child is held up to him at the nursery window' : 'the children are held up to him at the nursery window, one after another, the smallest last'}.

Four are buried from the cottages by the brook. The fever goes with the first frost; and Kitty walks home with ${oakN() === 1 ? 'the child' : 'the ' + ONES[oakN()]} upon the Saturday, six weeks to the day.`; }},
    {t:'Send it, and carry the basket down yourself.', note:'£10', go:() => { fl('oakFever'); add({money:-10, goodwill:5}); reg('oakes', 2, 'You carried the wine into the fever cottages'); reg('pryor', 1); reg('henrietta', -1, 'You went into the fever cottages');
      return `You carry it down yourself, and go with him into the first three doors.

In the third there is a woman of whom you have had rent for nineteen years, and whose face you find that you do not know. Mr Oakes gives her the wine in a spoon; and he tells her, without a stammer, who it is that has brought it.

You are not let into the nursery for a week, and shift your clothes in the saddle-room. Four are buried. The fever goes with the first frost.`; }},
    {t:'Send for Mr Ferris from Newbury, at your own charge.', note:'£25', go:() => { fl('oakFever'); add({money:-25, goodwill:4, family:1}); reg('oakes', 1); reg('kitty', 2, 'You sent a surgeon to the fever cottages');
      return `Mr Ferris rides over upon eleven mornings, at two guineas a morning, and has the windows of every cottage taken out of their frames.

That he bleeds nobody is remarked upon in the parish. He orders bark, and wine, and that the brook be no longer drunk below the tanner’s; and of the eleven who were down, nine get up again.

“Your son-in-law, sir, has nursed them as I could not have paid a woman to do it,” he says, when he comes for his fee. “I have forbidden him his own house for another week.”`; }}
  ]});

/* ================= Mrs Lyde ================= */

const lydHome = () => K() === 'lyde' && !atVerdun();
ev({ id:'lydBox', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-ludlow', say:'', who:() => 'lyde', cond:lydHome, title:'A Box by the Ludlow Wagon',
  text:() => `There has come by the Ludlow wagon to Wyvern, and from Wyvern by the carrier, a deal box of four feet, with holes bored in the lid; and a letter is nailed to it.

“Sir, I send one-and-thirty living mosses, in pans, which are to be laid before the Linnean Society upon the third of next month. They will not bear the air of London above two days, and my own house is five days from it; whereas Hatherley is upon the road. They are to stand in the dark, and cool, and to be wetted twice a day with rain-water. Pump water will not do. Kitty tells me that your dairy answers the description. I am, Sir, your obliged son, A. LYDE.”

The dairymaid, whose name is Hester Wicks, has looked in at the holes. She desires to know whether they are to be skimmed.`,
  choices:[
    {t:'Into the dairy with them, and rain-water twice a day.', go:() => { add({family:2}); reg('lyde', 2, 'You kept his mosses in your dairy'); reg('kitty', 2);
      return `The pans are set out upon the lower shelf, under the cream; and Hester Wicks waters them at six and at six, out of the butt, with the spoon that she uses for the butter.

For a fortnight the butter of Hatherley has a taste which nobody can put a name to. But upon the twelfth morning one of the pans is found to have thrown up a crop of small brown heads upon stalks; and Mr Lyde, who arrives that night, is an hour upon his knees before it with a glass.

He shakes the dairymaid by the hand, and asks how she spells her name. The paper, as it is read in London, acknowledges “the care of Hester Wicks, dairywoman, of Hatherley in Berkshire”; and she has had it read to her four times.`; }},
    {t:'Into the ice-house. It is dark there, and cool enough.', go:() => { add({family:1}); reg('lyde', 1);
      return `The pans go down into the ice-house upon a hurdle, and Mudge waters them by lantern.

It is a good deal cooler than was asked for. When Mr Lyde comes for them, eleven of the one-and-thirty are black; and he has the whole number carried up into the yard, and set in a row, and goes down the row twice with his glass.

“This is of the greatest interest, sir,” he says. “It is the same eleven that die upon the mountains. I had not the means of trying it.” He makes a paper of the dead ones, and it is thought the better of the two.`; }},
    {t:'Send the box on to London by the same carrier.', go:() => { reg('lyde', -1, 'You sent his mosses on to London'); reg('kitty', 1);
      return `You have no room in the dairy for a gentleman’s weeds, and the box goes up to town upon the Thursday.

The mosses are nine days in Gerrard Street before they are wanted; and they are yellow, every pan, by the evening of the meeting.

Mr Lyde reads his paper notwithstanding, and hands round Kitty’s drawings in the place of the plants. “The drawings were preferred,” he writes. “Several gentlemen said that they had never before been able to see a moss.”`; }}
  ]});

ev({ id:'lydNames', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kittyBotany', say:'', who:() => 'kitty', cond:lydHome, title:'Under Both Names',
  text:() => `There is a letter from Kitty, from Shropshire.

“My dear Papa, The Secretary has written again. He finds, upon looking into it, that the Society cannot print the name of a lady to a paper, there being no ladies among the Fellows, nor any rule for making them. He offers ‘with Figures by a Lady.’ Mr Lyde has written out his resignation. It is upon the hall table, under a stone, and I have hidden the wafers.

He has been a Fellow eleven years, and it is the one thing in the world that he is vain of. I do not want my name, Papa. I want him not to send that letter. He will not hear it from me; but he has a great opinion of you, ever since you took his hat.”`,
  choices:[
    {t:'Write to Lyde, that he is to keep his Fellowship and print the figures.', go:() => { fl('lydNames', 'lady'); add({family:1}); reg('kitty', 2, 'You kept Mr Lyde in the Linnean Society'); reg('lyde', -1);
      return `You write that a man does not resign from the one company which understands him, upon a point of printing; and that his wife has asked you to say so.

The resignation is taken from under the stone, and burnt. The paper comes out in the next part, “with Figures by a Lady.”

But in the copy that is kept at Ludlow he has written her name under every plate, in ink, at full length; and he has done the same, as Kitty has since learnt from the bookseller, in the copy at Shrewsbury, and in two at Oxford.`; }},
    {t:'Write to Sir Joseph Banks.', if:() => fellow(), go:() => { fl('lydNames', 'both'); add({standing:1, family:2}); reg('kitty', 3, 'You wrote to Sir Joseph Banks for her name'); reg('lyde', 2, 'You had Kitty’s name printed with his');
      return `You write to Soho Square, as one Fellow of the Royal Society may write to its President; and Sir Joseph answers from his chair, by the hand of his librarian.

“Dear Sir, The Linnean is not mine, but I am heard there. The paper will be printed as by A. Lyde, F.L.S., and C. Lyde. Nobody in Gerrard Street has asked what the C. stands for; and I advise that nobody be told. I should be glad of a set of the lady’s drawings. J. BANKS.”

Mr Lyde has the letter framed. Kitty sends the drawings, and signs every one.`; }},
    {t:'Bid them print it themselves, at Shrewsbury, and send you the bill.', note:'£40', go:() => { fl('lydNames', 'both'); add({money:-40, family:2}); reg('kitty', 3, 'You paid for the book under both their names'); reg('lyde', 2);
      return `“The Mosses of Shropshire, by Ambrose and Catherine Lyde. Shrewsbury: printed by W. Eddowes.”

There are two hundred copies, in boards, with one-and-forty plates; and it comes to forty pounds, which you pay. Thirty-one are sold in the first year. One of these is bought, as Mr Eddowes is able to say, by the Secretary of the Linnean Society, who sent a servant for it.

Mr Lyde has not resigned. He takes his copy up to the meetings, and leaves it upon the table.`; }},
    {t:'Let him send it. A man may resign what he pleases.', go:() => { fl('lydNames', 'out'); reg('kitty', -2, 'You let Mr Lyde resign'); reg('lyde', 1);
      return `You write that it is his own Fellowship.

Kitty gives him back the wafers. The letter goes; and the Secretary accepts it by return, in three lines, with the Society’s regret.

Mr Lyde reads his papers now to Kitty, in the dining-room, upon the evenings when the Society would have met. She proposes the thanks, and seconds them.`; }}
  ]});

ev({ id:'lydLinnaea', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-ludlow', say:'', who:() => 'lyde', cond:() => lydHome() && !kitChild() && !F('lydeLate'), title:'Linnaea',
  text:() => `Kitty was brought to bed of a girl, near Ludlow, upon the fourteenth; and you are to be godfather.

Mr Lyde proposes that she be called Linnaea; that being a small pink flower of the northern woods, and the only plant, as he writes, which the great Linnaeus would suffer to be named for himself. Kitty has no objection to it.

${hh(`Henrietta has.

“There was never a Linnaea in Berkshire. She will be Linny at five, and Skinny at school; and the Tamworths will take her for a Dissenter.”

She has said it to you`, `Henrietta has, and has sent it from Gay Street.

“There was never a Linnaea in Berkshire. She will be Linny at five, and Skinny at school; and the Tamworths will take her for a Dissenter.”

She has written it to you`)}, and not to Shropshire; and the godfather is expected to settle it.`,
  choices:[
    {t:'Linnaea let it be.', go:() => { fl('kitGirl', 'Linnaea'); reg('lyde', 2, 'You stood godfather to Linnaea'); reg('henrietta', -1, 'Her granddaughter is called after a weed'); reg('kitty', 1);
      return `The curate of the parish, who is deaf, desires three times to have it spelt.

Mr Lyde spells it for him at last upon the cover of the font, with a wet finger; and the child is christened by it, and sleeps the whole time.

${hh('Henrietta writes “Linnaea” in her Prayer Book, and puts “Anne” after it in a bracket, for which there is no authority.', 'Henrietta writes from Bath that she has entered the child as “L. Anne”, and shall so direct to her.')}`; }},
    {t:'Linnaea in the register, and Anne to be called by.', go:() => { fl('kitGirl', 'Anne'); add({family:2}); reg('henrietta', 1); reg('lyde', 1);
      return `It is settled so by the godfather, in the vestry, before anybody can speak.

She is Anne Linnaea in the book. She is Anne to her grandmother, and to the nurse; she is Linnaea to her father upon Sundays; and upon weekdays, as Kitty writes, he calls her the Specimen.

“He carries her round the garden, Papa, and tells her the names. She has not yet contradicted him.”`; }},
    {t:'Henrietta, for her grandmother.', go:() => { fl('kitGirl', 'Henrietta'); add({family:2}); reg('henrietta', 2, 'You named Kitty’s girl for her'); reg('lyde', 1);
      return `Mr Lyde bows to it, and says that he shall find another use for the name.

He finds one in June, upon a wet rock on the Long Mynd; and there goes up to the Linnean Society a moss, hitherto undescribed, as Bryum henriettae.

${hh('Henrietta has been told that it is a compliment. She has asked to see the moss; and it has been sent to her between two cards, and she has seen it.', 'Henrietta is told by post that it is a compliment. She has asked to see the moss; and it has gone to Gay Street between two cards.')}`; }}
  ]});

ev({ id:'lydWall', follow:true, hen:false, rank:'family', at:'hall', who:() => 'lyde', cond:lydHome, title:'The North Wall',
  text:() => `You are three nights in the house near Ludlow; and upon the first of them you sleep in your stockings.

The wet stands upon the dining-room wall in drops, and has turned the paper green to the height of four feet. ${F('kitGirl') ? 'The child has a cough. ' : ''}Kitty’s drawings will not lie flat, and she goes over them each morning with a warm iron.

A builder from the town has been in, and has left his paper: a drain to be laid along the north side, the wall stripped and battened, three hundred pounds.

“I have the three hundred pounds, sir,” says Mr Lyde. “It is the wall that I cannot spare.” He takes you up to it with a candle. “That is a Bryum. I believe it to be new; and it has not fruited. I must have it until May twelvemonth.”

Kitty goes on with her ironing.`,
  choices:[
    {t:'The wall is to be done before the winter; and a hundred pounds towards it.', note:'£100', go:() => { fl('lydWall', 'done'); add({money:-100, family:3}); reg('kitty', 3, 'You had the damp wall at Ludlow cured'); reg('lyde', -1);
      return `“You shall have your moss, Mr Lyde, and my daughter shall have a dry wall; and I do not see why the one need wait for the other.”

He thinks about it all night. In the morning he sends for the carpenter, who cuts the moss out of the wall upon a slab of plaster two feet square, and carries it down into the cellar on a tea-tray.

The drain is laid by Michaelmas. The moss, having been let alone in the dark for a week, fruits; and Mr Lyde, who had allowed it eighteen months, is a little put out.`; }},
    {t:'Ask Kitty what she would have.', go:() => { fl('lydWall', 'drain'); add({family:2}); reg('kitty', 2, 'You asked her what was to be done with the wall');
      return `She sets down the iron.

“I will have the drain, Papa, and he shall have the wall. I knew that it was damp. He told me so in your hall, before he asked for me, and I have never yet caught him in an untruth.”

The drain is laid, for a hundred and twenty pounds of his own. The paper is taken off the wall, which was only in the way of the moss; and in May twelvemonth it fruits, to the day, with Mr Lyde sitting before it upon a dining-room chair.`; }},
    {t:'Say nothing. It is his house.', go:() => { fl('lydWall', 'damp'); reg('lyde', 1);
      return `You say nothing, and go to bed in your stockings.

At breakfast Mr Lyde tells you that he is very sensible of your forbearance; that he is aware what the house is; and that the drain shall be laid upon the first of June twelvemonth, whether the moss has fruited or no.

Kitty writes in that month that it is laid. “He stood over the men with his watch,” she says, “and it was begun upon the stroke of the day.”`; }}
  ]});

ev({ id:'lydPerregaux', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-verdun', who:() => 'kitty', cond:() => K() === 'lyde' && atVerdun(), title:'By Way of Perregaux', say:noHead,
  text:() => `There is a letter from Kitty, thirteen weeks upon the road, and opened upon it.

“My dear Papa, Mr Lyde’s rents cannot be sent to him, his agent at Ludlow having been told that it is trading with the enemy. We have lived a twelvemonth upon what the banker Perregaux will advance at Paris, and he takes a fourth part for advancing it. We want a hundred pounds a year, and can do with eighty.

Coutts will send it through Perregaux, at the exchange, as everybody’s is sent. There is also, I am told, a Mr Solomons of Deal, who carries guineas over the water by night in a galley, at ten per cent.; and who has been twice in Dover gaol for it. I only tell you what is said here. I do not advise.”`,
  choices:[
    {t:'By Coutts and Perregaux.', note:'£100', go:() => { fl('lydPaid', 'bank'); add({money:-100, family:2}); reg('kitty', 2, 'You sent money to Verdun by the bankers'); reg('lyde', 1);
      return `Mr Tidmarsh writes to Coutts, and Coutts to Paris; and in the fifteenth week there is an acknowledgment from Verdun, upon the thinnest paper that you ever had in your hand.

“It came to seventy-eight pounds, Papa, in francs. We have paid the pastry-cook, and bought a stove, and Mr Lyde has had his boots soled. He bids me say that he has entered the hundred, and not the seventy-eight, as what he owes you.”`; }},
    {t:'By the gentleman at Deal.', note:'£100', go:() => { add({money:-100});
      if (chance(0.7)) { fl('lydPaid', 'deal'); add({family:3}); reg('kitty', 3, 'You sent guineas to Verdun by a smuggler'); reg('lyde', 1);
        return `You send a hundred pounds in guineas to an inn at Deal, directed as you were bid, and hear nothing for four months.

“There came to our door upon Tuesday,” Kitty then writes, “a Dutchman with a keg of red herrings, who would take nothing for them, and went away. There were ninety guineas at the bottom, in a stocking. Mr Lyde says that you have broken two Acts of Parliament, and he does not know how to thank you for it.”`; }
      fl('lydPaid', 'lost'); reg('kitty', 1);
      return `You send a hundred pounds in guineas to an inn at Deal, directed as you were bid.

In the next week’s Kentish paper there is a paragraph. “On Thursday night the Revenue cutter Lively fell in with a galley of eight oars, off the South Foreland, and after a chase of two hours took her, with upwards of four thousand guineas on board. One Solomons, of this town, is lodged in Dover gaol.”

It is his third time. You write to Coutts.`; }},
    {t:'Send a letter, and no money.', go:() => { fl('lydPaid', 'none'); reg('kitty', -2, 'You sent no money to Verdun');
      return `As it is against the law to send money into France, you send three sheets upon the dogs and the harvest.

She answers in the spring. They have left the pastry-cook’s, and have one room over a cooper. Mr Lyde gives lessons in Latin to the sons of an English baronet, who is detained with them; and she teaches drawing, at two francs, to the daughters of the Commandant.

“They draw very ill,” she writes, “and I tell their mother so, which she takes for the English manner.”`; }}
  ]});

ev({ id:'lydWirion', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'lydeLetter', say:'', who:() => 'kitty', cond:() => K() === 'lyde' && atVerdun() && S.year <= 1809, title:'General Wirion’s Fee',
  text:() => `A surgeon of the Navy, who has been exchanged, leaves at the lodge a letter which he has carried out of France in his boot.

“My dear Papa, This is the first that I have written which the General will not read. General Wirion commands here, and is paid for everything: six francs a month that a man may sleep in the town and not in the Citadel; so much to pass the gate; so much to miss his name of a morning. Mr Lyde went a quarter of a league beyond his two leagues, after a Hypnum upon a rock, and was brought in by a gendarme.

The General’s lady has let it be known, that for five-and-twenty louis he will not be sent to Bitche; which is a fortress cut in a rock, sixty miles from here, where the prisoners are kept under ground. I may not follow him there. He says that an Englishman does not pay it. I have eleven louis.”`,
  choices:[
    {t:'Send the money to Kitty; and he is not to be told.', note:'£30', go:() => { fl('lydWirion', 'paid'); add({money:-30, family:3}); reg('kitty', 3, 'You paid General Wirion, and kept it from Mr Lyde');
      return `It goes by Perregaux, to her name; and she carries it herself to the General’s house, in her bonnet, at the hour when he is known to be out.

The lady gives her a receipt for it. “Received of Madame Lyde, twenty-five louis, for the poor of Verdun.”

Mr Lyde is informed by a serjeant, the same evening, that the rock is found upon measurement to lie within the two leagues after all. He goes back for the Hypnum in the morning, and takes the gendarme with him to carry the box.`; }},
    {t:'Send it, with a line to Lyde that the fee is yours and the shame nobody’s.', note:'£30', go:() => { fl('lydWirion', 'paid'); add({money:-30, family:2}); reg('kitty', 2); reg('lyde', 2, 'You paid General Wirion in your own name');
      return `You write to him, upon the same sheet as the banker’s order, that a man who is robbed upon the highway is not thought the worse of for having had a purse; and that this purse is yours.

He pays it with his own hand, and takes no receipt.

“Sir,” he writes, by the next cartel, “I have paid a rogue with your money, and have walked past his window every day since without my hat. I mean to live to repay you, and to see him hanged. I think the second the likelier. A. LYDE.”`; }},
    {t:'Write that he is in the right, and send nothing.', go:() => { fl('lydWirion', 'bitche'); add({family:-3}); reg('kitty', -2, 'You let Mr Lyde go to Bitche'); reg('lyde', 1);
      return `You write that he is in the right of it, and that you honour him.

He is marched to Bitche in November, with eleven seamen and a midshipman, and is five months there in a casemate, forty feet under the rock. Kitty is let to follow him as far as the gate.

“He is come back,” she writes in April, “a stone lighter, and with a cough. He found seven mosses in the place, which grow without any light at all; and he says that he would not have missed them. I have not told him that you were asked.”`; }}
  ]});
{ const end = KITTY_END.lyde;
  KITTY_END.lyde = () => end() + (F('kitGirl') && K() === 'lyde' ? ` Their daughter is ${F('kitGirl') === 'Anne' ? 'Anne Linnaea' : F('kitGirl')}.` : ''); }

/* ================= Madame Dubreuil ================= */

ev({ id:'dubHundred', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-stmalo', who:() => 'kitty', cond:() => K() === 'dubreuil' && S.year === 1815 && S.season <= 1, title:'A Paper from the Ministry of Marine', say:noHead,
  text:() => `There is a letter from Kitty, come by a Jersey boat, in four days.

“My dear Papa, Bonaparte is at Paris. There came on Tuesday a paper from the Ministry of Marine, by which Achille is to report himself at Brest. His mother put it upon the fire, and he took it off again with the tongs.

He has sworn twice: once to the Emperor, and last year to the King; and he walks up and down the garden, among the hives, to settle which of the two oaths is the elder. He has asked me what an English gentleman would do. I think, Papa, that he asks it because he would like an Englishman to tell him to stay. A boat goes to Jersey upon Thursday.”`,
  choices:[
    {t:'Bid them come to Hatherley by the Jersey boat.', go:() => { fl('dubHundred', 'came'); add({family:5, standing:-2}); reg('kitty', 3, 'You brought them out of France when Bonaparte came back'); reg('dubreuil', 2);
      return `They are at Hatherley within the fortnight: Kitty, the Lieutenant, and the old lady, who has brought one hive with her in a bandbox, and will not have it out of her sight.

He walks to the milestone every afternoon, and turns round at it, from habit. When the Gazette of the great battle comes down, he hears it read, standing, with his hat in his hand; and when it is done he asks leave to go into the garden.

The bees are put under the south wall. They do very well; and Mrs Bunce, who has been stung, speaks to them in English.`; }},
    {t:'Write that a man is the one judge of his own oath.', go:() => { fl('dubHundred', 'went'); reg('kitty', 1); reg('dubreuil', 1);
      return `You write it; and you are sensible, as you seal the letter, that it is not what was asked for.

He goes to Brest. There is not a ship in the road that is fit for sea; and he is given a battery of six guns upon the Goulet, which he commands for eleven weeks, and which does not fire.

“He is come home,” Kitty writes in July, “and has taken the oath again, to the King, before the same Mayor. He says that he begins to know the words.”`; }},
    {t:'Write that he has given Bonaparte years enough.', go:() => { fl('dubHundred', 'stayed'); add({family:2}); reg('kitty', 2, 'You told the Lieutenant to stay at Saint-Malo'); reg('dubreuil', 2);
      return `“Tell him from me that he has given that gentleman the best years he had; and that an English gentleman, in his place, would be found to have the gout.”

He has the gout. The Mayor of Saint-Malo, who was at school with him, certifies it under the seal of the town; and when two gendarmes come to the house in May, they are met upon the step by the old lady, and get no further than the hives.

In July there is a King again, and the Lieutenant is seen to walk without a stick.`; }}
  ]});

/* ================= Mrs Edmund, under her own roof ================= */

const meWife = () => !!S.flags.edmWife && !F('edmundDead') && S.flags.edmCuckoo !== 'apart';
const meFarm = () => meWife() && !meAtHall() && whereShe() === 'Kennet Bottom';
const meVicarage = () => meWife() && !meAtHall() && at('vicar');
const meLocal = () => meFarm() || meVicarage();
const meRoof = () => meFarm() ? 'Kennet Bottom' : 'the Vicarage';
const meLoved = () => /Loveday/.test(S.flags.edmWife || '');

ev({ id:'meCall', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'edmund-miss-home', say:'', who:() => 'mrsEdmund', cond:meLocal, title:'The Wedding Visit',
  text:() => `Mrs Edmund ${S.sur} pays her wedding visit to the Hall upon Tuesday, in the bride’s bonnet; and she is announced at the drawing-room door by John, in his best voice, ${meLoved() ? 'who has let her in by the garden passage any time these fifteen years, and has more than once been sent to fetch her down out of the mulberry tree' : 'who was told her name in the hall, and has got it right'}.

She sits upon the edge of the yellow sofa, as a bride ought, with her gloves on. There is cake, and there is wine; ${hh(`and Henrietta, ${meLoved() ? 'who taught her to hem,' : 'who has dined with her four times,'} desires to know whether she found the road from ${meRoof()} tolerable. It is three-quarters of a mile.`, `and as Henrietta is at Bath, it falls to you to ask whether she found the road from ${meRoof()} tolerable. It is three-quarters of a mile.`)}

Edmund stands behind the sofa, and looks at the clock. The visit should last a quarter of an hour; and at the eleventh minute Mrs Edmund, having said what there is to say about the road, looks at you.`,
  choices:[
    {t:() => meFarm() ? 'Ask her how the hens do at Kennet Bottom.' : 'Ask her how the Vicarage chimneys draw.', go:() => { add({family:3}); reg('mrsEdmund', 2, 'You talked to her of her own house upon her wedding visit'); reg('edmund', 1);
      return meFarm() ? `She has thirty-four hens, of which nine are laying; and there is a fox, which she has seen twice from the dairy window, and for which she has a plan.

The bonnet is upon the sofa beside her before she has got to the fox. She is fifty minutes in the house; she has two glasses of the wine; and ${hh('Henrietta, who has kept poultry since before the bride was born, is brought to own that she never thought of the plan', 'you are made to promise that you will write the plan to Gay Street')}.

Edmund, who is to dig the trench for it, hears the whole from behind the sofa, and is not consulted.`
        : `They do not draw. The study smokes with the wind in the east, and the kitchen with the wind anywhere; and she has had a man up the first of them, who came down with a jackdaw’s nest, and a newspaper of the year ’79.

The bonnet is upon the sofa beside her before she has done with the jackdaws. She is fifty minutes in the house; and ${hh('Henrietta sends for the Hall sweep before she is out of it', 'you send for the Hall sweep before she is out of it')}.

Edmund, who has written three sermons in the smoke, and said nothing, is asked by his mother afterwards why he said nothing.`; }},
    {t:'See the quarter of an hour out, as it is meant to be.', go:() => { add({family:1}); reg('henrietta', 1); reg('mrsEdmund', 1);
      return `You say that the roads are very well for the time of year; and Mrs Edmund says that they are.

At the fifteenth minute she rises. She is curtseyed to, and curtseys; John opens both leaves of the door; and she goes down the front steps upon Edmund’s arm, with every servant in the house at a window.

Within the hour she is back, by the garden passage, without the bonnet, ${meLoved() ? 'for the preserving-pan, which she has borrowed every July since she could carry it' : 'to ask Mrs Bunce what is done at Hatherley about the rats'}.`; }},
    {t:() => meFarm() ? 'Take her into the book-room, and show her Kennet Bottom in the rent book.' : 'Take her into the book-room, and show her the tithe map.', go:() => { add({family:2}); reg('mrsEdmund', 2, 'You showed her the books upon her wedding visit'); reg('henrietta', -1, 'You took the bride out of her drawing-room');
      return meFarm() ? `You take her out of the drawing-room in the twelfth minute, which has not been done to a bride at Hatherley before, and open the rent book at her husband’s page.

She reads it down with her finger, in her gloves.

“He is two pounds four shillings behind at Lady Day, sir. He told me that he was before the world.”

She opens her reticule, and pays the two pounds four upon the book-room table; and she takes a receipt for it, which she folds very small. Edmund is not shown the receipt until Sunday.`
        : `You take her out of the drawing-room in the twelfth minute, which has not been done to a bride at Hatherley before, and unroll the tithe map upon the book-room table.

She goes over it field by field, in her gloves, and asks of each what it bore last year.

“Then Mr Hartopp has paid upon forty acres of wheat, sir, and has sown sixty. I walked round it on Sunday.”

Edmund has the difference at Michaelmas. He is thought in the parish to have grown sharp since his marriage; and Mr Hartopp, who knows better, takes off his hat to the Vicarage gig.`; }}
  ]});

ev({ id:'mePew', follow:true, hen:false, rank:'family', at:'hall', who:() => 'mrsEdmund', cond:meLocal, title:'Whose Pew',
  text:() => meFarm() ? `Three persons have applied to you this morning, before church, upon the subject of where Mrs Edmund is to sit in it.

${hh('Henrietta came first, to the dressing-room door. The Hall pew holds six; and her son’s wife is not to be looked for among the tenants.', 'The first was by post, from Gay Street. The Hall pew holds six; and her son’s wife is not to be looked for among the tenants.')}

Edmund was the second, in the stable-yard. He pays rent for Kennet Bottom, and waits his turn at the audit; and he will sit upon the tenants’ benches, as he has done since he took the farm, and his wife with him.

${meLoved() ? 'The third is Mr Loveday, who has ridden over from Wyvern on purpose. She has sat in his pew since she was christened; and there is a hassock in it with her name worked upon the top, in wool, by her mother.' : 'The third is Mrs Bunce, who does not presume to have an opinion; but there are eleven farmers’ wives upon those benches, and she knows what they say of a bonnet.'}

The bell has begun.`
    : `Three persons have applied to you this morning, before church, upon the subject of where Mrs Edmund is to sit in it.

${hh('Henrietta came first, to the dressing-room door. The Hall pew holds six; and her son’s wife is a ' + S.sur + ', whatever her husband may be on Sundays.', 'The first was by post, from Gay Street. The Hall pew holds six; and her son’s wife is a ' + S.sur + ', whatever her husband may be on Sundays.')}

Edmund was the second, in the vestry, with one arm in his surplice. The Vicar’s wife sits in the Vicarage pew, under the pulpit, where every Vicar’s wife has sat since the Restoration; and he would be obliged if his mother were told so by somebody else.

The third is Mrs Bunce, who does not presume to have an opinion; but the Vicarage pew has no door to it, and the draught there killed Mrs Gall.

The bell has begun.`,
  choices:[
    {t:() => `The Hall pew. She is a ${S.sur}.`, go:() => { fl('mePew', 'hall'); add({family:1}); reg('henrietta', 1); reg('mrsEdmund', 1, 'You gave her a seat in the Hall pew'); reg('edmund', -1);
      return meFarm() ? `She sits in the Hall pew, between you and ${hh('Henrietta', 'the door')}, and finds the places for both.

Edmund sits upon the benches by himself, with his arms folded, for two Sundays. Upon the third he is found in the Hall pew before anybody; and when his mother looks at him, he says that there is a draught among the tenants.`
        : `She sits in the Hall pew, and looks up at her husband from it, which she could not have done from under the pulpit.

He preaches for nineteen minutes. It had been twenty-six the Sunday before; and Mr Hartopp, who keeps the time of every sermon upon his watch, has asked whether the lady might not be kept where she is.`; }},
    {t:() => meFarm() ? 'Where her husband sits.' : 'The Vicarage pew, and a door put to it.', note:() => meFarm() ? '' : '£2', go:() => { fl('mePew', 'own'); if (!meFarm()) add({money:-2}); add({goodwill:1}); reg('edmund', 2, 'You let his wife sit where he sits'); reg('henrietta', -1);
      return meFarm() ? `She goes up the aisle behind him, to the benches, with her own hassock under her arm.

The farmers’ wives make room, and leave off talking. But she asks Mrs Hartopp, in the churchyard afterwards, what she gives her calves; and by Michaelmas there is not a pig sold in the parish of which Mrs Edmund has not been told the price, in church, before the first lesson.

${hh('Henrietta has the same intelligence from her every Sunday evening, and is not above asking for it.', 'She writes the whole to Gay Street every Sunday evening, and is answered by return.')}`
        : `The carpenter hangs a door to it in the week, of deal, painted to look like the oak; and she sits behind it upon the Sunday, in a tippet.

It is the first thing that has been done to the Vicarage pew since Dr Gall’s induction. The clerk’s wife, who sits behind, has asked whether the draught is to be let out anywhere else; and the carpenter is at work in the church until harvest, at the parish’s charge.`; }},
    {t:'She is to choose, Sunday by Sunday; and nobody to remark upon it.', go:() => { fl('mePew', 'turn'); add({family:2}); reg('mrsEdmund', 2, 'You let her choose her own seat in church');
      return `She takes the pews in order, one to a Sunday, and is remarked upon in all of them.

Upon the ${meFarm() && meLoved() ? 'fourth' : 'third'} Sunday she is in none. The psalm is given out; and there is heard from the gallery, above the bass viol and the two clarionets, a voice that has not been in that church before, and that keeps the tune.

The singers, who are eleven men and a boy, have had no treble since the miller’s daughter married into Wiltshire. They have made her a place at the front, and ${hh('Henrietta has sent up a cushion', 'Mrs Bunce has sent up a cushion')}.`; }}
  ]});

ev({ id:'meWalk', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'kitty-wyvern', say:'', who:() => 'mrsEdmund', cond:() => meLocal() && !!S.flags.edmSon && boyAge() >= 3, title:'After Church',
  text:() => `${S.flags.edmSon}, who is ${inWords(boyAge())}, is walked up to the Hall every Sunday after church, in a clean frock, and is yours until four o’clock.

Having been a year about learning the way to the stable, he has it now; and he has besides, since Michaelmas, a question, which is put each Sunday upon the front steps, before his mother has let go his hand.

“What shall we do, Grandpapa?”

Mrs Edmund has said that she does not mind what it is, so that he comes home with both his shoes.`,
  choices:[
    {t:'Take down the map of the estate, and teach him the farms.', go:() => { add({family:2}); reg('mrsEdmund', 1); reg('edmund', 1, 'You taught his boy the farms from the map');
      return `With the map laid upon the book-room floor, and a candlestick upon each corner of it, he goes over the estate upon his hands and knees.

Three Sundays give him the farms, and five the fields of the home farm; of which, as he cannot yet read their names, he knows each by its shape, the Nine Acres being “the boot.”

Upon the sixth Sunday he puts his finger upon the common, and asks who has that. You tell him that nobody has it; and he looks at you as at a person who has mislaid something.`; }},
    {t:'Put him up before you on the cob, and ride the bounds.', go:() => { add({family:3, goodwill:1}); reg('mrsEdmund', 1); reg('edmund', 1);
      return `With both hands in the mane he rides before you upon the cob, round by the lower road.

Every man you meet takes off his hat; and ${S.flags.edmSon}, having observed how it is answered, takes off his own to the next, and to a cow.

He is asleep by the mill. He comes home across your arm, with one shoe; and the other is brought up to ${meRoof()} upon the Monday by Jem Pryor, who found it in the ford, and would take nothing for the finding.`; }},
    {t:'Give him to Mudge until four.', go:() => { add({family:1}); reg('mrsEdmund', -1, 'You gave her boy to the keeper of a Sunday');
      return `Mudge takes him by the hand without a word; and the two of them go off towards the kennels.

He is brought back at four, with both his shoes, a ferret’s bite upon one thumb, and a feather of a jay in his frock. He has been shown the gibbet, where the stoats hang; he can tell a hen pheasant from a cock; and he has been told what a wire is, and that he is never to know.

“He give me a look, sir,” says Mudge, “when I said never.”`; }}
  ]});

const cradleFar = () => !meAtHall() && !meLocal();
ev({ id:'meCradle', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'edmHeir', say:'', who:() => 'mrsEdmund', cond:() => meWife() && !!S.flags.edmSon && boyAge() >= 3 && !S.flags.edmGirl2 && !S.flags.edmGirl && !at('prisoner') && !(frenchWife() && S.year < 1814) && !/Tremain|Harbord/.test(S.flags.edmWife) , title:'A Second Cradle',
  text:() => `${cradleFar() ? `An express is in from ${whereShe()}: Mrs Edmund was brought to bed of a girl upon the Sunday, and both are well.` : `${meAtHall() ? 'Mr Ferris is in the house from Saturday; and upon the Sunday, at noon,' : `Mr Ferris is at ${meRoof()} from Saturday; and upon the Sunday, at noon,`} Mrs Edmund is brought to bed of a girl.`}

${cradleFar() ? `${S.flags.edmSon}, as his mother writes, was shown her upon a pillow; and having looked at her for some time, he desired to know whether she might be sent back, and a dog had in her place.` : `${S.flags.edmSon}, who is ${inWords(boyAge())}, is carried in to see her upon a pillow; and having looked at her for some time, he desires to know whether she may be sent back, and a dog had in her place.`}

There is the name to be found. ${hh('Henrietta has not said that it should be her own; she has said that there has been one in every generation.', 'Henrietta has not written that it should be her own; she has written that there has been one in every generation.')} Mrs Edmund has a mother, who is a ${/Houzelle/.test(S.flags.edmWife) ? 'Marie' : 'Sophia'}. And Edmund${edmAway() && !at('church') ? ', by his last letter,' : ''} leaves it to you.`,
  choices:[
    {t:'Henrietta.', go:() => { fl('edmGirl2', 'Henrietta'); add({family:2}); reg('henrietta', 2, 'Her granddaughter has her name'); reg('mrsEdmund', -1);
      return `She is christened Henrietta, in the robe that Edmund wore, and Kitty after him.

${hh('Her grandmother holds her at the font, and will not give her up to the nurse until the horses have been twice round the sweep.', 'Her grandmother comes from Bath for it, with a silver porringer, and stays nine days.')}

${S.flags.edmSon} is told that he has a sister, and that her name is the same as Grandmamma’s. He says that he will call her the other one.`; }},
    {t:() => /Houzelle/.test(S.flags.edmWife) ? 'Marie, for her mother’s mother.' : 'Sophia, for her mother’s mother.', go:() => { const n = /Houzelle/.test(S.flags.edmWife) ? 'Marie' : 'Sophia'; fl('edmGirl2', n); add({family:1}); reg('mrsEdmund', 2, 'You named her girl for her own mother'); reg('henrietta', -1);
      return `She is christened ${n}; and Mrs Edmund, who had not asked for it, is found afterwards in the linen-room, where she has gone to be alone, with the christening robe across her knees.

${hh('Henrietta gives the porringer notwithstanding. It has an H engraved upon it, which was done at Reading before the name was settled.', 'Henrietta sends a porringer from Bath notwithstanding. It has an H engraved upon it, which was done before the name was settled.')}

“It will stand for ‘Hers,’” says Mrs Edmund.`; }},
    {t:() => `Ask ${S.flags.edmSon || 'the boy'} what she is to be called.`, go:() => { fl('edmGirl2', 'Elizabeth'); add({family:3}); reg('mrsEdmund', 1); reg('edmund', 1);
      return `You take him upon your knee, and put it to him.

“Bunce,” he says.

It is then asked, for the first time in the thirty years that she has kept the keys of Hatherley, what Mrs Bunce’s own name may be. She is sent for; and she says, with her hands folded, that it is Elizabeth, and that nobody has made use of it since the year ’71.

The child is christened Elizabeth. Mrs Bunce stands godmother, in a silk that was not known to be in the house; and she has been heard since, in the still-room, to say the name over.`; }}
  ]});

ev({ id:'meLoveday', follow:true, hen:false, rank:'family', at:'hall', cut:() => 'edmund-christening', say:'', who:() => 'mrsEdmund', cond:() => meWife() && meLoved() && !!S.flags.edmSon, title:'Mr Loveday at the Font',
  text:() => `${S.flags.edmSon} had twenty guineas given to him at his christening, by four sponsors; and they have lain ever since in a drawer at Kennet Bottom, in a purse of his mother’s netting.

Mr Loveday, who is one grandfather, has ridden over to see the other.

“It is doing nothing in a drawer, sir. Now there is a bay colt of Sir Harry Popham’s, called Catechism, that is to run for the Fifty at Abingdon upon Thursday. I have it from the lad that does him. He cannot lose; and they are laying six to one in Wyvern, not knowing the lad. A hundred and twenty guineas, sir, for the boy, before he can walk.”

Edmund has said that he will be guided by you. His wife has taken the purse out of the drawer, and is sitting upon it.`,
  choices:[
    {t:'Let him put it on.', go:() => { reg('mrsEdmund', -2, 'You let her father put the christening money upon a horse');
      if (chance(0.3)) { fl('meLoveday', 'won'); add({family:2});
        return `Mrs Edmund gets up from the purse.

Catechism wins the Fifty by a length and a half, with his ears pricked; and Mr Loveday, who was not at Abingdon, but had it by a boy on a pony, is at Kennet Bottom the same night with a hundred and forty guineas in his hat.

His daughter counts it twice, and takes it upon the Friday to Tidmarsh’s, in the gig, herself. It is in the Three per Cents by the Monday, in the child’s name; and her father has been told that if he should ever have anything from a lad again, he is to take it to the Tamworths.`; }
      fl('meLoveday', 'lost'); add({family:-2});
      return `Mrs Edmund gets up from the purse.

Catechism runs for the Fifty upon Thursday, and is fourth of five. Mr Loveday has it from the lad that the colt was got at.

The purse goes back into the drawer, empty. His daughter does not reproach him; she has him to dinner upon the Sunday, as always; and she has since netted a second purse, of a smaller size, which she keeps she has not said where.`; }},
    {t:'Forbid it, and send the twenty guineas to the Funds.', go:() => { fl('meLoveday', 'funds'); add({family:2}); reg('mrsEdmund', 2, 'You kept her father off the christening money');
      return `“It may do nothing in the Three per Cents, Mr Loveday, as well as in a drawer; and it will be there on Friday.”

He takes it very well, and stays to dinner.

Catechism runs upon the Thursday, and is fourth of five. Mr Loveday has it from the lad that the colt was got at; and he remarks to you at Wyvern market, with a good deal of feeling, that it is a mercy the child’s money was not upon him.`; }},
    {t:'Leave the purse where it is, and put on five guineas of your own.', note:'£5', go:() => { reg('mrsEdmund', 1);
      if (chance(0.3)) { fl('meLoveday', 'squire'); add({money:26});
        return `Mrs Edmund remains upon the purse; and you give Mr Loveday five guineas, to do with as he likes.

Catechism wins the Fifty by a length and a half. You have thirty guineas of Mr Loveday in the Market Place, counted into your hand before the whole of Wyvern; and for a month afterwards there is not a groom in the county but he has it from him.

Mrs Edmund asks you upon the Sunday what you mean to do with your winnings. You had not meant anything; but there are five-and-twenty guineas of them in the Funds by Christmas, in the child’s name.`; }
      fl('meLoveday', 'squire'); add({money:-5});
      return `Mrs Edmund remains upon the purse; and you give Mr Loveday five guineas, to do with as he likes.

Catechism is fourth of five. Mr Loveday has it from the lad that the colt was got at; and he offers, very handsomely, to put you upon another at Reading, by which you would have it all back.

“I am obliged to you, sir,” says Mrs Edmund to you at the gate, “for the five guineas. It is the cheapest that I have known him.”`; }}
  ]});

/* ================= Christmas at the Hall ================= */

const kitNearby = () => ['oakes', 'purefoy', 'wray', 'peverell'].includes(K()) || (K() === 'pinch') || (K() === 'vane' && !!F('kittyAllowance')) || (K() === 'lyde' && !atVerdun());
const edmNearby = () => !F('edmundDead') && (meLocal() || (meAtHall() && !edmAway()) || at('home', 'farmer', 'vicar'));
const xmasKitty = () => { const k = K(), child = kitChild();
  if (k === 'wray') return F('wrayPeer') ? `Lord and Lady Stanmere, who have posted from Hertfordshire with four horses${child ? ', and ' + child + ' in a fur' : ''}` : `Augustus and Kitty from Stanmere${child ? ', with ' + child + ' in a fur' : ''}, and a footman too tall for the door of the servants’ hall`;
  if (k === 'purefoy') return `Giles and Kitty, who have ridden over from Shalbourne${child ? ', with the boy before her upon the pommel' : ''}`;
  if (k === 'peverell') return `Kitty from Gosport${peaceTime() ? ' and the Captain, who has carved since he came into the house' : ', with the chart in her trunk'}${F('kitGirl') ? ', and the child' : ''}`;
  if (k === 'oakes') return `the Oakeses, on foot, in pattens${oakesKids() ? ', with ' + (oakesKids() === 1 ? 'the child' : ONES[oakesKids()] + ' children') + ' between them' : ''}`;
  if (k === 'pinch') return F('kittyWidow') ? `Kitty, in grey${pinHome() || F('kittyManumit') ? ', from the Dower House' : ', from Bath, with the small dog'}` : `Mr and Mrs Pinch in the chariot, with two of the nine footmen`;
  if (k === 'vane') return `Kitty and Barnaby, who have walked out from Wyvern`;
  return `the Lydes out of Shropshire, with a tin case, which is put in the larder`; };
const xmasEdmund = () => meAtHall() && !edmAway() ? `Edmund and his wife${S.flags.edmSon ? ', and ' + S.flags.edmSon : ''}, who have only to come downstairs`
  : meLocal() ? `Edmund and Mrs Edmund from ${meRoof()}${S.flags.edmSon ? ', with ' + S.flags.edmSon + ' upon his father’s shoulders' : ''}` : meAtHall() ? `Mrs Edmund${S.flags.edmSon ? ' and ' + S.flags.edmSon : ''}, who have only to come downstairs` : `Edmund, who has walked up through the snow`;
const xmasAway = () => { const a = [];
  if (!F('edmundDead') && !edmNearby() && !(meAtHall())) a.push(at('prisoner') ? 'Edmund is at Verdun' : at('navy') ? 'Edmund is at sea' : at('army') ? 'Edmund is with the regiment' : 'Edmund is not come');
  if (K() !== 'free' && !kitNearby()) a.push(K() === 'rajah' ? 'Kitty is in Bundelcund' : K() === 'dubreuil' ? 'Kitty is at Saint-Malo' : atVerdun() ? 'Kitty is at Verdun' : 'Kitty is with the regiment');
  return a; };
ev({ id:'famChristmas', from:1798, to:1815, weight:16, repeatGap:16, rank:'family', hen:false, at:'hall', who:() => null,
  cond:() => S.season === 3 && !F('henriettaAway') && ((K() !== 'free' && kitNearby()) || (F('edmundMarried') && edmNearby()) || (meAtHall() && !F('edmundDead'))) && !(S.flags.famGrief > 0 && S.t - S.flags.famGrief < 4), title:'Christmas Day',
  text:() => { const here = [], away = xmasAway(); if (K() !== 'free' && kitNearby()) here.push(xmasKitty()); if (!F('edmundDead') && (edmNearby() || meAtHall())) here.push(xmasEdmund());
    return `It is Christmas Day, and there is a goose of fourteen pounds before you, and a round of beef before Henrietta; and between the two there are come to sit down ${here.join('; and ')}.

${apeKept() ? 'The ape has a chair, there being no keeping him from it, and a napkin, which he wears upon his head. ' : ''}${parrotKept() ? 'The parrot has been carried out to the saddle-room, by desire of the ladies. ' : ''}Mrs Bunce has stood at the door to see the pudding in; and the two Johns, who lit it in the passage, are thought to have been liberal.${away.length ? `

${away.join(', and ')}; and Henrietta has had ${away.length > 1 ? 'two places' : 'a place'} laid notwithstanding, as she does every year, with a glass.` : ''}

The cloth is drawn. Everybody at the table looks to the head of it; for there has been one toast given at Hatherley upon this day since your uncle’s time, and it is the master who gives it.`; },
  choices:[
    {t:'Give “Absent friends.”', go:() => { const away = xmasAway(); add({family:3}); if (!F('edmundDead') && !edmNearby()) reg('edmund', 1); reg('henrietta', 1);
      return `“Absent friends.”

${away.length ? `It is drunk standing. Henrietta does not look at the ${away.length > 1 ? 'two glasses that have' : 'glass that has'} nobody behind ${away.length > 1 ? 'them' : 'it'}; and Mrs Bunce, who ought to have gone down, has not.` : F('edmundDead') ? 'It is drunk standing, and nobody says a name. Henrietta sets her glass down full.' : 'It is drunk standing; and as there is nobody absent this year whom anybody can think of, Henrietta proposes the carrier, who is at Reading in the snow.'}

There is snapdragon afterwards in the hall, with the candles out. ${K() !== 'free' && kitNearby() ? 'Kitty has the most raisins, as she had at nine years old, and by the same means.' : 'Mrs Edmund has the most raisins, and has counted them.'}`; }},
    {t:'Give “The King.”', go:() => { add({family:1, standing:1});
      return `“The King.”

It is drunk standing, and with three times three, which bring down a little of the ceiling; ${K() === 'peverell' && peaceTime() ? 'the Captain giving the time, as upon a quarter-deck' : K() === 'purefoy' ? 'Giles giving the last of them by himself, a good while after the others, as to hounds' : K() === 'oakes' ? 'Mr Oakes coming in a beat behind, and getting through it without a stop' : 'you giving the time with the carving-knife'}.

Henrietta then gives the old toast herself, sitting, and in a low voice; and it is drunk in the same manner.`; }},
    {t:'Bid the youngest at the table give it.', go:() => { add({family:4}); reg('kitty', K() !== 'free' && kitNearby() ? 1 : 0); reg('henrietta', 1);
      const young = S.flags.edmSon && (meLocal() || meAtHall()) ? S.flags.edmSon : K() === 'vane' && kitNearby() ? 'Barnaby' : kitChild() && kitNearby() && K() !== 'peverell' ? (F('kitGirl') === 'Anne' ? 'Anne' : kitChild()) : '';
      const she = /Anne|Linnaea|Henrietta|Catherine|Sibyl|Elizabeth/.test(young);
      return young ? `${young} is stood upon a chair, with a glass of weak negus, and told that ${she ? 'she' : 'he'} is to give the company a toast.

The table waits.

“More pudding,” says ${young}.

It is drunk with all the honours; and the pudding is sent for back from the servants’ hall, where it had got as far as the second John.`
        : `The youngest is found, upon comparing of ages, to be ${K() !== 'free' && kitNearby() ? 'Kitty' : 'Mrs Edmund'}; who rises with her glass, and looks down the table, and up it.

“To everybody who is here,” she says; “and that they may all be here next year, in the same chairs.”

Henrietta is obliged to use her napkin. The two Johns, at the sideboard, are observed to drink it in the heel-taps.`; }}
  ]});

/* ================= What she writes after public news ================= */
/* A letter dated by the news, which goes before her other letters when its season comes (drawPiece, below). */
const kitIs = (...k) => k.includes(K());
const win = (y0, s0, y1, s1) => (S.year > y0 || (S.year === y0 && S.season >= s0)) && (S.year < y1 || (S.year === y1 && S.season <= s1));
KITTY.push(
  {id:'kitty-news-trafalgar', kind:'news', dated:true, w:() => K() === 'peverell' && win(1805, 3, 1806, 1), x:() => `There is a letter from Kitty, from Gosport.

“My dear Papa, The Victory came in to Spithead upon the fourth, under jury masts, with her colours half way up; and I knew her before the guns began. Every woman in Gosport was upon the beach. The Captain was not in it. He was three hundred leagues to the eastward, with a convoy, and has written me four sides upon the injustice of it. I have answered that I can bear it.”`},
  {id:'kitty-news-jubilee-wray', kind:'news', dated:true, w:() => K() === 'wray' && win(1809, 3, 1810, 1), x:() => `There is a letter from Kitty, under a frank.

“My dear Papa, We kept the King’s fiftieth year at Stanmere with an ox, and a candle in every window that has glass in it. ${F('wrayPeer') ? 'I had them counted, and it was sixty-three.' : 'Lord Stanmere stood upon the steps, and told the tenantry that the weather was not what it had been at the Coronation.'} Augustus read the Address. He had it by heart, having gone over it with his finger for a week; and when the wind blew out his paper he went on, and was cheered.”`},
  {id:'kitty-news-jubilee-purefoy', kind:'news', dated:true, w:() => K() === 'purefoy' && win(1809, 3, 1810, 1), x:() => `There is a letter from Kitty, from Shalbourne.

“My dear Papa, For the Jubilee we had the hounds out, there being no other way known here of keeping a holiday. Fifty couple of old women had tea in the kennel yard, by which I mean five-and-twenty, and beg that you will not tell Mamma I counted them so. Giles was asked to give the King. He stood up, and took off his hat, and said ‘The King’; and sat down again, and was thought to have spoken very well.”`},
  {id:'kitty-news-jubilee-oakes', kind:'news', dated:true, w:() => K() === 'oakes' && win(1809, 3, 1810, 1), x:() => `Kitty walks up from ${oakHouse()} upon the morning after the Jubilee, to bring back four dozen of the Hall plates, washed, and counted.

“There is one chipped, Papa, and it was I that did it. Mr Oakes preached twelve minutes, upon ‘Fear God, honour the King’; and he left out a page about the price of bread, because I asked him. He has kept the page. It is to do for a Sunday when nobody is roasting an ox.”`},
  {id:'kitty-news-peace', kind:'news', dated:true, w:() => kitIs('wray', 'purefoy', 'peverell') && win(1814, 1, 1814, 3), x:() => K() === 'peverell' ? `There is a letter from Kitty, from Gosport.

“My dear Papa, There are ninety sail at Spithead, and more coming in upon every tide; and they are grown so foul that I cannot name the half of them. The Captain’s is to be paid off at Michaelmas. He writes that he has not slept ashore for six years, and desires to know whether a bed keeps still. I have taken the pin out of the chart. There is a hole in the Gulf of Lyons that you could put a pea through.”`
    : K() === 'wray' ? `There is a letter from Kitty, under a frank.

“My dear Papa, We had the peace by the mail-coach, which came through the village with laurels upon it, and the guard blowing. ${F('wrayPeer') ? 'I have had the lamps lit upon the south front, and no further.' : 'Lord Stanmere has ordered an illumination, and has since asked what it is for.'} Augustus desires to see Paris. He has heard that Mr Gibbon wrote a part of it at Lausanne, and thinks that Paris is upon the way; and I mean to let him find out upon the road that it is not.”`
    : `There is a letter from Kitty, from Shalbourne.

“My dear Papa, The bells have rung here since Tuesday, and the ringers are to be paid in beer, which has not improved the changes. Giles has been asked by nine people whether oats will be cheaper now, and has said to every one of them that he could not say. He has since asked me. I have told him that they will, and that hunters will be cheaper too, there being forty thousand of them coming home from Spain.”`},
  {id:'kitty-news-waterloo', kind:'news', dated:true, w:() => kitIs('wray', 'purefoy', 'oakes', 'pinch') && win(1815, 1, 1815, 3) && !(F('edmundDead') && S.t - (S.flags.famGrief || 0) < 4), x:() => K() === 'oakes' ? `Kitty walks up from ${oakHouse()} with the Gazette, which was lent to them after the Hall had done with it, and has since been round the parish.

“It has been read at eleven doors, Papa, and is come back in two pieces. Mr Oakes is to read the list of the killed on Sunday, in the place of a sermon; and he has been all the week learning how the names are said, that he may not stammer upon any man’s son.”`
    : `There is a letter from Kitty${K() === 'wray' ? ', under a frank' : ''}.

“My dear Papa, We had the Gazette upon Thursday. ${K() === 'wray' ? 'Augustus shut Mr Gibbon, for the first time upon a weekday since we were married, and read it aloud to the whole household in the hall, down to the last name of the wounded. He was an hour and forty minutes, and would not sit.' : K() === 'purefoy' ? 'Giles read it through twice, in the kennel, and came in to tell me that there were nine thousand horses killed. He had not been able to find it stated; he had worked it for himself, from the regiments.' : 'I read it by myself. There is nobody in this house now to whom the price of sugar is the first news of the day; and I find that I read a Gazette a great deal slower.'} I hope that you are all well, and that nobody you know is in it.”`}
);
{ const draw0 = drawPiece;
  drawPiece = function(pool, slot, fallback){
    if (pool === KITTY && !(S[slot] && S[slot].t === S.t)) { S.did = S.did || {}; const d = KITTY.find(p => p.dated && p.w() && S.did[p.id] === undefined);
      if (d) { S[slot] = {t:S.t, id:d.id}; S.did[d.id] = S.t; return d; } }
    return draw0(pool, slot, fallback); }; }
/* A dated letter has no cut of its own, and borrows the one that shows where she lives. */
{ const k = byId('kitty'), cut0 = k.cut, HOUSE = {wray:'kitty-stanmere', purefoy:'kitty-shalbourne', peverell:'kitty-gosport', oakes:'kitty-oakes-mangle', pinch:'kitty-widow'};
  k.cut = () => { const p = kitNow(); return p && p.dated ? HOUSE[K()] || cut0() : cut0(); }; }

/* ================= The rails, and the watch ================= */

const KIT_RAIL = {
  wray:[['wrayGibbon', 4], ['wrayTimber', 11], ['wrayFont', 18], ['wrayCoronet', 26]],
  purefoy:[['purWheat', 4], ['purBook', 11], ['purPony', 17], ['purPack', 25]],
  peverell:[['pevPin', 4], ['pevProxy', 10], ['pevPrize', 16], ['pevHalfPay', 20]],
  vane:[['vaneBoy', 0], ['vaneGeorge', 0]],
  pinch:[['pinTurtle', 4], ['pinSugar', 11], ['pinCards', 0], ['pinOffer', 0]],
  oakes:[['oakForty', 1], ['oakSermon', 7], ['oakSlates', 14], ['oakFever', 21]],
  lyde:[['lydBox', 3], ['lydPerregaux', 5], ['lydNames', 9], ['lydWirion', 12], ['lydLinnaea', 15], ['lydWall', 21]],
  dubreuil:[['dubHundred', 0]] };
const ME_OWN = [['meCall', 1], ['mePew', 6], ['meLoveday', 9], ['meWalk', 12], ['meCradle', 14]];
const KIT_GAP = 6, ME_OWN_GAP = 5;
const railQueued = list => S.queue.some(x => list.some(a => a[0] === x.id));
const railNext = (list, since) => { for (const [id, wait] of list) { if (S.seen[id] !== undefined || since < wait) continue; const e = byId(id); if (!e || (e.cond && !e.cond())) continue; return id; } return ''; };
const marTick = ventureTick;
ventureTick = function(line){ marTick(line); const f = S.flags, k = K();
  if (k !== 'free' && f.kitWedT === undefined) f.kitWedT = S.t;
  if (f.edmundMarried && f.edmWife && f.edmWedT === undefined) f.edmWedT = S.t;
  const grief = f.famGrief > 0 && S.t - f.famGrief < 4, mine = x => Object.values(KIT_RAIL).some(l => l.some(a => a[0] === x.id)) || ME_OWN.some(a => a[0] === x.id);
  if (grief || S.dead || S.queue.some(mine)) return;
  /* her letter after public news goes for the quarter that it belongs to */
  if (k !== 'free' && !S.queue.some(x => x.id === 'kitty') && KITTY.some(p => p.dated && p.w() && (S.did || {})[p.id] === undefined)) { later('kitty', 0); return; }
  const kit = KIT_RAIL[k];
  if (kit && S.t - (f.kitLast === undefined ? -99 : f.kitLast) >= KIT_GAP) { const id = railNext(kit, kitWed()); if (id) { f.kitLast = S.t; later(id, 0); return; } }
  if (f.edmWedT !== undefined && S.t - (f.meOwnLast === undefined ? -99 : f.meOwnLast) >= ME_OWN_GAP && S.t - (f.meLast === undefined ? -99 : f.meLast) >= 3) {
    const id = railNext(ME_OWN, S.t - f.edmWedT); if (id) { f.meOwnLast = S.t; later(id, 0); } } };

/* ================= What the Mercury recollects of it ================= */
function marriedNotes(){ const P = [], f = S.flags, k = K();
  if (k === 'peverell' && f.kitGirl) P.push(`His granddaughter at Gosport is ${f.kitGirl === 'Sibyl' ? 'Sibyl, after a frigate' : 'in the register as ' + f.kitGirl + ', and is called Jenny'}.`);
  if (f.barnabyHall) P.push(F('edmundDead') && !f.edmSon ? `His grandson Barnaby Vane is brought up at the Hall. The settlement does not know him. The tenants do.` : `His grandson Barnaby Vane is brought up at the Hall, and knows what each farm lets for.`);
  if (f.pinCards === 'oakes') P.push(`His daughter is to marry Mr Oakes when she is out of grey. She has sixty thousand pounds, and he has asked whether it could be made less.`);
  if (f.pinOffer === 'took') P.push(`The mortgage upon Hatherley was paid off by his daughter. He has not been heard to mention it.`);
  if (k === 'oakes' && f.oakSchool) P.push(`His daughter keeps a school in the old schoolroom. Jem Pryor’s girl reads.`);
  if (k === 'lyde' && f.lydNames === 'both') P.push(`The mosses of Shropshire are printed under his daughter’s name and her husband’s.`);
  if (k === 'lyde' && f.lydWirion === 'bitche') P.push(`His son-in-law was five months under ground at Bitche, for twenty-five louis that were not sent.`);
  if (f.edmGirl2 && !F('edmundDead')) P.push(f.edmGirl2 === 'Elizabeth' ? `His son has a daughter, Elizabeth, named for the housekeeper.` : `His son has a daughter, ${f.edmGirl2}.`);
  if (f.dubHundred === 'came') P.push(`There is a hive of French bees under the south wall.`);
  return P; }
