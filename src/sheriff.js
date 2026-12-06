/* The High Sheriff's year (5 Dec 2026, Ned: "later in the game if DL has already been selected then there should be a High Sheriff option in figures and consequence and wyvern and it shall last for one year").

   The lot   SOCIETY.sheriff, a county lot (COUNTY_LOTS, plan.js), listed from the quarter after the Deputy Lieutenant's commission is taken out (LATE), and to be had when that
             commission is a twelvemonth old and the standing is 55. Three hundred pounds. It is held up as the honours are (HONOUR_PAPERS, honours.js; plate art/honours/sheriff.jpg).
   The year  Four quarters from the day. While it runs the standing settles six higher, and two for good when it is out (the lot's mark is read from S.soc.sheriff.out).
             Both Assizes fall within any four quarters, and each sends one paper: shChaplain at the first, shCalendar at the second; shQuietus when the year is out.
             The papers name their own Assize (Lent at Reading, Summer at Abingdon), so that one read a quarter late still says which it was.
   Knighthood  The county's address is carried up by its High Sheriff. While the squire is Sheriff the knighthood asks no standing of him, and the two papers of the address
             (honours.js), which elsewhere have a Sheriff laid up with the gout, are told with the squire in that office. Nothing else of those papers is touched.

   Kept: S.soc.sheriff = {year, t, a1, a2, out}. Flags: shMercy (he asked the Judge for the man's life).

   Of record: the three names set down for each county on the morrow of St Martin, and the King's bodkin; the year's term; the Under-Sheriff, an attorney, who does the business;
   the gaol and its prisoners turned over from Sheriff to Sheriff by indenture, and the Sheriff's liability for a debtor who escapes; javelin-men in the Sheriff's livery, trumpeters,
   the Judges met upon the road and lodged, the Sheriff's chaplain and the Assize sermon, printed afterwards by request; the cost, about three hundred pounds (Hasted has that sum for Kent),
   and the small allowance had back from the Exchequer upon a bill of cravings; Berkshire upon the Oxford circuit, its Assizes at Reading and at Abingdon by turns; the Judges' reprieves
   before leaving a town; sheep-stealing capital, and commonly commuted to transportation; Dr Blair's Sermons, and the one upon Gentleness.
   Not checked: which Assize sat in which town in a given year (Lent is put at Reading and Summer at Abingdon throughout), St Lawrence's and St Helen's as the Assize churches,
   the hangman's fee, and the hour a Sheriff must stay.
   Invented: Mr Tapsell, Mr Roope, Mr Speke, Job Annetts, Eli Hobbs, the gentleman of Shrivenham, the Doctor's sermon, and every sum but the three hundred pounds. */

const SHERIFF = { cost:300, standing:55, mark:6, after:2, wait:4 };
const shr = () => (S && S.soc && S.soc.sheriff) || null;
const sheriffNow = () => { const h = shr(); return !!h && !h.out; };
const sheriffServed = () => { const h = shr(); return !!h && !!h.out; };
const ASSIZE = { lent:{name:'Lent', town:'Reading', church:'St Lawrence’s'}, summer:{name:'Summer', town:'Abingdon', church:'St Helen’s'} };
const shAssize = k => ASSIZE[(shr() || {})[k]] || ASSIZE.lent;
const shCrown = () => S.year < 1811 ? 'the King' : 'the Prince Regent';
/* The great preacher of the neighbourhood: Dr Gall while he lives, and the Archdeacon after him. */
const shDoctor = () => F('gallDead') ? {n:'the Archdeacon', s:'the Archdeacon', S:'The Archdeacon'} : {n:'Dr Gall', s:'the Doctor', S:'The Doctor'};
/* How long the Deputy Lieutenant's commission has been out, in quarters. A book from before honours.js kept the day has only the year. */
const shDeputyAge = () => { const d = S.soc && S.soc.deputy; return !d || d.ended ? -1 : d.t !== undefined ? S.t - d.t : (S.year - d.year) * 4; };

LATE.sheriff = { soc:true, when:() => held('deputy'),
  news:() => `The Sheriff of the year has been heard to say at the George that the office stands him in three hundred pounds, and that he would not take it again for six; and as the Judges are known to choose their three names for the next out of the gentlemen already in the King’s commission for the county, the Deputy Lieutenants have of late been very attentive to one another’s healths.` };

SOCIETY.sheriff = { get effects(){ return sheriffServed() ? `Standing settles two higher, for having served.` : `Standing settles six higher for the year, and two after it. The household pleased. Two Assizes to attend. The year once out, the office is not offered again.`; },
  name:'The office of High Sheriff, for one year', line:'The Judges set down three gentlemen for each county, and one of the three is pricked. He is Sheriff for a year; he meets the Judges at both Assizes with javelin-men and trumpets; and an attorney, who is his Under-Sheriff, does the rest.',
  where:'The county', cost:SHERIFF.cost, get mark(){ return sheriffServed() ? SHERIFF.after : SHERIFF.mark; }, get held(){ return sheriffServed() ? 'Served' : 'In office'; }, verb:'Let your name stand',
  needs:() => { const d = S.soc && S.soc.deputy, age = shDeputyAge();
    return [{ok:age >= SHERIFF.wait, t:'The Judges take their names from gentlemen who have been a twelvemonth in the King’s commission for the county. ' + (age < 0 ? 'You hold no commission as a Deputy Lieutenant.' : 'Your commission as a Deputy Lieutenant is of ' + d.year + (age >= SHERIFF.wait ? '.' : ', and wants ' + (SHERIFF.wait - age === 1 ? 'one quarter' : numWords(SHERIFF.wait - age) + ' quarters') + ' of the twelvemonth.'))},
      standNeed(SHERIFF.standing, 'A Sheriff must be a gentleman of estate, behind whom the county is content to see its Judges ride')]; },
  well:'Four-and-twenty javelin-men in your livery, two trumpets, and the Judges of England in your coach.', ill:'The county allows its Sheriff nothing for the liveries, the trumpets, or the lodging of the Judges.',
  begin:() => { add({family:2}); if (!F('henriettaAway')) reg('henrietta', 1, 'She was the High Sheriff’s lady'); }};
/* What the list prints against the lot. */
{ const was = societyFx; societyFx = function(id){ if (id !== 'sheriff') return was(id);
    return sheriffServed() ? ['+' + SHERIFF.after + ' Standing'] : ['+' + SHERIFF.mark + ' Standing for the year', '+' + SHERIFF.after + ' Standing after it', '+2 Household'].concat(F('henriettaAway') ? [] : ['+1 Henrietta']); }; }
{ const all = societyList;
  societyList = function(){ const list = all(), r = list.find(x => x.id === 'sheriff'), h = shr();
    if (r && h && r.state === 'inHand') r.note = h.out ? 'Pricked in ' + h.year : 'Until ' + SEASONS[((h.t === undefined ? S.t : h.t) + SHERIFF.wait) % 4] + ' ' + (FIRST_YEAR + Math.floor(((h.t === undefined ? S.t : h.t) + SHERIFF.wait) / 4));
    return list; }; }

/* ---------- the day he is pricked ---------- */
HONOUR_PAPERS.sheriff = { title:'A Hole in the Parchment',
  text:() => `${S.season === 3 ? `Upon the morrow of St Martin the Judges set down, for every county in England, three gentlemen fit to be its Sheriff; the roll lies until February; and it is then carried to the Council chamber, where ${shCrown()}, with a bodkin which is kept for no other use, pricks a hole in the parchment against one name of each three. The hole for Berkshire, this year, is against yours.`
    : `The gentleman who was pricked Sheriff of Berkshire in February has died in his year, the gout having gone from his feet to his stomach; and the roll being carried a second time to the Council chamber, ${shCrown()}, with a bodkin which is kept for no other use, has pricked another hole in the parchment, upon the line beneath. It is against your name.`}

Mr Tapsell, attorney, of Abingdon, who has been Under-Sheriff to eleven gentlemen in succession, is at Hatherley upon the third day with a blue bag. He has in it the King’s patent, for which there are fees; the oath, which is of forty lines, and by which you swear to take no bribe, to return no jury out of favour, and to let no part of the county to farm; and an indenture, upon two skins, by which the county gaol at Reading is made over to you, with the bodies of the prisoners in it, who are named.

“There are fifty-three, sir: thirty-one debtors, nineteen for trial, and three for the hulks. You sign for them at the foot. Should a debtor get over the wall, his creditor has his action against the Sheriff for the whole debt.”

You sign for them. Mr Tapsell then lays upon the table a paper of his own, drawn out in three columns from the accounts of the eleven gentlemen; from which it appears that a Sheriff of Berkshire must find four-and-twenty javelin-men, and clothe them in his livery from the hat to the stockings; two trumpeters, with his arms upon the banners; a coach for the Judges, and their lodging at both Assizes; a dinner to the Grand Jury at each; and an Under-Sheriff to do whatever else the office requires. The whole, one year with another, is ${pounds(SHERIFF.cost)}.

${hh('Henrietta has the tailor’s pattern-card in her hand before the ink is dry. ', '')}The javelins, which are the county’s, and have gone before the Judges since Queen Anne, are fetched over from the last Sheriff’s coach-house in a hay cart; and Mudge, who is to carry the first of them, is seen in the yard the same evening, marching the length of the cart-shed with a hay-fork.` };

/* ---------- the year ---------- */
/* A paper of the year is sent for as one that has waited, so that it is read in its own quarter, or follows a dated paper as the second. */
function sheriffSend(id){ if (S.seen[id] !== undefined || S.queue.some(x => x.id === id)) return; S.queue.push({id, at:S.t - (typeof PACE === 'object' ? PACE.wait : 0)}); }
function sheriffTick(){ const h = shr(); if (!h || h.out || S.dead || S.phase === 'end') return;
  if (h.t === undefined) h.t = S.t;
  const n = S.t - h.t, assize = S.season === 0 ? 'lent' : S.season === 1 ? 'summer' : '';
  if (n >= 1 && assize) {
    if (!h.a1) { h.a1 = assize; sheriffSend('shChaplain'); }
    else if (!h.a2 && h.a1 !== assize) { h.a2 = assize; sheriffSend('shCalendar'); } }
  if (n >= SHERIFF.wait) { h.out = S.year; sheriffSend('shQuietus'); } }
{ const tick = ventureTick; ventureTick = function(line){ tick(line); sheriffTick(); }; }

ev({ id:'shChaplain', follow:true, at:'wyvern', who:() => null, rank:'quest', theme:'none', cond:() => !!shr(), title:'The Sheriff’s Chaplain',
  text:() => { const A = shAssize('a1'), D = shDoctor();
    return `Mr Tapsell writes from ${A.town} that the lodgings are taken, and the trumpets hired; that the four-and-twenty have been measured, and that nineteen of the coats will meet; and that the ${A.name} Assizes now want only a chaplain. For a Sheriff has his chaplain, as he has his javelin-men: a clergyman of his own naming, who rides out to meet the Judges in the Sheriff’s coach, says grace at their table, and upon the first morning preaches before them in ${A.church}, from which they go directly into court.

The letter has not lain two hours upon your table when ${D.n} is announced. He has ${F('gallDead') ? 'driven over from Wyvern with a parcel upon his knees' : 'walked up from the Vicarage with a parcel under his arm'}; and the parcel, when the tape is off it, proves to be a sermon of forty-six pages upon the text, He beareth not the sword in vain, which was composed for the Assizes of the year ’83, and was not then called for.

“I have added to it, sir, in every year since. It may now be delivered, without hurry, in an hour and ten minutes; and I am not sensible of a paragraph in it which their lordships could be asked to spare.”

There are two names besides. ${K() === 'oakes' ? 'Your son-in-law Mr Oakes reads prayers at Hatherley every Sunday' : F('oakesVicar') ? 'Mr Oakes, your own vicar, reads prayers at Hatherley every Sunday' : 'Mr Oakes, the curate, does the whole duty of Hatherley upon forty pounds a year'}, and has never yet kept the parish above twenty minutes; and Lord Cullerne has sent by his groom a line of five words: “Take Roope. Wants notice. C.” Mr Roope has his lordship’s living of Cullerne, and two others.

Mr Tapsell desires the name by return of post.`; },
  choices:[
    { t:() => 'Name ' + shDoctor().n + '.', note:() => F('gallDead') ? '£4, +Standing' : '£4, +Dr Gall', go:() => { const A = shAssize('a1'), D = shDoctor(); add({money:-4, standing:1}); if (!F('gallDead')) reg('gall', 2, 'You made him the Sheriff’s chaplain');
      return `You meet the Judges upon the London road, a mile short of ${A.town}, with the trumpets before you and twelve javelins upon either hand; and ${D.s}, who has the back seat of the coach, and the parcel open upon his knee, is twice spoken to by the senior Judge before he looks up from it.

He is in the pulpit of ${A.church} at ten the next morning. At eleven the senior Judge, who has gone the Oxford circuit these fourteen years, lays his watch open upon the cushion; at five minutes past, his brother does the same; and at ten minutes past, ${D.s}, whose eyes are upon the page, arrives at his fourthly.

The court, which was to have sat at eleven, sits at noon. The sermon is printed at Reading within the month, in quarto, “at the request of the High Sheriff,” who pays four pounds for the hundred copies; and ${D.s} sends one to each of the Judges, and one to the Bishop.`; }},
    { t:'Name Mr Oakes.', note:() => '+Mr Oakes, +Goodwill' + (F('gallDead') ? '' : ', −Dr Gall'), go:() => { const A = shAssize('a1'); add({goodwill:2, standing:1}); reg('oakes', 2, 'You made him the Sheriff’s chaplain'); if (!F('gallDead')) reg('gall', -2, 'You passed him over for Mr Oakes, before the Judges');
      return `Mr Oakes has no gown but the one in which he reads prayers, and it is green at the shoulders. He sits upon the edge of the back seat the whole way into ${A.town}, with his hat upon his knees; and being asked by the senior Judge what his length may be, he is some time in finding an answer.

“I have never preached to a watch, my lord. At Hatherley they go by the dinner.”

His text is out of Micah: to do justly, and to love mercy. He has done in eighteen minutes; the court sits down upon the stroke of eleven; and the senior Judge, who has gone the Oxford circuit these fourteen years, asks you in the porch for the preacher’s name, and writes it in his pocket-book.

${F('gallDead') ? 'The forty-six pages are not lost. The Archdeacon gives them at his Visitation in May, to the clergy of four deaneries, with the church door shut.' : 'The forty-six pages are not lost. Dr Gall gives them at Hatherley himself, upon the five Sundays following, in five parts.'}`; }},
    { t:'Name Lord Cullerne’s Mr Roope.', note:'+Lord Cullerne', go:() => { const A = shAssize('a1'); add({standing:1}); reg('cullerne', 1, 'You took his Mr Roope for your chaplain'); if (!F('gallDead')) reg('gall', -1, 'You passed him over for Mr Roope');
      return `Mr Roope comes over in his lordship’s chariot, with one of his lordship’s footmen behind it, and a volume of Dr Blair’s Sermons in his pocket. Upon the road he is found very agreeable by both the Judges, having opinions upon claret; and in ${A.church}, the next morning, he reads to them out of the volume the sermon upon Gentleness, without the omission of a word.

The junior Judge heard the same sermon at Winchester last summer, and at Maidstone the summer before. His lips are seen to move a little in advance of the preacher’s.

A haunch of venison comes to Hatherley from the Castle upon the Thursday, with no line to it.`; }},
    { t:'Send to Oriel for your old tutor.', note:'+Standing', if:() => T('oxford'), go:() => { add({standing:2}); if (!F('gallDead')) reg('gall', -1, 'You sent to Oriel for a chaplain');
      return `Mr Speke, who is now the Senior Fellow, and has not slept a night out of Oriel since the affair of the pig, comes over by the coach with his sermon in his hat. It is thirty minutes long, of which nine are Greek; the senior Judge, who was of Christ Church, is seen to nod at the Greek in the proper places; and the court sits down no more than a quarter of an hour behind its time.

At the Judges’ table that evening Mr Speke is asked whether he had the honour of the Sheriff’s acquaintance at the University.

“I had him two years, my lord, in the Ethics. He is the only pupil I ever had who could tell me what a pig will do upon a staircase.”`; }}
  ]});

ev({ id:'shCalendar', follow:true, at:'wyvern', who:() => null, rank:'quest', theme:'none', cond:() => !!shr(), title:'Left for Execution',
  text:() => { const A = shAssize('a2');
    return `The gaol is delivered by the Thursday night. There were one-and-twenty names in the calendar of the ${A.name} Assizes at ${A.town}; and upon seven of them the Judge has passed sentence of death. As no Judge of Assize was ever yet known to quit a town without reprieving the greater part of those whom he has condemned in it, he writes “respited” against six of the seven before his supper is brought up; and the paper, with one name left bare, is carried across to your lodging by his clerk.

The name is Job Annetts, of Lambourn Woodlands, labourer, aged two-and-thirty, with a wife and four children; who in January took two ewes out of a fold upon the Downs, killed them in a chalk-pit, and was found with the skins. He said nothing at his trial, but that it was a hard winter.

Mr Tapsell has the warrant made out for your hand. The day is Saturday fortnight, before the gaol at Reading; the hangman comes down from London by the coach, at three guineas and his fare; and it is nowhere required, as Mr Tapsell is careful to mention, that the Sheriff be himself within ten miles of the place.

“I have seen eleven gentlemen through their year, sir. Two of them went.”

It is the Sheriff’s part, upon the last night, to wait upon the Judge at his lodging, and to ask whether he has any commands; and you are accordingly standing before his lordship, with the white wand in your hand, while he begins upon a mutton chop. He goes on to Oxford at seven in the morning.

“Well, Mr Sheriff?”`; },
  choices:[
    { t:'Ask him for the man’s life.', note:'+Goodwill', go:() => { fl('shMercy'); add({goodwill:4});
      return `His lordship hears you out without laying down his fork. He then enquires whether Annetts was ever before a court until this week; whether the ewes were his own master’s; and what his master gave him by the week: and upon your answering to the last that it was ${S.year < 1803 ? 'eight' : 'nine'} shillings, he makes no observation, but sends his servant for the paper, and for a pen.

“Transportation for life. He will be very sick, Mr Sheriff, and he will see a kangaroo. Good night to you.”

Annetts goes down to the hulks at Portsmouth within the month, in irons, with two others. His wife, who has walked over from Lambourn Woodlands with the youngest at her back, is at the kitchen door of the Hall upon the Sunday after; and having had her dinner there, she begs to be told by Mrs Bunce how far it may be to Botany Bay, and whether there is a carrier.`; }},
    { t:'Wish him a good night, and sign the warrant.', note:'£5', go:() => { add({money:-5, goodwill:-2});
      return `You wish his lordship a good night, and he wishes you a good journey. The warrant is signed at your lodging before you sleep, upon Mr Tapsell’s travelling desk; and upon the Saturday fortnight you are at Hatherley, where it rains until four, and where nobody at table speaks of Reading.

Mr Tapsell’s account for the quarter has the matter in four lines. To the executioner, his fee, 3l. 3s.; to his coach from London, and back, 1l. 12s.; to a rope, 2s. 6d.; to six constables, to keep the ground, 12s.`; }},
    { t:'Sign it, and be at Reading upon the day.', note:'£5, +Standing', go:() => { add({money:-5, standing:1, family:-1});
      return `You are before the gaol at Reading by a quarter before twelve upon the Saturday, on horseback, with the wand, and Mr Tapsell at your stirrup. There may be four hundred people in the street. Annetts comes out between the chaplain of the gaol and the gaoler, in a smock which his wife has washed for the day; he looks along the javelins, and up at you; and he remarks to the gaoler, in a common voice, that it is a fine growing morning.

By ten minutes past twelve it is done. You sit your horse there for the hour which the form requires, and then ride home; and when you are asked at dinner how the roads were, you find that you cannot tell.`; }}
  ]});

ev({ id:'shQuietus', follow:true, at:'hall', who:() => null, rank:'quest', theme:'none', cond:() => sheriffServed(), title:'Four-and-Twenty Coats',
  text:() => `Your successor is pricked, a gentleman of Shrivenham; the indenture, with the gaol and forty-nine bodies in it, is signed over to him across your own library table; and Mr Tapsell, who is Under-Sheriff to the new gentleman as he was to you, stays behind a quarter of an hour to settle the old year.

He has the account made out fair. Upon the one side stands whatever the year has cost; and upon the other the sum which the Exchequer, having heard a Sheriff’s cravings, as his petition for his expenses is there called, is pleased to allow him towards it. The first is ${pounds(SHERIFF.cost)}, and some odd bills. The second is forty-one pounds, less the fees of the clerks who allow it, which are nineteen.

There remain the coats, which ${steward()} has had brought up to the stable yard to be counted. Four-and-twenty hang there along the wall, of your livery, with your buttons, and a laced hat upon the peg over each: in them as many men of Hatherley and the farms have twice walked before the Judges of England; and they are yours. The new Sheriff, whose livery wants only a red collar to be the same, will give thirty pounds for the four-and-twenty, and find the collars himself.

Mudge, who carried the first javelin, and has carried the whole sheaf up after the coats, stands beside it with his hat off.

“There’s two been married in ’em, sir. And old Eli Hobbs has bespoke to be buried in his.”`,
  choices:[
    { t:'Sell the coats to the new Sheriff.', note:'+£52, −Goodwill', go:() => { add({money:52, goodwill:-2});
      return `The coats are counted again upon the Saturday, over the kitchen table, by ${steward()}, who makes them four-and-twenty at the third telling. Old Eli Hobbs, who had brought his own up himself, folded in a clean cloth, asks whether he might keep one button; and ${steward()}, having first looked towards the door, cuts him off two.

A tailor of Abingdon puts on the red collars at ninepence apiece. At the next Assizes four-and-twenty men of Shrivenham walk before the Judges of England in coats that were cut for Hatherley, with a hand’s breadth of waistcoat showing down the front of nineteen.`; }},
    { t:'Let every man keep his coat.', note:'+£22, +Goodwill', go:() => { add({money:22, goodwill:3});
      return `Hatherley church, upon the Sunday following, has four-and-twenty coats of your livery in it, disposed about the free seats and the gallery; the clerk gives out the psalm in one; five of the six ringers have them; and a traveller, who has stepped in out of the rain, is heard to ask the sexton what regiment it may be.

Old Eli Hobbs wears his to the audit dinner, to Wyvern market, and to dig his potatoes. The new Sheriff has his own four-and-twenty made at Reading, new, for a hundred and ten pounds.`; }},
    { t:'Lay them up in camphor against Edmund’s year.', note:'+£22, +Edmund', if:() => !F('edmundDead'), go:() => { add({money:22, family:1}); reg('edmund', 1, 'You laid up the javelin coats against his year');
      return `The coats are brushed, and laid in the long chest upon the attic landing, with four pounds of camphor, and a paper pasted inside the lid in ${steward()}’s hand: “24 Javelin Coats. 24 Hats, laced. For the Heir’s Year.”

${hh('Henrietta has the key. ', '')}Old Eli Hobbs, who was measured for the stoutest of the four-and-twenty, comes up to the Hall upon the first Sunday of every month, and is taken to the attic by a housemaid, to see that the moth has not got to it.`; }}
  ]});

/* ---------- the county's address, in the Sheriff's own year ---------- */
/* While he is Sheriff the address is his to carry, and the knighthood asks no standing of him. The two papers of honours.js keep their words, but for the Sheriff who could not get a shoe on. */
{ const was = SOCIETY.knight.needs;
  SOCIETY.knight.needs = () => { const n = was(); if (sheriffNow() && n[0] && !n[0].ok) n[0] = {ok:true, t:'The county’s address is carried up by its High Sheriff; and for this year you are he.'}; return n; };
  const swap = (s, pairs) => { if (!sheriffNow() || typeof s !== 'string') return s; for (const [a, b] of pairs) s = s.replace(a, b); return s; };
  const up = HONOUR_PAPERS.knight.text;
  HONOUR_PAPERS.knight.text = () => swap(up(), [['and as the High Sheriff, whose office it is to carry it, has the gout in both feet, it is you who go up with it', 'and as it is the High Sheriff’s office to carry it, and you are for this year the High Sheriff, it is you who go up with it']]);
  const e = EVENTS.find(x => x.id === 'honOfferKnight');
  if (e) { const text = e.text, no = e.choices[1].go;
    e.text = () => swap(text(), [['“The meeting has named you, sir, to carry it up. There is commonly a knighthood in it.”', '“It is for the Sheriff to carry up, sir. There is commonly a knighthood in it.”'],
      ['By custom the High Sheriff presents such a paper with his own hand; but the High Sheriff, it appears, cannot at present get a shoe on. The meeting was of one mind as to who should go in his room; and the Under-Sheriff adds', 'By custom the High Sheriff presents such a paper with his own hand; the meeting did not look beyond him; and the Under-Sheriff adds']]);
    e.choices[1].go = () => swap(no(), [['and that the High Sheriff’s feet being what they are, there is nobody else whom the county is of a mind to send', 'and that there is nobody but its Sheriff whom the county is of a mind to send']]); } }
