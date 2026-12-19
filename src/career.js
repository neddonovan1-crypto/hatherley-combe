/* ---- Edmund's career ----
   Each calling has its rungs, and each rung is a paper. Rank no longer comes by the calendar alone: the rungs set the year
   in which a step is had, and a rung that was never seen leaves the old calendar standing, so that an old save reads as before.
     Navy:   navCommission (1801-2), navPrize (1804-6), navWound (1806-9), navCommander (1809-10), navPost (1812-14)
     Army:   armLieutenancy (1798-9), armCompany (1804-6), armWound (1810-11), armBrevet (1813-14); the Clarke and Badajoz papers stand
     Church: chStipend (1800-2), chPresentation (1803-6), chInduction (follows a purchase); gallDies stands
   State is all in S.flags: navLtAt, navCmdrAt, navPost, armLtAt, armCaptAt, edmFriend (friends made at head-quarters),
   navWound, armWound, chBought, chBoughtAt, edmRector, edmAllowance, chCurate. Woodcuts at art/events/<event id>. */
const flag = (k, d) => S.flags[k] === undefined ? d : S.flags[k];
const navRank = () => F('navPost') ? 3 : S.year >= flag('navLtAt', 1803) ? (S.year >= flag('navCmdrAt', 1811) ? 2 : 1) : 0;
const armRank = () => S.year >= flag('armCaptAt', 1807) ? 2 : S.year >= flag('armLtAt', 1800) ? 1 : 0;
const NAVY_RANK = ['Master’s mate', 'Lieutenant', 'Commander', 'Captain'], ARMY_RANK = ['Ensign', 'Lieutenant', 'Captain'];
const churchRole = () => F('edmundVicar') ? (F('edmRector') ? 'Vicar of Hatherley, and Rector of Upton' : 'Vicar of Hatherley') : F('edmRector') ? 'Rector of Upton Monachorum' : S.year < 1800 ? 'Reading for orders at Oriel' : 'A curate in Hampshire, waiting';
const edmFriend = () => S.flags.edmFriend || 0;
const befriend = () => fl('edmFriend', edmFriend() + 1);
/* What the squire can bring to bear in London: his own old rank, a seat, the Earl, his standing in the county, and whoever Edmund has made his friend. */
/* A place at Court. The Swans, while they are kept, are held of the Board of Green Cloth; the Privy Chamber is the Regent's from 1811.
   A place alone gets Edmund his step for Mr Meux's fee and no more; a place whose holder the King has called by his name
   (royalKnown), or the Regent's own gentleman, pays nothing. */
const atCourt = () => swans() || !!F('privyChamber');
const courtFree = () => !!F('privyChamber') || (swans() && !!F('royalKnown'));
const courtFee = n => courtFree() ? 0 : n;
const courtNote = n => () => courtFree() ? 'No fee' : '£' + n;
const interest = () => (T('captain') ? 2 : 0) + (F('mp') ? 2 : 0) + (typeof parlInterest === 'function' ? parlInterest() : 0) + (S.chars.cullerne.r >= 2 ? 1 : 0) + (S.standing >= 60 ? 1 : 0) + (atCourt() ? 1 : 0) + (F('capSafe') ? 1 : 0) + edmFriend() + (F('clarenceMan') && E() === 'navy' ? 1 : 0) + (F('yorkMan') && E() === 'army' ? 1 : 0) + (F('sussexMan') ? 1 : 0);
const UNITS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const inWords = n => n < 20 ? UNITS[n] : ['twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'][Math.floor(n / 10) - 2] + (n % 10 ? '-' + UNITS[n % 10] : '');
const edmServes = k => E() === k && !F('edmundDead');
/* Whether this life's son is to meet his Prince at all. Drawn once, the first time the paper could come, and kept (Ned, 30 Nov 2026: about three sons in four).
   The Queen and Prince Augustus have no lot: random play already loses a son in four to them by other roads. */
const ROYAL_ODDS = {navClarence:0.78, armYork:0.82};
const royalLot = id => { const k = 'lot_' + id; if (S.flags[k] === undefined) S.flags[k] = chance(ROYAL_ODDS[id]); return S.flags[k]; };
/* He leaves the service and comes back to the land. What he was is kept for the reckoning: edmWas, edmWasRank, edmWasHow (early, wound, peace). */
const comeHome = (was, how) => { fl('edmWas', was); fl('edmWasRank', was === 'navy' ? NAVY_RANK[navRank()] : F('major') ? 'Major' : ARMY_RANK[armRank()]); fl('edmWasHow', how); fl('edmHomeAt', S.year); fl('edmund', 'home'); };
const edmYears = () => { const n = 19 + S.year - 1795, t = ['twenty', 'thirty', 'forty'][Math.floor(n / 10) - 2]; return n % 10 ? UNITS[n % 10] + '-and-' + t : t; };

/* ================= The Navy ================= */

ev({ id:'navCommission', say:'', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1801, to:1802, cond:() => edmServes('navy'), title:'Passed, and Not Made',
  text:() => `Edmund writes from Portsmouth, upon a half-sheet, and has not troubled to cross it.

“My dear Father, I have passed. Three Captains sat upon me at Somerset House on the first Wednesday of the month; of whom one desired me to club-haul a frigate off a lee shore, which I did upon the table-cloth with his snuff-box; the second asked my age twice; and the third woke in time to sign. I have their certificate, for which the clerk took a guinea.

It makes me nothing. A commission must come from the Admiralty, or from an Admiral abroad when somebody dies; and there are in the cockpits of the fleet a thousand young gentlemen who have passed as I have, and wait. They talk here of a peace. In a peace a Lieutenant goes ashore upon half-pay; and a Midshipman goes ashore upon his chest.

Lord St Vincent is at the Admiralty, and is said to answer with his own hand every letter that asks him a favour, and to grant none of them. Captain Holloway says that he will write if he is asked, and not otherwise. Have we any friend there?

Your dutiful son, Edmund.”${T('captain') ? `

You passed in the year ’79, at the Navy Office in Seething Lane, before three Captains, of whom two are dead, and the third has his flag; and you were two years a passed Midshipman afterwards, and helped to bury a Lieutenant of the yellow fever at Port Royal, before you had his place.` : ''}`,
  choices:[
    {t:'Ask Lord Cullerne to speak to the First Lord.', go:() => { add({standing:-2});
      if (S.chars.cullerne.r >= 0) { fl('navLtAt', S.year); reg('cullerne',1); reg('edmund',1,'You had him made Lieutenant through the Earl');
        return `You ride to the Castle, where his lordship hears you upon the steps, with a gun under his arm.

“Navy? Got a cousin at the Board. Writes a dull letter. I’ll send him a buck.”

The buck goes up by the mail; and whether it is the cousin’s doing or the venison’s, Steel’s List for the month following has Edmund among the Lieutenants, eleven names from the bottom.

At the next Sessions the Earl’s under-keeper is brought before you for breaking a hurdle-maker’s head; and you find, on coming into the justice room, a note from the Castle already lying upon the Act.`; }
      fl('navLtAt', S.year + 2); reg('edmund',-1);
      return `You ride to the Castle on Tuesday, when his lordship is out with the hounds; and again on Friday, when he is in his bath; and on the Monday following the porter, before you have got down, tells you which of the two it is to be on Thursday.

By the time you are home the whole of Wyvern knows where you have been three times, and what you were given.

Edmund writes that he has laid the certificate at the bottom of his chest, under the shirts, where the damp will not come at it.`; }},
    {t:'Write to Lord St Vincent yourself, and ask him nothing.', if:() => T('captain'), go:() => { fl('navLtAt', S.year); add({standing:1}); reg('edmund',2,'You wrote to the First Lord as one sea officer to another');
      return `You write to the First Lord upon one side of a sheet. You state that Mr\u00a0${S.sur}, master’s mate of the Thetis, has passed; that he has been ${inWords(S.year - 1796)} years at sea under a Captain who does not praise; and that the writer, having commanded a frigate for six years, and sat upon some forty young gentlemen for their certificates, would have passed him likewise. You ask for nothing, and sign with your rank.

The answer is in his lordship’s own hand.

“Sir, I have had this year four hundred letters from Peers, Members, and ladies of quality, upon the merits of young men whom they never saw upon a deck. Yours is the first from a sea officer. He shall have the next vacancy in the North Sea. St Vincent.”

${crewAboard() ? 'Tarbuck, having been shown the signature, carries the letter round the servants’ hall upon a tray.' : 'You lay it in the drawer with your own commissions.'}`; }},
    {t:'Ask Captain Holloway to write for him.', go:() => { fl('navLtAt', S.year + 1); reg('edmund',2,'Made Lieutenant on his Captain’s word');
      return `You write six lines to Captain Holloway, and have four back.

“Sir, I have written. I said that he can work a ship and keep a reckoning and does not drink. I did not say whose son he is as they have enough of those. Holloway.”

Their Lordships return no answer whatever. But in the autumn, the third Lieutenant of the Thetis being lost overboard from the fore chains in a gale off the Texel, the Captain gives Edmund an order to act in his room; and an acting order, Edmund writes, wants only six months and nobody’s nephew to become a commission.`; }},
    {t:'Tell him to come home, and learn the estate.', go:() => { comeHome('navy', 'early'); add({family:2}); reg('edmund',-3,'You fetched him home from the sea'); reg('henrietta',2);
      return `You write that he has seen the sea, and that there are two thousand acres in Berkshire which he has not.

He comes outside the Portsmouth coach, in a blue coat from which the buttons have been cut, with his chest, and a quadrant in a green baize bag. ${hh(`Henrietta has had his room aired for a week, and stands upon the steps without her shawl.`, `His room has been aired by Mrs Bunce, upon orders from Bath.`)}

For the first month he wakes at four. The dairymaid, going out to the cows, finds him twice upon the leads of the house in his shirt, looking at the weather; and on the second occasion he tells her which way it will blow by noon, and is right.`; }}
  ]});

ev({ id:'navPrize', say:noHead, weight:40, hen:false, at:'hall', who:() => 'edmund', from:1804, to:1806, cond:() => edmServes('navy'), title:'Prize Money',
  text:() => { const big = navRank() >= 1;
    return `Edmund writes from Plymouth Dock; and the letter being charged double, you pay two and fourpence for it at the door.

“My dear Father, We have taken a ship. She is the Deux Frères of Bordeaux, homeward bound from Martinique with sugar, coffee, and eleven tons of indigo; and she struck to us off Cape Spartel after a chase of nine hours, in which nobody was hurt but the cook, who fell down the fore hatch with the coppers.

The Court has condemned her. Mr Tulk the agent, having taken out his five per cent, and the Proctor’s bill, and the Admiral’s eighth, and something that he calls contingencies, makes my share ${big ? 'six hundred and forty' : 'a hundred and fifty'} pounds.

I never had above eleven pounds at one time in my life, and I do not know what a man does with it. The purser says the Funds; the Captain says land; and the ${big ? 'gunroom' : 'berth'} says that it will do very well where it is until Saturday. Pray advise me.”${T('captain') ? `

Mr Tulk’s last word is an old acquaintance. It stood in every account that was ever rendered you of a prize; and in two-and-twenty years you never got an agent to tell you what had been bought with it.` : ''}`; },
  choices:[
    {t:'The Funds. Let him buy into the Navy Five per Cents.', go:() => { add({family:1}); reg('edmund',1);
      return `You write him two sides upon the Navy Five per Cents, in which the dividend is paid at the Bank in January and in July, and the principal lies where no messmate can come at it.

He buys at ninety-one, and sends you the broker’s note to keep in the iron chest.

The first half-year’s dividend he lays out upon a glass by Dollond; with which, he writes, he has read the name upon the stern of a French seventy-four at her moorings, and counted the washing in her rigging.`; }},
    {t:'Land. Let it come home, and go against what the estate owes.', go:() => { const sum = navRank() >= 1 ? 640 : 150, off = Math.min(sum, Math.max(0, S.mortgage)); S.mortgage -= off; S.money += sum - off; add({family:2}); reg('edmund',1,'He put his prize money into the estate');
      return `Mr Tulk’s draft comes up by the mail; and ${off ? `Tidmarsh writes ${off === sum ? 'the whole of it' : fmt(off)} off the mortgage, in red ink` : `Tidmarsh enters it upon the right side of your account`}.

Edmund asks in his next whether it has bought a field, and which.

It has bought none. But you take the estate map into the book-room with ${steward()}, and choose him one: the Nine Acres under the Down, which has the spring in it; and you write his initials upon it in pencil.`; }},
    {t:'Have Mr Tulk send up his account, with the vouchers to it.', if:() => T('captain'), go:() => { const big = navRank() >= 1; add({money:big ? 84 : 19, standing:1, family:1}); reg('edmund',2,'You went through his prize agent’s vouchers');
      return `You write to Mr Tulk for the account, and for every voucher to it; and they come up by the wagon in a deal box, which is carried into the book-room by ${crewAboard() ? 'Tarbuck' : 'two of the men'}.

It takes you three evenings. The Proctor has been paid twice, once under his own name, and once under that of his clerk; a pilot is charged at Plymouth for a ship that came in upon the flood without one; and under contingencies there are nineteen guineas for a dinner given at Plymouth to a Judge who has not stirred from Doctors’ Commons since the war began.

Mr Tulk regrets extremely the inadvertence of a young man in his counting-house, who has since left him, and remits Edmund a further ${big ? 'eighty-four' : 'nineteen'} pounds. Before the month is out a second box comes up by the same wagon, from the ${big ? 'gunroom' : 'warrant officers'} of the Thetis, with Captain Holloway’s compliments.`; }},
    {t:'Tell him to lay it out where it will be seen.', go:() => { const big = navRank() >= 1; befriend(); reg('edmund',2,'You told him to spend his prize money like a gentleman');
      return `He takes you at your word.

He dines the Captain, the Port Admiral’s secretary, and two Lieutenants of the flagship at the Pope’s Head, upon turtle; he has a coat from the tailor who makes for the Admiral; and he lends ${big ? 'eighty' : 'twenty'} pounds to the secretary’s brother, who is going into the wine trade at Oporto.

At Christmas there are ${big ? 'sixty' : 'nine'} pounds left of it. But the secretary, he writes, now knows him in the street; and stopped him upon the Hard on Thursday, to ask how the name was spelt.`; }}
  ]});

ev({ id:'navWound', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1806, to:1809, cond:() => edmServes('navy') && navRank() === 1, title:'A Chaise from Portsmouth',
  text:() => `A yellow chaise from Portsmouth sets down at the door a little after dark; and out of it there gets first a seaman with a pigtail, who looks up at the front of the house as he would at a strange sail, and after him, backwards, with an arm about the seaman’s neck, Edmund.

“Lott will carry me up, sir. I had rather ${hh('my mother', 'Mrs Bunce')} did not see me take the stairs.”

His left leg is in splints from the hip to the ankle. The boats of the Thetis, it appears, cut a privateer brig out of the road at the Isle of Bas, under the battery; Edmund had the launch; and a twelve-pound shot, coming in upon her quarter, drove a piece of her own gunwale through his thigh. He has brought the piece home in his hat-box.${T('captain') ? `

You have it out of the hat-box. It is elm, nine inches long, with the head of a copper bolt in it; ${crewAboard() ? 'and Tarbuck, who holds the candle, having asked leave to look, gives it as his opinion that the launch was a Deptford boat.' : 'and having turned it twice to the candle, you find the King’s broad arrow cut upon the under side.'}` : ''}

When the cloth is drawn he lays three papers upon it. The first is the Gazette, in which Captain Holloway begs leave to mention Lieutenant ${S.sur}. The second is from the Committee of the Patriotic Fund at Lloyd’s Coffee-house, who have voted him a sword of fifty pounds’ value, or the fifty pounds, at his option; and he has written for the sword. The third is in the Captain’s hand.

“Sir, Haslar says three months. My First goes to a sloop at Lady Day, and I shall fill his place from my own quarterdeck and not from Berkshire. Holloway.”

${hh(`Henrietta, having read all three, puts the third under the candlestick.`, `You send an express to Gay Street, and it comes back by the same boy, with two words written across your own letter: “Keep him.”`)}`,
  choices:[
    {t:'Keep him his three months, and have Mr Ferris to the leg.', note:'£20', go:() => { fl('navWound'); fl('navNotFirst'); add({money:-20, family:5}); reg('henrietta',2); reg('edmund',-1,'Kept ashore while the First Lieutenant’s place was filled');
      return `Mr Ferris rides over from Newbury twice a week, at a guinea, and forbids the stairs, the saddle, and port. A bed is put up in the library, where Edmund lies under the map of Europe; and reaching up with a walking-stick, he moves his own pin out of the Channel into Berkshire.

By May he can walk to the lodge with the stick, and by June without it.

The same post that brings the sword from Lloyd’s, in a mahogany case lined with blue velvet, brings word that the Thetis has a new First Lieutenant; a Mr Trounce, who is two-and-twenty.`; }},
    {t:'Carry him to the Admiralty while the wound is fresh.', note:'£60', go:() => { fl('navWound'); befriend(); add({money:-60, family:-3}); reg('henrietta',-2,'You took Edmund to the Admiralty on a crutch'); reg('edmund',1);
      return `You post to town with him, his leg laid along the opposite seat upon your portmanteau${inTown() ? '; and from Upper Brook Street he goes down to Whitehall every morning in a hackney coach, with the crutch out at the window' : ', and take a first floor in Spring Gardens at four guineas a week'}.

For nine mornings he sits in the waiting-room at the Admiralty with the crutch between his knees, among forty officers on half-pay, who have each a memorial in his hat. On the tenth the First Lord, crossing the hall to his carriage, stops before the crutch, and asks what did that.

“A piece of the launch, my lord.”

His lordship desires the secretary to take the name.

The leg, which had begun to knit, opens again upon the stairs ${inTown() ? 'of the Admiralty' : 'in Spring Gardens'}, and he goes back to Haslar for six weeks; ${hh(`whence the surgeon writes to Henrietta, and Henrietta, upon one side of a sheet, to you.`, `whence the surgeon writes to Gay Street, and Gay Street, upon one side of a sheet, to you.`)}`; }},
    {t:'Carry him back to Haslar, and lodge at Gosport, where his Captain may see him.', note:'£35', if:() => T('captain'), go:() => { fl('navWound'); befriend(); add({money:-35, family:-1}); reg('edmund',2,'You kept him under his Captain’s eye at Haslar'); reg('henrietta',-1);
      return `A wounded officer who lies in Berkshire is forgotten at Spithead within the week, and you have in your time forgotten several. You carry him down again in the same chaise, see him into the officers’ ward at Haslar, take two rooms over a chandler’s at Gosport, and are pulled across the harbour every morning at nine.

Captain Holloway, coming ashore for his letters, finds you upon the Hard on the Tuesday, and again on the Friday; and upon Sunday he has you off to dine in the Thetis, where you go up a ship’s side for the first time since the Dryad paid off, and are asked by the Master whether she did not carry her mizen too far aft.

In the eleventh week Edmund walks the length of the ward without a stick, before two surgeons and his Captain; and he is read in as First Lieutenant upon Lady Day. ${hh(`Henrietta, who has had him one night out of the three months, sends his shirts down to Gosport by the carrier, and no letter with them.`, `Gay Street, which was promised him for a month, has the news from you in six lines, and does not answer them.`)}`; }},
    {t:'Let him go back as soon as he can stand.', go:() => { fl('navWound'); befriend(); add({family:-1}); reg('edmund',2,'You let him go back to his ship'); reg('henrietta',-1);
      return `In five weeks he can stand; in six he can cross the hall, provided that nobody is looking at him; and at the end of the seventh Lott has the chest corded, and in the cart.

“A First Lieutenant does not go aloft, sir. He stands still, and finds fault.”

He is read in at Spithead upon Lady Day. The surgeon of the Thetis, he writes, has looked at the leg, and said nothing about it; and has since had him moved into a cabin that has no step.`; }},
    {t:'Have him surveyed, and bring him ashore for good.', go:() => { fl('navWound'); comeHome('navy', 'wound'); add({family:4}); reg('henrietta',2); reg('edmund',-2,'You had him surveyed unfit, and put upon half-pay');
      return `Mr Ferris writes what he is asked to write: that the thigh has knit an inch short, and that Lieutenant ${S.sur} cannot go up a ship’s side without a chair. The surgeons at Haslar, having had him walk twice across their room, are of Mr Ferris’s opinion; and the Navy Office puts him upon half-pay, at five shillings a day.

He says nothing against it. But the piece of gunwale, which ${hh('his mother', 'the housemaid')} had set upon the chimney-piece, is taken down, and locked in his own drawer.

By haymaking he rides, with the near stirrup let down two holes. ${steward()}, going round the home farm with him in July, is asked what a load of hay weighs; what it fetches at Newbury; and why, the two answers being what they are, anybody at Hatherley grows wheat.`; }}
  ]});

const navFail = () => { fl('navCmdrAt', 9999);
  return `The Sparrow goes to a Commander of nineteen, whose uncle sits at the Board.

Captain Holloway is carried ashore at Portsmouth in a chair. The Thetis is given to the Honourable Augustus Trefusis, who is three-and-twenty; and Edmund${F('navNotFirst') ? '' : ', as First Lieutenant,'} receives him at the side with his hat off, and shows him over the ship.`; };
const navMade = () => { fl('navCmdrAt', S.year); };

ev({ id:'navCommander', say:noHead, weight:40, hen:false, at:'hall', who:() => 'edmund', from:1809, to:1810, cond:() => edmServes('navy') && navRank() === 1, title:'The Sparrow Sloop',
  text:() => `There is a letter upon the hall table in a hand that you have seen four times in ${inWords(S.year - 1796)} years, and never above six lines of it together.

“Sir, The gout has me by both feet and I am to go ashore. A Captain who hauls down his pendant may by custom ask one thing. I have asked that your son be made Commander into the Sparrow sloop, eighteen guns, now fitting at Deptford for Halifax. He has been ${inWords(S.year - 1796)} years in my ship and I never had to tell him a thing twice.

I shall not be attended to. A Lord of the Admiralty has a nephew, and the nephew has been at sea since Michaelmas. If you know how these matters are managed, manage it. I do not.

Holloway.”

${steward()} has taken down Steel’s List, and finds upon it six hundred Commanders, of whom one in four has a ship.`,
  choices:[
    {t:'Go up, and vote with Ministers on Thursday.', if:() => F('mp'), go:() => { navMade(); add({standing:-2, goodwill:-1}); reg('edmund',1); reg('hartopp',-1,'Read your name in the division');
      return `The question on Thursday is one upon which you had meant to stay away. You sit through eleven hours of it on the Treasury side, and at four in the morning go out into the lobby behind the Chancellor of the Exchequer’s back.

On Friday the Secretary of the Admiralty stops you upon the stairs, and asks what the young man’s name is; though he has had it by then in three letters.

Edmund is made Commander into the Sparrow. On Monday the Mercury prints the division, with your name in the longer column; and Hartopp, who reads the lists as other men read the Lessons, rides past your gate without turning his head.`; }},
    {t:'Ask Lord Cullerne what he would want for it.', if:() => !F('mp'), go:() => { add({standing:-3});
      if (S.chars.cullerne.r >= -1) { navMade(); reg('cullerne',1); reg('edmund',1);
        return `His lordship hears you in the kennel yard, while the huntsman holds up a hound’s foot for him to look at.

“Sparrow? Hundreds of ’em. Fellow at the Board owes me for a borough. Tell your boy to keep off the rocks.”

The commission is dated within the month.

In November the Earl’s agent sends you, without a note, a plan of the new road from the Castle to Wyvern, which crosses the corner of Twelve Acres; and a pencil.`; }
      return `His lordship hears you in the kennel yard, while the huntsman holds up a hound’s foot for him to look at.

“Admiralty? Don’t know a soul there. Never did.”

He bends to the foot again; and as the huntsman does not look up either, you find your own way out between the kennels.

${navFail()}`; }},
    {t:'Call upon Sir Digby Frome, who was your First in the Dryad, and sits at the Board.', if:() => T('captain'), go:() => { navMade(); add({standing:1}); reg('edmund',2,'You had his Captain’s log read at the Board');
      return `Rear-Admiral Sir Digby Frome, who was six years your First Lieutenant, and has been two a Lord of the Admiralty, receives you in his own room, with his back to the fire.

“You taught me to keep a clean deck, sir, and I keep a clean list. I cannot make your son because he is your son.”

“I do not ask it. Send for Holloway’s log, and for the nephew’s journal.”

They are sent for. The journal is of ten weeks, in a hand like a copy-book, and records upon four several days that the ship was in sight of land. The log Sir Digby reads standing, for the better part of an hour; and when he has done, he rings for the Secretary.

Edmund is made Commander into the Sparrow. The nephew goes out to the Mediterranean in a flagship, with his journal, and a new quadrant.`; }},
    {t:'Write to the Board of Green Cloth, and ask what the Household can do at the Admiralty.', note:courtNote(21), if:() => swans(), go:() => { navMade(); add({money:-courtFee(21)}); reg('edmund',1,'You had him made Commander by your place at Windsor');
      return `Mr Meux, who is Clerk to the Board of Green Cloth, answers that it has no business at the Admiralty, and never had.

He recollects, however, that the First Lord applied two summers ago for a pair of His Majesty’s cygnets, to breed upon his water in the north; that the application was laid by, the Deputy Keeper being at that time in Berkshire; and that it wants nothing but the Deputy Keeper’s hand to a warrant. ${courtFree() ? `The warrant is enclosed. In the corner of it, where the Clerk’s fee is noted, Mr Meux has struck his pen through twenty guineas, and written against them that the King knows the Deputy Keeper by his name.` : `The warrant is enclosed, with the Clerk’s fee noted in the corner of it, which is twenty guineas.`}

You sign. The cygnets go north from Staines by the waggon, in a hamper, with a waterman to feed them; and Edmund is made Commander into the Sparrow before they are past Doncaster.`; }},
    {t:'Wait upon the First Lord yourself.', note:'£40', go:() => { add({money:-40});
      if (S.standing >= 55 || interest() >= 3) { navMade(); add({standing:1}); reg('edmund',2,'You waited upon the First Lord for him');
        return `You send up your card at the Admiralty at eleven, and are shown in at four.

The First Lord has upon his table Captain Holloway’s letter, and lying over it another, of three sheets. He asks after the county. He asks what your wheat did to the acre; and learning in the course of it that you are in the Commission of the Peace, and how many freeholders dine with you at the audit, he lifts the short letter, and lays it uppermost.

Edmund is made Commander into the Sparrow within the fortnight.`; }
      reg('edmund',1);
      return `You send up your card at the Admiralty at eleven, and are shown in at four.

The First Lord has upon his table Captain Holloway’s letter, and lying over it another, of three sheets. He asks after the county, and then which county it is; and he is exceedingly sorry that the sloop is promised.

${navFail()}`; }},
    {t:'Let the Captain’s letter stand by itself.', go:() => {
      if (chance(Math.min(0.85, 0.2 + 0.15 * interest()))) { navMade(); add({standing:1}); reg('edmund',3,'Made Commander on his Captain’s letter, and nothing else');
        return `You write nothing, to anybody.

Three weeks go by. Then Steel has it, in the smallest type that Mr Steel keeps: “Edmund ${S.sur}, Commander, the Sparrow.”

Edmund’s own letter is a day behind the List. “I do not know how it was done, and Captain Holloway says that nobody did it. He had himself wheeled down to the Hard in a chair, to see me read in.”`; }
      reg('edmund',1);
      return `You write nothing, to anybody.

${navFail()}`; }}
  ]});

const postChance = base => chance(Math.min(0.9, base + 0.1 * interest()));
const posted = () => { fl('navPost'); add({standing:3, family:4}); };
ev({ id:'navPost', say:'', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1812, to:1814, cond:() => edmServes('navy') && navRank() === 2 && (S.year > 1812 || S.season === 3), title:'An Acting Order',
  text:() => `The Halifax packet is in; and Edmund’s letter has been six weeks upon the water.

“My dear Father, The Sparrow has fought. We fell in with the Tamerlane privateer of Salem, sixteen guns, off Cape Sable on the 4th; and she ran, and we chased her for thirty hours, pumping all the while; and when she could run no further, she turned upon us. It lasted forty minutes. I have exercised my great guns every day but Sunday these two years, and it is the only reason that I am alive to write this. We had nine killed. Lott is one.

The Admiral has given me an order to act as Captain of the Calliope, twenty-eight, her own Captain having died of a fever at Bermuda. It is an acting order, and no more. If their Lordships confirm it, I am Post, and a Post-Captain who lives long enough dies an Admiral whether he will or no; if they do not, I go back to my sloop, and the peace will find me in her.

They have six hundred Commanders to choose among at home, and I am three thousand miles off.

Your affectionate son, Edmund.”`,
  choices:[
    {t:'Go to the Admiralty with the Gazette in your hand.', note:'£50', go:() => { add({money:-50});
      if (postChance(S.standing >= 60 ? 0.6 : 0.45)) { posted(); reg('edmund',2,'You carried his Gazette to the Admiralty');
        return `You go up by the mail, and are nine days in town.

The Gazette has the Admiral’s letter in it, with the Tamerlane’s force set down, sixteen guns and a hundred and twenty men; and you carry it, folded open at the page, to the Secretary, to two of the junior Lords, and to a clerk in the passage who has nothing to do with it.

On the tenth day the order is confirmed. Edmund is Post, of the date of the action; and from that date no interest in the kingdom can put a younger man over his head.`; }
      reg('edmund',1);
      return `You go up by the mail, and are nine days in town.

You carry the Gazette, folded open at the page, to the Secretary, and to two of the junior Lords; and upon the tenth day you are informed by letter, though you are sitting at the time in the next room, that their Lordships do not confirm appointments made upon a foreign station, other than to a death vacancy in the officer’s own ship.

A Captain is sent out to the Calliope from Portsmouth. Edmund goes back to the Sparrow, and to her pumps.`; }},
    {t:() => F('privyChamber') ? 'Write to Colonel McMahon, as one of the Regent’s gentlemen.' : 'Write to the Board of Green Cloth, and ask whether anybody there has a friend at the Admiralty.', note:courtNote(42), if:() => atCourt(), go:() => { posted(); add({money:-courtFee(42)}); reg('edmund',2,'You had his acting order confirmed by your place at Court');
      if (F('privyChamber')) return `Colonel McMahon’s answer comes under his own frank, and you pay nothing for it at the door.

His Royal Highness, he writes, has had the Gazette read to him; and at dinner on Friday, the First Lord of the Admiralty being of the party, was pleased to give the company the master of the Tamerlane hauling down his colours, in the voice of a Salem man, which he has from an actor at Brighton. His lordship laughed with the rest; and upon being asked, before he had done, whether the young officer were yet Post, he replied that it wanted only a signature.

It has the signature on Monday. Edmund is Post, of the date of the action; and in the Calliope, six weeks to the westward, he is still signing himself Commander.`;
      return `Mr Meux answers that he has a brother.

There have been Meuxes at the Green Cloth, it appears, since the Revolution; but a younger branch went to the Admiralty in the late King’s time, and the present Mr Meux of that office is the clerk who lays acting orders before their Lordships for confirmation, in the order in which he happens to find them. ${courtFree() ? `The fee is forty guineas; and it is not to be taken, the Clerk writes, between brothers, upon the business of a gentleman whom His Majesty has called by his name.` : `The fee is forty guineas; of which the Clerk states, with great candour, that twenty are his brother’s.`}

The acting order of the Calliope, which lay eleventh in the bundle, is found upon the Tuesday to be lying first.

Their Lordships confirm it before they rise; and Edmund is Post, of the date of the action.`; }},
    {t:'Send their Lordships your own reading of the action.', if:() => T('captain'), go:() => {
      const head = `You have the Admiral’s letter, the Sparrow’s force out of Steel, and the Tamerlane’s out of the Gazette; and you sit down to them in the book-room, as you formerly sat upon courts martial.

Your letter to the Secretary is of two sides. A sloop of eighteen guns, that has pumped for thirty hours, does not take a privateer of sixteen in forty minutes by good fortune. She takes her because her people can fire three broadsides in five minutes; and they can do that only where a Commander has laid out his own money upon powder, the allowance for exercise being what their Lordships know it to be. You had a frigate for six years, and never brought her people to it.`;
      if (postChance(0.6)) { posted(); reg('edmund',2,'You wrote to the Board upon his action, as an officer');
        return `${head}

The Secretary’s answer is of one line; and the confirmation goes out to Halifax in the next packet. Edmund is Post, of the date of the action.

“The Admiral has shown me a copy of a letter,” he writes. “I did not know that you had ever counted the Dryad’s broadsides. Nor, I think, did the Dryad.”`; }
      reg('edmund',1);
      return `${head}

The Secretary acknowledges the receipt of your letter, which has been laid before their Lordships. A Captain is sent out to the Calliope from Portsmouth, and Edmund goes back to his sloop.

At the year’s end you learn from an officer who has dined at the Admiralty, that the allowance of powder for exercise is raised by one third upon the North American station.`; }},
    {t:'Send his letter to the Naval Chronicle.', go:() => { add({standing:2}); reg('edmund',-1,'You printed his letter');
      const head = `Mr Gold of Shoe Lane prints the letter whole in the Naval Chronicle, between a memoir of the late Admiral Lord Gardner and a table of the tides at Leith; the Courier copies the Chronicle, and the Mercury copies the Courier; and on Saturday it is read aloud at the George by the landlord, standing upon a settle.`;
      if (postChance(0.35)) { posted();
        return `${head}

In the House a Member for a seaport gets up to ask what has been done for the officer; and within the week something is.

Edmund’s thanks are eleven lines long. “I had rather you had asked me first. But I have her; and I will not pretend to you that I had rather not.”`; }
      return `${head}

Their Lordships, who take in the Chronicle likewise, send a Captain out to the Calliope from Portsmouth.

Edmund writes that he has been complimented upon his letter by every officer on the station, and by the Admiral at some length.`; }},
    {t:'Leave it to their Lordships.', go:() => {
      if (postChance(0.2)) { posted(); reg('edmund',3,'Made Post upon his own action, and nobody’s asking');
        return `You write to Edmund, and to nobody else.

Their Lordships take ten weeks. At the end of them, the Admiral having written a second time, and the Captain first named for her having declined the American station upon account of his wife’s health, the acting order is confirmed.

Edmund is Post. He writes that he has dined the Calliope’s officers in her great cabin, and that her pumps suck dry in four minutes.`; }
      reg('edmund',1);
      return `You write to Edmund, and to nobody else.

Their Lordships take ten weeks; and the Admiral’s second letter crosses, somewhere to the westward of Scilly, with a Captain already sent out from Portsmouth.

Edmund hands over the Calliope upon the wharf at Halifax, with the keys of her spirit room, and is pulled back to the Sparrow in his own gig; where the carpenter, he writes, has kept his cot slung.`; }}
  ]});

/* ================= The Army ================= */

ev({ id:'armLieutenancy', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1798, to:1799, cond:() => edmServes('army'), title:'A Lieutenancy for Sale',
  text:() => `Edmund writes from the barracks at Chelmsford.

“My dear Father, Lieutenant Garrow is to marry a brewer’s widow, and sells out. She has three drays, and a house in the High Street at Colchester. The step goes by purchase to the senior Ensign who can lodge the money; and of the two above me, one has lost his at hazard, and the other never had any.

The difference between an Ensigncy and a Lieutenancy is a hundred and fifty pounds by the King’s regulation, to be lodged with Mr Cox in Craig’s Court. Garrow asks sixty guineas besides; which are not to pass through Mr Cox’s hands, nor to be spoken of before the Colonel.

If I do not lodge it within the month, an Ensign of the 9th buys in over all our heads. He is sixteen. Tamworth has seen him, and says that he has not done growing.”${T('soldier') ? `

Your own step cost you nothing. It was had at Guilford, at about three in the afternoon, of a Mr Tench, who was carrying the other colour.` : ''}`,
  choices:[
    {t:'Lodge the hundred and fifty, and find Garrow his sixty guineas.', note:'£213', go:() => { fl('armLtAt', S.year); add({money:-213}); reg('edmund',2,'You bought him his Lieutenancy');
      return `A hundred and fifty pounds go to Mr Cox, and are acknowledged upon a printed form. The sixty guineas go down to Chelmsford in the foot of a stocking, by the hand of Tamworth’s servant, and are not acknowledged at all.

The Gazette has it within the fortnight: “52nd Foot. Ensign ${eFull()} to be Lieutenant, by purchase, vice Garrow, who retires.”

Edmund writes that he has now five shillings and eightpence a day; and that the mess, having met upon it, has raised his subscription.`; }},
    {t:'Ask a Lieutenancy without purchase, through the Board of Green Cloth.', note:courtNote(21), if:() => swans(), go:() => { fl('armLtAt', S.year); add({money:-courtFee(21)}); reg('edmund',1,'You had him made Lieutenant by your place at Windsor');
      return `You write to Windsor, as Deputy Keeper of His Majesty’s Swans, that you have a son an Ensign in the 52nd; and Mr Meux, who has been asked for a great many things in that office, and never before for a Lieutenancy, is eleven days in finding his precedent.

It is of the year 1764, when a Yeoman of the Scalding House had a nephew in the Guards; and upon the strength of it the Lord Steward names Edmund to the Duke of York, whose regiments are all to have two companies added before the summer, with Lieutenancies in them which nobody has to sell. ${courtFree() ? `The Clerk’s fee upon such a letter, Mr Meux adds, is twenty guineas; but the Board takes nothing of a gentleman to whom the King has spoken by name, and he has entered it in the book as owing from nobody.` : `The Clerk’s fee upon such a letter, Mr Meux adds, is twenty guineas, as it was in 1764.`}

The Gazette has Edmund a Lieutenant in the 52nd, without purchase. Garrow has his sixty guineas of the Ensign of the 9th, who is gazetted in the same column, and joins at Chelmsford one name below Edmund.`; }},
    {t:'Lodge the regulation, and go down to dine with his mess.', note:'£158', if:() => T('soldier'), go:() => { fl('armLtAt', S.year); befriend(); add({money:-158, standing:1}); reg('edmund',1,'You told Guilford to his mess');
      return `A hundred and fifty pounds are lodged with Mr Cox; and you go down to Chelmsford by the coach, where the 52nd give a dinner to an old officer of the Fusiliers, and the Colonel, when the cloth is drawn, asks for Guilford.

You tell it, from the wood to the rail fence. Lieutenant Garrow, who sits four places below you, and has in nine years’ service heard no shot fired except at a review, is observed to take water with his wine.

“We had a Lieutenant in the 23rd, Colonel, who sold out at New York, in the week before we sailed for Charleston. His price, I remember, was the regulation.”

Nobody looks at Mr Garrow. He signs next morning before the Adjutant, for a hundred and fifty pounds; and Edmund is in the Gazette, by purchase, before the brewer’s widow has been told what a Lieutenancy commonly fetches.`; }},
    {t:'The regulation, and not a guinea over it.', note:'£150', go:() => {
      if (chance(0.5)) { fl('armLtAt', S.year); add({money:-150, standing:1}); reg('edmund',1);
        return `You lodge the hundred and fifty; and you write to Edmund that the King has fixed the price of a Lieutenancy, and that you do not propose to amend him.

Garrow holds out for nine days. But the brewer’s widow has named the Thursday; and the father of the Ensign of the 9th, being applied to for sixty guineas over, proves to be a clergyman, with opinions like your own.

Garrow signs. Edmund is gazetted Lieutenant, by purchase; and Tamworth, who had a guinea upon it the other way, pays.`; }
      fl('armLtAt', 1801); reg('edmund',-1,'Lost his step for sixty guineas');
      return `You lodge the hundred and fifty; and you write to Edmund that the King has fixed the price of a Lieutenancy, and that you do not propose to amend him.

Garrow sells to the Ensign of the 9th, whose father is a sugar-baker in Thames Street, and has not read the regulation. Mr Cox returns your money by the next post.

The new Lieutenant joins at Chelmsford in a coat that has been cut to allow for him; and Edmund, who is the elder by seven years, salutes him upon parade.`; }},
    {t:'Let him wait for a step without purchase.', go:() => { fl('armLtAt', 1801); reg('edmund',-1);
      return `You write that a step got by a death costs nothing, and that the regiment is talked of for foreign service.

He answers by return of post.

“Sir, I thank you. I am to hope, then, for the death of Mr Jekyll, or of Mr Bone, who stand next for it; and with both of whom I dined on Sunday. Your dutiful son.”

The Ensign of the 9th buys in before the month is out.`; }}
  ]});

ev({ id:'armCompany', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1804, to:1806, cond:() => edmServes('army') && armRank() === 1, title:'The Price of a Company',
  text:() => `Tidmarsh’s clerk rides out with a letter that has come under cover to the bank; and it is not in Edmund’s hand.

“Craig’s Court. Sir, I am desired by Lieutenant ${eSur()} of the 52nd Regiment to acquaint you, that a Company in that corps is become vacant by the retirement of Captain Molesworth, and that the Lieutenant stands first for purchase. The regulated price of a Company being £1,500, and the value of his Lieutenancy £550, the difference to be lodged is £950; upon receipt of which I shall have the honour to lay his name before His Royal Highness the Commander-in-Chief. I am, Sir, your most obedient humble servant, Cox and Greenwood.”

Folded within it is a slip of a different paper, in pencil.

“Sir John Moore says in the hearing of us all that he would as soon have his Captains made in the field as in Craig’s Court; and the second battalion, which is now raising, will want ten. He has not said that I am to be one. Molesworth goes because he cannot rise at five. E.”`,
  choices:[
    {t:'Lodge the nine hundred and fifty.', note:'£950', go:() => { fl('armCaptAt', S.year); add({money:-950}); reg('edmund',2,'You bought him his Company');
      return `Tidmarsh’s draft for nine hundred and fifty pounds goes up to Craig’s Court by the mail.

The Gazette has it on the 9th of the month following: “52nd Foot. Lieutenant ${eFull()} to be Captain of a Company, by purchase, vice Molesworth, who retires.”

He has sixty men, a pay-serjeant, and nine shillings and fivepence a day. Molesworth, he writes, was seen upon the morning after in the High Street of Hythe, at half past ten, in a dressing-gown, buying a newspaper.`; }},
    {t:'Ask a Company in the second battalion, through the Board of Green Cloth.', note:courtNote(105), if:() => swans(), go:() => { fl('armCaptAt', Math.min(1808, S.year + 1)); add({money:-courtFee(105)}); reg('edmund',1,'He has his Company by your place at Windsor');
      return `You answer Mr Cox that the money will not be lodged; and you write by the same post to Windsor.

The Lord Steward, Mr Meux replies, is to wait upon the Commander-in-Chief on Thursday about the coals for the Castle guard, and will name Lieutenant ${eSur()} to him when the coals are done with. ${courtFree() ? `A Company would be a hundred guineas to the Clerk; but His Majesty having been pleased to know the Deputy Keeper by sight, the Clerk is not at liberty to take them, and has said so in the margin.` : `He begs leave to add that the fee is a hundred guineas, payable to the Clerk; and that there is none to the Lord Steward, who is a nobleman.`}

Molesworth’s company is bought by a Lieutenant Dobbs. In the spring the second battalion is gazetted, with ten Captains; and the tenth name is Edmund’s, with no “by purchase” after it.

“Sir John had the list sent down from the Horse Guards,” he writes, “and read it out to us after dinner. When he came to the last name he asked the table which of his officers it was that kept swans; and I stood up.”`; }},
    {t:'Let him stand for a Company without purchase.', go:() => {
      const head = `You answer Mr Cox that the money will not be lodged.

For four months there is nothing; and Molesworth’s company is bought in the mean time by a Lieutenant Dobbs, to whom Edmund taught his drill.`;
      if (chance(0.45 + 0.15 * Math.min(2, edmFriend()))) { fl('armCaptAt', S.year + 1); add({standing:2}); reg('edmund',3,'He has his Company from Sir John Moore, and not by purchase');
        return `${head}

Then the second battalion is gazetted, with ten Captains; and the seventh name is his, with no “by purchase” after it.

“Sir John sent for me,” he writes. “He said that he had watched me out with the piquets for two winters; and that I was to understand I had cost him nothing, and owed him the more.”`; }
      fl('armCaptAt', Math.min(1808, S.year + 2)); reg('edmund',-1,'Passed over for a Company');
      return `${head}

Then the second battalion is gazetted, with ten Captains; of whom six are come from other regiments, three from the General’s own Staff, and one from the Militia, with four hundred men at his back.

Edmund remains senior Lieutenant. On Tuesdays he commands the company that Dobbs bought, Dobbs being upon those days at Folkestone, with a lady.`; }},
    {t:'Write to General Stanwix, who was your captain at Guilford.', if:() => T('soldier'), go:() => { fl('armCaptAt', Math.min(1808, S.year + 1)); add({standing:1}); reg('edmund',2,'Your old captain asked Sir John Moore about him');
      return `You answer Mr Cox that the money will not be lodged this month; and by the same post you write to the Horse Guards.

“My dear ${S.sur}, I asked Moore at the levee. He says that your boy is one of four subalterns in his camp who can be found at five in the morning, and the only one who has been seen with a book upon out-posts. He will take no recommendation from this office, and told me so; but he had the name before I could spell it to him. Let Molesworth’s company go. There are ten coming, and they are not for sale. J. S.”

Molesworth’s company is bought by a Lieutenant Dobbs, to whom Edmund taught his drill. In the spring the second battalion is gazetted, with ten Captains; and the fourth name is Edmund’s, with no “by purchase” after it.`; }},
    {t:'Sell him out, and bring him home.', note:'+£550', go:() => { comeHome('army', 'early'); add({money:550, family:1}); reg('edmund',-3,'You sold his commission'); reg('henrietta',2);
      return `Mr Cox sells the Lieutenancy within the week, to the father of a boy at Harrow; and remits five hundred and fifty pounds.

Edmund comes home outside the Reading coach. He has kept his sword and the green feather; the coat he sold to the boy from Harrow, for whom it is to be taken in.

He hangs the sword in the gun room, between the two fowling-pieces; and at breakfast on the Monday he asks you what he is to do upon Mondays.`; }}
  ]});

ev({ id:'armWound', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1810, to:1811, railLeft:() => (1811 - S.year) * 4 + 1 - S.season, cond:() => edmServes('army') && !S.peril && (S.year === 1811 ? S.season === 0 : S.season >= 2), title:'The Bridge of the Coa',
  text:() => `Edmund has been a fortnight at home before he will let Mr Ferris look at the shoulder; and it is done at last in the gun room, by the north light, with the door shut upon ${hh('his mother', 'the servants')}.

“Where had you this, ${F('major') ? 'Major' : 'Captain'}?”

“At the bridge on the Coa, in July. We were the last over. I was counting my company across, and had got to forty.”

The ball went in under the left collar-bone, and has not come out. The surgeon at Lisbon let it alone; and the Medical Board at Belem gave him six months’ leave, and a paper. Mr Ferris feels for it with two fingers, the patient looking all the while at the rack of fowling-pieces; and having found it, he washes his hands, and speaks to you.

“It lies against the great artery, sir. I shall not cut for it. Mr Astley Cooper of Broad Street would, for eighty guineas; or it may be left where it is, when he will lift a glass with that arm, but hardly a sword.”${T('soldier') ? `

Your own ball went through, and the leg was a twelvemonth in mending. Edmund asks you, with his eyes still upon the fowling-pieces, whether it aches before rain; and you tell him that it does.` : ''}

The regiment lies before Lisbon, and writes by every packet to know when he comes.`,
  choices:[
    {t:'Take him up to Mr Astley Cooper.', note:'£84', go:() => { fl('armWound','mended'); add({money:-84, family:2}); reg('edmund',2,'You had the ball cut out of him');
      return `You take him up yourself. Mr Cooper sees him in Broad Street at seven in the morning, between a Duke’s coachman and the wife of a sugar-broker; has the coat off him while Edmund is still giving his name; and upon the Thursday, at Guy’s, before two hundred pupils, takes the ball out in four minutes by a pupil’s watch.

It is given to Edmund in a pill-box.

At Christmas he lifts a hall chair with the left arm, and sets it down again; and in February he sails from Portsmouth with a draft for the regiment.`; }},
    {t:'Leave the ball where it is, and keep him the winter.', go:() => { fl('armWound','ball'); add({family:4}); reg('henrietta',2); reg('edmund',-1,'Kept at home with a ball in him while the regiment was in Portugal');
      return `Mr Ferris bleeds him twice, and orders bark, and a sling of black silk. Edmund shoots through November left-handed, and kills two pheasants and a weathercock; he reads the Gazette standing; and the letters from Portugal lie upon the hall table until the candles are brought.

In March the six months are out. He goes before the Board in London, lifts the arm as high as his neck-cloth for three physicians, and is passed fit.

He carries the ball back to Portugal with him.`; }},
    {t:'Let him rejoin by the next packet.', go:() => { fl('armWound','ball'); add({family:-3}); reg('edmund',2,'You let him go back with the ball in him'); reg('henrietta',-2,'You let Edmund go back wounded');
      return `He has not asked it. But his trunk has stood in the passage since Tuesday, corded.

“I should be glad to go, sir. Tamworth has my company, and Tamworth cannot count.”

He sails from Falmouth in the Lisbon packet, with the sling in his pocket. ${hh(`Henrietta walks beside the chaise as far as the lodge, with her hand upon the door of it.`, `You write to Gay Street when he is gone; and the answer that comes is directed to Mrs Bunce.`)}`; }},
    {t:'Let him exchange to half-pay, and stay.', go:() => { fl('armWound','ball'); comeHome('army', 'wound'); add({family:4}); reg('henrietta',2); reg('edmund',-2,'You took him out of the regiment with the war unfinished');
      return `You write to Mr Cox; and Mr Cox, who keeps a list of forty Captains upon half-pay desiring to be upon full, finds one within the week: a Captain Pym, of the late 98th, who exchanges into the 52nd, and sails for Lisbon by the next packet, with Edmund’s company book in his valise.

Edmund signs the paper left-handed, and is some time about it.

The sling comes off at Christmas. He shoots through January; and in February he walks the Down with ${steward()} and the estate map, upon which it is found, at the month’s end, that he has pencilled every hedge, with its length in paces, and against Twelve Acres the words “dead ground”.

${hh(`Henrietta has the letters from Portugal carried up to him upon the breakfast tray, and does not ask what is in them.`, `The letters from Portugal are carried up to him upon the breakfast tray; and it is known at Gay Street within the week that he reads them standing.`)}`; }}
  ]});

const brevet = () => { fl('major'); fl('brevet'); add({standing:2, family:2}); };
const BREVET_YES = () => `The Gazette is of nine columns, “To be Majors in the Army”; and he is in the fourth, between a Captain of Engineers and a Captain of the Sicilian Regiment.

It gives him no more pay, and not a man more to command. But Tamworth rides over with the paper in his pocket, drinks the Major in your port, and stays until he has finished it.`;
const BREVET_NO = () => `The Gazette is of nine columns, “To be Majors in the Army”; and you read it twice downward, and once from the foot.

Tamworth rides over with the paper in his pocket; and finding that you have it already, he puts his own away again, and asks after the pheasants.`;
/* A soldier who was at Verdun saw no more of Spain unless he was got out and sent back by the year given (edmFreeAt; edmFreed in 1814 sets none). */
const sawSpain = y => S.flags.edmHeld !== 'army' || (!!S.flags.edmFreeAt && S.flags.edmFreeAt <= y);
ev({ id:'armBrevet', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1813, to:1814, cond:() => edmServes('army') && sawSpain(S.flags.edmOut === 'parole' ? 1812 : 1813) && !F('major') && !S.peril && (S.year === 1814 || S.season === 3), title:'The Brevet',
  text:() => `Harry Tamworth, who left a foot at San Sebastian, dines at the Hall upon the one that has been made for him at Chelsea; and when the cloth is drawn he tells you what Edmund has not.

“He took the redoubt at Vera, sir, with two companies, the Major being down. Colonel Colborne saw it done, and sent his name home for the brevet. So have forty other Colonels sent home forty other names. It is all at the Horse Guards, sir, in one heap; and Colonel Torrens takes from the top.”

He moves the decanter, to show you where the redoubt stood, and brings up the salt for the French.

“A brevet costs nothing. It wants only somebody to turn the heap over.”`,
  choices:[
    {t:'Write to Colonel Torrens at the Horse Guards.', go:() => {
      if (chance(Math.min(0.9, 0.35 + (S.standing >= 60 ? 0.2 : 0) + (T('soldier') ? 0.3 : 0) + 0.1 * edmFriend()))) { brevet(); reg('edmund',1);
        return `You write two sides to Colonel Torrens, in which you state the redoubt, the two companies, and Colonel Colborne’s letter, and ask for nothing. The answer is in a clerk’s hand, and acknowledges yours.

${BREVET_YES()}`; }
      return `You write two sides to Colonel Torrens, in which you state the redoubt, the two companies, and Colonel Colborne’s letter, and ask for nothing.

“Sir, I am directed by the Commander-in-Chief to acquaint you, that the claims of Captain ${eSur()} will be considered with those of other deserving officers.”

${BREVET_NO()}`; }},
    {t:'Write to General Stanwix, and ask him to turn it.', if:() => T('soldier'), go:() => { brevet(); reg('edmund',1,'Your old captain turned over the heap for him');
      return `General Stanwix is in his seventy-fourth year, and goes down to the Horse Guards upon Tuesdays.

“My dear ${S.sur}, I went into Torrens’s room myself, and asked to be shown the heap. It is two feet high. I found Colborne’s letter a foot from the top, and laid it upon the blotting-paper, under the Colonel’s spectacles. At my age I can do no more than move a paper; but I have observed these forty years that nobody here does anything else. J. S.”

${BREVET_YES()}`; }},
    {t:'Speak to the Secretary at War in the lobby.', if:() => F('mp'), go:() => { brevet(); add({standing:-1}); reg('edmund',1);
      return `Lord Palmerston, who is nine-and-twenty, is found in the lobby eating an orange. He hears you with great good humour, asks how the name is spelt, and having no paper about him, writes it upon his wristband.

${BREVET_YES()}`; }},
    {t:'Ask Lord Cullerne to name him at the Duke’s levee.', if:() => !F('mp'), go:() => { add({standing:-1});
      if (S.chars.cullerne.r >= 1) { brevet(); reg('cullerne',1); reg('edmund',1);
        return `“Brevet? Costs ’em nothing. That’s why they’re so fond of givin’ it.”

His lordship goes up for the levee, which he had meant to miss; and he names Edmund to the Duke of York between a Bishop and the Turkish envoy.

${BREVET_YES()}`; }
      return `“York? Never could abide the fellow. Owes me four hundred since Brighton.”

The hounds being by this time at the door, his lordship goes out to them.

${BREVET_NO()}`; }},
    {t:'Leave the heap as it lies.', go:() => {
      if (chance(0.25)) { brevet(); reg('edmund',3,'His brevet came without anybody’s asking');
        return `You do nothing; and Tamworth, upon being told so, looks for some time into his glass.

But the heap, it appears, has a bottom to it, and this once they have begun there.

${BREVET_YES()}`; }
      reg('edmund',1);
      return `You do nothing; and Tamworth, upon being told so, looks for some time into his glass.

${BREVET_NO()}`; }}
  ]});

/* ================= The peace of 1814 ================= */

const navShip = () => ['Thetis', 'Thetis', 'Sparrow', 'Calliope'][navRank()];
ev({ id:'navPeace', weight:150, hen:false, at:'hall', who:() => 'edmund', from:1814, to:1815, cond:() => edmServes('navy') && !S.peril && (S.year === 1815 || S.season >= 2), title:'Paid Off',
  text:() => { const r = navRank();
    return `The ${navShip()} was paid off at ${r >= 2 ? 'Deptford' : 'Portsmouth'} upon the Tuesday. Her people had their money over the capstan head, and were out of her by noon; the pendant came down at sunset; and her ${r >= 2 ? 'Captain' : r ? 'First Lieutenant' : 'senior mate'}, having given up his keys to a clerk of the Dock-yard, went ashore in a wherry, and paid the waterman himself.

He is at the Hall by Thursday, with a chest, a sword-case, and a tin box of charts.

There are in Steel’s List ${r === 3 ? 'above eight hundred Post-Captains' : r === 2 ? 'near eight hundred Commanders' : 'above three thousand Lieutenants'}, and ships in commission for one in ${r === 3 ? 'eight' : 'ten'} of them. ${r ? `His half-pay is ${r === 3 ? 'ten and sixpence' : r === 2 ? 'eight and sixpence' : 'five shillings'} a day.` : `A master’s mate has no half-pay.`} He is ${edmYears()}; he has been ${inWords(S.year - 1796)} years afloat; and for a week he comes down to breakfast at six, and waits for it until nine.

On the eighth morning you find him in the book-room. He has the estate map open upon the table, and held down at its corners by your inkstand, the snuffers, and two volumes of Mr Young’s Annals.

“I can read this, sir, for it is a chart. But I cannot find upon it anything for me to do.”${T('captain') ? `

You have done this yourself, and it was three years before you left off waking at four.` : ''}`; },
  choices:[
    {t:'Give him the home farm and the woods, to manage as his own.', go:() => { comeHome('navy', 'peace'); add({family:5, goodwill:-1}); reg('edmund',2,'You gave him the home farm when his ship paid off');
      return `He takes them as he would take a ship that another man has let go. Within the month every gate upon the home farm has a number painted on it; the carters are mustered at five by a bell, and answer to their names; and the hedger, an old man who was never before asked what he did with his time, is desired to keep a log.

${steward()} bears it for six weeks. He then lays before you the threshing account, which is up by eleven quarters, the barn floor having been swept every night for the first time since it was laid; and beside it a paper with nine marks to it, in which the men of the home farm humbly beg that they may not be piped to their dinner.`; }},
    {t:'Go up with him, and ask for a ship in the peace.', note:'£40', go:() => { const r = navRank(); add({money:-40});
      const head = `You are a fortnight in town with him. The waiting-room at the Admiralty has been given more chairs since the peace, and wants them; and Edmund, who sits there from eleven until four, counts upon the first day sixty officers, of whom he knows eleven, and has been shipmates with four.`;
      if (chance(Math.min(0.8, 0.15 + 0.12 * interest()))) { fl('navPeaceShip'); reg('edmund',2,'You got him a ship in the peace'); add({family:-2});
        return `${head}

On the twelfth day a clerk comes out with a list in his hand, and reads from it. ${r === 3 ? `Captain ${S.sur} is to have the Hyperion, of thirty-two guns` : r === 2 ? `Commander ${S.sur} is to have the Cygnet brig` : `Mr\u00a0${S.sur} is to be ${r ? 'First' : 'mate'} of the Hyperion, thirty-two`}, fitting at Chatham for the Cape.

He is gone from Hatherley within the week. The tin box goes with him; and the estate map is rolled up by ${steward()}, and put back behind the clock.`; }
      comeHome('navy', 'peace'); reg('edmund',1);
      return `${head}

On the fourteenth day he is called in, and is four minutes with the Secretary; who is extremely sensible of his services, has his name upon the list for employment, and can hold out no expectation of a ship before the next war.

You come down together outside the Bath coach. At Hounslow he asks the coachman what such a team costs to keep; and at Reading, what a man may clear upon forty acres of turnips.`; }},
    {t:'Let him be, till he knows his own mind.', go:() => { comeHome('navy', 'peace'); add({family:2}); reg('edmund',1);
      return `You tell him that the map will keep, and that nobody at Hatherley was ever yet hurried.

For a month he does nothing that can be given a name. He winds the clocks. He rides to Wyvern for the newspaper, which would have come; and he is two whole days shut up in the carpenter’s shop, from which there is carried into the hall upon the Saturday a model of the ${navShip()}, four feet long, and rigged to her royals.

On the Monday he asks ${steward()} for the key of the wood-yard, and for the name of the man who has been buying your oak at ninepence the foot.`; }}
  ]});

/* What he has to sell at the peace. A Major by purchase, by the breach or by a Colonel's favour is a Major in the regiment, and Craig's Court writes to him as one of four;
   a Major by brevet has the rank in the army only, and holds a Company still. */
const fieldRank = () => F('major') && !F('brevet');
const peaceStep = () => fieldRank() ? 'Majority' : 'Company';
const peacePrice = () => fieldRank() ? 2600 : 1500;
const peacePounds = () => fieldRank() ? 'two thousand six hundred' : 'fifteen hundred';
const peaceWait = () => fieldRank() ? 'four' : 'eleven';

ev({ id:'armPeace', fixed:'1814-3', hen:false, at:'hall', who:() => 'edmund', cond:() => edmServes('army') && sawSpain(1813) && !S.peril && S.season >= 1, title:'The Peace Establishment',
  text:() => `Edmund has six weeks’ leave from Hythe, and has been three of them at the Hall before he lays a letter beside your plate.

${fieldRank() ? '“This is from Craig’s Court, sir, and the other three Majors have had the same.”' : F('major') ? '“This is from Craig’s Court, sir, where a brevet is not reckoned; and every Captain in the regiment has had the same.”' : '“This is from Craig’s Court, sir, and every Captain in the regiment has had the same.”'}

It is in a clerk’s hand, upon a printed head.

“Sir, The second battalion being ordered to be reduced, and ${fieldRank() ? 'the first having its two Majors already' : 'the establishment of Captains in the first complete'}, I am to acquaint you, that an officer desirous of retiring may at present sell at the regulated price of ${fmt(peacePrice())}; which price, in the event of a long peace, I cannot undertake to say that a ${peaceStep()} will continue to fetch. I have upon my books ${peaceWait()} gentlemen who wait to purchase. Cox and Greenwood.”

He has been ${inWords(S.year - 1797)} years in the regiment, and is ${edmYears()}. He has brought home from Toulouse a French drum, upon which ${hh('Henrietta', 'somebody')} has since set a fern; a Spanish mule, that will be led by nobody else; and a servant named Ortiz, who sleeps across his door.

“They say in the mess that there is America, sir, for any man who has not had enough. Colonel Colborne asked me whether I had; and I told him that I would first ask my father what land is worth.”${T('soldier') ? `

You sold out yourself at the peace of ’83, and were a twelvemonth learning to get up without a drum.` : ''}`,
  choices:[
    {t:'Sell, and give him the home farm and the woods.', note:() => '+' + fmt(peacePrice()), go:() => { const step = peaceStep(), sum = peacePounds(), buyer = fieldRank() ? 'a Captain of Dragoons who has never been out of Brighton' : 'a Lieutenant of the Guards who has never been out of London'; add({money:peacePrice(), family:4}); comeHome('army', 'peace'); reg('henrietta',2); reg('edmund',1,`You sold his ${step} at the peace, and gave him the woods`);
      return `Mr Cox sells the ${step} within nine days, to ${buyer}, and remits ${sum} pounds.

Edmund gives the mule to the home farm, and Ortiz to the stables. By Lady Day he has the woods measured, the oak apart from the ash; and he has found in the Long Hanger a hundred and forty trees, marked for the Navy in the year ’96, for which nobody ever came.

The red coat he keeps. It lies in the press between two sheets, with pepper against the moth${hh('; and Henrietta has the key', '')}.`; }},
    {t:'Tell him that the regiment has not done with him.', go:() => { add({family:-2}); reg('edmund',2,'You sent him back to the regiment at the peace'); reg('henrietta',-1);
      return `“You have not had enough, Edmund; and Colonel Colborne knew it, or he would not have asked.”

He goes back to Hythe a week before his leave is out, upon the mule, with Ortiz behind him upon the cob.

The battalion, he writes, is under orders for America, and is to embark after Christmas.`; }},
    {t:'Leave it to him.', go:() => {
      if (S.chars.edmund.r >= 1) { const sum = peacePounds(); comeHome('army', 'peace'); add({family:5}); reg('edmund',1);
        return `He is two days about it; and upon the third he rides into Wyvern, and puts a letter for Craig’s Court into the post with his own hand.

“I have sold, sir. I found that I was counting the chimneys from the Down, as I used to count my company across a bridge; and a man who does that had better stop where the chimneys are.”

The ${sum} pounds he lays out himself, in the Five per Cents; and he asks you at dinner, before ${steward()}, for the woods.`; }
      add({family:-1});
      return `He is two days about it; and upon the third he has Ortiz cord the trunk.

“I thank you, sir. I find that I do not know what a ${F('major') ? 'Major' : 'Captain'} is for, at Hatherley; and at Hythe they tell me every morning.”

The mule is led round to the door. It will not pass the lodge until he gets down, and walks.`; }}
  ]});

/* A son sold out in 1814 reads the Gazette of Waterloo at home. after() clears hen, which waterloo never had. */
after('waterloo', () => E() === 'home' && S.flags.edmWas === 'army' && !F('edmundDead') ? `Edmund has the paper from you before you have done with it, and carries it to the window. He goes down the 52nd with his thumb, and stops four times; and having come to the foot of the column, he folds the sheet small, as a letter is folded, and puts it into his breast.` : '');
/* Once he has a ship in the peace, the war's letters from Halifax and the Baltic are done. */
EDMUND.forEach(x => { if (/at\('navy'\)/.test(String(x.w))) { const w0 = x.w; x.w = () => w0() && !F('navPeaceShip'); } });

/* ================= A prisoner of war =================
   A small chance in either service. While he is held, S.flags.edmund is 'prisoner' and edmHeld keeps the service, so that every paper
   and letter of that service stands off of itself. edmTaken asks what is to be done (edmPlan); edmOut, some seasons on, tells what came
   of it (edmOut: free, parole, held); edmFreed opens the gates in 1814 for a man still there. Nobody dies of it. */
const wasIn = () => S.flags.edmHeld;
const taken = () => { if (E() === 'prisoner') return; const k = E(); fl('edmHeld', k); fl('edmHeldAt', S.year);
  if (k === 'navy' && S.flags.navCmdrAt === undefined) fl('navCmdrAt', 9999);
  fl('edmund', 'prisoner'); add({family:-8}); reg('henrietta',-1); later('edmFreed', Math.max(2, (1814 - 1795) * 4 + 1 - S.t)); };
const setPlan = (k, p) => { fl('edmPlan', k); fl('edmPlanP', p); later('edmOut', 3 + Math.floor(Math.random() * 3)); };
const outRoll = () => { if (S.flags.edmOut) return S.flags.edmOut; const k = S.flags.edmPlan, ok = chance(S.flags.edmPlanP || 0);
  fl('edmOut', !ok ? 'held' : k === 'bribe' ? 'parole' : 'free'); if (!ok && k === 'escape') fl('edmBitche');
  if (!ok) { add({family:-6}); if (S.year < 1813 && !F('edmHeldPapers')) { fl('edmHeldPapers'); later('edmHeldHen', 3); later('edmHeldLove', 5); later('edmHeldBill', 7); } } else { fl('edmFreeAt', S.year); add({family:8}); }
  return S.flags.edmOut; };
const backToIt = () => fl('edmund', wasIn());
/* The son who was told to wait for the peace: come out with it, he marries her at once; bought out or exchanged before it, he has her letter by the first French mail of 1814 (edmClemWrites). Ned, 30 Nov 2026. */
const edmWaited = () => { if (S.flags.edmClem !== 'wait' || S.flags.edmWife) return; if (S.year >= 1814) wed('Mademoiselle Clémence Houzelle', true); else later('edmClemWrites', Math.max(1, (1814 - S.year) * 4 + 1 - S.season)); };
ev({ id:'edmClemWrites', follow:true, hen:false, at:'hall', who:() => 'edmund', cond:() => S.flags.edmClem === 'wait' && !S.flags.edmWife && !F('edmundMarried') && !F('edmundDead') && E() !== 'prisoner' && S.year >= 1814, title:'A Letter with the Verdun Mark',
  text:() => `The French mails being open again, there comes to the Hall, among eleven newspapers and a bill for claret, one letter with the Verdun mark upon it, directed to Edmund; and the sevens in the direction have each a bar through them.

${E() === 'home' ? 'He reads it standing, at the hall window, and brings it to you open.' : 'You send it on to him under cover; and it is with you again inside the fortnight, open, with four lines of his own written across the back.'}

“She says that the clock is paid for, sir. And she asks whether I am now free to walk three leagues.”`,
  choices:[
    {t:'Tell him that he is.', go:() => { wed('Mademoiselle Clémence Houzelle', true); add({family:3, standing:-2}); reg('edmund',3,'You kept your word about Mademoiselle Houzelle');
      return `He crosses by the Dover packet upon the Tuesday, with forty pounds, and a French grammar of which he has no longer any need; and they are married at Verdun, at the Mairie first, and afterwards by a Protestant pastor fetched from Metz.

She brings into Berkshire two trunks, a clock, and her father’s receipt for it.`; }},
    {t:'Forbid it.', go:() => { fl('edmJilt', 'Mademoiselle Clémence Houzelle'); add({family:-3}); reg('edmund',-3,'You forbade the clock-maker’s daughter, having told him to wait'); reg('henrietta',-1);
      return `You say that a peace alters a good deal, and that he will see it so in a twelvemonth.

“You wrote that you forbade nothing, sir.”

He has your letter in his pocket-book; and he lays it upon the table, folded as it came back from Verdun.`; }}
  ]});
const hisCorps = () => wasIn() === 'navy' ? 'his ship' : 'the regiment';

ev({ id:'edmTaken', say:noHead, weight:3, hen:false, at:'hall', who:() => 'edmund', from:1804, to:1812, title:'A Letter from Verdun',
  cond:() => !F('edmundDead') && !S.peril && S.flags.edmHeld === undefined && ((E() === 'navy' && S.year <= 1808 && navRank() <= 1) || (E() === 'army' && S.year >= 1811)) || (E() === 'prisoner' && !S.flags.edmPlan),
  text:() => { const navy = (E() === 'prisoner' ? wasIn() : E()) === 'navy'; taken();
    return `The letter has no post-mark upon it. It is brought to the door by ${navy ? 'a surgeon of the Navy on his road to Bath, who was nineteen months at Verdun, and has been sent home with his lungs' : 'a Captain of the 43rd upon two crutches, who was a year at Verdun, and has been sent home as past service'}; and he had it out of France, he says, between the sole of his boot and the welt.

“Verdun, upon the Meuse. My dear Father, I am a prisoner, and am well. ${navy ? `I was sent away from the Thetis in a prize, a brig of Nantes with wine, having six hands, and orders for Plymouth; and upon the second night, in a fog off Ushant, we were laid on board by a lugger of St Malo, who had seventy men to my six. I gave up my sword to a man in a red nightcap. They marched us from Brest to this place in six-and-thirty days.` : `I was taken with my picquet, a serjeant and eleven men, in a fog upon the Agueda, by a patrol of chasseurs who came at us from our own side of the river. I gave up my sword to a boy of nineteen, who begged my pardon for it. They marched us through Spain to Bayonne, and from Bayonne to this place, in nine weeks.`}

An officer who gives his parole may lodge in the town, and walk two leagues from the gates; and I have given mine. There are eight hundred English here, who have got up two clubs, a race-course, and a pack of beagles. We answer to our names twice a day before a gendarme, and pay him for the trouble.

The Emperor exchanges nobody. There are Lieutenants here who were taken in the year ’03.

Three things are said in the clubs, and I give them as I had them. The Transport Board will sometimes get a man out, where his friends are loud enough. The Commandant has sold passports for the waters; and his price is named at three hundred pounds, to be lodged with Messrs Perregaux at Paris. And an officer who misses the roll-call three times is shut up in the citadel; where, being under lock and key, he is upon nobody’s parole but the gaoler’s. Four have gone from the citadel since Christmas, of whom two are at Deal, and two in the fortress of Bitche, fifty steps under ground.

I shall not break my word. I tell you only how the word is taken back.

Your affectionate son, Edmund.”

${hh(`Henrietta keeps the ${navy ? 'surgeon' : 'Captain'} to dinner, and asks him what they are given to eat.`, `You send the letter on to Gay Street by express; and it comes back with the corners worn.`)}`; },
  choices:[
    {t:'Go to the Transport Board, and be loud.', note:'£30', go:() => { add({money:-30, standing:-2}); setPlan('exchange', Math.min(0.75, 0.1 + 0.13 * interest()));
      return `The Commissioners for the Transport Service, who have the charge of all prisoners, receive you with great civility, and with a printed paper; by which it appears that there are in England near fifty thousand Frenchmen, and that every proposal for a cartel since the year ’03 has come back from Paris unanswered.

You are loud. ${F('mp') ? 'You name the matter in the lobby to the Secretary of the Admiralty, who writes it upon his cuff. ' : ''}${S.chars.cullerne.r >= 2 ? 'The Earl, upon being asked, sends four lines to a Duke. ' : ''}You leave Edmund’s name with the Board, with a chief clerk at ${wasIn() === 'navy' ? 'the Admiralty' : 'the Horse Guards'}, and with the porter at both; and you are three weeks in town before ${steward()} writes that the hay is down, and nobody to say which rick.`; }},
    {t:'Ask Lieutenant Dubreuil whether he has a friend in Paris.', if:() => F('dubreuilFriend') && K() !== 'dubreuil' && !(S.seen && S.seen.dubreuilAsks !== undefined), go:() => { setPlan('exchange', 0.8); fl('edmByDubreuil'); reg('dubreuil',1,'You asked his help for your son');
      return `He hears you standing, in your own library, with his hat under his arm.

He has, he says, a cousin in the bureau of the Minister of Marine, who owes him nine hundred francs, and his place; and he has never yet asked him for either.

He writes that evening at your desk, three sheets, and a fourth to his mother, which he does not offer to show you. The Transport Board, who read all four, send them over by the Morlaix cartel; and upon the Saturday he comes up from the milestone as usual, and loses at chess in thirty moves.`; }},
    {t:'Lodge three hundred pounds with Messrs Perregaux.', note:'£330', go:() => { add({money:-330}); setPlan('bribe', 0.6);
      return `Tidmarsh, who has never before remitted to an enemy’s country, turns the thing over for a day; and he finds upon the second that it may be done through a house at Hamburg, at ten per cent.

Three hundred pounds are lodged at Paris, to the credit of a Madame Lacoste, who is understood to be a friend of the Commandant’s lady.

You are given no receipt. Tidmarsh enters it in your account under “Foreign,” and rules a line beneath.`; }},
    {t:'Send him eighty guineas, and ask no questions.', note:'£84', go:() => { add({money:-84}); setPlan('escape', 0.55); reg('edmund',1);
      return `Eighty guineas go out to him through the same Messrs Perregaux, as for his lodging and his tailor.

Your letter will be read by the Commandant’s clerk before it is read by Edmund; and you write, therefore, that the money is for his health, and that you recommend to him exercise, stout shoes, and early hours. ${hh(`Henrietta, who has read it over your shoulder, adds below your name that the nights are cold, and that he is to take his flannel.`, `You send a copy to Gay Street, and have it back with one word underlined, which is “shoes”.`)}`; }},
    {t:'Leave him where he is.', go:() => { setPlan('left', 0.22); reg('edmund',-1,'You left him at Verdun');
      return `You write that he is well lodged; that the war cannot last for ever; and that he is to keep his health, and his word.

${hh(`Henrietta puts in a sheet of her own, which she seals before you can read it, and a pair of worsted stockings.`, `A second letter goes to Verdun by the same hand, from Gay Street, and a pair of worsted stockings with it.`)}

The ${wasIn() === 'navy' ? 'surgeon' : 'Captain'} takes the packet as far as the Transport Office, and does not ask what is in it.`; }}
  ]});

const OUT_FREE = () => { const k = S.flags.edmPlan;
  if (k === 'jenner') return `He comes by the Morlaix cartel, in the coat that he was taken in; and he has in his pocket a passport, signed at Paris, which gives no reason.

It is told at ${F('edmBitche') ? 'Bitche' : 'Verdun'}, he says, that the petition lay a month upon the Emperor’s table with forty others; that the Empress took it up, and read out the name at the foot; and that the Emperor said, he could refuse nothing to that man. The Commandant sent for Edmund upon a Tuesday, and asked him whether he were a physician.

${hh(`Henrietta does not come down. She is found afterwards in his room, where she has turned down the bed herself, and is sitting upon it.`, `He goes on to Bath by the same coach; and it is a week before either of them writes.`)}

“I am to call at Berkeley, sir, upon my way anywhere, and thank him. I do not know what one says.”`;
  if (k === 'exchange') return `The Morlaix cartel landed him at Plymouth upon the 3rd, with nine invalids, and a Colonel’s widow; and he is at the Hall four days afterwards, in the coat that he was taken in, which has been turned.

He has been exchanged, man for man, against a ${wasIn() === 'navy' ? 'lieutenant de vaisseau' : 'Captain of the 26th of the Line'} who was upon his parole at Thame. ${F('edmByDubreuil') ? 'The order came down from the Minister of Marine’s own bureau; and the Commandant, he says, read it twice, and looked at the back.' : 'It is the only exchange that has been made out at Verdun this year; and the Commandant, he says, read the order twice, and looked at the back.'}

“They gave me a dinner at the club, sir. Forty sat down to it. I could not eat for looking at them.”`;
  return `A man gets down from the Dover coach at the lodge, in a French carter’s jacket, wooden shoes, and a round hat that was never made in England; and the lodge-keeper’s wife, who has known him since he was breeched, asks him what he wants.

It is Edmund. He missed the roll-call upon three mornings running, and was shut up in the citadel upon the fourth; whence, on a night of rain, he and a Lieutenant of Marines went down sixty feet of wall upon their sheets, and were nineteen nights walking to the coast of Flanders. ${k === 'escape' ? 'Forty of your guineas went to a smuggler of Blankenberg, who put them aboard an English brig off the Scheldt.' : 'His watch went to a smuggler of Blankenberg, who put them aboard an English brig off the Scheldt; and the Lieutenant of Marines gave a note of hand for the rest.'}

“I broke no parole, sir. They took it from me at the citadel gate, with my braces.”`; };
const OUT_PAROLE = () => `He comes by the Morlaix cartel, and by the mail from Plymouth; and he lays his passport upon the hall table before he has taken off his hat.

It is signed by the Commandant, and countersigned at Paris. It permits Monsieur ${S.sur}, prisoner of war, to return into England for the re-establishment of his health; and it binds him, upon his honour, not to serve against France or her allies until he shall have been regularly exchanged.

“I am in perfect health, sir. It says here that I am not, and I have put my name to it.”

Madame Lacoste, he adds, drives out now in a new calash.`;
const OUT_HELD = () => { const k = S.flags.edmPlan, navy = wasIn() === 'navy';
  if (k === 'jenner') return `Dr Jenner’s answer is from Berkeley, in his own hand, and is franked.

He sent the petition by a way that has served him before. It has been acknowledged by a secretary; and since then there has come nothing. He had better fortune, he says, in the year ’05, when there were fewer prisoners, and the Emperor was newer to being asked. He will write again at Christmas.

There is enclosed for Mrs ${S.sur}, who had not asked for it, a printed paper of directions for the vaccine inoculation, and two ivory points, charged.

${hh(`Henrietta puts the points away in her work-box, with his letters.`, `The points go on to Gay Street, with the letter.`)}`;
  if (k === 'escape') return `There is a letter with the Paris post-mark, charged four and tenpence; and it has been opened, and sealed again with a wafer that is not his.

“Bitche. My dear Father, I was out for three nights, and was taken upon the fourth morning in a wood near Longwy, by two gendarmes and a dog, having put my ankle out in coming down the wall. They walked me to this place in irons, a hundred miles.

Bitche is a rock, with a fort upon it. We are lodged inside the rock, fifty steps down, in a vault where the wall runs with water; and there are with me nine Midshipmen, a master of a collier, and a clergyman who is here for debt. The guineas were found in my boot.

I am not sorry that I tried it, and I beg that you will not be.”`;
  if (k === 'bribe') return `There is a letter with the Paris post-mark, charged four and tenpence; and it has been opened, and sealed again with a wafer that is not his.

“Verdun. My dear Father, The Commandant is recalled to Paris, to explain his accounts; and Madame Lacoste is gone in the same carriage. Nobody here can tell me in which of his accounts your three hundred pounds were entered.

The new Commandant is an honest man. He has shut the gaming-table, doubled the roll-calls, and sells nothing.

I am as I was. I have a room over a clock-maker’s, and I teach the Midshipmen their navigation three mornings in the week, ${navy ? 'having some of it left' : 'out of a book, keeping one chapter ahead of them'}.”`;
  if (k === 'exchange') return `Edmund’s letter and the Transport Board’s come by the same post; and his, being the shorter, is read first.

“Verdun. My dear Father, I beg that nobody will be loud upon my account any further. The Commandant has sent for me, and asked who my father was, and whether he were a Duke. I have a room over a clock-maker’s, and have been twice to the races. I am very well.”

The Board writes upon a printed form, with the name put in by a clerk: that the proposal for the exchange of ${navy ? 'Mr ' : 'Captain '}${S.sur} was duly transmitted to the French Government upon the 9th of last month, and that no answer has been returned thereto.`;
  return `There is a letter with the Paris post-mark, charged four and tenpence.

“Verdun. My dear Father, I keep my word, and my health. I have a room over a clock-maker’s, with eleven clocks in the shop beneath, of which no two strike together. I have learnt French enough to quarrel with my landlady, and the flute enough to be asked to leave off.

Two more went from the citadel in March. One of them is at Bitche. Of the other we hear nothing, and so suppose him to be at home.

The stockings fit.”`; };

ev({ id:'edmOut', say:noHead, follow:true, hen:false, at:'hall', who:() => 'edmund', cond:() => E() === 'prisoner' && !F('edmundDead') && !!S.flags.edmPlan,
  cut:() => outRoll() === 'held' ? (S.flags.edmPlan === 'escape' ? 'edmOut-bitche' : 'edmTaken') : 'edmOut',
  get title(){ const o = S.flags.edmOut, k = S.flags.edmPlan; return o === 'held' ? (k === 'escape' ? 'Fifty Steps Down' : 'No Answer from Paris') : o === 'parole' ? 'For the Re-establishment of His Health' : k === 'exchange' ? 'Man for Man' : k === 'jenner' ? 'He Could Refuse Nothing to That Man' : 'The Dover Coach'; },
  text:() => { const o = outRoll(), t = o === 'free' ? OUT_FREE() : o === 'parole' ? OUT_PAROLE() : OUT_HELD();
    return o !== 'held' && frenchWife() ? t + `\n\nHe is come alone. Madame is to follow by the next cartel, the Commandant having kept back her passport for a second fee.` : t; },
  choices:[
    {t:() => `Let him go back to ${hisCorps()}.`, if:() => S.flags.edmOut === 'free', go:() => { edmWaited(); backToIt(); befriend(); add({family:-1, standing:2}); reg('edmund',2,'You let him go back, after Verdun');
      return `He is at home for five weeks, in which he eats, and sleeps, and is measured for a coat.

${wasIn() === 'navy' ? `Their Lordships, who have had four officers out of France in as many years, desire to see this one; and he is an hour at the Admiralty, drawing the citadel upon the back of a chart. He is appointed to the Thetis again within the month.` : `The Horse Guards, who have had four officers out of France in as many years, desire to see this one; and he is an hour with the Quartermaster-General’s people, drawing the citadel upon the back of a map. He sails for Lisbon with the next draft.`}${/jenner|exchange/.test(S.flags.edmPlan) ? '' : `

The wooden shoes he leaves behind him. ${hh(`Henrietta has them upon the chimney-piece in her dressing-room.`, `They go to Gay Street by the carrier, by desire.`)}`}`; }},
    {t:'He has done enough. Keep him.', if:() => S.flags.edmOut === 'free', go:() => { edmWaited(); comeHome(wasIn(), 'prisoner'); add({family:4}); reg('henrietta',2); reg('edmund',-1);
      return `“You have been ${inWords(Math.max(1, S.year - S.flags.edmHeldAt))} ${S.year - S.flags.edmHeldAt > 1 ? 'years' : 'year'} out of the world, Edmund, and the world has got on. Stay, and look at the farms.”

He does not answer at once. He has not, he says, been asked what he would like since the morning that he was taken; and he finds that he is out of the way of it.

By the spring he has the home farm. He walks it every evening, to the boundary and back; and ${steward()} has remarked that at the boundary he always stops, and puts a hand upon the gate.`; }},
    {t:'Hold him to his paper, and give him the home farm.', if:() => S.flags.edmOut === 'parole', go:() => { edmWaited(); comeHome(wasIn(), 'parole'); add({family:4}); reg('henrietta',2); reg('edmund',-1,'Bought out of Verdun, and bound not to serve');
      return `“You have signed it, and it was bought with my money. You will keep it.”

He keeps it. He will not so much as dine with the Volunteers; and when ${wasIn() === 'navy' ? 'a Captain of the Navy' : 'Colonel Tamworth'}, at the Tamworths’ table, gives “Confusion to the French,” he drinks it in water, as a man not at liberty to wish them any.

He has the home farm by Lady Day, and reads Mr Young in the evenings, with a pencil.`; }},
    {t:'Work for his exchange, that he may serve again.', if:() => S.flags.edmOut === 'parole', go:() => { edmWaited(); backToIt(); add({standing:-1, family:-1}); reg('edmund',2,'You got his parole discharged');
      return `It is seven months’ work. The Transport Board must find a Frenchman of his rank who is willing to go home; the Frenchman must be sent over; and Paris must acknowledge to have received him.

One is found at Thame, who has married there, and is not willing. A second, at Wincanton, is willing, and sails in October.

The discharge of Edmund’s parole comes down in a cover from the Board, with ninepence to pay. He reads it through twice, standing; and he has joined ${hisCorps()} before the month is out.`; }},
    {t:() => F('edmBitche') ? 'Send a hundred pounds to the gaoler, for a room above ground.' : 'Send him a hundred pounds for his lodging.', note:'£100', if:() => S.flags.edmOut === 'held', go:() => { add({money:-100, family:1}); reg('edmund',1);
      return F('edmBitche') ? `A hundred pounds go out through Perregaux; and are four months upon the road.

He is moved up into the barrack upon the top of the rock, where there is a window, and from the window, he writes, a view of forty miles of wood, with nothing in it.

He has taken the nine Midshipmen for their navigation, there being no other use to which they can be put; and the clergyman has the collier’s master in Greek.` : `A hundred pounds go out through Perregaux; and are four months upon the road.

He moves from over the clock-maker’s to a first floor in the Rue Mazel, with a stove. He has bought a share in the beagles; and he has been elected, he writes, to the less noisy of the two clubs.`; }},
    {t:'Write to him by every cartel.', if:() => S.flags.edmOut === 'held', go:() => { add({family:1}); reg('edmund',1);
      return `You write upon the first of every month, four sides, of the wheat, the lambing, and who is dead; and the Transport Office sends them over as it has a ship.

They reach him in threes and fours. He answers them in their order, by their dates; so that you learn in August what he thought in May of what you told him at Christmas.

${hh(`Henrietta has moved his pin upon the library map, and has had to buy a second sheet to do it, the first having stopped at the Rhine.`, `At Gay Street, you are told, there is a map of France upon the wall, with one pin in it.`)}`; }}
  ]});

/* The years between, for a man whom nothing has got out. */
ev({ id:'edmHeldHen', follow:true, at:'hall', who:() => 'henrietta', cond:() => E() === 'prisoner' && !F('edmundDead') && S.year < 1814, title:'The Second Sheet of the Map',
  text:() => { if (!F('edmHenGrief')) { fl('edmHenGrief'); add({family:-4}); } return hh(`Henrietta has not dined out since the letter came. She has sent back the Tamworths’ card twice; she has had Edmund’s room shut up, and then opened, and then shut; and the map of Europe lies upon the library table with a second sheet pasted to its edge, and one pin in the second sheet.

Upon Sunday she does not go to church. You find her, when you come back from it, at your own desk, with the Gentleman’s Magazine open before her, and a pen.

“There is a Dr Wickham here, who was a prisoner at Geneva, and a Mr Williams. Dr Jenner wrote to Bonaparte for them, and they were let go. It says that the letter was four lines long.” She turns the book round to you. “${F('vaccinated') ? 'You had your arm scratched upon the green before the whole parish, for that man’s discovery. He may do something for a person who did that.' : 'He is a Gloucestershire apothecary. He cannot be so hard to write to as an Emperor.'}”`, `Henrietta writes from Gay Street, upon black-edged paper; though nobody is dead.

“I have not been to the Rooms since the letter came. I have a map of France upon my wall, with one pin in it, and my landlady’s girl has orders not to dust it.

There is in the Gentleman’s Magazine a Dr Wickham, who was a prisoner, and a Mr Williams. Dr Jenner wrote to Bonaparte for them, and they were let go; and it says that the letter was four lines long. ${F('vaccinated') ? 'You had your arm scratched upon the green before the whole parish, for that man’s discovery. He may do something for a person who did that.' : 'He is a Gloucestershire apothecary, and cannot be so hard to write to as an Emperor.'}

I shall write to him on Monday unless you forbid it. I think that I shall write if you do.”`); },
  choices:[
    {t:'Write to Dr Jenner yourself, and let her put her name beside yours.', go:() => { fl('edmPlan','jenner'); fl('edmPlanP', F('vaccinated') ? 0.45 : 0.3); delete S.flags.edmOut; later('edmOut', 3); add({family:5}); reg('henrietta',2,'You wrote to Dr Jenner with her');
      return `${hh('You write it together, at the one desk.', 'You go down to Bath, and write it together at her table.')} You say who Edmund is, and where; ${F('vaccinated') ? 'that the whole parish of Hatherley was vaccinated upon the green in the year of the smallpox, yourself the first; ' : ''}and that his mother has not dined out since the spring. She strikes out the last, and you put it back.

It goes to Berkeley by the cross post. Dr Jenner’s acknowledgment is two lines long: he will try; and he does not promise.

${hh('Henrietta goes to church upon the Sunday, and to the Tamworths’ upon the Thursday, in the grey silk.', 'Henrietta is seen at the Rooms upon the Thursday, in the grey silk.')}`; }},
    {t:() => hh('Take her to Bath for the winter.', 'Go down to her at Bath.'), note:'£60', go:() => { add({money:-60, family:4}); reg('henrietta',1);
      return `You are six weeks at Bath together, in lodgings in Gay Street, and walk every morning to the Pump Room, where she will not drink the water.

It is no cure. But there is living upon the Parade a Mrs Pargeter, whose husband has been at Verdun since the year ’03; and the two of them sit together in the window for whole afternoons, with their two bundles of letters, reading out to each other the price of butter upon the Meuse.

${hh('She comes home with the map rolled up under her arm, and pins it to the wall of her dressing-room herself.', 'When you come away, the map is still upon her wall; but there is a second pin in it, for Captain Pargeter.')}`; }},
    {t:'Tell her that an Emperor does not read his letters.', go:() => { add({family:-5}); reg('henrietta',-3,'You forbade her to write to Dr Jenner');
      return `${hh('“He has four hundred thousand men in Spain, Henrietta, and does not open letters from apothecaries.”\n\nShe shuts the Magazine.', 'You write to Gay Street that a man who has four hundred thousand soldiers in Spain does not open letters from apothecaries.')}

She writes ${hh('on the Monday, from her dressing-room, and sends the letter to the post by her own maid', 'on the Monday, as she said that she would')}. No answer comes; or if one comes, you are not shown it.`; }}
  ]});

ev({ id:'edmHeldBill', say:'', follow:true, hen:false, at:'hall', who:() => 'edmund', cut:() => 'edmTaken', cond:() => E() === 'prisoner' && !F('edmundDead') && S.year < 1814, title:'A Bill upon Perregaux',
  text:() => `Tidmarsh rides out himself, which he has not done since the year of the run, and lays upon your desk a bill for a hundred and forty pounds, drawn at Verdun, accepted by Messrs Perregaux, and come round to him by Hamburg.

The signature is Edmund’s. The letter that should have gone before the bill arrives two days behind it.

“My dear Father, You will have had a bill of mine before this, and will have thought the worst. I have not played. There is a Midshipman here of fifteen, named Cope, a widow’s son out of Devonshire, who lost a hundred and forty pounds at the Commandant’s own table in the Rue Mazel, to a gentleman who lives by it. A prisoner who cannot pay is sent to Bitche. ${F('edmBitche') ? 'I have been in that place, and I would not send a dog there' : 'I have seen them marched off, in irons, at six in the morning'}; and so I put my name to the paper.

If you will not meet it, I shall go ${F('edmBitche') ? 'back ' : ''}in his room, which is the rule here, and no hardship that I have not agreed to. But I had rather you met it.”`,
  choices:[
    {t:'Meet the bill.', note:'£140', go:() => { add({money:-140, family:2}); reg('edmund',2,'You met his bill for the Midshipman');
      return `You write your acceptance across the face of it; and Tidmarsh, who had brought a pen in case, takes it back to Wyvern in his breast.

In the summer there comes a letter in a round hand, from a Mrs Cope, of Bideford; who has a hundred and forty pounds to find, and proposes to find it at five pounds a quarter. With it she sends a pot of clotted cream, which has not travelled.

You answer that the debt is discharged. ${hh(`Henrietta answers at greater length; and the two of them are writing yet.`, `A copy goes to Gay Street; whence, you are told, a letter went to Bideford by the next post.`)}`; }},
    {t:'Meet it, and tell him it is the last.', note:'£140', go:() => { add({money:-140}); reg('edmund',-1);
      return `You meet it; and you write to him that Hatherley has no interest in the gaming-tables of France, and that the next Midshipman must go where his cards send him.

His answer is five months upon the road.

“Sir, I thank you for the money. Mr Cope desires his duty. I shall not trouble you again; and you will permit me to say, that if you were here, you would have done it before I did.”`; }},
    {t:'Let the bill go back.', go:() => { fl('edmBitche'); add({family:-6}); reg('edmund',-3,'You let his bill go back, and he went to Bitche for it'); reg('henrietta',-2,'You let Edmund’s bill go back');
      return `Tidmarsh takes the bill up again by one corner. It goes back to Hamburg, and from Hamburg to Paris, noted for non-acceptance.

Nothing comes from Verdun for seven months. Then there is half a sheet, dated from Bitche.

“Sir, I am here in Mr Cope’s room, as I said. It is fifty steps down, and the wall runs with water. He writes to me upon Sundays. I have nothing further to communicate.”

${hh(`Henrietta reads it standing, and lays it down upon your desk, with the writing uppermost.`, `You send it to Gay Street. It is not returned.`)}`; }}
  ]});

ev({ id:'edmFreed', follow:true, hen:false, at:'hall', who:() => 'edmund', cut:() => 'edmOut', cond:() => E() === 'prisoner' && !F('edmundDead'), title:'The Gates Stand Open',
  text:() => { const n = Math.max(1, S.year - S.flags.edmHeldAt);
    return `Edmund is at the lodge before his letter is.

“They marched us out ${F('edmBitche') ? 'of Bitche' : 'of Verdun'} in January, sir, before the Russians; eleven days, in the snow, to Blois. And at Blois, one morning in April, there was nobody to call our names. We stood in the square until ten. Then a Midshipman said that he supposed it was peace, and we went to breakfast.”

He has been ${inWords(n)} ${n > 1 ? 'years' : 'year'} a prisoner. He has a French coat, a German pipe, and ${F('edmBitche') ? 'a cough, which he has brought up out of the rock' : 'a flute, upon which he is forbidden to play before ten'}; and he walks about the house touching things.${S.flags.edmClem !== 'wait' && frenchWife() ? `

Mrs Edmund ${S.sur} is with him, in a grey pelisse that was made at Verdun. She has brought her father’s second-best clock in her arms from Blois; and having curtsied to ${hh('Henrietta', 'you')}, she asks in very fair English where it may stand.` : S.flags.edmClem === 'wait' ? (`

He is not come alone. He was married at Blois, upon the morning after the gates were opened, to Mademoiselle Clémence Houzelle; who has brought her father’s second-best clock in her arms, and having curtsied to ${hh('Henrietta', 'you')}, asks in very fair English where it may stand.`) : ''}

${wasIn() === 'navy' ? `The Navy has paid off four hundred ships since Easter. His name stands in Steel’s List where it stood upon the day that he was taken, ${navRank() ? 'a Lieutenant’s' : 'a Mate’s'}, with those of forty boys above it who were not then at sea.` : `The 52nd is at Hythe. Three men have had the company since he had it; and the last, who bought, would be glad to know what Captain ${S.sur} intends.`}`; },
  choices:[
    {t:'Let him rejoin the regiment.', if:() => wasIn() === 'army', go:() => { edmWaited(); backToIt(); add({family:-2}); reg('edmund',2,'You let him rejoin, after Verdun');
      return `He goes down to Hythe in the French coat, his own being with the moths.

The Colonel gives him a company, there being one vacant by a death; and the mess, he writes, has made him tell Verdun upon four nights running, and will not believe in the beagles.

He has not seen a shot fired since the Agueda. He says so, in every letter.`; }},
    {t:'Give him the home farm and the woods.', go:() => { edmWaited(); comeHome(wasIn(), 'prisoner'); add({family:5}); reg('edmund',2,'You gave him the home farm when he came out of France'); reg('henrietta',1);
      return `You give him the home farm, and the woods; and he begins by walking round them, which takes him a week.

He will not have a gate shut upon the farm that can be left open. The carters learn it in a day, and the cows in less; and ${steward()}, having twice fetched the heifers out of the barley, lays before you a plan for doubling the hedges.

On the first of every month he is found to have written to Blois, to the widow who lodged him; and he sends her, at Michaelmas, a Berkshire ham.`; }},
    {t:'Let him be, till he has done touching things.', go:() => { edmWaited(); comeHome(wasIn(), 'prisoner'); add({family:3}); reg('edmund',1);
      return `You ask nothing of him, and he does nothing; and it is observed in the servants’ hall that he does it out of doors.

He is upon the Down by six. He is seen from the lodge at noon, lying in the grass at the top of Twelve Acres, with his hat over his face; and he walks into Wyvern upon market days, where he stands at the Cross for an hour together, and buys nothing.

In August he asks ${steward()} whose wheat that is under the Down, and what it will fetch.`; }}
  ]});

/* ================= He marries =================
   The young ladies are pieces of the letter pool in events2.js (kind 'girl'); four more are added here, one to each path, and a fifth at
   Verdun. The answers there are wrapped so that the bride is remembered (edmWife, edmWedAt) and what a marriage brings is queued:
   edmBride (the wife left alone, navy and army), edmHeir (a grandson; edmSon is his name, and bars the cousin from Birmingham),
   edmAsksAgain (two years after a refusal; edmJilt is the lady). */
const wed = (lady, quiet) => { if (S.flags.edmWife) return; fl('edmundMarried'); fl('edmWife', lady); fl('edmWedAt', S.year); if (!quiet) later('edmBride', 3); later('edmHeir', 6 + Math.floor(Math.random() * 4)); };
const frenchWife = () => /Houzelle/.test(S.flags.edmWife || '');
const brideFirst = () => (S.flags.edmWife || S.flags.edmJilt || '').split(' ')[1];
const brideSur = () => (S.flags.edmWife || '').split(' ').pop();
const richBride = () => /Tremain|Harbord|Tamworth|Finnis/.test(S.flags.edmWife || '');
{ const el = byId('edmundLetter');
  /* A man with a ship in the peace has no letter in the pool that is his: none is looked for. */
  { const c0 = el.cond; el.cond = () => (!c0 || c0()) && !(F('navPeaceShip') && E() === 'navy'); }
  el.choices.forEach(c => { if (!/edmKind\('girl'\)/.test(String(c.if))) return; const g0 = c.go, forbid = /Forbid/.test(c.t);
    c.go = () => { const pc = edmNow(), was = F('edmundMarried'), t = g0();
      if (!was && F('edmundMarried')) wed(pc.lady, !at('navy', 'army')); else if (!F('edmundMarried')) { fl('edmJilt', pc.lady); if (forbid && !S.flags.edmAsked) { fl('edmAsked'); fl('edmForbade', pc.lady); later('edmAsksAgain', 8); } }
      return t; };
    c.go.toString = () => String(g0); });
  const eh = byId('edmundHome'), ch = eh && eh.choices.find(c => /Miss Loveday/.test(c.t));
  if (ch) { const g0 = ch.go; ch.go = () => { const t = g0(); fl('edmWife', 'Miss Sophia Loveday'); fl('edmWedAt', S.year); return t; }; ch.go.toString = () => String(g0); }
  const h = byId('heir'); if (h) { const c0 = h.cond; h.cond = () => c0() && !S.flags.edmSon; } }

EDMUND.push(
  {id:'edmund-miss-halifax', kind:'girl', lady:'Miss Phoebe Tremain', father:'Mr Tremain', w:() => at('navy') && navRank() >= 2 && yr(1810, 1814) && !F('edmundMarried') && !F('navPeaceShip'), x:() => `“Halifax. My dear Father, There is a Mr Tremain here, who came from Boston a loyalist in the year ’83, with one trunk, and has now a wharf, eleven vessels, and the agency for half the prizes that are brought in. His daughter, Miss Phoebe, is nineteen, and skates. I never before saw a lady skate. She crossed the North-West Arm upon the ice on Tuesday, in the time that it took me to fall down twice. Mr Tremain will give six thousand pounds with her, in dollars; and he asks only whether a ${NAVY_RANK[navRank()]}’s father in Berkshire will receive a girl who was born in a colony, and says ‘I guess’.”`},
  {id:'edmund-miss-lisbon', kind:'girl', lady:'Miss Eliza Harbord', father:'Mr Harbord', w:() => at('army') && yr(1809, 1813) && !F('edmundMarried'), x:() => `“Lisbon. My dear Father, I have been three weeks here upon a Board of clothing, and have dined eleven times at one house. Mr Harbord is of the English Factory, and ships wine. He stayed when the French came, and sold it to them; and he stayed when they went, and sells it to us. His daughter, Miss Eliza, is twenty. She speaks Portuguese to the servants, French to the prisoners, and to me the English of a governess out of Bath. She is to have eight thousand pounds. Her father says that he has no objection to a soldier, provided that the soldier’s father has none to port.”`},
  {id:'edmund-miss-rectory', kind:'girl', lady:'Miss Augusta Poyntz', father:'Dr Poyntz', w:() => at('church') && !F('edmRector') && yr(1803, 1813) && !F('edmundMarried'), x:() => `“My dear Father, My Rector has come down from Bath, for the first time these four years, to look at the roof of his tithe barn; and he has brought his daughter. Miss Augusta Poyntz is one-and-thirty, and reads Hebrew. She heard me preach upon Sunday, and sent me on Monday eleven corrections, of which nine were just. Dr Poyntz has a second living, in Dorsetshire, of three hundred a year, in his own gift, and no son. He told me over his wine, that a curate who marries into a family is seldom left a curate by it; and then he talked about the barn. I do not know whether I have been made an offer. I know that I should be glad to have her opinion of my next sermon.”`},
  {id:'edmund-miss-tamworth', kind:'girl', lady:'Miss Caroline Tamworth', father:'Colonel Tamworth', w:() => at('home') && yr(1803, 1815) && !F('edmundMarried'), x:() => `Colonel Tamworth rides over before breakfast, which he has not done since the year of the invasion; and having walked twice round the sundial with you, he comes to it.

“My girl Caroline has something from her grandmother, ${S.sur}, and Marsh Court marches with you for a mile and a quarter. She rides straighter than Harry. Your boy has danced with her at three assemblies running, and said nothing; and I am come to ask whether that is your doing, or his.”

Edmund, upon being sent for, turns exceedingly red, and says that it is his.`});

ev({ id:'edmHeldLove', say:'', follow:true, hen:false, at:'hall', who:() => 'edmund', cond:() => E() === 'prisoner' && !F('edmundDead') && !F('edmundMarried') && !F('edmBitche') && S.year < 1814, title:'The Clock-maker’s Daughter',
  text:() => `There is a letter with the Paris post-mark, charged four and tenpence; and it is of three sheets, which no letter of his from Verdun has been before.

“My dear Father, I have told you that I lodge over a clock-maker’s. I have not told you that Monsieur Houzelle has a daughter, because for the first year there was nothing to tell.

Mademoiselle Clémence is two-and-twenty. She keeps her father’s books, winds forty clocks upon every Saturday, and has taught me what French I have, by correcting it. When I was fined for missing the roll-call, it was she who went to the gendarme. I do not know what she said to him; but he took off his hat to me for a month.

She is a Catholic, and I am a prisoner, and her father thinks ill of both. Eleven of our officers have married in this town. The Commandant makes no difficulty, there being a fee.

I am of age, and want nobody’s leave. I find that I cannot do it without yours.”

${hh(`Henrietta reads the three sheets twice, and asks you what a clock-maker is, in France.`, `You send it on to Gay Street; and the answer is one line: “Is she kind to him?”`)}`,
  choices:[
    {t:'Give your consent, and tell him to bring her home.', go:() => { wed('Mademoiselle Clémence Houzelle', true); add({family:3, standing:-2}); reg('edmund',3,'You gave him leave to marry at Verdun');
      return `You write that a woman who can make a gendarme take off his hat will do for Hatherley; and you send it by the cartel, in two copies, by two ships.

They are married twice in the one morning: before the Mayor of Verdun, in his sash; and before the Reverend Mr Lee, a prisoner since the year ’03, in the back room of the less noisy club, with a Midshipman to give the bride away.

Monsieur Houzelle gives with her a clock, which strikes the quarters, and four hundred francs. ${F('gallDead') ? 'In Wyvern it is said that young Mr ' + S.sur + ' has married a Papist, and a Frenchwoman, and a shop.' : 'Dr Gall preaches upon the daughters of Heth; and in Wyvern it is said that young Mr ' + S.sur + ' has married a Papist, a Frenchwoman, and a shop.'}`; }},
    {t:'Tell him to wait for the peace, and ask her in England.', go:() => { fl('edmClem', 'wait'); add({family:1}); reg('edmund',1);
      return `You write that you forbid nothing; that a man who is not free to walk three leagues is not free to marry; and that he is to ask her again upon the day that he may ask her anywhere.

His answer is seven months in coming.

“I read her your letter, sir, putting it into French as I went. She said that it was the letter of a man who has kept accounts; and that she has waited for a clock to be paid for before now.”`; }},
    {t:'Forbid it.', go:() => { fl('edmJilt', 'Mademoiselle Clémence Houzelle'); add({family:-3}); reg('edmund',-3,'You forbade the clock-maker’s daughter'); reg('henrietta',-1);
      return `You write that a prisoner has no business to marry, nor ${aSur()} to marry a shop in an enemy’s town.

Five months go by; and then there is half a sheet.

“Sir, I have moved my lodging. I am in the Rue Mazel, over a baker’s, where there is no clock. I am in good health. I have nothing further to communicate.”`; }}
  ]});

const BRIDE_AT = () => ({Pott:'Hythe', Hallett:'Gosport', Tremain:'Halifax', Harbord:'Lisbon'})[brideSur()] || 'Gosport';
ev({ id:'edmBride', follow:true, at:'hall', who:() => null, cond:() => F('edmundMarried') && !!S.flags.edmWife && !F('edmundDead') && at('navy', 'army') && !frenchWife(), title:'Mrs Edmund',
  text:() => { const navy = at('navy');
    return `There is a letter upon the hall table in a small upright hand; and it is directed to you, and not to Henrietta.

“${BRIDE_AT()}. My dear Sir, I do not know how a daughter writes to a father whom she has never seen, and so I shall write as I keep my accounts.

${richBride() ? `I am in my father’s house, where I am a daughter again; and I am asked every morning at breakfast whether I have heard from my husband, by people who know very well that I have not.` : `Edmund’s pay you know. My lodging here is fourteen shillings a week, with coals; and I have turned his second coat.`} ${navy ? 'His ship has been nineteen days in port in the last twelvemonth, and he was ashore upon six of them.' : 'The regiment has marched eleven times since Lady Day, and I have seen him upon four of the days between.'} I am to be confined in the spring.

I do not ask for money. Edmund has forbidden me to ask for it, and I should not have done so without. I ask what you would have me do; for he is not here to be asked, and when he is, he says, ‘Whatever you think best, my dear,’ and goes to look at the weather.

Your dutiful daughter, ${brideFirst()} ${S.sur}.”`; },
  choices:[
    {t:'Have her to Hatherley, to lie in at the Hall.', go:() => { fl('edmWifeAt', 'hall'); add({family:4}); reg('edmund',2,'You took his wife in at the Hall'); reg('henrietta',F('henriettaAway') ? 0 : -1);
      return `She comes by the Reading coach, with two trunks, and a canary.

${hh(`Henrietta has her into the blue room, and for a fortnight is all kindness. In the third week Mrs Edmund is found to have counted the linen; in the fourth, to have told Mrs Bunce that the copper wants tinning, which it does; and upon the fifth Sunday the two ladies go to church in the one carriage, each looking out at her own window.`, `There being no mistress in the house, she becomes one by Thursday. The linen is counted; the copper is sent to be tinned; and Mrs Bunce, who has not been told a thing these four years, is told eleven in one morning, and is seen afterwards to sit down.`)}

She writes to Edmund upon every Sunday, four sides, and reads you the parts that are about the estate; and it is not long before you find that she has the price of wheat more exactly than you.`; }},
    {t:'Send her eighty pounds, and let her stay where she is.', note:'£80', go:() => { add({money:-80, family:2}); reg('edmund',1);
      return `You send a draft for eighty pounds; and you write that Edmund forbade her to ask, but that nobody has forbidden you to send.

Her answer is an account. She has laid out ${richBride() ? 'none of it, her father having heard of the draft, and doubled his own allowance to be even with you; and she holds the eighty pounds, therefore, at your disposal, or the child’s' : 'eleven pounds upon a cradle, linen, and a month’s nurse; four upon coals; and has put sixty-five into the Savings Bank, in the child’s name, which she will fill in when she knows it'}.

There is a postscript. “${at('navy') ? 'He was ashore on Tuesday for two hours' : 'He rode in on Tuesday for two hours'}. I told him what you had done, and he went to look at the weather.”`; }},
    {t:() => `Tell her that she married a ${at('navy') ? 'sailor' : 'soldier'}.`, go:() => { add({family:-2}); reg('edmund',-2,'You told his wife that she had married a ' + (at('navy') ? 'sailor' : 'soldier'));
      return `You write that she knew his calling when she took him, and that half the women in ${BRIDE_AT()} are as she is.

She thanks you for your letter, in three lines, and troubles you with no other.

Edmund’s next is to his mother. He says nothing of the matter in it, and it is from that that you know he has been told.`; }}
  ]});

/* Where the child is born: under your roof, or out of England (Verdun in the war, Halifax, Lisbon), where the Hatherley font cannot come at him. */
const heirHere = () => S.flags.edmWifeAt === 'hall' || !edmAway() || (frenchWife() && S.year >= 1814 && E() !== 'prisoner');
/* Miss Hallett keeps house for her brother, the purser; every other bride has a father. heirFar: he is not to be had to the book-room. heirWith: he is at Verdun, and she with him. */
const brideKin = () => /Hallett/.test(S.flags.edmWife || jilted() || '') ? 'brother' : 'father';
const heirWith = () => E() === 'prisoner' && frenchWife() && !heirHere();
const heirFar = () => (at('navy', 'army') || E() === 'prisoner') && !heirWith();
const heirAbroad = () => !heirHere() && (frenchWife() || /Tremain|Harbord/.test(S.flags.edmWife || ''));
const sonNames = () => { const f = S.name.split(' ')[0]; return [f, at('navy') || S.flags.edmWas === 'navy' ? 'Horatio' : (at('army') || S.flags.edmWas === 'army') && S.year >= 1810 ? 'Arthur' : 'Edmund', brideSur()]; };
ev({ id:'edmHeir', follow:true, at:'hall', who:() => null, cond:() => F('edmundMarried') && !!S.flags.edmWife && !F('edmundDead') && !at('farmer') && S.flags.edmCuckoo !== 'apart' && !S.flags.edmSon, title:'The Name of the Child',
  text:() => { const here = heirHere(), far = heirFar();
    return `${here ? `Mr Ferris is in the house from Tuesday night; and at four upon the Wednesday morning Mrs Edmund is brought to bed of a boy, who is carried down to you in a flannel, and observed to have the ${S.sur} nose.` : `An express comes in from ${frenchWife() ? 'Verdun, by the cartel' : far ? BRIDE_AT() : at('militia') ? 'Dover' : 'the parsonage'}: Mrs Edmund was brought to bed of a boy upon the Wednesday, at four in the morning, and both are well.`}

Hatherley is settled upon heirs male. There was Edmund, and after Edmund a button-maker of Birmingham; and there is now between the button-maker and the land a person of eight pounds’ weight.

${far ? `His father, who is ${E() === 'prisoner' ? (F('edmBitche') ? 'at Bitche' : 'at Verdun') : at('navy') ? 'at sea' : 'with the regiment'}, will not hear of it for six weeks. The child must be named before then; and his mother writes, or sends down, to know your wishes.` : heirWith() ? `Edmund writes, under the same cover, the question that he has been two days in asking.` : `Edmund comes to the book-room with the question that he has been two days in asking.`}

“${far ? 'Edmund said before he went that it was to be as his father pleased. I had rather it were not ' + sonNames()[2] + ', sir, though my own ' + brideKin() + ' has asked it.' : 'What is he to be called, sir? ' + brideFirst() + ' says that it is for you to say. Her ' + brideKin() + ' has asked for ' + sonNames()[2] + ', and I had rather it were not.'}”`; },
  choices:[
    {t:() => `Let him be ${sonNames()[0]}, and stand godfather yourself.`, note:'£100', go:() => { fl('edmSon', sonNames()[0]); add({money:-100, family:6, standing:1}); reg('edmund',2,'You stood godfather to his son'); reg('henrietta',1);
      return `He is christened ${sonNames()[0]} ${S.sur}${heirAbroad() ? (frenchWife() ? ' at Verdun, by the Reverend Mr Lee' : BRIDE_AT() === 'Lisbon' ? ' at Lisbon, by the chaplain to the Factory' : ' at Halifax, in St Paul’s church') : `, in the font where you were christened yourself${F('gallDead') ? '' : ', by Dr Gall, who holds him as a man holds a ferret'}`}.

You give a silver mug, with the arms upon it, and lay a hundred pounds in the Funds in his name. The ringers have a barrel; and the tenants, who have for some years been making their own reckoning of the button-maker, drink the child’s health with more meaning than is usual.${heirAbroad() ? '' : `

${hh(`Henrietta has had the cradle down from the attic, in which Edmund lay, and Kitty after him. It wants one rocker.`, `Henrietta comes over from Bath for the day, and stays nine.`)}`}`; }},
    {t:() => `${sonNames()[1]}, as the times are.`, if:() => sonNames()[1] !== sonNames()[0], go:() => { fl('edmSon', sonNames()[1]); add({family:4}); reg('edmund',2);
      return `He is christened ${sonNames()[1]}${sonNames()[1] === 'Horatio' ? `; as were, by the clerk’s register, four other boys in this parish since the year ’98, of whom one is the blacksmith’s` : sonNames()[1] === 'Arthur' ? `; as were, by the clerk’s register, three other boys in this parish since Talavera, of whom one is the blacksmith’s` : `, after his father, there having been an Edmund at Hatherley in every generation since the Restoration but one`}.

${heirFar() || heirWith() ? `Edmund’s letter upon it is seven weeks in coming. “${heirWith() ? 'He is called as you desired, sir' : 'I am told that I have a son, and what he is called'}. I have told ${E() === 'prisoner' ? (F('edmBitche') ? 'the Midshipmen' : 'the club') : at('navy') ? 'the gunroom' : 'the mess'}, who drank him in my wine; and I find that I walk about with my hat on one side.”` : `Edmund carries him the length of the gallery and back, and shows him the portraits; and stops for some time before the one that was the button-maker’s grandfather.`}`; }},
    {t:() => `Let her ${brideKin()} have his ${sonNames()[2]}.`, go:() => { fl('edmSon', sonNames()[2]); add({family:2}); reg('edmund',-1);
      return `You say that ${brideKin() === 'brother' ? 'an uncle' : 'a grandfather'} who has asked ought not to be refused, and that the child will have ${S.sur} to come after it, whatever goes before.

He is christened ${sonNames()[2]} ${S.sur}. ${brideSur() === 'Pott' ? 'Major Pott has it put into the regimental orders.' : brideSur() === 'Houzelle' ? 'Monsieur Houzelle, upon being written to, sends a clock.' : sonNames()[2] === 'Tamworth' && T('soldier') ? 'Colonel Tamworth gives a dinner, and tells Guilford himself, having heard it often enough.' : 'Her ' + brideKin() + ', upon being written to, sends a silver spoon, and asks to be told the weight of the child.'}

The steward enters the name in the estate book, under the heirs of the settlement; and having written it, he looks at it for some time with his head upon one side.`; }}
  ]});

/* Uncommon: a child that the dates will not allow. His wife is five months gone, and he has been fourteen away. edmCuckoo: kept, told, apart, wales. */
const farAway = () => E() === 'prisoner' ? 'prisoner' : at('navy') ? 'navy' : at('army') ? 'army' : '';
ev({ id:'edmCuckoo', from:1803, to:1814, weight:14, hen:false, at:'hall', who:() => 'henrietta', title:'A Matter of Arithmetic',
  cond:() => F('edmundMarried') && !!S.flags.edmWife && !frenchWife() && (S.flags.edmWifeAt === 'hall' || !/Tremain|Harbord/.test(S.flags.edmWife)) && !F('edmundDead') && !!farAway() && !F('navPeaceShip') && S.year - (S.flags.edmWedAt || S.year) >= 2 && (farAway() !== 'prisoner' || S.year - S.flags.edmHeldAt >= 2) && (farAway() !== 'army' || yr(1810, 1813)) && !['navWound', 'navLeave', 'armWound'].some(id => S.seen[id] !== undefined && S.t - S.seen[id] < 6) && !S.peril,
  text:() => { const k = farAway(), hall = S.flags.edmWifeAt === 'hall';
    return `${hh('Henrietta comes into the book-room, and shuts the door, and stands with her back against it.', 'Henrietta has come over from Bath without writing, which she never did before; and she shuts the book-room door, and stands with her back against it.')}

“${brideFirst()} is with child. ${hall ? 'She is five months gone. Mr Ferris says five, and I should have said so without him.' : 'Her ' + (richBride() ? 'father' : 'landlady') + ' has written to me, and not to you. She is five months gone.'}”

You take down Edmund’s letters, which are kept in a drawer in the order of their dates. ${k === 'prisoner' ? `He was taken in the year ${S.flags.edmHeldAt}; and he has been at ${F('edmBitche') ? 'Bitche, inside a rock' : 'Verdun, upon his parole, two leagues from the gates'}, ever since.` : k === 'navy' ? `His ship sailed from Spithead upon the 9th of March in last year; and she has not, by any letter in the bundle, been nearer to England since than ${navRank() >= 2 ? 'Bermuda' : 'the Skaw'}.` : `The regiment embarked upon the 9th of March in last year; and it has not, by any letter in the bundle, been nearer to England since than the Tagus.`}

${k === 'prisoner' ? 'It is ' + inWords(Math.max(2, S.year - S.flags.edmHeldAt)) + ' years.' : 'It is fourteen months.'}

“She has not denied it,” says Henrietta. “She has not said anything${hall ? '. She has counted the linen twice since breakfast' : ', and has written to nobody'}.”`; },
  choices:[
    {t:'Say nothing. The child shall have the name.', go:() => { fl('edmCuckoo', 'kept'); add({family:1}); reg('henrietta',1); reg('edmund',1);
      return `You put the letters back into the drawer, in their order, and turn the key.

The child is a girl. She is entered in the register at Michaelmas as Lucy, daughter of Edmund ${S.sur} and of ${brideFirst()} his wife; and the clerk, who can reckon as well as another man, writes it in his best hand.

Edmund’s letter upon it is five months in coming.

“I am told that I have a daughter, and what she is called. I have looked for some time at the date of your letter, sir, and at the dates of my own; and I find that I had rather have a daughter than be right.”`; }},
    {t:'Write to Edmund, and give him the dates.', go:() => {
      const head = `You write him one side. You give him the two dates, and nothing between them.`;
      if (chance(S.chars.edmund.r >= 1 ? 0.6 : 0.35)) { fl('edmCuckoo', 'told'); add({family:-3}); reg('edmund',1);
        return `${head}

His answer is five months in coming, and is to you only.

“Sir, I can count. I have been away from her the greater part of every year since we were married. I left a girl of four-and-twenty ${S.flags.edmWifeAt === 'hall' ? 'at Hatherley, to count my mother’s linen' : richBride() ? 'in her father’s house, to be asked at breakfast whether she had heard from me' : 'in a lodging at fourteen shillings a week, with a turned coat to look at'}; and I wrote to her, when I wrote, about the weather.

I do not say that I like it. I say that she is my wife, and that I shall come home to her; and I desire that the child may want for nothing until I do.”`; }
      fl('edmCuckoo', 'apart'); add({family:-8, standing:-2}); reg('edmund',-1);
      return `${head}

His answer is five months in coming, and has been opened upon the road.

“Sir, I can count; and so by this time can ${farAway() === 'navy' ? 'the gunroom' : farAway() === 'army' ? 'the mess' : 'the Commandant’s clerk'}. I desire that she may have sixty pounds a year, to be paid by ${(farAway() === 'prisoner' ? wasIn() : farAway()) === 'navy' ? 'my agent' : 'Mr Cox'} out of mine, and her ${brideKin()}’s house; and that I may not be written to upon this subject again.”

${S.flags.edmWifeAt === 'hall' ? 'She goes upon the Thursday. ' + hh('Henrietta sees her into the chaise, and puts in after her, at the last, the cradle with one rocker.', 'Henrietta goes with her as far as Reading.') : 'Her ' + brideKin() + ' comes for her upon the Thursday. ' + hh('Henrietta, who was not asked, sends down to ' + BRIDE_AT() + ' by the carrier the cradle with one rocker.', 'Henrietta writes to her from Gay Street, and is not answered.')}`; }},
    {t:'Send her into Wales to lie in, and tell nobody.', note:'£120', go:() => { const hall = S.flags.edmWifeAt === 'hall'; fl('edmCuckoo', 'wales'); fl('edmWifeAt', 'hall'); add({money:-120, family:-3}); reg('henrietta',-1);
      return `${hall ? 'Mrs Edmund goes to Tenby in October, for her chest, and Henrietta with her, who will trust it to nobody else.' : 'Henrietta goes down to ' + BRIDE_AT() + ' herself, and has her away to Tenby in October, for her chest.'}

They are back before Lady Day${hall ? '. Mrs Edmund' : '; and it is to Hatherley that they come. Mrs Edmund'} is thinner; she has left off the canary-coloured gown; and upon the first Sunday she walks to church between you both, and stays for the Sacrament.

There is a farmer’s wife at Manorbier who has twelve pounds a year from Tidmarsh’s, paid upon the 25th of March, and entered in your account under “Sundries.” Edmund’s letters ask after his wife’s health, which he hears has been indifferent; and she answers them herself.`; }}
  ]});

/* The lady who was forbidden, kept apart (edmForbade) from the last lady written of (edmJilt); an old save has only the second. */
const jilted = () => S.flags.edmForbade || S.flags.edmJilt;
ev({ id:'edmAsksAgain', say:noHead, follow:true, at:'hall', who:() => 'edmund', cond:() => !F('edmundMarried') && !F('edmundDead') && E() !== 'prisoner' && !!S.flags.edmJilt && !/Houzelle/.test(S.flags.edmJilt) && (at('navy', 'army') || !/Tremain|Harbord/.test(jilted())), title:'He Asks a Second Time',
  text:() => `${edmAway() ? 'Edmund writes; and it is a letter with no news in it.' : 'Edmund does not come to the book-room. He writes, from his own room, and sends it down by the footman.'}

“My dear Father, It is two years since you told me that it would not do, and I have obeyed you for the whole of them.

${jilted()} has had in that time two offers, of which one was from a man with a carriage; and she has refused them both, and has never told me so. I had it from her ${/Tamworth|Loveday|Hallett/.test(jilted()) ? 'brother' : 'father'}.

I am ${edmYears()}. I do not want your consent, sir, and I have never pretended to her that I did. I ask for it a second time, because I should like my wife to come into Hatherley by the front door.”`,
  choices:[
    {t:'Give it, and three hundred pounds with it.', note:'£300', go:() => { const out = /Tremain|Harbord/.test(jilted()); wed(jilted(),!at('navy', 'army')); add({money:-300, family:6}); reg('edmund',3,'You gave your consent the second time of asking'); reg('henrietta',1);
      return `You write that two years are a longer courtship than your own was, and that she has earned the front door.

${out ? `They are married within the month, at ${BRIDE_AT()}. She writes to Henrietta upon her wedding day, four sides, of which three are questions; and the last of them is, whether it is true that Edmund would eat nothing but crusts until he was seven.

${hh('Henrietta answers, by the next packet, that it was nine.', 'Henrietta answers from Gay Street, by the next packet, that it was nine.')}` : `They are married within the month. She comes to Hatherley upon her wedding journey, for three days; walks through the hall without once looking up at the ceiling; and at dinner asks Henrietta, across you, whether it is true that Edmund would eat nothing but crusts until he was seven.

${hh('Henrietta tells her that it was nine.', 'Henrietta, who has come from Bath to look at her, says that it was nine.')}`}`; }},
    {t:'Give it, and nothing else.', go:() => { wed(jilted(),!at('navy', 'army')); add({family:2}); reg('edmund',1);
      return `You write six lines. He has your consent; and upon the subject of money you say nothing, in a manner that cannot be mistaken.

They are married within the month, upon his pay, and what she has.

She writes to Henrietta as “My dear Madam”, and to you not at all; and it is some time before either of them asks you for anything.`; }},
    {t:'Refuse it again.', go:() => { wed(jilted(),!at('navy', 'army')); add({family:-7}); reg('edmund',-4,'He married without your consent'); reg('henrietta',-2,'You refused Edmund’s wife twice');
      return `You write that what would not do two years ago will not do now.

His answer comes within the week, and is five lines long.

“Sir, I was married upon Tuesday, by licence. My wife desires her duty to my mother. We shall not trouble you at Hatherley; and when you are pleased to send for us, we shall come by whichever door is open.”

${hh('Henrietta orders the carriage for the Thursday, and does not say where she is going.', 'Henrietta writes from Gay Street, that she has sent them her own mother’s tea-spoons.')}`; }}
  ]});

/* ================= The Navy's 1815 ================= */

const navyMan = () => !F('edmundDead') && ((E() === 'navy' && !F('navPeaceShip')) || (E() === 'home' && S.flags.edmWas === 'navy' && S.flags.edmWasHow !== 'early'));
ev({ id:'navBoney', weight:150, hen:false, at:'hall', who:() => 'edmund', from:1815, to:1815, cond:() => navyMan() && S.season >= 2, title:'Bonaparte in the Sound',
  text:() => E() === 'navy' ? `Edmund writes from Plymouth, upon a sheet that has been wet.

“My dear Father, I have a guard-boat, and Bonaparte. He is in the Bellerophon, two cables from where I sit; Captain Maitland took him off Rochefort upon the 15th, in his cocked hat, with a suite of fifty, and brought him here. My orders are to keep a cable’s length of clear water about the ship, and I keep it with a boat-hook. There were upon the Sound this afternoon, by my own count, nine hundred boats, with a band of music in one of them.

He comes to the gangway at about six. I have been ${inWords(S.year - 1796)} years looking for that man’s ships, and I have now seen him four times, for ten minutes together.

It is said that he is for St Helena, and that the Northumberland is fitting to carry him. If you would see him, come by Friday. I can put you within fifty yards; and the Port Admiral’s lady has not been within two hundred.”

${hh(`Henrietta asks what one wears.`, `By the same post Henrietta writes from Gay Street, that she has taken four places in the Exeter coach, and is that enough.`)}` : `Edmund comes in to breakfast with the Courier in his hand, and does not sit down.

“He is in Plymouth Sound, sir, in the Bellerophon. Maitland took him off Rochefort on the 15th. I was ${inWords(Math.max(2, (S.flags.edmHeldAt || S.flags.edmHomeAt || 1814) - 1796))} years looking for that man’s ships, and I never saw him.”

By the newspaper there are a thousand boats about the Bellerophon every afternoon. The watermen of Plymouth ask what they please; the guard-boats keep the crowd off with boat-hooks; and at six o’clock the General shows himself at the gangway.

It is said that he is for St Helena, and that the Northumberland is fitting to carry him.

${hh(`Henrietta asks what one wears.`, `By the same post Henrietta writes from Gay Street, that she has taken four places in the Exeter coach, and is that enough.`)}`,
  choices:[
    {t:'Go down to Plymouth, all of you.', note:'£30', go:() => { add({money:-30, family:4, standing:2}); reg('edmund',1); reg('henrietta',1);
      return `You are three days upon the road, and sleep at Plymouth four in a room. A waterman, who has by his own account made in one week what he made in the whole of the war, asks eleven guineas for the afternoon, and has them.

At six he comes to the gangway: a short man in a green coat with a red collar, white breeches, and a small cocked hat, who stands for ten minutes looking at the shore through a glass. Every hat upon the water comes off. Yours is in your hand before you know that you have moved it${hh('; and Henrietta, who came down meaning to be severe, has got up in the boat to see', '')}.

${E() === 'navy' ? 'Edmund, in the guard-boat, has his back to the ship, as his orders are, and is pushing off a wherry full of clergymen.' : 'Edmund keeps his own on. He has his hands upon his knees, and does not once take his eyes from the gangway.'}

“He is a stout man, sir,” he says, when the boats are pulling in. “I had supposed, from the trouble, that he was tall.”`; }},
    {t:'Go off in your own blue coat, and be let through the guard-boats.', note:'£30', if:() => T('captain'), go:() => { add({money:-30, family:3, standing:3}); reg('edmund',2,'You took him within twenty yards of Bonaparte');
      return `The old coat still meets, with the lowest button left undone. The officer of the guard-boat${E() === 'navy' ? ', who is your son,' : ''} tosses his oars to it; and your waterman, who had asked eleven guineas, pulls through the line for five.

You lie for a quarter of an hour within twenty yards of the Bellerophon’s gangway. He comes to it at six, in a green coat, with a glass; and you observe that he stands with his feet apart, as a man does who has learnt to, and that he looks a long while at the two-deckers in Hamoaze, and hardly at the people.

${E() === 'navy' ? '' : 'Edmund sits in the stern sheets with his hat upon his knee. '}Captain Maitland, coming to the side, sees the coat, and touches his hat to it. The General turns his glass upon you for as long as a man might count five, and then upon a boat-load of ladies from Tavistock.`; }},
    {t:() => E() === 'navy' ? 'Stay, and have it from his letters.' : 'Let Edmund go down, and tell you of it.', go:() => { add({family:1}); reg('edmund',1);
      return E() === 'navy' ? `You write that the wheat is cutting, and that he is to look for you.

His next is dated the 7th of August. “He is gone. They shifted him into the Northumberland off the Start, in a swell, and she sailed the same evening. I had the boat under her quarter, and saw him go up the side: he took it slowly, and did not look behind him. The Sound is empty. A waterman has asked me this morning whether there is any other person coming.”` : `He goes down outside the Exeter mail, and is nine days away.

“I saw him three times, sir. He comes to the gangway and looks at England through a glass, and England looks at him. A man in the next boat to mine had brought his children, and held them up.”

He turns his cup round in the saucer.

“I had thought that I should hate him. I found that I was counting his guns. She is a seventy-four, and an old one; we might have had her in forty minutes.”`; }}
  ]});

/* ================= The Church ================= */

ev({ id:'chStipend', say:'', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1800, to:1802, cond:() => edmServes('church') && !F('edmundVicar'), title:'Fifty Pounds a Year',
  text:() => `Edmund writes from Hampshire, and has ruled a line down the middle of the second side.

“My dear Father, I am a Priest since Trinity Sunday, and have a sum to lay before you. My stipend is fifty pounds. The lodging over the wheelwright’s is twelve; the pony eats fourteen; the washerwoman has four; and I gave nine last winter, in coals and flannel, to people who had neither. There remain eleven pounds for meat, candles, a coat, and the tax upon the pony.

By the Act the Bishop may order a curate seventy-five. I have only to complain to him of the Rector. The Rector’s agent tells me, as a friend, that the last curate who complained was thanked for it; and had six weeks’ notice; and is now usher in a school at Andover.

Farmer Twitchen has two boys whom he would send me for their Latin, at eight guineas each, and he knows of four more. I had not thought to be a schoolmaster. But neither had I thought to be hungry.”`,
  choices:[
    {t:'Allow him fifty pounds a year of your own.', note:'£50 a year', go:() => { fl('edmAllowance'); add({family:2}); reg('edmund',2,'You doubled his stipend out of your own pocket'); reg('henrietta',1);
      return `You write to Tidmarsh to pay him fifty pounds upon every Lady Day, until he has a living; and to Edmund you write that a clergyman ought to be able to ask a farmer to dinner.

His answer is a fortnight in coming, there being so much to tell. He has bought a coat. He has had Farmer Twitchen to a leg of mutton, and Mrs Twitchen; and he has paid the wheelwright up to Christmas, upon which the wheelwright, without a word said, sent up his own arm-chair.`; }},
    {t:'Tell him to lay it before the Bishop.', go:() => {
      if (chance(0.5)) { add({standing:1}); reg('edmund',2,'The Bishop ordered him seventy-five pounds');
        return `He writes to Farnham Castle; and the Bishop’s secretary answers within the month, that his Lordship has been pleased to assign the Curate a stipend of seventy-five pounds, to be paid by the Rector quarterly.

The Rector pays it. He writes from Bath, besides, to hope that Mr\u00a0${S.sur} finds the air of the parish agree with him; and Edmund, who has read the letter four times over for the notice in it, can find none.`; }
      reg('edmund',-1,'Turned out of his curacy for complaining to the Bishop');
      return `He writes to Farnham Castle; and the Bishop’s secretary answers within the month, that his Lordship has been pleased to assign the Curate a stipend of seventy-five pounds.

The Rector’s answer comes by the same post. It thanks Mr\u00a0${S.sur} for his zeal, and gives him six weeks.

He finds another cure before the six weeks are out, eleven miles off, at fifty pounds; with two churches to it, as before, and a longer ride between them.`; }},
    {t:'Tell him to take the boys.', go:() => { reg('edmund',-1,'You made a schoolmaster of him');
      return `You write that Dr Johnson kept a school, and that no gentleman was ever the worse for teaching another man’s sons their accidence.

By Michaelmas he has six of them, at eight guineas, upon two forms in the wheelwright’s loft, and hears their Latin grammar before he has breakfasted.

“Twitchen major,” he writes, “has construed three lines of Cæsar. Twitchen minor has eaten the cover.”`; }}
  ]});

ev({ id:'chPresentation', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1803, to:1806, cond:() => edmServes('church') && !F('edmundVicar'), title:'The Next Presentation',
  text:() => `Mr Spurling walks out from Wyvern with the Morning Chronicle under his arm, folded small; and he lays it upon your desk, with his thumb to the place.

NEXT PRESENTATION. To be SOLD by Private Contract, the Next Presentation to the RECTORY of UPTON MONACHORUM, in the County of Wilts; the Tithes compounded for at £410 per Annum; with a good Parsonage House, Coach-house, and 40 Acres of Glebe. The present Incumbent is in his 77th Year. Apply (if by Letter, post paid) to Messrs. Tooke and Burley, Gray’s Inn. None but Principals will be treated with.

“Fourteen hundred, sir. I have been to Gray’s Inn. They began at two thousand, upon the Rector’s gout; but as I had sent my clerk down to Upton beforehand, who saw the Rector go round his glebe upon a cob, and take a gate, they came to fourteen.”

“Is it lawful, Spurling?”

“As lawful as buying a horse, sir, provided the old gentleman is alive upon the day we sign. The day after he dies it is simony.”${F('gallDead') ? '' : `

Dr Gall, whose living will cost you nothing whenever he is pleased to leave it, was seen on Sunday to carve for eleven.`}`,
  choices:[
    {t:'Buy it.', note:'£1,400', go:() => { fl('chBought'); fl('chBoughtAt', S.year); add({money:-1400}); reg('edmund',2,'You bought him the next turn of a living'); later('chInduction', 8 + Math.floor(Math.random() * 13));
      return `The deed is signed at Gray’s Inn upon a Tuesday; the Rector of Upton having been certified alive upon the Monday by Spurling’s clerk, who saw him at an upper window in his nightcap, shaking a mat.

Edmund writes that he is obliged to you beyond anything he knows how to say.

“I find that I now read the Deaths in the Salisbury Journal before the Preferments; and on Sunday I preached upon the tenth commandment, and looked at nobody. Pray do not tell my mother what it cost.”`; }},
    {t:'Sound Dr Gall. He might resign Hatherley for less.', if:() => !F('gallDead'), go:() => { add({standing:-2}); reg('gall',-3,'You offered him money for his pulpit'); reg('edmund',-1);
      return `You put it to the Doctor after dinner, with the port between you, as a matter of convenience upon both sides.

He rises. “Thy money perish with thee, because thou hast thought that the gift of God may be purchased with money. The Acts, sir; the eighth chapter, and the twentieth verse.” He does not finish his glass.

On Sunday he gives out the same text from the pulpit, and preaches upon Simon Magus for fifty minutes, turned a little towards the Hall pew; and half the congregation, who do not know who Simon Magus was, have learnt by Monday who he is.`; }},
    {t:() => F('gallDead') ? 'Decline it. He must wait his turn.' : 'Decline it. Hatherley will come to him for nothing.', go:() => { reg('edmund',-1);
      return `“It is fourteen hundred pounds, Spurling, laid upon an old man’s cob.”

“It is, sir.” He folds the Chronicle smaller than before.

The presentation is sold within the month to a gentleman in the City, for his nephew. Edmund, to whom Spurling had written of it beforehand, sends you eight lines upon the weather in Hampshire, and the state of his pig.`; }}
  ]});

const uptonAge = () => inWords(76 + S.year - flag('chBoughtAt', S.year - 3));
ev({ id:'chInduction', follow:true, hen:false, at:'hall', who:() => 'edmund', cond:() => edmServes('church') && F('chBought'), title:'The Rector of Upton Is Dead',
  text:() => { fl('edmRector');
    return `Spurling’s clerk comes by express from Salisbury: the Rector of Upton Monachorum died on Tuesday, aged ${uptonAge()}, having taken the whole duty upon the Sunday before, and afterwards walked his glebe.

You present Edmund under your own hand and seal, and the Bishop institutes him; and three weeks afterwards you stand in the porch at Upton, among his new parishioners, to see him inducted. The Archdeacon lays Edmund’s hand upon the ring of the church door. Edmund goes in by himself, and tolls the bell.

He tolls it three times, and comes out.

There is a silence in the porch; and then an old woman behind you tells her neighbour, and the Archdeacon tells you, what all Wiltshire knows, and the new Rector did not: that as many strokes as a parson tolls at his induction, so many years will he stay.

${F('edmundVicar') ? `He has Hatherley already, and will not leave it. Upton, therefore, must have a curate; and it is Edmund who must say what a curate is worth.` : `At the parsonage that evening the churchwarden waits upon him, with the farmers’ compliments. The tithe was compounded for at four hundred and ten pounds in the year ’90, when wheat was at six shillings the bushel; a valuer out of Devizes now puts it at six hundred and thirty; and the farmers desire to know which it is to be.`}

“What would you do, sir?”`; },
  choices:[
    {t:'Seventy-five pounds, and the parsonage to live in.', if:() => F('edmundVicar'), go:() => { fl('chCurate', 75); add({standing:1}); reg('edmund',2);
      return `“You lived upon fifty. Give him seventy-five, and the house.”

He does. The curate is a Mr Venables, of five-and-forty, who has served nine parishes for nine Rectors, and comes to Upton with a wife, six children, and a cart.

Mrs Venables writes to Edmund at Christmas. They have had a fire in two rooms at once; and her husband desires her to say that he has left off taking pupils.`; }},
    {t:'Fifty pounds. It is what curates are paid.', if:() => F('edmundVicar'), go:() => { fl('chCurate', 50); reg('edmund',-1,'You had him pay his curate what he was paid himself');
      return `“Fifty. It is the rate; and you lived upon it.”

“I did, sir.”

The curate is a Mr Venables, of five-and-forty, with a wife and six children; who takes the fifty pounds, thanks the Rector for it, and by Lady Day has eleven farmers’ sons upon forms in the parsonage kitchen.

Edmund rides over once a quarter to preach; and upon those Sundays, he says, Mr Venables holds his stirrup.`; }},
    {t:'Take the six hundred and thirty. It is the value.', if:() => !F('edmundVicar'), go:() => { fl('chTithe','full'); add({money:200}); reg('edmund',1);
      return `“It is the value of the thing; and you have been eleven years a curate.”

The farmers meet upon it at the Plough, and sign in three weeks; the churchwarden observing, as he signs, that the late Rector was a gentleman.

At Michaelmas Edmund sends you a draft for two hundred pounds, towards the fourteen; and he has bought himself a cob that will take a gate.`; }},
    {t:'Let the four hundred and ten stand.', if:() => !F('edmundVicar'), go:() => { fl('chTithe','old'); add({family:2}); reg('edmund',2,'You told him to leave the tithe as he found it');
      return `“You can live upon four hundred and ten; and they have had a dear loaf as well as you.”

He tells the churchwarden so upon the doorstep. The churchwarden puts on his hat, takes it off again, and goes away up the street at a pace; and before Edmund has done his supper the ringers are in the tower.

They ring until eleven. In the morning there is a goose upon the parsonage step, picked, and a sack of seed oats, with nobody’s name to either.`; }},
    {t:'Tell him that it is his parish.', go:() => { reg('edmund',1);
      return `“It is your parish, Edmund.”

He looks at you for a moment, and then at the ${F('edmundVicar') ? 'Archdeacon, who is being helped into his gig' : 'churchwarden, who is turning his hat'}.

“So it is, sir,” he says; and he does not tell you, then or afterwards, what he settled.`; }}
  ]});

/* Letters from Upton, for a Rector who is not Vicar of Hatherley; and the old letters kept to the rank that wrote them. */
EDMUND.push(
  {id:'edmund-upton-glebe', kind:'news', w:() => at('church') && F('edmRector'), x:() => `“My dear Father, I have forty acres of glebe at Upton, and I farm them. The barley is in the ground. The late Rector’s man tells me every morning how the late Rector did a thing, and I do it so; except the pigs, about which the late Rector was mistaken. Pray send me word what you gave for your Swedish turnip seed, and whether Hartopp still drills at nine inches. I preach at eleven, and at three.”`},
  {id:'edmund-upton-rooks', kind:'news', w:() => at('church') && F('edmRector'), x:() => `“My dear Father, There are rooks in the parsonage elms at Upton, as there are at home; and a pew in the church with a door to it, that belongs to nobody, since the family died out in the year ’61. I have put the singers into it. They had a bassoon and two clarionets in the gallery, and the bassoon could not see the clerk. Twenty-three took the Sacrament at Easter, where the late Rector had nine.”`},
  {id:'edmund-upton-audit', kind:'news', w:() => at('church') && F('edmRector'), x:() => `“My dear Father, I held my tithe audit on Tuesday at the Plough, and gave the farmers a dinner, as you give yours: a round of beef, two geese, and punch. They paid to a man. One of them proposed my health; and another, who had drunk it twice already, told me across the table that I was the first parson of Upton he had ever seen eat. I sat until nine, and walked home.”`});
const gate = (id, fn) => { const p = EDMUND.find(x => x.id === id); if (p) { const w0 = p.w; p.w = () => w0() && fn(); } };
['edmund-curacy', 'edmund-burials', 'edmund-tithepig', 'edmund-pressed', 'edmund-waiting', 'edmund-pony', 'edmund-miss-church'].forEach(id => gate(id, () => !F('edmRector')));
['edmund-paidoff', 'edmund-outfit', 'edmund-tetuan'].forEach(id => gate(id, () => navRank() >= 1));
gate('edmund-skaw', () => navRank() === 1 && S.flags.navCmdrAt === undefined);
gate('edmund-sandyhook', () => navRank() === 2 && S.flags.navCmdrAt === undefined);
gate('edmund-java', () => navRank() === 2);
gate('edmund-kit', () => armRank() === 2);

/* If he is killed married. edmWidow: hall, funds, board. */
const widowHere = () => S.flags.edmWifeAt === 'hall' || !/Pott|Hallett|Tremain|Harbord/.test(S.flags.edmWife || '');
ev({ id:'edmWidow', weight:300, hen:false, at:'hall', who:() => null, cut:() => S.flags.edmSon ? 'edmWidow' : 'edmWidow-alone', title:'Mrs Edmund in Black',
  cond:() => F('edmundDead') && !!S.flags.edmWife && !S.flags.edmWidow && S.flags.edmCuckoo !== 'apart',
  text:() => { const son = S.flags.edmSon, navy = E() === 'navy', served = navy || E() === 'army';
    return `${widowHere() ? `Mrs Edmund has not come down to breakfast since the news. Upon the ninth morning she comes, in black that was made at Reading in two days; and she lays a paper beside your plate.` : `A hack chaise from ${/Halifax|Lisbon/.test(BRIDE_AT()) ? 'Falmouth' : BRIDE_AT()} sets down at the door a small person in black, with one trunk${son ? ', and a nurse who carries the boy' : ''}. She is shown in to you at breakfast; and before she has sat down, she lays a paper beside your plate.`}

It is an account, in the small upright hand.

“What I have. ${served ? `The pension of a ${navy ? (navRank() >= 2 ? 'Commander' : 'Lieutenant') : F('major') ? 'Major' : 'Captain'}’s widow, if the Board allows it, which ${navy ? 'his agent' : 'Mr Cox'} says is commonly done within nine months. His arrears of pay, thirty-one pounds. His sword, which ${navy ? 'the ship' : 'the regiment'} has sent to me, and which I shall not sell.` : `His watch. His books, which are chiefly upon farming, and have his name in them. Four-and-twenty pounds, being what was left of his quarter’s allowance.`} ${richBride() ? 'My father’s house, where I may be a daughter again.' : 'Eleven pounds in the Savings Bank.'}

What I have not. Any claim upon Hatherley; there being no jointure in the settlement, as I have been told twice by the attorney, and once by his clerk.”

${son ? `Under the account there is one line more. “${son} is the heir. I understand that an heir is commonly brought up upon the land, and that his mother is not always asked.”` : `She has ruled a line under it, and written nothing below the line.`}

${hh('Henrietta, who has not spoken at table these nine days, says that the girl folds a paper as Edmund did.', 'Henrietta’s letter from Gay Street is upon paper with a black edge an inch deep; and it asks only where the girl is to go.')}`; },
  choices:[
    {t:'Keep her at Hatherley, as a daughter of the house.', go:() => { const son = S.flags.edmSon; fl('edmWidow', 'hall'); fl('edmWifeAt', 'hall'); add({family:6}); reg('henrietta',1,'You kept Edmund’s widow at the Hall');
      return `You tell her that there is no jointure because nobody thought of one, and that the blue room is hers for as long as there is a roof over it.

She says, “Thank you, sir,” and asks for the key of the linen-press.

${son ? `At Michaelmas ${son} is carried round the farms before the steward, upon the cob; and the tenants take off their hats to a person who cannot yet say what they are.` : `Mr Josiah ${S.sur} of Birmingham, when he comes to look at the chimneys, is shown them by her. He is told which of them smoke, and in what winds; and he learns besides that she is four-and-twenty, that her health is excellent, and that she does not intend to remove.`}`; }},
    {t:'Lay five hundred pounds in the Funds in her name.', note:'£500', go:() => { const son = S.flags.edmSon; fl('edmWidow', 'funds'); add({money:-500, family:3});
      return `The stock is bought in her name, and the receipt is put into her hand. She reads it through to the broker’s signature, and enters it in her account, under “What I have.”

She goes to her ${brideKin()}’s upon the Thursday.

${son ? `The boy goes with her. By a paper which she drew, and you signed, he is to be at Hatherley for the month of August in every year; and upon the first of August he is at the lodge gate by nine in the morning.` : `She writes at Christmas, four sides; and one of the four is the price of wheat.`}`; }},
    {t:'Tell her that the Board will provide.', go:() => { const son = S.flags.edmSon; fl('edmWidow', 'board'); add({family:-7}); reg('henrietta',-2,'You sent Edmund’s widow away with nothing');
      return `You say that a pension is what the country gives for the purpose, and that Hatherley was no party to the marriage.

She folds the account in four, and puts it into her pocket. She goes by the Reading coach upon the Thursday.

${son ? `The boy goes with her. He is the heir of Hatherley, and he is brought up in another man’s house; and what he is told there of his grandfather, you will not know until he is of an age to write.` : `${hh('Henrietta sends Edmund’s watch after her, and does not tell you.', 'Henrietta has her to Gay Street for the winter, and does not tell you.')}`}`; }}
  ]});

/* ================= The princes =================
   The Duke of Clarence for a son at sea, the Duke of York for one in the Army, the Queen at Windsor for one in orders.
   Each reads what the squire has done: his own service, the petition of 1807, the bond, the bread at Windsor, the Member's seat, Mr Robinson at the farm, Mr Fox's dinner.
   Flags: clarenceMan, clarenceReview, yorkMan, yorkPug, chRoyal. A prince's man has one more of interest in his own service. */
const dukeKnows = () => T('captain') ? 'captain' : F('signedPetition') ? 'saint' : F('princeLoan') ? 'bond' : F('royalPlain') ? 'bread' : '';

ev({ id:'navClarence', say:'', weight:30, hen:false, at:'hall', who:() => 'edmund', from:1799, to:1801, cond:() => edmServes('navy') && navRank() <= 1 && !S.peril && !F('clarenceSeen') && royalLot('navClarence'), title:'Nineteen to Dinner at Bushy',
  text:() => { const k = dukeKnows();
    return `Edmund writes from Deptford, where the Thetis is in the hands of the Dock-yard; and the letter has been written at two sittings, with two pens.

“My dear Father, I have dined with a King’s son, and I set it down before I forget which of the things he said twice.

Captain Holloway was a Midshipman in the Pegasus when His Royal Highness the Duke of Clarence had her; and being bidden to Bushy for the Thursday, he took me with him to carry his cloak. We sat down nineteen. Mrs Jordan was at the foot of the table. Between her and the Duke there were ${inWords([1794, 1795, 1796, 1798, 1799, 1801, 1802, 1803, 1805, 1807].filter(y => y < S.year).length)} children of all sizes, who are called FitzClarence, and who called for whatever they wanted.

The Duke talked from the soup until the candles. He has been ${inWords(S.year - 1790)} years ashore, and has asked the Board for a ship in every one of them. He told us how he gave away the bride when Lord Nelson was married at Nevis; and with the port he told us again. He damned the Admiralty, Mr Wilberforce, and a footman, in that order.

${k === 'captain' ? `Upon hearing my name he struck the table. ‘${S.sur}! There was ${aSur()} upon the Leeward Islands station in the year ’87, who would not lend me his barge.’ I said that I believed it was the same; and he drank your health, and said that you were in the right of it, for he would have stove her.` : k === 'saint' ? `Upon hearing that I came out of Berkshire, he asked whether my father were one of the saints who have ruined the West Indies with a petition. I said that you had signed one. He looked at me for as long as it takes to reef a topsail; and then he desired that I would take wine with him, for I had not lied to him, which was more than the Board could say in ${inWords(S.year - 1790)} years.` : k === 'bond' ? `Upon hearing my name he laid down his knife. ‘${S.sur}? My brother Wales has had money of ${aSur()}. I wish to God that I knew how he does it.’ Mrs Jordan said, ‘William’; and he took up his knife again.` : k === 'bread' ? `Upon hearing my name he said that the King had spoken at Windsor of a Berkshire squire, who told him to his face what a loaf costs; and that he supposed there could not be two such in one county.` : `He asked my name, and my ship, and how long I had been a Lieutenant; and he wrote down the answers with a pencil upon his wristband.`}

When we took leave he held me by a button. He is to have his flag afloat before he dies, he says, and will want young men about him who have smelt powder; and if my father would write him a line, he should know that I was in earnest.

Captain Holloway said in the chaise, ‘He has said that to forty. He has remembered three.’”`; },
  choices:[
    {t:'Write to the Duke, and send a haunch with the letter.', note:'£4', go:() => { fl('clarenceSeen'); add({money:-4});
      if (chance(Math.min(0.85, 0.35 + 0.1 * interest()))) { fl('clarenceMan'); reg('edmund',1,'You wrote to the Duke of Clarence for him');
        return `You write one side, and the keeper kills a buck.

The answer is in the Duke’s own hand. It is four sides without a stop; it thanks you for the venison in the first line, and comes by way of Lord Nelson’s wedding, the state of the Dock-yards, and a Mr Pitcairn who made him a pair of boots at Halifax in the year ’86, to the last line; which is, that your boy is upon his list, Sir, and by God there he stays.`; }
      return `You write one side, and the keeper kills a buck.

The answer is from a Mr Barton, at Bushy, in a clerk’s hand. He is commanded by His Royal Highness to acknowledge the receipt of a haunch of venison, which arrived in good condition; and he has the honour to be.`; }},
    {t:'Write to him as one who was upon the Leeward Islands station.', if:() => T('captain'), go:() => { fl('clarenceSeen'); fl('clarenceMan'); add({standing:1}); reg('edmund',2,'You wrote to the Duke of Clarence as an old shipmate');
      return `You write that the barge was a new one, and that His Royal Highness was at that time two-and-twenty; and that you have a son who is worth more than the barge was.

The answer comes within the week, in his own hand, and upon six sides. He remembers the barge. He remembers her coxswain, a man named Hake, with one ear; and he says that she was green. She was white.

Your boy, he ends, is upon his list; and when he has a flag, the boy shall have the barge of his flag-ship, and nobody shall ask the loan of her.`; }},
    {t:'Write, and tell him why you signed.', if:() => F('signedPetition') && !T('captain'), go:() => { fl('clarenceSeen'); fl('clarenceMan'); add({goodwill:1}); reg('edmund',1); if (S.chars.thorne) reg('thorne',1);
      return `You write two sides upon the Trade, and you soften nothing.

He answers with eight. He was at Jamaica a Midshipman; he saw the negroes dance of a Sunday, and never saw happier men; Mr Wilberforce was never out of Yorkshire, but to go to Bath; and a man who will tell a King’s son to his face that he is wrong, is the father that he would choose for an officer.

He will not convince you, he says, nor you him; and your boy is upon his list.`; }},
    {t:'Tell Edmund that a Prince without a ship can give nobody one.', go:() => { fl('clarenceSeen'); reg('edmund',-1);
      return `You write that an Admiral who has been so long ashore has nothing in his gift but dinners; and that the way to a Commander’s commission lies through Captain Holloway’s good word, and the enemy.

“Captain Holloway said the same, sir, in seven words. I shall keep my button.”`; }}
  ]});

ev({ id:'navReview', say:noHead, fixed:'1814-0', hen:false, at:'hall', who:() => 'edmund', cond:() => edmServes('navy') && F('clarenceMan') && !S.peril && S.season <= 1 && !F('navPeaceShip'), title:'The Union at the Main',
  text:() => { const r = navRank();
    return `Edmund writes from Portsmouth, upon the back of a printed order.

“My dear Father, He has remembered. A note came on board yesterday without a stop in it, by which I am desired to attend His Royal Highness the Admiral of the Fleet in the Impregnable, when the Emperor of Russia and the King of Prussia are shown the ships at Spithead. ${r >= 2 ? 'The Port-Admiral says that I had better go' : 'My Captain says that I had better go'}; for it is the first order that the Duke has been in a way to give since the year ’90.

I was aboard of her this morning. He was upon the quarter-deck in a round hat, instructing the Master in the trim of the yards; and the Master heard him with the greatest respect, and altered nothing. He put his arm through mine before the whole watch, called me ${T('captain') ? 'the son of the man with the barge' : F('signedPetition') ? 'his honest saint’s boy' : 'his Berkshire ' + NAVY_RANK[r]}, and asked whether I had a full-dress coat; for there are to be two crowned heads and Marshal Blücher, and he will not have them think that we are paid as we are.

I have a full-dress coat. It was made at ${r >= 2 ? 'Halifax' : 'Portsmouth' + (F('navWound') ? ', and it has been let out since Haslar' : '')}, and has been six years in a chest with the charts. The tailor upon the Hard asks forty guineas for a new one with the hat; and he asks for them before he will cut.”`; },
  choices:[
    {t:'Send the forty guineas, and go down to see it.', note:'£70', go:() => { fl('clarenceReview'); later('navOrder', 1); add({money:-70, standing:3, family:4}); reg('edmund',2,'You came to Spithead to see him stand behind the Duke');
      return `You have a window at Southsea for nine guineas, and a boat for three${hh('; and Henrietta has the glass', '')}.

The Emperor goes off at eleven in the Duke’s barge; and the whole line, from the Impregnable to the last brig, fires together, so that for a quarter of an hour there is no sea to be seen. When the smoke lifts, there is upon her poop a stout figure, pointing; two taller ones, who look where he points; and behind the three, with a telescope under his arm that is not his own, Edmund.

He tells you at supper what was said. The King of Prussia asked how many guns she carried. His Royal Highness told him; and he then told him how Lord Nelson was married.`; }},
    {t:'Send the forty guineas, and stay at Hatherley.', note:'£42', go:() => { fl('clarenceReview'); later('navOrder', 1); add({money:-42, standing:2, family:1}); reg('edmund',1);
      return `The coat is made in four days; and you have the rest by letter.

“I carried his telescope, sir, from eleven until five. The Emperor is a tall, fair man, who bows to the seamen. Marshal Blücher was given grog at the fore-hatch, and asked for it again. The King of Prussia inquired what she carried; and the Duke told him, and went from that to Lord Nelson’s wedding, the King saying ‘So’ wherever there was room.

At the last the Duke named me to the Emperor, as an officer whom the Board had used infamously. I do not know that it has. The Emperor shook me by the hand.”`; }},
    {t:'Tell him to go in the coat that he has.', go:() => { fl('clarenceReview'); fl('reviewCoat'); later('navOrder', 1); add({standing:1}); reg('edmund',1);
      return `You write that the Emperor of Russia may see a new coat upon any tailor’s son in Petersburgh.

“I went in the old one, sir. The Duke looked at it; and at the ${F('navWound') && navRank() < 2 ? 'darn in the skirt, which the splinter made' : 'left cuff, which was scorched at a gun'}; and he asked where I got that. I told him. He put me at his right hand for the whole of the day, and said to the Emperor in a voice that was heard in the waist, ‘That, sir, is what the service wears when it is at work.’

Marshal Blücher desired to buy the coat.”`; }}
  ]});

/* The Emperor's cross follows the review. edmOrder: worn, box. */
const regentsMan = () => F('privyChamber') || F('princeLoan') || S.flags.prSide === 'court';
/* Hannah Gurney may be in the churchyard by 1814 (the census, or tFigures); then it is Mrs Bunce who curtsies. */
const orderSeenBy = () => F('gurneyDead') || S.seen.tFigures !== undefined ? 'Mrs Bunce' : 'old Hannah Gurney';
/* Dated, for the winter of 1814: queued behind the review it was put off from quarter to quarter by the dated papers of the last two years, and was never once read. */
ev({ id:'navOrder', fixed:'1814-3', hen:false, at:'hall', who:() => null, cond:() => F('clarenceReview') && !F('edmundDead') && !S.flags.edmOrder, title:'A Red Box from the Pulteney Hotel',
  text:() => `A hired chaise and four comes up the avenue at three, with a bearded man upon the box whom the lodge-keeper’s children follow as far as the sweep. There gets down from it a very tall officer in green, with a star, and a plume of cock’s feathers a foot long; and he sends in a card, which says in French that he is Colonel the Baron Rehbinder, Aide-de-camp to His Majesty the Emperor of All the Russias.

He has English, which he had of a Scotch governess at Reval; and he has a box of red morocco, which he will put into no hand but yours.

“It is the Order of Saint Anne, sir, of the second class. I am to give it to the father, the son being with his ship. ${F('reviewCoat') ? 'His Imperial Majesty has spoken of the coat at three dinners, and at one of them to the Prince Regent, who did not understand him.' : 'His Imperial Majesty remarked that the young officer held the glass of His Royal Highness for six hours, and listened the whole of that time; and he said that he has Generals who could not do it.'}”

In the box there lies a cross of gold, enamelled red, upon a red riband with a yellow edge; and under it a parchment in the Russian character, with a French version, in which Edmund is called Monsieur de ${S.sur}.

The Baron dines. He drinks a bottle and a half of your port, and is in no way altered by it; ${hh('he kisses Henrietta’s hand at coming and at going, and once between; ', '')}and with his foot upon the step of the chaise he tells you one thing more. An English officer, he understands, may not wear the Emperor’s cross until he has the leave of his own Prince. “With us, sir, the Emperor gives, and one wears. With you, I am told, one pays.”

Mr Spurling finds that it is so. The Regent’s licence, the fees at the Heralds’ College, and the line in the Gazette, come to thirty-eight pounds.`,
  choices:[
    {t:'Pay the fees, and ask the Regent’s licence.', note:'£38', go:() => { fl('edmOrder', 'worn'); add({money:-38, standing:3, family:2}); reg('edmund',2,'You paid for the Regent’s leave to wear the Emperor’s cross');
      const wait = regentsMan() ? 'The licence is eleven days in coming, which Mr Spurling says was never known; and he is of opinion that somebody at Carlton House has recollected your name.' : F('kingsMan') || F('foxite') || S.flags.prSide === 'whig' ? 'The licence is nine months in coming. Mr Spurling writes for it three times; and to the third letter a clerk replies, that the name is perfectly well known at Carlton House.' : 'The licence is three months in coming, and is signed by a clerk for a Secretary, for the Regent, for the King.';
      return `${wait}

The Gazette has it between a bankrupt of Leeds and a dissolution of partnership: that His Royal Highness has been pleased to permit ${NAVY_RANK[navRank()] === 'Master’s mate' ? 'Mr' : NAVY_RANK[navRank()]} Edmund ${S.sur}, of the Royal Navy, to accept and wear the insignia of the second class of the Order of Saint Anne of Russia.

He wears it at Hatherley church, at the neck, upon the first Sunday that he is at home. The clerk loses his place in the psalm; and ${orderSeenBy()}, who has seen nothing like it since the Bishop, curtsies to it in the porch.`; }},
    {t:'Write to Colonel McMahon, who has your bond.', if:() => F('princeLoan'), go:() => { fl('edmOrder', 'worn'); add({standing:3, family:2}); reg('edmund',2,'You had the Regent’s leave for his cross by return of post');
      return `You write four lines to Carlton House, and you name the bond in the third of them.

The licence comes down by return of post, with the fees remitted; and it is the first interest that you have had upon the thousand pounds.

Edmund wears the cross at Hatherley church, at the neck, upon the first Sunday that he is at home. The clerk loses his place in the psalm; and ${orderSeenBy()}, who has seen nothing like it since the Bishop, curtsies to it in the porch.`; }},
    {t:'Let it lie in its box.', go:() => { fl('edmOrder', 'box'); add({family:1}); reg('edmund',-1);
      return `You write to Edmund that he has the Emperor’s cross, and that eight-and-thirty pounds is a great deal to give for leave to hang it out.

He answers that he is of your mind; and he begs that you will keep it for him, where his mother may show it.

${hh('It is kept in the drawing-room, in the cabinet with the shells, and is shown to every caller between the hours of one and three. Henrietta opens the box herself. She has not yet let anybody else take it out.', 'It is kept in the book-room, in the drawer with his letters. Henrietta, when she is over from Bath, asks for the key before she has her bonnet off.')}`; }}
  ]});

byId('navPeace').choices.splice(2, 0, {t:'Write to the Duke of Clarence for a ship.', if:() => F('clarenceReview'), go:() => { const r = navRank(); fl('navPeaceShip'); add({family:-2}); reg('edmund',2,'The Duke of Clarence got him a ship in the peace');
  return `You write one side; and His Royal Highness, who has waited four-and-twenty years for somebody to ask him for a thing, writes eleven.

They are none of them to you. They are to Lord Melville, at the rate of two in the week; and with the ninth there goes a plan of his own for the manning of the Navy in time of peace, upon thirty sheets.

On the day after the eleventh, ${r === 3 ? `Captain ${S.sur} is appointed to the Hyperion, of thirty-two guns` : r === 2 ? `Commander ${S.sur} is appointed to the Cygnet brig` : `Mr\u00a0${S.sur} is appointed ${r ? 'First' : 'mate'} of the Hyperion, thirty-two`}, fitting at Chatham for the Cape. The Secretary, who signs the letter, has added a line in his own hand: that their Lordships would esteem it a favour if Mr\u00a0${S.sur}’s father would say so at Bushy.`; }});

ev({ id:'armYork', say:'', weight:30, hen:false, at:'hall', who:() => 'edmund', from:1804, to:1807, cond:() => edmServes('army') && armRank() >= 1 && !S.peril && !F('yorkSeen') && royalLot('armYork'), title:'A Tuesday at the Horse Guards',
  text:() => `Edmund is in town upon a fortnight’s leave, at the Old Slaughter’s; and he writes upon the Wednesday.

“My dear Father, I have been to the Horse Guards. His Royal Highness the Commander-in-Chief receives upon a Tuesday any officer who will put his name into the book; and there were above a hundred of us upon the stairs, from a General of the year ’62 to an Ensign who had come about his boots.

We go in one at a time. It is a small room. The Duke stands with his back to the fire, a very large man, with Colonel Gordon beside him at a desk; and each of us has about a minute.

He knew the regiment by my facings before I had spoke, and asked how we liked Sir John Moore’s drill at Shorncliffe. ${T('soldier') ? `Then he asked whether I were son to the Captain ${S.sur} who sold out at New York; and upon my owning it, he hoped that I should stay longer in the service than my father did.` : F('mp') ? `Then he asked whether I were son to the Member; and Colonel Gordon, who had not looked up for the nine men before me, looked up.` : F('royalPlain') ? `Then he said that the King had named ${aSur()} to him, a Berkshire man, who knew the price of a loaf; and that he wished every Colonel knew as much of what his men eat.` : F('princeLoan') ? `Then he said that he knew the name; that his brother had some paper with it upon the back; and that he hoped I was a better hand at keeping money than either of them.` : `Then he asked how long I had been ${ARMY_RANK[armRank()] === 'Ensign' ? 'an Ensign' : 'a ' + ARMY_RANK[armRank()]}, and whether my men had their greatcoats.`}

And then he asked what I wanted. I had it by heart, sir; every officer in London had told me what to ask for. I found that I wanted nothing, and I said so. He laughed until the Colonel laid his pen down; said that I was the first that day; and bade me come back upon the Tuesday when I did.

There is a book in the ante-room for the Military Asylum at Chelsea, where he has put a thousand soldiers’ orphans into red jackets, and has them taught to read. It lies open by the door, so that a man sees what the last man gave. Colonel Gordon told me upon the stairs, that His Royal Highness has that book up to him every Tuesday night, and reads it to the end.”`,
  choices:[
    {t:'Put down fifty pounds for the orphans, in Edmund’s name.', note:'£50', go:() => { fl('yorkSeen'); fl('yorkMan'); fl('yorkPug'); add({money:-50, goodwill:1}); reg('edmund',2,'You gave fifty pounds to the Duke’s orphans in his name');
      return `Mr Cox pays it in upon the Monday.

“He stopped me in the doorway, sir, before I had got my hat off. ‘Fifty pounds, Mr\u00a0${S.sur}! There are Generals in that book for five.’ I am bidden to Oatlands for the Sunday.

P.S. I have been. The Duchess keeps forty dogs, and a kangaroo. I carried a pug from the house to the grotto, and back; and the Duke said that he had not seen it suffer anybody but her to do so, and that he should remember me by that, if he forgot the fifty pounds.”`; }},
    {t:'Write to the Duke yourself, as an old Captain of the American war.', if:() => T('soldier'), go:() => { fl('yorkSeen'); fl('yorkMan'); add({standing:1}); reg('edmund',1);
      return `You write that you sold out because there was a peace, and that you have sent him a son because there is not.

The answer is in a clerk’s hand, and has three lines under the signature that are not. He was hard upon you to your son, and is since told that you were at Guilford; and you are to bring the boy to him when you are next in town.

Colonel Gordon has added Edmund’s name, the clerk says, to a list which is kept in the left-hand drawer; and of which nobody at the Horse Guards will say more, than that there is such a drawer.`; }},
    {t:'Let Colonel Gordon know how the Member votes.', if:() => F('mp'), go:() => { fl('yorkSeen'); fl('yorkMan'); add({standing:-1}); reg('edmund',-1,'You bought him the Duke’s notice with your vote');
      return `You write to the Colonel upon the Army Estimates, of which you approve in every line; and you mention, in the last of four paragraphs, that you have a son in the 52nd.

The Colonel’s answer is of great length, and names nobody.

Edmund’s is shorter. “I am asked to dine at the Horse Guards, sir, by a Major whom I never saw, who drank your health by name. I had rather have got there by the orphans.”`; }},
    {t:'Let him give his five guineas, as a subaltern may.', note:'£5', go:() => { fl('yorkSeen'); add({money:-5}); reg('edmund',1);
      return `He writes his name under a Lieutenant-General’s, and five guineas against it, which is what the Lieutenant-General gave.

“I went again upon the Tuesday, sir, to see whether he would know me. He knew the facings.”`; }},
    {t:'Tell him to keep out of ante-rooms.', go:() => { fl('yorkSeen'); reg('edmund',-1);
      return `You write that an officer’s place is with his company, and that nothing was ever got upon a staircase but a cold.

He is back at Hythe by the Saturday; and the next that you hear of the Horse Guards is in the newspaper.`; }}
  ]});

after('clarke', () => F('yorkMan') && E() === 'army' && !F('edmundDead') ? `He lays the report down beside his plate. “${F('yorkPug') ? 'I have carried the Duchess’s pug, sir' : 'I have stood before him, sir'}. I do not say that he never knew what was pinned to that curtain. I say that he knew my facings, and asked whether the men had their greatcoats; and there are not three Generals in the service who would have asked it.”` : '');

byId('armPeace').choices.splice(2, 0, {t:'Write to the Duke of York, to keep him upon full pay.', if:() => F('yorkMan'), go:() => { add({family:-1, standing:1}); reg('edmund',2,'The Duke of York kept him in the first battalion');
  return `You write to the Horse Guards; and the answer is from Colonel Torrens, upon a half sheet.

He is directed by the Commander-in-Chief to acquaint you, that ${fieldRank() ? 'Major' : F('major') ? 'Brevet Major' : 'Captain'} ${eSur()} of the 52nd is not to be reduced, and will do duty with the first battalion until further orders; and His Royal Highness desires him to add, that ${F('yorkPug') ? 'the pug is dead' : 'he has not forgot the facings'}.

Edmund goes back to Hythe with the mule, and Ortiz behind him. Mr Cox strikes one name out of his book, and the ${peaceWait()} gentlemen who wait to purchase are still ${peaceWait()}.`; }});

/* What the King says he knows the squire by, when he hears him upon the Terrace (the same causes as KING_TERRACE in king.js, by kingMind). */
const KING_PARSON = {
  ram:'My stag was in his pond, and I sent him a ram.',
  hall:'I sat in his house in my boots. An old house.',
  plain:'Nine shillings! He told me nine, in his own yard.',
  swans:'My swan-keeper! Have they shown him a swan yet?',
  turnips:'The turnips! I told him to hoe ’em twice.',
  robinson:'I was this man’s tenant. What? He came about the pump.',
  none:'Berkshire! Good land.' };
ev({ id:'chQueen', weight:30, hen:false, at:'hall', who:() => 'edmund', from:1805, to:1809, cond:() => edmServes('church') && !F('chQueenSeen'), title:'A Quinsy at Windsor', say:'The harvest truly is plenteous.',   // the cut shows him in the pulpit: the balloon is his text, and not the head of his letter
  text:() => { const kg = S.king && S.king.end;
    return `Edmund writes from Windsor, upon paper with a crown in the water-mark; and the letter is dated upon a Sunday, at eleven at night.

“My dear Father, I preached this morning before the King and Queen, and I have not yet been to bed.

I lay on Saturday at Datchet, with old Mr Jessop, who is a Minor Canon. At ten at night there came a page from the Queen’s Lodge, with a lantern. Dr Ives, who is in waiting, had a quinsy, and could not speak above a whisper; the Dean was at Bath; and Mr Jessop had the gout in both feet, as the page could see for himself. Mr Jessop looked at me.

I had one sermon in my saddle-bag. It was written for ${F('edmundVicar') ? 'Hatherley' : F('edmRector') ? 'Upton' : 'my own people'}, upon the text, ‘The harvest truly is plenteous’; and it has in it the price of a bushel of wheat, and what Farmer Twitchen said to me about the tithe of turnips. There was no time to take them out.

Prayers are at eight. The King makes the responses louder than the clerk, and beats the time of the psalm upon the front of his pew. The Queen had a snuff-box in her lap, and beyond her there sat five Princesses in a row, in five bonnets of the one pattern. I was twelve minutes. At the price of wheat His Majesty said, ‘Right! Quite right!’ so as to be heard in the organ-loft; and when I had done, he asked the Queen three times what I was called, before she could tell him.

${kg === 'blown' ? `Colonel Taylor, who writes the King’s letters, asked whether I were anything to the ${inFull()} at whose farm a Mr Robinson once lodged. I said that I was his son. He said that Mr Robinson’s friends had read of that visit in a newspaper, and had not forgot it; and I stood for the rest of the time that he was speaking.` : kg ? `Colonel Taylor, who writes the King’s letters, asked whether I were anything to the ${inFull()} at whose farm a Mr Robinson once lodged. I said that I was his son. He said nothing more upon that head; but a chair was set for me, and nobody else in the room had one.` : F('royalPlain') ? `The King had it at the third time. ‘${S.sur}! Bread! The father told me bread, and the son tells me wheat. Good family. What?’ And he said it again to the clerk, upon the stairs.` : F('foxite') ? `Colonel Taylor, who writes the King’s letters, asked whether I were son to the gentleman who drank the People at Mr Fox’s dinner. I said that I was, and that I had not been of the party. He wrote something upon a card, and put the card into his waistcoat.` : F('princeLoan') ? `The Queen asked whether it were my father who had lent a thousand pounds to her son. I said that it was. She took snuff; and she said that I should then be the first of my family who had got anything from hers.` : `Nobody at Windsor had ever heard the name, and Colonel Taylor, who writes the King’s letters, had me spell it.`}

Her Majesty sent for me afterwards. She is a very small lady, and speaks as the Germans do. She had heard Dr Ives for nineteen years, she said, and was never told until this morning what a tithe of turnips is; and she had remarked that I did not once look at the Princesses, which she has seen in no clergyman under fifty. I am to be written down an Assistant Chaplain to her Household, if my father has no objection.

It is thirty pounds a year, sir, and a month’s waiting in the twelve, with a place at the Chaplains’ table. I must find a curate for the month, and a silk gown; and the Colonel desires to have your answer, and not mine.”`; },
  choices:[
    {t:'Let him take it, and find the curate and the gown.', note:'£45', go:() => { fl('chQueenSeen'); fl('chRoyal'); add({money:-45, standing:4, family:2}); reg('edmund',2,'You let him be Chaplain to the Queen');
      return `The warrant comes down in a tin case, with a seal to it of the bigness of a saucer; and there come after it the fees, which are seven pounds, thirteen shillings, and sixpence, to five persons, of whom one is the Yeoman of the Mouth.

He does his month in November. The King has him by the sleeve upon the Terrace, and asks what turnips are doing in Berkshire; the Princess Elizabeth draws him, in chalks, with a sheaf under his arm; and the Queen, upon the last Sunday, gives him a prayer-book in German, with her name in it, of which he can read the name.

At Hatherley he is called the Queen’s Chaplain by everybody but ${steward()}, who calls him Mr Edmund, and is observed to do it oftener than before.`; }},
    {t:'Carry your answer to Windsor yourself.', note:'£55', if:() => F('royalKnown'), go:() => { fl('chQueenSeen'); fl('chRoyal'); add({money:-55, standing:6, family:3}); reg('edmund',1); reg('henrietta',1);
      return `You are upon the Terrace at six, ${hh('with Henrietta upon your arm, ', '')}among two hundred people who have come to see the Family walk.

The King is led past; and as he can no longer tell one face from another at a yard, you have said two words of your duty, and no more, when he stops, and puts out his hand to find you.

“${byName()}! I know the voice. ${KING_PARSON[kingMind()]} And here he is the parson’s father. What? Twelve minutes, sir. Twelve! I have sat under Bishops these fifty years, and not a man of them could do it.”

He will have the Queen fetched back to look at you; and she comes with her snuff-box open.

“He is a good young man, your son. He looks at his book.”

The warrant is made out that week. You pay the fees, the curate, and the mercer; and you are bowed to in Wyvern by two persons who had left it off.`; }},
    {t:'Write to the Colonel, that a son does not answer for his father’s toasts.', note:'£45', if:() => F('foxite') && !F('royalKnown'), go:() => { fl('chQueenSeen'); fl('chRoyal'); add({money:-45, standing:2}); reg('edmund',1);
      return `You write that you dined with Mr Fox, and would again; and that your son was thirty miles off upon the day, construing Hooker.

The answer is one sentence. Her Majesty is pleased to hope, that the father may in time be found to answer for the son.

The warrant follows it within the week; and you pay for the gown.`; }},
    {t:'Tell him that a parish is not served from Windsor.', go:() => { fl('chQueenSeen'); add({goodwill:1}); reg('edmund',-1);
      return `You write that he has a cure of souls, and that there is not a Princess among them.

Dr Ives recovers of his quinsy, and preaches upon the Sunday following for one-and-forty minutes. The Queen is said to have emptied the snuff-box.

Edmund gives the harvest sermon to his own people, with the turnips in it; and ${F('edmundVicar') || F('edmRector') ? 'one of the farmers' : 'Farmer Twitchen'}, finding himself in the second head, stands up in his pew to hear it the better.`; }}
  ]});

/* ================= The Navy, between the rungs =================
   Seven papers for the years in which a sea officer is neither made nor paid off: the hot press of 1803, the Toulon blockade, Copenhagen,
   Lord Gambier's court martial, a leave, a boy for the quarterdeck, and the American war. Each stands at any rank that the year allows.
   Flags: navPress (backed, warned, refused, picked; backed puts Dan Pryor in the Thetis), navStove (hall, church, servants), navBasque (log, smoke, house, asked),
   navYoungster (bligh, hartopp, bunce), navAmerica (hall, ten, reading, none). */

const navMess = () => navRank() >= 1 ? 'gunroom' : 'berth';
const unfriend = () => fl('edmFriend', edmFriend() - 1);

ev({ id:'navPress', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1803, to:1803, railLeft:() => 2 - S.season, cond:() => edmServes('navy') && !S.peril && S.season <= 1, title:'A Warrant Wanting a Name',
  text:() => `Edmund is at the book-room door before breakfast, in his uniform coat, with a paper in his hand; and there are standing in the yard behind him a Midshipman of fourteen, and eleven seamen of the Thetis, each of whom has a cudgel under his arm, and is looking at the dairy.

The paper is a press warrant. It is signed by three Lords of the Admiralty; it directs the bearer to take up seamen, seafaring men, and persons whose occupations and callings are to work in vessels and boats upon rivers; and it is of no force in this county until a magistrate has written his name upon the back of it.

“Captain Holloway wants forty hands, sir, and Portsmouth is swept bare. He says that there are bargemen upon the Kennet who were never yet asked. I have been to Mr Tamworth, who signs nothing before noon, and nothing with the Navy in it at any hour.”

There are eleven barges at Wyvern wharf this morning, as ${steward()} is able to tell you without looking out of the window; and in one of them, the Good Intent, now in his second summer upon the navigation, is Dan Pryor, who is Jem’s second boy, and nineteen.${T('captain') ? `

You carried such a paper yourself in the year ’78, through the back lanes of Wapping; and you had it backed by an Alderman at his breakfast, who desired you, in return, to take his wife’s cousin.` : ''}

Nobody at the Hall has been told anything. At nine o’clock, notwithstanding, Sukey Pryor is at the kitchen door with her youngest; and she has asked Mrs Bunce whether it is true that ${edmMr()} is come home for the boys.`,
  choices:[
    {t:'Back it. The King wants men, and the law says where he may find them.', go:() => { fl('navPress', 'backed'); add({goodwill:-5, standing:2}); reg('pryor',-2,'His boy Dan was pressed upon your warrant'); reg('edmund',1);
      return `You write your name upon the back of it, and the day; and Edmund blots it himself.

They go down to the wharf at dusk, by the towing-path. Four of the bargemen are over the side and into the osiers before the Midshipman has his lantern open; seven are taken; and Dan Pryor is the fifth of the seven. He goes up the Reading road between two seamen, with his jacket over his arm; and being told that he may send a word to his mother, he sends it that the dog is tied up at the lock.

On Sunday Jem Pryor is not in church. Sukey is there, with the children; and when the clerk comes, in the Litany, to all that travel by land or by water, her voice is heard above the clerk’s.`; }},
    {t:'Back it on Thursday; and let the wharf hear of it on Wednesday.', go:() => { fl('navPress', 'warned'); add({goodwill:4}); reg('pryor',2,'The wharf was warned before the press came'); reg('edmund',-2,'You backed his warrant, and emptied the wharf');
      return `You tell him that a magistrate signs in his justice room upon his justice day, which is Thursday; and on the Wednesday evening ${steward()} is seen, for the first time in the recollection of the landlord, to drink a pint of ale standing at the bar of the Barge.

Edmund has his signature at ten on Thursday. He finds at the wharf eleven barges, moored head and stern; a kettle still warm upon the stove of the Good Intent; and, by way of seafaring men, a ferryman of seventy, a boy with a crutch, and a tailor of Wyvern, who had come down to be paid for a pair of breeches.

He takes the tailor, that he may have something to show. Captain Holloway returns him by the wagon, at the King’s expense, and writes four lines.

“Sir, You have brought me a tailor. Your father is a magistrate and I do not ask what he did. I ask what you told him. Holloway.”`; }},
    {t:'Refuse. He may find another name for it than yours.', go:() => { fl('navPress', 'refused'); add({goodwill:3, standing:-2}); reg('pryor',1); reg('edmund',-1,'You would not back his press warrant');
      return `“I am sorry for it, sir,” says Edmund; and he puts the warrant into his breast, and rides to the Castle.

Lord Cullerne signs it upon the huntsman’s back, with a pencil.

“Bargemen? Take the lot. Fellows poach.”

But the Castle is eight miles there and back, and a gang of seamen cannot stand two hours in a stable-yard without its being remarked. When they come to the wharf they take three men, of whom one has a rupture; and Dan Pryor, who has been since noon in the loft over your own cart-house, by whose leave nobody afterwards enquires, is not among them.

In the month following you have a printed letter from the Secretary of the Admiralty, addressed to the magistrates of the kingdom generally; and somebody at the Board has been at the pains to underline two sentences of it in ink.`; }},
    {t:'Back it, and go down to the wharf with him.', if:() => T('captain'), go:() => { fl('navPress', 'picked'); befriend(); add({standing:1}); reg('edmund',2,'You went down to the wharf with his gang, and chose the men');
      return `You have not pressed a man these twenty years. But a seaman is not to be hidden under a smock-frock from anybody who has paid off a frigate; and you walk the length of the wharf with Edmund’s lantern, and stop before three men out of thirty.

The first you know by the way that he coils down a line; the second by his walk; and the third, on being spoken to suddenly from behind, puts his knuckle to his forehead. All three have the letter R against their names in the books of the Channel fleet.

Dan Pryor, who has held the lantern for you, is asked his trade. He says that he is a bargeman’s boy, and was never upon salt water; and you tell him to go home to his mother.

“Sir, Three prime hands. I had rather three such than thirty of the other. Who chose them. Holloway.”`; }}
  ]});

ev({ id:'navHamper', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1805, to:1805, cond:() => edmServes('navy') && !S.peril, title:'What the Fleet Is in Want of',
  text:() => `A ship letter is brought up from the lodge, which has been five months upon its way, and was so thoroughly smoked at Gibraltar, against the plague, that the whole hall smells of vinegar before the seal is broken.

“Off Toulon. My dear Father, We have kept this station through two winters, and since the day that we left Spithead I have not set my foot upon anything that did not move. The French lie within the mole with their yards crossed. When the wind is fair, and the afternoon fine, they come out as far as the point; and they go in again to supper.

His Lordship feeds us as no fleet was ever fed before, and sends to Sardinia for bullocks, and to Sicily for lemons. But there are things that a Commissioner of the Victualling does not think of. Our mustard was out in March. We have one newspaper in the ${navMess()}, which is of August last, and of which I have by heart the price of oats at Mark Lane. And the Surgeon has this week offered the purser two guineas for an onion, and been refused.

The Camel storeship sails from Portsmouth for the fleet next month, and Mr Tulk will see on board of her anything that is directed to me. I ask for nothing in particular. But if there should happen to be at Hatherley such a thing as a cheese, I believe that I could find it a home.

Your affectionate son, Edmund.”${T('captain') ? `

You lay nineteen weeks off Brest in the year ’80, and know to an ounce what a ship’s company is in want of at the end of them; nor was it ever mustard.` : ''}${hh(`

Henrietta has the linen-press open before you are come to the subscription.`, '')}`,
  choices:[
    {t:'Send a hamper fit for the gunroom: two hams, a cheese, and six dozen of the port.', note:'£22', go:() => { add({money:-22}); befriend(); reg('edmund',2,'You sent a hamper out to the fleet off Toulon');
      return `Two hams of the Hall’s own curing, a Berkshire cheese of forty pounds, six dozen of port, a stone jar of mustard, and the Reading Mercury for the twelvemonth past, are packed by Mrs Bunce in a hogshead with sawdust; and ${steward()} goes with it to Portsmouth in the cart, that he may see it into the Camel with his own eyes.

It is eight months before you hear of it. The Camel, having missed the fleet off Toulon, followed it to Malta, to Palermo, and back to the Straits; and the hogshead came up the side of the Thetis at last in a swell off Cape Sicie, upon the very afternoon that her Captain was to dine with his officers.

“The port has travelled eleven hundred leagues,” Edmund writes, “and is the better for every one of them. Captain Holloway was helped twice to the ham, and asked where it was cured; and upon my telling him, he said that I came of a family which understood salt. It is the longest speech that I have had from him in ${inWords(S.year - 1796)} years.”`; }},
    {t:'Send what a ship wants: onions by the sack, and for all hands.', note:'£30', if:() => T('captain'), go:() => { add({money:-30, goodwill:2}); befriend(); reg('edmund',2,'You sent sixty bushels of onions to his ship’s company');
      return `You have every onion in the kitchen garden pulled, and send ${steward()} round the cottages with ready money for the rest; so that Hatherley, which never before sold a vegetable to anybody further off than Newbury, sends sixty bushels to the Mediterranean at four shillings, and Sukey Pryor has eleven shillings of it in her apron.

They go out in the Camel in sacks, directed to the Captain, for the use of the people.

“Sir, Sixty bushels received and served out at a pound a man. My sick list was nineteen and is four. The people gave three cheers for Berkshire which I did not order. Holloway.”

Edmund adds at the foot of his own letter that the officers had none, the Captain having counted the sacks; and that he never in his life went without a thing with so much satisfaction.`; }},
    {t:'Give Henrietta the packing of it.', note:'£6', if:() => !F('henriettaAway'), go:() => { add({money:-6, family:3}); reg('henrietta',1); reg('edmund',1);
      return `Henrietta is three days about it, and will have no help but Mrs Bunce’s. There go into the box six flannel waistcoats; a pot of calf’s-foot jelly; Dr James’s Powders, with the directions copied out fair; a plum cake of eleven pounds; a pair of worked slippers; and at the very bottom, where he must take out everything else to come at it, the prayer-book that he had at his confirmation.

He thanks his mother for the whole of it, one article at a time. The cake was eaten in a single middle watch. The jelly he gave to a topman in the sick berth, who had fallen from the main yard, and who has since asked whether Mr ${S.sur}’s mother makes it often.

The waistcoats he wears on Sundays, when the Captain goes round the ship; the Surgeon having given it as his opinion, with the thermometer upon the quarterdeck at eighty-four, that there is nothing like flannel next the skin for keeping out the heat.`; }},
    {t:'Send him a year of the Mercury, and four sides of news.', go:() => { add({family:1}); reg('edmund',1);
      return `You tie up two-and-fifty Mercuries with packthread, and write him four sides, crossed, upon the wheat, the new gate at the lodge, and who is dead.

A newspaper, it appears by his answer, is not thrown away upon a frigate. The two-and-fifty have been read through in their order, at the rate of one a day, by every officer of the ship in his turn. The ${navMess()} has eleven dollars depending upon whether the trustees of the Wyvern turnpike will mend the bridge before it falls; and there was very nearly a meeting between the Purser and the Lieutenant of Marines, concerning the character of a Mr Budd, whom neither of them ever saw.

The Master, who was not in Berkshire in his life, begs particularly to be informed whether the brown mare, STOLEN or STRAYED out of a close at Thatcham in February, with a star in her forehead, was ever heard of.`; }}
  ]});

ev({ id:'navStove', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1807, to:1808, cond:() => edmServes('navy') && !S.peril && (S.year === 1808 || S.season === 3), title:'A Stove from Copenhagen',
  text:() => `The Reading wagon sets down at the lodge a deal case eight feet long, upon which there are eleven shillings to pay; and when ${steward()} has had the lid off with a crowbar, he finds within it, bedded in foreign hay, some six score pieces of white earthenware, each painted with a blue flower upon the face, and numbered in red chalk upon the back.

Edmund’s letter is nailed to the under side of the lid.

“Yarmouth Roads. My dear Father, This is a stove. Every house in Copenhagen has one in every room, as tall as a clock-case; and upon a basket of wood in the day it keeps the room so warm, that the Danes sit in January without their coats. I bought it of a widow in the Gothersgade, whose roof we had taken off upon the Thursday night; and I gave her nine dollars, which she counted twice.

You will have read that we threw shells into the town for three nights together, and that they have since given up to us their whole fleet. I brought the Three Crowns, seventy-four, across the North Sea with forty men, and she steers like a haystack. Whether it was well done, to go to a people with whom we were not at war, and take their ships from them lest somebody else should, the ${navMess()} is of two opinions; and I have been of both, though never upon the same day.

The mason has only to follow the numbers.

Your affectionate son, Edmund.”

${F('foxite') || T('whig') ? `Mr Hartopp, who has the Morning Chronicle in his pocket, and holds that there is a commandment upon the subject of other men’s ships, rides over to see what is come. He takes up one of the tiles, turns it about, and lays it back upon the hay with the flower downward.` : `At the George, where they have drunk Lord Gambier’s health upon every market day since the news, the landlord hears before night what is come to the Hall; and he sends his boy up to ask whether there is a tile to spare for the bar.`}`,
  choices:[
    {t:'Have it set up in the hall.', note:'£4 to the mason', go:() => { fl('navStove', 'hall'); add({money:-4, family:2, standing:1}); reg('edmund',1);
      return `The mason of Wyvern, who in forty years has built nothing but chimneys and pigsties, is two days in laying out the tiles upon the hall floor by their numbers, and four in setting them up; at the end of which he has a white tower nine feet high, with a brass door to it, and three tiles over, which he puts into his pocket.

It is lighted upon the first morning of the frost. By four in the afternoon the glass in the hall, which was never before known to stand above forty-eight between Michaelmas and Lady Day, is at sixty-six; the dogs have left the kitchen; and ${hh('Henrietta receives the Miss Tamworths without her shawl', 'the footman, who answers the door in January with a cold in his head, is observed to be in no hurry to shut it')}.

Lord Cullerne, calling upon justice business, walks once round it with his hat on.

“Fellow’s built a church in his hall. Warm, though.”`; }},
    {t:'Give it to the church, which never had a fire.', go:() => { const p = parsonId(); fl('navStove', 'church'); add({goodwill:3, family:-1}); if (p && p !== 'edmund') reg(p,1,'You gave the church a stove');
      return `There has been no fire in Hatherley church since it had a roof. The tower is set up at the west end, beside the font, by leave of the churchwardens; who ask only who is to find the wood, and are told.

Upon the first Sunday of the frost it is lighted at seven. The free seats, which stand nearest to it, are full by ten; three families come down out of the gallery; and old Goody Mabbett, who has heard the sermon these eleven winters from under two cloaks, is seen to take off one of them. ${parson()}, having before him for the first time a congregation that is in no haste to be gone, preaches for fifty minutes.

The Hall pew is at the east end, under the north window. You keep your greatcoat on.`; }},
    {t:'Let Mrs Bunce have it, for the servants’ hall.', go:() => { fl('navStove', 'servants'); add({family:4, standing:-1});
      return `Mrs Bunce is understood to have said that she never asked for it. It is built, nevertheless, against the north wall of the servants’ hall, where the damp came through; and from the first evening that it is lighted, the door of that room, which stood open in all weathers, is kept shut.

There is thenceforward one room at Hatherley in which a person may sit in January without a shawl, and it is found out by degrees who knows it. The under-footman goes no more to the Plough. ${kittyHome() ? 'Kitty, who used to read in her bed-chamber with a blanket about her, has her book and her candle carried down after dinner. ' : ''}${hh('Henrietta has occasion to speak to the cook upon five evenings in the week', 'The curate, calling upon parish business, asks to be shown in by the back way')}.

Upon Twelfth Night, the drawing-room chimney smoking, you carry the newspaper down yourself; and you are given the chair with arms.`; }}
  ]});

ev({ id:'navBasque', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1809, to:1809, cond:() => edmServes('navy') && navRank() === 1 && !S.peril && S.season >= 1 && S.seen.navCommander === undefined, title:'The Signal Log',
  text:() => `Edmund writes from the Thetis at Spithead, and has sealed his letter in two places.

“My dear Father, You will have seen that Lord Gambier is to be tried, at his own desire, for what he did and what he left undone in Basque Roads; and that Lord Cochrane, who sits for Westminster, has said in his place that he will oppose the thanks of the House. I am summoned for a witness.

On the night of the 11th of April Lord Cochrane took in the fire-ships. At daylight on the 12th the French were upon the Palles shoal, lying over on their bilges, with the tide leaving them; and the Admiral was at anchor with the fleet in the outer road. I had the signals in this ship. Lord Cochrane made, at twelve minutes before six, ‘Half the fleet can destroy the enemy’; at twenty minutes before seven, ‘Eleven on shore’; at twenty minutes before eight, ‘Only two afloat’. I wrote down every one of them, with the time, as I am paid to do. It was two in the afternoon before a ship was sent in; by which hour the flood had made, and the greater part had warped off.

The log is in my chest. The Admiral’s secretary, who is a civil man, and has twice sent me tracts, tells me that upon a morning so thick with smoke no officer could be blamed who was not positive as to a flag. The court are the Admiral’s friends. Lord Cochrane has none, out of Westminster.

Captain Holloway says that I am to say what I saw. He says likewise that he is eight-and-fifty, and has the gout, and wants nothing of anybody. What am I to say?

Your affectionate son, Edmund.”${T('captain') ? `

You have sat upon nine courts martial, and were President of two; and you never yet knew a court, that was ordered at an Admiral’s own desire, to find against the Admiral.` : F('mp') ? `

The thanks will be moved in your own House when the court has done; and the Treasury has sent round already, to learn who means to be in town.` : F('signedPetition') ? `

Lord Gambier, whom the fleet calls Dismal Jimmy upon account of his tracts, is Mr Wilberforce’s friend; and he gave his name to the cause to which you put your own in the year ’07.` : ''}`,
  choices:[
    {t:'Tell him to carry his log into court, and read it.', go:() => { fl('navBasque', 'log'); unfriend(); add({family:1}); reg('edmund',2,'You told him to read his signal log to the court');
      return `He is called upon the fourth day, and is twenty minutes in the chair. He reads the three signals, with their times; and being asked by a member of the court whether, at such a distance, and through such a smoke, he will swear to the flags, he answers that he had a good glass, and nothing else that morning to look at.

Lord Gambier is most honourably acquitted. The President returns him his sword with a speech; and the Captains of the fleet give him a dinner at the Crown.

Lord Cochrane, meeting Edmund the next day upon the Hard, shakes him by the hand before forty people. “It was kindly meant,” Edmund writes; “and Mr Tulk, who saw it done from his window, has sent to ask whether I would wish to settle my account.”`; }},
    {t:'It was a thick morning. Let him recollect the smoke.', go:() => { fl('navBasque', 'smoke'); befriend(); add({family:-1}); reg('edmund',-2,'You told him to be unsure of his own signals');
      return `He is six minutes in the chair. He is asked whether the morning of the 12th was hazy, and says that there was smoke; he is asked whether a flag may be mistaken at such a distance, and says that flags have been; and the President thanks him.

Lord Gambier is most honourably acquitted. His secretary sends a third tract, “The Swearer’s Prayer”, and with it a card for the Admiral’s table on Sunday; where Edmund is helped twice to the mutton, and is asked by his lordship whether he reads in his cabin.

The signal log of the Thetis goes into store with her other books. Edmund’s letter upon the acquittal is of five lines; and he has signed it, “Your dutiful son.”`; }},
    {t:'Let him read it; and say as much in your own place, when the thanks are moved.', if:() => F('mp'), go:() => { fl('navBasque', 'house'); unfriend(); add({standing:-3, goodwill:2}); reg('edmund',3,'You spoke for his signal log in the House'); reg('hartopp',1);
      return `He reads his log to the court; and the court acquits the Admiral most honourably.

In January the Chancellor of the Exchequer moves the thanks of the House to Lord Gambier. Lord Cochrane asks for the minutes of the court martial; and you get up behind him, without a note, to say that you have a son who can tell the time by a watch, and that he wrote down three signals which nobody has yet been at the trouble to explain to him. You are heard out. The thanks are carried, by a hundred and sixty-one to thirty-nine.

The Mercury prints the thirty-nine. The Secretary of the Admiralty, meeting you in the lobby, bows to the wall behind you; and Edmund writes that he has cut the list out of the Courier, and keeps it between the leaves of his signal-book.`; }},
    {t:'Go down, and sit in the court yourself; and let him answer what he is asked.', note:'£15', if:() => T('captain'), go:() => { fl('navBasque', 'asked'); add({money:-15}); reg('edmund',1,'You sat through Lord Gambier’s court martial beside him');
      return `Any officer may hear a court martial who can find a seat at it; and you find one for eight days, in the great cabin of the Gladiator, upon a bench with the short-hand writer.

You observe that the chart upon the table was drawn in the flag-ship since the action, and has a shoal in it where the Master of the Fleet never found one before; that the Judge Advocate puts his questions out of a paper in the secretary’s hand; and that no witness is asked anything that is not upon the paper.

“Answer what you are asked, Edmund. Neither more nor less.”

He is asked whether the Thetis had her anchors clear, and whether the night of the 11th was dark. What he wrote down he is not asked. He comes over the side of the Gladiator with the log under his arm, neither forsworn nor marked; and Lord Gambier is most honourably acquitted.`; }}
  ]});

const leaveDan = () => S.flags.navPress === 'backed';
const leaveDone = () => { if (leaveDan()) reg('pryor',2,'His boy Dan came home with Edmund, captain of the foretop'); };
ev({ id:'navLeave', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1810, to:1811, cond:() => edmServes('navy') && navRank() >= 1 && !S.peril, title:'Three Weeks’ Leave',
  text:() => `${navRank() >= 2 ? 'The Sparrow is come home with the Halifax convoy, and lies at Sheerness to have her bottom looked at' : 'The Thetis is in dock at Portsmouth, with her copper off'}; and Edmund has three weeks’ leave, the first that he has asked for since the war began again.

He comes by the Bath coach as far as Speenhamland, and walks the rest; so that the first notice the Hall has of him is from the yard dog, which does not know him. He is ${edmYears()}, and browner than the gardener. He stands upon the hearth-rug with his feet apart, as though it might heel; and at four in the morning, which is the hour at which he has gone on deck these ${inWords(S.year - 1796)} years, he is heard upon the terrace, walking eight paces and turning.

${leaveDan() ? `His coxswain is with him, whom nobody knows until Sukey Pryor does. The boy who went up the Reading road between two seamen in the year ’${String(1795 + Math.floor((S.seen.navPress || 32) / 4)).slice(2)} is come down it captain of the foretop, with a pigtail to his waist, a silk handkerchief, and a canvas bag; in which there are one-and-forty pounds of prize money, or a year and a half of his father’s wages.` : `The seaman Lott is with him, and sleeps over the stable by his own choice. He has in two days spliced the well-rope, taught the stable-boy eleven knots, and been asked by Mrs Bunce, through the footman, whether anything can be done with the kitchen jack.`}

${hh(`Henrietta has made a list of the three weeks, upon which there are nine dinners, two assemblies at Wyvern, and no day without a name against it.`, `Henrietta writes from Gay Street that she expects him for the second week, and has put his name down at both Rooms.`)} ${steward()} has another, of what the heir to two thousand acres ought to be shown before he goes to sea again. Edmund, being asked which he will have, says that he will do as he is ordered; and looks at you.`,
  choices:[
    {t:() => hh('Henrietta’s list. Let the county see him.', 'His mother’s list. Let Bath and the county see him.'), note:'£30', go:() => { leaveDone(); add({money:-30, standing:2, family:2}); reg('henrietta',1);
      return `He dines out upon nine days of the one-and-twenty, and dances upon two. Old Mr Tamworth asks him what Bonaparte will do next; Lady Salt, whether sailors are as much addicted to swearing as she has been told; and three several mothers, how long an officer of his standing may expect to be kept at sea. He answers them all with the same civility, and cannot afterwards say which was which.

Upon the last morning there are fourteen cards on the hall table.

“I had rather take a convoy through the Belt, sir, than Lady Salt in to dinner. But I believe that I brought her to her chair without touching.”`; }},
    {t:() => `${steward()}’s list. Show him what he is to have.`, go:() => { leaveDone(); add({goodwill:2, family:1}); reg('edmund',2,'You rode the estate with him upon his leave');
      return `You ride the bounds with him in four days, he sitting his horse as a sailor does, a long way aft; and at every farm he gets down, and is shown the stock.

He cannot tell wheat from barley until it is in the ear, and says so. But he asks each tenant how many hands the farm carries, what they are paid, and what they get to eat; and learning that the great barn has been going to be thatched since Michaelmas twelvemonth, he remarks to ${steward()}, that in a King’s ship it would have been done by Saturday noon, and the thatcher’s grog stopped until it was.

${steward()} has the thatchers in upon the Monday. The tenants, having compared their notes at the George, are agreed that the young Squire is a very civil-spoken gentleman, and that they hope it may be a long war.`; }},
    {t:'Neither. Let him sleep.', go:() => { leaveDone(); add({family:4}); reg('edmund',1);
      return `Both lists are put behind the clock.

He sleeps for the better part of three days. On the fourth he is found in the gun room, cleaning his own fowling-piece; on the fifth he walks with Mudge and both spaniels as far as the Down, and comes home at dusk with wet feet; and every morning afterwards he is out with a rod below the mill tail, where he catches nothing that Mudge will allow to be a fish.

${hh(`In the evenings he sits between you and Henrietta, and is read to; and Henrietta, who has been reading aloud these five-and-thirty years, loses her place whenever he moves.`, `He goes for five days to Bath, and is taken by his mother to a concert of ancient music; of which he afterwards recollects only that he never slept sounder in a gale.`)}

When the chaise comes round he has gained nine pounds by the steelyard in the granary, and he shakes hands with you twice.`; }},
    {t:'Give him the book-room, the old charts, and yourself.', if:() => T('captain'), go:() => { leaveDone(); add({family:1}); reg('edmund',3,'You went over his service with him, as one officer with another');
      return `You have the old charts down, and the decanter up; and for eleven evenings together the book-room door is shut upon the two of you.

He takes you through everything that he has seen, upon the table-cloth, with the snuffers for the Thetis, and a walnut for whatever she was chasing. You find that you have an opinion upon each of his actions; and that he, who would hear nothing at nineteen, hears every one of them out. On the ninth evening he asks what he has wanted to ask you, he says, these ten years: what a Captain does when he is afraid.

“He goes forward, Edmund, and finds fault with a gun. I never knew it fail.”${crewAboard() ? `

Tarbuck, who has had his ear to the door upon every one of the eleven evenings, pipes him over the side at the lodge gate.` : ''}`; }}
  ]});

const boyPort = () => navRank() >= 2 ? 'to Falmouth, for the Halifax packet' : 'to Portsmouth';
ev({ id:'navYoungster', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1811, to:1812, cond:() => edmServes('navy') && navRank() >= 1 && !S.peril, title:'One Place upon the Quarterdeck',
  text:() => `Edmund writes upon a whole sheet, which is a thing he does when he wants something done for him.

“${navRank() >= 2 ? 'Halifax' : 'Spithead'}. My dear Father, ${navRank() >= 2 ? `I have one place upon my quarterdeck that is not promised to an Admiral, and it is the only thing in the ${navShip()} which is mine to give` : `Captain Trefusis, having filled the quarterdeck of the Thetis with his cousins, finds that he has a place over; and as he knows no other boys, he has made me a present of it`}.

I have had three letters from Hatherley within the month, by which I perceive that the thing is known. Lord Cullerne writes that he has a great-nephew, Master Augustus Bligh, who is twelve, and has been sent home from Eton for putting gunpowder into a master’s candle; and his lordship thinks that the sea would answer. Mr Hartopp writes, much against his will, as he tells me, that his youngest boy George cannot be got to look at a turnip, and has taught himself the use of the globes, and the half of Hamilton Moore, out of a book.

The third is in a round hand, upon ruled lines, from Thomas Bunce, who cleans your knives. He is Mrs Bunce’s great-nephew, and fourteen. He says that he has heard my letters read out in the servants’ hall since he was eight, which I did not know was done; and that he can box the compass, and name every sail that a ship carries. Captain Holloway’s father, I may say, kept a chandler’s shop at Deal.

I can take one. Whichever it is, I shall offend two houses by it; and as they are your neighbours, and not mine, I had rather that you chose.

Your affectionate son, Edmund.”

What Mrs Bunce thinks is not known. But your knives, this morning, have been cleaned twice.`,
  choices:[
    {t:'Master Bligh. An Earl’s great-nephew is ballast worth the carrying.', go:() => { fl('navYoungster', 'bligh'); befriend(); add({standing:1}); reg('cullerne',2,'Edmund took his great-nephew to sea'); reg('hartopp',-1,'His boy George was passed over for an Earl’s nephew');
      return `Master Bligh goes ${boyPort()} in the Castle chariot, with a servant, three trunks, and a letter from his great-uncle to his Captain, of which Edmund sends you a copy.

“Boy’s a nuisance. Don’t drown him. Cullerne.”

In his first month at sea the young gentleman is sick for nine days, is sent to the mast-head for eleven several offences, and puts gunpowder into nothing, the Gunner having the key. In his third he can take the sun at noon, and work it; and Edmund writes that he would not change him now for the Admiral’s.

His lordship, meeting you at the Sessions, asks whether the boy is alive. Being told that he is, and likely to do well, he says that it is more than Eton could manage; and there comes down from the Castle the next morning a haunch, with the keeper’s compliments.`; }},
    {t:'George Hartopp. He has got it by himself, out of a book.', go:() => { fl('navYoungster', 'hartopp'); add({goodwill:1}); reg('hartopp',2,'Edmund took his boy George to sea'); reg('cullerne',-1,'His great-nephew was passed over for a farmer’s boy');
      return `Mr Hartopp brings the boy over himself in the gig, to hear it from your own mouth; and having heard it, he tells him before your face that the sea has no capabilities whatever, that salt water never yet grew a blade of anything, and that he is to have forty pounds a year, and to write upon the first of every month.

He writes upon the first of every month. Mr Hartopp, who was never known to read anything aloud but the Annals of Agriculture, reads these at his own table to whoever dines there: the variation of the compass off the Lizard; the weed that will grow upon a ship’s copper in eleven weeks; and the opinion of Mr George Hartopp, Midshipman, that a ship’s company of a hundred and twenty is fed without the smallest regard to a rotation.

At the spring sowing he has four acres under ${navRank() >= 2 ? 'a Nova Scotia oat' : 'a Baltic rye'}, which came home to him in the foot of a stocking.`; }},
    {t:'Thomas Bunce. He asked for himself.', go:() => { fl('navYoungster', 'bunce'); add({family:3, goodwill:3, standing:-2}); reg('cullerne',-1,'You sent your knife-boy to sea before his great-nephew'); reg('edmund',1);
      return `The county has it within the week, that Mr ${S.sur} has refused an Earl’s nephew, and sent his knife-boy to be an officer; and at the Sessions dinner old Mr Tamworth desires to be told whether the scullion is to have the next vacancy upon the bench.

Thomas Bunce goes ${boyPort()} outside the coach, in a jacket cut down from one of Edmund’s, with a sea-chest that the estate carpenter made in two nights, and would take no money for. He is entered as a Volunteer of the first class, and messes with the young gentlemen; who were disposed for a week, Edmund writes, to ask him about blacking, until he had fought two of them, upon which the subject was dropped.

Of Mrs Bunce it is known only that a plum cake of nine pounds goes to the coach upon every quarter day, directed in the round hand of the still-room maid; and that the Navy List, which used to lie in the book-room, is now to be asked for at the housekeeper’s door.`; }}
  ]});

const boyLine = () => ({bunce:` Mr Bunce took her into port, as prize-master’s mate, and laid her alongside the wharf without starting a plank; which I mention that it may be told in the housekeeper’s room.`,
  hartopp:` Young Hartopp has taken an inventory of her fish, and written to his father upon the value of it as a dressing for light land.`,
  bligh:` Mr Bligh, who went in the boat, complains to me that the master has no respect for rank; and I have told him that he must expect to meet with a good deal of that upon this coast.`})[S.flags.navYoungster] || '';
ev({ id:'navAmerica', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1812, to:1813, cond:() => edmServes('navy') && navRank() >= 1 && !S.peril && (S.year === 1813 || S.season === 3), title:'A Cousin from Newburyport',
  text:() => `Two letters are brought up from the lodge together, of which one has been seven weeks at sea, and the other a day and a half upon the Reading road.

The first is Edmund’s.

“Halifax. My dear Father, We have taken the brig Prudence of Newburyport, with fish and staves for the Havannah; and her master, upon my going on board to take possession, asked my name, had it spelt to him, and gave me his hand. He is Captain Hezekiah ${S.sur}. His great-great-grandfather, he says, went out of Berkshire in the year 1635 with Mr Parker, the minister of Newbury; and they called the place Newbury, that nobody might have the trouble of learning a new name. He carries the pedigree in the lid of his sea-chest. I could find no fault in it; and the Court here has condemned his brig.${boyLine()}

He goes to England in the convoy, a prisoner, and is to be upon his parole at Reading. I think that you will hear from him. He bears me no ill will whatever, and says that he would have done the same by me, only smarter.

Your affectionate son, Edmund.”

The second is upon a half-sheet, in a hand like print.

“Reading, at Mrs Lovegrove’s, a baker. Sir, I take it that I am your cousin in the seventh degree. Your son has my brig, in the way of his business, and I do not write about her. The Agent allows me one shilling and sixpence a day, and to walk one mile upon the turnpike road, as far as a stone that says so. Hatherley, they tell me, is fourteen miles. There is in your church, if nobody has moved it, the book where Nathaniel ${S.sur} was christened in the year 1611; and I should like to read it. I ask nothing else. In my country a man does not sign himself anybody’s humble servant unless he is so; and I am therefore,

Your kinsman, Hezekiah ${S.sur}.”${T('soldier') ? `

You were two years in the Carolinas under Lord Cornwallis, and saw the backs of a good many of his countrymen, and upon one afternoon at Guilford their faces; but you never before had a letter from one.` : T('captain') ? `

You took eleven of their privateers in the last war, and dined several of their masters in your own cabin; who were to a man the best seamen, and the worst prisoners, that you ever had in a ship.` : ''}`,
  choices:[
    {t:'Get him leave of the Agent, and have him to the Hall.', go:() => { fl('navAmerica', 'hall'); add({family:2, goodwill:2, standing:-2}); reg('edmund',1,'You had his American prisoner to the Hall, as a cousin');
      return `The Agent for prisoners at Reading, upon a magistrate’s undertaking in writing, gives him fourteen days; and he walks the fourteen miles, with a bundle, in three hours and a half.

He is a spare man of fifty, in a brown coat, who takes off his hat to ${hh('Henrietta', 'the church')}, and to nobody else. He shakes hands with the footman. He asks ${steward()} what the land lets for by the acre, and what it would fetch; and having worked the sum upon his thumb-nail, he informs the first tenant that he meets, that a man in Massachusetts who had paid so much rent for so many years would by this time own the farm.

The register is fetched out of the parish chest. He finds Nathaniel in the year 1611, between a Pryor and a Mabbett; copies the entry into his pocket-book; and stands afterwards for some time in the churchyard with his hat on, reading the stones, upon which there is hardly a name, he says, that he has not left alive in Newburyport over a shop door.

On the fourteenth day he walks back. He leaves behind him a receipt for a pudding of Indian corn, which Mrs Bunce is reported to have read through, and put into the fire; and in the under-footman a habit of shaking hands with the company, which it takes the house a month to break.`; }},
    {t:'Send him a ten-pound note and a ham; and keep to your own side of the war.', go:() => { fl('navAmerica', 'ten');
      return `You send him a ten-pound note of Tidmarsh’s bank, a ham, and a civil letter of one side, in which you regret that the times do not admit of more.

The ham is acknowledged by return; and the note comes back, pinned to the acknowledgment.

“Sir, I thank you for the ham, which was a present, and which Mrs Lovegrove has boiled. The money I return. A man may take victuals of his cousin in any war; but I find that I cannot take a subsidy from one of King George’s magistrates in this one. If you are ever a prisoner at Newburyport you shall have the same from me, and may send back the money likewise. Hezekiah ${S.sur}.”

You lay the note in the drawer. ${steward()}, who has entered the ham under Charities, is told to strike it out, and to enter it under Family.`; }},
    {t:'Ride to Reading, and see what manner of man it was that you fought.', if:() => T('soldier') || T('captain'), go:() => { fl('navAmerica', 'reading'); add({family:1, standing:1}); reg('edmund',2,'You rode to Reading, and sat down with his American prisoner');
      return `You find him in the room over the baker’s shop, mending his own shoe; and he does not get up until he has finished the stitch.

It appears within the quarter of an hour that his father ${T('soldier') ? 'stood at Guilford Court House, behind a rail fence, in front of your own regiment' : 'was master’s mate of a Salem privateer in the year ’79, and was taken off Cape Ann by a frigate which may very well have been the Dryad'}; and you sit down with him at the baker’s table, and ${T('soldier') ? 'fight the afternoon over again with a quartern loaf for the fence, and four rolls for the Guards' : 'run the chase over again with a quartern loaf for the frigate, and a roll for the privateer'}. He holds that ${T('soldier') ? 'the Militia stood for two fires' : 'she was outsailed, and never outfought'}. You hold otherwise. Mrs Lovegrove sends up twice, to know whether the gentlemen will have candles.

You walk with him afterwards as far as his milestone, and a hundred yards beyond it, upon your own authority as a magistrate.

“If they had sent you out to us in the year ’75, sir, to ask and not to order, I believe that we should be paying your taxes to this day. It was a mercy that they sent the others.”`; }},
    {t:'Let it lie. He is the King’s enemy, and writes like one.', go:() => { fl('navAmerica', 'none'); add({standing:1}); reg('edmund',-1,'You would not answer his American prisoner');
      return `You put the half-sheet behind the clock, and it is not answered.

In the month following, a prisoner upon his parole at Reading is taken up by the constable of Theale, four miles beyond his stone, walking westward with a loaf in his pocket. Being carried before the nearest magistrate, he says only that he was going to read a book in a church; and he is sent to the hulks at Chatham.

Old Mr Tamworth, who committed him, tells it at the Sessions dinner. He cannot recollect the fellow’s name, but believes that it was something like your own.`; }}
  ]});

/* ================= The rail =================
   The papers of Edmund's service were left to the wandering pool; and that pool, as the game has grown, is reached in about one quarter out of eight,
   the rest being taken by dated papers and by papers queued. So each paper of the service is now sent for within its own years: likelier every quarter,
   and certain in the last three. A dated paper keeps its day, and the sale by order waits for nothing; whatever else was due is read the quarter after.
   Nothing is kept on S, so a save made before the rail was laid picks it up at the next quarter day. */
const RAIL = ['navCommission', 'navPress', 'navHamper', 'navPrize', 'navStove', 'navWound', 'navClarence', 'navBasque', 'navCommander', 'navLeave', 'navYoungster', 'navAmerica', 'navPost', 'navPeace', 'navBoney',
  'armLieutenancy', 'armCompany', 'armYork', 'armWound', 'armBrevet', 'chStipend', 'chPresentation', 'chQueen'];
/* The royal paper of each calling goes before the rest: it is sent for as though its years ran out six quarters sooner (Ned, 30 Nov 2026: about three sons in four are to meet their Prince). */
const ROYAL_RAIL = ['navClarence', 'armYork', 'chQueen', 'edmTourNaples'];
function railDue(){
  if ((FIXED[S.year + '-' + S.season] || []).some(e => !e.cond || e.cond())) return null;
  if (S.queue.some(x => x.id === 'hammer' && x.at <= S.t)) return null;
  let last = -9, best = null;
  for (const id of RAIL){ const e = byId(id), was = S.seen[id]; if (!e) continue; if (was !== undefined) { last = Math.max(last, was); continue; }
    if (S.year < e.from || S.year > e.to || (e.cond && !e.cond())) continue;
    const left = e.railLeft ? e.railLeft() : Math.max(1, (e.to - S.year) * 4 + 4 - S.season - (ROYAL_RAIL.includes(id) ? 6 : 0)); if (!best || left < best.left) best = {id, left}; }
  if (!best) return null;
  if (best.left > 3 && (S.t - last < 2 || !chance(1 / (best.left - 2)))) return null;
  return best.id; }
/* His letters ride behind the papers: when nothing has come from him in two years, and nothing else is waiting, one is looked for. */
function letterDue(){ const e = byId('edmundLetter'); if (!e || S.year < e.from || S.year > e.to || !e.cond()) return false;
  if (F('henriettaAway') && atHall(e)) return false;
  if ((FIXED[S.year + '-' + S.season] || []).some(x => !x.cond || x.cond()) || S.queue.some(x => x.id === 'hammer' && x.at <= S.t)) return false;
  let last = S.seen.edmundLetter === undefined ? -9 : S.seen.edmundLetter; for (const id of RAIL) if (S.seen[id] !== undefined) last = Math.max(last, S.seen[id]);
  if (S.t - last < 8 || S.queue.some(x => x.at <= S.t)) return false;
  return chance(0.4); }
/* What was queued is no longer put off a quarter by a paper of the rail: it is left due, and follows as the second paper of the quarter (pacing.js).
   Put off, the Emperor’s cross was pushed from quarter to quarter through 1814 and 1815, and was never once read. */
{ const pick = pickEvent; pickEvent = function(){ const id = railDue() || (letterDue() ? 'edmundLetter' : null); if (!id) return pick();
    return id; }; }

/* ================= The Tour, in wartime =================
   The son who was once kept at home is sent abroad instead, with a tutor: round the French by Hamburg, Vienna, Naples and Constantinople,
   France, Holland and the north of Italy being shut. While he is gone S.flags.edmund is 'tour', and every paper and letter of the house
   or the service stands off of itself. He comes home in 1800 or 1801 and is 'home' again, so that all the home papers follow as they did;
   what he was is kept in edmTour (early, done, verdun) and not in edmWas, which belongs to the services.
     edmTourVienna (1797)      two letters under one cover; tourMind (tutor, horse); or fetched home, edmTour 'early'
     edmTourNaples (1798-9)    Nelson, the Hamiltons, Prince Augustus; tourBuy (the Bacchus), sussexMan (the fifty pounds), augustusSeen
     edmTourCrate (1799-1800)  the nine cases; tourMarble (hall, garden, sold)
     edmTourHome (1800-1)      he is back; home, or an ensigncy at five-and-twenty
     paris (1802, events1)     a travelled son asks to winter there with Mr Peploe; tourParis 'winter'
     edmTourDecree (1803)      follows a winter at Paris: the decree of 2 Prairial; tourHeld, tourOut (bought, fox, wait)
     edmTourBack               out of Verdun; edmTour 'verdun'
   The answer "Let him choose for himself" upon edmundFuture draws evenly from the army, the Navy, the Church and the Tour.
   Persons: the Reverend Mr Jasper Peploe, Fellow of Magdalen, Dr Gall's sister's son; Tom Wadley out of the stables. */
const onTour = () => E() === 'tour' && !F('edmundDead') && !F('tourHeld');
const tourSetOut = lead => `${lead}

Dr Gall has a sister’s son, the Reverend Mr Jasper Peploe, Fellow of Magdalen, who has published an Essay upon the Tombs of the Etruscans without having been nearer to Etruria than Henley; and who engages, for a hundred a year and his expenses, to carry a young gentleman round the French by Hamburg, Berlin, Dresden and Vienna, and to bring him back with some German and no debts.

They sail from Yarmouth in the Cuxhaven packet before the month is out, with Tom Wadley out of your stables to see to the trunks. ${hh(`Henrietta has been over the map with a pin, and has found no battle marked within two hundred miles of the road.`, `Gay Street writes for the route; and, having had it, writes again to ask which of those places is in the war.`)}`;
const goTour = () => { fl('edmund', 'tour'); fl('tourAt', S.year); if (!F('gallDead')) reg('gall', 1, 'You employed his nephew'); };

also('edmundFuture', {t:'Let him choose for himself.', note:'up to £450', go:() => { const way = ['army', 'navy', 'church', 'tour'][Math.floor(Math.random() * 4)];
  if (way === 'army') { const old = T('soldier'); fl('edmund', 'army'); add({money: old ? -60 : -450}); reg('edmund', 3, 'You let him choose, and he chose the colours'); reg('henrietta', -1, 'He chose the wars himself');
    return `“You are twenty, Edmund. Choose; and I will pay for it once.”

He is gone from the table before the coffee is cold. At dinner there lies beside your plate a half-sheet, upon which he has written ${old ? `the name of Lieutenant-General Stanwix at the Horse Guards, whom he has heard you speak of since he was in petticoats, and under it “sixty pounds, for the outfit”` : `the direction of Mr Cox, the army agent in Craig’s Court, and under it, twice underlined, the regulation price of an ensigncy in the 52nd Foot: four hundred and fifty pounds`}.

The Gazette has him within six weeks. ${hh(`Henrietta reads the half-sheet twice. “It is his own hand,” she says; and when the coat comes down from London, it is she who finds that a button wants moving.`, `You send the half-sheet on to Gay Street; and it comes back with “his own hand” written beneath the sum, and a pattern for a flannel waistcoat.`)}`; }
  if (way === 'navy') { fl('edmund', 'navy'); reg('edmund', 3, 'You let him choose, and he chose the sea'); reg('henrietta', -1, 'He chose the sea himself');
    return `“You are twenty, Edmund. Choose; and I will stand to it.”

He is out of the house by six the next morning; and it is known at breakfast that he has ridden to Wyvern, to put a letter of his own into the Portsmouth bag. The answer comes to you. It is from Captain Holloway of the Thetis, thirty-two guns, ${T('captain') ? 'who was your second lieutenant in the Dryad' : 'who served with your uncle'}.

“Sir, Your boy writes that he is twenty and will learn. He is six years too old. Send him. Holloway.”

${hh(`Henrietta packs the chest herself; and having found the Captain’s letter in the pocket of the blue coat, she reads it, and puts it back where it was.`, `A chest of linen comes from Bath, directed to him; and with it four lines to you, which begin, “Since he would have it so”.`)}`; }
  if (way === 'church') { fl('edmund', 'church'); add({family:2}); reg('edmund', 1, 'The Church was his own choice'); reg('henrietta', 3); if (!F('gallDead')) reg('gall', -1, 'Dislikes being reminded he is mortal');
    return `“You are twenty, Edmund. Choose; and I will stand to it.”

He is two evenings in the gun room with the Army List, and a pencil.

“There were nine Ensigns in the 52nd in the year ’93, sir. Four of them are living; and one of the four has both his legs.” He shuts the book. “Dr Gall has held Hatherley these thirty years, and has buried every curate that he ever had.”

He goes up to Oriel in October to read for orders, with a fowling piece at the bottom of his trunk. ${hh(`Henrietta, who has asked for this in her prayers since he was breeched, will not have it spoken of at dinner, for fear that he should hear himself congratulated.`, `Gay Street, upon being told, sends him a Greek Testament, and you a letter of one line.`)}`; }
  goTour(); reg('edmund', 2, 'You let him choose, and he chose to see the world');
  return tourSetOut(`“You are twenty, Edmund. Choose; and I will pay for it.”

He is two days in the library with the globe, which nobody has turned since your uncle died; and upon the third he comes to you with a finger upon Hamburg.

“France is shut, sir, and Holland; and they say the Pope will be next. But a man may go round by the north. I should see every army in Europe upon the road, and not be obliged to belong to any of them.”`); }});

ev({ id:'edmTourVienna', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1797, to:1797, cond:() => onTour(), title:'Two Letters under One Cover',
  text:() => `A cover is come from Vienna by way of Hamburg, with four and tenpence to pay upon it; and there are within it two letters, of which the longer is not from your son.

“Vienna, 9th April. Sir, I think it my duty to acquaint you that we are not at Dresden. It was settled between us at Prague that we should go north to the Elector’s gallery, where there is a Madonna of Raphael, and a cabinet of antique marbles little inferior to any out of Italy; but Mr Edmund having learnt at the post-house that the French were within eleven marches of this city, we came south. The Court has sent its plate into Hungary. The students of the University are enrolled as volunteers, and are drilled every morning upon the glacis; and Mr Edmund, who is not a student of the University, is drilled with them, in a borrowed coat, having been taught the words of command by a baker. I have seen in five weeks one object of antiquity. It was a Roman milestone; and the horse would not stand. I beg to know by what authority I am to act. I am, Sir, your obedient humble servant, J. PEPLOE.”

The other is upon a half-sheet.

“My dear Father, General Bonaparte is at Leoben, four days from here, and the Archduke between. I never was so well in my life. Mr Peploe is a very learned man, and ought to be at Dresden. I have a horse upon hire at a ducat the week, and it is ruining me; a hundred pounds would buy him, and a saddle. Your dutiful son, Edmund.”

${hh(`Henrietta asks for the map, and for her pin.`, `You send both on to Gay Street; and they come back pinned together, with the word “Leoben” underlined in each.`)}`,
  choices:[
    {t:'Write that Mr Peploe is to be obeyed, and Dresden seen.', go:() => { fl('tourMind', 'tutor'); add({family:1}); reg('edmund', -1, 'You put him under Mr Peploe at Vienna');
      return `Your letter is three weeks upon the road; and before it is at Vienna the preliminaries of a peace have been signed at Leoben, the volunteers have had the Emperor’s thanks upon the glacis, and the borrowed coat has gone home to its owner.

They go to Dresden. Mr Peploe writes eleven sides upon the Madonna of Raphael, and incloses a drawing of an antique foot. Edmund writes that the Madonna is very fine, and has a green curtain; after which he gives two sides to the Elector’s Foot Guards, whose buttons he has counted.`; }},
    {t:'Send the hundred pounds, for the horse.', note:'£100', go:() => { fl('tourMind', 'horse'); add({money:-100}); reg('edmund', 2, 'You bought him a horse at Vienna'); reg('henrietta', -1);
      return `Tidmarsh gives you a bill upon a house at Hamburg, good at Vienna for nine hundred florins.

It buys a grey Hungarian horse of fifteen hands, with a Turkish saddle; and upon the very morning that Edmund first rides him out to the glacis, the preliminaries of a peace are signed at Leoben, and the volunteers are sent home with the Emperor’s thanks.

“I have therefore ridden out to look at the Archduke’s army, which is going into quarters,” he writes. “Mr Peploe came after me in a calash, with his back to the horses. He has found a Roman altar at Petronell, and is in charity with us all.”`; }},
    {t:'Tell Mr Peploe that he has no authority, and never had.', go:() => { fl('tourMind', 'none'); reg('edmund', 1, 'You gave Mr Peploe no authority over him');
      return `You write to Mr Peploe that he was engaged to carry a young man round the French, and not to command him; that you have yourself had the command of him for twenty years, and can show nothing for it; and that he is to keep the accounts, and his temper.

The answer is from Edmund, and is dated at Trieste. The preliminaries were signed at Leoben upon the 18th; the volunteers were thanked, and sent home; and Mr Peploe, having read your letter twice, asked to be shown upon the map where there was any thing Roman.

“I have found him Pola, sir, which has an amphitheatre; and he has paid for the boat himself.”`; }},
    {t:'Fetch them both home by the next packet.', go:() => { fl('edmund', 'home'); fl('edmTour', 'early'); add({family:2}); reg('edmund', -2, 'You fetched him home from Vienna'); reg('henrietta', 2);
      return `They are landed at Yarmouth in the last week of June, having come by Dresden, which they passed through in the night.

Edmund is an inch taller, and has thirty words of German, which he tries upon the dogs. He lays out on the library table a plan of Vienna, with the French put in by himself in red ink, at four days’ distance; and when you have both looked at it for some minutes, he rolls it up, and goes round to the stables to ask what has been done with his mare.

Mr Peploe returns to Magdalen. His account for the eleven months comes by the same post as his thanks.`; }}
  ]});

/* What the Prince says of the squire. */
const augustusKnows = () => F('foxite') ? `Afterwards he asked my name, and my county; and said that he had heard of a Berkshire gentleman of that name who dined with Mr Fox’s friends, and that he should dine with them himself, if his father did not read the newspapers.`
  : T('captain') ? `Afterwards he asked my name; and whether I was any thing to the Captain ${S.sur} who had the Dryad. I said, his son. He said that his brother William had always a great regard for any officer whom the Admiralty had not promoted.`
  : `Afterwards he asked my name, and my county; and being told Berkshire, he said that he knew it very well, having been flogged in it by three several tutors.`;

ev({ id:'edmTourNaples', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1798, to:1799, cond:() => onTour() && (S.year > 1798 || S.season >= 3), title:'His Royal Highness Sings',
  text:() => `The letter is dated at Naples upon the first of October. It has come home in a King’s ship with the Admiral’s despatches, and there is nothing to pay.

“My dear Father, We came down the Gulf from Trieste in a brig of Ragusa, nineteen days, upon seventeen of which Mr Peploe was not seen; and being put ashore at Manfredonia among the goats, we crossed the mountains upon mules. He is recovered. Sir William Hamilton, our Minister, has shown him seven hundred vases, and has carried us both up Vesuvius; where Sir William has been above sixty times, and of which he speaks as another man would of his own kitchen chimney.

Upon the 22nd of last month Sir Horatio Nelson came into the bay in the Vanguard, from the mouth of the Nile, where he has burnt or taken eleven French sail of the line. He has one arm, and a cut over the eye, and is the smallest man that I ever saw in a blue coat. Lady Hamilton gave a supper upon his birthday to eighteen hundred persons, and I was one.

Prince Augustus was another. He is the King’s sixth son, and five-and-twenty; he stands six feet three; he has an asthma which will not let him lie down, so that he sleeps in a chair, and lives abroad for the air; and he sings. He sang for an hour after supper, in Italian. ${augustusKnows()}

Now for business. A dealer in the Strada di Chiaia has a marble Bacchus, dug at Pozzuoli, wanting the head, and with him a parcel of painted vases; and Sir William says that a hundred and twenty guineas is nothing for them, and that the French will have them for less. And one of the Prince’s gentlemen has let me know that His Royal Highness’s remittances are two quarters behind, and that fifty pounds, from a private gentleman, would be remembered.

I have my quarter’s credit, and no more. What am I to do? Your affectionate son, Edmund.”`,
  choices:[
    {t:'Buy the Bacchus, and the vases.', note:'£126', go:() => { fl('augustusSeen'); fl('tourBuy'); add({money:-126}); reg('edmund', 1, 'You bought him his Bacchus');
      return `Tidmarsh’s bill goes out by the Hamburg mail, and is at Naples in December; in which month the King of Naples marches upon Rome, and runs back from it, and the whole Court goes on board the Vanguard by night, with the French at Capua.

Edmund’s next is from Palermo. The dealer, he writes, was paid upon the Tuesday, and would have taken the half upon the Thursday. The nine cases went down to the mole on a cart, behind the Queen’s; and Sir William has found them room in a hired transport, his own vases being gone home already in the Colossus.

“Mr Peploe saw every case nailed down. He was then two days ill in the bay, before the anchor was up.”`; }},
    {t:'Let him oblige the Prince.', note:'£50', go:() => { fl('augustusSeen'); fl('sussexMan'); add({money:-50, standing:2}); reg('edmund', 1);
      return `Tidmarsh, who has lent to a Duke before now, asks only whether there is a second name upon the note; and being told that there is not, he sends the fifty pounds by Hamburg, and enters it against you.

The Prince gives his note of hand at twelve months. He has Edmund three times to breakfast, to be sung to, and once to hear a clock that he has bought; and upon the night in December when the Court goes on board the Vanguard, with the French at Capua, it is one of His Royal Highness’s gentlemen who knocks at the door in the Chiaia at two in the morning, so that Edmund and Mr Peploe are in a boat by three.

They are at Palermo within the week. The twelve months run out there; and the note is not spoken of, upon either side.`; }},
    {t:'Buy the Bacchus, and oblige the Prince.', note:'£176', go:() => { fl('augustusSeen'); fl('tourBuy'); fl('sussexMan'); add({money:-176, standing:2}); reg('edmund', 2, 'You bought him his Bacchus');
      return `Tidmarsh makes the two sums into one bill, for a hundred and seventy-six pounds; and having asked whether it is the Prince or the Bacchus that he is to think of as the security, and been told that he may take his choice, he sends it by the Hamburg mail, and enters the whole against you.

It is at Naples in December. The dealer is paid upon the Tuesday; and upon the Wednesday His Royal Highness, who has given his note of hand at twelve months, comes down to the Strada di Chiaia to see what a private gentleman buys, walks twice round the Bacchus, and sings to him.

Edmund’s next is from Palermo, the King of Naples having marched upon Rome and run back from it, and the whole Court gone on board the Vanguard by night, with the French at Capua.

“One of the Prince’s gentlemen knocked at two in the morning, and we were in a boat by three; and as His Royal Highness’s cart was going down to the mole with his clocks, our nine cases went upon it, and are in a hired transport. Mr Peploe saw every one nailed down. I have the note safe. The Prince has twice asked me whether I have it.”`; }},
    {t:'Tell him to keep his money, and his eyes open.', go:() => { fl('augustusSeen'); add({family:1});
      return `You write that a Bacchus without a head is no rarity in Berkshire, and that a Prince who wants fifty pounds will be found to want a hundred.

The letter overtakes him at Palermo; the Court having gone on board the Vanguard by night in December, with the French at Capua, and every English traveller after it in whatever would float. Sir William’s vases, he writes, went home before in the Colossus. The dealer in the Strada di Chiaia put up his shutters upon the Thursday; and by the Saturday, as Mr Peploe was assured upon the mole, a Bacchus was to be had in Naples by any man who would carry him.`; }}
  ]});

ev({ id:'edmTourCrate', weight:40, hen:false, at:'hall', who:() => null, from:1799, to:1800, cond:() => F('tourBuy') && !F('tourMarble') && S.seen.edmTourNaples !== undefined && S.t - S.seen.edmTourNaples >= 2, title:'Nine Cases from the Mole',
  text:() => `The Colossus, seventy-four, coming home from the Mediterranean with Sir William Hamilton’s vases in her hold, went ashore upon Scilly in December, and is in pieces; so that the Mercury gives the finest collection in Europe as lying in eight fathoms. Edmund’s nine cases, which nobody thought worth a King’s ship, came in a hired transport, and are at Portsmouth.

The Custom House, having no duty in its book for a heathen god, has rated him as wrought marble, by the hundredweight, and the vases as earthenware; and eleven pounds four shillings being paid, the whole comes up the Kennet to Wyvern wharf in the Good Intent.

They are opened in the hall. There are one-and-thirty vases, black, with figures in red, of which the greater part are gentlemen running after one another without their clothes. There is the Bacchus, five feet two as he stands, wanting the head and the right arm. And in the ninth case, by itself, in a great deal of straw, there is a head; which is tried upon him by ${steward()} and two footmen, and is found to be that of a Roman lady in middle life.

A letter was in the straw with her, directed to Mrs Bunce.

“Mrs Bunce Maam, I rite by the Box to say we are saf at Pallermo wich is a Hiland. The Napples peeple eats long wurms of paist with there fingers and I have eat them. Mr Edmund is brown as a gipsy. Mr Peplo was sick in the bote. The Stone Man is a hethen but Mr Peplo says he is very old so no harm. Pleas to tell Sarah I have a corral for her. Yr humbel servt Thos Wadley.”

${hh(`Henrietta has had a sheet put over the Bacchus, until it is settled where he is to stand.`, `A sheet has been put over the Bacchus; and it is understood below stairs to have been done by Mrs Bunce, upon her own authority.`)}`,
  choices:[
    {t:'Stand him in the hall, facing the door.', note:'£11', go:() => { fl('tourMarble', 'hall'); add({money:-11, standing:3}); reg('edmund', 1, 'You stood his Bacchus in the hall'); if (!F('gallDead')) reg('gall', -1, 'There is a heathen in your hall');
      return `He is set upon a block of Portland stone between the barometer and the stairs, where the light from the door takes him full upon the chest.

The county comes to see him.

“He ain’t all there,” says Lord Cullerne, having walked twice round him with his hands behind his back. “What did you give?”

Mr Hartopp enquires into the capabilities of antique marble for burning into lime. ${F('gallDead') ? 'The vicar, who dines upon Sunday, is given the chair with its back to him.' : 'Dr Gall, who dines upon Sunday as he always does, takes the chair with its back to him, and is some time upon the Second Commandment.'}

The Roman lady has the library chimney-piece. The vases are in the still-room, upon the top shelf, with their figures to the wall.`; }},
    {t:'Put him at the end of the lime walk.', note:'£11', go:() => { fl('tourMarble', 'garden'); add({money:-11, family:2, goodwill:1});
      return `He goes out upon a hurdle, with four men to it, and is set up at the end of the lime walk, with his back to the yew hedge.

By Midsummer there is a wren’s nest in the hollow of his neck. The village walks up of a Sunday evening to look at him over the ha-ha; and it is settled at the Bell, upon Jem Pryor’s authority, that he was a Frenchman, and that Mr Edmund had the head off him at Naples.

The Roman lady has the library chimney-piece.`; }},
    {t:'Take Lord Cullerne’s two hundred guineas for him.', note:'+£199', go:() => { fl('tourMarble', 'sold'); add({money:199}); reg('edmund', -2, 'You sold his Bacchus to the Castle'); reg('cullerne', 1, 'You let him have the Bacchus');
      return `Lord Cullerne, who has heard of the cases from the wharfinger, sends a note by a groom.

“Hear you have a marble. Have had a niche empty at the Castle these thirty years. Two hundred guineas, and I send the wagon. C.”

The wagon comes upon the Thursday. The Bacchus is carried up the great stair at Cullerne, and proves to be four inches too tall for the niche; whereupon the Earl, who will not have the niche touched, has the four inches taken off the pedestal.

You write to Palermo that the marble has fetched seventy-four guineas above what was given for it. Edmund’s answer makes no mention of any marble; and he is again, at the foot of it, your dutiful son.`; }}
  ]});

ev({ id:'edmTourHome', weight:40, hen:false, at:'hall', who:() => 'edmund', from:1800, to:1801, cond:() => onTour() && (S.year > 1800 || S.season >= 1), title:'Mr Peploe Delivers His Charge',
  text:() => `A post-chaise from Falmouth sets down at the door two gentlemen and a servant, at whom the dogs bark.

The first out is Mr Peploe, yellow from an Athenian fever, with a roll of drawings under each arm; who stays only to say that he has measured the temple of Minerva in every one of its members, and that he is your obliged servant, before he walks on to ${F('gallDead') ? 'the coach' : 'the vicarage'}. Tom Wadley has a string of coral in his hat, and speaks to the leaders in Italian. The third is Edmund. He is burnt brown; he wears upon his upper lip what this parish has hitherto seen only upon foreigners in prints; and he carries a Turkish pipe of five feet, which would not go into the chaise except by both windows.

${hh(`Henrietta holds him off at arm’s length, to look at the lip; and then she does not.`, `He is gone to Bath by the next coach, lip and all; and is back in four days, without it.`)}

After dinner he turns his glass about by the stem.

“I have seen the Archduke’s army, sir, and Lord Nelson’s fleet, and the Grand Signior’s Janissaries at their dinner; and I held Mr Peploe’s umbrella before all three. I am ${edmYears()}. What is to be done with me?”`,
  choices:[
    {t:'Give him the home farm, and the rent book.', go:() => { fl('edmund', 'home'); fl('edmTour', 'done'); add({family:3}); reg('henrietta', 2);
      return `He has the home farm at Lady Day, and the room over the book-room for his drawings.

He farms by the book. The book is Mr Arthur Young’s; and he has pencilled in the margin of it what he saw done in Saxony with clover, in Hungary with oxen, and in Sicily with nothing at all. He dines at six. He has taught the kitchen to boil macaroni, which comes up on Thursdays, and of which he is the only person at table to be helped twice.

The Turkish pipe hangs in the gun room, upon four pegs, over the fowling pieces.`; }},
    {t:() => `Buy him the ensigncy that he asked for ${inWords(S.year - 1796)} years ago.`, note:'£450', go:() => { fl('edmund', 'army'); fl('edmTour', 'done'); fl('armLtAt', S.year + 2); add({money:-450, family:-1}); reg('edmund', 3, 'You bought him his colours when he came home'); reg('henrietta', -2, 'You sent her son to the wars after all');
      return `Four hundred and fifty pounds go to Mr Cox in Craig’s Court; and within the month the Gazette has him, “to be Ensign, by purchase.”

He is the oldest Ensign in the 52nd by four years, and the only one who can ask his road in German, Italian and Romaic. The lip is suffered to remain, the Colonel having seen such things in Flanders.

Mr Peploe, upon being told, writes from Magdalen to enquire whether there are any antiquities at Chatham.`; }},
    {t:'Let him have a year to look about him.', go:() => { fl('edmund', 'home'); fl('edmTour', 'done'); add({family:1}); reg('edmund', 1);
      return `He looks about him. He rides to the Castle, and tells Lord Cullerne what the Neapolitans do with a boar; he dines with the Lovedays, the Tamworths and the Hartopps, and is asked at each table what he ate abroad; and upon wet days he is in the library with the globe, marking in pencil where he has been.

By harvest the pencil has gone round by the north to Constantinople, and home by the south. You look into the gun room at eight, and find him cleaning a fowling piece; you look in again at ten, and it is the same fowling piece, with the Gazette open upon the bench beside it.`; }}
  ]});

/* The peace of 1802. The house's own Paris paper stands; a son who has made the Tour asks to go with Mr Peploe, and to winter there. */
const travelled = () => !!S.flags.edmTour && E() === 'home' && !F('edmundDead');
after('paris', () => travelled() ? `Edmund has a letter by the same post, from Mr Peploe at Magdalen.

“The Apollo of the Belvedere is at Paris, sir, and the Laocoon, and the four bronze horses from Venice${S.flags.edmTour === 'early' ? '; none of which I was let stay abroad long enough to see' : '; all of which we went round the French to see, and could not come at, the French being there before us with packing-cases'}. They are put up in the Louvre, and shown to any foreigner upon his passport. Mr Peploe goes at his own charge. I should like to go with him, and to stay the winter.”` : '');
also('paris', {t:'Let Edmund go with Mr Peploe, and winter there.', note:'£200', if:() => travelled(), go:() => { fl('tourParis', 'winter'); add({money:-200, family:-2}); reg('edmund', 2, 'You let him winter at Paris'); reg('henrietta', -1, 'You sent Edmund to Paris, and not her'); later('edmTourDecree', Math.max(2, (1803 - 1795) * 4 + 1 - S.t));
  return `They cross in June, with sixty others, and a foot-rule.

Mr Peploe stands behind the Apollo for one whole morning, measuring; and he is home in October, the Fellows of Magdalen being then in residence. Edmund has two rooms in the Rue Saint-Honoré, over a print-seller, at four louis the month; and he has been presented at the Tuileries to the First Consul, among forty English.

“He asked me whether I had served. I said, No. He said, ‘C’est dommage,’ and went on to a Member for Yorkshire.”

He will follow Mr Peploe in the spring, he writes, when the roads are dry.`; }});

const tourHold = out => { fl('edmund', 'tour'); fl('tourHeld', S.year); fl('tourOut', out); add({family:-4}); };
ev({ id:'edmTourDecree', follow:true, hen:false, at:'hall', who:() => 'edmund', cond:() => S.flags.tourParis === 'winter' && E() === 'home' && !F('edmundDead') && !S.flags.tourOut, title:'Of an Age to Serve in the Militia',
  text:() => `The war is renewed. Lord Whitworth had his passports upon the twelfth of May; and the Courier of this morning prints, out of the Moniteur, a decree of the second of Prairial, by which every Englishman found in France between the ages of eighteen and sixty, being of an age to serve in the militia of his own country, is declared a prisoner of war.

Edmund’s letter is eleven days behind the newspaper, and has come round by Rotterdam.

“Verdun, upon the Meuse. My dear Father, I had my horses ordered for Calais upon the Tuesday; and upon the Monday night a gendarme came up to my rooms with a paper, and stayed supper. I am to live in this town, to go no farther than two leagues from the gates, and to be counted every morning at the Citadel, until there is a peace. ${F('kittyVerdun') ? 'Kitty and Mr Lyde are in two rooms over a pastry-cook’s, and I dine with them upon Sundays; he has found eleven mosses upon the ramparts, and she has drawn nine of them.' : F('lydeVerdun') ? 'There is a Mr Lyde here, of Shropshire, with a tin case; who asks me at every roll-call whether I have heard from Hatherley, and goes red.' : 'There are four hundred of us here already; among whom I count a Marquis, two Members of Parliament, and a clergyman who has opened a school.'}

I was five years asking you for a red coat, sir, and had none. The First Consul, who asked me in October whether I had served, has now made a militiaman of me upon his own authority, in order to take me prisoner.

It is said in the town that the Commandant has passports for the waters of Plombières, at three hundred pounds, lodged with Messrs Perregaux at Paris; and that Plombières is four days from the Rhine. I give it as I had it. Your affectionate son, Edmund.”`,
  choices:[
    {t:'Lodge three hundred pounds with Messrs Perregaux.', note:'£330', go:() => { tourHold('bought'); add({money:-330}); later('edmTourBack', 3);
      return `Tidmarsh, who had Edmund’s bills from Vienna and from Naples, and paid them, looks for some time at a bill upon Paris; and he finds that it may go round by a house at Hamburg, for thirty pounds more.

The three hundred are lodged in the name of a lady. Nothing is acknowledged. ${hh(`Henrietta, who bore the news, does not bear so well the four months of silence that come after it.`, `Gay Street, which bore the news, writes every week of the four months’ silence that come after it.`)}`; }},
    {t:'Ask the Duke of Sussex for a line to Mr Fox.', if:() => F('sussexMan'), go:() => { tourHold('fox'); add({standing:1}); later('edmTourBack', 4);
      return `His Royal Highness, who is Duke of Sussex since the year before last, has not paid the fifty pounds, and has not forgotten them. He writes the same evening to Mr Fox; and Mr Fox, who dined with the First Consul in September, and contradicted him across the table, writes to Monsieur de Talleyrand.

You are shown none of it. You have four lines from the Duke, in a hand that goes uphill, to say that the thing is in train; that such things are slow; and that he has a new clock, which he would be glad to have ${edmMr()} hear.`; }},
    {t:'Send him sixty pounds a year, and bid him keep his word.', note:'£60 a year', go:() => { tourHold('wait'); reg('edmund', -1, 'You left him at Verdun'); later('edmTourBack', Math.max(4, (1814 - 1795) * 4 + 1 - S.t));
      return `You write that he has given his parole, and that a ${S.sur} keeps it; that sixty pounds a year will be paid to him through Perregaux; and that no war lasts for ever.

His answer is five months in coming.

“I have your letter, sir, and shall keep my word. I have two rooms over a saddler’s, a subscription to the club, and a French master at twenty sous the lesson, who was a Marquis. Mr Peploe has sent me his Essay upon the Tombs of the Etruscans, with a request that I will read it; and as I am to be here until there is a peace, I have begun.”`; }}
  ]});

const tourFree = () => { fl('edmund', 'home'); fl('edmTour', 'verdun'); fl('tourFreeAt', S.year); delete S.flags.tourHeld; };
/* Queued for a passport bought or begged; dated as well, for the spring of 1814, since a paper only queued for that year waits behind the dated ones and may never be read. */
ev({ id:'edmTourBack', follow:true, fixed:'1814-0', hen:false, at:'hall', who:() => 'edmund', cond:() => E() === 'tour' && !!F('tourHeld') && !F('edmundDead'), title:'Out of France',
  text:() => S.flags.tourOut === 'bought' ? `He is at the door before the frost, in a carter’s blue frock, and a pair of wooden shoes in which he has walked from Plombières to the Rhine.

The passport cost what was named. It was good for the waters, and for one month; and upon the fifth morning of drinking them he went out with a towel over his arm, among the other patients, and kept on. A carrier took him across the Rhine at Basle among his cheeses, for two louis. He has come home by Stuttgart, Cassel and the Husum packet, upon what was left of a quarter’s credit, and nine words of German that he had by him from Vienna.

“I broke no parole, sir. Nobody at Plombières asked me for one. They asked me for six francs, for the bath.”`
    : S.flags.tourOut === 'fox' ? `The order comes down from Paris within the year; and as Bonaparte will let no Englishman go but a man of science, at the desire of the Institute, it is as a man of science that Edmund is let go. His passport describes him as “M. ${S.sur}, antiquaire, auteur d’un Essai sur les Tombeaux des Étrusques.”

He is landed from the Morlaix cartel, and is at Hatherley within the week.

“Mr Fox would have it that I had written something, sir; and the only book in my trunk was Mr Peploe’s. I have promised that I will tell him.”

The Duke’s fifty pounds have not been named since.`
    : `The Allies crossed the Meuse in January. The depot was marched off before them into the south, and was let go upon the road near Blois; and Edmund, who went to Paris for one winter, comes up the avenue in the twelfth spring after it.

He is ${edmYears()}. He speaks French to the dogs, and to ${steward()} by mistake; he has read Gibbon through twice, and Mr Peploe’s Essay once; and upon the first morning he is found standing at the lodge at nine o’clock, with his hat off, waiting to be counted.`,
  choices:[
    {t:'Give him the home farm, and let him be.', go:() => { tourFree(); add({family:5}); reg('edmund', 1, 'You gave him the home farm when he came out of France'); reg('henrietta', 2);
      return `He has the home farm at Lady Day.

He walks to the far gate of it every morning before breakfast, and stands for some time upon the outer side; and having done so, he comes in, and eats as a man does who has been a journey.`; }},
    {t:'Hear the whole of it, from the gendarme to the lodge.', go:() => { tourFree(); add({family:4}); reg('edmund', 2, 'You heard the whole of Verdun from him');
      return `It takes three evenings, in the library, with the globe brought down to the table.

Upon the first he gets no farther than the Monday night, and the gendarme, who ate the whole of a cold fowl and asked whether there were mustard. Upon the second he draws the Citadel upon the back of a rent receipt, with the yard where the names were called, and the window of the club. Upon the third he has done; and he gives the globe a turn with one finger, and stops it with France under his hand.

“I shall not want this again, sir.”

It is carried back to its corner.`; }}
  ]});

RAIL.push('edmTourVienna', 'edmTourNaples', 'edmTourCrate', 'edmTourHome');

/* The reckoning's line for a son who made the Tour. */
function tourReckon(){ const k = S.flags.edmTour, o = S.flags.tourOut, m = S.flags.tourMarble;
  if (k === 'early') return `His son was sent abroad with a tutor, and was fetched home from Vienna within the year. He has the home farm. He speaks German to the dogs.`;
  if (k === 'verdun') return o === 'wait' ? `His son went to Paris for one winter in the peace, and was eleven years a prisoner at Verdun for it. He has the home farm. He has read Gibbon twice.`
    : o === 'fox' ? `His son went to Paris in the peace, and was let out of Verdun as a man of science, upon the strength of another man’s book. He has the home farm.`
    : `His son went to Paris in the peace, and was bought out of Verdun for three hundred pounds. He has the home farm, and a pair of wooden shoes.`;
  return `His son made the Tour in war time, round the French by Hamburg, Vienna, Naples and Constantinople. He has the home farm. ${m === 'hall' ? 'There is a Bacchus in the hall, wanting the head.' : m === 'garden' ? 'There is a Bacchus at the end of the lime walk, wanting the head.' : 'A Turkish pipe hangs in the gun room.'}`; }
