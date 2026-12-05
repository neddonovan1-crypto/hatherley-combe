/* Papers for lots that had none. The malthouse at Wyvern opens a paper as the other ventures do, and sends a second.
   The two deeds bought of Lord Cullerne (the copse made freehold, the manor) are held up over the plan in the same frame; the copse sends a second paper, and the manor has its own already (courtBaron).
   Every work, upon the day it is finished, has its own account held up in the same way and struck into The Progress; its plate is art/works/<work id>.jpg, or the cut of the place where it stands.
   Nothing here alters what a lot costs or pays. The sums moved by the second papers are their own. */

VENT_PAPERS.malthouse = { title:'Two Floors at Wyvern',
  text:() => `It was a tanner’s drying loft until Lady Day; and though seven hundred pounds have since given it a cistern of stone lined with lead, a kiln with a cowl that turns to the wind, and two floors of beaten plaster, each of them sixty feet in length, a nose that goes in from the wharf lane is met first by the tanner.

Your maltster is Josiah Bodman, out of Abingdon, a man of few words and no shoes; for he goes barefoot upon his floors from Michaelmas to May, and judges of the heat that is in them by his soles. The first barley, being forty quarters of your own tenants’ growing, lies three days under water and a night in the couch, and is then spread six inches deep; where he turns it with a wooden shovel at six in the morning, at noon, at six, and at midnight.

Upon the ninth day he brings you one corn in the palm of his hand, breaks it across with his thumb-nail, and holds it under your eye until you have seen the shoot, which has run three parts of the way up the back.

“Her’s come, sir. Another day and her’d be grass.”

The kiln is lighted that night. Beside the door of it there hangs, from a nail which is not yours, a paper ruled in columns; and in the first of these, before a bushel has gone to the brewers, the officer of Excise has entered the depth of your cistern, in inches and tenths.` };
VENT_AFTER.malthouse = {ev:'ventMalt', wait:3};

ev({ id:'ventMalt', follow:true, at:'wyvern', who:() => null, cond:() => live('malthouse'), title:'The Officer’s Rod',
  text:() => `Mr Tapscott, the officer of Excise for the Wyvern ride, has a key to your malthouse by Act of Parliament, and comes with it at such hours as he thinks fit; so that it is upon his summons, and not upon your maltster’s, that you find yourself at seven in the morning standing over the couch-frame, in which forty quarters of wet barley, emptied out of the cistern overnight, lie heaped to be gauged for the duty.

“Four inches lower than I left it last night, sir; and barley does not sink.”

He has laid his rod across the frame. In the face of the corn beneath it, as plain as in a flower-bed, are printed the soles of two naked feet, of a man’s size, which go from the door to the far wall and come back again.

Bodman stands in the doorway with his shovel. The boy who carries water for him, and who is nine years old, looks at Bodman’s feet.

The Act, which the officer has both in his pocket and by heart, gives one hundred pounds against any maltster who shall tread or force together his corn in the couch; and the information, should he lay it, is to be heard before two justices of the division, of whom the nearest lives at Hatherley Hall.`,
  choices:[
    {t:'Let him lay his information, and keep off the bench that day.', note:'−£25', go:() => { add({money:-25, standing:1});
      return `The information is heard at Wyvern before two of your brother justices, and you hear it from the body of the room, between a carrier and a woman with a basket. The feet being proved, and the Act allowing the bench to mitigate, the hundred pounds are brought down to twenty-five; which you pay upon the table, in notes, and of which Mr Tapscott, as the informer, has one half.

Bodman is measured that afternoon, at your order, by the Wyvern cobbler, for a pair of list slippers.`; }},
    {t:'Ask Mr Tapscott to breakfast.', note:'A chance', go:() => { const ate = chance(0.6); add(ate ? {money:-6} : {money:-60, standing:-2});
      return ate ? `Mr Tapscott eats four eggs, and the better part of a cold tongue, at the Wyvern inn; and under his plate, when he lifts it to look for the salt, he finds five guineas, which he supposes aloud to have been left by the last gentleman.

The couch is gauged again after breakfast. Bodman has by that hour turned it out upon the floor, six inches deep; and there is not a foot to be found in it.`
        : `Mr Tapscott thanks you, and has breakfasted. He then writes for some time in his journal, which the Supervisor from Reading examines every sixth week; and when the information comes before the bench at Wyvern it has two counts in it, the second of which names a justice of the peace, an inn, and an hour.

Your brethren mitigate what the Act lets them mitigate. It comes to sixty pounds; and Mr Hartopp, who is one of the two, signs the conviction without once looking up from it.`; }},
    {t:'Turn Bodman off, and compound for the corn.', note:'−£10', go:() => { add({money:-10, goodwill:-2});
      return `Bodman is paid to the Saturday and turned off; upon which the officer, who wanted a culprit rather than a hundred pounds, consents to take the duty upon the four inches, and ten pounds besides. A maltster is had from Reading, who wears shoes.

Bodman goes home to Abingdon by the carrier, with his shovel between his knees; and it is observed at the wharf that he has put on a pair of boots for the journey, and carries them very ill.`; }}
  ]});

/* ---------- the two deeds ---------- */
const CASTLE_PAPERS = {
  enfranchise:{ title:'Cuckoo Copse Made Freehold',
    text:p => `His lordship receives you in the gun-room, where he is having a spaniel’s ear looked to; and as he does not put the dog down, the business is opened across its back.

“You’ll want the timber. Your uncle did.”

He names ${pounds(p)}. He names it twice more in the course of the half hour, in the same words, to three several proposals of yours; and the agent, who has stood by all this while with the court roll open at your uncle’s admittance, shuts the book.

The deed is four months in drawing. By it Cuckoo Copse, and the sixty acres under it, which your family have held of the Manor of Nether Cullerne by copy of court roll for longer than the roll goes back, are released for ever from suit, service, heriot and quit rent; and the oaks standing in the copse, of which until that day you might not have cut a gate-post without his licence, become your own, to the number of two hundred and eleven, as told by his woodman before the price was named.

One thing the deed keeps back, in a line and a half near the foot of the second skin, and that is the free warren of the manor. His keepers are in the copse next morning.` },
  manor:{ title:'Nether Cullerne Conveyed',
    text:p => `The conveyance is executed at Mr Spurling’s office in Wyvern, upon a table from which the clerk has first removed a ham; his lordship, who is at Newmarket, having signed and sealed his part beforehand, and sent it down by the agent in the same bag with the rolls.

For ${pounds(p)} you have the Manor of Nether Cullerne, with its court baron, its quit rents, heriots and fines, its eleven copyholders, the waste, and the free warren. The rolls go back two hundred years, and smell of mice. They are told over to you one by one out of a tin box; and the agent, when the last has been counted, turns the box upside down and knocks upon the bottom of it.

You ride home by Cuckoo Copse. Mudge is at the gate before you, bareheaded, with his gun under his arm; and the two Castle keepers are coming down the ride towards him behind a hand-barrow.

“Nine traps, Mr Mudge, and the key. I’ll thank you for a paper for the key.”

Mudge, who never wrote a paper in his life, looks round to you. You write it upon your saddle, on the back of Mr Spurling’s bill; and the elder keeper, having read it through, gives Mudge the key, and after the key, out of his own coat pocket, a twist of the barley that the pheasants are used to.` } };

let LOTUP = [];
function lotPaper(src, fallback, title, text, cost, key){ if (typeof document === 'undefined' || typeof printHTML !== 'function') return;
  if (!S.plates) S.plates = [];
  S.plates.push({key:key + ':' + S.t, title, src:artURL(src) ? src : placeCut(fallback), did:(S.journal[0] || {}).did || '', pub:quarterDay(), say:sayOf(text)}); save();
  LOTUP.push({text, n:S.plates.length, cost}); if (!VENTUP) nextLotPaper(); }
function nextLotPaper(){ const x = LOTUP.shift(); if (!x) return false; VENTUP = x; showVentPaper(); return true; }
const shutVentPaperPlain = shutVentPaper;
shutVentPaper = function(){ shutVentPaperPlain(); nextLotPaper(); };

const takeCastlePlain = takeCastle;
takeCastle = function(id){ const P = CASTLE_PAPERS[id], x = P && castleList().lots.find(l => l.id === id), p = x ? x.cost : 0;
  const ok = takeCastlePlain(id); if (!ok || !P) return ok;
  if (id === 'enfranchise') later('copseOaks', 3);
  lotPaper('castle/' + id, id === 'manor' ? 'copse' : 'castle', P.title, P.text(p), p, 'castle:' + id); return ok; };

ev({ id:'copseOaks', follow:true, at:'copse', who:() => null, cond:() => !!castle().free, title:'Two Hundred and Eleven',
  text:() => `The timber merchant from Reading, who has heard of the deed from Mr Spurling’s clerk before the wax upon it was a month old, is found in Cuckoo Copse upon a wet morning with a boy, a tape and a scribing iron; and by the time that you and Mudge come up with him he has girthed nineteen trees, and has his hand upon the twentieth.

“Sixty I would take standing, sir, at four pounds the tree; and leave you the lop and top.”

He has not cut a mark, he says, nor would he without your word. But the King’s yards will take all the crooked oak that Berkshire can send them; the price is such as his father never saw; and it is his opinion, delivered with his back against the largest tree in the copse, that a gentleman who has paid for two hundred and eleven oaks may be supposed to want some good of them.

Mudge says nothing. He is looking up into the twentieth tree, where a pair of hawks have built these three years.${castle().manor ? '' : ` His lordship’s keepers, who walk the rides still by right of warren, have stopped at forty yards’ distance, and are attending to a dog.`}`,
  choices:[
    {t:'Sell him the sixty.', note:'+£240', go:() => { add({money:240, standing:-1}); if (!castle().manor) reg('cullerne', -1, 'You felled sixty oaks over his pheasants');
      return `He pays two hundred and forty pounds down, in Reading notes, upon the stump of an old pollard. The sawyers dig their pit at the lower gate within the week, and are eleven weeks in the copse; during which the fall of each tree is heard at the Hall, and counted in the kitchen.

The cuckoo, which Mudge has heard from that copse upon the fourteenth of April in every year that he has kept it, calls the next April from the Castle side of the lane.`; }},
    {t:'Sell the underwood only, by auction at the Bell.', note:'+£45', go:() => { add({money:45, goodwill:1});
      return `The merchant is thanked, and the oaks are let stand. The hazel and ash beneath them, being of nine years’ growth, are cried at the Bell in eleven lots, and knocked down for forty-five pounds to two hurdle-makers and a hoop-shaver out of the parish; who are in the copse from Martinmas to Lady Day, with a fire, a kettle, and a dog that Mudge has agreed not to see.`; }},
    {t:'Send him back to Reading.', go:() => { add({family:1});
      return `You tell him that the oaks have stood a hundred years for Lord Cullerne, and may stand some while for you. He puts up his iron without complaint, leaves a card with Mudge in case of a change of mind, and drives off in the rain with the boy holding the tape.

Mudge walks back to the twentieth tree when the gig is out of sight, and stands under it a minute with his hand upon the bark.`; }}
  ]});

/* ---------- works ---------- */
/* A work's own account of its finishing is caught as it is written into the memoranda, and held up as a paper instead. */
let WORKUP = [];
/* Called once from stock.js, after every file that adds a project has loaded (newlots.js and midlots.js come after this one). */
function wrapWorkPapers() {
  if (typeof document === 'undefined') return;
  for (const id in PROJECTS) { const P = PROJECTS[id], plain = P.done; if (typeof plain !== 'function' || P.workPaper) continue;
    P.workPaper = true;
    P.done = function(){ const t = plain.apply(P, arguments); if (typeof t === 'string' && t) WORKUP.push({id, text:t}); return t; }; }
}
if (typeof document !== 'undefined') {
  const beginSeasonPapers = beginSeason;
  beginSeason = function(){ WORKUP = []; beginSeasonPapers(); const up = WORKUP; WORKUP = []; if (!up.length || typeof printHTML !== 'function') return;
    S.notes = S.notes.filter(n => !up.some(u => u.text === n));
    setTimeout(() => { for (const u of up) { const P = PROJECTS[u.id], name = typeof P.name === 'function' ? P.name() : P.name;
      lotPaper((typeof kingCut === 'function' && kingCut(u.id)) || 'works/' + u.id, (typeof WORK_AT !== 'undefined' && WORK_AT[u.id]) || 'hall', name, u.text, 0, 'work:' + u.id); } }, 0); };
}

/* ---------- the Deputy Lieutenant's commission ---------- */
/* Held up as the two honours are (honours.js), upon the day it is taken out. Its plate is art/honours/deputy.jpg. */
HONOUR_PAPERS.deputy = { title:'Under the Hand of Lord Radnor',
  text:() => `The commission comes down from Coleshill under his lordship’s hand and seal, upon a quarter-skin of parchment; and is of no force, as his clerk’s letter explains, until you have lodged with the Clerk of the Peace a schedule of land to the value of two hundred pounds a year, taken three several oaths before two of your brethren, and laid out ${pounds(SOCIETY.deputy.cost)} among the clerks, the stamps, and a dinner to the bench.

Your first business under it is at the George, upon a Tuesday, where three Deputies sit behind a green cloth to hear such men of the Wyvern division as the constables have set down for the Militia, and who would be taken off the list again. There are sixty-one of them. The standard is set up beside the chimney-piece, at five feet four; and of the first twenty who are put under it fourteen are found to bend at the knee, and are straightened by a serjeant with a cane.

“I be deaf, sir, this seven year. Ask anybody.”

It is Thomas Nutley, carter, of Kintbury, who answers thus to his name at the first time of calling, from the farther end of the room. The old Colonel upon your right hand enquires of him, without raising his voice, whether he could drink a pint of beer; and Nutley, having said that he could, is left where the constable put him.

At four you sign the list beneath the other two, with the letters D. L. after your name. The landlord of the George has it from the clerk within the minute; and the three dinners are charged at the Deputies’ rate, which is seven shillings a head.` };
