/* Mr Robinson, heard of elsewhere (Ned, 19 Dec: "Mr Robinson when in situ should be reflected in other events or cards occasionally").
   Nothing here is a new paper, and nothing is reckoned. While the Doctor has the farm (king.js), a paragraph is hung upon papers and season business
   that fall in those quarters, one piece of season business is told another way, and the quarter's notes have now and then a line of him.
   Written in the Hatherley hand (docs/voice/VOICE.md); the narrator never says who he is.
   Loaded after echoes.js, whose keep() and shade() it uses. A paragraph that follows a cut with no speaker upon it has no quotation, since the balloon takes the first.

   What is true: the King wrote to the Annals of Agriculture in 1787, as Ralph Robinson of Windsor, upon Mr Ducket's husbandry at Petersham; his father,
   Frederick Prince of Wales, died in 1751, as was said of a blow from a cricket ball; he would hear no music but Handel's; and his Spanish sheep were sold at Kew from 1804. */
const robAt = () => S.king && S.king.id ? kingAt(S.king.id) : '';                       // 'hoe', 'brown', 'shut' or ''
const robHere = () => ['hoe', 'brown'].includes(robAt());
const robMet = () => robAt() === 'hoe' && S.seen.kingComes !== undefined;               // he has been seen hoeing, and knows his landlord
const robFarm = () => kingF().name;
const robCoat = () => robAt() === 'brown' ? 'brown' : 'black';
const robBars = () => robHere() && ['all', 'none'].includes(S.king.works);              // the seven windows are barred, at one charge or the other
const pieceOf = id => { for (const k of Object.keys(OUTCOMES)) { const o = OUTCOMES[k].find(p => p.id === id); if (o) return o; } return null; };

/* ================= Papers ================= */

keep('census', () => robAt() === 'hoe' ? `${robFarm()} he has upon a line by itself. He was stopped at the yard gate by a man in a black coat; and the return was made to him over it by ${kingDoc()}, who gave the house as one family of eight males, and put down seven of them, himself included, among the persons employed neither upon the land nor in trade.

“The eighth spoke up for himself, sir, from behind the wall. ‘Agriculture! Put me in agriculture. What? I have hoed since six.’ So the first column has him, between Dance’s carter and the boy that scares the rooks.”` : '');

keep('paris', () => robAt() === 'hoe' ? `No newspaper is suffered within the gate of ${robFarm()}; and the peace, which is three months old at Wyvern, has in consequence not yet been proclaimed there. The stout gentleman, having heard the Wyvern bells going for a whole forenoon in March, called over the hedge to your carter to know what victory it was; and the carter, who has had his orders from ${kingDoc()}, and a shilling with them, answered that it was for a wedding.` : '');

keep('windows', () => robBars() ? `There is a second paper under the first, and it concerns ${robFarm()}. ${kingDoc()}, being charged as the occupier for nineteen lights, has enquired of the assessor whether seven of them, which are barred within the glass, and cannot be opened, are windows within the meaning of the Act; and Mr Hawkes has answered him upon a card, that the duty is laid upon whatever light comes in at a window, and that the Act is silent as to what may be prevented from going out of it.` : '');

keep('cricket', () => robMet() ? `A note has come up from ${robFarm()} besides, in ${kingDoc()}’s hand, and plainly at another person’s dictation.

“Mr R. has heard of the match, I cannot learn from whom. He desires Mr ${S.sur} to be told that long stop is no place for the father of a family; that his own father had his death of a cricket ball, in the year ’51; and that he will thank the smith to put his landlord in the long field. ${kingSig()}”` : '');

keep('harvestHome', () => robMet() ? `The wagon was half an hour behind its time; having been stopped in the lane by ${robFarm()}, where a stout gentleman in a black coat, who stood at the yard gate between two others, would know of the carter what the home farm threshed to the acre last year, and what it was like to thresh this. He was told four quarters, and four and a half. He said “Good. Good,” took off his hat to the bough, and was walked indoors.` : '');

keep('twelfthNight', () => robHere() ? `A slice of the cake went this morning to each of the farms, as it has gone every year since the bean was first baked; and the slice for ${robFarm()} is come back upon its plate, by a man in a ${robCoat()} coat, with a line from ${kingDoc()} folded under it.

“I have cut it through myself, and find no bean. I am obliged to your housekeeper; but I cannot have the question raised in this house, upon any night of the year, of who is to be king. ${kingSig()}”` : '');

keep('hunt', () => robHere() ? `The fox was killed at last in the lane under ${robFarm()}. Some minutes before the huntsman came up to ask for it, the whole field had been given a view halloo from an upper window of that house, by a gentleman who was not to be seen, with the line taken through the orchard, the hour by the church clock, and an opinion of the scent.

${kingDoc()} has written to the Master likewise. He sends no bill; and he desires only that the Craven hounds will in future find their foxes in another parish.` : '');

keep('tBred', () => robHere() ? `There is a postscript, crossed upon the fold.

“I have a correspondent, Mr Ralph Robinson of Windsor, who wrote to the Annals in the year ’87 upon Mr Ducket’s husbandry at Petersham, and has owed me a paper upon the Spanish sheep these ${numWords(S.year - 1787)} years. He is said to be gone into the country for his health. Should you meet with him in Berkshire, pray say that I keep the page.”` : '');

keep('tCourt', () => robMet() ? `It is known at ${robFarm()} before the week is out, by what channel ${kingDoc()} has not been able to learn; and when next you ride by the close behind the barn, the hoeing stops.

“${byName()}! Third week of July. Have you the coat? What? Scarlet. Not provided? Who says not provided? I never knew it. Write to Meux.”` : '');

keep('merino', () => robHere() ? `By the same post there is a line from ${robFarm()}, in ${kingDoc()}’s hand.

“My patient has heard that there is to be a sale at Kew, and will not be quiet until I have written. Mr ${S.sur} is to bid for nothing in the first six lots, which are the old ewes; and he is to give no more than thirty guineas for any ram, whatever the gentlemen about the elm may be brought to think it worth. ${kingSig()}”` : '');

keep('imageBoy', () => robHere() ? `One of ${kingDoc()}’s men, who has walked up from ${robFarm()} in his ${robCoat()} coat for an ounce of tobacco, stops at the mounting-block as he comes out of the Bell. He takes up a King at ninepence, and holds it off at the length of his arm; and upon the boy’s asking whether he will have it, he sets it down again upon the board, and says that it is not like.` : '');

keep('vaccine', () => robHere() ? `Mr Ferris has been to ${robFarm()} already. ${kingDoc()} heard him out at the yard gate, as one of the faculty, and would let him scratch nobody; but before the surgeon was in his saddle a man in a ${robCoat()} coat was sent after him down the lane, to enquire, for a gentleman within, whether the thing had been tried upon sheep.` : '');

keep('beacon', () => robAt() === 'shut' ? `The woman from the lane, who has a shilling a week for the shutters of ${robFarm()}, is at the kitchen door with the key of it, and desires that it may be put into the pillowcase. She was told to give it up to nobody but a Doctor; and she cannot learn from anybody upon the green whether Bonaparte is one.` : '');

/* ================= Season business ================= */

/* The ringers cannot ring a birthday in the quarters when they are paid a guinea a man to leave off. */
{ const p = pieceOf('home-ringers'); if (p) { const w = p.w; p.w = () => (!w || w()) && !(robHere() && S.king.works === 'all'); } }
shade('home-ringers', () => robHere() ? `At ${robFarm()} the bells are heard as plainly as at the Hall. A man in a ${robCoat()} coat is at the door by nine, with ${kingDoc()}’s compliments: his patient has been told that they are rung for the landlord, and does not believe it; and he has stood since seven ${robAt() === 'hoe' ? 'at the orchard gate, with his hat off' : 'at the window of his chamber, in his nightcap'}, bowing to the tower.` : '');

shade('home-pump', () => robHere() ? `“A Chine likewise to Mr Robinson at ${robFarm()}, which Dr ${kingDocIs().charAt(0)}. returned by his Man, the Patient being allowed no Pork. Daniel who carried it says the Gentleman was in the Yard breaking the Ice upon his Bath with ${robAt() === 'hoe' ? 'a Hoe' : 'the Kitchen Poker'}, and asked him the Weight of the Pig. Gave Daniel 0. 0. 6.”` : '');

shade('fishing-patients', () => robHere() ? `The physician of Bath, having heard that there was another of the faculty in the parish with a patient to air, sent his card to ${robFarm()}, and the offer of a chair upon the bank at half a guinea the week. It came back by a man in a ${robCoat()} coat, who had been told to say that ${kingDoc()} was obliged; that his gentleman did not angle; and that he was to wait for no answer.` : '');

shade('dine-apothecary', () => robHere() ? `Old Mr Tamworth is the twelfth, and ails nothing. He desires only to be told what it is that goes every Tuesday by the carrier to ${robFarm()}, in a hamper, from the apothecary’s own door; and the apothecary, who makes it up with his own hands, and is paid for it from Drummond’s to the day, is found at that moment to have his mouth full.` : '');

shade('underwood-paling', () => robHere() && S.king.works === 'all' ? `The paling at ${robFarm()} is of oak likewise, eight feet high, and two hundred and ten yards about; and not a board of it is gone. ${steward()} has been round that too. He found the snow trodden hard along the whole length of it, upon the outer side, by a single pair of boots; and at the corner next the lane he found a man in a ${robCoat()} coat, with a lantern, who asked him his business.` : '');

/* The band cannot have the kitchen at Church Farm while the Doctor has it; the piece keeps its id and its cut, and is told so. */
{ const p = pieceOf('ride-waits'); if (p) { const x0 = p.x;
  const x = () => !['hoe', 'brown'].includes(kingAt('church')) ? x0() : `The church band has practised in the kitchen at Church Farm, the week before Christmas, since the bassoon’s father played the bassoon; and as ${kingDoc()} has now the kitchen, and will have no music in it, they are met this year in the cart-house, upon the lane side of the yard wall, being a bassoon, two clarionets, a bass viol, and the hedger, who sings.

They stop when you come in. They are divided upon the tune for “While shepherds watched”, the bassoon holding to the old one, and the first clarionet to a new one out of Hampshire; and you are desired to hear both, and to say.

You have heard the half of the second, when the yard gate is unlocked from within, and a man in a ${robCoat()} coat comes round to the cart-house door with his hat in his hand. He has a message from the gentleman of the house, who has had his window open this half hour: that the old tune is the right one; that Mr Handel would have known what to do with it; and that the bassoon is a quarter of a tone flat.

Upon Christmas morning the old tune is given out. The first clarionet plays the other through every verse of it from the gallery; and the bassoon, who has been to the wheelwright with his crook, is observed to be a quarter of a tone sharp.`;
  x.toString = () => String(x0); p.x = x; } }

/* ================= The quarter's notes =================
   Not before he has been two quarters in the house, nor twice within three quarters, nor the same line twice. */
const ROB_NOTES = {
  hoe:[
    () => `${kingDoc()} suffers no newspaper within the gate of ${robFarm()}, but has made an exception of the Annals of Agriculture; and Mr Robinson, having gone through the last number with a pencil, has sent it up to the Hall with eleven corrections in the margin, three of them to a paper of Mr Hartopp’s.`,
    () => `The turnips in the close behind the barn at ${robFarm()} have now been hoed four times, which is twice more than any other turnips in Berkshire; and ${steward()}, who has looked them over from the lane, reports that there is not a weed left in the close, nor above half the turnips.`,
    () => `The gentleman at ${robFarm()} stopped the Long Barrow shepherd in the lane upon Tuesday, between his two attendants, and kept him twenty minutes upon the rot; at the end of which the shepherd, who was never yet known to agree with any man about a sheep, went down to the Bell, and said that he had met with one who knew a ewe from a wether.`,
    () => `The woman who washes for ${robFarm()} has nine shirts a week from it, of a cambric that was never seen in Hatherley; and she has shown at the Bell that each of them was marked at the tail in red silk, with a cypher, which somebody has been at the pains to pick out, and to work over with an R in black.`],
  brown:[
    () => `Nothing is seen of the gentleman at ${robFarm()} but his hat, which goes along the top of the orchard wall for an hour at noon, between two others; and the children of the lane, who are let out of school at that hour, have learnt to tell it from the keepers’ hats by its being taken off to them.`,
    () => `Dr Simmons’s keepers buy their tobacco at the Bell, pay for it in new shillings, and answer no questions. The youngest has allowed thus much, however, over a second pint: that his gentleman has beaten him at backgammon nine games together, and talked through every one of them.`] };
function robNote(){ const k = S.king, how = robAt(); if (!k || !ROB_NOTES[how] || (how === 'hoe' && S.seen.kingComes === undefined)) return;
  if (S.t - k.t0 < 2 || (k.saidAt !== undefined && S.t - k.saidAt < 3)) return;
  k.said = k.said || []; const left = ROB_NOTES[how].map((fn, i) => [how + i, fn]).filter(x => !k.said.includes(x[0])); if (!left.length || !chance(0.4)) return;
  const x = pick(left); k.said.push(x[0]); k.saidAt = S.t; S.notes.push(x[1]()); }
const ventureTickRobinson = ventureTick;
ventureTick = function(line){ ventureTickRobinson(line); robNote(); };
