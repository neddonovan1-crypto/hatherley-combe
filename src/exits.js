/* Ways out of the book before January 1816 (Ned, 5 Dec 2026: "there should be some random ways for the game to end early and go to the mercury epitaph").
   Each sets S.dead to its own id in the outcome of an answer; next() then shuts the book as it does for the duel and the sale, the ending of that id is the
   last plate, and the Mercury prints the exit's own notice. An answer that shuts the book says so under it (SHUT).

   He chooses:   rajah    sails with the Rajah (rajahGoes, three shawls), or goes out to Kitty a widow (raneeWidow, where there was a settlement)
                 let      lets the Hall furnished to Mr Bullock of Madras, and goes to Bath (letFurnished, from 1806)
                 hermit   takes the hermit's place in Cuckoo Copse (hermitThird, the hermitage built and the house thin)
                 ranter   goes down into the chalk pit to the shoemaker (downPreacher, after Edmund's death or Joanna Southcott)
                 brazil   goes out to Rio for the Association (brazilOut, shares held and money owed)
                 ohio     sails for Philadelphia before the writs (an answer upon hammer and lastWrit, to 1811)
   It befalls:   verdun   Paris for a month in the spring of 1803, one in three (parisEaster)
                 balloon  the second seat, one in ten (balloonSeat, 1810 to 1813)
                 vane     the Captain falls (the duel's Accept, one in twelve)
                 fit      an apoplexy at the audit dinner (giddiness, the warning; auditFit, a year after if he would not mind it)
                 omnium   gaol for the Waterloo dealing, where the dice went against him (waterloo1815: flags.waterloo 'known' or 'inquiry')

   The esteem of the county is printed as it stood upon the day, without a charge for the years not lived; ohio and omnium, which are ruin and a gaol, have none.
   Invented: Mr Bullock, the shoemaker Abel Stiff, the Roebuck, Mr Sadler's ascent from the Forbury (he was a real aeronaut, and did come down in the Bristol Channel in 1810).
   True: the King's message of 8 March 1803 and the arrest of the English in France upon the 22d and 23d of May; General Wirion at Verdun; the skates and warming pans sent to Rio
   in 1808; Lord Cochrane tried at Guildhall before Lord Ellenborough in June 1814 (twelve months, a thousand pounds, and the pillory, which was remitted). */
const SHUT = 'The book is shut here';
const exAge = () => S.year - 1795 + 47;
const exVicar = () => F('gallDead') ? 'The vicar' : 'Dr Gall';
const exMrs = (home, away) => hh(home, away || `Mrs ${S.sur} is at Bath.`);
const exStew = () => `The estate is managed by Mr ${steward()}, under a power of attorney.`;

const EXITS = {
  rajah:{ title:'The Minister of Forty Villages', did:'Sailed for Bengal, and was given a tree to sit under.',
    text:() => ranee() && S.raj && S.raj.st === 'gone' && S.year >= 1810 ? `The Indiaman is five months to the Sand Heads, and the river and the road are nine weeks more; so that the letter which said you were coming is brought into Doolghur by the same camel that carries your trunks.

Kitty comes down the steps of a house with a fountain in it, wearing white, and the Rajah’s pearls; and tells sixty servants, in their own tongue, where the trunks are to go.

She has forty villages, and the accounts of them in a character which she reads slowly. You are given the moonshee, a seal, and a tree to sit under upon Thursdays, as you sat in the justice room; and the first man brought before you is charged with taking a hare.`
    : `The Walmer Castle is five months and nine days to the Sand Heads, in which time you have read the Rajah’s six English books twice, and have lost to Meer Hyder at chess a hundred and forty-one games.

From Calcutta it is nine weeks more by river and by road; and upon the last morning, there being no chaise in Bundelcund, you are put up into a silver chair upon an elephant named Motee, who is sixty years old, and kneels to be mounted.

The Rajah has four hundred villages, and gives you forty of them to mind, with a moonshee to read the accounts aloud, and a seal. You sit under a tree upon Thursdays, as you sat in the justice room; and the first man brought before you is charged with taking a hare.`,
    news:() => [`We copy from a Calcutta paper, which has been eleven months upon its passage, that ${lettered()}, late of Hatherley Combe in this county, has the charge of forty villages in the country of Doolghur, in Bundelcund. He was seen to enter that place upon an elephant.`,
      `Mr ${steward()} has the estate under a power of attorney. He has written four times concerning the Hall roof. No answer is come.`,
      exMrs(S.year >= 1810 ? `Mrs ${S.sur} remains at Hatherley. She has sent out a side of bacon.` : `Mrs ${S.sur} remains at Hatherley. She has had the shawls valued.`)] },

  let:{ title:'Let Furnished', did:'Let the Hall to a gentleman from Madras, and went to Bath.',
    text:() => `The house is in Great Pulteney Street, upon the sunny side, at a hundred and twenty pounds a year; and as it has eleven rooms, where Hatherley had forty, Henrietta can hear from the drawing-room what is said in the kitchen, and has twice gone down to answer it.

You are wheeled to the Pump Room at eight, drink three glasses, and are wheeled home; ${gouty() ? 'and the foot, which was in flannel at Michaelmas, went upon Tuesday into a shoe' : 'and by ten you have read both the newspapers, and the list of arrivals'}.

${steward()} sends the rents each quarter through the Bath bank, with a letter; from which it appears that Mr Bullock has put a verandah upon the south front, and has had the rooks shot.`,
    news:() => [`${lettered()}, of Hatherley Combe in this county, has let the Mansion House there, furnished, for a term of twenty-one years, to Josiah Bullock, Esq., late of the Honourable Company’s Civil Service at Madras; and is removed with his lady to Great Pulteney Street, Bath.`,
      `The farms remain with Mr ${S.sur}. The rents are received by his steward.`,
      `Mr Bullock was on Sunday in the Hall pew, with a servant behind him to hold the book.`] },

  hermit:{ title:'His Own Hermit', did:'Took the hermit’s place in Cuckoo Copse.',
    text:() => `The hair shirt, having been made for a man from Hungerford, is short in the arm. You wear it upon Thursdays, when company is admitted to the paling at forty yards; and upon the other six days a flannel waistcoat, of which nothing was said in the articles.

Mrs Bunce sends down the dinner in a covered basket by the boot boy, who has orders to set it upon the stone seat, and not to look; and though nobody has ever owned to putting it there, each day under the napkin there is the Mercury.

The fifty pounds a year are saved. ${steward()} has entered them in the estate book upon the side of receipts, under your own name.`,
    news:() => [`The Hermitage at Hatherley Combe, which has been thrice vacant, is filled. The Public are respectfully informed that the Hermit may be viewed from the Paling upon Thursdays, between Twelve and Two, Weather permitting. Dogs are not admitted.`,
      `${lettered()}, of that place, has not attended at Quarter Sessions since. His steward transacts the business of the estate.`,
      exMrs(`Mrs ${S.sur} is at the Hall.`, `Mrs ${S.sur} continues at Bath.`)] },

  ranter:{ title:'The Squire Turned Ranter', did:'Went down into the chalk pit to a shoemaker.',
    text:() => `The long barn is swept, and has forty benches in it, made by the wheelwright at your charge; and upon Sunday evenings it holds three hundred, whose singing puts the rooks up from the Hall elms, a quarter of a mile off.

You are a class leader, with eleven souls in your book; and the rule of the Connexion being that each member shall pay a penny a week, you collect it of your own carter, and are a penny short in March.

${exVicar()} has preached three Sundays against enthusiasm, to the Hall pew, which was empty. At Quarter Sessions you are upon the bench still; and when a man is brought up for swearing, the Chairman looks along it to you.`,
    news:() => [`We are desired to contradict a report that ${lettered()}, of Hatherley Combe, is out of his mind. He has joined the people called Methodists, and has given them the use of a barn. He continues to act as a Magistrate.`,
      `The barn was certified at Quarter Sessions as a place of religious worship, under the Toleration Act. The certificate cost sixpence. Mr ${S.sur} was upon the bench that granted it.`,
      F('soldLiving') ? `Hatherley church was attended on Sunday by nineteen persons.` : `The living of Hatherley is in his own gift.`] },

  brazil:{ title:'The Proprietor Goes Out', did:'Went out to Rio to look at his shares.',
    text:() => { const f = bub().fate, shed = `The Three Brothers is sixty-one days to Rio; and the Association’s warehouse, when you have found it, is a shed behind the Custom-house, of which a Portuguese serjeant has the key, and wants a dollar to turn it.`;
      return f === 'made' ? `${shed}

There are within it eleven hundred pairs of Sheffield skates, four hundred warming pans, and a gross of coffin plates; and you are a week in learning that the warming pans, with the lids knocked off, are bought by every sugar-boiler in the province for skimmers, and the skates by the smiths, for the steel.

You sell the whole at four prices, and remit. Having two and a half per cent. upon it, and a house upon the hill with a verandah, you write to ${steward()} that the Michaelmas rents may be sent after you, in bills upon Lisbon.`
      : f === 'glut' ? `${shed}

There are within it eleven hundred pairs of Sheffield skates, four hundred warming pans, and a gross of coffin plates; and upon the beach beyond, under no cover at all, lie the cargoes of nine other companies, among which you count two thousand saddles.

The warming pans go to a sugar-boiler, for skimmers, at a third of the invoice. The skates cannot be sold; and a pair of them hangs by your door in the Rua Direita, where you have set up as agent to those English gentlemen who desire to know what became of their goods.`
      : `${shed}

There is within it nothing. The supercargo left for the River Plate in April, with the three cargoes, and has not written; and the serjeant keeps hens there.

As the proprietors are to be called upon for seventy pounds a share, and you stand upon the register for ${numWords(Math.max(1, bub().shares))}, you do not take your passage home. You teach English to the two sons of a sugar merchant, at a dollar the lesson; and the elder of them has been heard already to say “I be”.`; },
    news:() => { const f = bub().fate;
      return [`Letters from Rio de Janeiro, by the Lisbon packet, mention the arrival there of ${lettered()}, late of Hatherley Combe in this county, a proprietor in the Brazil Association. ${f === 'made' ? 'He is said to have sold four hundred warming pans.' : f === 'glut' ? 'He has opened a counting-house in that city.' : 'He found no property of the Association in that place.'}`,
        f === 'made' || f === 'glut' ? `He does not at present speak of returning.` : `The proprietors are to be called upon for seventy pounds a share. He does not speak of returning.`,
        exStew()]; } },

  ohio:{ title:'Forty Shillings an Acre', did:'Left the Hall to his creditors, and sailed for Pennsylvania.', noScore:true,
    text:() => `The Roebuck is seven weeks to the Delaware, and you are four days more in a stage wagon without springs; at the end of which a land-jobber in a straw hat sells you three hundred acres upon the Susquehanna, at forty shillings an acre, cleared, and shows them to you from the road with his whip.

There is a log house of two rooms, and no hedge between it and Lake Erie. The hired man, who is from Connecticut, sits down to dinner with you without being asked; and he calls you Squire, as he calls the tavern-keeper, and the man that mends the ferry.

Wheat is a dollar the bushel at Harrisburg; there is no tithe, no poor rate, and no game law; and upon the first of September, having walked your own boundary with a gun from six until noon, you put up one wild turkey, which the hired man shoots.`,
    news:() => [`The Estate of HATHERLEY COMBE is to be sold by Mr Skinner, at the George Inn, Wyvern, by order of the Creditors. ${lettered()}, late of that place, sailed from Bristol in the Roebuck, for Philadelphia, before the writs could be served.`,
      `A letter from him is handed about in Wyvern. He writes that land upon the Susquehanna is forty shillings an acre, that there are no tithes, and that a gentleman may shoot where he pleases. He regrets the want of hedges.`,
      `Nine tradesmen of this town desire his direction.`] },

  verdun:{ title:'Détenu', did:'Went to Paris for a month in the peace.',
    text:() => `Verdun is a fortified town upon the Meuse, with eleven hundred English in it, who must answer to their names at the Citadel every morning at nine, or pay General Wirion’s clerk three francs to have them answered.

There are two clubs, a race-course, a pack of harriers that may not hunt beyond the second milestone, and a clergyman from Kent; and the tradesmen of the place having learnt that an English gentleman pays what is asked, a fowl is three times the price of Wyvern market.

${steward()} remits the rents through a banker at Paris, who keeps five per cent.; and with each remittance there comes a letter upon the state of the farms, six weeks old, which the Commandant has read before you.

You have applied for leave to go beyond the second milestone, to see a field of wheat. It is refused in writing.`,
    news:() => [`Among the English gentlemen detained in France by order of the First Consul, and sent to Verdun, we regret to find the name of ${lettered()}, of Hatherley Combe in this county, who went to Paris for a month.`,
      `There is no cartel for the exchange of persons not taken in arms. His friends are advised by the Transport Office that letters must be sent open.`,
      `His steward has the management of the estate. ${exMrs(`Mrs ${S.sur} is returned to Hatherley, with the trunks.`)}`] },

  balloon:{ title:'Not Yet Descended', did:'Took the second seat in Mr Sadler’s balloon.',
    text:() => `At six you are over Winchester, at a height where Mr Sadler’s breath may be seen; and at seven there is under the car a grey floor without a hedge upon it, and one brig, very small, going down Channel.

He has thrown out the grapnel, the barometer, the cold fowl, and your great-coat.

As the balloon is rising still, you see the sun go down twice. Toward France there is a light upon the water, turning; and Mr Sadler, who has been up two-and-twenty times, takes out his watch, and writes the hour upon his cuff.`,
    news:() => [`Mr SADLER’s Balloon, which rose from the Forbury on Monday at ten minutes past four, in view of four thousand persons, had not, at the hour of our going to press, come down. ${lettered()}, of Hatherley Combe, had the second seat.`,
      `It was seen over Winchester at six, very high; and at Portsmouth near seven, standing out to sea. The Port Admiral sent a cutter.`,
      `A hat, with the name of a Wyvern maker in it, has been brought to this office from a hop garden at Alton. ${exMrs(`Mrs ${S.sur} is asked to look at it.`, 'It is sent on to Bath.')}`] },

  vane:{ title:'The Other Man Fell', did:'Shot Captain Vane on Hatherley Down.',
    text:() => `The Falmouth packet is nine days to Lisbon, with the mails, a King’s messenger, and you; and the messenger having the only cabin, you lie upon the bags.

A lodging is found at Buenos Ayres, which is the hill where the English live, at a moidore the week; and from its window may be seen the Tagus, the packet when she comes in, and nothing that is green.

The coroner’s jury at Wyvern sat forty minutes, and found Wilful Murder. Mr Spurling writes that no Berkshire jury has yet hanged a gentleman for it, and that you may come home to be tried when you please; but he does not write that he would.${K() === 'vane' ? `

Kitty is a widow. She has not written.` : ''}`,
    news:() => [`DIED, on Thursday last, upon Hatherley Down, of a pistol ball, Captain Vane. The Coroner’s jury sat forty minutes. Verdict, Wilful Murder against ${lettered()}, of Hatherley Combe in this county.`,
      `Mr ${S.sur} is gone abroad. No reward is offered.`,
      `The estate is in the hands of his steward. ${K() === 'vane' ? 'The widow is his daughter.' : exMrs(`Mrs ${S.sur} receives no company.`)}`] },

  fit:{ title:'A Fit at the Audit Dinner', did:'Rose to give the King’s health.',
    text:() => `${steward()} pays the ringers for a muffled peal, and enters it; and having ruled a line in red ink across the estate book, under the rents of the quarter, he writes no name at the head of the next page.

The tenants carry you to the church themselves, six at a time, changing at the lodge and at the bridge. ${exVicar()} reads the service in nineteen minutes, there being a frost.

What port was upon the table is drunk in the servants’ hall upon the night of the funeral; and Mrs Bunce, having counted what is left in the cellar, hangs the key upon her own ring until the heir shall ask for it.`,
    news:() => [`DIED, on Tuesday last, at Hatherley Combe in this county, of an apoplexy, as he rose to give the King’s health at his own audit dinner, ${lettered()}, in the ${nth(exAge())} year of his age. He had carved for forty.`,
      `The estates pass to ${F('edmundDead') ? 'the heir at law' : 'his son'}.`,
      S.goodwill >= 60 ? `Every tenant upon the estate followed. Two of them had notice to quit.` : `The tenants followed. The rents had been paid that morning.`] },

  omnium:{ title:'The Price of Omnium', did:'Dealt in the Funds upon the morning of Waterloo.', noScore:true,
    text:() => `${S.flags.waterloo === 'inquiry' ? `The indictment is for a conspiracy to make use of the Admiralty’s telegraph for a private purpose, and thereby to raise the price of the public Funds; and it is tried at Guildhall before Lord Ellenborough, the same judge who last year sent Lord Cochrane to prison upon the like charge.

Lieutenant Tregear is two hours in the box, with the signal-book of the Hatherley station open before him; and the sixty-three changes being read over to the jury one by one, with their meanings, the eleventh of them is found to be your name.`
    : `The indictment is for a conspiracy to delay an officer charged with His Majesty’s despatches, and thereby to raise the price of the public Funds; and it is tried at Guildhall before Lord Ellenborough, the same judge who last year sent Lord Cochrane to prison upon the like charge.

The wheelwright is two hours in the box; and being deaf, he has every question put to him three times, each time louder, so that before he comes down the gallery has by heart the crown, the word, and the hour at which the wheel was found to be sound.`}

You are fined a thousand pounds, and are to be confined twelve months in the King’s Bench. The pillory, which was in Lord Cochrane’s sentence, is left out of yours, you being ${numWords(exAge())}.`,
    news:() => [`COURT OF KING’S BENCH, Guildhall. The King against ${S.sur}. The Defendant, ${lettered()}, of Hatherley Combe in this county, a Magistrate, was found Guilty of a Conspiracy to raise the Funds upon the 22d of June, by ${S.flags.waterloo === 'inquiry' ? 'the unlawful Use of the Admiralty Telegraph' : 'detaining an Officer charged with Despatches'}. Sentence, a Fine of £1,000, and Twelve Months in the King’s Bench Prison.`,
      `His name is struck out of the Commission of the Peace.`,
      S.flags.waterloo === 'inquiry' ? `He lost the whole of what was laid out.` : `He cleared ${fmt(S.flags.waterlooGain || 0)} by the morning.`,
      `The estate is managed by his steward.`] }
};

/* The endings go to the head of the table, where the pistol ball is; and the Mercury prints the exit's notice, with the esteem of the county as it stood. */
ENDINGS.unshift(...Object.keys(EXITS).map(id => ({ id, title:EXITS[id].title, did:EXITS[id].did, if:() => S.dead === id, text:EXITS[id].text, news:() => EXITS[id].news()[0] })));
reckoning = (f => function(){ const x = S && EXITS[S.dead]; if (!x) return f.apply(this, arguments);
  const was = S.dead; let r; S.dead = null; try { r = f.apply(this, arguments); } finally { S.dead = was; }
  const end = ending(); return {title:end.title, P:x.news(), score:x.noScore ? null : r.score, end, legs:r.legs}; })(reckoning);

/* ---------- the Rajah: a fourth answer when he sails, and one more when Kitty writes a widow ---------- */
also('rajahGoes', {t:'Have your own trunks corded, and sail with him.', note:SHUT, if:() => S.raj.ease >= 3, go:() => { const r = S.raj; r.st = 'gone'; r.out = S.t; S.dead = 'rajah';
  return `The Rajah, upon being told it, sends Meer Hyder to Portsmouth that night, to take the second cabin; and gives you, to read upon the road, a list in the moonshee’s English of what a gentleman wants in Bundelcund, upon which there are nine dozen of port, and no great-coat.

${steward()} has a power of attorney, and the estate book; ${hh('Henrietta has the keys, the shawls, and your letter, which she reads standing', 'the keys go to Mrs Bunce, and a letter to Gay Street by the Bath mail')}.

You go down the Sally Port steps behind the cook, who carries the two brass vessels, one at a time; and the Rajah, being already in the boat, holds out his hand to you.

“Now you shall have forty villages, Mr ${S.sur}; and I shall see what an Englishman does with them.”`; }});
also('raneeWidow', {t:'Go out to her yourself, by the first ship.', note:SHUT, if:() => raneeSkins(), go:() => { S.dead = 'rajah';
  return `There is a fleet from Portsmouth in six weeks. You take a cabin in the Marquis of Ely, at a hundred and ten pounds; and write to Kitty by the same ship, there being no quicker way of telling her.

${steward()} is given a power of attorney. ${hh('Henrietta packs the trunks herself; and into the second she puts, without a word, the family Bible, and a side of Hatherley bacon sewn in canvas.', 'Henrietta writes from Bath that the child is to be brought home, and that she has said so before.')}`; }});

/* ---------- Let Furnished ---------- */
ev({ id:'letFurnished', from:1806, to:1814, weight:2, rank:'quest', at:'hall', who:() => null, cond:() => !F('henriettaAway') && (gouty() || S.mortgage >= 3000 || S.money < -400), title:'A Gentleman from Madras',
  text:() => `Mr Spurling writes from Wyvern on behalf of a client whom he is not, in his first paragraph, at liberty to name, and whom in his second he names: Mr Josiah Bullock, late of the Company’s civil service at Madras, who is come home after two-and-twenty years with a liver, a fortune, and no house to put them in.

He has been driven twice past your gates in a hired chaise. He desires the Hall as it stands, with the furniture, the pew, the shooting and the rooks, upon a lease of one-and-twenty years, at four hundred pounds a year; he will keep the roof; and he wishes to know whether the family pictures go with the house, as he has none.

${gouty() ? `Ferris, who has your foot in his lap while the letter is read, observes that there is nothing in the pharmacopoeia equal to the Bath waters, taken upon the spot.` : `Mr Tidmarsh, to whom Spurling showed the letter first, observes that four hundred a year would meet the interest; and that Bath is a cheap place, to a family that will dine at home.`}

Henrietta has the Bath Guide down from the shelf already, open at the lodgings.`,
  choices:[
    {t:'Let him the Hall for one-and-twenty years, and take a house at Bath.', note:SHUT, go:() => { S.dead = 'let';
      return `The lease is engrossed upon four skins; and Mr Bullock signs it with a diamond upon his finger, of which Spurling’s clerk gives an account that evening at the George.

Mrs Bunce is nine days about the inventory, there being fifty-four windows, and a curtain to each; and she will have it written that the crack in the blue china jar was there in your uncle’s time.

You go down the avenue upon a Monday, in the chaise, behind two wagons. At the lodge gate you meet your tenant’s cook coming in, who is a native of Madras, and carries his own fire in a pot.`; }},
    {t:'Let him the shooting for the season, and no more.', note:'+£60', go:() => { add({money:60, standing:-1});
      return `Mr Bullock has the shooting from the first of September, for sixty pounds; and he comes out to it in a chair carried by two footmen, with a third to load.

He kills nine brace in the season, and Mudge, by Mudge’s own account, kills the rest of them for him. The money is paid upon the day, in new notes.`; }},
    {t:'Answer that Hatherley is not to be let.', go:() => { add({standing:1, family:-1});
      return `Spurling carries the answer back; and his client, who bears no malice, takes a house at Speen with a portico, where he gives a dinner of nineteen dishes, eleven of which the county is unable to eat.

You are asked to it, and you go. Henrietta puts the Bath Guide back upon the shelf.`; }}
  ]});

/* ---------- His Own Hermit ---------- */
ev({ id:'hermitThird', from:1798, to:1815, weight:3, rank:'quest', who:() => null, cond:() => F('hermitage') && (F('henriettaAway') || S.family < 50), title:'Wanted, a Hermit',
  text:() => `The second hermit is gone since Tuesday, with the hour-glass, that was his own, and the Bible, that was not; and ${steward()} has drawn the advertisement for the Mercury a third time.

“WANTED, for a Gentleman’s Grounds in Berkshire, a HERMIT, to engage for Seven Years. He will have Fifty Pounds a Year, his Diet, a Bible, an Hour-glass, and Water from the Spring. He must not cut his Hair or his Nails, nor speak to the Servants, nor go beyond the Paling. None need apply that cannot bear Solitude.”

It will cost seven shillings and sixpence to put in. The Hall has forty rooms, of which three at this season have fires; ${hh('and Henrietta has dined upstairs, upon a tray, since Advent', 'and Henrietta is in Gay Street')}.

You walk down to Cuckoo Copse with the paper in your pocket. The hut is dry, and the spring runs by the door; and the skull upon the table has been turned by somebody to face the wall.`,
  choices:[
    {t:'Send the advertisement to the Mercury.', note:'7s. 6d.', go:() => { add({money:-1, family:1});
      return `The third is a discharged serjeant of Marines, who engages for the seven years, and keeps within the paling.

When the Tamworths are brought down to view him, he is found to have dug the whole clearing, and planted it with potatoes; and Mudge reports that they are to be had at the park gate, upon Saturdays, at ninepence the peck.`; }},
    {t:'Tear it up, and take the place yourself.', note:SHUT, go:() => { S.dead = 'hermit';
      return `You send up to the Hall for a blanket, the second volume of Tillotson’s sermons, and a razor; and the razor you afterwards send back.

${steward()} comes down at noon with the estate book, and reads the business of the quarter through the door. You answer by knocking, once for yes and twice for no; it being an article of the engagement that the hermit shall not speak.`; }},
    {t:'Have the hut pulled down, and the roots carted for firing.', go:() => { add({standing:-2});
      return `Two men are a morning about it, and the roots burn four days in the servants’ hall.

The skull is given to Mudge; who has set it upon the gate-post of the pheasantry, and has not since lost a bird.`; }}
  ]});

/* ---------- The Squire Turned Ranter ---------- */
ev({ id:'downPreacher', from:1797, to:1815, weight:3, rank:'quest', who:() => null, cond:() => (F('edmundDead') || (S.did && S.did['clergy-southcott'] !== undefined)) && S.season >= 1 && S.season <= 2, title:'A Text upon the Down',
  text:() => `A man in a brown coat is standing upon a wagon in the old chalk pit upon the Down, of a Sunday evening, with some two hundred persons before him; among whom you make out from the saddle the blacksmith, your own under-gardener, and Mrs Bunce’s niece.

He is a shoemaker of Hungerford, named Abel Stiff, who walks a round of thirty miles in the week, and takes nothing for it but his supper. He has no gown, and no book. His text is, “What shall it profit a man, if he shall gain the whole world”; and having given it out twice, he looks up, and finds the squire upon his horse at the lip of the pit.

“There is room below, sir,” he says. “There was never a pit dug yet but had room at the bottom.”

Nobody turns round. ${exVicar()} preached this morning forty minutes, upon the duty of paying tithe in kind, to nineteen persons.`,
  choices:[
    {t:'Send Mudge to move him off your land.', go:() => { add({standing:1, goodwill:-3}); if (!F('gallDead')) reg('gall', 1, 'You had the Methodist moved off the Down');
      return `Mudge goes down with the dog. The shoemaker, who has been moved off eleven manors, and knows the law of it, gets down from the wagon without a word, and walks to the turnpike, where the road is the King’s; and the two hundred walk after him.

He finishes the sermon from the milestone, by a lantern, which your under-gardener holds.`; }},
    {t:'Hear him to the end from the saddle, and ride home.', go:() => { add({goodwill:1});
      return `He preaches an hour and ten minutes, in which nobody coughs; and at the hymn, the tune of which you know from the Bell, the cob puts his ears forward.

You ride home by the lower road. At supper you are asked twice what you will take.`; }},
    {t:'Get down, and go to the bottom of the pit.', note:SHUT, go:() => { S.dead = 'ranter'; add({goodwill:8, standing:-10}); if (!F('gallDead')) reg('gall', -3, 'You turned Methodist');
      return `You give the bridle to a boy, and go down by the cart track; and the two hundred, who would not turn for a squire on horseback, part for one upon foot, as far as the wagon wheel.

The shoemaker does not leave off. He is at his fourthly; and when he comes to the hymn he reaches down the book to you, open, with his thumb upon the place.`; }}
  ]});

/* ---------- The Proprietor Goes Out ---------- */
ev({ id:'brazilOut', from:1809, to:1810, weight:5, rank:'quest', who:() => null, cond:() => !!S.bub && S.bub.shares > 0 && !S.bub.done && (S.money < 0 || S.mortgage >= 2000), title:'A Passage to Rio',
  text:() => `Mr Quill has written to every proprietor of ten shares and upwards. The Association, he says, has three cargoes in its warehouse at Rio de Janeiro, and no gentleman upon the spot in whom the Directors can place an entire confidence; the supercargo having written, in his last, only for more money.

A proprietor who would go out to inspect the concern is to have his passage in the Three Brothers, a cabin to himself, and two and a half per cent. upon whatever he remits home.

You hold ${numWords(S.bub.shares)} shares. ${S.money < 0 ? `You owe at Wyvern ${pounds(Math.round(-S.money))}` : `The mortgage stands at ${pounds(Math.round(S.mortgage))}`}; and the Three Brothers sails with the first convoy after quarter day.

Hartopp, to whom you show the letter, reads it holding his chin.

“They have sent skates, you know. I had it of a man in Mark Lane. Skates, to the Brazils.”`,
  choices:[
    {t:'Take the cabin.', note:SHUT, go:() => { S.dead = 'brazil';
      return `You answer by return of post; and Mr Quill, who had not expected it, sends down by the mail a letter of instructions in eleven articles, and a bill for the cabin stores.

${steward()} is given a power of attorney, and ${hh('Henrietta the keys', 'Mrs Bunce the keys')}. Your trunks go down by the wagon, with nine dozen of port, and the cob’s second saddle; there being, as you are told, horses.`; }},
    {t:'Write that you are a farmer, and will stay with your farms.', go:() => { add({family:1});
      return `Mr Quill is sorry for it. A linen-draper of Cheapside goes out in your room; who writes home by the first packet that the warehouse is found, and that he is looking for the cargoes.`; }}
  ]});

/* ---------- Forty Shillings an Acre: an answer upon both the papers of ruin, while there is peace with America ---------- */
{ const sail = () => { S.dead = 'ohio';
    return `The answer given is, that you will consider of it until Thursday.

Upon the Tuesday night the plate chest, two trunks and the gun case go down the back avenue in the miller’s cart, with straw over them; and upon the Thursday, when you are asked for, you are at Bristol, at the Bush, under the name of Mr Thomas, bespeaking a cabin in the Roebuck for the Delaware.`; };
  for (const id of ['hammer', 'lastWrit']) also(id, {t:'Take what the creditors have not found, and sail for Philadelphia.', note:SHUT, if:() => S.year <= 1811, go:sail}); }

/* ---------- Détenu: sent for in the spring of 1803 ---------- */
ev({ id:'parisEaster', follow:true, rank:'quest', who:() => null, cond:() => S.year === 1803 && S.season === 0, title:'Paris in Four Days',
  text:() => `It is the second spring of the peace; and of the families who dine at Cullerne Castle, yours is the last that has not been to Paris. Colonel Tamworth saw the First Consul review nine thousand men in the Carrousel, and stood near enough to observe that he takes snuff; Mrs Tamworth has a gown from the Palais Royal, in which she has not yet sat down.

The newspapers of this week are less easy. The King has sent a message to Parliament upon the armaments in the ports of France and Holland; the militia is called out; and Lord Whitworth, our Ambassador, is said to have had his trunks corded twice.

${hh('Henrietta has spoken already of the passports, and has made a list.', 'Henrietta writes from Bath that Mrs Tamworth’s gown was eleven guineas, and may be had for nine.')}

“A month, sir,” says the landlord of the George, who books for the Dover mail. “Four days there, and four back. They cannot go to war in a month. They was nine years a-coming to the peace.”`,
  choices:[
    {t:'Go for a month.', note:'£120', go:() => { add({money:-120});
      if (chance(1 / 3)) { S.dead = 'verdun';
        return `You are four days going; and are so well amused with the Pope’s Apollo in the Louvre, the First Consul at the play, and a dinner at Véry’s of nineteen dishes, that the month becomes five weeks, and the five weeks six.

Lord Whitworth leaves Paris upon the twelfth of May. Upon the eighteenth His Majesty declares war; and upon the twenty-third, while you wait at Calais for a wind, a gendarme with a paper desires every Englishman in the inn, between the ages of eighteen and sixty, to consider himself a prisoner.${hh(' Henrietta, being a lady, has a passport for Dover, and the trunks.', '')}

You are ${numWords(exAge())}.`; }
      add({family:3, standing:2});
      return `You are four days going, and see in the month what is to be seen: the Pope’s Apollo in the Louvre; the First Consul at the play, in a box with a grating; and a dinner at Véry’s of nineteen dishes, for which you pay what a week costs at the George.

Upon the eleventh of May your banker advises you, in a low voice, to be gone by Thursday. You are at Calais upon the sixteenth, and at Dover upon the seventeenth; and upon the eighteenth His Majesty declares war.

${hh('Henrietta has the gown.', 'The gown goes on to Gay Street by the carrier.')} It is observed by Mrs Tamworth, at the next assembly, to be of last year’s sleeve.`; }},
    {t:'Stay at home, and read of it.', go:() => { add({standing:-1});
      return `You stay. In May the Mercury prints a list of the English taken up in France, by order of the First Consul, and marched to Verdun; and it has in it two baronets, a Fellow of the Royal Society, and the landlord of the George’s brother, who went over to buy brandy.

Colonel Tamworth came home upon the fourteenth. He has told it at eleven dinners.`; }}
  ]});

/* ---------- Not Yet Descended ---------- */
ev({ id:'balloonSeat', from:1810, to:1813, weight:6, rank:'quest', who:() => null, cond:() => S.season >= 1 && S.season <= 2, title:'The Second Seat',
  text:() => `Mr Sadler, the aeronaut, is to ascend from the Forbury at Reading upon Monday at four, wind and weather permitting; and the bills, which are upon every gate between Wyvern and the turnpike, give the balloon as holding thirty thousand feet of inflammable air, and the car as fitted for two.

“The SECOND SEAT is at the Disposal of any GENTLEMAN of the County, upon Payment of Five Guineas to the Fund for the Expenses of the Day. Ladies cannot be taken.”

He has been up, by his own count, one-and-twenty times, and has come down in a field upon nineteen of them. Of the other two he says, at the George, where he dines, that the one was the Bristol Channel, and the other a tree.

${hh('Henrietta has taken places upon the ground, at half a crown; and desires it to be understood that she has taken two.', 'The Tamworths have taken places upon the ground, at half a crown.')}`,
  choices:[
    {t:'Pay the five guineas.', note:'£5 5s.', go:() => { add({money:-5});
      const up = `The ropes are let go at ten minutes past four, before four thousand persons; and the Forbury, with the abbey ruin and every hat in it, goes down from under you to the size of a card table.`;
      if (chance(0.1)) { S.dead = 'balloon';
        return `${up}

At five the wind, which was to have set for Oxford, goes round into the north; and Mr Sadler, having pulled twice at the valve line, and looked up, tells you that it is foul of the netting.

“We shall come down, sir, when she is cold,” he says; and empties the last bag of sand upon Hampshire.`; }
      add({standing:4, family:-2});
      return `${up}

Mr Sadler empties a bag of sand over the side, and observes that you are over Pangbourne. You see the Thames as far as Oxford, and the Kennet to Hungerford; and when he has shown you which it is, your own Hall, with the rooks under you.

You come down at twenty minutes before six, near Wallingford, in a field of beans, and upon the farmer; who is paid five shillings for the beans, and asks ten.`; }},
    {t:'Take a place upon the ground, at half a crown.', note:'2s. 6d.', go:() => { add({family:1});
      return `A hairdresser of Reading has the second seat, and is sick over the side of it, at eleven hundred feet, upon the Mayor.

The balloon comes down near Wallingford, in a field of beans; and the hairdresser is pointed out ever afterwards in Friar Street, ${hh('to Henrietta among others', 'to Mrs Tamworth among others')}.`; }}
  ]});

/* ---------- The Other Man Fell: one acceptance in twelve ---------- */
{ const c = byId('duel').choices[0], go = c.go;
  c.go = function(){ if (!chance(1 / 12)) return go.apply(this, arguments);
    S.dead = 'vane'; add({standing:-10, family:-10});
    return `It is a grey morning, with larks over the Down; and the lieutenant drops the handkerchief.

Your hand shaking very much, you point the pistol at the chalk pit, and pull.

The Captain sits down, and does not get up. The surgeon is some time upon his knees in the wet grass; and when he rises, it is to tell the lieutenant with the clean gloves that the coroner sits at Wyvern upon Saturday, and that his friend should be out of the county by Friday.`; }; }

/* ---------- A Fit at the Audit Dinner: a warning, and a year after it the dinner ---------- */
const fitOdds = () => 0.006 + (gouty() ? 0.008 : 0) + (T('bottle') ? 0.008 : 0);
function fitLater(p){ if (!chance(p)) return; let d = (3 - S.season + 4) % 4 || 4; if (d < 2) d += 4; later('auditFit', d); }
ev({ id:'giddiness', follow:true, rank:'quest', who:() => null, cond:() => !F('fitHeed'), title:'A Swimming in the Head',
  text:() => `At Quarter Sessions, in the middle of a case of ducks, the Shire Hall is observed by you to go once round, from left to right; and when it has stopped, you are upon the floor of the retiring room, with your neckcloth off, and Ferris holding your wrist.

He is a quarter of an hour over the pulse and the eyes. He then takes fourteen ounces of blood from the arm into a basin, shows it you, and gives his opinion standing.

“You are ${numWords(exAge())}, sir; you are of a full habit; and you dine at four upon three courses and a bottle. I have known this warning given twice to the same gentleman. I never knew it given three times. Toast and water, a boiled fowl, no port, and to bed at ten; and upon no account the audit dinner, where I am told you carve for forty, and drink with every man of them.”

${hh('Henrietta, who was sent for, has heard the whole of it from the door.', 'He has written the same to Henrietta at Bath, by that night’s post.')}`,
  choices:[
    {t:'Do as Ferris says.', go:() => { fl('fitHeed'); add({family:-2, goodwill:1});
      return `You dine upon the boiled fowl, at a small table; while the household dines upon the three courses in the next room, with the door shut.

At the audit ${steward()} takes the chair, and carves. The tenants, having drunk your health in your own port, send up a deputation of two to the library, to see that you are alive.`; }},
    {t:'Leave off the port until Christmas.', go:() => { fitLater(0.35);
      return `You leave it off nine weeks; in which time Ferris is paid, and thanked, and the decanter stands upon the sideboard, where you can see it.

Upon Christmas Day it is brought back to the table, and nobody says anything.`; }},
    {t:'Pay him his guinea, and dine as your uncle dined.', note:'£1 1s.', go:() => { add({money:-1}); fitLater(0.6);
      return `Ferris takes the guinea, and his hat.

“Your uncle, sir, dined so until the Tuesday,” he says from the door.`; }}
  ]});
ev({ id:'auditFit', follow:true, rank:'quest', at:'hall', who:() => null, cond:() => !F('fitHeed'), title:'The Audit Dinner',
  text:() => `The rents are in; and forty sit down in the great hall to the audit dinner, with a round of beef at the top, a goose at the bottom, and the tenants between, in the order of their rents.

You have carved for the forty, and have drunk a glass with each man by name, as the custom is, beginning at the largest farm. ${steward()} has read the totals; and it remains only to give “The King”, which at Hatherley is given standing.`,
  choices:[
    {t:'Rise, and give the King.', go:() => { S.dead = 'fit';
      return `You get up with the glass in your hand, and say, “Gentlemen”; and the forty get up after you.

They are standing yet, each man with his glass at his breast, when Ferris comes in from Newbury at a quarter before six; and the tenant of the largest farm, who was nearest, has let nobody move the chair.`; }}
  ]});

/* ---------- The Price of Omnium: the Waterloo dealing, where it was found out ---------- */
for (const c of byId('waterloo1815').choices.slice(0, 2)) { const go = c.go;
  c.go = function(){ const said = go.apply(this, arguments); if (S.flags.waterloo === 'known' || S.flags.waterloo === 'inquiry') { S.dead = 'omnium';
      return `${said}

In Michaelmas term an information is filed against you in the King’s Bench, by the Attorney-General.`; }
    return said; }; }

/* ---------- what the calendar sends for ---------- */
{ const tick = ventureTick;
  ventureTick = function(line){ tick(line); if (S.dead || S.phase === 'end') return;
    if (S.year === 1803 && S.season === 0 && !F('parisSent')) { fl('parisSent'); later('parisEaster', 0); }
    if (S.season === 3 && exAge() >= 50 && !F('fitWarned') && chance(fitOdds())) { fl('fitWarned'); later('giddiness', 0); } }; }
