/* New lots, and second papers for two old ones (28 Nov 2026).
   whiting   a venture: a whiting works at Kintbury wharf, with its paper and a second paper (ventWhiting).
   boxclub   a work: the Hatherley Friendly Society (which walks already upon Whit Tuesday, data.js) enrolled under Mr Rose's Act, and given a box; and a paper after (clubMower).
   osiers    the venture at Withy Mead (farmworks.js), unaltered: a paper for the day it is planted, and a second paper (ventOsiers).
   oaks      the work upon Gallows Piece (engine.js), unaltered: one paper after (oakMice).
   Of record: whiting made of Kintbury chalk (V.C.H. Berks, iv; five manufactories in 1862, and thirty shillings the ton the old price), ground, washed, settled and dried in lumps;
   the canal opened from Newbury to Kintbury in June 1797, by a barge of sixty tons with the band of the 15th Dragoons (Reading Mercury). The Act of 33 Geo. III c. 54 (1793):
   rules allowed at Quarter Sessions and enrolled, the society enabled to sue its officers, a member not removable until actually chargeable, differences settled as the rules direct;
   the box of three locks, the monthly night at a public house with so much a head spent for the good of the house, bed-lying pay, and the rule against working while upon the box (Eden, 1797).
   Osiers: sets thrust in by hand, rods stood in pits with their butts in six inches of water until the sap is up, stripped through an iron brake, and tied in bolts of forty inches round.
   The mice in the new oak inclosures of Dean Forest in 1813 and 1814, taken by the thousand in pits dug wider at the bottom than at the top (Nicholls; from memory).
   Invented: Bance, Purdue, Dinah Brind, Lovelock, every sum, the tea-canister, the nineteenth rule, and the baker at Reading. */

/* ---------- the whiting works ---------- */
LATE.whiting = { when:() => sinceQ(1797, 1),
  news:() => `The canal is open from Newbury to Kintbury, a barge of sixty tons having made the passage in two hours and a half, with the band of the 15th Dragoons playing upon her deck; so that Kintbury chalk, which never yet went further than a cart could draw it, may now go to London by water as whiting, at thirty shillings the ton.` };
VENTURES.whiting = { fx:['+£40 a year', '+£20 after a wet summer', '+£230 if sold'], risk:1, odds:{"well": 0.75, "dull": 0.25, "ill": 0}, effects:`About £40 a year at Michaelmas, and £20 after a wet summer, when the lumps will not dry. The works sell for £230.`,
  name:'A whiting works at Kintbury wharf', line:'Chalk out of the pit is ground under a stone, washed, and left to settle. What settles is dried in lumps, and goes to London by the canal, for putty and for whitewash.', where:'Kintbury', cost:420,
  well:'Thirty shillings the ton in London, for what lies under every field in the parish.', ill:'It is dried by the wind, under an open shed; and in a wet summer it does not dry.', state:v => 'Making whiting since ' + v.year,
  endLabel:'Sell the works', end:() => { S.money += 230; return `The whiting works are sold to a Newbury colourman for £230, with the stone, the pits, the sheds and the horse.`; }};

VENT_PAPERS.whiting = { title:'A White Horse',
  text:() => `The pit lies behind Kintbury wharf, where the hill has been cut back to a face of thirty feet; and there is nothing in that face, from the turf at the top of it to the cart-road at the bottom, but chalk. You have it for twenty-one years; and with it a pump, a shed, and a round trough of brick, in which an old horse draws a millstone, set up on its edge, from six in the morning until dark.

The whiting-maker is a native of the place, by name Isaac Bance, who was thirty years in the pit for another master, and whose hair, coat and eyebrows are of one colour. He has the horse by the head when you come down.

“He were a black horse when I had un, sir.”

Chalk goes into the trough by the barrow, and water after it from the pump; and what the stone has made of the two runs off through a grating, of the thickness of cream, into the first of three pits, where it is left to itself. In a week the water that stands upon it is let go. The paste beneath is dug with a spade, cut into lumps of the size of a quartern loaf, and set upon shelves under a roof without walls, to dry in whatever wind there may be.

It goes to London by the canal, forty lumps to the hundredweight. Glaziers beat it up with linseed oil for putty; plasterers wash ceilings with it; butlers have it for the plate; and of a baker in Reading, who sends for two hundredweight upon the first of every month, Bance has never yet thought it his business to enquire the purpose.` };
VENT_AFTER.whiting = {ev:'ventWhiting', wait:3};

ev({ id:'ventWhiting', follow:true, at:'mill', who:() => null, cond:() => live('whiting'), title:'The Kennet in a Bucket',
  text:() => `Pocock the miller stands upon his own hatch with a bucket in his hand, having sent his boy up to the Hall to say that he would be obliged by a word; and the word is not spoken until he has let the bucket down into the stream by a cord, drawn it up again, and set it upon the planks at your feet.

“That’s the Kennet, sir. I dipped un at my own hatch.”

It is of the colour of milk. Bance, it appears, draws the plugs of his three pits every Saturday, to be rid of the water that has stood upon the whiting; and whatever is let go at Kintbury wharf is at Hatherley Mill within the hour, where it lies white from bank to bank until Sunday night. The miller has brought his reasons with him. The eels will not run into his stage; the trout below the wheel have not risen this fortnight; and the women who wash at the mill tail, finding that their linen dries as stiff as a board, have told him that he may wear it himself.

Bance, who has been sent for, hears him out with his hat in his hand. Half the county, he then observes, drinks chalk out of its wells from one year’s end to the other, and is buried at eighty.

Pocock leaves the bucket where it stands.`,
  choices:[
    {t:'Have a fourth pit dug, where the water may stand until it is clear.', note:'£25', go:() => { add({money:-25, goodwill:2});
      return `A fourth pit is dug below the other three, at twenty-five pounds; into which the water is turned upon the Saturday, to stand a week longer before it is let go. Pocock is upon his hatch with the bucket when the first of it comes down, and finds nothing in it to complain of but a minnow. At Michaelmas Bance digs out of the new pit what the river had been carrying to Hatherley, to the weight of two tons; and he sells it with the rest.`; }},
    {t:'Tell Pocock that the river is no more his than yours.', go:() => { add({goodwill:-3});
      return `You tell him that a river belongs to whoever is upon it, and that whiting never yet stopped a wheel. Pocock hears this to the end. He then takes up the bucket, carries it the length of the plank to where you stand, and pours it slowly out upon the boards before your boots; and the mark that it leaves there, which is of the shape of a ham, is white upon his hatch after three days of rain.`; }},
    {t:'Bid Bance draw his plugs upon Sunday morning, when the mill stands.', go:() => { add({goodwill:1, standing:-1});
      return `Bance draws his plugs at seven upon the Sunday morning, when the wheel is stopped and the miller in his bed; in consequence of which the Kennet runs white past the churchyard wall from the first bell until the end of the sermon, with the whole parish walking beside it in its best clothes.

${cap1(vicarNow())} gives out his text upon the second Sunday from the first chapter of Isaiah.

“Though your sins be as scarlet, they shall be as white as snow.”

Pocock, having no fault left to find, sits under him with his arms folded.`; }}
  ]});

/* ---------- the osiers at Withy Mead: the venture is in farmworks.js, and nothing of it is altered here ---------- */
VENT_PAPERS.osiers = { title:'Ninety Thousand Sets',
  text:() => `The six acres lie at the bottom of Withy Mead, where the river comes over its bank every November, and does not go back until March; and in thirty years they have grown nothing but flags, with a snipe or two for whoever would wade after them. They are now cut into beds of four yards, having a ditch between each bed and the next. Into the beds go the sets, which are rods of two years’ growth, as thick as a finger, cut to fifteen inches, and thrust down into the mud by hand until no more than a third of each is left to be seen.

There are fifteen thousand of them to the acre. An old man from the Thames side, who has set osiers at Sonning since before the American war, does it at two shillings the thousand, with a leather strapped upon his palm; and as he takes every set out of the bundle without looking at it, you ask him how he knows which end is to go down.

“Top or bottom, sir, it’s all one to a withy. Her’ll grow.”

Mr Purdue, basket-maker, of Reading, who sold you the sets, and who has come out by the Newbury coach to see where his rods are to grow, engages to take every bolt that Withy Mead shall send him, peeled white, for seven years. A bolt, by the custom of the trade, is as many rods as can be bound within a band of forty inches; and Mr Purdue, in order that there may never be a difference between you upon the point, has brought the band.` };
VENT_AFTER.osiers = {ev:'ventOsiers', wait:4, q:0};

ev({ id:'ventOsiers', follow:true, at:'withymead', who:() => null, cond:() => live('osiers'), title:'A Penny upon the Bolt',
  text:() => `The rods were cut at Christmas, and have stood ever since in the pit, upon their butts, in six inches of water; where, the sap being now risen in them, they have broken into leaf. For three weeks from this day the bark will strip from a rod at one pull, and after that not at all. Thirty women and children of the parish were accordingly put to it upon Monday, at twopence the bolt, each with a brake before her, which is two bars of iron set in a post, and sprung together at the top, so that a rod drawn between them comes out white.

Upon Wednesday you find the thirty sitting in a row along the bank, with their hands in their aprons. Dinah Brind, who has peeled rods these forty years, and for six masters, gets up to speak for the rest.

“Twopence was for rods, sir. There’s four hundred of these to the bolt.”

A young bed throws a thin rod, it appears; and as a bolt is measured round, the thinner the rods are, the more of them there are to pull. They ask threepence. ${steward()} makes the difference three pounds upon the whole cutting; Mr Purdue’s wagon is to come upon Saturday week; and behind the women, in the pit, the rods continue to put out leaves.`,
  choices:[
    {t:'Give the penny.', note:'£3', go:() => { add({money:-3, goodwill:2});
      return `Every brake is going before you are in the saddle. The six acres are peeled by the Friday week, and the rods laid along the hedges to dry, white; and when ${steward()} pays at the cart’s tail upon the Saturday, Dinah Brind, who has four grandchildren among the peelers, and who cannot read, has the whole page read over to her before she will take up a penny.`; }},
    {t:'Twopence was agreed, and twopence it is.', note:'A hazard', go:() => { if (chance(0.5)) { add({standing:1});
        return `They sit two days longer, during which nobody at Withy Mead says anything to anybody. Upon the Friday the youngest of Dinah Brind’s grandchildren is seen at a brake by herself; by noon there are eleven at work; and upon the Saturday the whole thirty are peeling at twopence, with their backs to the gate, and fast enough to have every bolt upon Mr Purdue’s wagon the day it comes.`; }
      add({money:-8, goodwill:-2});
      return `They get up from the bank upon the Thursday, and walk in a body to Mr Hartopp’s, who wants women for his weeding at eightpence a day. Such of them as come back in the second week find the bark set fast upon two rods in three; and Mr Purdue, who will give no more for a brown rod than the hamper-makers give, takes eight pounds off his reckoning.`; }},
    {t:'Send to Mr Purdue to peel them himself, and take it out of the price.', note:'+£1 10s.', go:() => { add({money:1.5, goodwill:-3});
      return `Mr Purdue sends out a wagon from Reading with twenty women in it, and their brakes; who sleep in the barn, peel the six acres in nine days at three halfpence the bolt, and go home singing. He takes four pounds ten off his price for it, where you were to have paid six; and the thirty of Hatherley, who would have had four shillings apiece, have watched the whole of it from the lane.`; }}
  ]});

/* ---------- the Friendly Society enrolled ---------- */
PROJECTS.boxclub = { fx:['+3 Goodwill'], effects:`Goodwill rises, and settles two higher.`, name:'Have the Friendly Society enrolled, and give it a box',
  line:'The Hatherley club meets at the Bell upon the first Monday of the month. By Mr Rose’s Act its rules may be allowed at Quarter Sessions; after which it can go to law for its own money, and no member can be removed to his parish until he asks relief.',
  seasons:1, cost:() => 70,
  blurb:`Forty men pay a shilling a month against sickness and burial; and the stock is kept in a tea-canister, under the landlord’s bed.`, gain:'Goodwill',
  done:() => { fl('boxclub'); S.flags.boxclubT = S.t; add({goodwill:3});
    return `The Hatherley Friendly Society has met at the Bell upon the first Monday of every month since the year ’64, keeping its rules in a copy-book, and its stock in a tea-canister under the landlord’s bed. The rules have now been before the justices at Quarter Sessions, who allowed the whole twenty-three of them, and ordered them to be enrolled; by which the society may sue its own treasurer, should he go off with the stock, and no member of it can be sent home to his parish until he has asked relief there.

You give it fifty pounds, and a box. The box is of oak, bound with iron, and has three locks, of which each of the two stewards keeps a key, and the landlord the third, so that no one of them, nor any two, can come at a shilling.

Upon the first club night you are put in the chair. The forty lay down their money before you; and it is then found that the elder steward is gone to Ilsley fair, with his key in his breeches pocket.

“We can’t put un in, sir; and we don’t like to leave un.”

Two pounds lie upon the table from seven o’clock until past eleven, with forty men sitting round them; and the landlord, who is at no time in the evening asked for his key, has drawn for the whole company four times before the steward’s horse is heard in the yard.`; }};
{ const m0 = marks; marks = function(){ const m = m0(); if (F('boxclub')) { m.why.goodwill.push('+2 The club enrolled, and its box'); m.goodwill = clamp(m.goodwill + 2, 5, 95); } return m; }; }

ev({ id:'clubMower', follow:true, at:'turnpike', who:() => null, cond:() => !!F('boxclub'), title:'Upon the Box',
  text:() => `By the nineteenth rule of the Hatherley Friendly Society, added at the enrolment, any difference between a member and the club is to be settled by the squire for the time being; and upon the club night in July the first such difference is brought up the stairs of the Bell to you, in the person of Thomas Lovelock, carter, with a steward at either elbow.

Lovelock has been five weeks upon the box with his back, at six shillings, which is the pay of a member who cannot leave his bed. The stewards are bound to visit the sick every Saturday; and upon the last they found the bed made, the house empty, and Lovelock at the bottom of his garden in his shirt, mowing.

“I only took un up to see could I, sir; and I could.”

He had mown, by the stewards’ pacing, eleven rods. The fourteenth rule is read over to him by the clerk: that a member found at any manner of work, while he receives the benefit, shall be struck out of the book. He has paid his shilling a month for nineteen years, which the elder steward reckons upon his fingers at eleven pounds eight; and he has had of the box, in all that time, these thirty shillings.

The room waits. The landlord has come as far as the door with his key.`,
  choices:[
    {t:'The rule is plain. Strike him out.', go:() => { add({goodwill:-2, standing:1});
      return `The clerk rules a line through the name, and writes the day against it. Lovelock stays to hear the minute read; takes down his hat from the peg where it has hung upon club nights for nineteen years; leaves his blue staff in the rack with the other thirty-nine; and goes down the stairs.

The eleven pounds eight remain in the box.`; }},
    {t:'He shall pay back the thirty shillings at sixpence a month, and stand a gallon to the room.', go:() => { add({goodwill:2});
      return `The clerk enters it: thirty shillings, to be repaid at sixpence a month, being sixty months; and a gallon of the Bell’s strong beer to the room, for a fine. The gallon is drunk upon the spot, the first pot of it being handed by general consent to Lovelock, on account of his back. He pays the first sixpence that night with his shilling; and the elder steward, having turned his key upon it, tells him that he may mow the churchyard for anything the club has now to say.`; }},
    {t:'Pay the thirty shillings into the box yourself, and call it a back.', note:'£1 10s.', go:() => { add({money:-1.5, goodwill:1, standing:-1});
      return `You lay thirty shillings upon the table, observe that a man may very well try his back before he trusts a master with it, and bid the clerk write that the difference is settled. It is thought handsome. By the August club night four members more are gone upon the box, every one of them with his back; and the stewards, who must see each of the four upon a Saturday, report that in all four houses the scythe is hung up in the porch, where anybody may satisfy himself that it is dry.`; }}
  ]});

/* ---------- the oaks upon Gallows Piece: the work is in engine.js, and nothing of it is altered here ---------- */
ev({ id:'oakMice', follow:true, at:'hanger', who:() => null, cond:() => !!F('oaks'), title:'Fenced against Rabbits',
  text:() => `The acorns upon Gallows Piece were to have shown their first two leaves by the middle of April; and as the month goes out with nothing to be seen from the gate but forty acres of clean ground, and the fence standing round them, you ride up to learn the reason from Mudge.

He is upon his knees in one of the rows, and does not get up. Where every acorn was dibbled there is a hole of the bigness of a shilling, driven down aslant; and beside each hole lies the shell, in two halves, and empty.

“They fenced un agen rabbits, sir. Nobody thought to tell the mice.”

He has been down one row of two hundred with a stick, and has found in it nine oaks. The nurseryman from Newbury, being sent for, walks the same row after him; allows that he was paid to set acorns, and that acorns were set; and has at Newbury, as it happens, seedling oaks of two years, at fifteen shillings the thousand, which he can particularly recommend.

“A mouse can’t carry off a tree,” says the nurseryman.

“No,” says Mudge. “A hare don’t need to.”`,
  choices:[
    {t:'Have Mudge sink pits for the mice, and pay the boys by the tail.', note:'£8', go:() => { add({money:-8, goodwill:1});
      return `Mudge sinks a pit at every twenty yards, two feet deep, and wider at the bottom than at the top, so that whatever runs in cannot climb out; and the boys of the parish, who are to have a halfpenny a tail, are at the fence every morning before it is light. By Michaelmas he has counted eleven hundred and four tails across the gun-room table, which is two pounds six shillings; and he has refused fourteen, as being in his judgment the two halves of seven. The ground is dibbled over again in November, for five pounds fourteen.`; }},
    {t:'Take the nurseryman’s seedlings.', note:'£30', go:() => { add({money:-30, standing:1});
      return `Forty thousand oaks come out from Newbury in November upon three wagons, each tree nine inches high, with a root as long again; and the nurseryman’s men are a month in planting them, a thousand to the acre, wherever Mudge’s stick has found nothing. The bill is thirty pounds. You ask him, as he folds it, whether he is still of opinion that they will be fit for the King’s yards in a hundred and twenty years; and he replies, after some thought, that he should now say a hundred and eighteen.`; }},
    {t:'Let it alone, and see what comes up.', go:() => {
      return `Nothing is done. In June Mudge walks the forty acres with a bundle of hazel sticks under his arm, and sets one in the ground beside every oak that he finds; and he uses four hundred and nine. In the furze beyond the fence, where nobody set anything, and where the mice had carried what they did not eat, he afterwards counts above a thousand.`; }}
  ]});

/* ---------- the quarter's reckoning: the whiting, and when the two works send their papers ----------
   A work's paper comes so many seasons after it is finished, in the season named, and only in a quarter that has nothing else waiting (as the second papers of the ventures do). */
const WORK_AFTER = { boxclub:{ev:'clubMower', wait:2, q:1}, oaks:{ev:'oakMice', wait:2, q:0} };
{ const tick = ventureTick;
  ventureTick = function(line){ tick(line); if (S.dead || S.phase === 'end') return; const y = S.year, q = S.season, f = S.flags;
    if (S.vent && live('whiting') && q === 2 && y > vent('whiting').year) {
      if (WEATHER[y] <= 0.85) { line('Whiting, after a wet summer', 20); S.yearIncome += 20; S.notes.push('It has rained at Kintbury upon forty days of the summer; and the whiting, which is dried by nothing but the wind, has stood upon its shelves since June as soft as it was laid there.'); }
      else { line('Whiting from the Kintbury works', 40); S.yearIncome += 40; } }
    for (const id in WORK_AFTER) if (f[id] && f[id + 'T'] === undefined) f[id + 'T'] = S.t;   /* a work finished before this file was written is reckoned from to-day */
    if ((FIXED[y + '-' + q] || []).some(e => !e.cond || e.cond()) || S.queue.some(x => x.at <= S.t)) return;
    for (const id in WORK_AFTER) { const a = WORK_AFTER[id]; if (!f[id] || f[id + 'Told'] !== undefined || S.seen[a.ev] !== undefined) continue;
      if (S.t - f[id + 'T'] < a.wait || q !== a.q) continue;
      f[id + 'Told'] = S.t; later(a.ev, 0); return; } }; }
