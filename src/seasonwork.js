/* More papers for the season's undertakings, so that a squire who rides his farms every quarter for twenty years is not shown the same one twice.
   Same pattern as OUTCOMES in engine.js: a stable id (the woodcut hangs at art/undertakings/<id>), an optional test w(), the text x().
   Nothing here moves a sum or a flag. Written in the Hatherley hand (docs/voice/VOICE.md). */
const swPro = f => f.she ? {he:'she', He:'She', his:'her', him:'her'} : {he:'he', He:'He', his:'his', him:'him'};
const swCap = s => s.charAt(0).toUpperCase() + s.slice(1);
// The farm a paper is set at: the one named if it is let, or any that is, or the home farm.
const swFarm = id => (id && tenantOf(id)) || let1(() => true) || {name:'the home farm', tenant:'the bailiff'};
const swWho = f => f.tenant === 'the bailiff' ? f.tenant : called(f), swWHO = f => swCap(swWho(f));
// A farm with a master to it: not a widow's, nor Edmund's, nor the Captain's house.
const swMaster = () => let1(f => !f.she && f.tenant !== 'Edmund' && f.id !== 'grange') || {name:'the home farm', tenant:'the bailiff'};
const swMasters = () => ['longbarrow', 'church', 'kennet'].every(id => { const f = tenantOf(id); return f && !f.she && f.tenant !== 'Edmund'; });
const swAt = (season, id) => S.season === season && (!id || !!tenantOf(id));

OUTCOMES.ride.push(
  /* Spring */
  {id:'ride-drowner', w:() => swAt(0, 'kennet'), x:() => { const f = tenantOf('kennet'); return `The water meadows at Kennet Bottom have lain under the stream since Christmas, and are green in March, when every other field in the parish is the colour of a sack; so that ${called(f)} has six weeks of grass before any neighbour, and lets the first bite of it at a shilling a couple for ewes and lambs.

The drowner, who has had the hatches in his care these thirty years, walks you out along the carriers to see them.

“Step where I step, sir.”

You step where he steps as far as the second hatch; and at the third your left boot goes in to the knee.`; }},
  {id:'ride-stones', w:() => swAt(0), x:() => `The flints are picked off the spring corn by women and children, at a shilling the load, for the mending of the Kintbury lane; and the loads lie along the headland in heaps, each to be measured by ${steward()} with a yard rod before it is paid for.

You ride down the row. The fourth heap is a handsome one; and your horse, taking the corner of it rather close, puts a hoof through the flints into a wicker hen-coop.

The women go on picking. You tell ${steward()} to pay for the eleven loads, and to send back the coop.`},
  {id:'ride-mole', w:() => swAt(0), x:() => { const f = swFarm(); return `The mole-catcher has three pounds a year of the parish, and a penny a tail from the farms; and you find him in the long meadow at ${f.name}, setting his traps, with his coat hung upon a thorn, and a dozen moles upon the fence.

You ask how it is that after forty years of him there should be as many moles in Hatherley as ever there were.

“I leaves a pair, sir,” he says. “In every ground. A man has next year to think on.”`; }},
  {id:'ride-seedlip', w:() => swAt(0, 'church'), x:() => { const f = tenantOf('church'), p = swPro(f); return `At Church Farm ${called(f)} is sowing the Ten Acres with ${p.his} own hand, out of a seed-lip slung at the hip, casting right and left to the step as ${p.his} father cast; and you sit your horse at the headland until ${p.he} comes up to it.

You say that Mr Hartopp drills his barley this year, with a machine out of Norfolk, and saves a bushel of seed to the acre by it.

“So I hear, sir. Mr Hartopp’s barley comes up in rows.” ${p.He} fills the lip again from the sack. “Mine comes up.”`; }},
  {id:'ride-bull', w:() => swAt(0, 'kennet'), x:() => `You are leaving Kennet Bottom by the lane, when the bull comes into the other end of it; upon which you get over a gate with more haste than you have shown since you were at school, and stand behind it, holding your horse.

The bull stays. He is there a quarter of an hour, eating the bank.

Then a girl of about eight, who belongs to the dairy, comes down from the yard with a hazel switch, takes him by the ring in his nose, and leads him by; and as she passes the gate, she drops you a curtsey.`},
  {id:'ride-tails', w:() => swAt(0, 'longbarrow'), x:() => `They are tailing the lambs at Long Barrow; and as no shepherd upon the Down will trust his memory with a number when he can have it in his hand, the tails are thrown into heaps of a score, and the heaps are counted when the work is done.

There are twenty-one heaps, and seven tails over. The shepherd picks out forty of the best, ties them in a cloth, and hands them up to you without a word; and on Thursday, by Mrs Bunce’s management, they come to table in a pie.`},
  {id:'ride-oxen', w:() => swAt(0, 'longbarrow'), x:() => { const f = tenantOf('longbarrow'), p = swPro(f); return `${Called(f)} still ploughs the heavy ground under the hill with oxen, six to the plough, and a boy to walk at their heads with a hazel goad, who sings to them the whole length of the furrow.

You ask whether horses would not do an acre where these do three roods.

“They would, sir. And a horse eats oats; and at twelve years old he is worth what the tanner will give.” ${p.He} lays ${p.his} hand upon the near ox, which is called Spark. “This one I shall plough with five years more; and then I shall sell him to a butcher of Newbury for eighteen pounds; and I dare say, sir, that you will dine upon him.”`; }},
  {id:'ride-cuckoo', w:() => swAt(0), x:() => `The cuckoo is heard in Hanger Wood upon the fourteenth of April, as you are riding under it beside the Church Farm team; and the carter stops his horses in the road, and turns over the money in his pocket, that he may not want for it the whole year.

He looks to see you do the same. But you have come out without your purse; and as it is not a thing that either of you cares to leave undone, he lends you a halfpenny, which you turn over twice, and give him back.`},
  /* Summer */
  {id:'ride-washing', w:() => swAt(1, 'longbarrow'), x:() => `The Long Barrow flock is washed before shearing in the pool below the mill, where four men stand to the waist in the stream, and every ewe is thrown in above them, soused, and let go; for which the washers have by custom a pint of strong beer to the score, and drink it as it is earned.

There are six hundred and forty to wash. You ride down at three, when the pens upon the bank are still half full; and you find the pool empty, the barrel upon its side, and the four washers lying under the alders in a row, with the dog keeping the sheep off them.`},
  {id:'ride-ducks', w:() => swAt(1, 'church'), x:() => { const f = tenantOf('church'), p = swPro(f); return `The fly is in the turnips at Church Farm, which have been sown twice, and are twice eaten off in the seed leaf; and Mr Hartopp, who has it out of the Annals of Agriculture that a duck will clear an acre of fly in a morning, has sent over forty of his own in a crate, with his compliments.

${Called(f)} turns them into the Nine Acres at six. By ten they have walked in a body through the hedge, across the lane, and into the horse pond; and there they remain.

“They were very civil ducks, sir,” ${p.he} says, “as far as the gate.”`; }},
  {id:'ride-rickbar', w:() => swAt(1, 'kennet'), x:() => { const f = tenantOf('kennet'), p = swPro(f); return `The hay at Kennet Bottom was carried upon the Saturday, a day sooner than it should have been, with rain coming; and by Wednesday the great rick is so warm that the cat has left off sleeping upon it.

${Called(f)} has an iron bar thrust into the heart of the rick, where it is left while you drink a glass of beer, and then drawn. ${p.He} offers it you by the cool end; and you take hold of the other, as you are meant to do, and let go of it.

They cut the rick open that night by lantern, and make it up again in two.`; }},
  {id:'ride-swarm', w:() => swAt(1), x:() => { const f = swFarm(); return `A swarm has risen out of the straw hives at ${f.name}; and the whole household is in the orchard under it, the mistress with a warming-pan and the door key, and the maids with whatever will ring, since it is known that bees settle to a noise, and that a swarm followed with one may be claimed in any man’s ground.

It settles in ten minutes upon the crown of your hat, which you had hung, for the heat, upon a bough.

You ride home bareheaded. The hat comes back upon the Friday by a boy, brushed, and with a pound of last year’s honey in a jar.`; }},
  {id:'ride-dewpond', w:() => swAt(1, 'longbarrow'), x:() => `There has been no rain these seven weeks. The horse pond at Church Farm is a floor of cracked clay, and water for the cattle is drawn up from the Kennet in barrels, at four barrels to the load; yet upon the top of the Down, which is the highest ground in the parish, the Long Barrow sheep are drinking from a pond that stands within a foot of its brim.

The shepherd says that his grandfather made it, in a week, with chalk, and straw, and two other things.

You ask what two things. He looks at the pond for some time, and tells you that it was made in a week.`},
  {id:'ride-thunder', w:() => swAt(1), x:() => { const f = swFarm(); return `The storm comes up from Hungerford while you are in the yard at ${f.name}; and you sit it out in the kitchen, with the family, the two carters, and a hen.

Every knife in the house is put away in the dresser drawer, and a cloth hung over the looking-glass; the door is set open at the front and at the back, that the bolt, if it should come in, may have its way out again; and the grandmother goes up, at the first clap, into the feather bed.

At five it is over. The beer in the cellar is found to have turned; and you are given milk.`; }},
  {id:'ride-glass', w:() => swAt(1), x:() => { const f = swFarm('church'), p = swPro(f); return `It has rained upon the cut hay nine days out of eleven; and ${swWho(f)}, who has turned the swathes every morning, and seen them wetted every afternoon, takes you into the passage to look at the weather-glass, which was ${p.his} father’s.

It stands at Set Fair. ${p.He} raps it with ${p.his} knuckle, and it stands at Set Fair.

“He has said so since the year ninety, sir. I keep him for the look of the thing; and I go by the pig.”`; }},
  /* Autumn */
  {id:'ride-gleaning', w:() => swAt(2, 'church'), x:() => { const f = tenantOf('church'), p = swPro(f); return `No woman may glean in a field until the last shock is carried out of it, and the sexton has rung the bell at eight; and at Church Farm, though the Forty Acres has been cleared since Tuesday, one shock of wheat stands yet in the middle of it, with a rook upon the top.

There are sixty women and children at the gate, with their bags.

You ask ${called(f)} whether that shock is not dry enough to carry. ${p.He} looks at it, and at the gate, and at you; and it goes into the barn within the hour, upon a wheelbarrow.`; }},
  {id:'ride-largess', w:() => swAt(2), x:() => { const f = swFarm(); return `The last load comes home to ${f.name} as you ride into the lane, with boughs of ash upon the horses’ collars, a boy astride the leader, and the whole company walking behind and shouting; and you are stopped in the gateway by the lord of the harvest, who takes off his hat, and cries largess.

A shilling is the customary answer. You have nothing in your purse under a guinea; and the lord, when he has been allowed to look into it, and is satisfied upon the point, accepts the guinea.

They cheer you as far as the turnpike.`; }},
  {id:'ride-fair', w:() => swAt(2, 'longbarrow'), x:() => { const f = tenantOf('longbarrow'), p = swPro(f); return `${Called(f)} has two hundred wether lambs at Ilsley fair, penned in hurdles upon the hill; and you stand by while a dealer from Hertfordshire handles them, walks off, comes back, and strikes hands upon the bargain.

“What did they make?” you ask, when the dealer is gone.

“One and twenty shillings, sir. It is a ruinous fair.”

At the turnpike you fall in with the dealer, upon a grey cob, who tells you without being asked that he was never so robbed in his life, and that he gave six and twenty.`; }},
  {id:'ride-hiring', w:() => swAt(2), x:() => { const f = swMaster(), p = swPro(f); return `It is the hiring fair at Wyvern, the Thursday after Michaelmas, where the carters stand in the market-place with a twist of whipcord in their hats, and the shepherds with a lock of wool; and ${swWho(f)}, who wants a carter, walks along the row.

${p.He} stops before a man of forty, and asks what he can do; but it is the carter who has the next question.

“Who had your horses last year, master?”

“A man called Giles.”

“And why did he leave?”

You do not hear what answer is made. They are a quarter of an hour about it; and the shilling, when it passes, is taken as a favour.`; }},
  {id:'ride-dibbling', w:() => swAt(2, 'church'), x:() => { const f = tenantOf('church'); return `The wheat goes in by the dibble at Church Farm, a man walking backward with an iron in either hand to make the holes, and his children coming after to drop the seed, three grains to a hole; by which ${called(f)} reckons to save a bushel in the acre, at nine shillings and sixpence for the setting.

You get down, and look into a dozen holes. There are three grains in five of them, and seven grains in four; two have none; and in the twelfth, under a little earth, there is a horn button.

The smallest of the children is four, and is paid with the rest.`; }},
  {id:'ride-ploughing', w:() => swAt(2), x:() => { const f = swFarm(); return `The Agricultural Society gives two guineas, and a coat with plated buttons, to the man who shall plough half an acre straightest and soonest; and eleven teams come to the field behind the George, among them Mr Hartopp’s, with the new iron plough from Suffolk, and old Amos Tull from ${f.name}, with a wooden one that was his father’s.

The judges go down every furrow with a line, and thrust a rule into it at each ten yards.

Tull has the coat. It was cut for a taller man; and he wears it to church upon the Sunday with the cuffs turned back.`; }},
  {id:'ride-rickfire', w:() => swAt(2), x:() => { const f = swFarm(); return `There is a rick alight at ${f.name}, which you see from the Down as a pillar of smoke, and reach in a quarter of an hour; where the whole parish is already in a line from the pond to the yard, and the buckets passing.

You take your place in it, between Jem Pryor and the curate, and hand buckets until dark.

The wheat rick is lost, and half the bean stack. The barn is saved, the thatch of it having been wetted by two boys who sat astride the ridge the whole afternoon; and at nine ${swWho(f)} goes round the yard with a jug, and misses nobody.`; }},
  {id:'ride-eels', w:() => swAt(2), x:() => `The eels run down the Kennet upon the first dark nights of autumn, and the miller takes them in his bucks by the hundredweight; out of which, as you pass the mill, he makes you a present of a dozen, alive, in a wet sack, and ties the sack himself to your saddle.

Your horse does not care for the sack. You are a mile upon the road before he will walk; and at the Hall gate, when the groom takes it down, it is found to have a hole in the corner, and one eel.`},
  /* Winter */
  {id:'ride-hedger', w:() => swAt(3), x:() => `The hedge along the Kintbury lane is being laid by an old man in a leather mitten, who has fourpence the perch for it, and does a perch and a half in a day; and who, when you pull up beside him, goes on with his bill.

You say that it is a fine old hedge.

“Her’s a hundred year old, sir. The old Squire’s father set her, the year of the hard frost.” He bends a pleacher down, and cuts it half through. “He set her crooked.”

You look along it. It is not straight; and at the far end, where he has done, it is straighter.`},
  {id:'ride-pig', w:() => swAt(3), x:() => { const f = swFarm(); return `They are killing the pig at ${f.name}, a Berkshire hog of two years, who hangs already from the beam in the cart shed; and before he is weighed every person in the yard must give a guess, at a penny, the nearest to take the pool.

The carter says nineteen score, and the shepherd twenty; and the dairymaid, who fed him, says twenty-two.

You are asked, as the landlord, to speak last. You walk round the pig, and say seventeen.

He is twenty-two score and four pounds. The pool, which is elevenpence, goes to the dairymaid; and your penny is in it.`; }},
  {id:'ride-fold', w:() => swAt(3, 'longbarrow') && warOn(), x:() => { const f = tenantOf('longbarrow'); return `The Long Barrow ewes are folded upon the turnips at the top of the Down, where the shepherd shifts the hurdles every morning with an iron bar, and sleeps at night in a hut upon wheels, with his dog, a stove, and a horn lantern.

He has not been below the hill since Michaelmas. He asks after the price of mutton, and after ${called(f)}’s knee; and then, as you are turning your horse, he thinks of another thing.

“And the war, sir? Be he still a-going?”

You tell him that it is.

“Ah,” says the shepherd; and he goes back to his hurdles.`; }},
  {id:'ride-drift', w:() => swAt(3, 'longbarrow'), x:() => `It has snowed two days with the wind in the north-east; and forty of the Long Barrow ewes are under the drift in the hollow by the barrow, where nothing shows but the tops of the hurdles.

The shepherd’s dog marks the places, and the men go in after him with poles and shovels. You dig with them from ten until the light goes.

Thirty-seven come out alive upon the third day, having eaten the wool off one another’s backs; and every one of them walks down to the yard.`},
  {id:'ride-smithy', w:() => swAt(3), x:() => `The frost has made glass of every lane in the parish; and as no horse can stand upon it until he has been roughed, there are fourteen at the forge before yours, most of them with a carter at their heads.

The smith would take you first. You say that you will wait your turn; and you wait it, for two hours, upon the bench by the bellows.

You learn, in the course of them, what you gave for the bay mare; what Mrs Bunce said to the butcher; which of the Hall chimneys smokes; and that you are thought, upon the whole, a better judge of a dog than of a horse.`},
  {id:'ride-gooding', w:() => swAt(3), x:() => { const f = swFarm(), p = swPro(f); return `Upon St Thomas’s Day the widows of the parish go a-gooding from farm to farm, each with a bag, for the wheat that is to make their Christmas loaf; and you come into the yard at ${f.name} behind eleven of them.

${swWHO(f)} stands at the barn door with a pint measure and a sack. ${p.He} fills the measure, and has the strike in ${p.his} hand to level it, when ${p.he} sees you at the gate.

The strike is laid down upon the sack. Eleven pints are given, heaped; and the last widow, who is Jem Pryor’s mother, wishes you a merry Christmas before she wishes ${p.him} one.`; }},
  {id:'ride-fog', w:() => swAt(3, 'church'), x:() => { const f = tenantOf('church'); return `The fog comes down upon the hill at three, as you are riding home from the far farms; and in ten minutes you cannot see your horse’s ears, nor tell the track from the turf.

You lay the reins upon his neck, and sit still. He walks for the better part of an hour, down hill, through two gateways, and across what sounds to be a ford; and he stops at last with his nose against a door.

It is the stable at Church Farm, where he was foaled. ${Called(f)} lends you a lantern, and a boy to carry it.`; }},
  /* Any season */
  {id:'ride-pound', x:() => `There is a donkey in the parish pound, taken up on Tuesday in Mr Hartopp’s clover; and the pinder, who has fourpence for every beast he impounds, and a penny a day for its keep, is at the gate of it when you ride by.

Nobody has come to own him, he says, though he has been cried at the church door.

You look over the wall. He is a grey donkey with one white ear; and he has drawn the roller upon your own lawn these six years.

You pay the pinder sixpence, and send the garden boy.`},
  {id:'ride-godson', x:() => { const f = swMaster(); return `At ${f.name} there is a child of three weeks in the cradle, the seventh; and you are asked, in the kitchen, before the whole family, whether you would do them the honour to stand for him.

You say that you will. It is then mentioned that he is to be called after you.

This makes nine of the name in the parish, to each of whom there goes a silver spoon at the christening, and a crown piece every Christmas; and ${steward()}, when he hears of it, rules a new line in the book.`; }},
  {id:'ride-leg', x:() => `The oldest man upon the estate is ninety-one, and sits at a cottage door on the Kintbury lane, in a smock, with his hands upon a stick; and it is the custom that the Squire should stop.

He remembers your uncle as a boy, and the day that the news came of Culloden; and he looks you over, from the boots up, as he has looked over a great many horses.

“The old Squire,” he says, “had a better leg.”

His daughter, who is seventy, tells him to hush; and he says it again, louder, to be sure that you have it.`},
  {id:'ride-book', w:() => !F('crabbeGone'), x:() => `Crabbe rides round with you upon the grey pony, and writes in his book at every gate; and at the last farm you ask what the day comes to.

“I should not, sir, with respect, wish to be understood as saying that it comes to anything, until the carpenter has seen it; but if I am to name a figure, and the roof at Kennet Bottom is to be called a roof, which I should hesitate to call it, then I have set down fourteen wants, sir, at forty-one pounds.”

He turns the leaf.

“And three that I have not set down, as being wants of the tenants’ own making.”`},
  {id:'ride-letter', w:() => warOn(), x:() => `At the end cottage upon the Kintbury lane a woman comes out to your stirrup with a letter, which has lain in the house since Tuesday, nobody there being able to read it. It is from her son, who went for a soldier; and you read it to her from the saddle.

“Dear Mother this coms hopping you are well as it leafs me, we have had Marching and are now at a plase I may not say were. Tell Father the Sarjant is a Barkshire man and nose Hungerford. I have 2 shirts. Send no money for I have a Shilling. Yr loving son Wm.”

She has you read it a second time; and then she puts it behind the clock.`},
  {id:'ride-window', x:() => { const f = swFarm(); return `The window tax falls upon every light in a farmhouse above six, the dairy and the cheese room excepted, if they are so written up; and the surveyor of taxes is expected in the parish upon Thursday.

At ${f.name} there is a man upon a ladder with a pot of black paint. He has lettered DAIRY over the dairy, and CHEESE ROOM over the cheese room; and he is now lettering CHEESE ROOM, with great care, over a window upon the upper floor, through which, as you ride under it, you observe a bed, a wash-stand, and a Sunday coat upon a nail.`; }},
  /* Farms bought since */
  {id:'ride-coldharbour', w:() => !!tenantOf('coldharbour'), x:() => { const f = tenantOf('coldharbour'), p = swPro(f); return `Coldharbour stands upon the top of the hill, with nothing between it and Oxfordshire; where every thorn in the hedge leans to the east, and ${called(f)} comes out to you with ${p.his} hat tied down under ${p.his} chin by a handkerchief.

You speak, in the lee of the barn, of a belt of beech upon the north side, to break the wind; and you ask how long ${p.he} supposes it would be in growing.

“Forty year, sir, to do any good.” ${p.He} considers it. “My grandson would take it very kind.”`; }},
  {id:'ride-starveall', w:() => !!tenantOf('starveall'), x:() => { const f = tenantOf('starveall'), p = swPro(f); return `At Starveall the soil is four inches deep upon the chalk; and in the best field of it the barley stands so thin that ${called(f)} can walk you through the middle of the piece without treading upon an ear.

But along the headland there are heaps of flints, picked, and squared up, and counted. The turnpike trust gives eighteen pence a load for them, delivered; and ${p.he} has sold two hundred load since Lady Day.

“They come up fresh every winter, sir,” ${p.he} says. “I never knew them fail.”`; }},
  {id:'ride-commonpiece', w:() => !!tenantOf('commonpiece'), x:() => { const f = tenantOf('commonpiece'), p = swPro(f); return `The house at Common Piece is of new red brick, and stands by itself in the middle of what was the common, with not a tree about it higher than a gooseberry bush.

The old footpath from the village to the Kintbury lane ran over that ground before there was a house; and as nobody has told the parish that it is stopped, the parish walks it still, in at the yard gate, and out between the pump and the kitchen door.

Four persons go through while you sit there. Each of them wishes ${called(f)} good morning; and ${p.he} wishes it them.`; }},
  {id:'ride-rooksnest', w:() => !!tenantOf('rooksnest'), x:() => { const f = tenantOf('rooksnest'), p = swPro(f); return `There are two hundred nests in the elms at Rooksnest; and ${called(f)} will tell you to a peck what the birds have had of ${p.his} seed barley, which this year is six bushels.

You offer to bring four guns in May, when the young ones are upon the boughs, and thin them.

${p.He} thanks you, and would rather not. The rooks were there in ${p.his} grandfather’s time; it is well known what becomes of a house when they leave it; and ${p.he} has put down six bushels to the rooks, in ${p.his} book, between the tithe and the land tax.`; }},
  {id:'ride-withymead', w:() => !!tenantOf('withymead') && (S.season === 3 || S.season === 0), x:() => { const f = tenantOf('withymead'), p = swPro(f); return `Withy Mead is a farm in summer, and in winter the better part of it is river; so that ${called(f)}, who cuts fourteen acres of osiers, and sells them to the basket-makers of Reading, keeps a punt in the cart shed, between the wagon and the plough.

You ask to be shown the boundary upon the south side.

${p.He} takes you out to it in the punt, and finds it with the pole.

“Here, sir.” ${p.He} strikes something under the water. “That is your gate-post.”`; }},
  {id:'ride-maddle', w:() => !!tenantOf('maddle'), x:() => { const f = tenantOf('maddle'), p = swPro(f); return `Maddle Farm is seven hundred acres of down, in fields of sixty and eighty acres; and it is the business of a morning to find ${called(f)} upon it.

A boy at the yard gate says that the master is in the Hundred Acres. A man hoeing in the Hundred Acres says that he was there, and is gone to the sheep. The shepherd says that he went down an hour ago to the house.

You ride back to the house; where ${p.he} has waited dinner for you since two, and is standing at the door with ${p.his} watch in ${p.his} hand.`; }}
);

const swTitled = () => typeof held === 'function' && (held('knight') || held('baronet'));
OUTCOMES.dine.push(
  /* Any season */
  {id:'dine-precedence', x:() => `Dinner is announced; and Mrs Tamworth and Mrs Loveday, whose husbands were put into the commission of the peace upon the same day, arrive together at the drawing-room door, where each begs that the other will go first.

They are still begging at the end of two minutes, with fourteen persons standing behind them, and the soup upon the table.

Henrietta settles it. The ladies shall go in, she says, by the dates of their marriages; and Mrs Loveday, who has given out for some years that she was married from the schoolroom, walks in second.`},
  {id:'dine-absent', x:() => `When the cloth is drawn every gentleman must give a lady, who is to be drunk in a bumper; and the names go round the table from your left, the Colonel giving a duchess, and the curate, after some pressing, Miss Loveday.

Old Mr Tamworth, when it comes to him, gives Miss Arabella Finch.

Nobody under sixty has heard of her. She is drunk standing; and Mr Tamworth, having set down his glass, tells the curate that she had the lightest foot in Berkshire, and that she married a clergyman in the year sixty-one, and went into Northumberland.`},
  {id:'dine-pineapple', earl:true, x:() => `There is a pine-apple in the middle of the dessert, upon the silver stand, among the grapes. It is the property of a fruiterer in Reading, who lets it out at half a guinea the evening, upon the understanding that it shall come back to him whole; and it has this month presided, to Henrietta’s certain knowledge, at the Tamworths’, and at the Archdeacon’s.

Lady Cullerne, who was at both, says that she will trouble you for a slice.

You cut it. The fruiterer’s bill comes upon the Thursday, at two guineas and a half.`},
  {id:'dine-thirteen', x:() => `The Archdeacon sends his excuses at three; and at four, when the company is in the dining-room, and has its hands upon the chairs, Mrs Loveday counts the covers aloud.

She will not sit down thirteen. Her mother sat down thirteen at Abingdon, in the year eighty-four, and buried an aunt within the twelvemonth.

A groom is sent for the curate, who lodges over the schoolhouse, and who comes in twenty minutes, having dined at two upon a rabbit; and under Mrs Loveday’s eye he goes through the soup, the fish, the saddle of mutton, and both the puddings.`},
  {id:'dine-coachmen', earl:true, x:() => `The port giving out at eleven, you go down yourself for the key; and in the servants’ hall you find the nine coachmen of the county about the long table, with the cold sirloin, a cheese, and the great copper jug.

They stand up. The eldest of them, who is Lord Cullerne’s, proposes your health, with three times three; and it is drunk.

At one the carriages are called. Mr Loveday drives his own home, upon the box, in his evening shoes; and his coachman goes inside, between the ladies.`},
  {id:'dine-hartopp', x:() => `It is Mr Hartopp’s turn to dine the county; and as he is not a man to lose sixteen opinions when he may have them for a dinner, every dish is an experiment, and is announced with its cost.

The bread is one third potato, which is a saving of twopence in the quartern loaf. The mutton is of his new Leicester cross, fed upon oil-cake to eleven stone at fourteen months; and the pudding is made without eggs.

“You will give me your candid judgement,” he says, with his pencil out.

Colonel Tamworth gives it. Mr Hartopp writes it down.`},
  {id:'dine-castle', earl:true, w:() => S.chars.cullerne.r > -2, x:() => `You dine at Cullerne Castle, where the kitchen is a hundred and ten yards from the table, across an open court; and where the dinner, which is of two courses and twenty-four dishes, by a French cook, upon silver, is carried the whole distance by nine footmen walking in file.

It arrives cold. The gravy has set upon the plates.

Lord Cullerne sits at the foot of his table before a boiled fowl and a pint of port, which are brought to him from the housekeeper’s room.

“Don’t touch any of that,” he says to you, of the dishes. “I never do. It’s for the county.”`},
  {id:'dine-moon', x:() => `The county dines out by the almanack, no coachman within ten miles being willing to take the Wyvern road without a moon; and your cards were sent for the Thursday, when she is at the full.

Upon the Thursday she is behind a cloud from five o’clock. The Lovedays come at half past four, by the lanes, with a footman walking at the horses’ heads; and the Tamworths at six, on foot, with their carriage lamps in their hands, having left the carriage in the ford.

The Colonel dines in a pair of your stockings.`},
  {id:'dine-account', x:() => `The housekeeper’s book lies open upon the library table the morning after, at the page for the dinner:

“Fish by the Coach, 1. 18. 0. Butcher, 7. 10. 0. Poulterer, 2. 4. 0. Grocer and Confectioner, 4. 6. 0. Wine, 11. 11. 0. Wax Lights, 0. 18. 0. Two Waiters from the George, 0. 10. 0. Corn and Hay for 18 strange Horses, 1. 16. 0. Beer and Supper to 9 Coachmen, 1. 7. 0. Glass broke, 0. 19. 0. Cards, 0. 6. 0. To the Cook for her Trouble, 1. 1. 0. Sundries, 0. 14. 0. In all, 35. 0. 0.”

You write beneath it, in pencil, that sixteen dined, and that it comes to two pounds three shillings and ninepence a head.`},
  {id:'dine-newcomer', earl:true, x:() => `The gentleman who has bought Enborne Lodge is asked to meet the county, which has not yet made up its mind about him; and he comes in a new chariot, with a wife in diamonds, and praises everything upon the table by guessing what you gave for it.

At the second course Lady Cullerne enquires, across three persons, from what part of the world his family comes.

“From Cheapside, ma’am. My father was a hosier there forty years, at the sign of the Golden Leg; and I should be glad to think I was half so good a one.”

Lord Cullerne asks him to take wine.`},
  {id:'dine-apothecary', x:() => `The apothecary from Wyvern is asked to make the sixteenth; and between the soup and the cheese he is consulted, in a low voice, by eleven of the other fifteen.

There are two livers, a deafness, the Colonel’s old wound, and a carriage horse; and Mrs Loveday has a sensation, which she describes to him during the whole of the fish.

He answers every one of them. He sends no bill for it; but he is seen to be helped three times to the venison, and he takes home in his pocket, wrapped in a napkin, the better part of a cold partridge.`},
  {id:'dine-prague', x:() => `After tea Miss Tamworth is led to the instrument, and plays the Battle of Prague; which has in it the word of command, the cannon, the trumpets, the cries of the wounded, and a Turkish quickstep, and lasts eleven minutes.

The Colonel stands at her shoulder to turn the leaves, and names each movement to the room as it comes.

“The attack. The Prussians. That is grape.”

At the cries of the wounded old Mr Tamworth wakes, and asks whether anybody is ill.`},
  {id:'dine-townhours', earl:true, w:() => S.year >= 1800, x:() => `Your cards say four o’clock, at which hour the county has dined since the Conquest; and at four the county is in the drawing-room, all but Lord and Lady Cullerne, who since their last winter in town do not sit down before six.

You wait until half past. The dinner is then served, and eaten; and at six, as the ladies are rising, the Castle carriage is heard upon the gravel.

Everything is brought back. Fourteen persons sit and watch two dine; and Mr Loveday, who cannot see a dish go by him, has the turbot a second time.`},
  {id:'dine-subscription', earl:true, x:() => `With the wine there goes round a paper for the Wyvern soup kitchen, upon which every gentleman is to write his name, and a sum against it, in the sight of his neighbours.

Lord Cullerne begins it with twenty guineas. The Colonel writes ten, and Mr Loveday, who has looked at the Colonel’s, ten; and it comes down the table by fives and by threes until it reaches Mr Hartopp, who puts on his spectacles, reads the whole of it through from the top, and writes two.

You have the paper next. You write five; and Hartopp, when he sees it, takes the paper back, and makes his two a three.`},
  {id:'dine-tour', x:() => `The Lovedays bring a guest, a gentleman from London, who is writing a Tour through the Southern Counties, in two volumes quarto, with plates.

He says very little. But he has a small book beside his plate, with a pencil in it; and as it is not known what he may put down, the county is upon its best behaviour from the soup. The Colonel does not swear. Mrs Tamworth speaks of Cowper. Mr Hartopp gives him the rainfall.

After the cheese you get a sight of the page. He has written, “Hatherley. A good saddle of mutton. Inn at Wyvern dear.”`},
  /* Spring */
  {id:'dine-mud', w:() => swAt(0), x:() => `It is the first week of March; and the lanes are such that a carriage which goes into them may be looked for again in May.

Of sixteen who were asked, seven come, upon horseback, the ladies riding pillion behind their grooms, with their dinner gowns pinned up under a horseman’s cloak, and their satin shoes in a bag.

Mrs Bunce has dressed for sixteen. The seven do what they can; and the Bishop’s chaplain, who walked the last mile, does the rest.`},
  {id:'dine-rhubarb', w:() => swAt(0), x:() => `There is nothing in the garden in March; and Henrietta, who has it from a lady in Bath, sends up at the second course a tart made of the stalks of rhubarb.

Nobody at table has met with rhubarb before, but out of a gallipot.

“I take it,” says old Mr Tamworth, “in powder. Ten grains, at night.”

The tart goes round, and each lady has a very little of it, with a great deal of sugar. The Colonel has two helps, and asks at breakfast, by a note, what the dose should have been.`},
  {id:'dine-fast', w:() => swAt(0) && warOn(), x:() => `The King has proclaimed a General Fast for the Wednesday, that the nation may humble itself, and implore a blessing upon His Majesty’s arms; and as your cards for that day were out before the proclamation, the county keeps the fast at your table.

It is kept upon salt cod, with egg sauce, and parsnips; after which there is a lobster, as being also a fish, and a dish of stewed carp, and a pudding of rice, and a cheese.

The Bishop’s chaplain says grace after it, at some length. He has made, he says, a very tolerable fast.`},
  /* Summer */
  {id:'dine-turtle', w:() => swAt(1), x:() => `A cousin of the Lovedays, who is in the West India trade, sends you from Bristol a live turtle of sixty pounds, with a paper of directions; and it is put, until the day, into the stone trough in the stable yard.

It is there nine days. The stable boys feed it with cabbage, and the gardener’s children are brought to see it; and by the Saturday it has a name.

Upon the Thursday the county dines upon mock turtle, made with a calf’s head, which is thought excellent. The other is in the horse pond; and it comes to the bank when the boy whistles.`},
  {id:'dine-archery', earl:true, w:() => swAt(1), x:() => `After dinner the ladies shoot at the butts upon the lawn, in green, for a silver arrow; and the gentlemen bring out their wine to the terrace, to judge.

Miss Tamworth puts three in the gold. Mrs Loveday puts one through the cucumber frame. Lady Cullerne looses six, with great composure, in the direction of the shrubbery, and sits down.

The judges confer over the decanter for some minutes; and the silver arrow is given, by the voice of them all, to Lady Cullerne.`},
  {id:'dine-peas', earl:true, w:() => swAt(1), x:() => `It is a point of honour between your gardener and Lord Cullerne’s, which of them shall send up the first green peas; and the fourth of June being the King’s birthday, and the day of your dinner, a dish of them comes in with the ducks.

There is a spoonful apiece for sixteen.

“Peas,” says Lord Cullerne. “I’ve none. M’ fellow says the tenth.”

He eats his spoonful, and looks about him for more; and next morning your gardener is found to have a new hat, and no explanation of it.`},
  /* Autumn */
  {id:'dine-mushrooms', w:() => swAt(2), x:() => `Mr Loveday, who is a botanist, comes to dinner with a basket of funguses, gathered by himself that morning in Hanger Wood, which he desires may be stewed in butter and sent up.

They are sent up. He names them to the table in Latin, helps himself, and passes the dish; and it goes the whole way round, and returns to him as it left.

The county watches him through the second course, and through the dessert. He goes home at eleven in excellent health; and at eight next morning there are four grooms at his door with enquiries.`},
  {id:'dine-run', w:() => S.season === 2 || S.season === 3, x:() => `The hounds met at the turnpike in the morning; and nine of the gentlemen who dine with you were out, and come to table in their scarlet.

The run is described, between the soup and the dessert, five times. In the Colonel’s it was fifty minutes, and in Mr Loveday’s an hour and ten; the fox is killed in the open by one gentleman, and goes to ground in Hanger Wood by another; and old Mr Tamworth, who saw it from his gig, has him over the river.

The ladies withdraw early. The fox is run again, with the nutcrackers.`},
  {id:'dine-visitation', w:() => swAt(2), x:() => `It is the Archdeacon’s Visitation; and the clergy of eleven parishes dine afterwards at the George, at an ordinary of three shillings, with the churchwardens, and such of the gentry as have livings to give.

You sit among the curates, at the low end, where the talk is of what each has a year, and of how far he rides for it. There is a great deal of mutton eaten at that end, and very little left.

When the reckoning comes round, you tell the waiter that the low end is yours. It is one pound seven; and you are thanked in Latin.`},
  /* Winter */
  {id:'dine-twelfth', earl:true, w:() => swAt(3), x:() => `There is a Twelfth cake from the confectioner at Reading, iced, with a crown upon it; and after dinner the characters are drawn out of a hat, every person to keep the one he draws until midnight.

The Colonel is the King. Mrs Loveday is Queen, and gives him her hand upon it. The curate draws Sir Tunbelly Clumsy; Lady Cullerne draws Dolly the Dairymaid, and lays the paper down by her plate without remark; and the Bishop’s chaplain is found to be Signor Macaroni.

You have Jack Mum; whose part, by the rule printed upon the ticket, is to say nothing.`},
  {id:'dine-smoke', w:() => swAt(3), x:() => `The wind is in the east, in which quarter the dining-room chimney has not drawn since your uncle altered it; and by the time the soup is upon the table the footmen at the sideboard can be made out only by their stockings.

The windows are thrown up. It is the week before Christmas, and there is snow upon the sill.

The county dines so, for two hours, with a clear view of one another; the ladies in their pelisses, the Colonel in his hat, by leave of the company, and old Mr Tamworth with the hearth-rug over his knees.`},
  {id:'dine-mummers', earl:true, w:() => swAt(3) && S.year >= 1803 && S.year <= 1814, x:() => `The mummers come into the hall while the county is at dessert; and the dining-room doors are set open, that the company may see them.

There is Father Christmas with a broom, and Saint George in ribbons. The Turkish Knight, whom Saint George has killed in that hall every winter since the Crusades, wears this year a cocked hat laid crossways, and one hand in his waistcoat, and is announced as Boney.

He is killed twice, by desire. The Doctor brings him to life with a pill; and Lady Cullerne sends him out a shilling, upon the head of which he is killed again.`},
  /* By the year, and by the squire */
  {id:'dine-powder', w:() => S.year === 1795 && S.season >= 1, x:() => `Mr Pitt has laid a guinea a head upon hair powder; and it is the first dinner of the county since the certificates were to be taken out.

Old Mr Tamworth comes as white as he has come these fifty years, with the certificate in his pocket-book, which he shows. The Colonel has paid for himself, and for two footmen. Mr Loveday and the curate are in their own hair, the curate’s being red.

Mr Hartopp is powdered, and has paid nothing. He says, when the Colonel asks him across the table, that it is flour, and that he grew it.`},
  {id:'dine-cheap', w:() => cheap(), x:() => `Wheat is at ${wheatNow()} shillings; and when the ladies have withdrawn, every gentleman at the table is found to have the same question to ask, and to be unwilling to ask it first.

It comes at the third bottle, from the Colonel. What has Mr Loveday thought of doing for his tenants at Michaelmas?

Mr Loveday has not thought. He would be glad to hear what Mr Tamworth has thought; and Mr Tamworth looks to you.

The decanter goes round twice more. Nobody names a figure; and the county goes home at midnight knowing what it knew at four.`},
  {id:'dine-paris', w:() => S.year === 1802 && S.season >= 2, x:() => `It is the peace; and Mr Loveday, who went over in June with eleven thousand other persons, is home from Paris, and dines with you upon the strength of it.

He saw the First Consul review his Guards, from a window, at four francs the window. He is a little man, and sits a white horse ill. The dinners are dear, and there is no salt upon the table.

The ladies desire to know what is worn. Mr Loveday looks at his plate, and says that it is muslin; and Mrs Loveday, who was with him, says that it is not a great deal of muslin.`},
  {id:'dine-comet', w:() => S.year === 1811 && S.season >= 2, x:() => `The comet has stood over the stable clock every clear night since the harvest; and when the cloth is drawn the whole company goes out upon the terrace, with their glasses in their hands, to look at it.

The Colonel takes it for the end of Bonaparte. Mr Hartopp, who has kept a register, lays the wheat harvest to it, and the wasps. The curate says that it is distant from us, by Dr Herschel’s computation, one hundred and thirty millions of miles.

“Then it is no affair of ours,” says old Mr Tamworth; and he goes in to the fire.`},
  {id:'dine-cossack', earl:true, w:() => S.year === 1814 && S.season >= 1, x:() => `The Emperor of Russia has been in London, and the King of Prussia, and old Marshal Blücher; and Mrs Loveday, who was in town for the fortnight, saw all three of them in one afternoon, from a hired chair in Piccadilly.

She has also shaken hands with a Cossack. He had a beard, and a lance of eleven feet; and he took her shilling very civilly.

The county hears her to the end of the second course. Lady Cullerne then mentions that the Emperor dined at the Castle upon his road to Oxford, and found fault with the beds.`},
  {id:'dine-nelson', w:() => S.year === 1805 && S.season === 3, x:() => `The news of Trafalgar has been in Wyvern nine days; and there is not a gentleman at your table who has not a piece of crape upon his arm.

When the cloth is drawn you give the King, and then the Fleet. The third is drunk standing, and in silence.

Old Mr Tamworth cannot get up from his chair without help. The Colonel takes him under one arm, and the curate under the other; and he stands so, between the two of them, with his glass held out, a full minute after the rest have sat down.`},
  {id:'dine-gruel', earl:true, w:() => gouty(), x:() => `The physician has put you upon a regimen for a month, of gruel, toast and water, and a boiled whiting; and it is your month to dine the county.

You carve the haunch for fifteen. You send down the claret, and pass it; you help Lady Cullerne to the jelly, and the Bishop’s chaplain, twice, to the fat.

At your own place there is a basin, with a spoon in it.

“You eat nothing,” says the chaplain, with his mouth full. “You do not do your own table justice.”`},
  {id:'dine-frank', w:() => !!F('mp'), x:() => `A Member of Parliament may frank ten letters in a day, by writing the direction in his own hand, with his name in the corner; and you have not been Member a month before the county has done the sum.

After tea Mrs Loveday has a letter for her sister at Exeter, if it would not be a trouble. Mrs Tamworth has two. The curate’s mother lives at Carlisle; and Mr Hartopp has brought eleven covers ready folded, for the Board of Agriculture, and takes it that tomorrow’s ten are not yet spoken for.

You sign until the ink gives out.`},
  {id:'dine-sirthomas', w:() => swTitled() && !F('henriettaAway'), x:() => `It is the first time that the county dines with you since the Gazette; and the household has been a week in learning what you are now to be called.

The footman at the door announces the company to Sir ${firstName()} and her ladyship, without a fault. Mrs Bunce has had the new arms piped in sugar upon the trifle.

But old Daniel, at the sideboard, has said “Mr\u00A0${S.sur}” for thirty years; and he says it at the fish, and corrects himself, and says it at the cheese; and the third time, bringing the port, he says nothing at all, and bows.`}
);

OUTCOMES.sessions.push(
  /* Any Sessions */
  {id:'sessions-oaths', x:() => `By the Act against profane swearing a day labourer pays one shilling for every oath, a person under the degree of a gentleman two, and a gentleman five; and the keeper of the Speen gate deposes that a young man in a curricle, being asked for ninepence, swore at him fourteen separate times.

The Chairman supposes that the defendant, who travels for a house in the hop trade, will be content to answer it at two shillings.

He is not content. He keeps his own curricle, and has an uncle a clergyman.

He is fined as a gentleman, three pounds ten; and he bows to the Bench as he pays it.`},
  {id:'sessions-testament', x:() => `Eleven witnesses have been sworn, and four prisoners sent down upon the strength of what they said, when the twelfth, who is a Methodist, and reads, turns over the book in his hand before he will kiss it.

It is bound in black calf, with a clasp. It is also the second volume of Burn’s Justice of the Peace, which the clerk took from the shelf in the dark.

A Testament is borrowed from the gaoler’s wife. The eleven are fetched back out of the Bear, and sworn again; and nine of them say what they said before.`},
  {id:'sessions-constable', x:() => `Each parish must find a constable for the year, who is to serve without pay; and the men returned by the vestries come before you, one after another, with the reasons why it cannot be they.

One is a dissenter, and one is seventy. A baker cannot leave his oven, and a miller his mill; and the man from Shefford has served already, in the year eighty-eight, and has the staff at home to prove it.

There is one name upon the list that does not answer. He is a wheelwright of Inkpen, and it is his busy season; and the Bench swears him in his absence, with one voice.`},
  {id:'sessions-lane', x:() => `The parish of Hatherley is presented for the state of the Kintbury lane, which the surveyor swears to be founderous, and unsafe for the King’s subjects, for the space of a mile.

As you are the principal inhabitant of Hatherley, you leave the Bench while it is heard, and stand below, beside the churchwarden, with your hat in your hand.

The parish is fined twenty pounds, to be laid out upon the lane. The Chairman observes, looking at nobody, that he has been along it; and when it is done you go up the three steps again, and sit down in your place, to try a man from Kintbury.`},
  {id:'sessions-players', x:() => `Nine persons are brought up as rogues and vagabonds, having acted King Richard the Third in a barn at Wyvern without the licence of any magistrate, at sixpence the front bench.

King Richard speaks for the company. He is a small man with a cold; he has a wife, who is Lady Anne, and four children, who are the army; and he lays his hand upon his heart, and offers to quit the county by Friday.

They are discharged upon it. The Chairman desires to know where they will next perform, and is told Marlborough, which is in Wiltshire; and he writes it upon his blotting paper.`},
  {id:'sessions-cunning', x:() => `A woman of Inkpen, who is called wise, is charged under the Vagrant Act with pretending to discover lost goods by the turning of a sieve upon a pair of shears; for which she took a crown of a farmer, who had lost six silver spoons.

It appears that the sieve turned at the name of his dairymaid; and that the spoons were found, next morning, in the dairymaid’s box.

“Then what is your complaint?” says the Chairman.

The farmer says that a crown was too much.

She is discharged. Two of the Bench are observed to take down the name of her village.`},
  {id:'sessions-apprentice', x:() => `The parish children are bound out to the farmers by turns, each occupier being obliged to take the child that falls to him, or to pay ten pounds; and it is Mr Hartopp’s turn, and the child is a girl of nine.

He has brought a paper. Her board to the age of twenty-one, at one and ninepence a week, with clothes, and shoes twice a year, and a doctor once, comes by his reckoning to eighty-six pounds four shillings; against which he sets her labour, at nothing for five years.

The order stands, the Bench tells him. He lays ten pounds upon the clerk’s table, and asks for a receipt.`},
  {id:'sessions-tippling', x:() => `The landlord of the Bell is informed against, for suffering tippling in his house during the hours of Divine service upon Sunday the ninth.

The informers are the two churchwardens of the parish, who left their pew at the First Lesson, in the discharge of their office, to see what was doing at the Bell.

The Chairman asks at what hour they came out of it again.

They consult together. It was, they believe, about four in the afternoon; and they went in, the elder adds, with the greatest reluctance.`},
  {id:'sessions-jury', x:() => `Twelve farmers are shut up at noon to consider of their verdict, upon a man charged with taking a bundle of faggots; and by the law they can have neither meat, drink, fire nor candle until they are agreed.

At one they are eleven to one. The one is a maltster of Thatcham, who has doubts. At two the bailiff reports through the door that he has them still; and at three, that he has been heard to mention them less.

The verdict comes in at twenty minutes before four, and is Not Guilty. Dinner at the Bear is upon the table at four.`},
  {id:'sessions-shilling', x:() => `A woman is charged with uttering a base shilling in Wyvern market; and the shilling is handed up, that the Bench may be satisfied of it.

It goes along the row. Each magistrate rings it upon the desk, and the Colonel bites it; and when the clerk holds out his hand at the far end, there is nothing to put into it.

Twelve gentlemen look upon the floor. The Chairman, to save the time of the court, supplies a shilling from his own pocket, which the clerk rings, out of habit, before he lays it by.

That is base too.`},
  {id:'sessions-asleep', x:() => `Old Mr Tamworth has sat upon the Bench at every Sessions for forty-four years, and for the last six of them has slept from the swearing of the jury until dinner.

He wakes when a verdict is given, says “Six months,” and sleeps again. The clerk does not enter it.

Today he says it to a turnpike trust, to an appeal against the poor rate of Lambourn, and to the county Treasurer; and at three, a pickpocket being found guilty as he opens his eyes, he says it once more, and the Chairman lets it stand.`},
  {id:'sessions-treasurer', x:() => `The Treasurer lays the county’s accounts upon the table to be passed. There is the gaol, and the Bridewell, and four bridges; the carriage of vagrants; and for the entertainment of His Majesty’s Judges at the last Assizes, during four days, a hundred and eighteen pounds.

A magistrate from the Wantage side, who is new, asks to hear the particulars of that.

They are read. Among them are thirty-one dozen of wine.

There is a silence. Fourteen of the gentlemen present dined with the Judges upon the four days; and the account is passed, the new magistrate alone holding up no hand.`},
  {id:'sessions-peace', x:() => `Two women of Kintbury, who live at either side of one wall, have each sworn the peace against the other; and each, as she is sworn, tells the Bench the same history, with the names changed about.

There is a hen in it, and a clothes line, and a word that the clerk will not write.

Both are bound over in ten pounds, to keep the peace for a year. Neither has ten pounds, nor a friend who has; and it is the Chairman who finds the way of it, by which each of them becomes surety for the other.

They go out by the one door, together.`},
  {id:'sessions-toll', x:() => `A farmer of Boxford, sooner than pay at the Speen gate, took his cart round it, through a gap, and across a field of clover; and the trust, to make an example of him, has brought it to the Sessions.

The toll is fourpence halfpenny.

There are three attorneys in it, and a surveyor with a plan of the field, drawn to scale and coloured; and it is argued two hours, whether a gap is a road.

He is fined ten shillings. The attorneys’ bills, as they are afterwards told over at the Bear, come to eleven pounds; and the gap is stopped with a hurdle.`},
  {id:'sessions-teamduty', x:() => `Every farmer who keeps a team owes the roads of his parish six days in the year, with a cart, two horses, and two able men; and the surveyor of Chieveley complains of the manner in which one of them has paid it.

He sent, for the six days, a cart with a hole in the bed. He sent one horse, which is blind. For the two able men he sent his grandfather, who sat upon the bank; and a boy.

“How old is the boy?” says the Chairman.

The boy is produced. He is seven; and he tells the Bench that he carried the stones in his hat.`},
  {id:'sessions-fees', x:() => `A labourer from Welford, who has lain eleven weeks in gaol for a sheep, is tried, and found Not Guilty; for it was another man’s dog, and another man’s sheep.

He does not leave the dock. The gaoler has a word with the clerk; and the clerk explains to the Bench that there is thirteen and fourpence owing upon him for fees, without which no prisoner, by the custom of the gaol, can be discharged from it.

He has fourpence.

The Chairman takes off his hat, puts a shilling into it, and sends it along the row; and it comes back with nineteen.`},
  /* By the Sessions */
  {id:'sessions-overseers', w:() => swAt(0), x:() => `At Easter the overseers of every parish bring in their books to be allowed; and you are given those of Shefford, in which the relief of the poor for the year is set down by the week, in a good hand.

To Widow Lane, 1s. 6d. To Jas. Holt, a pair of shoes, 4s. To a coffin for Holt’s child, 5s.

Upon the last leaf there is a line by itself: “To Ale at the Vestry, upon 11 several Occasions, when the State of the Poor was taken into Consideration, 4l. 11s.”

You sign the book. It is the only line in it that every ratepayer in Shefford has agreed to.`},
  {id:'sessions-bathing', w:() => swAt(1), x:() => `Four boys of Wyvern are charged with bathing in the Kennet, at noon, without a stitch upon them, to the scandal of the public; and the complaint is Mrs Loveday’s, who saw them from her drawing-room.

The Chairman asks how far the drawing-room may be from the river.

It is three hundred yards, across the park.

“And you knew them for boys, ma’am, at that distance?”

Mrs Loveday says that she was not satisfied until she had sent upstairs for Mr Loveday’s glass.

The boys are told to go higher up the stream.`},
  {id:'sessions-haymakers', w:() => swAt(1), x:() => `The Irish come over for the hay harvest, and walk from Bristol, and sleep in the barns; and nineteen of them are before you, taken up at Thatcham upon the Saturday night, for a riot.

No two tell it alike. It began about a hat. Their own account, which is given by all the nineteen at once, is that there was no riot, but a conversation.

The constable has a black eye. So have eleven of the prisoners.

There are four hundred acres of grass down between Newbury and Reading, and rain coming; and the Bench finds that it was a conversation.`},
  {id:'sessions-orchard', w:() => swAt(2), x:() => `Three boys are charged with robbing the Archdeacon’s orchard; and the constable lays the stolen property before the Bench, in a basket, being two dozen of ribston pippins.

The Archdeacon is an hour in proving them his. The hall is close; and the basket stands upon the desk, within reach of nine magistrates.

When the Chairman asks for the apples, that the eldest boy may be confronted with them, the clerk hands up the basket. There are in it eleven cores, laid neatly.

The boys are discharged, there being no evidence.`},
  {id:'sessions-gleaner', w:() => swAt(2), x:() => `A farmer of Lambourn has a widow before the Bench for gleaning in his wheat stubble against his will; and his attorney reads from the report of a cause in the Common Pleas, by which it was settled, ${numWords(S.year - 1788)} years since, that the poor have no right at law to glean.

The Bench hears him out. It is the law, the Chairman says, and he is obliged to the gentleman for reading it.

She is found to have trespassed. The damage is assessed at one farthing, which the Chairman pays; and the farmer, as he has not asked for costs in time, has his attorney to settle with.`},
  {id:'sessions-cold', w:() => swAt(3), x:() => `It is the Epiphany Sessions, in a black frost. The ink is frozen in the clerk’s standish; the Bench sits in its great-coats, with a hot brick to every pair of feet; and the prisoners come up from the Bridewell with their hands under their arms.

An old man, taken up at Speen for begging, is given a month.

He thanks the Bench. He asks, very respectfully, whether it could be made three, as the weather stands; and upon the Chairman’s looking at him, he says that he had as lief name April.

It is made three.`},
  {id:'sessions-bull', w:() => swAt(3), x:() => `By the will of a butcher of Wokingham, dead these hundred years, a bull is baited in that market-place upon St Thomas’s Day, and afterwards cut up for the poor; and a clergyman of the town petitions the Sessions to put it down.

He is heard with attention. It is a brutal sport, and the Bench is of one mind upon it.

The clerk then reads the will. The poor of Wokingham have the beef at Christmas, and the offal; and the hide is to find shoes for their children.

The petition is ordered to lie upon the table. It has lain there before.`},
  /* By the year */
  {id:'sessions-quota', w:() => S.year <= 1796, x:() => `By Mr Pitt’s Act every county must find its quota of men for the Fleet, and Berkshire a hundred and eight; of which the parishes of Hatherley and Kintbury are to furnish one between them, or to pay thirty pounds.

No man of either parish has offered. The overseers have therefore bought one. He is a tailor of Reading, of five feet two, who was in the gaol there for debt; and he has cost them twenty-five guineas, and a pair of shoes.

He is brought in, and looks about him cheerfully. The regulating captain passes him, there being nothing in the Act about height.`},
  {id:'sessions-forestaller', w:() => dear(), x:() => `Wheat is at ${wheatNow()} shillings; and a dealer of Newbury is indicted for forestalling, in that he met a farmer’s cart upon the road, a mile short of the market, and bought eleven sacks out of it before the bell had rung.

The Bench has not had a forestaller before it these thirty years, and is very ready for one. The Chairman speaks of him for a quarter of an hour.

It is then asked who laid the information. It was a miller of Speen, who had come out upon the same road, to the same cart, and was ten minutes behind.

Both are told to buy in the market.`},
  {id:'sessions-parole', w:() => S.year >= 1804 && S.year <= 1813, x:() => `A lieutenant of the French marine, who is a prisoner upon his parole at Reading, has been found beyond the milestone that bounds it, by a mile and three quarters; and there is ten shillings, by the Transport Board’s notice, to whoever shall bring such a one in.

He was brought in by a farmer of Shinfield, at whose gate he was taken, with a nosegay.

The Frenchman bows to the Bench. He regrets infinitely; he had lost his road.

“He has lost it, your worships, every Sunday since Whitsun,” says the farmer; who has four daughters, and takes the ten shillings.`},
  {id:'sessions-cowpox', w:() => S.year >= 1801, x:() => `The overseers of Wyvern desire leave to have the poor of the parish inoculated with Dr Jenner’s cow-pock, at half a crown a head, by the apothecary; and the Bench, which has heard of it, debates the thing for an hour.

The Colonel has seen a print in London, of persons who had it done, and they had horns. The Archdeacon doubts whether it be lawful to put the humours of a beast into a Christian.

Old Mr Tamworth asks whether it answers. He is told that it does.

“Then let the poor have it first,” he says; and it is so ordered.`}
);

OUTCOMES.home.push(
  /* The pocket-book */
  {id:'home-clocks', x:() => `“At home all the Week. Wound the eight Clocks on Monday Morn’ as usual, no two of them agreeing. Set the whole by the Sun-dial at Noon on Tuesday. Rubbed the old Pointer for the Mange with Brimstone and Hog’s-lard. To a poor lame Sailor at the Door gave 0. 0. 6. The Hall Clock gained 9 Minutes by Saturday.”`},
  {id:'home-radishes', w:() => swAt(0), x:() => `“Did not go out of the Parish. Wind N.E. and very sharp. Sowed Radishes and two Rows of early Pease under the South Wall with my own Hand. The Rooks building in the Elms. Had a Calf’s Head for Dinner to day and a Gooseberry Tart, the first. Paid the Sweep for 9 Chimnies 0. 4. 6.”`},
  {id:'home-pike', w:() => swAt(1), x:() => `“Very hot all the Week. Dined in the Garden three Days upon cold Tongue and a Sallad. Caught a Pike in the lower Pond on Thursday with a live Frog, he weighed 7 Pound and had a Duckling in him. Had him rosted for Dinner on Friday with a Pudding in his Belly. Recd. of the Miller for 2 Loads of Hay 6. 6. 0.”`},
  {id:'home-nonpareils', w:() => swAt(2), x:() => `“At home. Fair and still. Gathered the Apples, 11 Bushels of Nonpareils and 4 of Golden Pippins, and laid them in the Loft upon Straw. Brewed on Wednesday. A Swarm of Wasps in the Brewhouse, had them smoked. Shot at a Wood-pigeon from the Library Window and missed him. To the Glazier for a Pane in the Greenhouse 0. 1. 9.”`},
  {id:'home-pump', w:() => swAt(3), x:() => `“Hard Frost all the Week, the Pump froze on Tuesday and was thawed with a Kettle. Kept the House. Killed a Pig, he weighed 14 Score. Sent a Spare-rib to the Curate and a Chine to old Mrs Loveday. Read Prayers to the Servants on Friday Evening, the Roads being too bad for Church. Gave the Ringers 0. 5. 0.”`},
  /* Any season */
  {id:'home-shades', x:() => `A man comes to the door with a machine in a box, who takes profiles at a shilling, in black paper, and frames them for sixpence more; and Henrietta has him into the breakfast parlour, where he does the whole family in a morning.

Yours has a second chin. You were not aware of it, and you say so; upon which he takes his scissors, and removes it, and charges nothing.

Henrietta sits three times. The third is hung over the chimney-piece; and the first two, when you look for them, are not to be found.`},
  {id:'home-prayers', x:() => `Being at home, you read prayers to the household each morning before breakfast, in the hall, with the family upon chairs and the servants along the wall by order of wages.

Upon the Thursday you turn over two leaves, and read them the Collect for the day before.

Mrs Bunce does not stir. The footmen do not know one Collect from another. But the scullery-maid, who is twelve, and stands the last in the row, has had them all by heart since she was at the Sunday school; and you can see her lips moving a line ahead of you, to the end.`},
  {id:'home-tillotson', w:() => !ended('library'), x:() => `You spend the week in setting your uncle’s library to rights, which is eleven hundred volumes, and three hundred of them sermons; and you take down every book, and beat it, and put it up again.

Out of the fourth volume of Tillotson there falls a letter. It is to your uncle, from a lady, upon a single sheet; the date is June, 1761; and it is plain that he did not do what it begs of him.

You read it through at the window. Then you put it back into the fourth volume, at the place, and Tillotson upon the top shelf.`},
  {id:'home-curate', x:() => `The curate comes up on Tuesdays and Fridays, when you are at home, for a hit at backgammon and his supper; and he has lost to you, at twopence the game, for six years, with a regularity for which you have never altogether accounted.

Upon the Friday he throws double sixes three times together.

He looks at the dice, and at you. He has you gammoned, and cannot help it; and he is some minutes in finding where he may put his men without winning.

You take fourpence out of your waistcoat, and push it across the board. He begs your pardon.`},
  {id:'home-notathome', x:() => `You have given orders that you are not at home; and the Lovedays’ carriage, coming up the avenue at noon, is told so at the door.

You are at that time in the kitchen garden, in your shirt, with a spade, earthing up the celery; and as the carriage turns upon the gravel, there is a full view of you over the wall.

Mr Loveday, from the window, takes off his hat. You take off yours.

Nothing further passes; and upon the hall table, when you come in, there are two cards, with the corners turned down.`},
  {id:'home-fifthly', w:() => !F('gallDead'), x:() => `You are in your own pew upon the Sunday, which has a curtain, a carpet, and a fireplace; and Dr Gall preaches upon the Epistle to the Romans.

At forty minutes he comes to “fifthly”. The children of the Sunday school have been asleep since thirdly, and the churchwarden since the text.

It was your uncle’s custom, when the Doctor had gone on long enough, to poke the fire. You take up the poker, and lay it down; and take it up again.

The Doctor hears it. He looks over his spectacles at the pew, and proceeds to sixthly.`},
  {id:'home-battledore', w:() => kittyHome(), x:() => `It rains for six days; and Kitty has you into the long gallery after breakfast, to play at battledore and shuttlecock, the two of you to keep it up between you as long as you are able.

The first morning it is forty. By Thursday, with your coat off, it is two hundred and eleven.

Upon the Saturday you keep it up four hundred and twelve times, and are stopped by the dinner bell. Kitty writes the number upon the wainscot in pencil, behind the door, with the date; and it is found that your uncle’s is above it, with three hundred and six.`},
  {id:'home-ancestor', x:() => `Henrietta has the pictures down in the dining-room, that the walls may be washed; and when they go up again there is one more than there are names for.

He is a gentleman in a brown wig, with a hand upon a globe. The inventory of your uncle’s time has him as “A Man, Unknown, from the back stairs.”

Henrietta considers him for two days. On the Wednesday he has a nose that is in your family; by Friday he is your great-great-uncle Josiah, who was at Blenheim; and he is hung over the sideboard, between your grandfather and the Dutch fish.`},
  {id:'home-ringers', x:() => `It is your birthday; and at seven in the morning the six bells of Hatherley are rung for it, as they were for your uncle, by six men who look afterwards for their beer.

They have it at the kitchen door, with five shillings. They then go back to the tower, to thank you; and they thank you until noon.

There is more beer. At three they are ringing still, though not all six of them together; and it is ${steward()} who goes down with half a crown apiece, and the understanding that it is given them to leave off.`},
  {id:'home-tooth', x:() => `You have a tooth that will not let you leave the house; and there are two ways of dealing with it. A dentist will come out from Reading, with an instrument, for a guinea and his chaise. The barber at Wyvern will do it for a shilling, with the key.

You send for the barber.

He draws the tooth next to it, which was sound, and which he shows you with some pride, as coming out whole. He is then directed to the other.

He will not hear of two shillings. One was the bargain, he says; and the second he does for love.`},
  {id:'home-cellar', x:() => `You go through the cellar with the book, which has not been done since Lady Day; and Daniel carries the candle.

There should be fourteen dozen of the old port, by the book. You count the bin, and make it eleven dozen and four.

Nobody has the key of that cellar but yourself and Daniel, and you say as much.

Daniel sets down the candle, and counts the bin himself, touching every bottle. He is some time about it. He makes it fourteen dozen; and he holds the book for you, while you write fourteen.`},
  {id:'home-aunt', w:() => !F('auntMarried') && !F('jointureSold'), x:() => `Your aunt ${S.sur} comes from Cheltenham for a week, with her maid, a footman, nine boxes, and her own tea.

She has the fire lit in her room at six. She tells the gardener how the asparagus beds were laid in her father’s time; she hears the housemaids their catechism; and she lets it be known at dinner, upon the Wednesday, that she has not yet made up her mind about her will.

She stays three weeks. When she goes, there is a guinea for each of the servants, and for you her opinion that the house was better kept by your uncle.`},
  {id:'home-wig', w:() => S.year >= 1796 && S.year <= 1804, x:() => `Not a gentleman under fifty wears a wig in London now; and you come down upon the Monday, when no company is looked for, in your own hair, which is cut short, and is a good deal greyer than you had supposed.

The footman, opening the door of the breakfast parlour, looks over your shoulder for his master.

It is cold about the ears. By Wednesday you have a nightcap for the evenings; and upon the Friday a housemaid, coming into the library with the coals, finds you at the table in the old wig, reading, with the door shut.`},
  {id:'home-gig', w:() => kittyHome(), x:() => `Kitty desires to be taught to drive; and you take her out in the gig, behind the old grey, who is twenty-two, and has not been known to exceed a walk since the peace of eighty-three.

She has the reins by the lodge. At the bottom of the avenue the grey sees his stable across the park, and trots; and the near gate-post, which is of stone, with a ball upon it, comes away with the wheel.

Nobody is hurt. Kitty walks home beside you, leading the horse, and asks at the door whether she may try the curricle.`},
  /* Spring */
  {id:'home-physic', w:() => swAt(0), x:() => `It is the first week of spring; in which Henrietta, as her mother did, physics the household, with brimstone and treacle, from a jar, by the table-spoon.

The servants have it standing in a row before breakfast. The dogs have it in butter. The gardener’s boy is fetched in from the frames.

You are in the library, with a book. Henrietta comes in with the jar under her arm, and the spoon; and as she remains by your chair, and says nothing whatever, you open your mouth.`},
  {id:'home-shrubbery', w:() => swAt(0), x:() => `Henrietta means to have a shrubbery upon the east lawn, with a serpentine walk through it, and a seat; and she has it laid out upon the grass with forty stakes and a ball of twine, by the gardener.

She looks at it from the drawing-room window on Monday, and moves the walk a yard to the left. On Tuesday it is seen from above stairs, and goes back.

The gardener follows her with the mallet for five days. Upon the Saturday he drives in the fortieth stake, which is where it was on Monday; and he asks you privately whether he may now begin to dig.`},
  {id:'home-almanack', w:() => swAt(0), x:() => `There is nothing to be done out of doors; and you read the family the whole of the new Moore’s Almanack, with the Hieroglyphic, and the weather for every day in the year.

For this week Dr Moore gives “fair and frosty”. It has rained since Sunday.

About the middle of the month some great personage is to be in danger. There will be news from the North, and a death among the crowned heads of Europe, or else not.

Mrs Bunce has a copy of her own in the housekeeper’s room; and the linen is not washed upon any day that it marks with a cross.`},
  /* Summer */
  {id:'home-corks', w:() => swAt(1), x:() => `Henrietta has made nine dozen of elder-flower wine, by Mrs Tamworth’s receipt, which is bottled in June, and laid down in the cupboard under the great stairs.

At two in the morning of the Thursday there is a report in the house, and then four more.

You are upon the landing in your shirt, with your uncle’s blunderbuss; the footman is below you, with the poker; and it is the kitchen-maid who opens the cupboard door, and is struck upon the forehead by the sixth cork.

Seven dozen are saved. They are tied down with string, and moved to the dairy.`},
  {id:'home-syllabub', w:() => swAt(1), x:() => `Henrietta will have a syllabub made as her grandmother had it, under the cow; for which a china bowl, with a pint of cider in it, and sugar, and a nutmeg, is carried out upon the lawn, and the red cow led round from the yard by the dairymaid.

The family sits to watch. The cow is milked into the bowl, and it froths as it ought.

It is then that she sees the dogs. The bowl goes one way, and the dairymaid the other.

A second syllabub is made in the dairy, with a whisk, and brought out upon a tray; and Henrietta says that it is not the same.`},
  {id:'home-wicket', w:() => swAt(1) && edmundAt() === 'home', x:() => `Edmund sets up a wicket upon the lawn, of two stumps and a bail, and desires that you will take the bat; he having learnt at school, he says, to bowl a ball that turns.

His first comes in from the off, and you do not see what becomes of it until the bail is down. The second does the same.

Henrietta is scoring, under the cedar, upon the back of a letter.

To the third you put out your leg. It strikes you upon the shin; and Edmund, who is very civil about it, says that by the new laws that is out too.`},
  /* Autumn */
  {id:'home-moon', w:() => swAt(2), x:() => `It is the harvest moon; and after supper, the night being as light as the day, Henrietta puts on her cloak, and proposes that you should walk up to the Down.

You go by the church path, and through the stubbles. The last wagons are still out at Church Farm; and from the top you can see the lanterns moving in the Forty Acres, and hear the men.

She takes your arm upon the hill. Neither of you finds anything to say, coming down; and you are in the avenue before either remarks that it is past eleven.`},
  {id:'home-damsons', w:() => swAt(2), x:() => `Mrs Bunce has the kitchen from Monday for the damsons, of which there are four bushels; and after them the quinces, the crab jelly, and the walnuts to pickle.

No dinner can be dressed while the preserving pans are upon the fire. The family dines for five days upon cold beef, in the breakfast parlour, with the windows shut against the wasps; and the whole house, to the garrets, smells of hot vinegar.

Upon the Friday evening a saucer is sent in to you, with a tea-spoon. It is the scum of the damson cheese; and you are given to understand that it is a mark of favour.`},
  /* Winter */
  {id:'home-pruning', w:() => swAt(3), x:() => `Being at home, and the weather open, you take the knife to the wall-fruit yourself, having read a treatise upon it; and you prune the peaches, and the old apricot by the door, in the course of two mornings.

The gardener stands by with the ladder. He has had the charge of those trees for nineteen years; and he says that he never saw it done so before.

Upon the third morning you are in the library. He is then seen from the window to go along the wall with a basket, taking up what you cut off, and looking at each piece before he lays it in.`},
  {id:'home-servantsball', w:() => swAt(3), x:() => `Upon Twelfth Night the servants have their dance in the hall, with the fiddler from the Bell, a bowl of punch, and a bough of mistletoe hung from the lamp; and it is the rule of the house that the family should open it.

You lead out Mrs Bunce, who is in her black silk, and goes down the middle with her eyes upon the wall. Henrietta stands up with the coachman.

He has driven her nineteen years, and never until tonight seen her face for more than a minute together; and he dances the whole of it looking over her head, as he would at the road.`},
  {id:'home-skates', w:() => swAt(3), x:() => `The lower pond will bear; and you send up to the lumber room for your skates, which you last had on at Oxford.

Henrietta is put upon a kitchen chair, in her muff and tippet, and pushed across the ice by a footman. The gardener’s children make a slide along the edge.

You strike out for the middle. You were thought to cut a very pretty figure of eight, the winter of the great frost; and you tell the footman so, when he and the gardener have got you to the bank.`},
  /* While Henrietta is from home */
  {id:'home-place', w:() => !!F('henriettaAway'), x:() => `You keep at home; and you dine each day at four, at the foot of the long table, with a footman behind your chair.

There are two places laid, as there have been these twenty years. You look at the other through the soup; and on Tuesday, without your having spoken of it, it is not there.

The table is very long without it. On Wednesday you eat your mutton, and say nothing; and upon the Thursday, when you come in, the second place is laid again, with the napkin folded, and the glass.`},
  {id:'home-tray', w:() => !!F('henriettaAway'), x:() => `There being nobody to see it, you have your dinner brought to the library upon a tray; and you eat it at the fire, with your feet upon the fender, and a book against the decanter.

By Wednesday the dogs are upon the sofa. By Friday you have smoked a pipe in the drawing-room, which was never done in that room since it was built.

Mrs Bunce has all the windows of it open on Saturday, in the frost, from eight until noon; and nothing is said to you upon the subject, at that time or afterwards.`}
);

OUTCOMES.town.push(
  {id:'town-lodgings', w:() => !inTown(), x:() => `You have the first floor of a house in Clarges Street for ten weeks, at eight guineas a week; and upon the last Saturday the landlady sends up her account of what was not included in it.

“To Fires in the Dressing-room, 3l. 3s. To the Use of the Castors, 10s. 6d. To Blacking, 14s. To a Chair-woman, when your own Servants were from home, 1l. 1s. To the Loan of a Door-knocker of a superior Pattern, 5s. To Wear of the Stair-carpet by Morning Callers, 2l. 2s.”

You pay it. She curtseys, and hopes that she shall see you next year; and the knocker is taken off as your chaise comes round.`},
  {id:'town-panorama', x:() => `You pay a shilling apiece in Leicester Square, and go up a dark stair into the Panorama; where the Grand Fleet lies at Spithead all round you, upon ten thousand square feet of canvas, under a sky.

Henrietta is giddy, and holds by the rail. A lady from Norwich asks the attendant whether the water is real.

There is an old seaman among the company, in a glazed hat, who goes round the whole of it with his stick, naming the ships; and at a seventy-four upon the left he stops.

“That’s her,” he says to you. “I had three dozen in her, off Ushant. They have her very like.”`},
  {id:'town-gallery', w:() => (S.year <= 1801 || S.year === 1805) && !F('mp'), x:() => `You have an order for the gallery of the House of Commons, from the county Member; and as the gallery holds a hundred and twenty, and the orders given out are four hundred, you are at the door by noon, with a sandwich.

The House meets at four. At six Mr Pitt rises, upon the Ways and Means. He is up two hours and forty minutes, without a note; and you understand, towards the close of it, that you are to pay a good deal more.

Mr Fox follows him. You have then been upon the same bench for nine hours; and you hear the first sentence.`},
  {id:'town-draper', x:() => `Henrietta has something to match at the great shop in Pall Mall, and will not be ten minutes; and you wait for her in the carriage, at the door.

There are eleven other carriages in the line, with a gentleman in each. At the end of half an hour you know them all by sight. At the end of an hour the one before you has got down, to ask what you think of the wheat; and the one behind has lent you his newspaper.

She comes out at ten minutes before four, with a boy carrying it. You take leave of them both, as of old friends.`},
  {id:'town-handkerchief', w:() => !inTown(), x:() => `Coming out of Drury Lane, in the press at the door, you lose a silk handkerchief from your tail pocket, which was one of a dozen that Henrietta hemmed, and marked with your cipher.

Your landlady’s son, who is clerk to an attorney, says that there is no mystery where it is; and next morning he walks you to Field Lane, by Saffron Hill, where the handkerchiefs hang at every door upon lines, by the hundred.

Yours is at the third shop, with the mark still in the corner. The woman asks three shillings for it, and takes two; and she tells you that it is a very good silk.`},
  {id:'town-road', x:() => `It is fifty-eight miles to Hyde Park Corner, and you post it in a day, with your own chariot, and four horses from the George.

You change at Speenhamland, at Reading, at Maidenhead, and at Hounslow. There are eleven turnpikes; four ostlers, who look at a shilling; and four pair of post-boys at threepence a mile, who expect sixpence.

At Salt Hill the landlord stands at his door, and bows you in to a cold fowl that you did not order, at nine shillings.

You are set down in Brook Street at seven, for nine pounds eleven. The same sum, Henrietta observes, keeps a footman a year.`},
  {id:'town-cards', x:() => `Henrietta sends the footman round each morning with her cards, forty at a time, in a case; and each afternoon she goes through the cards that have been left in return, upon the hall table, and enters them.

By the end of April she has left three hundred and eleven, and had two hundred and ninety.

The twenty-one are gone over at breakfast, by name. Nine are out of town, and may be forgiven; six are in mourning; and five she never liked.

The last is Lady Salt; and Lady Salt’s card comes at noon, by a porter, with a corner turned down, and the ink not dry.`},
  {id:'town-museum', w:() => S.year >= 1803 && S.year <= 1807, x:() => `The British Museum is shown to the public by ticket, in companies of fifteen, at the hours of eleven and one; and yours is taken round by an under-librarian with a watch in his hand, who has another company at his heels.

You see the stuffed birds at a walk. You see the manuscripts, the minerals, and the South Sea curiosities; and you are allowed half a minute before a black stone from Egypt, which the French dug up, and which has three sorts of writing upon it.

Henrietta asks what it says.

“It is not known, ma’am,” says the under-librarian. “This way.”`},
  {id:'town-astley', w:() => S.year >= 1800, x:() => `You have had the Opera, and the Ancient Music, and a lecture at the Royal Institution; and upon the last Friday, nothing else offering, you take a box at Astley’s Amphitheatre, over Westminster Bridge.

A horse fires a pistol, and lies down dead. Another takes tea at a table. A man rides round the ring upon three at once, standing, with a boy upon his head, and all the lamps are lit by a monkey.

Henrietta does not speak for two hours. In the coach she says that it was very low; and at Hatherley, for a month, the county hears of nothing else.`},
  {id:'town-attorney', x:() => `You call upon your attorney in Lincoln’s Inn, about the title to the Kennet meadows; and you are shown into a room with a tin box in it, among forty others, that has your name upon the end in white paint.

He has nothing to tell you. The other side has not answered; counsel has the papers; it will be Michaelmas term.

You are with him nine minutes. In the bill, which follows you into Berkshire, it is “To attending you, when you called to enquire, and informing you that there was at present nothing to communicate, 6s. 8d.”; and beneath it, “To writing to you therewith, 3s. 6d.”`},
  {id:'town-tractors', w:() => S.year >= 1798 && S.year <= 1803, x:() => `Every person of fashion has this year a pair of Mr Perkins’s Metallic Tractors, from America, which are two pointed rods of three inches, the one of brass and the other of steel, in a red morocco case; and which, being drawn over the part affected, carry off the rheumatism, the gout, and the tooth-ache.

They are five guineas the pair. Lady Salt has two pair.

Henrietta draws them along your shoulder for twenty minutes every night for a fortnight. You do not find it worse; and upon the day you leave town it is in the Morning Post, that a physician at Bath has done as much with two rods of painted wood.`},
  {id:'town-return', x:() => `You come home upon the tenth week, by the Bath road, with eleven boxes, and a bonnet in a case upon Henrietta’s knee.

The limes in the avenue were bare when you left it, and are in full leaf. The dogs meet the chariot at the lodge, and run with it to the door, where the whole household is upon the steps; and Mrs Bunce is at the head of them, in her cap.

${steward()} is in the library, with the book. You ask him what has happened at Hatherley in ten weeks.

The pump has been mended, he says; and the brown cow has calved.`}
);

OUTCOMES.fishing.push(
  {id:'fishing-alderman', x:() => `The water is taken at sixty pounds by a clergyman of Oxford, who is the author of a treatise upon the artificial fly, and brings two pupils.

Under Kennet bridge there has lived, for eleven years, a trout that is known in the parish as the Alderman. Every boy in Hatherley has let down a worm to him. Your uncle tried him with a minnow, the summer before he died.

The clergyman has him out upon the third evening, with a small dun fly, in the sight of half the village. He weighs seven pounds and a quarter; and he is put into a glass case at the George, where nobody from Hatherley goes in to look at him.`},
  {id:'fishing-seine', x:() => `Your sixty pounds are paid by a fishmonger of Reading; and it is found, when he comes, that he has read the paper more carefully than ${steward()}, for there is not a word in it about a rod.

He brings a net of forty yards, a punt, and four men. They draw every pool from the mill tail to the bridge in two days, and go off upon the third with a covered cart.

Lord Cullerne has the water below you. His keeper comes up at the end of the week, to say that his lordship has been out three evenings without a rise; and that his lordship desires to know what you have done with the river.`},
  {id:'fishing-officers', x:() => `The officers of the regiment at Newbury take the fishing between nine of them, at sixty pounds, and drive over upon most afternoons in a break, with their rods, their servants, and a hamper from the mess.

Very little is caught. But there is a tent upon the bank by the mill, with a flag; and a fiddle is heard from it as late as eleven.

By the third week no girl in the village can be found for an errand after four o’clock. The curate preaches upon it. Three mothers come to the Hall, and ask for Henrietta; and the miller’s eldest daughter has a new bonnet, of which nothing is known at the mill.`},
  {id:'fishing-hatches', x:() => `A gentleman from Bath gives sixty pounds for the two months; and it is a condition of his paper that the water shall be kept at a fair height for the fly, by which is meant that the mill hatches shall not be drawn between sunrise and dusk.

The mill cannot grind without the hatches are drawn.

It grinds, for May and June, at night. The miller’s man is asleep in the day, and the miller awake at all hours; and every farmer who sends corn must fetch his flour by lantern.

The gentleman kills nineteen brace. The parish has had its bread a day late for nine weeks, and knows whose paper it was.`},
  {id:'fishing-pryor', x:() => `The water goes to a sugar-baker from Bristol, at sixty pounds; who desires to have a man of the place upon the bank, to keep it quiet, and asks at the Bell who knows the river best.

There is only one answer to that. He engages Jem Pryor, at twelve shillings a week, and a hat with a gold band.

No bailiff upon the Kennet was ever so well acquainted with his duty. In the first fortnight he has turned off the bank two of his own brothers, his wife’s uncle, the smith’s boy, and the curate; and he has shown the sugar-baker a hole under the alders, that Mudge has been eleven years in looking for.`},
  {id:'fishing-patients', x:() => `A physician of Bath, who holds that there is nothing for the nerves like the sight of running water, takes the Kennet at sixty pounds for such of his patients as can bear the journey; and they come to the George by the half-dozen, with their attendants.

They are wheeled down to the bank at eleven, in chairs, and set along it at twenty yards. Each has a rod, a footman to bait it, and a rug.

Nobody in Hatherley objects to them. But the meadow by the bridge has been called the Hospital since the second week; and the carrier, as he goes by, asks the nearest how he finds himself today.`},
  {id:'fishing-worm', x:() => `The gentleman who has taken the water is a great stickler for the fly; and you have signed a paper, without reading the whole of it, by which nobody is to fish between the mill and the bridge until the first of July with any other bait.

Upon a wet evening in May you take your old rod down to the alders, and a tin of worms, as you have every wet evening in May since you were nine.

He comes upon you there, in an oilskin cape. He is very civil. He is sure that it is an oversight; and he offers you, if you care for it, a day upon your own river, with his second rod.`},
  {id:'fishing-tradesmen', x:() => `It is the Wyvern Angling Society that gives you sixty pounds; which is the grocer, the saddler, the apothecary, both the attorneys, and the man who keeps the Bell.

They have every one of them had your custom for years, and stood in their doors with their hats off to have it. They are now to be met in your meadow upon any fine evening, in their shirt sleeves, each with a rod and a can of beer.

“A pleasant evening, neighbour,” says the saddler, when you ride by.

You say that it is. He is in the right of it; he has paid his ten pounds.`},
  {id:'fishing-complaint', x:() => `The water is let to a Mr Budd, of Basinghall Street, at sixty pounds; from whom, in the last week of May, ${steward()} has a letter.

“Sir, I beg leave to acquaint you that I have now been eleven days upon the water, and have taken in that time two trout, an eel, and a boot. I am informed at the inn that there were fish in it in the late Squire’s time. I shall be obliged by your stating to your principal, that I look for some abatement; and remain, Sir, your humble servant.”

${steward()} writes to him that the fish were let as they stood. The boot is Mudge’s.`}
);

OUTCOMES.grazing.push(
  {id:'grazing-sheep', x:() => `A grazier out of Wiltshire gives seventy pounds for the summer’s grass, and turns four hundred sheep into the park; which, having eaten the far side of it, come up in a body to the house.

There is nothing between the park and the breakfast parlour but a sunk fence, and the gravel. They stand upon the gravel. Henrietta, pouring out the tea, has eleven of them looking in at her through the glass.

Upon the Thursday the hall door is left open, for the heat; and the footman, coming to lay the cloth, finds a ewe upon the stairs.`},
  {id:'grazing-geese', x:() => `The geese for the London market are walked up out of Somersetshire in droves, at eight miles a day; and a dealer, who has three thousand upon the road, gives seventy pounds to rest them in your park for a fortnight.

They are heard from the turnpike. They are heard, Mrs Loveday sends word, at her house, which is a mile and a half.

At four in the morning they wake together. Henrietta has the windows shut, in June, and wool in her ears; and no person can cross the park to church, upon either Sunday, in anything but pattens.`},
  {id:'grazing-cowgates', x:() => `${swCap(steward())} lets the park by the head, to the cottagers, at a pound a cow for the summer; and there are seventy cows in it by the first of May, belonging to fifty families.

They are milked where they stand. At five in the morning, and again at five in the afternoon, there come up the avenue fifty women and girls, with their pails and stools, and sit down to it under the limes; and those who sing, sing.

The village thinks it the best thing that was ever done at Hatherley. Henrietta, who now has her tea at the back of the house, has not yet been brought to say so.`},
  {id:'grazing-mowers', x:() => `The grass of the park is sold standing, at seventy pounds, to the man who horses the Bath coaches from Reading; and he sends down eleven mowers to cut it for hay.

They begin with the dew, at a quarter before four, under the east front. There are eleven scythes to be whetted; and each man whets his own at the end of every swathe, with a stone, for the space of a minute.

Henrietta’s windows are upon the east front. She comes down to breakfast upon the Tuesday at six, and upon the Wednesday at five; and on Thursday she orders the carriage, for her sister’s.`},
  {id:'grazing-bull', x:() => `A breeder of Lambourn gives seventy pounds for the park; and with forty heifers he sends his bull, which took the cup at Ilsley, and is led out to it by two men with a pole.

The church path from the Hall goes straight across the park, by the old thorn. The bull has taken a liking to the thorn.

Upon Sunday the family goes to church by the lodge and the turnpike, which is two miles, upon foot, the coachman not being allowed to put to for so short a way; and Henrietta walks the whole of it in her lilac sarsnet, and does not once look at you.`},
  {id:'grazing-note', w:() => !F('henriettaAway'), x:() => `You have seventy pounds of a Newbury butcher for the park; and upon the fourth morning there is a note upon your dressing-table, folded, with a wafer.

“Mrs ${S.sur} presents her compliments to Mr ${S.sur}, and begs to be informed whether the red cow now in the green-house is one of those that pay. If she is, Mrs ${S.sur} will say nothing of the geraniums. If she is not, Mrs ${S.sur} would be glad to have her taken out.”

You go down to the green-house. She is one of those that pay; and she has eaten the myrtle as well.`},
  {id:'grazing-navy', w:() => warOn(), x:() => `A contractor to the Victualling Board takes the park at seventy pounds, to finish a hundred Devon oxen for the Fleet; and they come in at the lodge with the broad arrow upon every rump, in tar.

Henrietta is three days without speaking of them. Upon the fourth, the Tamworths calling, she leads Mrs Tamworth to the window herself.

“We thought it right,” she says, “to do something for the Navy.”

Mrs Tamworth is a good deal struck by it. The oxen tread down the laurels that night, and are in the rose-garden by morning; and Henrietta, who has now a character to keep up, says that she is glad the poor fellows will have it.`},
  {id:'grazing-drover', w:() => S.year >= 1799, x:() => `Two hundred black cattle come in from Cardiganshire, upon their road to Barnet fair, with four drovers, and a dozen dogs that are to find their own way home; and the head drover takes the park for a month at seventy pounds.

He pays in the notes of a bank at Llandovery, with an ox engraved upon them, which Mr Tidmarsh turns over twice, and takes at a shilling in the pound under.

The drovers sleep at the lodge. They sing in the evenings, in Welsh, in four parts, hymns of nine verses; and Henrietta, who can make out neither the words nor when they will end, has the drawing-room shutters closed at seven.`},
  {id:'grazing-flies', x:() => `The park is let at seventy pounds to a dealer in Scotch cattle; and it is a dry June.

With the cattle there come the flies. They are in the dining-room by the end of the first week, and upon the ceiling of every bedroom by the end of the second.

There is a saucer of treacle in each window. The pictures are covered with gauze; the family dines with a footman to wave a bough of elder over the meat; and Henrietta has made a calculation, which she lays before you upon the Saturday, that at seventy pounds they have been let in at about a farthing the thousand.`}
);

OUTCOMES.shooting.push(
  {id:'shooting-fox', x:() => `Your hundred pounds are paid by a gentleman in the Baltic trade, who has shot a good deal in Essex; and you sign his deputation.

Upon the fourth of October, in Hanger Wood, something red gets up out of the bracken before his dog. He is a quick shot. He brings it down at thirty yards, and carries it into the George by the brush, to have it weighed.

Nobody will weigh it. The ostler will not hold his horse.

The Hunt meets at the turnpike upon the Monday; where forty gentlemen take off their hats to Henrietta, and not one of them, during the whole of the morning, finds that he has anything to say to you.`},
  {id:'shooting-bag', x:() => `The shooting is taken, at a hundred pounds, by three gentlemen of the Stock Exchange, who keep a book of everything that falls to them, and send ${steward()} a copy of the page at the end of each week.

“Monday. Partridges, 4 brace. Hares, 1. Tuesday. Partridges, 1. A Land-rail. A white Owl, taken for a Woodcock. Wednesday. Rain. Thursday. Pheasants, 2. A Turkey-cock, at Church Farm, rising unexpectedly, 14s. paid. Friday. A Pointer, the property of Mr B., slightly.”

The owl had lived in the tithe barn for nine winters; and there is no farm in the parish at which that is not known.`},
  {id:'shooting-sermons', x:() => `A Mr Pinnock, of Leadenhall, has the shooting at a hundred pounds; and for a month there go up to London by the Bath coach, from the George, three hampers a week, directed to his house, and marked BOOKS.

It is against the law to sell game, and against the law to buy it; and you have been nine years upon the Bench that says so.

Upon the last Tuesday in October the bottom comes out of a hamper in the inn yard, before the coach, the landlord, two attorneys, and Lord Cullerne’s groom. There are in it fourteen brace of partridges, and a hare; and Mr Pinnock, by the card nailed to the lid, is a poulterer.`},
  {id:'shooting-mudge', x:() => `The gentleman who has the shooting is a tallow-chandler of Southwark, with a new gun; and Mudge, by the terms of the paper, is to go out with him.

You ask Mudge at the end of the week how they do.

“He’ve killed a hen, sir. Sitting.” Mudge looks into his hat. “He calls the dogs ‘my dear’. He said ‘Good morning’ to a hare, sir, on Thursday, and took off his hat to her; and when I told him there was a cock pheasant in the kale, he asked me which end of the field I should like him to stand.”

“And what did you say?”

“I said the other, sir.”`},
  {id:'shooting-card', x:() => `The shooting is let to Mr Sheldrake, of Mark Lane, at a hundred pounds; who is a hospitable man, and has cards printed.

One of them comes to you. “Mr Sheldrake requests the Honour of ${inFull()}’s Company on Thursday the 9th, to shoot the Hatherley Coverts. A cold Collation at One.”

You decline it. It is your own wood, and you would rather not be given cold beef in it.

But he has sent another to the Castle; and Lord Cullerne, who has shot Hanger Wood by your uncle’s leave and yours since he was a boy, reads his aloud at Wyvern market, to eleven persons, from the steps of the George.`},
  {id:'shooting-boundary', x:() => `By the deputation that you have signed, the gentleman who gives you a hundred pounds is, in the eye of the law, your gamekeeper; and on the tenth of October he follows a winged bird over the bank at the top of Hanger Wood, and is taken, on the far side of it, by two of Lord Cullerne’s men.

They ask him his name, and whose servant he is. He tells them, as he has been instructed.

The summons comes to the Hall upon the Friday. It is for “Thomas Wragg, gamekeeper to ${S.name}, Esquire, taken in pursuit of game upon the manor of the Earl of Cullerne”; and you are to hear it yourself, at the next Sessions, if you choose to sit.`},
  {id:'shooting-sunday', x:() => `The two gentlemen who have taken the shooting are from Birmingham, and in a large way of business; and as they cannot be spared from it above three days together, they do not lose one of the three.

Upon the Sunday morning, in the second lesson, there is a shot in Hanger Wood, and then another.

The curate stops. He goes on, and there is a third; and he is stopped in this manner, through the Litany and the sermon, fourteen times, with the whole church counting.

In the porch nobody speaks of it. But there is not a man who does not look, as he puts on his hat, toward your pew.`},
  {id:'shooting-barley', x:() => { const f = swFarm('church'); return `There is a late piece of barley at ${f.name}, of nine acres, which is not cut upon the first of September; and the gentleman who has the shooting, with two friends and five dogs, walks it from end to end in line, the birds being in it.

They kill three brace. ${swWHO(f)} is at the Hall next morning before you have breakfasted, with a paper.

“To Barley trod and shed, 9 Acres, at the Loss of 2 Bushels an Acre, 4l. 1s. To a Gate left open, and 11 Pigs in the Clover, 10s. In all, 4l. 11s.”

You pay it, out of the hundred. The gentleman, when he is told, says that he saw no barley.`; }},
  {id:'shooting-lesson', x:() => `A hundred pounds are paid down for the season by a young man who has lately come into a brewery, and who tells Mudge, upon the first morning, that he has never yet let off a gun.

Mudge takes him into the stable yard. A hat is set up upon a stick, at fifteen yards, before the coach-house door; and the household looks on from the windows.

By noon he has hit the door. By three he has hit the stable clock, which stops at eleven minutes past; and it is upon the second day, a little before dusk, that the hat is seen to move.

It is Mudge’s hat. He asks leave, the next morning, to wear his old one.`}
);

OUTCOMES.underwood.push(
  {id:'underwood-baker', x:() => `The furze and the bavins from the top of Hanger Wood, nine acres of them, go at eighty pounds to the baker at Wyvern, who heats two ovens, and has them carted in a week.

That ground has warmed the lane since before the Hall was built. A woman might carry home as much as she could bear upon her back, on a Saturday, and nobody ask her name.

The lane has no ovens of its own. It buys its bread at Wyvern, as it always did; and it is the opinion of the lane, that in every quartern loaf this winter there is a halfpenny for the baking, and the fire is theirs.`},
  {id:'underwood-colliers', x:() => `A charcoal burner from the Forest gives eighty pounds for the fall in Cuckoo Copse, and comes to burn it where it lies, with his wife, his two brothers, and seven children.

They build a hut of turf in the wood, and three hearths, which smoke day and night until February. They are black to the eyes. They do not come to church; and they speak, the lane says, like nothing in Berkshire.

Nothing is proved against them. But Jem Pryor has lost a hen, and the miller two; and the women who went up for their firing, as they have gone every winter, are met at the gate of the copse by a dog.`},
  {id:'underwood-nuts', x:() => `You sell the hazel in Cuckoo Copse, eleven acres, to a hoop-maker, at eighty pounds; and he cuts it to the ground, as hazel is cut, and takes it away.

It will be seven years before those stools bear a nut.

Upon Holy Cross day, which is the fourteenth of September, the school has always had its holiday, and gone up to the copse with bags; and the children have sold what they did not eat to the grocer at Wyvern, at twopence the quart, for their winter shoes.

They go up next autumn, as before, nobody having told them. They are home by ten in the morning.`},
  {id:'underwood-broomsquires', x:() => `The birch upon the common side of Hanger Wood is sold, at eighty pounds, to three brothers out of Tadley, who make besoms; and they set up their horse and their bundles in the wood, and work there until Candlemas.

In their own country a man of that trade is called a broom-squire. They tell it at the Bell, the first night.

The village has had a squire these four hundred years, and has hitherto known of but one sort. It now has two to speak of; and when Jem Pryor is asked at the Bell which squire he worked for last week, the room waits to hear him say.`},
  {id:'underwood-hook', x:() => `The fall in Hanger Wood is sold to a dealer of Newbury at eighty pounds; and his man, who is set to watch it, stops an old woman at the gate, with a bundle upon her back.

She has had her dead wood out of Hanger, she tells him, since King George the Second, by hook and by crook; that is to say, as much as she could pull down with the one, and cut with the other. He says that it is his master’s wood.

They come before you in the justice room, as the nearest magistrate; and both of them are in the right.

You give it for the dealer. You send her a load of logs from the Hall yard; and she sends back to say that it is not the same thing.`},
  {id:'underwood-hoops', x:() => `A cooper who works for the great brewery at Reading buys the ash and the hazel under Hanger Wood, for hoops, at eighty pounds.

There are forty men in the parish without work between the wheat sowing and Christmas; and every one of them had counted upon the cutting, at eighteen pence a day, as their fathers had it.

The cooper brings his own men from Reading, eleven of them, who work by the piece, and lodge at the Bell. They have done by the tenth of December.

The forty stand at the gate of the wood, most mornings, to see how it is managed; and you ride by them, coming and going.`},
  {id:'underwood-alder', w:() => warOn(), x:() => `The King’s powder mills want alder, which makes the best charcoal for it; and a contractor gives eighty pounds for every alder upon your bank of the Kennet, from the mill to the bridge.

It is pleasant to be paid for doing one’s duty; and you say something of the sort at dinner.

But the thatcher has cut his spars in those alders for thirty years, and the lane its pea-sticks, and its clothes props. Spars are now to be had at Newbury, for money. The thatcher puts a penny upon the square; and there are four roofs in the Kintbury lane, by March, that have been patched with sacking.`},
  {id:'underwood-bill', x:() => `There is a bill upon the church door, and another at the Bell.

“TO BE SOLD BY AUCTION, by Mr SKINNER, at the George Inn, Wyvern, on Thursday next, at Three o’Clock, Fourteen Acres of capital UNDERWOOD, of Eleven Years’ Growth, standing in Cuckoo Copse, in the Parish of Hatherley. The Purchaser to clear by Lady Day. N.B. All Persons found taking Wood from the said Copse, after this Notice, will be prosecuted.”

It makes eighty pounds. Upon the church door, by the Sunday, somebody has added a line beneath the N.B., in chalk, and in capitals, the letters all of different sizes:

“AND GOD SAVE THE POOR.”`},
  {id:'underwood-paling', x:() => `The underwood in Cuckoo Copse is sold at eighty pounds, and carried off before the frost; which sets in upon the third of December, and holds for five weeks.

The lane has no firing. It cannot buy coals at two shillings the bushel; and it has always, in a hard winter, had the copse.

${swCap(steward())} goes round the park upon Twelfth Day with his book. There are forty-one yards of oak paling gone from the north side, by the turnpike, and nine posts, and the gate of the drying ground; and he puts the mending of it, in oak, at nineteen pounds.

You tell him to let it stand until the thaw.`}
);

/* A second gathering, for the squire who rides every quarter and sits at every Sessions. */
OUTCOMES.ride.push(
  {id:'ride-pedlar', x:() => { const f = swMaster(); return `There is a Scotch pedlar in the kitchen at ${f.name}, with his pack open upon the table; and the mistress, her three daughters, and the dairymaid are about it, among the ribbons.

The master of the house stands in the door, with his hands in his pockets. He does not hold with pedlars; and he looks to you.

The pedlar looks to you likewise. He has a knife, of Sheffield make, with eleven blades, a corkscrew, and a thing for taking stones out of a horse’s foot.

You give four shillings for the knife. The ribbons, after that, come to seven and sixpence; and you ride out of the yard without having caught the master’s eye.`; }},
  {id:'ride-well', w:() => swAt(0), x:() => { const f = swFarm('church'), p = swPro(f); return `They are sinking a well in the yard at ${f.name}, through the chalk, with a windlass, a bucket, and a man from Lambourn at the bottom of it; who has a shilling a foot for the first fifty, and eighteen pence for every foot after.

He is at a hundred and twelve; and when you look down, you see a candle.

“Is there any sign of water?” you ask ${swWho(f)}.

“He says not, sir.” ${p.He} looks down the well ${p.him}self. “He was the same at Shefford, where they went a hundred and forty. I never knew a man in less haste to be wet.”`; }},
  {id:'ride-foal', w:() => swAt(0), x:() => { const f = swFarm('longbarrow'); return `The old cart mare at ${f.name} has foaled in the night, in the home close; and you are walked down through the wet grass before you may sit, to give your opinion.

You give it. The foal has a good shoulder, and stands square, and will make sixteen hands; and it is remarked by the carter that the Squire knows a horse.

Nothing will then do, but that it must be named after you. You say that you are obliged to them; and it is only as you ride out at the gate, that the carter’s boy thinks it right to mention that she is a filly.`; }},
  {id:'ride-sparrows', w:() => swAt(0), x:() => `The churchwarden pays out of the rate for vermin, at the church porch, upon the first Monday of the month; and you find him at it, with the book upon a tombstone, and nine boys in a row.

Sparrows’ heads are three a penny. A hedgehog is fourpence, and a polecat a shilling.

The last boy has a sack. There is a fox’s head in it; for which the parish, by the same table, gives a shilling also.

You have subscribed ten guineas a year to Lord Cullerne’s hounds since you came to Hatherley. The churchwarden pays the shilling, with his back to you, and enters it small.`},
  {id:'ride-clipping', w:() => swAt(1, 'longbarrow'), x:() => { const f = tenantOf('longbarrow'); return `The last ewe is shorn at Long Barrow upon the Friday, and there is the clipping supper in the barn, of a boiled leg of mutton, and a plum pudding in a cloth; to which ${called(f)} bids you, and puts you at the head of the board.

When the pudding is out every person at the table must sing, or drink a pint of salt and water; and it comes round to you after the shepherd’s boy.

You know the whole of one song. It is the Old Hundredth.

You sing it, to the end. The company stands for it, the shepherd taking off his hat; and at the Amen the carter says that it was very well.`; }},
  {id:'ride-gipsies', w:() => swAt(1), x:() => { const f = swFarm(); return `The gipsies are in the green lane behind ${f.name}, with two carts, a tilt, and nine horses; and ${swWho(f)}, who has missed a hen, desires that you will speak to them, as a magistrate.

You ride down. A man is mending a kettle. An old woman, who sits upon the shaft of a cart with a pipe, gets up, and has your hand before you have said a word.

She sees a journey, and a dark lady; and she sees that you will go home tonight by a road you did not come.

You give her a shilling. You tell them to be gone by Thursday; and the gate into the home close being tied up with a withy, you go round by the turnpike.`; }},
  {id:'ride-clubwalk', w:() => swAt(1), x:() => `Upon Whit Tuesday the Hatherley Friendly Society walks to church, forty men by two and two, in their Sunday coats, with a blue staff apiece, a band, and a banner of two hands shaking; and you meet the whole of it in the Kintbury lane, which is nine feet wide.

You back your horse into a gateway, and take off your hat to the banner.

Each man pays a shilling a month into the box, and has six shillings a week when he is sick, and five pounds to bury him. The steward of the club, who is the smith, stops the band to tell you so; and you are an honorary member, at a guinea, before the drum begins again.`},
  {id:'ride-flitting', w:() => swAt(2) && swMasters(), x:() => `It is the week after Michaelmas, when every hired servant in the county who has not agreed to stay changes his place; and you cannot ride a mile of lane without meeting a farm cart, with a deal box in it, and a carter or a dairymaid sitting upon the box.

The Long Barrow carter is going to Church Farm. The Church Farm carter has hired himself to Kennet Bottom, where the last man was a week ago; and he, as you learn at the smithy, is for Long Barrow.

Each of the three has bettered himself. Each of the three masters has told you, in the course of the morning, that he was glad to see the back of his.`},
  {id:'ride-acorns', w:() => swAt(2), x:() => `The acorns are down in Hanger Wood, and the children of the lane are gathering them, in aprons and in hats; which the farmers buy, for their pigs, at a shilling the bushel.

There is a girl of ten at the gate of the wood, with three bushels in a barrow, that have taken her since Monday.

You tell her that the Hall will take them, at one and sixpence.

By four o’clock it is known at every farm. ${swCap(steward())} has two of your own tenants in the justice room before dinner, with their hats in their hands, to represent that acorns were never above a shilling; and that the Squire, with respect, has spoilt the market.`},
  {id:'ride-barnmeeting', w:() => swAt(2) && !F('gallDead'), x:() => { const f = swFarm(); return `You are late upon the road, and pass the great barn at ${f.name} after dark; where there is a light under the door, and singing.

You stop your horse. It is a hymn, and not one of the church’s; and when it is done a man’s voice begins, very plain, and there is no other sound for a quarter of an hour.

There are eighty persons in that barn, by the hats upon the wall, out of four parishes. Dr Gall had thirty-one last Sunday.

He asks you, when you meet, whether you know what ${swWho(f)} keeps in that barn of a Wednesday.

“Wheat, Doctor, I believe,” you say.`; }},
  {id:'ride-ploughmonday', w:() => swAt(3), x:() => `Upon Plough Monday, which is the first after Twelfth Day, the ploughboys of the parish go round with an old plough, in ribbons, drawn by eleven of them in harness; and at every door they ask for something to drink the plough’s health, it being understood what follows where they are denied.

Every farm has given a shilling. You give half a crown, in the lane.

Mr Hartopp, who has printed a paper against the custom, gave nothing; and as you ride by his gate, you see what has followed. There is a furrow across his gravel sweep, nine inches deep, from the one lodge to the other, and very straight.`},
  {id:'ride-waits', w:() => swAt(3), x:() => `The church band is at practice in the kitchen at Church Farm, the week before Christmas; being a bassoon, two clarionets, a bass viol, and the hedger, who sings.

They stop when you come in. They are divided, it appears, upon the tune for “While shepherds watched”; the bassoon being for the old one, and the first clarionet for a new one out of Hampshire.

Both are played to you, and you are asked to say. You say the old.

Upon Christmas morning the old tune is given out, and sung by the whole church; and the first clarionet, from the gallery, plays the other through every verse of it.`},
  {id:'ride-hound', w:() => swAt(3), x:() => `At a cottage in the Kintbury lane there is a foxhound upon the hearth, with a child asleep against him.

He came to the door a week ago, lame, the day that Lord Cullerne drew Hanger Wood. They have called him Captain. He has had bread and milk with the children, and the bottom of the bed.

You know the hound, and say so; and you send a boy to the kennels.

The woman asks what his lordship gives them there. You tell her that it is horseflesh, and oatmeal, boiled.

“Then he’ve done better with we,” she says; and she finds him a crust for the road.`}
);

OUTCOMES.sessions.push(
  {id:'sessions-clock', x:() => `The clock of the Shire Hall has stood at twenty minutes past seven since the year ninety; and the county surveyor lays before the Sessions an estimate for putting it in motion, of fourteen pounds.

It is debated for three quarters of an hour. Fourteen pounds is a rate of a farthing in the hundred upon the whole county. A magistrate from Abingdon observes that Abingdon has a clock.

The Chairman takes out his watch, and lays it upon the desk before him, with the face to the court.

It is resolved that the estimate be respited; and that the Sessions, as heretofore, do go by the Chairman.`},
  {id:'sessions-tap', x:() => `It is your turn, as a visiting justice, to go over the county Bridewell; and the keeper takes you round it with his keys.

The felons have a pound and a half of bread a day, and straw once a month. The debtors find themselves. There is a pump in the yard, and a room over the gate, which the keeper does not at first unlock.

It is the tap. He has the licence of it, by old custom, and no other wages; and there are nine debtors in it, at a table, who are a club, with a president, and stand up to give you good morning.

You enter in the book that the straw should be changed oftener.`},
  {id:'sessions-wedding', x:() => `A young woman of Inkpen, being with child, and likely to come upon the rates, was married three weeks since to a labourer of Kintbury; by which she, and whatever she may have, are become the charge of Kintbury for ever.

The overseer of Kintbury appeals. He has witnesses that the overseer of Inkpen found the bridegroom, and the ring, and two guineas; and that the constable of Inkpen walked behind them to the church door, with his staff.

The bridegroom is asked whether he went willingly.

He has the two guineas yet, he says. He turns his hat about; and he adds that she is a very good sort of woman, and that he might have done worse.`},
  {id:'sessions-assize', x:() => `The price of the loaf is set every week by the magistrates, from the price of wheat in the last market, by a table in the Act; and the return from Wyvern lying upon the desk, each gentleman upon the Bench takes a sheet of paper, to work it for himself.

The Colonel makes the quartern loaf elevenpence farthing. Mr Loveday makes it a shilling and a halfpenny. The Archdeacon has it at ninepence, and goes over his figures again.

The clerk has set it every Saturday for nineteen years. He waits until the last pen is laid down; and he then reads from a paper that was in his pocket when he came.`},
  {id:'sessions-seven', x:() => `The last upon the calendar is a boy of fourteen, from Speen, who took a silver watch off a nail in the tap of the Pelican, and sold it at Newbury for nine shillings.

It is proved in ten minutes. He has been here before, about a pair of shoes.

The Chairman consults with the gentlemen on either side of him. He does not look at the boy while he speaks, but at the paper; and the sentence is seven years beyond the seas.

There is a woman at the back of the hall, standing. Nobody tells her to sit; and the Bench goes out by the other door.`},
  {id:'sessions-coaches', x:() => `The coachman of the Regulator is summoned for furious driving through the town of Wyvern, he having raced the Bath Telegraph from the turnpike to the George, in the sight of the market, and taken the wheel off a higgler’s cart.

He does not deny it. He had four greys, he says, that would not be held; and the Telegraph had begun it at Speen.

He is fined forty shillings. The Colonel, who has said nothing during the hearing, leans over to ask him by how much he had it at the George.

“A length and a half, sir.”

“I made it two,” says the Colonel. He was upon the box.`},
  {id:'sessions-bed', x:() => `There is a cottage upon the Kintbury lane, through which, by the old perambulation, the line between the parishes of Kintbury and Inkpen is known to run; and in that cottage, upon the ninth of March, a pauper has been delivered of twins.

Neither parish will have them. The surveyor has been in, with his chain, and gives evidence.

The line enters at the door, and goes out by the chimney. The bed stands across it; and the head of the bed, he is ready to swear, is in Kintbury, and the foot in Inkpen.

The Bench retires for an hour. It gives one twin to each.`},
  {id:'sessions-address', w:() => S.year === 1800 || S.year === 1809 || S.year === 1814, x:() => `It is moved that a loyal Address go up to His Majesty from the Bench of Berkshire; and a committee of nine, of whom you are one, is sent into the grand jury room to draw it.

The first sentence takes an hour. The Archdeacon is for “dutiful”, and the Colonel for “humble”; it is carried, upon a division, that the Bench is both.

You then come to whether His Majesty’s virtues should be called “exalted” or “eminent”. At four the committee sends out for candles; and at five for dinner.

The Address is of eleven lines. It goes up to London by the mail, and the Gazette has it between Bedfordshire and Bucks.`}
);

OUTCOMES.grazing.push(
  {id:'grazing-gardener', x:() => `The park is let for the summer to a dealer, at seventy pounds; and upon the second night his bullocks find the gap by the cedar, and are upon the lawn until morning.

The gardener has rolled that lawn for nineteen years. He comes to the library door at nine, with his hat on, and gives warning.

He does not go. He is seen upon the lawn each day afterwards, upon his knees, with a trowel and a sieve, filling the print of every hoof with fine mould, one at a time; and there are, by his own count, which he gives to nobody but the kitchen, eleven hundred and forty.`},
  {id:'grazing-housecow', x:() => `A butcher of Reading has the park until Michaelmas, at seventy pounds; and upon the twenty-eighth of September his drover comes with two dogs, counts sixty beasts out at the lodge, and takes the Reading road.

At five o’clock the dairymaid goes down with her pail for the house cow, which is a red Devon, and answers to her name.

There is no cow. There were, it is now recollected, a great many red ones.

The groom rides after them, and comes up with the drove at Theale. He is two days in bringing her home, at her own pace; and Mrs Bunce, for those two days, buys butter.`},
  {id:'grazing-coachhorses', x:() => `The man who horses the Bath mail over the Wyvern stage gives seventy pounds to turn out his spare cattle in the park, forty of them, to rest their legs upon grass; and for a week they do nothing in it but eat.

The down mail passes the lodge at eleven at night, and the guard sounds his horn at the turnpike, a quarter of a mile short.

There is not one of the forty that does not know that horn. They come the length of the park at a gallop, under the house, and stand along the paling in a row with their heads over, until the lamps are by; and every dog upon the place gives tongue until twelve.`}
);
