/* Persons of Consequence: who is entered upon the leaf, in what order, and who is struck out of it.
   A player's second life (29 Nov 2026) found two suitors refused in 1798 still entered in 1815, and no entry at all for Edmund's wife, who had lived four years at the Hall,
   for the Rajah, who had lodged there three, or for Aga Firooz, who kept the keys. The leaf holds sixteen medals without a scroll; so it is now ranked, and a person whose
   business is done is struck out after two years (a suitor, once Kitty has married another man, after one).
   Loaded after pacing.js. It adds three persons, wraps ventureTick to enter them as they come, and wraps the choices of their papers, that each dealing may be written
   against the person with its year, as the engine does for everybody else. No flag, sum or id of another file is altered.
   Written in the Hatherley hand (docs/voice/VOICE.md). That Aga Firooz is a eunuch is said twice in east.js and nowhere here. */

Object.assign(PEOPLE, {
  mrsEdmund: {name:'Mrs Edmund', role:() => wifeRole(), at:() => wifeAtHall() ? 'hall' : F('edmundDead') || wifeApart() ? 'turnpike' : at('vicar') ? 'vestry' : edmundAtKennet() ? 'kennet' : 'turnpike', r:0, met:false},
  rajah: {name:'The Rajah of Doolghur', role:() => rajHere() ? 'A prince of Bundelcund, lodged at the Hall' : rajDead() ? 'Late Rajah of Doolghur' : ranee() ? 'Your son-in-law, at Doolghur' : 'A prince of Bundelcund, gone home',
    at:() => rajHere() ? 'hall' : 'turnpike', r:0, met:false},
  firooz: {name:'Aga Firooz', role:() => agha() === 'house' ? 'Keeps your house. Late of Shiraz' : agha() === 'office' ? 'In the estate office. Late of Shiraz' : 'Teaches Persian at Wyvern',
    at:() => aghaIn() ? 'hall' : 'wyvern', r:0, met:false}
});

const rajDead = () => !!S.seen && S.seen.raneeWidow !== undefined;
const rajDeedWaits = () => F('rajPaper') && !S.flags.rajDeed;
const wifeApart = () => S.flags.edmCuckoo === 'apart' || S.flags.edmWidow === 'board';
const wifeAtHall = () => S.flags.edmWifeAt === 'hall' || (!F('edmundDead') && at('home') && !wifeApart() && !/Loveday/.test(S.flags.edmWife || ''));
function wifeRole(){
  if (F('edmundDead')) return S.flags.edmWidow === 'hall' || (!S.flags.edmWidow && wifeAtHall()) ? 'Edmund’s widow, at the Hall' : S.flags.edmWidow === 'funds' ? 'Edmund’s widow, at her father’s' : 'Edmund’s widow';
  if (S.flags.edmCuckoo === 'apart') return 'Edmund’s wife, at her father’s';
  if (S.flags.edmWifeAt === 'hall') return 'Your daughter-in-law, at the Hall';
  return 'Your daughter-in-law' + (at('navy', 'army') && !frenchWife() ? ', at ' + BRIDE_AT() : ''); }

/* What she was before she was Mrs Edmund, by her maiden name. */
const WIFE_WAS = {
  Pott:() => `She was Miss Charlotte Pott, the Major’s daughter; who had followed the 52nd since she was nine years old, without a fortune, and can tell a good biscuit from a bad one in the dark.`,
  Hallett:() => `She was Miss Anne Hallett, sister to the purser of Edmund’s ship, with five hundred pounds in the Navy Five per Cents; and having stood six years upon the Hard at Gosport to see one man come ashore, she has now two to look for.`,
  Finnis:() => `She was Miss Mary Finnis, of Dover, whose father brews for the garrison, and gave four thousand pounds with her; Edmund, who was sent to complain of the beer, having gone back upon eleven occasions to complain of it again.`,
  Lyford:() => `She was Miss Jane Lyford, the second of the surgeon’s five daughters; who taught in Edmund’s Sunday school, and twice mended his surplice before anybody had asked her.`,
  Loveday:() => `She was Miss Sophia Loveday, at whose father’s table Edmund dined upon every Thursday from Michaelmas, until he came to the book-room in his best coat.`,
  Tremain:() => `She was Miss Phoebe Tremain, a loyalist’s daughter of Halifax, who says “I guess”; and who crossed the North-West Arm upon skates in the time that it took Edmund to fall down twice. Her father gave six thousand pounds with her, in dollars.`,
  Harbord:() => `She was Miss Eliza Harbord, of the English Factory at Lisbon, where her father sold his wine to the French while they stayed, and has sold it to us since. She speaks Portuguese to servants, and French to prisoners; and she brought eight thousand pounds.`,
  Poyntz:() => `She was Miss Augusta Poyntz, the Rector’s daughter, who reads Hebrew; and who, having heard Edmund preach upon a Sunday, sent him upon the Monday eleven corrections, of which nine were just.`,
  Tamworth:() => `She was Miss Caroline Tamworth, of Marsh Court, which marches with Hatherley for a mile and a quarter; and she has something from her grandmother, and a straighter seat upon a horse than her brother Harry.`,
  Houzelle:() => `She was Mademoiselle Clémence Houzelle, the clock-maker’s daughter at Verdun, over whose shop Edmund lodged as a prisoner; who kept her father’s books, wound his forty clocks upon every Saturday, and taught Edmund his French by correcting it.` };
PEOPLE.mrsEdmund.bio = () => { const was = (WIFE_WAS[brideSur()] || (() => `She was ${S.flags.edmWife || 'a stranger to Hatherley'}.`))(), son = S.flags.edmSon, navy = E() === 'navy';
  const now = F('edmundDead') ? (S.flags.edmWidow === 'hall' ? `She is Edmund’s widow, and has the blue room for as long as there is a roof over it, and the key of the linen-press.${son ? ` Her boy, ${son}, is the heir.` : ''}`
      : S.flags.edmWidow === 'funds' ? `She is Edmund’s widow, and lives in her father’s house, with five hundred pounds in the Funds in her own name.${son ? ` ${son} is at Hatherley for the month of August in every year.` : ''}`
      : S.flags.edmWidow === 'board' ? `She is Edmund’s widow; and she went away by the Reading coach, with her account folded in four in her pocket.${son ? ` ${son}, who is the heir, went with her.` : ''}`
      : `She is Edmund’s widow, and wears black that was made in two days.`)
    : S.flags.edmCuckoo === 'apart' ? `She lives in her father’s house, upon sixty pounds a year out of Edmund’s pay; and he has desired not to be written to upon the subject.`
    : S.flags.edmWifeAt === 'hall' ? `She has the blue room at the Hall, where the linen has been counted, and the copper sent to be tinned.${son ? ` Her boy is ${son}.` : ''}`
    : at('navy', 'army') && !frenchWife() ? `She waits at ${BRIDE_AT()}, and keeps an account of the days upon which ${navy ? 'his ship is in port' : 'the regiment does not march'}.${son ? ` Their boy is ${son}.` : ''}`
    : son ? `Their boy is ${son}.` : '';
  return was + (now ? ' ' + now : ''); };

PEOPLE.rajah.bio = () => { const r = S.raj || {}, back = !!S.seen && S.seen.rajahWrites !== undefined;
  const who = `The Maha Rajah Pertaub Sing of Doolghur, in Bundelcund, a prince in alliance with the Honourable Company; who came fifteen thousand miles without the Company’s leave, to put a memorial into the hand of the Court of Directors, and who gives his sword to no servant.`;
  const now = rajHere() ? `He is lodged at the Hall with Meer Hyder his moonshee, a cook in a red turban, and eleven sealed vessels of brass.${r.pay ? ' The India House allows ten guineas a week for his table.' : ''}`
    : rajDead() ? `He died at Doolghur in the rains, of a fever; and Kitty’s letter, under a black wafer, was nine months in coming.`
    : back ? (r.won ? `He is at Doolghur again; where the arrears are struck off, and the Resident, who dines with him twice in the week, has asked for a larger house.` : `He is at Doolghur again; where the question whether he be an Ally or a Tributary is reserved, and the tribute is paid as before.`)
    : `His memorial was referred to Bengal; and he sailed from Portsmouth in the Walmer Castle, to wait for the answer in his own country.`;
  const deed = S.flags.rajDeed ? ` By his grant you have the village of Peeplee, with its tank and its eleven wells, at a rent of one hawk by the year.` : rajDeedWaits() ? ` He left a paper upon the hall table, in the Persian character, under his own seal; and it lies in the library drawer until a man is found who can read it.` : '';
  return `${who} ${now}${ranee() && !rajDead() ? ' Kitty is his second Ranee.' : ''}${deed}`; };

PEOPLE.firooz.bio = () => { const a = agha(), pay = F('aghaSixty') ? 'sixty' : 'forty';
  const who = `He kept the Persian Envoy’s house at Shiraz for twelve years, and his purse in London; and as he fears the sea more than he fears God, he would not go home in the ship. Of his four languages he had French in five months${S.flags.aghaEnglish === 'two' ? '; and he has now two sorts of English, the curate’s and Hatherley’s' : F('aghaEnglish') ? '; and he has now a fifth, which is the English of Hatherley' : ', and has as yet no English'}.`;
  const now = a === 'house' ? `He has the charge of the Hall for ${pay} pounds by the year, a room with a fire in it, and leave to keep his own fasts; and Hatherley, which cannot say his name, calls him Mr Furze.`
    : a === 'office' ? `He sits in the estate office for ${pay} pounds by the year, with a book of his own ruling, in which the figures run from right to left; and the carters, who cannot say his name, call him Mr Furze.`
    : `You told him that he was nobody’s to give; and he lodges over Mr Budd the saddler’s at Wyvern, where young gentlemen intended for Bengal have Persian of him at a guinea the quarter, and call him Mr Furze.`;
  const land = !aghaIn() ? '' : S.flags.aghaLand === 'denizen' ? ' He is a free denizen, and has bought the cottage beyond the south wall.' : S.flags.aghaLand === 'rose' ? ' He holds the cottage beyond the south wall for his life, at the rent of one rose.' : S.flags.aghaLand === 'room' ? ' His room and his fire are in your will.' : '';
  return `${who} ${now}${land}${S.flags.rajDeed ? ' It was he who read you the Rajah’s grant.' : ''}`; };

/* Edmund with the living, and Mr Oakes under him. */
const edmundBioPersons = PEOPLE.edmund.bio, oakesBioPersons = PEOPLE.oakes.bio;
PEOPLE.edmund.bio = () => !edmVicar() ? edmundBioPersons()
  : `Your only son and the heir, whom you presented to Hatherley upon the death of Dr Gall, and who read himself in from Isaiah; since which Sunday he has had the Vicarage, with his mother’s carpets laid in it, four hundred pounds a year, and Mr Oakes for his curate at forty.${F('edmRector') ? ` He is Rector of Upton Monachorum besides, and keeps Mr Venables there${S.flags.chCurate ? ' at ' + (S.flags.chCurate === 75 ? 'seventy-five' : 'fifty') : ''}.` : ''} No sermon of his has yet gone beyond twelve minutes.`;
PEOPLE.oakes.bio = () => !edmVicar() || F('oakesVicar') ? oakesBioPersons()
  : `Curate of Hatherley under Dr Gall, and under Edmund now, upon the same forty pounds; who, the living having gone to the Hall, shook the new vicar by the hand at the church door, and was seen that afternoon going round the cottages on foot, as upon any other. He lodges over the schoolhouse still.${K() === 'oakes' ? ' He has Kitty, and no living.' : ''}`;

/* A person who came before this file did, or who comes by a paper that enters nothing, is entered here. */
function personsSync(){ if (typeof S !== 'object' || !S || !S.chars) return;
  const put = (id, on, r) => { const c = S.chars[id]; if (!c || c.met || !on) return; c.met = true; c.at = S.t; if (!c.notes.length) c.r = clamp(r, -5, 5); };
  put('mrsEdmund', !!S.flags.edmWife, wifeApart() ? -2 : S.flags.edmWifeAt === 'hall' ? 2 : 0);
  put('rajah', !!S.raj && S.raj.st !== 'no', S.raj ? Math.round((S.raj.ease || 0) / 2) : 0);
  put('firooz', !!agha(), 1); }
const ventureTickPersons = ventureTick;
ventureTick = function(line){ ventureTickPersons(line); personsSync(); };

/* The order of the leaf. 0 the house, and those who sleep in it; 1 the family elsewhere; 2 business in hand; 3 the neighbourhood; 4 business done. */
const PERSON_ROOM = 16, PERSON_STALE = 8, SUITOR_STALE = 4;
const SUITORS = new Set(['vane', 'pinch', 'dubreuil', 'purefoy', 'wray', 'lyde', 'peverell']);
const SUIT_WAITS = {lyde:() => F('lydeVerdun') || F('lydeWrites'), dubreuil:() => F('dubreuilFriend') || F('dubreuilWaits')};
const personAge = id => S.t - (S.chars[id].at || 0);
function personRank(id){
  if (id === 'henrietta') return F('henriettaAway') ? 1 : 0;
  if (id === 'kitty') return kittyHome() ? 0 : 1;
  if (id === 'edmund') return F('edmundDead') || edmAway() ? 1 : 0;
  if (id === 'mrsEdmund') return wifeApart() ? 4 : wifeAtHall() ? 0 : 1;
  if (id === 'rajah') return rajHere() ? 0 : rajDead() ? 4 : ranee() ? 1 : S.seen.rajahWrites === undefined || rajDeedWaits() ? 2 : 3;
  if (id === 'firooz') return aghaIn() ? 0 : rajDeedWaits() ? 2 : 3;
  if (id === 'crabbe') return F('crabbeGone') ? 4 : 0;
  if (SUITORS.has(id)) return K() === id ? (id === 'pinch' && F('kittyWidow') ? 4 : 1) : kittyHome() && ((SUIT_WAITS[id] && SUIT_WAITS[id]()) || personAge(id) < PERSON_STALE) ? 2 : 4;
  if (id === 'oakes') return K() === 'oakes' ? 1 : 3;
  if (id === 'gall') return F('gallDead') ? 4 : 3;
  if (id === 'thorne') return thorneGone() ? 4 : 3;
  return 3; }
/* Where a person is to be found upon the plan. Those of the family who are from home are upon the road; the dead, and those whose business is done, are nowhere. */
/* Edmund, having the living, is found at the church, and farming Kennet Bottom, at the farm; a paper that he brings is still brought to the Hall. */
const edmVicar = () => at('vicar') && !F('edmundDead');
const personPlace = id => (id === 'edmund' && F('edmundDead')) || (id === 'rajah' && rajDead()) || personRank(id) === 4 || (id === 'vane' && F('vaneGone')) ? '' : ['henrietta', 'kitty', 'edmund'].includes(id) && personRank(id) === 1 ? 'turnpike'
  : id === 'edmund' && edmVicar() ? 'vestry' : id === 'edmund' && edmundAtKennet() ? 'kennet' : livesAt(id);
const personShown = id => !!PEOPLE[id] && !!S.chars[id] && S.chars[id].met && (personRank(id) < 4 || personAge(id) < (SUITORS.has(id) && !kittyHome() && K() !== id ? SUITOR_STALE : PERSON_STALE));
const HOUSE_ORDER = ['henrietta', 'kitty', 'edmund', 'mrsEdmund', 'rajah', 'firooz', 'crabbe'];
function personsList(){ personsSync(); const order = HOUSE_ORDER.concat(Object.keys(PEOPLE).filter(id => !HOUSE_ORDER.includes(id)));
  return order.filter(personShown).map(id => { const k = personRank(id); return [id, k, k === 2 || k === 4 ? personAge(id) : 0, order.indexOf(id)]; })
    .sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[3] - b[3]).slice(0, PERSON_ROOM).map(x => x[0]); }

/* What you did by each of them, entered with its year. One row to a choice, in the order the paper prints them; a row left out enters nothing. */
const PERSON_DEALS = {
  rajahLetter:[['rajah', 0, 'You took him in upon the Company’s ten guineas a week'], ['rajah', 1, 'You took him in as your own guest, and sent back the Company’s draft']],
  rajahComes:[['rajah', 1, 'You gave his cook the old brewhouse'], ['rajah', 0, 'You seated him at your own table'], ['rajah', 1, 'You had the parson to dinner to meet him'], ['rajah', 1, 'You walked him over the farms before dinner'],
    ['rajah', 1, 'You asked to see the Company’s account against him'], ['rajah', 1, 'You told him that you served under Lord Cornwallis'], ['rajah', 1, 'You sat down to play with him after dinner']],
  rajahFlag:[['rajah', 1, 'You let his standard fly from the leads'], ['rajah', 1, 'You ran up the King’s colour above his, upon the one halliard'], ['rajah', -2, 'You had his standard struck']],
  rajahAsks:[['rajah', 1, 'You carried him to Leadenhall Street, and sat there with him'], ['rajah', 1, 'You gave him Mr Paull’s letter, and a horse'], ['rajah', -2, 'You told him that the Court would write'],
    ['rajah', 1, 'You presented his petition from your place in the House'], ['rajah', 1, 'You took him to the Levee']],
  rajahKitty:[['rajah', -2, 'You forbade him Kitty'], ['rajah', 2, 'You let Kitty go out with him'], ['rajah', 1, 'You gave him Kitty, upon a settlement in English and in Persian']],
  rajahGoes:[['rajah', 1, 'You rode with him to Portsmouth, and saw him into the boat'], ['rajah', 0, 'You took leave of him upon your own steps'], ['rajah', 0, 'You asked what he would tell them of England']],
  rajahWrites:[['rajah', 0, 'You sent him a bull and two heifers, and presented his bill'], ['rajah', 1, 'You sent him the red cattle as a gift, and had a tiger’s skin of him'], ['rajah', -1, 'You wrote that the breed was not to be spared']],
  mirzaStar:[['firooz', 1, 'You engaged him at forty pounds, and gave him the charge of the house'], ['firooz', 1, 'You engaged him at forty pounds, and put him into the estate office'], ['firooz', 1, 'You told him that he was nobody’s to give']],
  aghaKeys:[['firooz', -1, 'You had his nineteen keys brought to you'], ['firooz', 1, 'You let his keys stand beside Mrs Bunce’s'], ['firooz', 0, 'You gave him the house above the baize door']],
  aghaBooks:[['firooz', 0, 'You had him learn English figures'], ['firooz', 1, 'You let him keep his own book'], ['firooz', 1, 'You sat down with him, and learnt the fish-hooks']],
  aghaReads:[['firooz', 1, 'He read you the Rajah’s grant, and you wrote to the India House'], ['firooz', 1, 'He read you the Rajah’s grant, and you sent the hawk'], ['firooz', 1, 'He read you the Rajah’s grant, and you hung it in the justice room']],
  aghaEnglish:[['firooz', 1, 'You had the curate to him for an hour a day'], ['firooz', 1, 'You let his English alone'], ['firooz', 1, 'You asked what he had heard from people who took him to be deaf']],
  aghaCottage:[['firooz', 2, 'You paid for his letters of denization, and sold him the cottage'], ['firooz', 2, 'You granted him the cottage for his life, at the rent of one rose'], ['firooz', 1, 'You put his room and his fire into your will']],
  'county-furze':[['firooz', 1, 'You gave him sixty, Mr Tamworth having fixed the price'], ['firooz', 1, 'You told him that he was free to go, and he stayed'], ['firooz', 0, 'You rode to Marsh Court about him']],
  edmBride:[['mrsEdmund', 2, 'You had her to Hatherley, to lie in at the Hall'], ['mrsEdmund', 1, 'You sent her eighty pounds, for which she had not asked'], () => ['mrsEdmund', -2, 'You told her that she had married a ' + (E() === 'navy' ? 'sailor' : 'soldier')]],
  edmHeir:[['mrsEdmund', 1, 'You stood godfather to her son'], null, ['mrsEdmund', 1, 'You let her father have the naming of the boy']],
  edmCuckoo:[['mrsEdmund', 2, 'You said nothing, and the child had the name'], () => ['mrsEdmund', S.flags.edmCuckoo === 'apart' ? -3 : -1, 'You gave Edmund the two dates'], ['mrsEdmund', 0, 'You sent her into Wales to lie in']],
  edmAsksAgain:[['mrsEdmund', 1, 'You gave your consent the second time of asking'], null, ['mrsEdmund', -2, 'You refused her twice']],
  edmWidow:[['mrsEdmund', 2, 'You kept her at Hatherley, as a daughter of the house'], ['mrsEdmund', 1, 'You laid five hundred pounds in the Funds in her name'], ['mrsEdmund', -3, 'You told her that the Board would provide']] };
for (const id in PERSON_DEALS) { const e = EVENTS.find(x => x.id === id), piece = e ? null : COUNTY.find(x => x.id === id), list = e ? e.choices : piece ? piece.o : null;
  if (!list) continue;
  list.forEach((ch, i) => { const d = PERSON_DEALS[id][i], go = ch.go; if (!d) return;
    ch.go = () => { const text = go(), row = typeof d === 'function' ? d() : d; if (row && S.chars[row[0]]) reg(row[0], row[1], row[2]); return text; };
    ch.go.toString = () => String(go); }); }
