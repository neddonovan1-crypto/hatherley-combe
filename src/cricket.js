/* The ground upon the common, once it is levelled (PROJECTS.cricket in common.js sets the flag).
   Until then Hatherley has one paper of cricket, "Eleven of Hatherley" in humour.js, played upon the Down. With the ground made, a summer
   may bring a paper of its own out of the pool below, and the quiet seasons have the ground in them.

   What is of record: a bat may not exceed four inches and a quarter (the law of 1774, after a Reigate man came in with one as wide as the wicket),
   and the Hambledon club kept an iron gauge for it; matches at single wicket for a stake, play or pay; married women against maids for gloves;
   Mr Willes of Kent bowling with a straight arm from 1807, which the Marylebone Club did not rule upon until 1816; Mr Lord's ground, paled in,
   with sixpence taken at the gate; Lord Frederick Beauclerk, in orders, a great bat, and no patient one.
   What is made up: every person and match here, Job Stent, and the Club's answer.
   The smith has no name, and Mrs Bunce does not speak. */
const GROUND = [
  {id:'ground-gauge', once:true, title:'Four Inches and a Quarter', x:() => `The smith has laid out sixpence at Wyvern upon the Laws of Cricket, as revised by the Club at Mary-le-bone; and having read there that a bat shall not exceed four inches and one quarter in the widest part, he has been two evenings at the forge making an iron hoop of that measure, through which, on the morning of the Wyvern match, every bat upon the ground is to be passed before a ball is bowled.

Hatherley’s three go through. Wyvern’s follow them, the under-gardener handing over his own with a bow. The last is Lord Cullerne’s, which was his grandfather’s, and is as black as a settle; and it enters the hoop for two thirds of its length, and there stops.

The smith does not pull at it. He stands with the gauge in his two hands, and an Earl’s bat fast in the gauge, and looks across at you.

“Is the fellow goin’ to give it back?” says his lordship.`,
    o:[{t:'The law is the law. Send for the wheelwright and his plane.', go:() => { add({goodwill:3}); reg('cullerne', -1, 'You had his grandfather’s bat planed upon the ground');
      return `The wheelwright lays the bat along a hurdle, and takes from each edge of it a shaving which a man might read the Mercury through; his lordship standing over him the whole time with his watch open, and neither of them speaking.

It goes through the hoop at the third trial. Lord Cullerne picks up one of the shavings, puts it into his pocket-book, walks out to the wicket, and makes thirty-one.

“Comes up lighter,” he says at the tent.

The hoop hangs from that day upon a nail in the tap of the Bell, beside the quart pot which the justices sealed.`; }},
    {t:'A bat made in the year ’40 cannot offend against a law of ’74.', go:() => { add({standing:1, goodwill:-2}); reg('cullerne', 1);
      return `You give it from the mouth of the tent, as the opinion of the bench, that no law looks behind it. The smith works the hoop off, and returns his lordship the bat with both hands.

Nothing more is said of it that day. But on the Monday of the return match there come down to the ground, out of four lofts and a hen-house, five bats which were made in Hatherley before the law was, the broadest of them, which belonged to the cowman’s father, measuring six inches across the face; and with these, each having first been offered to the hoop and refused by it, Hatherley goes in against the under-gardener, and makes a hundred and twelve.`; }},
    {t:'Lend his lordship your own bat.', go:() => { add({goodwill:-1}); reg('cullerne', 2, 'You lent him your bat against your own parish');
      return `Yours was turned for you at Reading in the spring, and goes through the hoop with room to spare. His lordship takes it without looking at it, walks out with the under-gardener, and makes forty-four notches off your own cowman.

Wyvern has the match by thirty. In the evening the smith brings the bat up to the Hall himself, there being a crack in the shoulder of it, which he has bound with waxed thread.

“You might ha’ lent un a worse one, sir.”`; }}]},

  {id:'ground-single', title:'Play or Pay', x:() => `There is a paper nailed to the door of the Bell, in a hand that was never taught in Hatherley.

“A CHALLENGE. Job Stent, late of Alresford in the County of Hants, now Gardener to the Right Hon. the Earl of Cullerne, will play any Man of the Parish of Hatherley at SINGLE WICKET, upon their new Ground, for FIVE GUINEAS a Side, on Monday se’nnight. The Money to be made good at the Bell the Night before. Play or pay.”

Any man of the parish is understood to mean the smith. A hat has accordingly gone round the tap for a week; and on Saturday the parish clerk, with the smith behind him, empties it upon the table of your justice room, and counts it over under your eye. It makes four pounds and five shillings, in a hundred and ninety pieces, of which the smallest is a farthing of Jem Pryor’s.

“That’s a pound short, sir,” says the clerk.

The smith looks out of the window.`,
    o:[{t:'Lay down the pound that is wanting.', note:'£1', go:() => { const won = chance(0.55); add({money:won ? 1 : -1, goodwill:3});
      return won ? `Your pound goes into the hat upon the top of the farthing.

Stent goes in first, and is two hours and a quarter getting nineteen, the smith fielding to his own bowling over the whole common. Then the smith goes in; and having no opinion of a long game, with a mare waiting at the forge to be shod, he gets the twenty in eleven balls.

The ten guineas are paid out on the Bell table that night by the clerk’s list, each man having double what he put in. Two pound notes are brought up to the Hall in the morning; and Jem Pryor has a halfpenny.` : `Your pound goes into the hat upon the top of the farthing.

The smith goes in first, and makes fourteen before a ball of Stent’s, which comes up the hill after it has pitched, removes his off stump. Stent wants fifteen, and takes the whole of the afternoon about them, never once lifting his bat higher than his knee; and he gets the fifteenth off his shin at ten minutes before seven.

The hat goes to Wyvern with the money in it. Nobody at the Bell names the pound to you; and Jem Pryor, as you ride by on the Tuesday, is telling the smith what a farthing would have bought.`; }},
      {t:'Lay ten guineas upon the smith with the landlord of the George, on your own account.', note:'A wager', go:() => { const won = chance(0.55); add({money:won ? 10 : -10, goodwill:2, standing:-1});
        return won ? `The landlord of the George takes you at evens, and writes it in his book between a hogshead of porter and a post-chaise to Marlborough.

The parish finds the missing pound somewhere, it being now known that the squire is upon the smith for ten; and the smith, who had bowled until that day for a barrel, or for nothing, is so much affected by the sum that his first three balls go wide of the wicket, and of the wicket-keeper. The fourth takes Stent’s middle stump. He wins by six notches.

The landlord pays in guineas, which he counts twice.` : `The landlord of the George takes you at evens, and writes it in his book between a hogshead of porter and a post-chaise to Marlborough.

The parish finds the missing pound somewhere, it being now known that the squire is upon the smith for ten; and the smith, who had bowled until that day for a barrel, or for nothing, is so much affected by the sum that he cannot be got to pitch a ball within a yard of the wicket until Stent has made thirty.

You pay at the George on Tuesday. The smith shoes your hunters that month, and the bill, when ${stew()} lays it before you, is for the iron.`; }},
      {t:'Lend the pound, and hold the stakes as a magistrate.', go:() => { add({standing:1, goodwill:1});
        return `You lend the pound upon the clerk’s word, and sit through the Monday with ten guineas tied in a handkerchief upon your knee.

Stent makes nineteen. The smith has made nineteen when the church clock strikes nine, and neither umpire can any longer tell the ball from a bat that is hawking over the pond; upon which both parishes come to the stakeholder, and stand round him.

You give every man his own again. The pound is carried up to the Hall before breakfast; and the smith and the gardener, having shaken hands upon nothing, are seen going into the Bell together, with five guineas apiece to be taken care of.`; }}]},

  {id:'ground-wives', once:true, title:'Eleven Pairs of Gloves', x:() => `The married women of Hatherley have challenged the maids to a match upon the new ground, for eleven pairs of gloves and a plum cake. Sukey Pryor is captain of the wives, and the Hall dairymaid of the maids; and each has found ten.

The eleventh, upon either side, is Mrs Bunce. She has been Mrs Bunce these thirty years, by virtue of the keys; she has never, so far as the parish knows, been anything else; and it is remembered of her that she once threw a ladle the length of the kitchen at a strange cat, and hit it.

Both captains are in the justice room. Mrs Bunce is in the kitchen, making the cake.

“Her’s Mrs, sir,” says Sukey Pryor. “It’s wrote on her door.”

“There’s no Mr Bunce in the churchyard, sir,” says the dairymaid, “nor out of it.”`,
    o:[{t:'She is Mrs Bunce by her office, and plays for the wives.', go:() => { add({goodwill:3});
      return `She goes in last for the married, in her cap, with the keys at her waist, which are heard at every notch as far as the pond.

There are four notches to hear. The wives win by seven; and when the gloves are given out upon the tailboard of the Bell’s cart, Mrs Bunce receives a pair of white kid, made to the hand of a bride of nineteen.

She is seen to turn them over twice. On Sunday the dairymaid has them on in church.`; }},
    {t:'The register knows of no Mr Bunce. She plays for the maids.', go:() => { add({goodwill:2});
      return `The dairymaid, who knows what is due to an upper servant, does not ask her to run. Mrs Bunce is put to keep the wicket, in black silk; and Sukey Pryor, having made nine, and stepping out to make a tenth, hears her stumps go down behind her before she has well lifted her bat.

The maids win by three. The cake, which was made before anybody knew whose it would be, is carried to the winning side; and Mrs Bunce sits to cut it upon a form by the hurdle, with the dairymaid upon her right hand and the scullery maid upon her left, and gives the first slice to Sukey Pryor’s youngest.`; }},
    {t:'Let her stand umpire; and find the gloves yourself.', note:'£1', go:() => { add({money:-1, goodwill:4});
      return `Eleven pairs of Woodstock gloves, at eighteenpence the pair, come to sixteen shillings and sixpence, and the carrier has the rest.

There has not been an umpire in Hatherley, within the memory of the parish clerk, whose finger went undisputed. Mrs Bunce sits in a kitchen chair, which two of the maids have carried down for her; she lifts hers eleven times in the course of the afternoon, never higher than her lap; and each time the woman goes.

The wives have the gloves. The cake is divided by the umpire into two-and-twenty.`; }}]},

  {id:'ground-cow', title:'A Length from the Wicket', w:() => !F('enclosed'), x:() => `It rained in the night before the Kintbury match; and at six in the morning the smith, who has walked down to look at his ground, finds two hurdles lying flat, and the prints of a cow crossing it from corner to corner. Four of them, each as deep as a teacup, are sunk in the turf at the very length where he pitches.

The cow is Jem Pryor’s, and is known by a broken hoof. She is at this moment upon the common, eating; and her owner has been fetched out to stand beside the place.

“Her’ve a right to the grass, sir. Her had it afore there was a wicket.”

“Not that grass,” says the smith.

“Her don’t know one from t’other.”`,
    o:[{t:'The ground was levelled at the lord’s charge. Pound the cow.', go:() => { add({standing:1, goodwill:-2}); reg('pryor', -1, 'You pounded his cow for walking over the cricket ground');
      return `The cow is walked to the pound, and Pryor has her out again within the hour for fourpence, which he pays to the pinder in farthings.

There being no time to mend the turf, the match is played over it. Kintbury’s best bat, a maltster who has made forty against Newbury, receives in his second over a ball of the smith’s which pitches in the nearer print, and never afterwards rises from the ground; and Hatherley wins by five notches.

Four pennies are pushed across the table of the Bell that night, from the smith’s side of it to Pryor’s, nothing being said by either.`; }},
    {t:'Give Pryor a shilling a week to keep the ground until Michaelmas.', note:'£1', go:() => { add({money:-1, goodwill:3}); reg('pryor', 2, 'You made him keeper of the cricket ground');
      return `Pryor has the hurdles up again by eight, and the prints trodden in; and the cow is thereafter kept upon a tether at the far side of the pond, whence she watches every match that is played.

He will not have a scythe upon the place. At five each morning, before the dew is off, he lets in his geese by one hurdle, walks them the whole length of the ground with a stick, and lets them out by another.

In August a gentleman of the Wyvern club, having bowled upon it, goes down on one knee to feel the turf, and asks what Hatherley mows with.

“Geese,” says Pryor.`; }},
    {t:'Have the wickets pitched ten yards nearer the pond.', go:() => { add({goodwill:1});
      return `The wickets are pitched afresh, upon turf which no cow has crossed, and which, as nobody had observed until the first ball was bowled, falls away to the pond.

By the end of the Kintbury innings the ball has been nine times in the water, and weighs, in the smith’s hand, as much as a colt’s shoe. Your cowman, who is long stop, and has gone in after it upon each occasion to his middle, is excused the tenth by consent of both elevens; and Pryor’s eldest boy is engaged for the rest of the day at a halfpenny a ball.

He earns fourpence halfpenny.`; }}]},

  {id:'ground-kent', once:true, title:'The Kentish Way', w:() => S.year >= 1807, x:() => `Young Tom Dance has been two summers in Kent, at the hopping; and he has brought home from it four pounds, a waistcoat, and a way of bowling which Hatherley never saw. He does not send the ball from below his hip, as his father did, and the smith. He carries his arm out straight from the shoulder, and lets it go from there.

Wyvern has three men out for four notches. The fourth is the captain of Wyvern, who is a brewer, and has been bowled by a ball that he declares came at him out of the church tower. He will not leave the wicket; and he has sent to the tent for the book.

It is the smith’s sixpenny copy. It says that the ball shall be bowled, and that it shall not be thrown or jerked; and upon how high a man may carry his hand it says nothing at all.

The two umpires have each read it, and differ. They bring it to you.`,
    o:[{t:'It is a throw. He shall bowl as his father bowled.', go:() => { add({standing:1, goodwill:-1});
      return `Tom Dance bowls for the remainder of the day from below his hip, and the brewer, who has been let go in again, hits him four times into the furze. Wyvern wins by forty.

You walk home by the forge. There is a lantern set upon the anvil, and a horseshoe hung up at the height of a stump; and the smith, with his coat off and his arm out level with his shoulder, is being shown by Tom Dance where to put his feet.`; }},
    {t:'The book forbids a throw and a jerk, and this is neither. Play.', go:() => { add({goodwill:3, standing:-1});
      return `The brewer goes; and Wyvern is all out for thirty-one, three of them having been struck upon the hat.

He informs you at the tent that he shall write to Marylebone. Whether he does so is not known in Hatherley; but in the next May, when Wyvern comes over again, the first ball of the match is delivered by the brewer’s own drayman, from a height of six feet, with the arm straight, and removes the smith’s hat and his off stump together.`; }},
    {t:'Let the match stand over, and write to the Club at Marylebone.', go:() => { add({standing:1, goodwill:1});
      return `You write the same evening, with a drawing of Tom Dance’s arm; and the match, the barrel, and the brewer’s wicket all stand over until the answer.

It comes in November.

“Sir, I am directed to acknowledge your favour of the 9th July, and to acquaint you that the Gentlemen of the Club do not meet out of the season. Your question shall be laid before them in May. I am, Sir, your most obedient humble servant, for the Secretary.”

The barrel had not been thought fit to keep so long. It was drunk in July by both elevens, upon an undertaking, which the parish clerk took down in writing, that whichever side should afterwards be found to have lost it would pay.`; }}]},

  {id:'ground-lords', once:true, title:'Wanted in London', x:() => `A note is brought over from the Castle by a groom, who has orders to wait.

“Brooks’s, Thursday. Sir, I have made a match for Monday at Lord’s ground, my eleven against Lord Frederick Beauclerk’s, a thousand guineas, and am a bowler short. Send up your blacksmith by Saturday’s coach. He shall have a guinea a day and his dinner. Cullerne.”

It is the second week of the hay. There are seven horses in the parish wanting shoes, three of them your own; and the smith, whom you find at the forge with a hoof between his knees, has never been further from it than Reading.

He hears the note read through, and goes on with the hoof.

“What’s a thousand guineas, sir?”

“More than the Bell would fetch, sir, with the forge thrown in.”

He drives one nail more.`,
    o:[{t:'Spare him, and let the horses wait.', go:() => { add({goodwill:2}); reg('cullerne', 1);
      return `He goes up on the outside of the coach in his Sunday coat, with the ball in his pocket; and he is put down again at the Bell on the Thursday, with four guineas, and a white hat which was lent him and not asked for back.

“They’ve a paling all round it, sir, and a man at the gate as takes sixpence.”

“Sixpence to play?”

“To look, sir.”

He had three wickets, it appears, of which one was a clergyman’s. “A lord, too, they told me. I bowled un second ball; and he used words, sir, as I never heard in a pulpit.”

The seven horses are shod by Saturday night, the last of them by lantern; and the four guineas are understood to be in the forge chimney, in the hat.`; }},
    {t:'Keep him. The hay will not wait upon a cricket match.', go:() => { add({goodwill:1}); reg('cullerne', -1, 'You kept your blacksmith at home, and his match was lost');
      return `You write three lines, that the man cannot be spared before the hay is up; and the groom carries them back.

The seven horses are shod by Friday. On the Monday week the Reading Mercury has it, under the price of oats.

“CRICKET. On Monday and Tuesday was played in Lord’s Ground, Mary-le-bone, a grand Match for One Thousand Guineas, the Earl of Cullerne’s Eleven against Lord F. Beauclerk’s; which was won by the latter, with Nine Wickets to go down.”

The smith has it read to him twice at the Bell. He then asks for the loan of the paper, and it is nailed up in the forge.`; }},
    {t:'Take him up yourself, and see the match.', note:'£9', go:() => { add({money:-9, standing:1, goodwill:1}); reg('cullerne', 1);
      return `Two places to London and back, two nights at the Gloucester Coffee-house, and sixpence at Mr Lord’s gate, come to nine pounds.

You have a seat upon a form, between a Colonel of the Guards and a butcher out of Clare Market, both of whom have money upon the match, and neither of whom makes any difficulty about the other. The butcher lays crowns against “the countryman” from noon until three. At ten minutes past three the countryman bowls Lord Frederick Beauclerk, who is in holy orders, and who says a thing on his way out which the butcher writes down.

He pays you eleven crowns, enquires what your man does for his bread, and gives you his card; in case, as he says, the fellow should ever be tired of horses.`; }}]},

  {id:'ground-french', once:true, title:'Six Hundred Yards', w:() => F('dubreuilFriend') && !dubreuilHome(), x:() => `There is a note from Wyvern, in the neat upright hand.

“Monsieur, I am told that upon Monday the English will play at their cricket for a whole day, and that nobody is to be killed. I have a great wish to see it. But I have paced the road: the place is six hundred yards beyond my stone. If a magistrate should walk beside me, to whom do the six hundred yards belong, to him or to me? Dubreuil.”

The Transport Board allows a prisoner upon parole his mile along the turnpike, and makes no mention of cricket. Wyvern, as it happens, is a man short for Monday, their wicket-keeper being sworn upon a jury at Reading.`,
    o:[{t:'Walk him there yourself, and sit by him.', go:() => { add({goodwill:1, standing:-1}); reg('dubreuil', 1);
      return `You meet him at the milestone at ten, and he is given the chair beside yours in the mouth of the tent, where he takes out a pencil.

“Which are the enemy?”

“Those in the field.”

“There are eleven. And the two with the clubs?”

“They are ours.”

“Two, against eleven.” He writes it down. “And when one of your two is defeated, why do they clap him?”

At three he learns that the match is for a barrel of beer; and at six, that it will be played out tomorrow. You walk him back to his stone. He is standing at it again at ten the next morning, and has brought an umbrella, and a cold fowl.`; }},
    {t:'Wyvern wants a man. Lend them the Lieutenant.', go:() => { add({goodwill:3, standing:-2}); reg('dubreuil', 2, 'You put him in to play cricket for Wyvern'); if (!F('gallDead')) reg('gall', -1, 'You took a French prisoner beyond his mile, to play cricket');
      return `Lord Cullerne looks him over as he would a horse, asks whether he can catch, and is told that for six years the Lieutenant has caught whatever fell out of the tops of a frigate.

He is put close in. The smith, who has made thirty, hits a ball at him that would have gone through the tent; and the Lieutenant takes it in one hand, bows to the smith, and gives it to the umpire.

His own innings is shorter. He strikes the first ball a great way towards the pond, and stands looking after it; nor can the whole Wyvern eleven, calling together, get him to understand that he is now expected to run.

“But it is gone,” he says.

He is called in Hatherley, from that Monday until he leaves the county, the Frenchman as caught the smith.`; }},
    {t:'His mile is his mile. Send him the score.', go:() => { add({standing:1}); reg('dubreuil', -1);
      return `You write that the Board’s mile is not yours to lengthen; and on Monday night a boy takes down to Wyvern a fair copy of the parish clerk’s two sticks.

The Lieutenant answers by the same boy.

“Monsieur, I thank you. I perceive that Hatherley has ninety-one and Wyvern eighty-four, and that upon each side ten men were out. I have asked my landlord, out of what? He says, out. I shall study it at the milestone.”`; }}]}
];
pooled('ground', GROUND, 'grd', {from:1796, to:1815, weight:8, repeatGap:4, cond:() => F('cricket') && S.season === 1});
Object.assign(EVENTS[EVENTS.length - 1], {rank:'colour', theme:'goodwill'});
/* A match is sent for by the calendar, as the Prince's papers are (prince.js), the loose draw being too crowded to bring one in a life.
   The summer after the ground is made is certain of its paper, and every summer after it has an even chance, for as long as there is a piece not yet read.
   When all have been read the pool is left to the loose draw, where the two pieces that may come twice will come seldom. One put off by a dated paper has lost its summer, and is struck out. */
const groundFresh = () => GROUND.some(p => (!p.w || p.w()) && (!S.did || S.did[p.id] === undefined));
const ventureTickGround = ventureTick;
ventureTick = function(line){ ventureTickGround(line);
  const e = byId('ground'), first = !GROUND.some(p => S.did && S.did[p.id] !== undefined);
  if (e && S.season === 1 && S.year >= e.from && S.year <= e.to && e.cond() && groundFresh() && (S.seen.ground === undefined || S.t - S.seen.ground >= 4) && !S.queue.some(x => x.id === 'ground') && (first || chance(0.5))) later('ground', 0); };

/* The ground in the quiet seasons. */
const onGround = () => F('cricket');
VIGNETTES[0].push({w:onGround, x:`In your pocket-book: “The Smith came for the Garden Roller this Morn’ and had it down upon the Cricket Ground before I was asked. Two Men to draw it and a Boy to sit upon it. Gave the Boy 0. 0. 2. Wind S.W. and soft. Dinner to day a Loin of Veal rosted.”`});
VIGNETTES[1].push(
  {w:onGround, x:`The Mercury has it upon the third page, under a horse stolen at Thatcham: “CRICKET. On Monday se’nnight will be played upon the new Ground at Hatherley, a Match between Eleven Men of that Parish and Eleven of Inkpen, for Eleven Pairs of Gloves. The Wickets to be pitched at Ten o’Clock. A good Ordinary at the Bell at Two. N.B. No Dogs.”`},
  {w:onGround, x:`In your pocket-book: “Hatherley played Kintbury upon the new Ground and beat them by 14 Notches. My Cowman got 22 and was carried round the Pond. Gave the Scorer 0. 1. 0. To Ale for both Sides paid at the Bell 0. 12. 6. A very fine Day, Wind W.”`},
  {w:onGround, x:`Coming home by the common at eight in the evening, you find the forge shut, and the smith upon the new ground with six boys of the parish, the eldest of them eleven years old; to each of whom in turn he bowls one ball, at a wicket made of his own hat and two sticks.

The boy who stops it is to have the hat for the next.`},
  {w:onGround, x:`In your pocket-book: “Walked down after Dinner to see them play at Cricket. The Curate of Inkpen went in for his Parish in his Bands and was bowled by the Smith first Ball, which he took very well. Lost upon the Match to Mr. Hartopp 0. 2. 6.”`});
VIGNETTES[2].push({w:onGround, x:`The last match of the year is played on Michaelmas Eve, in a wind, and wants light to finish it. The stumps are drawn at six; and the smith, having counted the bats into a sack, carries them up to the Hall, where by an arrangement that was never made with you they winter in the gun room, under the fowling pieces.

Mudge oils them at Christmas.`});
VIGNETTES[3].push({w:onGround, x:`In your pocket-book: “Hard Frost. The Pond bears, and the Boys have made a Slide the whole Length of the Cricket Ground, which the Smith says will be the ruin of it. He was upon it himself at Noon. Dinner to day a Goose rosted and Apple Sauce.”`});
