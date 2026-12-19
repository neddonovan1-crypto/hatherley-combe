/* The grandchildren upon the Persons leaf (19 Dec 2026; the owner: "add grandchildren to the persons tabs").
   Three entries, each made out of flags that other files already keep, and none of them entered until there is a child:
     grandson       Edmund's boy (edmSon), who is the heir.
     granddaughter  Edmund's girl (edmGirl2 by the second cradle, or edmGirl, born after his death).
     kitChild       Kitty's child, according to her match: the Wray or Purefoy boy (kitBoy), the Peverell or Lyde girl (kitGirl), Barnaby Vane from the day of
                    the carrier's cart, or the young Oakeses taken together.
   A child has no regard to lose, and so no regard is shown for one (child:true; ui.js and plan.js leave the word and the scale out). What you did by each is entered
   with its year, as for anybody else. Each has a name that changes with the flags, and so name is a getter; whoOf() passes children over, that a paper which names
   the family may not be given a child's medal. The face is chosen by age and sex (face()), from four portraits.
   Loaded after persons.js. No flag, sum or id of another file is altered. Written in the Hatherley hand (docs/voice/VOICE.md). */

const gcAgeSaid = n => n === null ? '' : n < 1 ? 'not yet a twelvemonth old' : n === 1 ? 'a year old' : inWords(n) + ' years old';
const gcSince = id => S.seen && S.seen[id] !== undefined ? Math.max(0, Math.floor((S.t - S.seen[id]) / 4)) : null;
const gcFace = (n, girl) => n !== null && n < 2 ? 'grandbabe' : girl ? 'grandgirl' : 'grandboy';
const gcRole = (what, where, n) => what + (where ? ', ' + where : '') + (n === null ? '' : ', ' + gcAgeSaid(n));

/* Edmund's girl: her name, and her age. */
const gdName = () => (S && S.flags && (S.flags.edmGirl2 || S.flags.edmGirl)) || '';
const gdAge = () => S.flags.edmGirl2 ? gcSince('meCradle') : gcSince('edmPosth');
const gcWithMother = () => wifeAtHall() ? 'at the Hall' : wifeApart() || F('edmundDead') ? 'with her mother’s people' : '';

/* Kitty's child, by her match; null while there is none. */
function kitKid(){ if (!S || !S.flags) return null; const f = S.flags, k = K();
  if (k === 'wray' && f.kitBoy) return {name:(F('wrayPeer') ? 'The Hon. ' : 'Master ') + f.kitBoy + ' Wray', girl:false, n:gcSince('wrayFont'), where:'at Stanmere', what:'Kitty’s boy',
    bio:`Kitty’s son, who was christened at Stanmere, in a house of a hundred and four windows. ${F('wrayPeer') ? 'His father is the Viscount; and he will be the next, should the roof last so long.' : 'His father is heir to Lord Stanmere, and he is heir to his father; and there is a great deal charged upon it.'}`};
  if (k === 'purefoy' && f.kitBoy) { const n = gcSince('purPony'); return {name:'Master ' + f.kitBoy + ' Purefoy', girl:false, n:n === null ? null : n + 2, where:'at Shalbourne', what:'Kitty’s boy',
    bio:`Kitty’s son, christened John Giles at Shalbourne church; who was put up at two years old, in a basket saddle, upon a Shetland pony of eleven hands.${F('purPack') === 'land' ? ' The hounds are sold, and he has the pony yet.' : ''}`}; }
  if (k === 'peverell' && f.kitGirl) return {name:'Miss ' + f.kitGirl + ' Peverell', girl:true, n:gcSince('pevProxy'), where:f.pevFarm ? 'at Hatherley' : 'at Gosport', what:'Kitty’s girl',
    bio:`Kitty’s daughter, who was christened in the Dockyard chapel at Gosport by proxy, her father being then upon his station, and no answer come from him. ${f.kitGirl === 'Sibyl' ? 'She is called after his first ship.' : 'She is ' + f.kitGirl + ' in the register, and Jenny in the house.'}`};
  if (k === 'lyde' && f.kitGirl) return {name:'Miss ' + (f.kitGirl === 'Anne' ? 'Anne Linnaea' : f.kitGirl) + ' Lyde', girl:true, n:gcSince('lydLinnaea'), where:atVerdun() ? 'at Verdun' : 'near Ludlow', what:'Kitty’s girl, and your god-daughter',
    bio:`Kitty’s daughter, born near Ludlow upon the fourteenth of the month; to whom you stood godfather. ${f.kitGirl === 'Linnaea' ? 'She is named for a small pink flower of the northern woods.' : f.kitGirl === 'Anne' ? 'She is Linnaea in the register, and Anne to be called by.' : 'Her father would have named her for a flower; and she is named for her grandmother.'}`};
  if (k === 'vane' && S.seen && S.seen.kittyDoor !== undefined) return {name:'Master Barnaby Vane', girl:false, n:barnAge(), where:barnHere() ? 'at the Hall' : F('kittyNorthampton') ? 'at Northampton' : 'with his mother', what:'Kitty’s boy',
    bio:`Kitty’s son by Captain Vane; who was handed down from the Wyvern carrier’s cart at three years old, with a hair trunk, and was asleep upon it before anything was settled. ${barnHere() ? `He has his letters from Mrs Bunce, and his figures from ${steward()}.` : 'He has not seen his father since.'}`};
  if (k === 'oakes' && oakesKids() >= 1) { const n = oakesKids(); return {name:n === 1 ? 'The Oakes child' : 'The Oakes children', girl:false, brood:n > 1, n:null, kids:n, where:'at ' + oakHouse(), what:n === 1 ? 'Kitty’s child' : 'Kitty’s children, ' + ONES[n] + ' in number',
    bio:n === 1 ? `Kitty’s child by Mr Oakes, who is carried up to the Hall in a shawl, and is weighed by Mrs Bunce upon the kitchen scale.` : `Kitty’s children by Mr Oakes, who are ${ONES[n]}, and who sit with her under the pulpit upon a Sunday. They are known at the Hall chiefly by Mrs Bunce; who has them into the still-room, one at a time.`}; }
  return null; }

PEOPLE.grandson = {child:true, r:0, met:false,
  get name(){ return 'Master ' + ((S && S.flags && S.flags.edmSon) || 'Merridew'); },
  role:() => gcRole(F('edmundDead') ? 'Your grandson, and the heir' : 'Your grandson', boyAtHall() ? 'at the Hall' : '', boyAge()),
  at:() => boyAtHall() ? 'hall' : 'turnpike', face:() => gcFace(boyAge(), false),
  bio:() => { const f = S.flags, born = S.year - boyAge();
    const who = F('edmundDead') ? `Edmund’s son, born in the year ${born}; to whom, his father being dead, Hatherley goes after you.` : `Edmund’s son, born in the year ${born}; to whom Hatherley goes after his father.`;
    const pox = f.meCowpox === 'cow' ? ' He had the cow-pox from Mr Ferris’s thread, in the breakfast-room; and did not roar until the biscuit was finished.' : f.meCowpox === 'old' ? ' He was inoculated in the old way, and was five weeks in the north wing; out of which he came with three marks upon his forehead, and a great opinion of himself.'
      : f.meCowpox === 'kept' ? ' He has had neither the cow-pox nor the smallpox; and in the eleven weeks that the lodge gates were shut, he learnt to say “Mudge”.' : '';
    const ward = !f.heirWard ? '' : ` He will be of age in the year ${born + 21}; ${f.heirWard === 'mother' ? 'and should you die before it, his mother is to have the care of him and of the rents, with Mr Spurling to sign beside her.' : f.heirWard === 'earl' ? 'and should you die before it, Lord Cullerne is his guardian.' : f.heirWard === 'kitty' ? 'and should you die before it, Kitty is his guardian.' : 'and as you have named him no guardian, you are engaged to live until then.'}`;
    return who + pox + ward + (gdName() ? ` He has a sister, ${gdName()}.` : ''); }};

PEOPLE.granddaughter = {child:true, r:0, met:false,
  get name(){ return 'Miss ' + (gdName() || 'Merridew'); },
  role:() => gcRole('Your granddaughter', gcWithMother(), gdAge()),
  at:() => wifeAtHall() ? 'hall' : 'turnpike', face:() => gcFace(gdAge(), true),
  bio:() => { const f = S.flags, g = f.edmGirl2;
    return g ? `Edmund’s daughter${f.edmSon ? ', and sister to ' + f.edmSon : ''}. ${g === 'Elizabeth' ? 'Her brother had the naming of her, and said “Bunce”; upon which Mrs Bunce was sent for, and it was found that she had been Elizabeth since before the year ’71.' : g === 'Henrietta' ? 'She has her grandmother’s name, which was your choosing.' : 'She has the name of her mother’s mother.'}`
      : `Edmund’s daughter, who was born after his death. She takes nothing by the settlement; and she has not been told so.`; }};

PEOPLE.kitChild = {child:true, r:0, met:false,
  get name(){ const k = kitKid(); return k ? k.name : 'Kitty’s child'; },
  role:() => { const k = kitKid(); return k ? gcRole(k.what, k.where, k.n) : 'Kitty’s child'; },
  at:() => { const k = kitKid(); return k && (k.where === 'at the Hall' || k.where === 'at Hatherley' || K() === 'oakes') ? (K() === 'oakes' ? 'vestry' : 'hall') : 'turnpike'; },
  face:() => { const k = kitKid(); return !k ? 'grandboy' : k.brood ? 'grandbrood' : k.kids === 1 ? 'grandbabe' : gcFace(k.n, k.girl); },
  bio:() => { const k = kitKid(); return k ? k.bio : ''; }};

/* Entered as soon as there is a child; and never struck out. */
{ const sync0 = personsSync, rank0 = personRank;
  personsSync = function(){ sync0(); if (typeof S !== 'object' || !S || !S.chars) return;
    const put = (id, on) => { const c = S.chars[id]; if (c && !c.met && on) { c.met = true; c.at = S.t; } };
    put('grandson', !!S.flags.edmSon && S.flags.edmCuckoo !== 'apart'); put('granddaughter', !!gdName()); put('kitChild', !!kitKid()); };
  personRank = function(id){
    if (id === 'grandson') return boyAtHall() ? 0 : 1;
    if (id === 'granddaughter') return wifeAtHall() ? 0 : 1;
    if (id === 'kitChild') { const k = kitKid(); return k && k.where === 'at the Hall' ? 0 : 1; }
    return rank0(id); };
  HOUSE_ORDER.splice(HOUSE_ORDER.indexOf('mrsEdmund') + 1, 0, 'grandson', 'granddaughter', 'kitChild'); }
/* Kitty's child is shown only while there is one to show (a save in which her match has no child yet keeps the entry, and hides it). */
{ const shown0 = personShown; personShown = id => shown0(id) && (id !== 'kitChild' || !!kitKid()) && (id !== 'granddaughter' || !!gdName()) && (id !== 'grandson' || !!S.flags.edmSon); }

/* What you did by each of them. One row to an answer, in the order the paper has them. */
const GRAND_DEALS = {
  edmHeir:[['grandson', 'You stood godfather to him, and gave him your own name'], ['grandson', 'You let him be named as the times were'], ['grandson', 'You let his mother’s family have the naming of him']],
  meCowpox:[['grandson', 'You had the cow-pox put into his arm, from a thread'], ['grandson', 'You had him inoculated in the old way, and shut up five weeks'], ['grandson', 'You shut the lodge gates, and he had neither']],
  meWalk:[['grandson', 'You took down the map, and taught him the farms'], ['grandson', 'You put him up before you on the cob, and rode the bounds'], ['grandson', 'You gave him to Mudge until four']],
  meLoveday:[['grandson', 'You let Mr Loveday put his christening money upon a horse'], ['grandson', 'You sent his christening money to the Funds'], ['grandson', 'You left his purse in the drawer, and put on five guineas of your own']],
  heirWard:[['grandson', 'You named his mother to be his guardian'], ['grandson', 'You named Lord Cullerne to be his guardian'], ['grandson', 'You named Kitty to be his guardian'], ['grandson', 'You named him no guardian, meaning to see him of age yourself']],
  meCradle:[['granddaughter', 'You named her for her grandmother'], ['granddaughter', 'You named her for her mother’s mother'], ['granddaughter', 'You let her brother name her']],
  wrayFont:[['kitChild', 'You put by fifty guineas for him at the font'], ['kitChild', 'You asked that he might carry your own name after the other'], ['kitChild', 'You went up, and asked his mother what he should be called']],
  purPony:[['kitChild', 'You gave him a silver mug'], ['kitChild', 'You said that he might wait for a pony until he asked for one'], ['kitChild', 'You sent him the old pony from Hatherley']],
  pevProxy:[['kitChild', 'You named her for her grandmother'], ['kitChild', 'You named her for her mother'], ['kitChild', 'You named her for the Captain’s first ship']],
  lydLinnaea:[['kitChild', 'You stood godfather to her, and let her be Linnaea'], ['kitChild', 'You had her Linnaea in the register, and Anne to be called by'], ['kitChild', 'You named her for her grandmother']],
  vaneBoy:[['kitChild', 'You sent him to Dr Valpy at Reading, and paid for it'], ['kitChild', 'You kept him at Hatherley, to be taught of a morning'], ['kitChild', () => F('barnabyNorth') ? 'You sent him to his mother, with twenty pounds a year' : 'You left him to his mother']],
  oakFever:[['kitChild', 'You had the old nursery opened, while the fever was in the cottages'], ['kitChild', 'You had the old nursery opened, while the fever was in the cottages'], ['kitChild', 'You had the old nursery opened, while the fever was in the cottages']] };
for (const id in GRAND_DEALS) { const e = EVENTS.find(x => x.id === id); if (!e) continue;
  e.choices.forEach((ch, i) => { const d = GRAND_DEALS[id][i], go = ch.go, src = String(ch.go); if (!d) return;
    ch.go = () => { const text = go(); personsSync(); const c = S.chars[d[0]]; if (c && c.met) { c.at = S.t; c.notes.push((typeof d[1] === 'function' ? d[1]() : d[1]) + ', ' + S.year); } return text; };
    ch.go.toString = () => src; }); }
