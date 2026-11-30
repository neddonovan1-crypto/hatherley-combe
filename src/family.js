/* The family after Edmund marries, and after he is killed (a player's second run, 29 Nov 2026: "She was then never heard from again"; "I didn't see any reaction from his widow or his sister").
   Loaded after midtown.js. Written in the Hatherley hand (docs/voice/VOICE.md). Papers that put Henrietta in the room carry a second reading for when she is at Bath.

   Mrs Edmund at the Hall: four papers upon a rail of their own (meKeys, meAudit, meCowpox, meSunday), three pieces for a week at home.
   After his death, by whatever road: the widow's paper (edmWidow, in career.js) is sent for, and no longer left to the draw; Kitty comes with his letters (kitGrief);
   then the succession: a guardian for an infant heir (heirWard), or the button-maker and what the household makes of him (buttonHall); and, where she was with child
   when the news came, the child that is born after him (edmPosth: a boy bars the cousin, a girl does not).
   These five are GRIEF. Each is read in its quarter whatever else the quarter holds, one to a quarter beyond the two that pacing.js allows, so that the Gazette of June 1815 is not the last word.

   Kept in S.flags: meT (when she came), meLast, meBooks, meCowpox (cow, old, kept), edmSonAt (year), famLive, famGrief (the quarter he died), griefAt,
   heirWard (mother, earl, kitty, none), buttonHall (leases, taught, left), edmPosth (boy, girl), edmGirl (her name).
   Invented: every person here not already in the game. Of record: Mr Sutton's inoculation of the 1760s, the cow-pox carried dried upon a thread or between glasses,
   the hundred and ninth Psalm, a testamentary guardian for an infant tenant in tail, leases under a power in a settlement binding the next taker. */

const whereShe = () => { const w = S.flags.edmWife || '';
  return /Loveday/.test(w) ? 'Kennet Bottom' : /Lyford|Poyntz/.test(w) && !F('edmundDead') ? 'the parsonage' : /Houzelle/.test(w) && S.year < 1814 ? 'Verdun'
    : richBride() || F('edmundDead') || S.flags.edmCuckoo === 'apart' ? 'her father’s' : BRIDE_AT(); };
const meAtHall = () => !!S.flags.edmWife && S.flags.edmCuckoo !== 'apart' && (F('edmundDead') ? S.flags.edmWidow === 'hall' || (!S.flags.edmWidow && widowHere())
  : S.flags.edmWifeAt === 'hall' || (at('home') && !/Loveday/.test(S.flags.edmWife)));
const boyAtHall = () => !!S.flags.edmSon && meAtHall();
const boyAge = () => Math.max(0, S.year - (S.flags.edmSonAt === undefined ? S.year - 1 : S.flags.edmSonAt));
const boyAgeSaid = () => { const n = boyAge(); return n < 1 ? 'not yet a twelvemonth old' : n === 1 ? 'a year old' : inWords(n) + ' years old'; };
const boyWeight = () => ['eighteen pounds', 'a stone and a half', 'two stone', 'two stone and a half', 'two stone and a half', 'three stone'][Math.min(5, boyAge())];
const edmSea = () => E() === 'navy' || S.flags.edmWas === 'navy', edmRed = () => ['army', 'militia'].includes(E()) || S.flags.edmWas === 'army';
const stewReg = (n, note) => { if (!F('crabbeGone')) reg('crabbe', n, note); };

/* ================= Mrs Edmund at the Hall ================= */

ev({ id:'meKeys', follow:true, hen:false, rank:'family', at:'hall', who:() => 'mrsEdmund', cond:() => meAtHall() && !F('edmundDead'), title:'Twenty-six Keys',
  text:() => `Mrs Bunce comes into the book-room at eleven, at which hour she has been in the still-room every morning these thirty years; and she sets down upon your table, on a dinner plate, the keys of the house.

There are twenty-six of them upon the ring. ${hh(`It appears that she had it from Henrietta upon the Monday, that the great wash was to be in five weeks, as it has been at Hatherley since the year ’75; and from Mrs Edmund upon the Tuesday, that it was to be in three, with a paper to show how much is saved by it in soap and in the wear of sheets. The laundry-maid has since lit the copper, let it out, and lit it again.`, `It appears that she had it from Mrs Edmund upon the Monday, that the great wash was to be in three weeks, with a paper to show how much is saved by it in soap and in the wear of sheets; and by Thursday’s post from Gay Street, where whatever is done at Hatherley is known within the week, that it was to be in five, as it has been since the year ’75. The laundry-maid has lit the copper, let it out, and lit it again.`)}

Mrs Bunce does not say which lady she will have. She folds her hands upon her apron, and looks at the plate.

${hh(`Henrietta is in the yellow drawing-room, and Mrs Edmund in the linen-room; and as each has left her door open, whatever is said in the book-room this morning will be said to both.`, `Henrietta’s letter is upon your table, and is three lines long. Mrs Edmund is in the linen-room, with the door open.`)}`,
  choices:[
    {t:() => hh('Give back the ring, and say that Hatherley has one mistress.', 'Give back the ring, and say that the mistress of Hatherley is at Bath.'), go:() => { add({family:1}); reg('henrietta', 1, 'You kept her the keys against Edmund’s wife'); reg('mrsEdmund', -1, 'You gave the keys back over her head');
      return hh(`You put the ring back into Mrs Bunce’s hand, and say, loud enough for two doors, that Hatherley has had one mistress since the year ’75, and has one now.

The wash is in five weeks. Mrs Edmund comes down to dinner as she always does, and asks Henrietta for the receipt of the orange wine; and Henrietta, who has refused it to Mrs Tamworth these twenty years, writes it out for her that evening upon a whole sheet.

The paper upon soap is not seen again until Michaelmas, when you find it pasted inside the lid of the linen-press; and against the last line of it, in Henrietta’s hand, there is written “Four weeks.”`, `You put the ring back into Mrs Bunce’s hand, and say that the mistress of Hatherley is at Bath, and that her orders are to be taken as if she were in the next room.

The wash is in five weeks. Mrs Edmund, who has heard it through the open door, comes down to dinner as she always does; and afterwards she asks you for a sheet of the large paper, and writes to Gay Street herself.

You are shown neither the letter nor the answer. But the next order that comes from Bath is directed to Mrs Edmund, and begins “My dear.”`); }},
    {t:'Divide the ring: the house as it was; the dairy, the poultry and the house books to Mrs Edmund.', note:'+£25', go:() => { fl('meBooks'); add({money:25, family:3}); reg('henrietta', 1); reg('mrsEdmund', 1, 'You gave her the dairy and the house books');
      return `You take eleven keys off the ring with your own hands, which costs you a thumb-nail: the house to ${hh('Henrietta', 'Mrs Bunce, for Henrietta')}, as before; and to Mrs Edmund the dairy, the poultry-yard, and the three house books, which have hitherto been kept by whoever was nearest the ink.

By Christmas there has gone to Newbury market forty pounds of butter more than in any year of your keeping. The hens, upon being counted, are found to be sixty-one, where corn had been drawn for ninety; and the books come up to you upon the first of every month, ruled, and cast, and five-and-twenty pounds the better.

${hh('The wash is fixed between the two ladies at four weeks. Neither has told you which of them proposed it.', 'The wash is fixed at four weeks, by a letter from Gay Street, which Mrs Edmund reads to you as far as the turn of the page.')}`; }},
    {t:'Tell Mrs Bunce to obey whichever lady spoke last.', if:() => !F('henriettaAway'), go:() => { add({family:-2}); reg('henrietta', -1, 'You would not say who kept the house'); reg('mrsEdmund', -1);
      return `“Whichever lady spoke last, Mrs Bunce.”

For nine days the house is governed by the last comer. The copper is lit four times, and nothing is washed in it; dinner is at four upon the Tuesday, and at five upon the Wednesday; and neither lady goes down the kitchen passage but the other finds, within the quarter of an hour, that she has something to say to the cook.

Upon the tenth morning the plate is on your table again; and beside the keys Mrs Bunce has laid her wages book, shut. It is the one thing in ten days upon which Henrietta and Mrs Edmund are of a mind. They are closeted in the linen-room for an hour, with the housekeeper between them; and the wash is in four weeks, as you learn from the laundry-maid.`; }},
    {t:'Write to Gay Street that Mrs Edmund has the keys.', if:() => !!F('henriettaAway'), go:() => { fl('meBooks'); add({family:1}); reg('henrietta', -1, 'You gave her keys to Edmund’s wife'); reg('mrsEdmund', 2, 'You gave her the keys of the house');
      return `You write to Gay Street that a house wants its keys in the house; and that Mrs Edmund has them.

The answer comes by return of post, and is longer than three lines.

“You will do as you please, as you have always done. I am glad that they are in a hand which will count them. She is not to turn the mattress in my room, nor to move the work-box; and she may tell Mrs Bunce from me, that the copper wanted tinning in my time also.”

Mrs Edmund has the ring at her waist by the evening. Mrs Bunce is observed to look at it there, upon the stairs, for some days; and then no longer.`; }}
  ]});

ev({ id:'meAudit', follow:true, hen:false, rank:'family', at:'hall', who:() => 'mrsEdmund', cond:() => meAtHall(), title:'It Does Not Add',
  text:() => `Mrs Edmund asked ${steward()} at Lady Day for the house and stable accounts of the last three years, in order, as she told him, that she might learn how such things are kept; and he sent them up by a boy the same afternoon, with his compliments.

This morning there is a half-sheet beside your plate, in the small upright hand.

“Oats. The stable is charged with fourteen quarters in the month, for nine horses, of which four are at grass.

Coals. Twenty-two chaldron in the year. The coal-house, which I have had measured, holds fourteen; and it was not empty at Lady Day.

Sundries. Sixty-one pounds four shillings. I can find nineteen.

I do not say that any thing is wrong. I say that it does not add.”

${steward()} is in the passage, with his hat in his hand. He has not been sent for; and nobody has told him what is upon the half-sheet.`,
  choices:[
    {t:() => `Have ${steward()} in, and let her ask him.`, note:'+£40', go:() => { add({money:40, family:1}); stewReg(-1, 'Mrs Edmund asked him about the oats'); reg('mrsEdmund', 2, 'You let her question the steward');
      return `${steward()} explains for an hour and three quarters. He explains that oats are measured heaped at Wyvern, and struck at Hatherley; and that a coal-house, by reason of the slope of the heap, is a deceitful thing to measure. Of the Sundries he says that they have stood in that column since your uncle’s time.

Mrs Edmund hears him through, and writes down nothing. She then thanks him; and asks only, as a favour to herself, that the oats may be measured in at the stable door by the coachman, and the coal-wagons counted through the lodge.

In the Michaelmas account the Sundries are nineteen pounds.`; }},
    {t:'Tell her that the steward’s book is the steward’s.', go:() => { add({family:-1}); stewReg(1); reg('mrsEdmund', -2, 'You would not hear her upon the accounts');
      return `You say that the accounts of Hatherley have been passed by you these ${inWords(Math.max(2, S.year - 1794))} years, and want no second auditor.

“Yes, sir.”

She takes up the half-sheet, folds it, and asks whether there is any objection to her keeping it. ${steward()}, in the passage, is told that he is not wanted, and puts on his hat.

At the audit in the spring his account is laid upon the table as usual, with the Sundries at sixty-eight pounds. Mrs Edmund is pouring out the tea. She looks at the figure, and then at you; and though she has put two lumps into your cup upon every morning since she came, she asks whether you take sugar.`; }},
    {t:'Put the house and the stable accounts into her hands.', note:'+£60', go:() => { fl('meBooks'); add({money:60, family:1}); stewReg(-2, 'The house accounts were taken from him'); reg('mrsEdmund', 3, 'You gave her the house and stable accounts');
      return `You tell ${steward()} that he has the rents, the leases and the woods, which are enough for one man; and that the house and the stable will in future be accounted for to Mrs Edmund.

The corn-chandler at Wyvern, who has served the Hall since your uncle’s time without once being asked for a bill of parcels, is asked for one; and brings it himself, and stays to explain it. The coachman measures the oats in at the stable door. The coal is counted through the lodge by the lodge-keeper’s wife, who makes a chalk upon the gate-post for every wagon.

By Lady Day nine horses are eating what nine horses eat; and the difference, which she lays beside your plate upon a half-sheet, is sixty pounds.`; }}
  ]});

ev({ id:'meCowpox', follow:true, hen:false, rank:'family', at:'hall', who:() => 'mrsEdmund', cond:() => boyAtHall() && boyAge() >= 1 && S.year >= 1801, title:'Upon a Thread',
  text:() => `The smallpox is at Wyvern. There are three houses in Bridge Street with the shutters up, and the sexton there has dug twice this week for children.

${S.flags.edmSon}, who is ${boyAgeSaid()}, has never had it. Mrs Edmund has therefore written to Mr Ferris; and Mr Ferris has ridden over from Newbury with the cow-pox in his waistcoat pocket, dried upon a thread, between two plates of glass.

${hh(`Henrietta will not hear of it. She was inoculated in the old way at nine years old, in the year ’64, and lay three weeks in a dark room upon water-gruel; she has the marks upon her arm, and has nursed a household through it since; and she does not see why the heir of Hatherley should have a distemper put into him out of a cow.`, `Henrietta has written from Bath, where they hold to the old way. She was inoculated at nine years old, in the year ’64, and lay three weeks in a dark room upon water-gruel; she has the marks upon her arm yet; and she does not see why the heir of Hatherley should have a distemper put into him out of a cow.`)}${F('vaccinated') ? ` That you had it put into yourself, upon a kitchen chair, before the whole parish, she has never allowed to be an argument.` : ''}

Mr Ferris gives his opinion with his hat upon his knee.

“The old way, sir, I must shut him up five weeks, for he will give it to whoever comes near him; and I lose one in a hundred. The new way he will have a sore arm, and may dine with the family.”`,
  choices:[
    {t:'The cow-pox, from the thread.', go:() => { const son = S.flags.edmSon; fl('meCowpox', 'cow'); add({family:2, goodwill:1}); reg('mrsEdmund', 2, 'You had her boy done with the cow-pox'); if (!F('vaccinated')) reg('henrietta', -1);
      return `It is done in the breakfast-room, by the north light. ${son} gives his whole attention to the lancet, and afterwards to his arm; and he does not roar until the biscuit is finished.

Upon the eighth day there is a pustule of the size that Mr Ferris wished for. ${hh(`Henrietta asks to see it, and is shown; and having looked at it for some time through her glass, she observes that it is a very small thing to have made so much noise about.`, `You describe it to Gay Street in a letter; and are answered, that it sounds a very small thing to have made so much noise about.`)}

What is left upon the thread Mrs Edmund carries down to the cottages herself, where Sukey Pryor holds out her youngest without being asked. The smallpox is in Wyvern until Lady Day; and it does not come up the hill.`; }},
    {t:'The old way, as his grandmother had it.', note:'£12', go:() => { const son = S.flags.edmSon; fl('meCowpox', 'old'); add({money:-12, family:-1}); reg('henrietta', 2, 'You had the boy inoculated as she was'); reg('mrsEdmund', -2, 'You shut her boy up five weeks with the smallpox');
      return `${son} is shut up in the north wing for five weeks, with his mother, who will not be parted from him, and a nurse from Kintbury who has had it.

There are forty pustules, and six days of fever; during which Mr Ferris comes twice in the day, at a guinea, and ${hh('Henrietta stands every evening at the foot of the north stair, which she is forbidden to go up', 'an express goes every evening to Gay Street')}.

He comes out thinner, with three marks upon his forehead, and a great opinion of himself. His mother comes out with him. ${hh('She thanks Henrietta for the calves’-foot jelly, in a set speech; and for a month after she is as civil to her as to a lady met in a stage-coach.', 'She writes to thank Henrietta for the receipt of the calves’-foot jelly; and the letter is such as might be written to a lady met in a stage-coach.')}`; }},
    {t:'Neither. Shut the lodge gates until Wyvern is clear.', go:() => { const son = S.flags.edmSon; fl('meCowpox', 'kept'); add({family:1, goodwill:-1});
      return `The lodge gates are shut upon Wyvern for eleven weeks. The carrier leaves his parcels at the lodge, where they are smoked with brimstone; the butcher is met at the ha-ha; and church is read in the hall, by you, to as many as it will hold.

${son} sees nobody but the household. He learns in that time to say “Mudge”, and to go round the kitchen garden upon the cob, with Mudge walking at the stirrup.

The smallpox is out of Wyvern by Lady Day. Mr Ferris, whom you meet at the Sessions, tells you that it came in his father’s time about once in seven years; and that he keeps a thread.`; }}
  ]});

ev({ id:'meSunday', follow:true, hen:false, rank:'family', at:'hall', who:() => 'mrsEdmund', cond:() => meAtHall() && !F('edmundDead') && at('navy', 'army') && !S.peril && !F('navPeaceShip'), title:'The Fourth Side',
  text:() => `Mrs Edmund writes to her husband upon every Sunday, four sides; and it is her custom, before she folds the sheet, to bring it to the book-room, and to ask whether you have anything for the turn-over.

This Sunday she brings it, and does not hold it out. Three sides are written close, and the fourth is bare.

“Sir, he has said twice in his letters, that there is nothing for him at Hatherley until he has it; and that a man had better be shot at for his bread than wait for it. ${at('navy') ? 'He says it when the ship has been long at sea.' : 'He says it when the regiment has been long in one place.'}

I should like to write that it is not so. I have kept the fourth side for it since breakfast; and I find that I cannot write it, unless I know that it is true.”`,
  choices:[
    {t:'Take the fourth side, and write it yourself.', go:() => { add({family:3}); reg('edmund', 2, 'You wrote upon his wife’s sheet that he was wanted at home'); reg('mrsEdmund', 1);
      return `You take the sheet from her, and the pen; and upon her fourth side you write to him as you would to a tenant whom you wished to keep: that the home farm has wanted a master younger than yourself these three years; that there are eleven hundred oaks in the Hanger which nobody has marked; and that both will wait for him, but that the oaks will wait the better.

She reads it over, the sheet being hers, and sands it.

His answer is nine weeks in coming, and is directed to you. “I have yours, sir, upon my wife’s paper. I shall see this ${at('navy') ? 'commission' : 'campaign'} out, having begun it. Pray do not let anybody mark the oaks.”`; }},
    {t:'Tell her that it is her letter, and that she must write what she believes.', go:() => { add({family:1}); reg('mrsEdmund', 2, 'You left her letter to her'); reg('edmund', 1);
      return `You tell her that the sheet is hers, and the husband; and that she must write what she believes, and put nobody’s name to it but her own.

She writes it standing, at your desk, in six lines, and does not show them to you.

Edmund’s next is to her, and she reads you one sentence out of it. “You say that I am wanted, and that you have asked nobody’s leave to say it; from which I conclude that you asked, and were told to mind your own letter; and I think the better of both of you.”`; }},
    {t:() => `Tell her that it is so. A ${at('navy') ? 'sea officer’s business is at sea' : 'soldier’s business is with his regiment'}.`, go:() => { add({family:-2}); reg('mrsEdmund', -2, 'You told her there was nothing for Edmund at Hatherley'); reg('edmund', -1);
      return `You say that Hatherley is one man’s work, and has one man to do it; and that a ${at('navy') ? 'sea officer' : 'soldier'} who is thinking of his father’s barley is thinking of the wrong thing.

“Yes, sir.”

She fills the fourth side at the hall table, with the price of wheat at Newbury, the state of the roads, and ${S.flags.edmSon ? `the number of ${S.flags.edmSon}’s teeth` : 'the health of the canary'}. It goes by the Monday post, as it does every week; and she does not afterwards bring her letters to the book-room.`; }}
  ]});

/* A week at home, with her in the house. */
OUTCOMES.home.push(
  {id:'home-me-cribbage', w:() => meAtHall() && !(F('edmundDead') && S.t - (S.flags.famGrief || 0) < 4), x:() => `“At home all the Week. My Daughter in Law cast up the House Books on Monday, and found them out by 0. 3. 4, which she traced by Wednesday to a Pound of Candles. Played at Cribbage with her each Night. She pegs for both of us, and I have not caught her in an Error. Lost to her in the Week 0. 6. 0. ${S.flags.edmSon ? 'She put it in a Box for the Child.' : 'She entered it.'}”`},
  {id:'home-me-ark', w:() => boyAtHall() && boyAge() >= 1, x:() => `You are a week at home; and upon four days of it you are to be found upon the nursery floor, where ${S.flags.edmSon} has a Noah’s ark from the toy-man at Newbury, and requires to be told the name of every beast as it goes in.

There being but one elephant, he sends it in with the cow.

Mrs Edmund, coming up with the candle, finds you upon your knees at the fender, looking for Shem.`},
  {id:'home-me-list', w:() => boyAtHall() && F('edmundDead') && boyAge() >= 2 && (edmSea() || edmRed()), x:() => `It is a still week. Mrs Edmund has ${S.flags.edmSon} at the library table every morning, to say his letters; and as there is no book in the house with capitals so large, he says them out of ${edmSea() ? 'Steel’s Navy List' : 'the Army List'}, of the year before last.

He has got as far as G.

Upon the Thursday he asks where his Papa is in it; and she turns back four leaves, and puts his finger upon the place.`});

/* ================= After his death ================= */

const GRIEF = ['edmWidow', 'kitGrief', 'heirWard', 'buttonHall', 'edmPosth'];
const kitAbroad = () => K() === 'rajah' || (K() === 'lyde' && F('kittyVerdun') && S.year <= 1813) || (K() === 'dubreuil' && S.year < 1814);
const edmEnd = () => S.flags.edmundFate === 'killed at Waterloo' ? 'waterloo' : /Walcheren/.test(S.flags.edmundRoleDead || '') ? 'walcheren' : /Badajoz/.test(S.flags.edmundRoleDead || '') ? 'badajoz' : /Port Royal/.test(S.flags.edmundRoleDead || '') ? 'fever' : 'duel';
const LAST_TURN = (1815 - 1795 + 1) * 4 - 1;
/* Run when he is first known to be dead. An estate loaded from an older build with Edmund already buried is left as it was. */
function griefWatch(){ const f = S.flags; if (!F('edmundDead') || f.famGrief !== undefined) return;
  if (f.famLive === undefined) { f.famGrief = -1; return; }
  f.famGrief = S.t;
  const coming = S.queue.find(x => x.id === 'edmHeir'), born = !!coming && !!f.edmWife && !f.edmSon && f.edmCuckoo !== 'apart' && coming.at - S.t <= 4 && Math.max(S.t + 1, coming.at) <= LAST_TURN;
  S.queue = S.queue.filter(x => x.id !== 'edmHeir' && !GRIEF.includes(x.id));
  { const w = byId('edmWidow'); if (w && S.seen.edmWidow === undefined && w.cond()) later('edmWidow', 0); }
  if (!kitAbroad()) later('kitGrief', 1);
  if (born) { f.edmPosth = chance(0.5) ? 'boy' : 'girl'; S.queue = S.queue.filter(x => x.id !== 'heir'); later('edmPosth', Math.max(1, coming.at - S.t)); }
  else if (f.edmSon) later('heirWard', 2);
  else later('buttonHall', S.year >= 1815 ? 1 : 6); }

const KIT_COMES = {
  free:() => `Kitty has kept her room since the news, and has been heard there at night, walking. Upon the Tuesday she comes down to the book-room, with her bonnet on, as if she had come in from somewhere.`,
  oakes:() => `Kitty walks up from the ${F('oakesVicar') ? 'vicarage' : 'schoolhouse'} before breakfast, without her husband; and she comes in by the garden door, as she did when she lived here.`,
  purefoy:() => `Kitty rides over from Shalbourne, which is eleven miles, upon the brown mare, and alone; and she is in the book-room, with her habit splashed to the knee, before the groom has got hold of the bridle.`,
  wray:() => `Kitty is two days upon the road from Stanmere, in his lordship’s chariot, with four horses, and the blinds down; and she is out of it, and in the book-room, before the footman has let down the step.`,
  peverell:() => `Kitty comes up from Gosport by the night coach, and walks from the turnpike with her bundle; and she is in the book-room by seven, with the dust of the road upon her.`,
  lyde:() => `Kitty is three days upon the road from Ludlow, by two coaches and a carrier’s cart; and she comes into the book-room in the gown that she travelled in.`,
  pinch:() => `Kitty comes from Clifton in her own carriage, with two men behind it, who have been put into black since Tuesday; and she leaves them standing in the hall, and comes into the book-room alone.`,
  vane:() => F('vaneGone') && F('kittyAllowance') ? `Kitty walks over from Wyvern with the boy, and leaves him in the kitchen; and she comes up to the book-room by the back stair.` : `Kitty comes by the wagon from ${F('kittyNorthampton') ? 'Northampton' : 'the town where the regiment lies'}, which is what she can afford, and is two days about it; and she comes up to the book-room by the back stair.`,
  dubreuil:() => `Kitty has a passport from the Prefect at Saint-Malo, and comes over by the Southampton packet; and it is a fortnight after her letter that she walks into the book-room, in a French bonnet.` };
const KIT_LAST = { waterloo:'The last is from Brussels, upon the fifteenth of June, and is about a ball.', walcheren:'The last is from Flushing, and is about the water.', badajoz:'The last is from the camp before Badajoz, and is about his boots.',
  fever:'The last is from Port Royal, and is about a turtle.', duel:'The last is of four lines, and is about a horse.' };

ev({ id:'kitGrief', follow:true, hen:false, rank:'turn', theme:'none', at:'hall', who:() => 'kitty', cond:() => F('edmundDead') && !kitAbroad(), title:'A Bootlace',
  text:() => `${(KIT_COMES[K()] || KIT_COMES.free)()}

She does not sit down. She lays upon your table a packet of letters, tied with a bootlace; and as it was you who bought him the boots, you know the lace before you know the hand.

“There are thirty-one. The first is from school, and asks me to send the rabbit. ${KIT_LAST[edmEnd()]}”

${hh('Henrietta, who has every letter that he ever wrote to her laid by, with the date outward, does not know that there are these.', 'Henrietta, who has every letter that he ever wrote to her laid by, with the date outward, does not know at Bath that there are these.')}

“He wrote to you and to Mamma what he ought. He wrote to me what he thought. I do not know whose they are now.”`,
  choices:[
    {t:'Read them.', go:() => { const r = S.chars.edmund.r; add({family:2}); reg('kitty', 1, 'You read Edmund’s letters to her');
      return `You read the thirty-one in a night, by two candles.

${edmSea() ? 'He was sick for the first four months that he was at sea, and told nobody but the surgeon’s mate.' : edmRed() ? 'He was sick with fear upon the morning of his first action, and ate a breakfast in order that nobody should know it.' : 'He was sick of Hatherley at one-and-twenty, and of himself for being so.'} He lent Harry Tamworth eleven pounds at school, and was never paid. He thought Mudge the best man in Berkshire, and his sister a great deal too clever to be married.

There is one mention of you to every three letters; and you read each of them twice.

“${r >= 2 ? 'My father is the only man I know who, when he finds that he is wrong, says nothing, and alters the drain.' : r <= -2 ? 'Do not show this to my father. He would mend the spelling.' : 'Tell my father that the boots came. I did not know how to thank him for them, and so I wrote about the weather.'}”

In the morning you tie the bootlace again, as nearly as you can to the way that it was tied; and you give the packet back to Kitty, who looks at the knot.`; }},
    {t:() => hh('Carry them up to Henrietta.', 'Send them to Henrietta.'), go:() => { add({family:3}); reg('henrietta', 2, 'You gave her Edmund’s letters to his sister');
      return hh(`You carry the packet upstairs yourself, and lay it in Henrietta’s lap.

She does not untie it that day. But there is a light under her door until three; and in the morning the thirty-one are in the work-box with the others, each in its place by the date, so that his letters to his sister now lie between his letters to his mother.

At breakfast she asks Kitty what became of the rabbit.`, `You send the packet to Gay Street by a groom, and not by the post.

It is a week before any answer comes; and then it is to Kitty. Her mother has put the thirty-one with her own, each in its place by the date; and she desires to be told what became of the rabbit.`); }},
    {t:'“They were written to you, Kitty.”', go:() => { add({family:2}); reg('kitty', 3, 'You left her Edmund’s letters');
      return `“They were written to you, Kitty.”

She takes up the packet, and ties the lace again, which had come loose in her pocket. ${K() === 'free' ? 'At dinner' : 'She stays to dinner; and at dinner'}, nobody having asked her, she tells one of them aloud: how he sold her doll to a pedlar, when he was nine, for a knife; and bought it back the same evening with the knife, and sixpence of his own.

${hh('Henrietta laughs. It is the first time since the news; and she is very angry with herself, and with Kitty, for a quarter of an hour.', 'You write it that night to Gay Street, as nearly as you can in Kitty’s words.')}`; }}
  ]});

/* ---- an infant heir ---- */
const kitGuard = () => ['free', 'oakes', 'purefoy', 'wray', 'peverell', 'pinch'].includes(K()) || (K() === 'lyde' && !kitAbroad()) || (K() === 'vane' && !!F('vaneGone'));
const kitAlone = () => K() === 'free' || K() === 'vane' || (K() === 'pinch' && !!F('kittyWidow'));
const KIT_MAN = { oakes:'Mr Oakes', purefoy:'Mr Purefoy', wray:'Mr Wray', peverell:'Captain Peverell', lyde:'Mr Lyde', pinch:'Mr Pinch' };
const kitAt = () => K() === 'oakes' && !F('oakesVicar') ? 'the schoolhouse' : K() === 'vane' && !(F('vaneGone') && F('kittyAllowance')) ? (F('kittyNorthampton') ? 'Northampton' : 'the town where the regiment lies') : KIT_AT[K()];
const KIT_AT = { oakes:'the vicarage', purefoy:'Shalbourne', wray:'Stanmere', peverell:'Gosport', lyde:'Ludlow', pinch:'Clifton', vane:'Wyvern' };
const KIT_MAN_SAYS = {
  purefoy:'Mr Purefoy, who has read nothing through but the kennel book, asks whether he may have the choosing of the pony.',
  wray:'Mr Wray asks nothing, having been told by Kitty what he thinks.',
  peverell:'Captain Peverell sends by the same post a quadrant, of a size for a child.',
  lyde:'Mr Lyde sends by the same post a pressed moss, with its name in Latin.',
  oakes:'Mr Oakes says that he will hear him his catechism, and that it shall be short.',
  pinch:'Mr Pinch has the clause copied by his own attorney, who finds in it nothing to pay.' };
const earlMay = () => !F('crimcon') && S.chars.cullerne.r >= -2;

ev({ id:'heirWard', follow:true, hen:false, rank:'turn', theme:'none', at:'hall', who:() => null, cond:() => F('edmundDead') && !!S.flags.edmSon && S.flags.edmCuckoo !== 'apart' && !S.flags.heirWard, title:'Until He Is One-and-twenty',
  text:() => { const son = S.flags.edmSon, n = boyAge();
    return `Mr Spurling walks out from Wyvern with the settlement in a tin box; and having read you the limitations through, which you have not heard since your uncle’s funeral, he puts his finger upon the place.

Hatherley goes, after you, to ${son}; who is ${boyAgeSaid()}, and will be of age in the year ${S.year + 21 - n}. Should you die before that year, somebody must receive the rents for him, grant the leases, and say where he shall go to school; and that person will be whoever is named in your will, in which there is at present nobody named but his father.

The county has had some weeks in which to form an opinion, and has formed several.

${meAtHall() ? `His mother has said nothing. But she has asked Mr Spurling’s clerk, in the passage, what it is that a guardian may sign.` : `His mother has written from ${whereShe()}, in four lines, that she supposes she will be told.`}${earlMay() ? `

Lord Cullerne has sent a groom with a note. “Shall be glad to have the care of your boy. A minority wants a man. C.”` : ''}${kitGuard() ? `

${kitAlone() ? (K() === 'free' ? `Kitty says that she is ${inWords(kittyAge())}, that she has nothing to do, and that the boy ${n < 2 ? 'has never yet cried when she took him' : 'comes to her already for his stories'}.` : `Kitty has sent word from ${kitAt()}, that she has nothing to do there, and a room that faces south.`) : `Kitty has sent word from ${kitAt()}, that there is a room there which faces south; and that ${KIT_MAN[K()]}, upon being asked, has said that she is to do as she thinks best.`}` : ''}

And Mr Josiah ${S.sur} of Birmingham, who stands next in the entail after the child, has written four sides, to say that he conceives himself the natural person; that he would take the boy into his own house at Edgbaston, where there are six of his own, and a commercial academy within the mile; and that he would be obliged by a line, at your convenience, upon the child’s weight, and whether he has had the measles.

Mr Spurling dips his pen, and waits.`; },
  choices:[
    {t:'His mother; and Mr Spurling to sign beside her.', go:() => { const son = S.flags.edmSon, here = meAtHall(); fl('heirWard', 'mother'); add({family:4}); reg('mrsEdmund', 3, 'You named her guardian to her son'); reg('henrietta', 1);
      return `${here ? `Mr Spurling writes her name into the will, and his own after it.

She is told at dinner. She says, “Thank you, sir”; and upon the next morning she asks ${steward()} for the rental, and for the map of the estate that hangs in his office, which she has carried up to the nursery, and pinned to the wall at the height of ${son}’s eye.` : `Mr Spurling writes her name into the will, and his own after it; and a copy of the clause goes to her at ${whereShe()}.

${S.flags.edmWidow === 'board' ? `Her answer is of three lines. She accepts; and she will bring him up to know whose land it is, and from whom he is to have it.` : `Her answer is an account. She has reckoned what a boy costs by the year until he is one-and-twenty, at school and at home; and she begs to know whether the estate will bear it, before she says that she is obliged.`}`}

Mr Josiah is answered by the same post. He is told that the child weighs ${boyWeight()}, and has had nothing.`; }},
    {t:'Lord Cullerne.', note:'+Standing', if:() => earlMay(), go:() => { const son = S.flags.edmSon, n = boyAge(); fl('heirWard', 'earl'); add({standing:3, family:-3}); reg('cullerne', 2, 'You named him guardian to the heir'); reg('mrsEdmund', -2, 'You gave her son to Lord Cullerne’s keeping');
      return `Mr Spurling writes “the Right Honourable the Earl of Cullerne” into the will, and takes a fresh dip for it.

His lordship rides over upon the Friday, to see what he has got. He has ${son} ${n < 2 ? 'held up to him by the nurse' : 'stood upon the library table'}; looks at him as he looks at a yearling; and says to nobody in particular, “He’ll do. Has he a pony? Get him a pony.”

The Hatherley votes in Wyvern are entered that week in the Castle agent’s book, for ${inWords(Math.max(2, 21 - n))} years to come. ${meAtHall() ? 'Mrs Edmund, who was not sent for, has the pony measured before it is bought.' : 'His mother is told of it by Mr Spurling’s clerk.'}`; }},
    {t:() => kitAlone() ? 'Kitty.' : `Kitty, and ${KIT_MAN[K()]} with her.`, if:() => kitGuard(), go:() => { fl('heirWard', 'kitty'); add({family:1}); reg('kitty', 2, 'You named her guardian to the heir'); reg('mrsEdmund', -1);
      return `Mr Spurling writes ${kitAlone() ? 'her name' : 'both names'} into the will; and observes, as he sands it, that a guardian of the blood, who can get nothing by the infant’s death, is what the Court of Chancery likes best.

Kitty reads the clause through, and asks one question: whether a guardian may choose the boy’s books.${KIT_MAN_SAYS[K()] && !kitAlone() ? ' ' + KIT_MAN_SAYS[K()] : ''}

${meAtHall() ? 'Mrs Edmund hears it at dinner, and says that Kitty will do it very well; and she goes up early.' : 'Mrs Edmund is told of it by letter; and answers, that she has no doubt Kitty will do it very well.'}`; }},
    {t:'Nobody. You mean to see him of age yourself.', go:() => { fl('heirWard', 'none'); add({family:1});
      return `“Then I shall have to live, Spurling.”

Mr Spurling says that it is a course which he recommends to all his clients; shuts the tin box; and charges six and eightpence for the attendance.

You are observed, from that week, to walk to the lodge and back before breakfast, and to leave the second bottle to the curate. Mr Josiah is written to. He is told that the child weighs ${boyWeight()}, and that his grandfather is in excellent health.`; }}
  ]});

/* ---- no grandson: the button-maker, and what Hatherley makes of him ---- */
ev({ id:'buttonHall', follow:true, hen:false, rank:'turn', theme:'none', at:'hall', who:() => null, title:'A Two-foot Rule',
  cond:() => F('edmundDead') && !S.flags.edmSon && S.flags.heir !== 'kitty' && !S.flags.buttonHall && !(S.flags.edmPosth && S.seen.edmPosth === undefined) && (S.seen.heir !== undefined || S.year >= 1815 || !S.queue.some(x => x.id === 'heir')),
  text:() => `Mr Josiah ${S.sur} has come from Birmingham for the week, in order, as his letter expresses it, to learn the place. He has brought a two-foot rule of brass, of his own manufacture; a card of pattern buttons, upon which the Hatherley crest may be struck at four shillings the gross under the London price; and his eldest boy, Matthew, who is fourteen, and has counted the windows aloud. There are fifty-four.

${S.seen.heir !== undefined ? 'He paced the drawing-room upon his last visit, heel to toe. He now measures it; and the two results being found to differ by four inches, he measures it again.' : 'He measures the drawing-room before he has been an hour in the house; and not liking the result, he measures it again.'}

Nobody at Hatherley has been uncivil to him. Mrs Bunce has put him into the north room, in the bed where your uncle died. Mudge has shown him the coverts, by the way that goes through the withy bed; ${hh('and Henrietta has asked him at dinner, upon each of three days, whether he had a pleasant journey', 'and Henrietta has written from Gay Street, to ask whether the spoons have been counted')}.

${steward()} comes to you upon the Thursday with a question which, he says, has been put to him by every tenant upon the estate since Monday, separately, and each in confidence: whether a lease signed by you will hold against the gentleman with the rule.

Mr Spurling’s opinion is that it will, if it be confirmed under the power in the settlement; and that the deed would be of two skins.`,
  choices:[
    {t:'Confirm every lease against the heir, before he goes home.', note:'£40', go:() => { fl('buttonHall', 'leases'); if (!S.flags.heir) fl('heir', 'cousin'); add({money:-40, goodwill:7, family:2});
      return `Mr Spurling’s two clerks sit up over it; and upon the Saturday morning the tenants come into the hall one after another, in their market coats, and sign, or make their marks, while Mr Josiah is at breakfast upon the other side of the door.

He asks what the men are waiting for; and is told by ${steward()} that it is rent day. It is the ninth of the month.

He has the truth of it at Birmingham before Christmas, from his attorney. He is said to have worked upon his cuff what Hatherley must let for, and until what year; to have looked at the figure; and to have sent the coat to be cleaned.`; }},
    {t:'Walk him over the farms yourself. He is the heir.', go:() => { const fm = S.farms && S.farms.find(x => !x.void && !x.own); fl('buttonHall', 'taught'); if (!S.flags.heir) fl('heir', 'cousin'); add({goodwill:-3, family:-3}); reg('henrietta', -1, 'You walked the button-maker over the farms');
      return `You walk him over the estate in three days, farm by farm, with Matthew behind, carrying the rule.

He is quick. By the second evening he has the acreage of every farm, and what it lets for; and he asks, at ${fm ? fm.name : 'the home farm'}, in the hearing of the yard, why land that would fetch thirty shillings is let at two-and-twenty.

“A button, sir, is sold for what it will fetch.”

Jem Pryor, who has leaned upon a gate to see the three of you go by, gives his opinion that night at the Bell. “He’ll come dear, that un.”

Upon the last morning Matthew is found in the gun room, with Edmund’s fowling-piece in his hands. Mudge takes it from him, without a word, and puts it back upon the rack.`; }},
    {t:'Leave him to the household.', go:() => { fl('buttonHall', 'left'); if (!S.flags.heir) fl('heir', 'cousin'); add({goodwill:2, family:2}); reg('henrietta', 1);
      return `You go about your business, and Hatherley goes about its own.

Upon the Saturday he is lent the cob, which has not trotted since the peace of Amiens, and which trots with him as far as the turnpike. Upon the Sunday the clerk gives out the hundred and ninth Psalm, in the old version; and the parish sings the whole of it, standing, with its face towards the Hall pew.

He goes by the night coach, a day before his time. The rule is found upon the hall table; and Mrs Bunce, who has had it since, is reported to have measured the larder with it, and to have found the larder the size that it was.`; }}
  ]});

/* ---- the child that was coming when the news came ---- */
const posthBoy = () => S.flags.edmPosth === 'boy';
const posthBorn = () => { if (posthBoy()) { fl('edmSon', 'Edmund'); fl('edmSonAt', S.year); later('heirWard', 2); } else { fl('edmGirl', 'Harriet'); if (!S.flags.heir && S.flags.buttonHall === undefined) { if (S.year < 1815 && S.seen.heir === undefined) later('heir', 1); later('buttonHall', 4); } } };
const confinedAt = () => ['in the spring', 'at midsummer', 'at Michaelmas', 'at Christmas'][S.season];

ev({ id:'edmPosth', follow:true, hen:false, rank:'turn', theme:'none', at:'hall', who:() => null, cut:() => 'edmHeir', cond:() => F('edmundDead') && !!S.flags.edmPosth && !!S.flags.edmWife && !S.flags.edmSon && !S.flags.edmGirl,
  get title(){ return meAtHall() ? 'The Blue Room' : 'By Express'; },
  text:() => { const boy = posthBoy(), here = meAtHall();
    return `It was known in the ${here ? 'house' : 'family'} before the news came, and in the parish within a week after it, that Mrs Edmund was to be confined ${confinedAt()}${here ? '' : `; and she being at ${whereShe()}, Hatherley has waited upon the post`}.

The ringers have not had a rope in their hands since the tolling. ${steward()} has left a line blank in the estate book, under the heirs of the settlement. Mr Josiah ${S.sur} of Birmingham has written three times to ask after her health, each time by express; and has been answered three times, ${hh('in Henrietta’s hand', 'in Mrs Edmund’s own hand')}, that it is excellent.

${here ? `Mr Ferris has slept two nights in the house. Upon the third, a little after two, he comes down to the book-room, where you have not been to bed, with his sleeves turned back.

“A ${boy ? 'boy' : 'girl'}, sir. ${boy ? 'Nine pounds, and the lungs of a serjeant.' : 'Seven pounds and a half; and she has opened her eyes already, to see who is in the room.'} The mother does very well.”` : `The express comes in at breakfast. Mrs Edmund was brought to bed a little after two upon the Wednesday morning, of a ${boy ? 'boy, of nine pounds' : 'girl, of seven pounds and a half'}; and the mother does very well, and has asked for her account-book.`}

${boy ? `There is one name that he can have; and ${hh(here ? 'Henrietta has given it to him before he is dressed' : 'Henrietta has said it before the express is laid down', here ? 'it is written to Gay Street before the candles are out' : 'it is written to Gay Street before the cloth is off')}. The line in the estate book may be filled.` : `She is to be Harriet, after her grandmother${hh('; and Henrietta, who was never called so but by her own father, goes up to ' + (here ? 'the blue room' : 'her own room') + ', and is an hour there', here ? '; and it is written to Gay Street before the candles are out' : '; and it is written to Gay Street before the cloth is off')}. But Hatherley is settled upon heirs male. The line in the estate book stays as it was; and by the settlement, which knows nothing of girls, the next name to be written upon it is Josiah.`}`; },
  choices:[
    {t:'Send the express to Birmingham in your own hand.', note:'11s.', go:() => { const boy = posthBoy(); posthBorn(); add({family:boy ? 8 : 3, standing:boy ? 1 : 0});
      return `You write it standing. “Sir, Mrs Edmund ${S.sur} was this morning brought to bed of a ${boy ? 'son' : 'daughter'}. Mother and child do well. I am, Sir, your obedient servant.”

It goes by a groom to the Reading mail, at eleven shillings.

${boy ? `Mr Josiah answers by the common post, in a week. He congratulates the family; he encloses, for the christening robe, a set of six buttons in mother-of-pearl; and he does not ask about the chimneys.` : `Mr Josiah answers by return, and by express. He congratulates the family warmly, and at length; he encloses, for the christening robe, a set of six buttons in mother-of-pearl; and Mrs Josiah desires to be told, when it is quite convenient, whether the blue room has a north light.`}`; }},
    {t:'Have the bells rung.', if:() => posthBoy(), go:() => { const here = meAtHall(); posthBorn(); add({family:8, goodwill:3});
      return `The ringers are got out of their beds by the sexton’s boy; and Hatherley bells begin ${here ? 'at ten minutes before three, in the dark' : 'before the cloth is off the breakfast table'}.

They are heard at Wyvern, where nobody knows what they are for; and at Marsh Court, where Colonel Tamworth, who does, has his gardener fire a fowling-piece out of the stable window.

${here ? 'At six Mrs Edmund sends down to ask whether they will leave off, the child being asleep.' : 'It is noon before they leave off.'}`; }},
    {t:'Lay five hundred pounds in the Funds in her name.', note:'£500', if:() => !posthBoy(), go:() => { posthBorn(); add({money:-500, family:6}); reg('mrsEdmund', 2, 'You laid five hundred pounds in the Funds for her daughter');
      return `Five hundred pounds is bought into the three per cents, in the name of Harriet ${S.sur}, spinster, of the age of nine days; and Mr Spurling, who has not written that description before, reads it over twice.

The land you cannot touch.

Mrs Edmund enters the stock in her account-book, under a new head. She has written at the top of the page, “Harriet”; and under it, ruled, “What she has.”`; }},
    {t:() => meAtHall() ? 'Go up to the blue room.' : 'Order the chaise, and go to her.', go:() => { const boy = posthBoy(), here = meAtHall(); posthBorn(); add({family:boy ? 9 : 5}); reg('mrsEdmund', 2, 'You came to see her child');
      return `${here ? 'You are let into the blue room for five minutes, by Mr Ferris’s watch.' : 'You are there by the second evening; and are let in for five minutes, by the nurse’s watch.'}

${boy ? 'He is asleep, with one fist out of the flannel.' : 'She is awake, and is looking at the candle.'} Mrs Edmund has had the light moved, in order that you may see; and she watches you look.

“${boy ? 'He' : 'She'} has his hands, sir. I looked at those first.”

${boy ? (here ? 'You find that you are expected to say something; and it wanting some hours yet of daylight, you say that it is a fine morning.' : 'You find that you are expected to say something; and the candles being already lit, you say that it is a fine evening.') : `Upon the table by the bed, under her account-book, there lies a copy of the settlement, open at the limitations. You say that it is a fine ${here ? 'morning' : 'evening'}; and she agrees that it is.`}`; }}
  ]});

GRIEF.forEach(id => { const e = byId(id); if (e) e.rank = 'turn'; });

/* ---- the rail, and the watch ---- */
const ME_RAIL = [{ev:'meKeys', wait:2}, {ev:'meSunday', wait:4}, {ev:'meCowpox', wait:3}, {ev:'meAudit', wait:5}];
const ME_GAP = 3;
const famTick = ventureTick;
ventureTick = function(line){ famTick(line); const f = S.flags;
  if (!F('edmundDead')) f.famLive = S.t;
  if (f.edmSon && f.edmSonAt === undefined) f.edmSonAt = S.year;
  if (meAtHall() && f.meT === undefined) f.meT = S.t;
  griefWatch();
  /* The button-maker is not sent for while the paper that names an heir is still waiting to be read; he is put off, and not struck out. */
  if (S.year < 1815 && S.seen.heir === undefined && S.queue.some(x => x.id === 'heir')) S.queue.forEach(x => { if (x.id === 'buttonHall' && x.at <= S.t + 1) x.at = S.t + 2; });
  if (!meAtHall() || S.queue.some(x => GRIEF.includes(x.id) || ME_RAIL.some(a => a.ev === x.id))) return;
  if (S.t - (f.meLast === undefined ? -99 : f.meLast) < ME_GAP || (f.famGrief > 0 && S.t - f.famGrief < 4)) return;
  for (const a of ME_RAIL) { if (S.seen[a.ev] !== undefined || S.t - f.meT < a.wait) continue; const e = byId(a.ev); if (e.cond && !e.cond()) continue;
    f.meLast = S.t; later(a.ev, 0); return; } };

/* A paper of the mourning that is due is read after whatever the quarter held, dated paper or not: one such to a quarter. */
{ const go = next; next = function(){
    if (S && !S.dead && S.phase === 'outcome' && !(S.pace && S.pace.t === S.t && S.pace.from === 'biz')) { griefWatch();
      if (S.flags.griefAt !== S.t) { const due = S.queue.filter(x => x.at <= S.t && GRIEF.includes(x.id) && S.seen[x.id] !== S.t).sort((a, b) => a.at - b.at || GRIEF.indexOf(a.id) - GRIEF.indexOf(b.id));
        for (const d of due) { const e = byId(d.id);
          if (e && d.id === 'buttonHall' && S.seen.heir === undefined && S.queue.some(x => x.id === 'heir') && !e.cond()) { d.at = S.t + 1; continue; }
          S.queue.splice(S.queue.indexOf(d), 1); if (!e || (e.cond && !e.cond())) continue;
          S.flags.griefAt = S.t; S.pending = d.id; S.phase = 'event'; if (S.pace && S.pace.t === S.t) S.pace.n++; save(); render(); window.scrollTo({top:0, behavior:'smooth'}); return; } } }
    return go(); }; }

/* ---- what the Mercury recollects of it ---- */
function familyNotes(){ const P = [], f = S.flags, son = f.edmSon;
  if (f.heirWard === 'mother') P.push(`The heir’s mother is named his guardian.${meAtHall() ? ' The map of the estate hangs in the nursery.' : ''}`);
  else if (f.heirWard === 'earl') P.push(`The Earl of Cullerne is guardian to the heir, and has the Hatherley votes in his book until the boy is of age.`);
  else if (f.heirWard === 'kitty') P.push(`His daughter is named guardian to the heir. She is to choose his books.`);
  else if (f.heirWard === 'none') P.push(`He has named no guardian to the heir. He walks to the lodge and back before breakfast.`);
  if (f.edmPosth === 'boy' && son) P.push(`The heir was born after his father’s death.`);
  if (f.edmGirl) P.push(`His son left a daughter, ${f.edmGirl}, born after him. The settlement does not know her.`);
  if (f.buttonHall === 'leases') P.push(`Every lease upon the estate is confirmed against the heir. He has worked the sum upon his cuff.`);
  else if (f.buttonHall === 'taught') P.push(`The button-maker has been over every farm, and knows what it lets for. The tenants know that he knows.`);
  else if (f.buttonHall === 'left') P.push(`The button-maker left a brass rule at the Hall. Mrs Bunce has it.`);
  if (f.meBooks && !F('edmundDead') && meAtHall()) P.push(`His son’s wife keeps the house books of Hatherley. They add.`);
  return P; }
