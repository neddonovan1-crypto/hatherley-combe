/* What the squire was at the outset, heard again later.
   Nothing here is a new paper. A further paragraph, a further answer, or a further line is hung upon papers and season business
   that every squire sees, and is shown only to the squire it belongs to. Written in the Hatherley hand (docs/voice/VOICE.md).
   Loaded after seasonwork.js, so that every paper and every season piece is already made. also(), after() and before() are in events5.js. */

/* shade(): one more paragraph at the foot of a piece of season business, when fn() returns one. The piece keeps its id and its cut. */
function shade(id, fn){ for (const k of Object.keys(OUTCOMES)) { const o = OUTCOMES[k].find(p => p.id === id); if (!o) continue; const x0 = o.x;
  const x = () => { const t = x0(), a = fn(); return a ? t + '\n\n' + a : t; };
  x.toString = () => String(x0) + String(fn); o.x = x; } }

/* ================= His past ================= */

after('waterloo', () => T('soldier') ? `You stood in such a line yourself, for one afternoon, in North Carolina; and you find, when the Gazette is at last open before you, that you are reading the regiments in the order in which they were posted.` : '');

after('harvestHome', () => T('stranger') ? `Having been bred where corn comes down Oxford Street in sacks, you had never seen a load brought home until you came into Berkshire; and ${steward()}, who does not trust a Marylebone memory from one August to the next, has written upon a card, and laid upon your table, that the bough is no signal of distress, that the cry wants no answer from the window, and that the master’s song is not to be a hymn.` : '');
shade('town-road', () => T('stranger') ? `It is the one road in England upon which you want no telling. You give Henrietta the turnpikes in their order from Hounslow in; and at Tyburn gate, where the stones begin, you let down the glass, and are observed to breathe.` : '');

after('honPedigree', () => T('trade') ? `Upon your father’s side the search was the shortest that Mr Pluckrose ever made, and he says so. The books of the Merchant Venturers at Bristol gave him the warehouse upon the Welsh Back, the nine ships with their tonnage, and the price of each; and in a corner of the sheet, where another family would have had a crest, he has drawn, very small, the Prudent Hannah.` : '');
shade('dine-turtle', () => T('trade') ? `There is a postscript to the paper of directions. The gentleman was a clerk upon the Welsh Back in your father’s time; and he recollects that no turtle ever came home in any of the nine ships, your father having first worked out what the creature would eat upon the passage.` : '');

shade('dine-grace', () => T('oxford') ? `Two years at Oriel were enough to tell you that the Doctor has got a false quantity into his second line. You say nothing of it. But you look at him across the soup; and Dr Gall, who holds the living that was to have been yours, looks into his plate.` : '');

/* ================= His marriage ================= */

after('twelfthNight', () => T('lovematch') && !F('henriettaAway') ? `Henrietta is upon the stairs already, with her gloves on. It is known in the servants’ hall, as it is known in the county, that she stood up with you four times at Newbury while her mother counted; and the elder John, who was not then born, has his orders from below to count to-night.`
  : T('mother') ? `Mrs Venn has sent word from the yellow room that she will come down for a quarter of an hour, as was done in her father’s house; that she does not eat cake; and that if the bean should be found in her slice notwithstanding, she knows what order she shall give, and to whom.` : '');

after('suitWray', () => T('portion') && !F('henriettaAway') ? `Henrietta has read the half-sheet over your shoulder; and she has gone to her own writing-table for another paper, which she lays beside it without a word. It is the receipt for fifteen hundred pounds, paid to your mortgagee in the week after her wedding; and she keeps her thumb under the date until Mr Pettiward has read it too.` : '');

after('census', () => T('dean') ? `There is a further difficulty, which Mr Nokes has kept for the last. The Dean of Wells has slept at the Hall since the first of the month, with his man, and will sleep there a fortnight longer; and the Act does not say whether a Dean is to be numbered where he lies, or where he preaches.`
  : T('mother') ? `Against the Hall he has left a line unfilled, for want of courage to ask. His list begins each house with the name of its head; and Mrs Venn, whom he met upon the stairs with the keys of the linen-press, has told him to put down her own.` : '');
shade('home-physic', () => T('mother') ? `Mrs Venn, in whose still-room the receipt was first made up, comes behind with the book of it; and having considered you over the top of the page, she gives the quantity for a man of your weight as two spoons.` : '');

after('peace', () => T('taste') && !F('henriettaAway') ? `Upon the back of the letter there is a list, which is not of sovereigns. It begins with a court dress of white satin, and it ends, nine articles lower, with the information that the Emperor of Russia is said to notice hats.` : '');
shade('town-draper', () => T('taste') ? `The thing to be matched was a ribbon. There follow it to the carriage, upon a second boy, a pelisse of the new blue, two hats in their boxes, and the card of a Frenchwoman in Bruton Street; and the bill is to come in at Christmas, with the others.` : '');

after('clarke', () => T('brother') && !F('fredAbroad') ? `Under Mr Dawlish’s there lies a third letter, from Captain Frederick Venn, who writes this spring from Colchester. He has read the report with attention. He observes upon the first sheet, as a matter of curiosity, that a company was to be had of the lady for seven hundred pounds, where the regulation price is fifteen hundred; and the second sheet, as in every spring since you were married, has a sum upon it.` : '');

/* ================= His name in the county ================= */

after('cricket', () => T('beloved') ? `The smith has his reasons for long stop. You stood there for Hatherley against Kintbury in the summer of ’63, at fourteen years old, and let by eleven; and as that match was won, upon the last ball of it, by your falling down upon the ball, the smith, whose father was captain then, has it by inheritance that the thing can be done.`
  : T('enemy') ? `It will be the first time since the year ’68 that his lordship has stood upon the same ground with you by his own consent; and the smith, who knows the story of Duchess as the whole parish knows it, has considered where you had best be put.

“Long stop’s behind him, sir. He won’t have to look at you.”` : '');
shade('home-ringers', () => T('beloved') ? `You rang the treble in that tower yourself at fifteen, until your uncle heard of it; and the man who taught you, who has the tenor still, gives it as his opinion at the kitchen door that you kept better time than the treble they have now, who is his son.` : '');

after('honPedigree', () => T('connexions') ? `Your mother’s line goes up the left side of the sheet in red ink, and it goes a great way. Mr Pluckrose has followed it through four counties to the first Marquess; and he is in a condition to state, what was never stated at your mother’s table, that she was second cousin to the third Marquess by the half blood, and by a second marriage.` : '');
shade('dine-precedence', () => T('connexions') ? `Your mother settled the same question in her time, and at the same door, by going in first herself; the second cousin of a Marquess, as she informed the ladies behind her, not being obliged to know in what year anybody was put into the commission.` : '');

shade('dine-run', () => T('hunt') && held('hunters') ? `You were out yourself, upon Parson, and had the whole of it; and yours is the sixth account, in which the fox is killed at twenty minutes past one, in the rickyard at Long Barrow, by the hounds.` : '');

before('prIn', () => T('enemy') && S.chars.cullerne.r < 1 ? `No carriage from Cullerne Castle has turned in at your lodge since the year ’68, when Duchess was carried home upon a hurdle; and the lodge-keeper, who was a boy then, has run the whole length of the avenue before this one, to say that it is coming.` : '');
shade('dine-regrets', () => T('enemy') ? `He has, it appears, one question which he has long wished to put to you; and he puts it between the fish and the haunch, as a man of science: at what distance, in the year ’68, the pointer stood from his lordship.` : '');

after('prIn', () => T('whig') ? `You said at the Tamworths’ table, in your uncle’s lifetime, that Mr Fox had a point; and three gentlemen of this county have put down their glasses at the sight of you ever since. Before the chariot is well through the gates there comes up from Marsh Court, by the Colonel’s own groom, a card for Thursday.` : '');
after('cobbett', () => T('whig') ? `He has asked, besides, what the squire’s politics may be; and the landlord, who never yet refused a customer information, has told him that you spoke up for Mr Fox when it cost you your dinners. Mr Cobbett has put that down upon a page by itself.` : '');

shade('home-fifthly', () => T('lawsuit') && !F('pewEnded') ? `Across the aisle stands the pew next the pulpit, which has been at law since the year ’61, and in which nothing has sat in all that time but the parish bier. Mrs Tamworth, from her own, keeps one eye upon it through the whole of sixthly, and the other upon you.` : '');
shade('town-attorney', () => T('lawsuit') && !F('pewEnded') ? `The box beneath it has your name upon the end likewise, with “v. Tamworth” after it, and the year 1761. You ask him what is in that one.

He believes, a pew.` : '');

/* ================= His character ================= */

after('bumper', () => T('bred') ? `You walked the wheat yourself in July, and rubbed out an ear in every field; and you told ${steward()} then, who entered it in the book as a thing said after dinner, that it would thresh five quarters to the acre, and would not fetch ninety shillings at Michaelmas.` : '');
also('threshHire', {t:'Rub out a handful of his straw, and show him what the engine leaves in it.', if:() => T('bred'), go:() => { add({goodwill:3, standing:1}); reg('hartopp', 1, 'You found nine grains in his straw');
  return `You go round to the tail of the machine, where the straw comes off, and rub out a handful of it between your palms; and you hold out to Hartopp nine grains of wheat, four of them broken.

“It wants setting,” says Hartopp.

“It wants a flail after it, Mr Hartopp; and I have twelve.”

He has the millwright back from Newbury within the week, and writes to Mr Young that the drum was a quarter of an inch too wide. Your own barn sounds from Martinmas to Candlemas, two men to a floor; and upon the last day of it Hartopp walks over, without his hat, to look at your straw.`; }});

also('abatement', {t:'Come down two stairs, and talk them into the tenth.', if:() => T('silver'), go:() => { const dewey = !thorneHolds(); fl('abatedHalf'); S.rentAdj *= 0.9; add({goodwill: F('abatePromised') ? 6 : 8}); reg('thorne', 1);
  return `You come down two stairs, so as to stand a little above them, and you speak for a quarter of an hour. You go through the price of wheat in every year since they signed; you allow that seventy-four is not a hundred; and you conclude, with your hand upon the newel, that a tenth shall come off from Michaelmas, and the Michaelmas arrears stand over.

${dewey ? 'Old Dewey' : 'Mrs Thorne'} folds the paper, and makes you ${dewey ? 'a bow' : 'a curtsey'}.

It is not until the body of them is past the lodge that one is heard to ask another what became of the second tenth; and he is answered, by three voices, that the squire explained it.`; }});

also('honBills', {t:'Take both bills, and cast them yourself.', note:'£14 10s., +Standing', if:() => T('figures'), go:() => { add({money:-14.5, standing:1});
  return `You take both bills from ${steward()}, and add the new one downwards, and then upwards. It comes each way to fourteen pounds ten shillings more than the old, and not to sixteen pounds; Mr Pocock, in the larger hand, having carried a figure which was not there.

He is shown the place. He pays it the compliment of putting on his spectacles; and he allows that a ${held('baronet') ? 'baronet' : 'knight'}’s port may be three years longer in the wood, without his sum being thirty shillings longer in the adding.

You pay him fourteen pounds ten. The board goes up in the Market Place none the less, in gold; and from that quarter Mr Pocock’s bills come to the Hall cast by his son, who has been at the grammar school.`; }});
shade('dine-account', () => T('figures') ? `Before you write, you add the column downwards, and then upwards, and make it thirty-five pounds both ways; and the housekeeper, who has stood by the door for the purpose, takes her book away.` : '');

shade('home-fish', () => T('play') ? `They are counters, and worth nothing. You offer her, notwithstanding, double or quits upon the four hundred; and by Candlemas, the luck being then upon the point of turning, you owe her three thousand two hundred fish.` : '');

after('hunt', () => gouty() && !(T('hunt') && held('hunters')) ? `You were not of the forty. The left foot will go into no boot this month; and you followed, as far as a gig can follow hounds, by the Kintbury lane, from which you saw nothing of the fox, and the whole of what was done to Mrs Thorne’s gates.` : '');

shade('home-cellar', () => T('bottle') && !F('abstemious') ? `It is your own three bottles a day that the book has not kept pace with; and Daniel, who draws the corks, and who carries out the empties by the garden door that the housekeeper may not count them, knows the bin a good deal better than the book does.` : '');

/* ================= His fortune ================= */

shade('home-aunt', () => T('jointure') && !F('jointureOut') && !F('jointureSold') && !F('auntMarried') ? `Her hundred and twenty pounds fall due at Lady Day and at Michaelmas; and upon the Thursday she walks down to the estate office before breakfast, which is two miles there and two back, to see with her own eyes in what book ${steward()} keeps her.` : '');

/* ================= What the Mercury recollects of him in 1815 =================
   The last page already speaks of the sea officer, the card player and the pointer. It has room for two such paragraphs, and no more. */
const TRAIT_NOTES = {
  soldier:() => `He carried the colours at Guilford Court House in the year ’81. The Indians in his account of that action have risen, by the reckoning of his own table, from none to four hundred.`,
  court:() => swans() ? `He is Deputy Keeper of His Majesty’s Swans, at ninety pounds a year. We cannot learn that he has been shown one.` : `He was for some years Deputy Keeper of His Majesty’s Swans. He never saw a swan in that capacity.`,
  stranger:() => `He came to Hatherley from Marylebone, and asked in his first summer what the green crop was. It was wheat. The question is still repeated at the Bell.`,
  trade:() => `His father was in the sugar trade at Bristol, with a share in nine ships. The county, which knew in 1795 what was given for each ship, can give the figures yet.`,
  oxford:() => `He left Oriel College without a degree, a pig having been found in the Provost’s lodging. The pig was never brought home to him. Nor was the degree.`,
  lovematch:() => `He married for love. The lady danced with him four times at the Newbury assembly in the year ’73. ${F('henriettaAway') ? 'She resides at present in Bath.' : 'They stood up together at Wyvern last winter, and were counted again.'}`,
  portion:() => `He married eight thousand pounds, of which the lady’s family tied up six thousand five hundred. The receipt for the remainder is in her writing-table.`,
  dean:() => `His lady is niece to the Dean of Wells. The Dean dined at the Hall for three weeks of every August, and brought his own sherry.`,
  mother:() => `His wife’s mother came to the Hall for a christening in the year ’76. Her trunks went up to the yellow room. They have not come down.`,
  taste:() => `His lady has her gowns from Bond Street, and her hats of a Frenchwoman at Bath. No bill for either was ever seen in Wyvern.`,
  brother:() => `His wife’s brother, Captain Venn of the Militia, ${F('fredAbroad') ? 'wrote to him every spring from a different town, until he went abroad' : 'has written to him every spring from a different town'}. Each letter was of two sheets.`,
  beloved:() => `He was a boy in this parish, and fell into the mill pond before witnesses. Eleven of them are living. They do not agree as to who pulled him out.`,
  connexions:() => `His mother was second cousin to a Marquess. The county has had it from her, and from him. It has not had it from the Marquess.`,
  hunt:() => `He took the Kennet in flood at Marsh Benham, upon a horse called Parson. The place is shown. So is the wheat he crossed to come at it.`,
  whig:() => `He said at a dinner, in his uncle’s time, that Mr Fox had a point. Mr Fox has been dead nine years. The dinner is spoken of still.`,
  lawsuit:() => F('pewEnded') ? `The suit of ${S.sur} against Tamworth, concerning a pew, was begun in 1761. It was ended in his time. Two attorneys of Wyvern have gone into half mourning.` : `The suit of ${S.sur} against Tamworth, concerning a pew, was begun in 1761, and is in its fifty-fifth year. The papers fill three deed boxes. In 1795 they filled two.`,
  bred:() => `He can tell a ewe’s age by her mouth. Mr Hartopp, who cannot, has been heard to say that it is no part of a gentleman’s education.`,
  silver:() => `He once talked a turnpike keeper into paying him the toll. The keeper has since left the road, and is clerk to an attorney at Reading.`,
  figures:() => `He adds a column twice, and the second time upwards. The tradesmen of Wyvern have sent in their bills to the Hall ready cast these twenty years.`,
  gout:() => F('goutEased') ? `He had the gout in the left foot, as his father had. It has left him. Three persons claim the cure.` : `He has the gout in the left foot, as his father had. The surgeon has called it a very fine gout for one-and-twenty years.`,
  bottle:() => F('abstemious') ? `He drank three bottles of port a day, and left it off. His wine merchant enquires after his health.` : `He drinks three bottles of port a day, and has done so for one-and-twenty years. Of his uncle’s forty dozen of the ’75 there is not a bottle in the cellar.`,
  legacy:() => `He had twelve hundred pounds from an aunt at Bath. He is said to have admired her pug.`,
  coldharbour:() => farm('coldharbour') ? `He has Coldharbour, beyond the turnpike, which his uncle bought with three thousand pounds of another man’s money.` : '',
  clear:() => `His uncle paid off half the mortgage in 1789, and complained of it every Lady Day. ${S.mortgage > 0 ? 'The nephew has the other half to complain of.' : 'The nephew paid the rest. He has not been heard to complain.'}`,
  debts:() => `His uncle left a debt of honour of seven hundred pounds. The creditor attended the funeral, and was the last to leave it.`,
  second:() => `A second mortgage upon the estate, of two thousand pounds, was found by the attorneys in a tin box, behind a stuffed pike. The pike is in the justice room.`,
  jointure:() => F('jointureOut') || F('jointureSold') || F('auntMarried') ? '' : `His uncle’s widow has a hundred and twenty pounds a year out of the estate. She is seventy-one, and walks four miles before breakfast.`
};
function traitNotes(){ const said = ['captain', 'play', 'enemy'].filter(T).length;
  return (S.traits || []).map(id => TRAIT_NOTES[id] ? TRAIT_NOTES[id]() : '').filter(Boolean).slice(0, Math.max(0, 2 - said)); }
