/* The American war of 1812 to 1814, as it reached a Berkshire squire: by the Mercury, by a blanket-maker's bales, and by the premium at Lloyd's.
   Papers: amOrders (1812-13), amGuerriere (autumn 1812), amShannon (summer 1813), amPolicy (1813-14, once for each vessel he has a part in), amWashington (autumn 1814).
   Edmund's own American letters are in EDMUND (events2.js) and his action in navPost (career.js); nothing here speaks for him.

   What is true: Congress voted for war on 18 June 1812 and the Orders in Council were revoked on the 23rd; the Guerriere, Captain Dacres, struck to the Constitution on
   19 August 1812 and was burnt, the news being in London early in October; the force of the two ships as Hartopp gives it is Captain Dacres's and Mr James's (517 lb to 768,
   263 men to 476), and the London papers did call the Americans line-of-battle ships in disguise; the Shannon, Captain Broke of Nacton in Suffolk, took the Chesapeake off
   Boston on 1 June 1813 in fifteen minutes by his own letter, and he had fitted sights to his guns at his own charge; General Ross's despatch of the burning of Washington,
   24 August 1814, was in the Gazette of 27 September, and the papers that week compared us with the Cossacks at Paris; the wording of a Lloyd's policy; the True Blooded
   Yankee upon the Irish coast and the Argus in St George's Channel in 1813; Captain Boyle of the Chasseur, his blockade of Great Britain and Ireland, sent to be posted at
   Lloyd's in 1814; thirteen guineas per cent to cross the Irish Channel that autumn (the Glasgow resolutions); point blankets for the Indian trade, and the Indian
   Department's buying of them for presents in Upper Canada; firing the anvils.
   Invented: Mr Marriner and his forty bales, the sums at the George, Mr Vandeleur and his line, the premiums in pounds, and every hazard below.

   Flags: amPol_privateer, amPol_indiaman, amPol_hamburg ('paid' or 'bare'); amLast (the vessel last written about); amMarque (a second letter of marque, against the
   Americans); amDue (the quarter in which the Hetty's cruise of that year is reckoned); amLineAt (the quarter in which Mr Vandeleur's line runs off); amLoanAt (Marriner's note);
   amPowder (thirty pounds sent to Edmund for powder). */

const AM_SEA = ['privateer', 'indiaman', 'hamburg'];
const AM_SHIP = {privateer:'Hetty', indiaman:'Hetty', hamburg:'Two Brothers'};
const amShip = () => AM_SEA.find(id => live(id) && S.flags['amPol_' + id] === undefined);
const amCur = () => amShip() || F('amLast') || 'privateer';
const amStake = id => VENTURES[id].cost;
const amPrem = id => Math.round(amStake(id) * (S.year >= 1814 ? 0.1365 : 0.084) / 5) * 5;
const amRate = () => S.year >= 1814 ? 'thirteen guineas' : 'eight guineas';
const amDecide = (id, how) => { fl('amLast', id); fl('amPol_' + id, how); if (id === 'privateer') fl('amDue', S.t + 2); };

ev({ id:'amOrders', from:1812, to:1813, weight:40, hen:false, at:'hall', who:() => null, cond:() => S.year === 1813 || S.season >= 2, title:'Forty Bales at Liverpool',
  text:() => `Mr Marriner, who makes blankets at the bottom of Wyvern for the American market, and has made none for any other since his father’s time, is shown into the estate office with a pattern under his arm; and before he will sit, he must have it unrolled across ${steward()}’s table, upon the rent roll.

It is white, and as thick as a turf, with a scarlet stripe at either end; and worked into one corner of it are four short bars of indigo.

“Four points, sir. That’s four beaver. An Indian can’t read, but he can count; and he’ll give no more skins for a blanket than he finds bars on it.”

There are forty bales of them at Liverpool, where they have lain since the Americans shut their ports. ${S.year === 1812 ? 'In June' : 'In June of last year'} the Orders in Council were revoked, and Wyvern rang its bells; upon which Marriner had the forty bales carted down to the ship, and gave his sixty weavers a supper. By August it was known that Congress had voted for war five days before the Orders came off, the two papers having passed one another upon the Atlantic; and the bales went back to the warehouse, where they are charged ninepence a bale every week.

“It can’t last, sir. They’ll never fight for a cargo.”${T('soldier') ? `

“They fought me for a duty upon tea, Mr Marriner.”` : ''}

He has wages for his sixty until Saturday.`,
  choices:[
    {t:'Buy forty pair of him, for the cottages of Hatherley.', note:'£46', go:() => { add({money:-46, goodwill:5});
      return `Forty pair come over from Wyvern in Marriner’s own cart, at twenty-three shillings the pair; and ${steward()}, who will have no article upon his books which he cannot describe, enters them among the charities, “To 40 pr. Blankets, Indian, of 4 Points, 46l. 0s. 0d.”, with a note in the margin: “1 Point = 1 Beaver.”

They are given out at the vestry door upon Saturday, a pair to a cottage. Sukey Pryor, having turned hers over twice to find what is the matter with it, carries it home upon her head; and from that week there hangs along the hedges of Mill Lane, upon every washing day, the price of three hundred and twenty beaver.

Marriner keeps his sixty weavers another fortnight.`; }},
    {t:'Lend him two hundred pounds upon the bales.', note:'£200', go:() => { add({money:-200}); fl('amLoanAt', S.t + 2);
      return `Mr Spurling draws the bill of sale in an afternoon; and for two hundred pounds you are become, until Marriner shall redeem them, the owner of forty bales of Indian blankets which you have never seen, in a warehouse upon the Goree at Liverpool, whose keeper writes within the week to enquire whether you will have them insured against the moth.

Marriner’s note is for six months, at five per cent. He pays his sixty weavers upon Saturday in your money, and on Monday sets them to weave more.`; }},
    {t:'Tell him that the land has troubles of its own.', go:() => { add({goodwill:-2});
      return `You tell him that wheat is at ${numWords(wheatNow())} shillings, that the poor rate has doubled upon it, and that a blanket of four beaver is no security in Berkshire.

He rolls it up, thanks you for your time, and is seen to the door by ${steward()}. Upon Saturday forty of the sixty weavers are put off; and by Monday nine of them are over the hill, asking at every farm in Hatherley for work that is paid by the day.

Hartopp takes two into his yard. He reports, within the week, that a weaver will do whatever you set him to exactly as he weaves: very close, very even, and a yard of it in the day.`; }}
  ]});

ev({ id:'amGuerriere', fixed:'1812-2', hen:false, at:'wyvern', who:() => null, title:'Long Division at the George',
  text:() => `The Mercury comes into the George at one, as the farmers’ ordinary is sitting down; and the landlord, who upon other Saturdays lays it by the Chairman’s plate, carries it this day down the whole length of the table open in his hand, and says nothing.

His Majesty’s frigate Guerriere, Captain Dacres, has struck to the American frigate Constitution, some hundreds of miles from Halifax, after an action of two hours in which every mast she had went over the side; and the Americans, having taken out her people, set fire to her where she lay.

There are men at this table who have read the Gazette every week for twenty years, and who learnt from it that a British frigate takes whatever she can come up with. The boiled beef, which no market day was ever before known to spare, stands in front of the Chairman with the fork upright in it.

It is Hartopp who gets out his pencil. The Mercury gives the force of both ships; and he sets them down upon the back of a sample bag, the one under the other, as he would two pens of wethers.

“Guerriere, five hundred and seventeen pounds of shot at a broadside. Constitution, seven hundred and sixty-eight. Men, two hundred and sixty-three against four hundred and seventy-six.” He rules his line. “Two to three in metal, gentlemen, and five to nine in men. That is no frigate. That is a seventy-four with a deck taken off her.”

The table breathes; the Chairman takes up his knife; and a paper for the widows of the Guerriere’s people, which the landlord has had ready this half hour, is started from the top.`,
  choices:[
    {t:'Put your name down for ten pounds.', note:'£10', go:() => { add({money:-10, standing:2});
      return `Your ten pounds stand at the head of the paper; Hartopp, having first explained to his neighbour that the widows are in no way answerable for the arithmetic, follows with two; and the list goes down one side of the table and up the other until it has thirty-one pounds four shillings upon it, which the landlord is to send up by the Reading coach to the Committee at Lloyd’s.

The comfort goes round after it with the port. By the time the cloth is drawn, the Constitution, which sat down to dinner a frigate of forty-four guns, has been rated by general consent a ship of the line.`; }},
    {t:'Send Edmund thirty pounds, to be laid out in powder.', note:'£30', if:() => edmServes('navy'), go:() => { add({money:-30}); fl('amPowder'); reg('edmund',2,'You sent him thirty pounds for powder');
      return `You sign for a guinea, and go home to write a longer paper: a draft upon Tidmarsh for thirty pounds in favour of Edmund’s agent, “for gunpowder, to be fired away at a mark, and for no other purpose whatever.”

His answer is ten weeks in coming. Thirty pounds, he writes, is six barrels over and above what their Lordships allow him; and his people have fired the whole of it, in eleven days, at a beef cask towed astern.

“We hit it upon the ninth. The gunner has asked leave to keep the staves.”`; }},
    {t:'Tell the table how much powder their Lordships allow for practice.', if:() => T('captain'), go:() => { add({standing:1}); reg('hartopp',-1);
      return `You tell them, as Hartopp is putting up his pencil, that their Lordships allow a Captain to fire away in exercise, through a whole year, about as much powder as his ship would burn in a quarter of an hour of earnest; that there has been nothing upon the sea to fire it at since Trafalgar; and that for the six years you had the Dryad, her guns were the best blacked in the Channel.

“And the American, sir?” the Chairman asks.

“Has had nothing to do for seven years but practise.”

Nobody disputes with a Post-Captain upon his own element. But the beef, which the Chairman had begun to carve, is a second time left standing; and Hartopp is seen to turn his sample bag over, and to look at the side that has no figures upon it.`; }},
    {t:'Ask Hartopp when the Gazette last gave a Frenchman’s weight of metal.', go:() => { add({standing:-1}); reg('hartopp',-1,'You spoilt his sum upon the Guerriere');
      return `“I only ask, Hartopp, because we have taken some hundreds of them; and I do not recollect that we were ever told the odds.”

Hartopp says that it is not the same thing. You agree with him that it is not.

Old Mr Tamworth, who sits at the Chairman’s right hand and has heard nothing since the Peace of Amiens, desires to know what was said; and it is repeated to him, by one gentleman after another, three times, and each time louder, down the whole length of the George’s dining-room.`; }}
  ]});

ev({ id:'amPolicy', from:1813, to:1814, weight:40, repeatGap:1, hen:false, at:'hall', who:() => null, cond:() => !!amShip(), title:'A Policy at Lloyd’s',
  text:() => { const id = amCur(), ship = AM_SHIP[id], part = id === 'hamburg' ? 'share of her cargo' : 'sixteenth';
    return `Messrs. Farr and Penny write from Bristol, upon a whole sheet, and have not thought it necessary to cross it.

“Sir,

We are to acquaint the owners of the ${ship} that the American privateers are now upon this side of the water. ${S.year >= 1814 ? 'One of them, the Chasseur of Baltimore, has sent in a paper to be posted at Lloyd’s Coffee-house, by which her Captain declares the whole of Great Britain and Ireland to be in a state of blockade; and the Subscribers, having taken it down, have put up their premiums.' : 'The True Blooded Yankee has been five weeks upon the coast of Ireland, and has burnt seven sail within sight of it; and a brig of war of the United States is reported in St George’s Channel.'}

The gentlemen who wrote this risk in January at four guineas will not now put a pen to it under ${amRate()} per cent${S.year >= 1814 ? ', and they ask as much to cross from Bristol to Dublin' : ''}. ${{privateer:'The Hetty being herself a private ship of war, they rate her with the merchantmen notwithstanding; observing that fourteen six-pounders are a protection against a French lugger, and none against a Baltimore schooner, which will sail round her.', indiaman:'The Hetty sails with convoy, and the policy is so warranted; but it is the ship which parts convoy in a gale of wind that the Americans wait for, and she has two guns.', hamburg:'The Two Brothers has the whole length of the North Sea to run, and the Americans have been seen off Heligoland and off the Naze of Norway.'}[id]}

Upon your ${part}, valued at ${pounds(amStake(id))}, the premium is ${pounds(amPrem(id))}; which we shall be obliged by your remitting, or else by your instructions that your part is to go uninsured, of which we shall then make a memorandum.

We are, Sir, your most obedient servants,
Farr and Penny.

P.S. Should you incline rather to receive a premium than to pay one, Mr Vandeleur, a Subscriber of twenty years’ standing, takes country gentlemen behind his line upon the Jamaica fleet, at a thousand pounds a name.”${K() === 'pinch' ? `

Mr Pinch, who has four ships in the same case, writes to Kitty by the same post that he has paid it, and has put a halfpenny upon the pound of sugar.` : ''}`; },
  choices:[
    {t:'Pay the premium.', note:() => fmt(amPrem(amCur())), go:() => { const id = amCur(); add({money:-amPrem(id)}); amDecide(id, 'paid');
      return `Your draft goes to Bristol by return; and in a fortnight there comes back the policy: a printed form older than anybody now living, with the ${AM_SHIP[id]} written into its blanks.

It insures you against “Men of War, Fire, Enemies, Pirates, Rovers, Thieves, Jettisons, Letters of Mart and Counter-Mart, Surprisals, Takings at Sea, Arrests, Restraints and Detainments of all Kings, Princes and People, of what Nation, Condition or Quality soever.”

${steward()}, who reads to the end of every paper that comes into the office, reads this one twice; and he gives it as his opinion that the Americans, having neither a King nor a Prince, come in under People.

It is put away in the deed box, under ${ship0(id)}.`; }},
    {t:'Pay it; and have the agents take out a second letter of marque, against the Americans.', note:() => fmt(amPrem('privateer') + 25), if:() => amCur() === 'privateer', go:() => { add({money:-(amPrem('privateer') + 25)}); amDecide('privateer', 'paid'); fl('amMarque');
      return `The premium goes to Bristol, and twenty-five pounds with it for the fees at Doctors’ Commons; where a second letter of marque is made out for the Hetty, in every word the same as the first, but that it has “the United States of America” where the first has “France”.

Captain Tamlyn acknowledges the receipt of it from the quay. He has bought a chart of the Western Ocean, which he never before had occasion for; and he begs leave to observe to the owners that an American ship, when she is taken, is commonly found to be full of cotton, whereas a French one is commonly found to be full of Frenchmen.`; }},
    {t:'Let your part of her go uninsured.', go:() => { const id = amCur(); amDecide(id, 'bare');
      return `You write that your part of the ${AM_SHIP[id]} is to take its chance, as it has taken it hitherto.

Messrs. Farr and Penny make their memorandum, and send you a fair copy of it, in two lines. They are desired by Captain Tamlyn to add, that he never insured his own share of a ship in his life, and has it still.`; }},
    {t:'Go uninsured; and put your name behind Mr Vandeleur’s line.', note:'+£130', go:() => { const id = amCur(); amDecide(id, 'bare'); add({money:130}); fl('amLineAt', S.t + 2);
      return `If the premium is too much to give, it must be a handsome sum to take; and you write as much to Bristol, and to Mr Vandeleur.

He answers from the Coffee-house, upon a slip. You are down for a thousand pounds upon the Jamaica fleet, sixty-one sail, homeward bound under convoy of the Leviathan; your part of the premium is one hundred and thirty pounds, for which he encloses his draft; and the risk will have run off when the fleet is reported in the Downs.

${steward()} asks under what head he is to enter a hundred and thirty pounds that have come in before anything has gone out. You tell him, under Ventures; and he writes it there, in pencil.`; }}
  ]});
function ship0(id){ return AM_SHIP[id].charAt(0); }

ev({ id:'amShannon', fixed:'1813-1', hen:false, at:'hall', who:() => null, title:'Fifteen Minutes off Boston',
  text:() => `The six ringers of Hatherley are in the stable yard at seven in the evening, with the smith, who is no ringer, standing a little behind them; and the tenor, as the oldest man of the six, has the Mercury in his hat.

It is the Gazette Extraordinary, copied whole:

“His Majesty’s Ship SHANNON, Captain BROKE, did on the 1st of June, off Boston Light House, engage the United States Frigate CHESAPEAKE, of 49 Guns and 440 Men; and in Fifteen Minutes from the firing of the first Gun, carried her by Boarding, and hoisted the British Flag over the American.”

The Mercury adds, of its own knowledge, that Captain Broke is a gentleman of landed estate in Suffolk, with a seat upon the Orwell; and that the sights upon the Shannon’s guns, which their Lordships do not supply, were fitted at his own charge.

The ringers want leave to ring, and their beer. The smith wants two pounds of powder.

“For the anvils, sir. One a-top of t’other, and the powder in the hole betwixt. Her speaks like a twelve-pounder.”

The parish clerk, who has walked up after them in his week-day coat, desires it to be understood before a rope is touched, that he has a cousin at Boston, a grazier; that the town lies five miles up the Witham, among the fens; and that no frigate was ever seen there in his cousin’s time.${edmServes('navy') ? `

“Was Master Edmund in it, sir?” the tenor asks.

It is not known.

“Then us’ll ring for him till it be.”` : ''}`,
  choices:[
    {t:'Give them the beer, the powder, and a tar barrel for the Down.', note:'£8', go:() => { add({money:-8, goodwill:5});
      return `The bells are raised at eight, and are not let down until ten; by which hour a tar barrel is alight upon the Down, a hogshead of the March beer stands upon trestles to windward of it, and the smith has carried up his two anvils in the miller’s cart.

He fires them fifteen times, one for every minute of the action, the smallest of the Dances being suffered to hold the rod at the ninth. The healths are drunk in the order in which the parish thinks of them: the King; Captain Broke; the Shannon’s people; and then, upon the smith’s proposing “Boston”, the clerk gets upon his legs, and drinks it with three times three, for his cousin.

At the fifteenth discharge a man rides up the hill from Wyvern, which has been ringing since noon, to enquire what artillery Hatherley has got.`; }},
    {t:'Let them ring; and light the Hall, a candle to every window.', note:'£6', go:() => { add({money:-6, standing:2, goodwill:2});
      return `The ringers have their five shillings and their beer; and Mrs Bunce, upon being told that there is to be a candle in every window of the Hall, is seen to count the windows from the gravel, which she has not had occasion to do in thirty years.

There are fifty-four. By nine each has its mould candle, set in a lump of clay upon the sill; and the house, which commonly shows one light in the book-room and another upon the back stairs, may be seen from the Wyvern road as far as the turnpike gate. The carrier pulls up his cart to look at it. Two gentlemen in a post-chaise, having enquired at the lodge whose seat it is, are heard to say as they drive on that they took it for a wedding.

In the morning Mrs Bunce, who is understood to hold Captain Broke answerable, has two maids upon the sills with hot water; and tallow has been scraped from fifty-four of them before breakfast.`; }},
    {t:'One frigate is one frigate. Let them ring on Sunday, as usual.', go:() => { add({goodwill:-4});
      return `You tell them that one frigate is not a fleet, that the hay is down, and that the bells will keep until Sunday.

The tenor thanks you, and puts the Mercury back into his hat; and the six go down the drive as they came up it, with the smith behind.

By nine every tower within hearing is at work, Wyvern, Kintbury and Inkpen; and Hatherley, which has six bells and the best tenor in the hundred, is silent among them until ten o’clock, when a single anvil is fired behind the forge, by whom nobody in the parish is afterwards able to say.`; }}
  ]});

ev({ id:'amWashington', follow:true, hen:false, at:'wyvern', who:() => 'cullerne', cond:() => S.year === 1814 && S.season >= 2, title:'The President’s Dinner',
  text:() => `Wyvern is to be lighted up tonight; and by four in the afternoon there is not a pound of candles to be bought in the town, the chandler having sold his last dozen to the turnpike-keeper, for the gate.

The Mercury has the Gazette Extraordinary upon its front page:

“Major-General ROSS, having defeated the Enemy at Bladensburg, entered the City of WASHINGTON at Eight o’Clock on the Evening of the 24th of August; when the Capitol, the President’s Palace, the Treasury, the War Office, the Dock Yard, the Rope Walk and the great Bridge over the Potowmac were consumed by Fire.”

It has besides a private letter from an officer of the 85th, by which it appears that the President’s table was found laid for forty, with the wine in coolers and the joints upon the spits; that the General and his officers sat down to it, and drank the Prince Regent’s health in Mr Madison’s Madeira; and that the house was not set on fire until they had dined.

Lord Cullerne sits his cob before the door of the bank, with the paper crushed in his fist. He has read as far as the Capitol.

“There was a library in it. Three thousand volumes, and we’ve been burnin’ ’em.${T('soldier') ? ` You fought ’em, ${S.sur}. Did you ever burn a book?` : ''} The Cossacks had Paris in April, and never singed one. We ain’t Cossacks. I begin to think it a pity.”

He gathers up his reins, and looks down at you.

“Castle’ll be dark tonight. And the Hall?”`,
  choices:[
    {t:'Light the Hall, as the town does.', note:'£6', go:() => { add({money:-6, standing:1, goodwill:3}); reg('cullerne',-2,'You lit the Hall for the burning of Washington');
      return `“Lighted, my lord.”

He touches his hat with one finger, and rides home by the dark road.

There are fifty-four windows to the Hall, and by eight a candle stands in each; and at nine the Wyvern band, which has played before every lighted house in the town, and is not yet tired, walks out the three miles to play before yours. It gives “God save the King”, and “Rule, Britannia”; and then, by way of insult to the President, “Yankee Doodle”, which, proving to be the only one of the three that the serpent has by heart, is called for again, and played four times.

Mrs Bunce sends out the strong beer to them upon the gravel. At eleven the drummer goes home to Wyvern in the gardener’s wheelbarrow, with the drum upon his knees.`; }},
    {t:'Keep it dark, as the Castle is.', go:() => { add({goodwill:-3, standing:-1}); reg('cullerne',2,'You kept the Hall dark with the Castle');
      return `“Dark, my lord.”

“Good.”

That night there are candles in every house between Newbury and Hungerford; and upon the hill above Wyvern, and in the park at Hatherley, two great houses stand without a light in any window, as though both families were abroad. The band, which comes out at nine upon the chance of beer, plays one tune to the shutters, and goes home.

In the morning three panes of the lodge are found broken, with the stones lying withinside upon the floor. The Wyvern glazier, who is believed to have been of the party, is at the gate by eight o’clock without having been sent for; and he mends the three at ninepence a pane, with many remarks upon the weather.`; }},
    {t:'Light it; and ride into Wyvern in the coat you wore at Guilford.', note:'£6', if:() => T('soldier'), go:() => { add({money:-6, standing:2, goodwill:4}); reg('cullerne',-2,'You rode into Wyvern in your old regimentals');
      return `The coat of the 23rd has lain in camphor since the year ’83. It is brought down to the book-room; and as it was cut three-and-thirty years ago, for an Ensign upon an Ensign’s rations, it meets across you nowhere, and is worn open, over a white waistcoat.

Lord Cullerne, when he is told of it, says “Did he, by God,” and nothing further.

You ride into Wyvern at eight, between two rows of candles. The ostler of the George, who was not born when Lord Cornwallis marched out of York Town, runs to your stirrup; the band falls in before your horse without being asked; and you are played twice round the market place, and cheered at every corner, by a town which is plainly persuaded that you burnt the President’s house yourself.

It is midnight before they will part with you; and the fifty-four candles of the Hall, which you find burning when you come home, have been twice renewed.`; }},
    {t:'Light the windows upon the road, and leave the park front dark.', note:'£3', if:() => !T('soldier'), go:() => { add({money:-3, goodwill:1});
      return `“The Hall will do what is proper, my lord.”

He looks at you a moment longer, and rides on.

Of the fifty-four windows, twenty-seven look upon the road, and twenty-seven upon the park and the Castle woods; and ${steward()}, to whom the order is given, has it executed to a pane. Wyvern, coming out at nine with its band, finds a lighted house, and plays to it. His lordship’s keeper, going his round by the park pale at ten, reports at the Castle that Hatherley is as dark as a barn.

Both parties are satisfied until Thursday, when Lord Cullerne has occasion to come by the road, and stops his cob at the lodge to count the tallow upon the sills.`; }}
  ]});

/* The calendar sends for Washington, and the quarter reckons what the Americans have done at sea. */
const ventureTickAmerica = ventureTick;
ventureTick = function(line){ const y = S.year, q = S.season, earn = (label, a) => { line(label, a); if (a > 0) S.yearIncome += Math.round(a); };
  { const e = byId('amWashington'); if (e && y === 1814 && q >= 2 && S.seen.amWashington === undefined && !S.queue.some(x => x.id === 'amWashington')) later('amWashington', 0); }
  if (F('amLoanAt') && S.t >= F('amLoanAt')) { fl('amLoanAt', 0); line('Mr Marriner’s note, taken up', 205);
    S.notes.push('The Storekeeper-General has bought Mr Marriner’s forty bales, as presents for the Indian nations of Upper Canada who are in arms for the King; so that blankets which were woven to be sold to the Americans have gone out in a King’s transport, to be given to their enemies. Marriner has taken up his note, with five pounds for the half-year.'); }
  if (F('amLineAt') && S.t >= F('amLineAt')) { fl('amLineAt', 0);
    if (chance(0.22)) { line('Mr Vandeleur’s line upon the Jamaica fleet', -520, 'Your part of the loss.', true);
      S.notes.push('The Jamaica fleet parted in a gale to the westward of Scilly; and eleven sail of it, with their sugar, were taken in two days by the Prince of Neufchatel and another American. Mr Vandeleur has settled with the owners, and your part of the loss is five hundred and twenty pounds.'); }
    else S.notes.push('The Jamaica fleet is reported in the Downs, sixty sail of the sixty-one, the other having put back to Cork with the loss of a topmast. Mr Vandeleur’s line has run off, and the premium is yours.'); }
  if (S.vent) {
    if (live('privateer') && F('amDue') && S.t >= F('amDue')) { fl('amDue', 0); const r = Math.random();
      if (r < 0.1) { stopVenture('privateer', 'Taken by an American'); S.notes.push('The Bristol agents write that the Hetty fell in off the Tuskar with a schooner under English colours, which proved, at pistol shot, to be the True Blooded Yankee; and that she has been burnt, and her people landed at Wexford in their own boats.'); }
      else if (F('amMarque') && r < 0.45) { const prize = (4 + Math.floor(Math.random() * 6)) * 100; earn('A sixteenth of the Hetty’s American prize', prize); S.notes.push('The Hetty has sent into Bristol the ship Sally of Charleston, bound for Bordeaux with seven hundred bales of cotton and forty tierces of rice; and the Admiralty Court has condemned her under the second letter of marque.'); } }
    if (live('indiaman') && y === 1815 && q === 2 && chance(0.08)) { stopVenture('indiaman', 'Taken by an American');
      S.notes.push('The Bristol agents write that the Hetty parted from her convoy in a gale off Madeira, and was brought to the next morning by a Baltimore schooner; whose Captain, having come within a cable’s length, was able to count the twelve guns that are painted upon her side.'); }
    if (live('hamburg') && y === 1815 && q === 0 && chance(0.08)) { stopVenture('hamburg', 'Taken by an American');
      S.notes.push('The Two Brothers was taken off Heligoland in September by the Scourge privateer of New York, who took out of her what coffee his own people could drink, and burnt her to the water with the sugar in her.'); } }
  ventureTickAmerica(line);
  if (S.vent) for (const id of AM_SEA) { const v = vent(id);
    if (v && v.ended === y && !v.amPaid && F('amPol_' + id) === 'paid' && /Taken|Condemned/.test(v.how || '')) { v.amPaid = true; line('Lloyd’s, upon your part of the ' + AM_SHIP[id], amStake(id));
      S.notes.push('The underwriters at Lloyd’s have settled the loss of the ' + AM_SHIP[id] + ' as a total one; and Messrs. Farr and Penny remit you ' + pounds(amStake(id)) + ', being the sum at which your part of her was valued in the policy.'); } }
};
