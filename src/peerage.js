/* A peerage (21 Dec 2026, Ned: "Let's add a peerage option. I want it to be truly rare though and hard even for a very determined player"; and then: "A viscount").

   The squire may die Lord Viscount Hatherley, in the peerage of Ireland. It is the peerage a Minister of these years gave to an English country gentleman with a vote:
   it cost the House of Lords nothing, and the new lord kept his seat in the Commons. So the Member for Wyvern stays the Member for Wyvern, and nothing of Parliament is disturbed.

   The lot   SOCIETY.viscount, a London lot, listed (LATE) once he is a baronet and the Union is made. All of these at once, and no favour stands in for any of them (PEER holds the dials):
               room      by the Act of Union one peer of Ireland for every three extinct. There is room three times in the book, at the dates of the real creations,
                         and it stands three quarters each time: Spring 1806, Summer 1810, Winter 1812;
               patent    three years a baronet;
               vote      Member for Wyvern, upon the Treasury list three years together, and not paired;
               county    a standing of 80;
               the Earl  Lord Cullerne, who is asked, must be Warm (and voting with Ministers cools him);
               Court     the King or the Prince must have cause to know the name: the Prince breakfasted at Hatherley, or borrowed of him; the King's letter of thanks;
                         a place at Court, by the opening trait or in the Privy Chamber;
               land      no mortgage, and a rent roll of three thousand a year (the book opens with four thousand upon the land, and sixteen hundred a year);
               purse     seven hundred pounds in fees, and five thousand to seat a friend of the Minister for a Cornish borough.
             The quarter he answers all of them his name goes upon the Minister's list (S.peerList); and from that day, while the room stands, nothing is asked but the money.
   The paper It cannot be missed upon a tab: the quarter he has every requisite while there is room, honOfferViscount is sent to the Hall as a paper that has waited (the Sheriff's trick).
             A baronet who has not every requisite is told in the memoranda when room opens, and reads in the Gazette who had it when it shuts.
   After     HONOUR_PAPERS.viscount is held up upon the day; honPeerVote and honHarvestMen follow (HONOUR_AFTER); the ending 'viscount' (endings.js) goes before every good ending;
             and whatever is written afterwards calls him Lord Hatherley, her Lady Hatherley, and him "my lord" to his face (titleSay, engine.js).

   Of record: the fourth article of the Union (one creation for three extinctions, until the peers of Ireland are a hundred; eight-and-twenty of them chosen for life to sit in the
   Lords; the rest free to sit in the Commons for any place in Great Britain); Irish titles taken from English places (Rendlesham is in Suffolk); the creations of Rendlesham
   (February 1806), Kiltarton (May 1810), Decies and Castlemaine (December 1812); Mr Curwen's Act of 1809 against the sale of seats; the patent under the Great Seal of Ireland,
   Ulster King of Arms and the Hanaper at Dublin; the packet from the Pigeon House to Holyhead; a viscount's coronet of sixteen silver balls; supporters to a peer's arms;
   Mr Arrowsmith's map of Ireland in four sheets (1811); Irish reapers upon the English harvest.
   Not checked: the fees at Dublin, and to whom they went; the form of the voting paper for a representative peer; the price of a Cornish seat in a given year (it was four to six
   thousand pounds a Parliament); that Irish harvest men came as far as Berkshire.
   Invented: the titles of Tubberclare, Kilmashogue and Drumlargan, and of Kilbeggan, Templeogue and Ballinasloe; Mr Winch; the borough of St Tudy; Cornelius Hanrahan;
   what the King and the Regent said; and that any English squire was ever made a viscount at one step, which Mr Addington was, and not many others. */

const PEER = { fees:700, seat:5000, standing:80, patent:12, votes:12, cullerne:2, rent:3000, mark:8, title:'Hatherley',
  rooms:[ {y:1806, s:0, n:3, gz:`The Gazette has Peter Isaac Thellusson, Esquire, a Member of the House of Commons, to be Baron Rendlesham, of the Kingdom of Ireland; and as there was room in that peerage for one, there is now room for none.`},
          {y:1810, s:1, n:3, gz:`The Gazette has John Prendergast Smyth, Esquire, to be Baron Kiltarton, of the Kingdom of Ireland; and as there was room in that peerage for one, there is now room for none.`},
          {y:1812, s:3, n:3, gz:`The Gazette has the Archbishop of Tuam to be Baron Decies, and William Handcock, Esquire, to be Baron Castlemaine, both of the Kingdom of Ireland; and as there was room in that peerage for two, there is now room for none.`} ] };
PEER.cost = PEER.fees + PEER.seat;
const peerNow = () => !!(S && typeof held === 'function' && typeof SOCIETY === 'object' && SOCIETY.viscount && held('viscount'));
const peerT = r => (r.y - FIRST_YEAR) * 4 + r.s;
/* There is room for three quarters; and for a squire whose name is gone upon the list (S.peerList, the room's first quarter), for as long after as Mr Winch's paper lies unread. */
const peerListed = r => !!r && S.peerList === peerT(r);
const peerRoom = () => PEER.rooms.find(r => S.t >= peerT(r) && (S.t < peerT(r) + r.n || (peerListed(r) && S.queue.some(x => x.id === 'honOfferViscount')) || (peerListed(r) && S.pending === 'honOfferViscount'))) || null;
const peerWhen = t => SEASONS[t % 4] + ' ' + (FIRST_YEAR + Math.floor(t / 4));
const peerCrown = () => S.year < 1811 ? 'the King' : 'the Prince Regent';
const peerKnown = () => !!(T('court') || F('prHost') || F('princeLoan') || F('prPaid') || F('privyChamber') || S.seen.kingThanks !== undefined);
const peerAge = () => { const b = S.soc && S.soc.baronet; return !b || b.ended ? -1 : b.t !== undefined ? S.t - b.t : (S.year - b.year) * 4; };
const quartersSay = n => n === 1 ? 'one quarter' : numWords(n) + ' quarters';

/* What the peerage asks, row by row, each with the squire's own figure and what would supply the want. */
function peerNeeds(){ if (peerListed(peerRoom())) return [{k:'list', ok:true, t:'There is room for one peer of Ireland, and your name is upon the Minister’s list for it. Nothing is now asked of you but the money.'}];
  const rows = [], room = peerRoom(), age = peerAge(), b = S.soc && S.soc.baronet, n = Math.round(S.standing), mp = !!F('mp'), c = S.chars.cullerne;
  rows.push({k:'room', ok:!!room, t:'By the Act of Union one peer of Ireland may be made for every three whose titles are extinct. ' + (room ? 'Three are extinct, and there is room for one.' : 'There is at present no room; and no man can say when three old lords will have died without heirs.')});
  rows.push({k:'patent', ok:age >= PEER.patent, t:'The Minister asks a peerage for no gentleman who has not been three years a baronet. ' + (age < 0 ? 'You are not one.' : 'Your patent is of ' + b.year + (age >= PEER.patent ? '.' : ', and wants ' + quartersSay(PEER.patent - age) + ' of the three years.'))});
  { const min = mp && parlAt('votes') === 'min', since = parlHas().minSince, run = min && since !== undefined ? S.t - since : -1, poll = [1796, 1802, 1806, 1807, 1812].find(y => y > S.year);
    rows.push({k:'vote', ok:run >= PEER.votes && !parlAway(), t:'He asks it for a vote which he has counted three years together. '
      + (!mp ? 'You do not sit for Wyvern' + (poll ? ', which is next polled in ' + poll + '.' : ', and there is no other poll before the peace.')
        : !min ? 'You sit for Wyvern, and are not upon the Treasury list.'
        : parlAway() ? 'You are upon the Treasury list, and paired for the session; and a pair is no vote.'
        : 'You have been upon the Treasury list since ' + peerWhen(since === undefined ? S.t : since) + (run >= PEER.votes ? '.' : ', and want ' + quartersSay(PEER.votes - Math.max(0, run)) + ' of the three years.'))}); }
  rows.push({k:'standing', ok:S.standing >= PEER.standing, t:'A lord is made of none but the first men of a county, and the Minister looks for a standing of ' + PEER.standing + ' or better. Yours is ' + n + '.'});
  rows.push({k:'earl', ok:c.r >= PEER.cullerne, t:'Before a gentleman of this county is made a lord, the Earl of Cullerne is asked what he thinks of it, and must think well. He is ' + REGARD[c.r + 5] + ' towards you' + (c.r >= PEER.cullerne ? '.' : ', and ' + REGARD[PEER.cullerne + 5] + ' would serve.')});
  rows.push({k:'court', ok:peerKnown(), t:'The list is read over to ' + peerCrown() + ', who strikes out any name he does not know. ' + (peerKnown() ? 'He knows yours.' : 'He does not know yours; and he would, had ' + (S.year < 1811 ? 'he ever had occasion to thank you, or had the Prince of Wales breakfasted under your roof, or borrowed of you.' : 'he ever breakfasted under your roof, or borrowed of you, or had the King his father ever had occasion to thank you.'))});
  { const rent = Math.round(rentalNow()), clear = !(S.mortgage > 0);
    rows.push({k:'land', ok:clear && rent >= PEER.rent, t:'A peerage is given to no estate that cannot carry it: land clear of mortgage, and a rent roll of ' + fmt(PEER.rent) + ' a year. Your rent roll is ' + fmt(rent) + (clear ? ', and the land is clear.' : ', and there are ' + fmt(Math.round(S.mortgage)) + ' upon the land.')}); }
  return rows; }

LATE.viscount = { soc:true, when:() => S.year >= 1801 && held('baronet'),
  news:() => `By the Act of Union there may be one new peer of Ireland for every three whose titles are extinct; and as such a peer may sit in the House of Commons for any place in Great Britain, there is no dignity in the gift of the Crown which a Minister parts with so easily, or which so many baronets upon the Treasury side have looked out upon the map.` };

SOCIETY.viscount = { fx:["+ Standing, a great deal", "+ Henrietta", "+ Household"], effects:`Standing settles eight higher. Henrietta is a Viscountess. You sit for Wyvern as before.`,
  name:'A peerage of Ireland', line:'Since the Union one peer of Ireland may be made for every three whose titles die out. The Minister asks it for a baronet whose vote he has long counted, of whom the county and the Court think well; and such a peer keeps his seat in the House of Commons.',
  where:'Dublin Castle', cost:PEER.cost, mark:PEER.mark, held:'Viscount Hatherley, to heirs male', verb:'Find the money',
  needs:() => peerNeeds(),
  well:'My lord, by patent under the Great Seal of Ireland; Henrietta a Viscountess; and the children Honourable.', ill:'Seven hundred pounds in fees at Dublin; and five thousand to a borough in Cornwall, for the seating of a friend of the Minister.',
  begin:() => { fl('viscount'); add({family:6}); if (!F('henriettaAway')) reg('henrietta', 2, 'You made her a Viscountess'); if (!F('edmundDead')) reg('edmund', 1); if (typeof K === 'function' && K() === 'free') reg('kitty', 1); }};
SOCIETY_FX.viscount = ['+6 Household', '+2 Henrietta', '+1 Edmund'];

/* ---------- the day of the Great Seal ---------- */
HONOUR_PAPERS.viscount = { title:'The Great Seal of Ireland',
  text:() => `The patent of a peer of Ireland passes the Great Seal of that kingdom, which is kept at Dublin; and it is accordingly from Dublin, by the Holyhead packet and the Shrewsbury mail, that there arrives at the Hall a deal box, corded, and sealed at every knot, in the charge of a clerk of the Hanaper, who was sick from the Pigeon House to the Head, and has not yet his colour.

Within are five skins of vellum. The hand which engrossed them, having never before had occasion to write the name of a place out of Ireland, has set you down as of Hatherley Combe in the County of Berks, “in that part of Our United Kingdom called England”; and by the fourth skin you are Viscount Hatherley, and the heirs male of your body after you.${F('edmundDead') ? '' : ' Edmund is the Honourable from the date of the seal.'}

The clerk has his paper of fees. There is so much to Ulster King of Arms, for the supporters, which are two rooks; so much to the Clerk of the Crown and Hanaper; so much to the Lord Chancellor of Ireland’s purse-bearer; and eleven pounds to the Gentleman Usher of the Black Rod of the Irish House of Lords, which House has not sat since the year 1800. At the foot stand ${pounds(PEER.fees)}.

As a peer of Ireland who is not one of the eight-and-twenty has no House to sit in, he has no robes to bespeak; and his coronet, which carries sixteen silver balls upon the rim, he may put on at a Coronation, and upon no other day. It may, however, be painted. A coach-painter is three days over from Reading, at a guinea the coronet; and he has done ${held('chariot') ? 'both doors of the chariot' : 'the door of the old coach'}, the eight hall chairs, and the fire-buckets, before ${hh('Henrietta', steward())} can be brought to say that there is nothing else.

“Your lordship will sign for the box with the title only.”

The clerk has said it a moment too late. There is “Tho. Merr” upon his receipt already; and it is carried back to Dublin with a line through those eight letters, and “Hatherley” written above them, a good deal larger.` };

/* ---------- the paper sent to the Hall ---------- */
const peerSend = id => { if (S.seen[id] !== undefined || S.queue.some(x => x.id === id)) return; S.queue.push({id, at:S.t - (typeof PACE === 'object' ? PACE.wait : 0)}); };
{ const tick = ventureTick;
  ventureTick = function(line){ tick(line); if (S.dead || S.phase === 'end') return;
    /* The two papers of a peer: the voting paper a quarter or more after the seal, and the reapers in the first harvest after that. Each is sent as a paper that has waited. */
    if (peerNow()) { const h = soc('viscount'), n = S.t - (h.t === undefined ? S.t : h.t);
      if (n >= 1) peerSend('honPeerVote'); if (n >= 2 && S.season === 2 && S.seen.honPeerVote !== undefined) peerSend('honHarvestMen'); return; }
    if (!lotOpen('viscount')) return;
    const room = peerRoom(), past = PEER.rooms.filter(r => S.t >= peerT(r) + r.n && r !== room);
    if (past.length > (S.peerShut || 0)) { S.peerShut = past.length; S.notes.push(past[past.length - 1].gz); }
    if (!room) return;
    /* The quarter he has every requisite and the money, his name goes upon the list, and Mr Winch comes down; or writes, if he has been down before. */
    if (!peerListed(room) && honourOpen('viscount')) { S.peerList = peerT(room);
      if (S.seen.honOfferViscount === undefined) peerSend('honOfferViscount');
      else S.notes.push(`Mr Winch writes from the Treasury, upon a half-sheet, that three more of the peers of Ireland are dead without heirs; that there is again room for one; and that your name stands upon his list as it stood before.`); }
    else if (!peerListed(room) && S.t === peerT(room)) S.notes.push(`It is said in the lobby that three peerages of Ireland are extinct since the last was made, and that by the Act of Union there is room for one; upon which nine baronets of the Treasury side have discovered, within the week, that their grandmothers were of the county of Cork.`); }; }
/* Whatever a later hand adds to the closing Mercury is read over for the old style. */
reckoning = (f => function(){ const r = f.apply(this, arguments); if (r && r.P && lordly()) r.P = r.P.map(x => typeof x === 'string' ? lordSay(x) : x); return r; })(reckoning);

ev({ id:'honOfferViscount', follow:true, at:'hall', who:() => null, cond:() => !peerNow() && S.peerList !== undefined,   /* the room is kept for him while this lies unread (peerRoom), so it cannot come too late */ title:'Room for One',
  text:() => `There comes down by the Wyvern coach a Mr Winch, of the Treasury, with a letter under ${minister()}’s seal; and he does not take it out of his breast until he has seen the library door shut, and tried the handle.

“Sir, By the fourth article of the Union with Ireland, there may be created one peer of that kingdom for every three whose honours are become extinct; and the titles of Tubberclare, Kilmashogue and Drumlargan having failed for want of heirs, there is now room for one. Your vote in the House of Commons has been counted these three years, and has not been found wanting; your consequence in the County of Berks is known to me; and I am to acquaint you that, should it be agreeable, your name will be laid before ${S.year < 1811 ? 'the King' : 'His Royal Highness the Prince Regent'} for the dignity of a Viscount of Ireland. A peer of that kingdom being at liberty to sit for any place in Great Britain, the borough of Wyvern would lose nothing by your advancement, and Government would lose nothing.”

You ask Mr Winch why it is not a barony.

${S.year < 1811 ? `“His Majesty asked it, sir. ‘A baron? What? Too many barons. Make him a viscount. Same parchment, what?’”` : `“His Royal Highness asked it, sir; and was pleased to say that to make a baron of a baronet is to give a man change for his guinea.”`}

The letter has nothing in it of money. Mr Winch supplies the rest by word of mouth, with his eyes upon the fender. The fees are paid at Dublin, and are ${pounds(PEER.fees)}. There is besides a gentleman, a friend of Government, who is at present without a seat; and there is a borough in Cornwall, of eleven voters, the proprietor of which is at present without ${pounds(PEER.seat)}.

${S.year >= 1809 ? `“Since Mr Curwen’s Act, sir, the Treasury cannot introduce those two gentlemen. A third gentleman may.”` : `“The Treasury cannot be seen to introduce those two gentlemen, sir. A third gentleman may.”`}

${hh(`He has bespoke a chaise for four o’clock. Henrietta, who was not in the room, has by that hour written “H. Hatherley” eleven times upon the back of the butcher’s book.`, `He has bespoke a chaise for four o’clock, and will carry up your answer in it.`)}`,
  choices:[
    {t:'Answer that it is agreeable, and be the third gentleman.', note:() => fmt(PEER.cost), if:() => honourOpen('viscount'), go:() => { beginSociety('viscount');
      return `Mr Winch has your draft upon Tidmarsh in his pocket-book before the chaise is at the door; and for ${pounds(PEER.seat)} of it he gives no receipt.

Within the month the Gazette has a Mr Blades, of Lincoln’s Inn, returned to serve in Parliament for the borough of St Tudy, in the County of Cornwall. He was chosen by eleven voters, in a room over a fish-cellar; and he has seen none of them, nor they him.`; }},
    {t:'Beg for time.', go:() => {
      return `You beg for time. Mr Winch bows, and puts the letter back into his breast; but he observes, with one foot upon the step of the chaise, that there are nine other baronets upon his list; that he has four of them to see before Sunday; and that the room, though it stands open to-day, will not stand open after the Gazette has a name in it.`; }}
  ]});

/* ---------- after the peerage ---------- */

ev({ id:'honPeerVote', follow:true, at:'hall', who:() => null, cond:() => peerNow(), title:'Eight-and-Twenty',
  text:() => `Eight-and-twenty of the peers of Ireland sit for life in the House of Lords, being chosen to it by the rest; and one of the eight-and-twenty having died at Cheltenham, the Clerk of the Crown at Dublin sends to every lord of that kingdom a printed paper, with a blank in it for a name, which is to be filled up, signed, sealed, and sworn to before a magistrate.

Yours comes upon the Monday. By the Saturday there are three letters beside it, every one of them franked, and every one beginning “My dear Lord”.

The Earl of Kilbeggan is the Minister’s friend, and encloses a note from the Treasury to say so. Lord Viscount Templeogue has known your lordship’s family, as he writes, these forty years in the county of Cork. Lord Ballinasloe does not write above six lines; but there comes with them, by the mail, a salmon of the Shannon, in a rush basket, which has been nine days upon the road.

You have not, to your knowledge, set eyes upon any one of the three.${S.chars.cullerne.r >= 0 ? `

Lord Cullerne, who has sat in the other House these thirty years, is applied to for their characters.

“Never heard of one of ’em. Vote for the fish. The man’s out of pocket.”` : ''}`,
  choices:[
    {t:'Write in the Earl of Kilbeggan.', note:'+Standing', go:() => { add({standing:1});
      return `You write in the Earl; ${F('gallDead') ? 'Mr Tamworth' : 'Dr Gall'} takes your oath in the justice room, where you have taken so many of other people’s; and the paper goes to Dublin under your own frank.

Lord Kilbeggan is chosen by ninety-one voices. He writes his thanks upon a single sheet; and the Treasury, three days after him, writes its own, upon a smaller.`; }},
    {t:'Write in Lord Ballinasloe, who sent the salmon.', note:'+Household', go:() => { add({family:1});
      return `You write in Lord Ballinasloe. He has, when the papers are counted at Dublin, four voices, of which he is known to have given one.

The salmon was not brought to table. Mrs Bunce had the basket carried out by the gardener’s boy, at arm’s length, upon the morning it came; and it lies under the asparagus bed.`; }},
    {t:'Fill up nothing; but swear the blank before yourself, as a magistrate, and send it.', go:() => {
      return `You swear the paper before yourself, sign it twice, once in each character, and send it to Dublin with nothing in the blank.

The Clerk of the Crown returns it by the next packet. He has the honour to observe that a peer cannot attest his own oath; that a vote for nobody is not known to the Act; and that two shillings and fourpence, for the postage, are charged to your lordship.`; }}
  ]});

ev({ id:'honHarvestMen', follow:true, at:'hall', who:() => null, cond:() => peerNow(), title:'His Lordship’s Countrymen',
  text:() => `The Irish reapers come up the Bath road every August, in parties of eight or ten, with their sickles bound in straw; and as they are commonly through Wyvern in a day, nobody at the Hall has yet seen one nearer than the turnpike. This year nine of them turn in at the lodge.

They stop upon the gravel, and take off their hats, of which there are five. A grey man in the middle, who gives his name as Cornelius Hanrahan, of the county of Leitrim, has been chosen to speak.

“We heard below at the George that there was a lord of our own country in this house, my lord. We came up to ask what part.”

You tell him that you are of no part of it; that you were never in Ireland; and that you have not an acre there.

“Then ’tis the same part as my Lord Tubberclare, that we were tenants to. He was never in it either.”

He looks along the front of the house, and counts the windows, without any appearance of haste. Behind him, at the yard gate, stand Mudge and four of the Home Farm men, who were to begin upon the twelve acres in the morning; and they are looking at the sickles.`,
  choices:[
    {t:'Set the nine on at the Home Farm, at the parish’s wages.', note:'£14, −Goodwill', go:() => { add({money:-14, goodwill:-2, family:1});
      return `The nine have the twelve acres down in three days, which Mudge had reckoned at six; they sleep in the great barn, sing there until eleven, and are paid upon the Saturday in the yard, fourteen pounds among them.

Mudge is asked, at the alehouse, whether they can reap. He allows that they can. He adds that the five hats went round the whole nine in the course of a day, by turns, as the sun moved; and that he would not himself be seen in another man’s hat.`; }},
    {t:'Give them a guinea to drink the title, and a line to Mr Hartopp.', note:'£1', go:() => { add({money:-1, goodwill:1}); reg('hartopp', 1, 'You sent him nine reapers in harvest');
      return `Hanrahan takes the guinea, and the line; and the nine go down the drive with their hats on.

Hartopp has them at two shillings a day. He sends over, upon the Sunday, to say that an Irishman has capabilities; that his own men have found it out, and are cutting a rood a day more than they did; and that he would be obliged to your lordship for nine more at Michaelmas.`; }},
    {t:'Ask Hanrahan what kind of country Lord Tubberclare’s is.', note:'£1', go:() => { add({money:-1, family:1});
      return `He draws it for you upon the gravel with the point of his sickle. There is a lake, with a house beside it that has the roof upon one half; there is a bog, which he makes eleven miles long; and there is a road, which goes into the bog at one end, and does not come out.

“’Tis a great country for snipe, my lord.”

You give them half-a-crown a man. The map lies before the Hall door all that night; and in the morning the gardener, who has his orders for Saturdays, rakes it out.`; }}
  ]});
