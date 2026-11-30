/* ---------- Pryor, Appellant ----------
   Jem Pryor, taken with five pheasants in Lord Cullerne's Long Covert, appeals to Quarter Sessions; and the Earl, who has the chair, and cannot sit
   upon his own birds, puts the squire into it. The paper is never drawn loose: it is brought by sitting upon the bench at the Epiphany or the Easter
   Sessions (by:'sessions', read in pacing.js), and stands in the place of the piece that the sitting would have returned.

   The ruling is kept in the flag pryorBench ('gaol', 'quash' or 'spared'), with pryorAt for its quarter; and each has one paper after it, brought in
   its turn by an evening at home or a ride round the tenancies, and by nothing else for ten quarters:
     gaol     pryorSworn    he comes home from Reading with an information against the Castle's under-keeper
     quash    pryorHamper   his lordship sends the squire the five pheasants
     spared   pryorBirds    Pryor pays his lordship the five live birds that were his price
   What is read here of the squire: his answer to the hare (poacher), the trait of a boyhood in the parish, a persuasive tongue, an enemy at the Castle,
   the Earl's regard, the game in Cuckoo Copse (castle.js), the manor, and the mortgage if the Earl holds it. The hare and the battue remember the ruling.
   Invented: Stacey the head keeper, Dibley his under-keeper, Mr Baverstock of Newbury, the Long Covert.
   The law: the Night Act of 1770 (night, in winter, from seven until six; three months upon a first conviction, with an appeal to the Sessions), and
   the Acts of Anne and of 1755 against the sale of game (five pounds a head, and half to the informer).
   Written in the Hatherley hand (docs/voice/VOICE.md). */
const pryorSaid = rx => S.chars.pryor.notes.some(n => rx.test(n));
const hareYear = () => FIRST_YEAR + Math.floor(S.seen.poacher / 4);
const benchWhen = s => s === 0 ? {day:'the twentieth of January', kept:'twelve weeks'} : {day:'the nineteenth of December', kept:'four weeks'};
const ruled = (how, n) => F('pryorBench') === how && S.t >= F('pryorAt') + n;
function benchPast(){ const out = [];
  if (S.seen.poacher !== undefined) {
    if (pryorSaid(/three months for a hare/)) out.push(`Mr Twisleton’s conviction recites a former one, of ${hareYear()}, for a hare; and it is under your own hand.`);
    else if (pryorSaid(/fined him five pounds/)) out.push(`Pryor has brought a shilling to your kitchen door upon the first Saturday of every month since ${hareYear()}; and upon the first Saturday of this month he brought it.`);
    else if (pryorSaid(/gave him the hare/)) out.push(`There is not a gentleman upon the Bench but has heard that you had this man before you in ${hareYear()}, for a hare, and that he went home with the hare.`); }
  if (T('beloved')) out.push(`Of all the gentlemen upon the Bench you alone could say how a pheasant is had down from its roost, with a horsehair noose upon a hazel rod; having been shown it, at eleven years old, by the appellant.`);
  return out.length ? out.join('\n\n') + '\n\n' : ''; }

ev({ id:'pryorBench', by:'sessions', rank:'colour', theme:'none', from:1797, to:1812, cond:() => S.season === 3 || S.season === 0, title:'Pryor, Appellant',
  text:() => { const w = benchWhen(S.season), g = castleAt('game');
    return `The ninth appeal upon the paper is that of James Pryor, labourer, of Hatherley, against a conviction by the Reverend Mr Twisleton under the Night Act, for five pheasants taken in the Long Covert at Cullerne upon ${w.day}; and the parlour of the Bell having subscribed one pound fourteen shillings to see it tried, he has Mr Baverstock of Newbury to speak for him.

Lord Cullerne, who has the chair, and whose covert it was, puts on his hat and comes down from it.

“Can’t sit on my own birds. Take it, ${S.sur}. He’s your man.”

He seats himself among the attorneys, directly beneath you, and folds his arms.

Stacey, the head keeper at the Castle, ${g === 'join' ? 'who loaded for you at the corner of Cuckoo Copse upon the first of October, ' : g === 'warn' ? 'who has carried Mr Spurling’s notice in his hat since Mudge gave it him at the gate of Cuckoo Copse, ' : ''}swears that he took the appellant at the park pale with a sack; that there were five pheasants in the sack; and that it wanted ten minutes of six by his watch, the Act calling it night until six. The five pheasants, having been kept ${w.kept} that they might be sworn to, are sworn to from the door.

Mr Baverstock desires to see the watch. It was Stacey’s father’s; it is wound with a key the length of a man’s finger; and it has one hand.

“I can tell her to five minutes, sir.”

“Which five, Mr Stacey?”

${benchPast()}Pryor, being asked whether he has anything to say for himself, looks along the Bench from one end to the other.

“They was Hatherley birds, sir. I were a-fetching of ’em home.”

His lordship does not turn his head.`; },
  choices:[
    {t:'Confirm the conviction: three months.', go:() => { const lent = pryorSaid(/fined him five pounds/), twice = pryorSaid(/three months for a hare/);
      fl('pryorBench', 'gaol'); fl('pryorAt', S.t); S.game += 1; add({standing:2, goodwill:twice ? -7 : -5});
      reg('pryor', -3, 'You confirmed three months upon him for five of the Earl’s pheasants'); reg('cullerne', 2, 'You confirmed his keeper’s conviction from his own chair');
      return `You put it to the Bench that the conviction be confirmed; fifteen hands go up; and Mr Baverstock ties his papers with the same piece of red tape that he took off them.

Lord Cullerne comes up again to the chair.

“Obliged to you.”

The five pheasants are carried out by the crier, at the full length of his arm; and Pryor goes to Reading in the gaoler’s cart, for three months, beside a woman who took a loaf.

${lent ? `Upon the first Saturday of the month the shilling comes to the kitchen door as it has always come, in a dock leaf; and it is his youngest who brings it.` : `At the Bell upon Saturday the hat goes round the parlour a second time, and comes back with nine shillings and fourpence for Sukey Pryor; and when it reaches the corner where Mudge is sitting, it is carried past him.`}`; }},
    {t:'Quash it. A watch with one hand is no evidence of the hour.', go:() => { const debt = F('castleDebt') && S.mortgage > 0;
      fl('pryorBench', 'quash'); fl('pryorAt', S.t); fl('pryorKept', benchWhen(S.season).kept); S.game -= 1; add({standing:T('silver') ? 0 : -1, goodwill:4});
      reg('pryor', 2, 'You quashed his three months upon the keeper’s watch'); reg('cullerne', -2, 'You quashed his keeper’s conviction from his own chair'); if (debt) castleCross(250);
      return `“A watch with one hand may tell a man that it is morning. It cannot tell this Bench that it was not yet six.”

${T('silver') ? `You are five minutes upon your legs; and when the question is put, there are but three hands against you.` : `The Bench divides upon it; and you carry the question by ten to eight.`} The conviction is quashed, and the crier is some time in getting silence at the back of the hall.

Lord Cullerne rises from among the attorneys, ${T('enemy') ? 'tells Stacey that he had laid a guinea upon it' : 'looks at Stacey, looks at the watch'}, and takes the chair again without having looked at you.

Pryor, being discharged, stops at the door to ask the clerk what is to become of the birds; and he is told that they are his lordship’s.

“He be welcome, sir.”${debt ? `

On Monday the agent writes from the Castle, upon no other subject, for two hundred and fifty pounds of his lordship’s principal.` : ''}`; }},
    {t:'Ask his lordship, from the chair, whether he presses it.', if:() => S.chars.cullerne.r >= 2 || T('silver'), go:() => { const friend = S.chars.cullerne.r >= 2;
      fl('pryorBench', 'spared'); fl('pryorAt', S.t); add({standing:1, goodwill:3});
      reg('pryor', 1, 'You asked the Earl whether he pressed it, and he did not'); reg('cullerne', friend ? 0 : -1, 'He let Pryor off at your asking, for five live birds');
      return `You lean down over the desk.

“My lord. Does the Castle press this, for five birds?”

${friend ? 'His lordship, without rising, puts the question over his shoulder to the witness box.' : 'His lordship does not rise; and as the whole Bench has heard you ask it, he is some time in putting the question over his shoulder to the witness box.'}

“Stacey. Do we press it?”

Stacey looks into his hat; and nothing being found there, his lordship answers for him.

“We don’t. He’ll bring me five birds by ${QUARTER[(S.season + 1) % 4]}. Live. I’ll have ’em counted.”

“Cocks or hens, my lord?” says Pryor.

His lordship turns round for the first time.

“Three hens.”

The respondent not appearing, the conviction falls; and the clerk, who has no form of words for five live pheasants, enters them in the margin with a pencil.`; }}
  ]});

const pryorLater = () => S.t >= F('pryorAt') + 10;

ev({ id:'pryorSworn', by:['home', 'ride'], free:pryorLater, rank:'colour', theme:'none', weight:3, cond:() => ruled('gaol', 2), title:'An Information upon Oath',
  text:() => `Jem Pryor, who came home from Reading with his hair cut, and has not been seen at the Bell since, is at the door of the justice room in the forenoon, asking to be sworn.

He has an information to lay; and he lays it standing. In the yard of the gaol he walked every day beside a higgler of Thatcham, committed for the game that was found in his cart; and the higgler had it of Amos Dibley, under-keeper at the Castle, who put forty of his lordship’s pheasants over the park wall last season, at half a crown the bird, to go up to Leadenhall by the Bath coach.

“I seed un at it, sir, two nights. I were in the ditch.”

You do not ask what he was doing in the ditch. The Act lies open before you. Upon every head of game sold it lays a penalty of five pounds, with half to the informer; so that forty pheasants come to two hundred pounds, and Jem Pryor to a hundred of them.`,
  choices:[
    {t:'Swear him, and grant your warrant against the under-keeper.', go:() => { fl('pryorDone', 'warrant'); add({goodwill:4});
      reg('pryor', 3, 'You took his oath against the Castle’s under-keeper'); reg('cullerne', -1, 'You had his under-keeper taken up on a poacher’s oath');
      return `Pryor kisses the book, and puts his cross where you have pencilled one.

Dibley is taken at the Castle kennels upon Thursday; and not having two hundred pounds, nor two, he goes to Reading for six months, where the gaol being full he is given the bed that Pryor left.

The Mercury has it in nine lines, between a stolen mare and a fall of underwood, and names no earl; but it is read aloud at the ordinary of the George, and the George supplies the name. From the Castle there comes nothing at all.

Of the informer’s hundred pounds, there being nothing of Dibley’s to levy upon but a ferret and a pair of gaiters, Pryor receives four shillings and ninepence. The four shillings he gives to Sukey; and the ninepence he lays out at the Bell.`; }},
    {t:'Send him home, and carry it to his lordship yourself.', go:() => { fl('pryorDone', 'told'); add({standing:1, goodwill:1});
      reg('cullerne', 2, 'You brought him word of his under-keeper, and kept it out of court'); reg('pryor', 1, 'The Earl sent him venison');
      return `Lord Cullerne hears you at the kennels, with a hound puppy under his arm.

“How many?”

“Forty, my lord.”

“And your man had three months for five.” He puts the puppy down. “Dibley goes Friday. No noise.”

Dibley goes upon Friday, without a character, and is next heard of at Hounslow, where he has taken a public house.

On the Saturday a Castle groom rides down to ${ground()} with a haunch of venison, such as his lordship sends to the gentlemen he counts upon, and leaves it at Pryor’s door; and Sukey Pryor, who has no spit, roasts it before the fire upon a string.`; }},
    {t:'Tell him that a man lately out of gaol had better swear to nothing.', go:() => { fl('pryorDone', 'unsworn'); add({standing:1, goodwill:-3});
      reg('pryor', -2, 'You would not take his oath');
      return `“You are not long out of Reading, Pryor. Go home, and swear to nothing.”

He looks at the book upon the desk, and then at you; and he does not put his hat on until he is out of the yard.

All the next winter there are pheasants to be had of the guard of the Bath coach, at the Pelican, for four shillings the brace; and before it is out his lordship, having had his coverts counted, writes round to every justice of the division to enquire what the Bench proposes to do about Hatherley.`; }}
  ]});

ev({ id:'pryorHamper', by:['home', 'ride'], free:pryorLater, rank:'colour', theme:'none', weight:3, cond:() => ruled('quash', 1), title:'A Hamper from the Castle',
  text:() => `A Castle groom sets down a hamper in the stable yard, touches his hat to the yard dog, and is out at the gate again before Mudge can come at him.

His lordship’s card is tied to the lid.

“Lord Cullerne’s compliments. Yours, I think.”

Under the lid lie the five pheasants that were sworn to at the Shire Hall. They had been kept ${F('pryorKept') || 'four weeks'} upon that day; and they have been kept at the Castle, by order, ever since.

Mudge shuts the hamper, and asks leave to go and wash his hands.`,
  choices:[
    {t:'Write his lordship your thanks, and have them buried.', go:() => { fl('pryorDone', 'thanked'); add({standing:1});
      reg('cullerne', 1, 'You thanked him for his five pheasants, and said that they ate well');
      return `You write that Mr ${S.sur} is much obliged to his lordship for his present of game; and Mudge buries it, four feet down, beyond the asparagus.

Nothing comes from the Castle. But at the next Sessions his lordship, in taking the chair, enquires of you across two clergymen whether you had his birds; and being told that they ate uncommonly well, he looks at you until the first prisoner is put up.`; }},
    {t:'Send the hamper down to Jem Pryor, with the card upon it.', go:() => { fl('pryorDone', 'card'); add({goodwill:3});
      reg('pryor', 1, 'You sent him the Earl’s hamper, card and all'); reg('cullerne', -1, 'His card is nailed up at the Bell');
      return `Pryor opens it upon ${ground()}, to windward of his own door, and looks in for some time.

“Stacey never could keep a bird.”

The five he buries under his apple tree. The card he carries to the Bell; where the landlord puts it up over the chimney-piece, between the almanack and the Act against tippling, and shows it for the only letter that ever came to Hatherley from an earl.`; }},
    {t:'Send it back empty, with a new hand for Stacey’s watch.', go:() => { fl('pryorDone', 'hand'); add({standing:1});
      reg('cullerne', 2, 'You sent him a hand for his keeper’s watch');
      return `The watchmaker at Wyvern has a minute hand for ninepence. It goes up to the Castle in the bottom of the empty hamper, in a half-sheet upon which you have written, “For Mr Stacey, with Mr ${S.sur}’s compliments.”

The Castle butler tells it at the George, and the George tells Wyvern, that his lordship read the half-sheet at breakfast, and laughed, and was obliged to set down his cup.

On Sunday Stacey is in Wyvern church with a watch that has two hands, and consults it twice during the sermon; and on Monday a haunch of venison comes to the Hall.`; }}
  ]});

ev({ id:'pryorBirds', by:['home', 'ride'], free:pryorLater, rank:'colour', theme:'none', weight:3, cond:() => ruled('spared', 1), title:'Five Birds, Live',
  text:() => `Jem Pryor is in the stable yard with a hamper, out of which there comes a noise; and Mudge, who was sent for to look into it, is looking into it still.

There are five pheasants in it, alive, two cocks and three hens, as his lordship ordered them; and Pryor desires that they may go up to the Castle from the Hall, under your hand, lest the keepers should say that they never came.

Mudge gets you behind the pump.

“That old cock with the white in his wing, sir. I’ve fed un since he were a poult. They’re out of Cuckoo Copse, every one.”

${castle().manor ? 'The game in Cuckoo Copse has been your own since you had the manor' : 'The game in Cuckoo Copse is his lordship’s already, by his free warren'}; and Pryor, upon the other side of the pump, is studying the weathercock.`,
  choices:[
    {t:'Send them up as they are, with your compliments.', go:() => { fl('pryorDone', 'sent');
      reg('cullerne', 1, 'He had his five live birds of you'); reg('pryor', 1, 'You sent his five birds up to the Castle, and asked nothing');
      return `The hamper goes up in the cart. Stacey counts two cocks and three hens, gives the carter a receipt for them, and turns them down in the Long Covert before dark.

Upon Saturday morning the old cock with the white in his wing is sitting on the rail of Cuckoo Copse; and two of the hens are in the ride below him.`; }},
    {t:'Have Pryor turn them loose, and buy five of a dealer.', note:'£4', go:() => { fl('pryorDone', 'bought'); add({money:-4});
      reg('cullerne', 1, 'He had his five live birds of you'); reg('pryor', 1, 'You paid his five birds for him');
      return `Pryor carries the hamper back to the copse and opens it; and the old cock is the first out.

A dealer at Reading, who asks as few questions as he answers, sends five pheasants by the carrier for four pounds; and they go up to the Castle the same night, with Mudge.

Stacey has them out upon the kennel floor. He takes up one of the hens, spreads her wing under the lantern, and turns to Mudge.

“I pinioned her myself, Lady Day twelvemonth.”`; }},
    {t:'Ride up, and tell his lordship whose birds they are.', go:() => { const back = chance(0.5); fl('pryorDone', back ? 'betLost' : 'betWon'); add({money:back ? -10.5 : 10.5});
      reg('cullerne', 2, 'You told him whose birds they were, and took his bet'); reg('pryor', 1, 'His lordship called him quit');
      return `Lord Cullerne has the hamper opened upon the terrace.

“Out of Cuckoo Copse?”

“Every one, my lord.”

${castle().manor ? '“Then they’re yours, and he owes me five yet.”' : '“Then he’s had ten of me.”'} He looks at the old cock, and the old cock looks at him. “Turn ’em down in the Long Covert. Ten guineas they’re back with you by Sunday.”

“Done.”

${back ? `On Sunday morning Mudge counts four of the five along the rail of Cuckoo Copse. You send ten guineas up to the Castle; and his lordship lets it be known that Pryor is quit.` : `On Sunday Mudge walks the copse twice, and finds none of the five. The Castle sends down ten guineas by a groom, with word that Pryor is quit; and Mudge, who has heard of it, lays barley along the rides of Cuckoo Copse for a week.`}`; }}
  ]});

/* The hare, if it comes after the pheasants, and the Earl's card for the ninth. */
after('poacher', () => { const b = S.seen.pryorBench !== undefined && F('pryorBench');
  return b === 'gaol' ? `He has been to Reading once already upon your word, for five pheasants of Lord Cullerne’s; and this hare is your own.`
    : b === 'quash' ? `Mudge has laid his watch upon the table beside the hare, with its face uppermost; and it has both its hands.`
    : b === 'spared' && S.seen.pryorBirds === undefined ? `“And he ent paid his lordship them five birds yet, sir,” says Mudge.` : ''; });
after('battue', () => { const b = S.seen.pryorBench !== undefined && F('pryorBench');
  return b === 'gaol' ? `This year, by his lordship’s order, Stacey is to load for you himself.`
    : b === 'quash' && S.chars.cullerne.r < 0 ? `Your card has come a fortnight after those of the other gentlemen, and by the post.` : ''; });
