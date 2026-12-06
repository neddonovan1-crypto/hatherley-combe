/* After Edmund's death: what the later papers remember of it.
   Ned, 4 Dec 2026: "if edmund has died in the navy this option should obviously be considered to be better - in general there needs to be more reflection on his death";
   and "perhaps if the maharajah comes to stay after edmund has died it can be mentioned and be part of that storyline".
   Loaded after family.js, whose edmEnd() says how he died: fever (the Navy, Port Royal), walcheren, badajoz, waterloo, duel.
   Two new papers, both read as the mourning papers are (one to a quarter, after whatever else the quarter held):
     edmYear   a year after the news, a different paper for each manner of death. S.flags.edmYear says what was done.
     rajahSon  the Rajah of Doolghur learns of it while he is at the Hall. S.flags.rajSon: lamp | sun | told | church.
   The rest hangs paragraphs upon papers that every squire sees (Trafalgar in events1.js, the peace, Waterloo), and adds three pieces for a quiet week at home.
   Written in the Hatherley hand (docs/voice/VOICE.md). Everything in it is invented but the customs: the passing bell that tells a man's years, the sale of a dead officer's
   effects at the mast, the agent's account, a lamp set upon water for the dead in the month of Kartik, and treacle for a horizon. */

const lostAtSea = () => !!F('edmundDead') && edmEnd() === 'fever';
const lostInArms = () => !!F('edmundDead') && ['walcheren', 'badajoz', 'waterloo'].includes(edmEnd());
const deathYear = () => { const m = /(\d{4})$/.exec(S.flags.edmundRoleDead || ''); return m ? +m[1] : 1815; };
const deathAge = () => inWords(19 + deathYear() - 1795);
/* Quarters since the news came; an estate from an older build has only the year upon the tablet. */
const mournQs = () => S.flags.famGrief >= 0 ? S.t - S.flags.famGrief : Math.max(1, (S.year - deathYear()) * 4);
const sinceNews = () => { const q = mournQs(); return q <= 1 ? 'not three months' : q < 4 ? 'not a year' : q < 6 ? 'a year' : q < 8 ? 'near two years' : inWords(Math.round(q / 4)) + ' years'; };
const mournRank = () => edmEnd() === 'fever' ? 'Lieutenant' : F('major') ? 'Major' : 'Captain';
const mournParson = () => !F('gallDead') ? 'Dr Gall' : F('oakesVicar') ? 'Mr Oakes' : F('spragg') ? 'Mr Spragg' : 'the Vicar';
const oneR = () => S.sur.replace(/rr/, 'r');

/* ================= A year after ================= */

const YEAR_TITLE = { fever:'Sold at the Mast', walcheren:'Into Her Own Hand', badajoz:'Spelt with One R', duel:'By a Neutral Ship' };
const YEAR_CUT = { fever:'fate-fever-dead', walcheren:'fate-walcheren-dead', badajoz:'fate-badajoz-dead', duel:'kitGrief' };
const kitFarOff = () => K() === 'rajah' ? 'in Bundelcund' : 'in France';
const YEAR_TEXT = {
  fever:() => `It is a year since the letter from Port Royal; and Mr Tulk, the agent, now remits what the Purser promised in it, being the produce of Lieutenant ${S.sur}’s effects, sold at the mast according to the custom of the service, less his own commission of nine shillings and sevenpence.

The Purser’s list comes with the draft.

“One Coat, uniform, to Mr Hales, Mid., 3. 3. 0. One Spying Glass, to the Master, 4. 4. 0. One Silver Watch, to the Surgeon, 4. 9. 0. One Boat Cloak, to Mr Hales, 2. 2. 0. Six Shirts, to the Gunroom, 1. 16. 0. Cot and Bedding, to the Carpenter, 1. 10. 0. One Sea Chest, to the Boatswain, 1. 1. 0. Moore’s Navigator, to Mr Pocock, Mid., 0. 12. 0. One German Flute, to the Gunner, 0. 7. 0. Total, 19. 4. 0.”${T('captain') ? `

You have stood at such a sale yourself. A shirt is worth to a midshipman the half-crown that a slop-seller would give him for it upon the Point at Portsmouth; and when a gunroom has paid six shillings apiece for six shirts that will fit no officer in it, you know to the shilling what the ship thought of him.` : ''}

${hh('Henrietta reads it over your arm, with her finger upon each line; and at the last line but one the finger stops.', 'You send the list to Gay Street, and it comes back by the next post, with the last line but one underscored.')}

Nobody at Hatherley knew that he had a flute.`,
  walcheren:() => `It is a year since the Surgeon’s letter from Middelburg. The sword, which Edmund asked might go to you, has hung since November over the library chimney-piece; and as to the watch, which was to go to his sister, the regiment has been written to three times, and has answered twice that it was not among his effects.

This morning there is a man at the back door in what is left of a red coat, who has walked from Deal; and who, when Mrs Bunce has him in to the fire, is found to shake so that he cannot hold the mug. He is Thomas Garland, late a private in the Captain’s company, and was his servant upon the island. He begs that nobody will be put about by it: it takes him every third day, at four o’clock, and has done since Flushing.

By five he is able to unpick the lining of his coat. The watch is in it, wound, and going.

“The Captain give it into my hand, sir, and he says, Garland, into hers, and not into the Surgeon’s. Then I was took bad myself, and they had me nine months in the hospital at Deal. I should have come afore.”

${K() === 'free' ? 'Kitty has been sent for, and is upon the stairs.' : `Kitty is ${kitAbroad() ? kitFarOff() : 'at ' + (kitAt() || 'her own house')}; and he enquires how far that may be, as a man enquires who means to walk it.`}`,
  badajoz:() => `It is a year since the Colonel’s letter. The ring that came in it is upon ${hh('Henrietta’s hand', 'Henrietta’s hand at Bath')}, above her own; and the Gazette of that month, in which his name stands fourth in the list of the 52nd, with one R, is in the drawer of the library table, where it has lain since the day that you put it there.

Messrs Cox and Greenwood, of Craig’s Court, now send down the account of the late ${mournRank()} ${oneR()}.

“To Pay, to the 6th April inclusive, 41. 12. 6. To a bay Horse, sold in Camp, 31. 10. 0. By the Mess, to the same Date, 9. 4. 0. By Subscription to the Band, 1. 1. 0. By a Ladder, lost, charged by the Engineers, 0. 14. 0. Balance due to the Estate, 62. 3. 6.”

It is a very civil letter. But the War Office, as Mr Greenwood explains, can pay no officer but one who is upon its books; and the officer upon its books, since the Gazette, is ${oneR()}. The balance will accordingly be remitted upon receipt of an affidavit, sworn before a magistrate, that ${mournRank()} ${oneR()} of the 52nd Foot, and ${mournRank()} ${S.sur} of the same, were one person.`,
  duel:() => `It is a year since young Hartopp came up the drive without his hat. The inquest sat at the Bell, and found wilful murder against Cornet Lascelles of the Tenth; the warrant is with the constable of Wyvern, who has nobody to serve it upon; and the Wogdons, which were yours, and which the coroner sent back in their case, are in the gun room, where the left one has not been cleaned.

There is now a letter, which has come by a neutral ship, and been nine weeks about it, and upon which there are two shillings and twopence to pay.

“Ostend, the 9th.

Sir, I have not the right to address you, and do it because I can find no other way of being answered. I have sold out. I do not sleep. He fired in the air, and I saw him do it, and my finger had gone before I could stop it; I have said this to nobody until now, my friends having desired me to say the contrary. I am advised that if I come over, and surrender to take my trial at Reading, and no person appears to prosecute, the jury will find it manslaughter, or nothing. I had rather be told by you to stay where I am. I will do whichever you say.

Your most wretched servant,
G. Lascelles.”

${hh('Henrietta has not seen it. The post-bag was brought to you in the gun room.', 'Henrietta is at Bath, and has not seen it.')}` };

ev({ id:'edmYear', follow:true, hen:false, rank:'turn', theme:'none', at:'hall', who:() => null, cond:() => !!F('edmundDead') && !S.flags.edmYear && !!YEAR_TEXT[edmEnd()],
  get title(){ return YEAR_TITLE[edmEnd()] || YEAR_TITLE.duel; },
  cut:() => YEAR_CUT[edmEnd()] || 'kitGrief',
  text:() => YEAR_TEXT[edmEnd()](),
  choices:[
    /* the Navy: nineteen pounds four shillings */
    {t:'Write to the Gunner for the flute.', note:'A guinea', if:() => edmEnd() === 'fever', go:() => { fl('edmYear', 'flute'); add({money:17, family:3}); reg('henrietta', 1, 'You sent to Port Royal for Edmund’s flute');
      return `You write to the Gunner of the ship, whose name you have not got, enclosing a guinea, and desiring the flute at his own price. The answer is seven months in coming; and the flute is in it, rolled in a stocking.

“Honnerd Sir, I have the Ginny and send it back hear with, I never could play the Flut nor wanted. I bid for it that the Purser shud not, he haveing no Ear. Mr ${S.sur} plaid to the Peeple of a Sunday Evning on the Forcastle, most times Black Eyd Susan and one I do not know the Name of that went up at the end. He larnt the Boy Dobbs 3 Tunes. Sir he is very much mist. Yr Obt Servt, Jno. Catt, Gunner.”

${hh('Henrietta lays the flute upon the library table, by the quadrant; and before the week is out she has the letter by heart, with the spelling.', 'The flute is laid upon the library table, by the quadrant; and the letter goes to Gay Street, from which it does not come back.')}`; }},
    {t:'Send the draft back to the ship, for the people of the lower deck.', if:() => edmEnd() === 'fever', go:() => { fl('edmYear', 'ship'); add({standing:1, family:2});
      return `You indorse Mr Tulk’s draft to the Gunner, for the people of the lower deck, to be laid out as they shall choose; and you ask only that you may be told how.

It is laid out, as the Gunner writes in the spring, upon a hogshead of porter at Kingston, and a stone. The stone is at the Palisadoes, where there was none. The ship’s carpenter cut it; and it has upon it Edmund’s name, and the ship’s, and the day, and under them an anchor, which the carpenter put in of his own motion, and for which he made no charge.`; }},
    {t:'Have it entered with the receipts of the quarter.', note:'+£18', if:() => edmEnd() === 'fever', go:() => { fl('edmYear', 'book'); add({money:18, family:-2});
      return `${steward()} enters it at the foot of the page, in his best hand, between nine quarters of oats sold at Wyvern, and a heifer.

“By the Effects of the late Lieut. ${S.sur}, R.N., per Mr Tulk, 18. 14. 5.”

The book is cast at the quarter’s end, and is found right to a penny. ${hh('Henrietta, who has never in her life asked for the rent book, asks for it that evening; and she has it upon her knee for some time, open at the page, before she gives it back.', 'The Purser’s list you lay in the drawer, upon the Captain’s letter, and turn the key.')}`; }},
    /* Walcheren: the watch */
    {t:() => K() === 'free' ? 'Let him give it into her hand.' : 'Send him on to her in the gig, with the watch.', if:() => edmEnd() === 'walcheren' && !kitAbroad(), go:() => { fl('edmYear', 'hand'); add({family:3, goodwill:1}); reg('kitty', 2, 'Edmund’s watch was given into your own hand');
      return `${K() === 'free' ? `Kitty comes down in her morning gown. He gets upon his feet, and holds the watch out to her upon the flat of his hand, as a thing is offered to a horse; and when she has it he salutes, and sits down again.

She puts it to her ear before she speaks. It has lost, she says, four minutes in the year; and she does not set it right.` : `He will not ride. You send him in the gig notwithstanding, with the groom, who reports upon his return: that Miss Kitty, as he still calls her, came out upon the step herself; that the man held the watch out to her upon the flat of his hand, as a thing is offered to a horse, and saluted; and that she put it to her ear before she spoke.

It had lost four minutes in the year. She writes that she has not set it right.`}

Garland sleeps two nights over the stable. He will take nothing for the watch; but he takes a pair of Edmund’s boots, which are found to fit him, and he walks back towards Deal in them upon the Thursday, that being one of his well days.`; }},
    {t:'Take the watch in trust for her, and give him ten guineas.', note:'£10', if:() => edmEnd() === 'walcheren' && K() !== 'free', go:() => { fl('edmYear', 'trust'); add({money:-10, family:1, goodwill:1});
      return `He gives it up, after looking for some time at your hand, it not being the hand that he was told. The ten guineas he counts twice, and puts into the lining where the watch was.

It lies that night ${hh('in Henrietta’s work-box, upon the letters', 'in your own desk')}; and until some safe person can be found to carry it to Kitty, it is wound there every evening at ten, as for a year it was wound in a hospital at Deal.`; }},
    {t:'Ask him how the Captain died.', if:() => edmEnd() === 'walcheren', go:() => { fl('edmYear', 'heard'); add({family:2}); if (K() !== 'free' && !kitAbroad()) reg('kitty', 1, 'Garland brought her Edmund’s watch');
      return `“He were sensible, sir, till the last day. He had me read him the direction upon a letter from the Hall, over and over, for he could not hold it. Hatherley Combe, near Wyvern, Berks. He says, that is right, Garland; go on.”

Of the last day he knows nothing, having been by that time in the next cot; and it was the Serjeant who told him.

${hh('You have him say the whole of it again after dinner, to Henrietta, who asks him to repeat the direction; and he does it, in the voice of a man reading.', 'You write it out that night for Gay Street, with the direction as he gave it.')} The watch he ${K() === 'free' ? 'gives to Kitty upon the stairs, without a word' : kitAbroad() ? 'leaves upon your table, there being no road to her that a man can walk' : 'carries on to Kitty himself, upon his next well day'}.`; }},
    /* Badajoz: the agents' account */
    {t:'Swear it before Mr Hartopp.', note:'+£62', if:() => edmEnd() === 'badajoz', go:() => { fl('edmYear', 'sworn'); add({money:62, family:-1});
      return `As a magistrate cannot take his own oath, you ride over to Mr Hartopp; and in his justice-room, upon the Testament that he keeps for poachers, you stand for the first time at the wrong side of the table, and depose that they were one person.

Mr Hartopp signs under you, and sands it. He does not, upon this occasion, say anything of the capabilities of the field outside his window.

The sixty-two pounds three shillings and sixpence come down by the mail within the fortnight, in a draft made payable to the father of ${mournRank()} ${oneR()}.`; }},
    {t:'Go up to the Horse Guards, and have the Gazette put right.', note:'+£62. The journey, £12', if:() => edmEnd() === 'badajoz', go:() => { fl('edmYear', 'gazette'); add({money:50, family:3}); reg('henrietta', 1, 'You had Edmund’s name put right in the Gazette');
      return `You are four days in town, and in three offices. A clerk at the Horse Guards finds the return from Badajoz, in the Adjutant’s own hand, where the name has both its letters; and the printer, in Warwick Lane, to whom you are sent on, lays it upon a compositor who is since dead.

The Gazette of the Tuesday following has it at the foot of the fourth page, beneath a dissolution of partnership.

“In the Return of Killed at Badajoz, for ${mournRank()} ${oneR()}, 52d Foot, read ${mournRank()} ${S.sur}.”

${hh('Henrietta cuts it out with her scissors, and it goes into the work-box, upon the top of his letters.', 'You send the paper to Gay Street; and the four lines come back by the next post, cut out, to be laid in the work-box upon the top of his letters.')} Messrs Cox and Greenwood remit without an affidavit.`; }},
    {t:'Write that they may keep it until they can spell.', if:() => edmEnd() === 'badajoz', go:() => { fl('edmYear', 'kept'); add({standing:1, family:1});
      return `You write to Craig’s Court that you had but one son; that he was baptised at Hatherley by the name which is at the foot of this letter; and that you will swear to no other.

Mr Greenwood answers by return, and with great concern, that the matter is out of the hands of the house. The balance is carried to the next account, and from that to the next; and it stands in Craig’s Court to this day, at no interest, to the credit of an officer who never lived.`; }},
    /* the duel: the Cornet writes. Only a son who was lent the pistols can have been shot. */
    {t:'Write that the pistols were yours, and that you shall not appear.', if:() => edmEnd() === 'duel', go:() => { fl('edmYear', 'spared'); add({standing:-1, family:2});
      return `You write four lines. The pistols were yours; you lent them, knowing for what; and you will appear against no man for the use that was made of them.

He surrenders at the Lent Assizes. Nobody answering when the crier calls for the prosecutor, the Judge directs an acquittal, and the whole is over in eleven minutes; and young Hartopp, who was in court, says that the prisoner looked about him the entire time for somebody who was not there.

${hh('You tell Henrietta that evening. She hears it out, and asks one question, which is how old he is.', 'You write it to Bath. Her answer is of one line, and asks how old he is.')}

He is, by the calendar of the gaol, one-and-twenty.`; }},
    {t:'Write that the Assizes sit at Reading in March.', if:() => edmEnd() === 'duel', go:() => { fl('edmYear', 'law'); add({standing:1, family:-1});
      return `You write one line: that the Lent Assizes for the county of Berks are held at Reading, in the first week of March.

He does not come. The warrant remains with the constable of Wyvern, who has it out once in the year, at the swearing-in, and reads it through, and puts it back; and in the gun room the case of the Wogdons stands where the coroner’s man set it down.`; }},
    {t:'Put it in the fire, and clean the left pistol.', if:() => edmEnd() === 'duel', go:() => { fl('edmYear', 'burnt'); add({family:1});
      return `The letter is burnt in the gun-room grate, which draws badly, and wants a second match.

You take down the case. There is a year’s rust in the pan of the left pistol; and you have it clean by dinner, and laid in the green baize by its fellow, and the key turned upon both.

Nobody writes again from Ostend.`; }}
  ]});

/* ================= The Rajah and the squire's son ================= */

const RAJ_SON_TAIL = () => `“In Doolghur a son is the man who lights his father’s fire. It is what he is for. When it falls out the other way, my Brahmins have a rite for that also; and for that one they ask double.”

He looks for some time out of the window, at the fish-pond.

“For one who dies far from his own people we set a lamp upon water at dusk, in a cup of leaves. I do not tell you that it will do him good; for he was a Christian, and Meer Hyder says that it cannot. I tell you that it is done, and that I should be glad to do it, if ${mournParson()} will not have me burnt.”`;

ev({ id:'rajahSon', follow:true, hen:false, rank:'turn', theme:'none', at:'hall', who:() => null, cut:() => 'rajahAsks', cond:() => rajHere() && !!F('edmundDead') && !S.flags.rajSon, title:'What a Son Is For',
  text:() => lostAtSea() ? `The Rajah, who has now been ${rajTime()} at Hatherley, and into every room of it, takes up from the library table a thing of ebony and brass that he has passed forty times; and as Meer Hyder can tell him only that it is not a clock, he carries it across the yard to Mudge.

He is an hour in the harness room. When he comes in again he sets the quadrant down upon the place from which he took it, and remains standing.

“Mr ${S.sur}, I have eaten your salt all this while, and asked you the price of every horse in Berkshire; and I did not ask you whether you had a son. Your groom has told me. He was an officer of the King’s ships; he died of a fever in a hot country, at ${deathAge()}; and strangers put him into the ground before night, on account of the heat. I know that fever. I did not know that the English died of it. We are told that they do not.”

You say that he lies at the Palisadoes, in Jamaica, four thousand miles from his own church.

${RAJ_SON_TAIL()}` : `The Rajah, who rides out at six, and has by this time looked over every wall in the parish, gets down this morning at the churchyard; where there is a new stone of your name, with an age upon it of ${deathAge()}.

He asks nothing of the sexton. But he is an hour in the harness room with Mudge; and when he comes into the library he remains standing.

“Mr ${S.sur}, I have eaten your salt all this while, and asked you the price of every horse in Berkshire; and I did not ask you whether you had a son. Your groom has told me. He was shot upon your own hill, by an officer of horse, for a word said at cards; and the officer is gone over the sea.”

You say that the Cornet is believed to be in Ostend.

“In Doolghur also the young men of family kill one another for a word. But there the father of the one who lives must pay the father of the other, in villages; and it is found that fathers so circumstanced bring up their sons to be civil. What has the Cornet’s father paid?”

You tell him.

“Then it is cheaper here.”

${RAJ_SON_TAIL()}`,
  choices:[
    {t:'Let him set his lamp upon the fish-pond.', go:() => { const p = mournParson(); fl('rajSon', 'lamp'); S.raj.ease += 2; add({family:3}); reg('henrietta', 1, 'The Rajah’s lamp for Edmund'); if (!F('gallDead')) reg('gall', -1, 'A heathen lamp upon your fish-pond');
      return `There is no leaf in Berkshire of the right kind. The cook, having tried the dock and the rhubarb, makes his cup at last of a cabbage leaf, stitched with a thorn; the butter is Mrs Bunce’s, clarified over his own fire; and the wick is a thread drawn out of the green silk coat.

At dusk the Rajah goes down to the water alone, without his sword, and sets it afloat with both hands. Nobody was told of it. But the bank ${hh('behind Henrietta, who has come out in her shawl,', 'behind you')} is lined with the household, from Mudge to the knife boy, with their hats off, as they stand for a grace; and the lamp, taking a small air out of the west, goes across the pond as far as the island, and burns there among the reeds until past ten.${hh('', `

You write the whole of it that night to Gay Street, upon three sheets.`)}

${p[0].toUpperCase() + p.slice(1)} has it from the clerk before breakfast. Upon Sunday he preaches from the second commandment, for fifty minutes; and upon Monday evening the keeper meets him upon the bank of the fish-pond, looking at the reeds, with his hat in his hand.`; }},
    {t:'Carry the quadrant up to the leads, and show him what it is for.', if:() => T('captain') && lostAtSea(), go:() => { fl('rajSon', 'sun'); S.raj.ease += 2; add({family:2});
      return `At noon you take the sun from the leads, with the Rajah beside you holding the watch; and there being no sea at Hatherley to bring it down to, you bring it down, as you were taught to do ashore, into a soup-plate of Mrs Bunce’s treacle.

It gives fifty-one degrees and twenty-four minutes north. He asks next the latitude of the place where the boy lies; and you write beneath it, out of the book, seventeen degrees and fifty-six minutes.

Meer Hyder takes the one from the other upon his thumb-nail, and makes it thirty-three degrees and twenty-eight minutes; which, at sixty sea miles to a degree, is two thousand and eight miles of northing, before a ship has gone a yard to the westward.

The Rajah has the three figures copied into Persian.

“My own country is in twenty-five,” he says. “He was nearer to me than to you.”`; }},
    {t:'Tell him what manner of boy he was.', go:() => { fl('rajSon', 'told'); S.raj.ease += 1; add({family:2});
      return `You tell him what you can find to tell: that he wrote a hand which sloped uphill, and could not be cured of it; that he walked to Newbury and home again, at eight years old, with a hedgehog in his hat, Mr Ferris having said that he would give sixpence to see one; and that at nine he was found asleep in the stall of the cart mare, upon hearing that she was to be sold.

The Rajah hears it out, and asks whether it be the same mare.

“I had three sons, Mr ${S.sur}. The second could never be taught his letters, and my Brahmins told me that it was the sign of a king. The small-pox had him at nine years. I have not spoken of him since to any man, for with us it is not done. I see that with you it is done, and that the roof stays up.”

Before he goes across to his cook he walks round by the stable; and he is some time in the stall of the cart mare, who is perfectly well.`; }},
    {t:'Thank him; and say that the Church of England has done what is needful.', go:() => { const p = mournParson(); fl('rajSon', 'church'); S.raj.ease -= 1; add({standing:1});
      return `He bows, and says that every country knows its own business best.

Upon Sunday, nobody having asked him, he walks to church behind the household, in the green silk, and sits out the whole of the morning service at the end of your pew, with Meer Hyder upon the bench by the door. He stands when you stand. Afterwards, in the porch, he desires ${p} to show him the place in the book where the boy is named; and ${p}, having turned over the Prayer Book for some time with his thumb, is obliged to tell His Highness that there is none.`; }}
  ]});

/* Both are read as the mourning papers are. */
GRIEF.push('rajahSon', 'edmYear');

const mournTick = ventureTick;
ventureTick = function(line){ mournTick(line); const f = S.flags, waits = id => S.seen[id] === undefined && !S.queue.some(x => x.id === id) && S.pending !== id;
  if (!F('edmundDead')) return;
  if (rajHere() && S.seen.rajahFlag !== undefined && !f.rajSon && waits('rajahSon') && mournQs() >= 1) later('rajahSon', 0);
  if (f.famGrief >= 0 && S.t - f.famGrief >= 4 && !f.edmYear && waits('edmYear') && byId('edmYear').cond()) later('edmYear', 0); };

/* ================= Papers that every squire sees ================= */

/* The peace of 1814. Harry Tamworth was his schoolfellow, and left a foot at San Sebastian. */
after('peace', () => !F('edmundDead') ? '' : hh(`Mrs Tamworth’s letter is of four sides, and has Harry upon every one of them; who was Edmund’s schoolfellow, and is to go to the Levee upon the foot that was made for him at Chelsea. Henrietta read it through at the window, and has answered it by the same post, upon one side.`, `Mrs Tamworth’s own letter is enclosed, which is of four sides, and has Harry upon every one of them; who was Edmund’s schoolfellow, and is to go to the Levee upon the foot that was made for him at Chelsea. Henrietta has answered it, she writes, by the same post, upon one side.`));

/* Waterloo, where the regiment was his and he was not in it. */
after('waterloo', () => !(F('edmundDead') && ['walcheren', 'badajoz'].includes(edmEnd())) ? '' : `The 52nd was in the line. ${hh(`There is nobody in it now for whom the paper need be opened standing; and it lies by the urn until Henrietta, who has let her tea go cold, draws it to her, and goes down the column of the regiment with the handle of her spoon. She stops at three names, which she has in his letters; and at one of them, a Lieutenant returned killed, who wrote to her ${edmEnd() === 'badajoz' ? 'from the camp upon the morning after the breach' : 'from Middelburg in the week that the fever took him'}, she lays the spoon down.`, `Henrietta’s copy goes to Gay Street, as it went in the years when there was somebody to look for; and it comes back by the Thursday coach, with three names in the column of the regiment underscored, which are names out of his letters, and against one of them, a Lieutenant returned killed, the word “Wrote” in her hand.`)}`);
{ const e = byId('waterloo'), c = e && e.choices.find(x => x.t === 'Open a subscription for the widows.');
  if (c) { const go = c.go; c.go = () => { const t = go(); return !(F('edmundDead') && ['walcheren', 'badajoz'].includes(edmEnd())) ? t : t + '\n\n' + hh(`Henrietta has the book brought up to her, and writes her own name under yours, for ten pounds; and in the column where the subscribers put their parish, she puts the 52nd.`, `Henrietta sends ten pounds of her own from Gay Street; and desires that it be entered, not under Hatherley, but under the 52nd.`); }; c.go.toString = () => String(go); } }

/* The Rajah's lamp is kept up at Doolghur. The full moon of Kartik falls in November, when lamps are set afloat. */
{ const e = byId('rajahWrites'), t0 = e && e.text;
  if (e) { const t = () => { const s = t0(); return S.flags.rajSon !== 'lamp' ? s : s.replace('His Highness desires to have from Hatherley', 'Upon the night of the full moon of Kartik a lamp was set upon the tank at Doolghur, by His Highness’s order, for the son of his friend; and it is to be done in every year. The Brahmins, as it is for a Christian, ask one rupee more.\n\nHis Highness desires to have from Hatherley'); };
    t.toString = () => String(t0); e.text = t; } }

/* ================= A quiet week at home ================= */

const MOURN_FROM = { fever:'from Port Royal', walcheren:'from Middelburg', badajoz:'from Spain', waterloo:'from Brussels' };
OUTCOMES.home.push(
  {id:'home-edm-day', w:() => !!F('edmundDead') && S.flags.famGrief >= 0 && mournQs() >= 4 && mournQs() % 4 === 0, x:() => { const n = Math.round(mournQs() / 4);
    return `“At home all the Week. Wind N.E. and very cold. Mr Ferris dined with us on Tuesday on a boiled Leg of Mutton and Capers, and a Hare rosted. Paid for a new Lock to the Gun Room 0. 2. 6. Friday was the Day, ${n === 1 ? 'a Year' : inWords(n) + ' Years'} since, ${edmEnd() === 'duel' ? 'that they brought my poor Son up the Drive' : 'that we had the Letter ' + MOURN_FROM[edmEnd()]}. ${hh('My Wife kept her Room.', 'Had no Letter from Bath.')} I did not go out.”`; }},
  {id:'home-edm-gun', w:() => !!F('edmundDead') && mournQs() >= 2, x:() => `It is a wet week, and you are in the gun room for the greater part of it. Edmund’s fowling-piece is upon the rack where he left it; and as nobody has been told to move it, so nobody has been told to clean it, and yet there is fresh oil in the lock, and no dust in the barrel.

You say nothing of this to Mudge. But upon the Saturday you leave on the bench, where the rag is kept, a new flask of neat’s-foot oil from Newbury, at two shillings; and upon the Monday it has been opened.`},
  {id:'home-edm-list', w:() => lostAtSea() && mournQs() >= 3 && S.year <= 1814, x:() => `You are at home through a week of east wind. Steel’s Navy List comes down from London upon the first of the month, as it has come these ${inWords(Math.max(2, S.year - 1795))} years, nobody having written to stop it; and it lies upon the hall table in its blue cover until Thursday.

Upon Thursday you cut the leaves. The Lieutenants are printed by seniority; and the name that stood next above his is there, and the name that stood next below, with nothing between them but the ruled line.`});
