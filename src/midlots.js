/* The middle and later years, filled up (28 Nov 2026): eight works and nine ventures, opening from 1803 to 1815, so that no year comes in without something new in the book.
   Works    kitchen 1804, engine 1807, monitors 1808 (wants the dame school), almshouses 1809, stables 1810, telescope 1811, shop 1812, savings 1815.
   Ventures tanyard 1803, sailcloth 1804, powderwood 1805, colt 1807, cress 1808, coalbore 1809, bull 1810, cottage 1813, troopers 1815.
   Of record: Count Rumford's essays upon kitchen fire-places and his roaster (1796 to 1800); Hadley and Simpkin, engine makers, of Long Acre; Navy canvas in bolts of thirty-eight yards,
   No. 1 at forty-four pounds, stamped with the maker's name, and Abingdon's trade in sacking and sail-cloth, which dwindled when the Government contract ceased; powder made of seventy-five parts saltpetre,
   fifteen charcoal and ten sulphur, the charcoal of alder or dogwood; the first Gold Cup at Ascot, June 1807; Mr Lancaster's school in the Borough Road, his sand trays, monitors,
   tickets, log and basket, and the Royal Lancasterian Institution of 1808; Mr Bradbery's water-cress beds at Springhead, 1808; the Jubilee of 25 October 1809;
   the trial for coal at Bexhill, 1805 to 1810 (the opinion given here to Mr William Smith is invented: the printed critic of Bexhill was his pupil Mr Farey); Mr Charles Colling's sale at Ketton, 11 October 1810, and Comet at a thousand guineas,
   who was got by Favourite upon Favourite's own daughter; the comet of 1811, and Dr Herschel's seven-foot reflectors at a hundred guineas; wheat at 126s. in 1812;
   the Provident Institution of Bath, January 1815.
   Invented: every person not named above, every sum, the colt, the black stuff in the well, the cottage and its tenant, and the sale of troop horses in the Forbury. */

Object.assign(GATE, {
  monitors:() => S.projectsDone.school === 'done' ? '' : 'There is no school at Hatherley to put upon any plan. Endow the dame school in the tithe barn first.'
});
Object.assign(LATE, {
  tanyard:{ when:() => S.year >= 1803,
    news:() => `The army contractors, upon the war being renewed, have advertised for forty thousand pair of shoes; and old Mr Slocock, who has the tan-yard below Wyvern bridge, and no son to leave it to, lets it be known that he would take a partner.` },
  kitchen:{ work:true, when:() => S.year >= 1804,
    news:() => `The Tamworths have had their kitchen done over upon Count Rumford’s plan, by a bricklayer from Reading who has the Count’s Essays by heart; and they burn, by Mrs Tamworth’s account, a third of the coals.` },
  sailcloth:{ when:() => sinceQ(1804, 2),
    news:() => `The Navy Board, having every ship in commission that it can find men for, will buy canvas of whoever can weave it; and a maker of sacking at Abingdon, who wants looms, has written round to the gentlemen of the county.` },
  powderwood:{ when:() => S.year >= 1805,
    news:() => `A person from the King’s powder mills at Waltham Abbey has been through the county, asking in every parish for alder and dogwood, of which the charcoal for gunpowder is made; and Mudge has met him twice in the wet bottom of Hanger Wood.` },
  engine:{ work:true, when:() => S.year >= 1807,
    news:() => `Three ricks and a barn were burnt at Inkpen upon Tuesday night, while the parish stood round with its buckets; the nearest engine being at Hungerford, which is three miles, and was not sent for until eleven.` },
  colt:{ when:() => sinceQ(1807, 2),
    news:() => `A Gold Cup was run for at Ascot Heath this June for the first time, before the King and Queen; and a training groom at East Ilsley has a colt in his string, three years old, of which he would sell the half.` },
  monitors:{ work:true, when:() => S.year >= 1808,
    news:() => `Mr Lancaster, the Quaker, who teaches a thousand boys in the Borough Road with one master, and whom the King has received, will send a young man into any parish for three weeks, to put its school upon his plan.` },
  cress:{ when:() => sinceQ(1808, 1),
    news:() => `A Mr Bradbery, of Springhead in Kent, has taken to growing water-cresses in beds, as other men grow cabbages, and sends them up to Covent Garden by the hamper; and the Mercury gives it as its opinion that the thing cannot answer.` },
  almshouses:{ work:true, when:() => S.year >= 1809,
    news:() => `Widow Hazell, who was christened at Hatherley in the year ’31, and has not slept a night out of the parish since, was carried upon Monday to the poor-house at Wyvern, in the overseer’s cart.` },
  coalbore:{ when:() => sinceQ(1809, 1),
    news:() => `A company of gentlemen at Bexhill in Sussex have been three years boring for coal, and are by the last account four hundred feet down; and a well-sinker in Kintbury Lane has this week brought up something black upon his spade.` },
  stables:{ work:true, when:() => S.year >= 1810,
    news:() => `Lord Cullerne has built stables for forty horses round a court, with a riding-house; and the coachman at the Hall, where there are seven stalls, has been over to the Castle upon his Sunday to see them.` },
  bull:{ when:() => sinceQ(1810, 3),
    news:() => `At Mr Charles Colling’s sale at Ketton, in the county of Durham, a bull named Comet has been sold for a thousand guineas, and forty-seven head of his short-horned cattle for above seven thousand pounds; and Hartopp, who was not there, speaks of nothing else.` },
  telescope:{ work:true, when:() => sinceQ(1811, 2),
    news:() => `A comet is to be seen in the north-west after sunset, with a tail that grows longer every week; and Dr Herschel, who makes telescopes for sale, lives at Slough, which is six-and-twenty miles from Hatherley by the Bath road.` },
  shop:{ work:true, when:() => S.year >= 1812,
    news:() => `Wheat is at a hundred and twenty-six shillings the quarter, which is dearer than it was in the year 1800; and Huckle, who keeps the shop at Hatherley, and gives credit until harvest, has put a penny upon the pound of everything in it.` },
  cottage:{ when:() => S.year >= 1813,
    news:() => `A cottage is now the fashion, provided that it have eight bedrooms; and a builder at Reading, who has put up three upon the Thames for London families at a hundred guineas the summer, has been seen pacing the river bank below the mill.` },
  savings:{ work:true, when:() => S.year >= 1815,
    news:() => `A Provident Institution is opened at Bath, where a servant or a labourer may put by what he can spare, and have the interest of the Funds upon it; and ${vicarNow()} has left the printed rules at the Hall.` },
  troopers:{ when:() => sinceQ(1815, 2),
    news:() => `Three regiments of light dragoons being ordered to be reduced by two troops apiece, their horses are to be sold by the Commissary in the Forbury at Reading, upon Tuesday se’nnight, without reserve; and they are four hundred.` }
});

/* ---------- eight works ---------- */
PROJECTS.kitchen = { fx:['+£14 a year saved in coals', '+2 Household'], effects:`About £14 a year saved in coals. The household pleased.`, name:'Fit the Hall kitchen upon Count Rumford’s plan',
  line:'The open range is bricked up. In its place go a roaster of sheet iron, shut with a door, and a row of stewing stoves, each with a small fire of its own.',
  seasons:1, cost:() => 180, if:() => lotOpen('kitchen'),
  blurb:`The kitchen fire at the Hall is ten feet wide, and burns a chaldron of coals in the month.`, gain:'Money; the household',
  done:() => { fl('kitchen'); add({family:2});
    return `The range in the Hall kitchen, which was ten feet wide, and before which a sirloin has turned upon a spit every Sunday since Queen Anne’s time, is bricked up to the height of a man’s chest. In the face of the brickwork there is now an iron door, of the bigness of an oven’s, with two small pipes beneath it; and along the wall beside it stand six stewing stoves, each with its own grate, and no one of them larger than a hat.

“The Count says, sir, that an open fire roasts the cook and warms the chimney.”

So says the bricklayer from Reading, who has done three kitchens upon the same plan, and who lights the first fire himself, with a peck of coals. The sirloin goes in at one o’clock, and the door is shut upon it. Mrs Bunce, there being nothing to baste, and nothing to turn, is reported to have stood before that door for the whole two hours with the ladle in her hand; and the boy who has been warmed upon one side at the old range since he was nine years old is found a place in the stables.

The beef is allowed at table to be as good as any that came off the spit. The coal merchant’s cart, which called at the kitchen yard upon the first Monday of every month, calls this quarter upon the first Monday of every third.`; }};
PROJECTS.engine = { fx:['+3 Goodwill', '+ The paper mill saved, if its loft should take fire'], effects:`Goodwill rises, and settles one higher. A fire at the paper mill is put out before the mill is lost.`, name:'A fire engine for the parish',
  line:'An engine upon four wheels, by Hadley and Simpkin of Long Acre, worked by eight men at two handles. It throws sixty gallons in the minute over the roof of a barn.',
  seasons:1, cost:() => 120, if:() => lotOpen('engine'),
  blurb:`Hatherley has forty leather buckets, which hang in the church tower, and a hook upon a pole for pulling off thatch.`, gain:'Goodwill',
  done:() => { fl('engine'); add({goodwill:3});
    return `The engine is come down from Long Acre by the wagon, painted red, with HATHERLEY in gilt letters upon the cistern; and it is lodged in a house of its own beside the pound, of which the parish clerk keeps the key. Eight men are named to the handles, and four to the buckets. They are exercised upon the first Monday of the month, in the evening; and in the course of the summer they empty the horse-pond twice, and wash the whole south side of the church.

Nothing takes fire until the second week of August, when a rick of Mr Hartopp’s, which had been carried damp, is seen to smoke at the top. The clerk is found in eleven minutes, and the key in four more. The engine goes up Mill Lane at a run, with half the parish behind it; a chain of buckets is made from the brook; and for one hour and a quarter sixty gallons in every minute are thrown upon the rick, upon the next rick, and upon Mr Hartopp, who has got up a ladder to direct them.

It is put out. He comes down the ladder with the water running from his hat, pulls a handful from the middle of the rick, and holds it under your nose.

“It was burnt hay at breakfast, sir. It is wet hay now.”`; }};
PROJECTS.monitors = { fx:() => ['+3 Goodwill'].concat(F('gallDead') ? [] : [MINUS + '1 Dr Gall']), get effects(){ return 'Goodwill rises, and settles one higher.' + (S && S.flags && F('gallDead') ? '' : ' Dr Gall does not love a Quaker.'); }, name:'Put the school upon Mr Lancaster’s plan',
  line:'One master teaches a hundred children, by setting the elder to teach the younger. They learn their letters with a finger in a tray of sand, and are rewarded with tickets.',
  seasons:1, cost:() => 140, ...gated('monitors'),
  blurb:`The dame has thirty children upon two benches, and hears them one at a time.`, gain:'Goodwill',
  done:() => { fl('monitors'); add({goodwill:3}); if (!F('gallDead')) reg('gall', -1, 'You put the school under a Quaker’s plan');
    return `A young man in a brown coat, who was himself taught in the Borough Road, and has since taught four hundred there, is three weeks at Hatherley. He has the tithe barn cleared to the walls. Benches are set across it in ranks, ten children to a bench; before the lowest bench there is fixed a long tray of dry sand, with a flat-iron to smooth it; and at the end of every bench stands a monitor, being a child of ten or eleven, with a pointer in his hand, and a ticket of pasteboard at his button upon which is printed the number of his class.

There are ninety-one children, where the dame had thirty. She is kept on at her old wages, to mind the fire.

Each monitor teaches his bench what he was himself taught the hour before. The monitor of the sand class is Jem Pryor’s youngest, who has the alphabet as far as the letter P; and you stand behind him while he draws the first of it in the tray with his finger, for eight children smaller than himself.

“That’s A. Two sticks and one acrost. Now rub un out.”

For a lesson said perfect there is a ticket, and six tickets may be changed for a halfpenny. For talking there is a log of four pounds, to be worn upon the shoulders. The basket, in which Mr Lancaster hoists an idle boy to the roof by a rope, has not been sent for; ${vicarNow()} having observed that the roof of the tithe barn is his.`; }};
PROJECTS.almshouses = { fx:() => ['+5 Goodwill', '+2 Standing'].concat(parsonFx(2)), effects:`Goodwill rises, and settles two higher. Standing rises, and settles one higher. The parson is much obliged.`, name:'Six almshouses beside the churchyard',
  line:'Six rooms in a row, of brick, each with its own door, a hearth and a strip of garden. Six old persons of the parish live in them rent free, with coals, and a shilling a week.',
  seasons:2, cost:() => 520, if:() => lotOpen('almshouses'),
  blurb:`The old of Hatherley are sent to the poor-house at Wyvern, which is nine miles from where they were christened.`, gain:'Goodwill and standing',
  done:() => { fl('almshouses'); add({goodwill:5, standing:2}); oblige(2, 'You built six almshouses under his churchyard wall');
    return `The six almshouses stand finished along the churchyard wall, under one roof of tiles, with six doors, six chimneys, and a stone over the middle door upon which the mason has cut the year, and your name, and that they are for ever. Each has a room of twelve feet, a bed-place, a hearth with an iron crane, and a rod of garden behind. The vestry is to choose the six, who must be of sixty years and upward, born in the parish, and of sober life; and it sits upon the question from seven o’clock until after ten.

Three widows are chosen, a blind thatcher, and a ploughman who was fifty-one years with one master. The sixth is old Dewey, as to whose sober life the vestry divides, and is carried by the casting vote of the chair.

He walks down upon the Monday to look at them, with his stick, before he will say yes; and he goes into every one of the six, and tries every crane.

“I’ll have the end one, sir. I like to see who goes by.”

The end house looks upon Kintbury Lane. Within the week he has a bench before the door, made of a plank and two elm butts; and there is nothing that passes between Hatherley and the turnpike, upon wheels or upon legs, that is not known at the Bell the same evening, with the hour.`; }};
PROJECTS.stables = { fx:['+4 Standing', '+2 Household'], effects:`Standing rises, and settles two higher. The household pleased.`, name:'New stables and a coach-house, round a yard',
  line:'A square of brick behind the Hall, entered under an arch: stalls for sixteen horses, four loose boxes, a coach-house of three doors, and rooms over them for the men.',
  seasons:3, cost:() => 750, if:() => lotOpen('stables'),
  blurb:`Your uncle’s stable has seven stalls. The coach-house was a brew-house until the year ’70, and smells of it.`, gain:'Standing; the household',
  done:() => { fl('stables'); add({standing:4, family:2});
    return `The new stables are roofed and paved: a square of red brick behind the Hall, entered under an arch, with a pump in the middle of the yard, stalls of oak for sixteen horses, and over the coach-house three rooms with a chimney, into which the coachman has moved his wife, his clock, and a canary. The old stable, where the rain has come in upon the hunters these thirty winters, is given to the laundry.

Upon the first Sunday the Tamworths’ coachman, having put up his own pair, walks the whole length of the stalls with his whip held out before him by way of a measure, and stops at the last.

“Six foot, and a drain to each. His lordship’s have no more.”

The horses were led across upon the Tuesday, and stood quiet, all but the grey cob; who was your uncle’s, and is in his twenty-third year. He was put into the fourth stall from the door, with a full rack. He has been found on every morning since at the door of the old stable, with his halter hanging, waiting for somebody to let him in among the wash-tubs.`; }};
PROJECTS.telescope = { fx:['+3 Household', '+2 Standing'], effects:`The household pleased. Standing rises, and settles one higher.`, name:'A seven-foot telescope by Dr Herschel',
  line:'A reflecting telescope in a mahogany tube of seven feet, upon a stand with wheels. It is set upon the leads of the Hall, and shows the mountains in the moon.',
  seasons:1, cost:() => 105, if:() => lotOpen('telescope'),
  blurb:`The Doctor found a planet with one of the same length, from a back garden at Bath.`, gain:'The household; standing',
  done:() => { fl('telescope'); add({family:3, standing:2}); const comet = S.year === 1811;
    return `The telescope is fetched from Slough in the spring cart, between two feather beds, with a workman of Dr Herschel’s sitting upon the tail-board to see that nobody drives faster than a walk. It is seven feet long, of mahogany, and of the thickness of a drain-pipe; and it takes four men, and the gardener’s ladder, to get it up through the trap to the leads, where it stands upon a frame with wheels, pointing over the stable roof.

${comet ? `The comet is found at a little after eight. It has a head like a lamp seen through a fog, and a tail which the workman, having put his eye to the glass and taken it away again, gives as five degrees, and not the half of what it was in October. The whole household is brought up the garret stair to look, two at a time, in the order in which they sit at the hall table; and Mrs Bunce, who is sent for the first, returns word that she has seen it from the yard.`
      : `The moon is found at a little after eight. There are mountains upon it, and round pits with a shadow lying in each; and Saturn is shown by the workman to have a ring, standing clear of him upon either side like the handles of a cup. The whole household is brought up the garret stair to look, two at a time, in the order in which they sit at the hall table; and Mrs Bunce, who is sent for the first, returns word that she can see the moon from the yard.`}

By day it is found to carry as far as Cullerne Castle, which is four miles. Mudge, who was let to try it upon the Wednesday forenoon, and who had it turned for some time upon the south front, comes down the ladder with his hat off.

“I can tell you what his lordship have had for his breakfast, sir.”`; }};
PROJECTS.shop = { fx:() => ['+5 Goodwill'].concat(parsonFx(1)), effects:`Goodwill rises a good deal, and settles one higher. The parson is obliged.`, name:'A parish shop, to sell at prime cost',
  line:'Flour, rice, potatoes, red herrings and coals are bought by the wagon-load at Reading, and sold in the vestry upon Saturdays for what they cost.',
  seasons:1, cost:() => 150, if:() => lotOpen('shop'),
  blurb:`A labourer buys his flour by the gallon, upon trust, of the man to whom he owes for the last.`, gain:'Goodwill',
  done:() => { fl('shop'); add({goodwill:5}); oblige(1, 'You sold flour in his vestry for what it cost');
    return `The shop is opened in the vestry upon the first Saturday, from four o’clock until eight. A wagon has brought out from Reading twenty sacks of seconds flour, six barrels of Carolina rice, two ton of potatoes, a cask of red herrings, and coals; and every article is to be sold for what it cost at the wharf, with the carriage, and not a farthing put upon it. ${steward()} has the scales. The parish clerk has the book, and enters each sale twice over, once for the buyer and once for you.

Huckle, whose own shop is across the green, stands in his doorway the whole four hours with his apron on, and bows to every customer who goes in at the vestry; they being, to the number of sixty-three, the same persons who stand in his ledger.

The flour is gone by six. The rice, which is a penny the pound cheaper, and has a printed receipt given away with it, is still in five of its six barrels at eight; and Sukey Pryor, upon being asked the reason, speaks for the parish.

“It do swell, sir. But it don’t stay by a man.”

At Christmas the book is cast, and is found to be elevenpence short upon the quarter; which ${steward()}, having looked a long time at the scales, pays in himself.`; }};
PROJECTS.savings = { fx:() => ['+3 Goodwill'].concat(parsonFx(1)), effects:`Goodwill rises, and settles one higher. The parson is obliged.`, name:'A savings bank for the parish, upon the Bath plan',
  line:'A table in the vestry upon the first Monday of the month, where any servant or labourer may put by a shilling or more. It is laid out in the Funds, and four per cent. is paid upon it.',
  seasons:1, cost:() => 60, if:() => lotOpen('savings'),
  blurb:`What a Hatherley servant saves is kept in a stocking, or lent to a brother.`, gain:'Goodwill',
  done:() => { fl('savings'); add({goodwill:3}); oblige(1, 'You opened the savings bank whose rules he left at the Hall');
    return `The Hatherley Savings Bank is opened in the vestry upon the first Monday of the month, at six in the evening, under rules taken from the printed ones of Bath and of Edinburgh; by which any person may put in a shilling, or as many shillings as he has, and receive upon every complete pound four per cent. by the year. You are the treasurer. You have found the sixty pounds that make it safe; and whatever is paid across the table is to be sent up to London every quarter, and laid out in the Three per Cents.

Eleven persons come. The dairymaid from the Home Farm puts in seven shillings, and the Bell’s ostler four; and last of all, when the candle has been snuffed twice, old Hannah Buckeridge, who has gone out washing in this parish since the year ’72, lays upon the table the foot of a worsted stocking, tied with a bootlace.

There are thirty-one guineas in it, and every one of them has the old King’s young head. The clerk counts them twice, writes her name upon the first line of a new page, and gives her a card with the number one upon it. She does not take up the card.

“And shall I have the same ones back, sir?”

It is explained to her that she will have notes, with interest. She hears it out, and makes her mark; and upon the Tuesday morning she is at the vestry door before the clerk, to ask how they do.`; }};

/* ---------- nine ventures ---------- */
Object.assign(VENTURES, {
  tanyard:{ fx:['+£70 a year while the war lasts', '+£40 a year in peace', MINUS + '£30 when a pit of hides is spoiled', '+£380 if sold'], risk:1, odds:{"well": 0.8, "dull": 0.1, "ill": 0.1}, effects:`About £70 a year while the army is buying shoes, and £40 in peace. £30 lost in a year when a pit is spoiled. The share sells for £380.`,
    name:'A half share in the tan-yard at Wyvern', line:'Forty pits below Wyvern bridge, in which hides lie between layers of oak bark for a twelvemonth. The leather goes to the contractors who shoe the army.', where:'Wyvern', cost:650,
    well:'A soldier wears out two pair of shoes in the year, and the King has a hundred and twenty thousand foot.', ill:'A hide is a year in the pit before it is worth a shilling.', state:v => 'A partner since ' + v.year,
    endLabel:'Sell the share', end:() => { S.money += 380; return `Your half of the tan-yard is sold to a currier from Reading for £380, with the hides that lie in the pits.`; }},
  sailcloth:{ fx:['+£120 a year while the Navy is buying', MINUS + ' Nothing in a year when the canvas is refused', MINUS + ' Ended by a peace', '+£450 if sold'], risk:2, odds:{"well": 0.7, "dull": 0.15, "ill": 0.15}, effects:`About £120 a year while the Navy Board buys. Nothing in a year when the surveyor at Deptford refuses the canvas. A peace ends it, and the looms sell for £200. The share sells for £450.`,
    name:'A share in a sail-cloth manufactory at Abingdon', line:'Flax is dressed, spun and woven into canvas in a long shed beside the Ock. The Navy Board buys it by the bolt, and every bolt bears the maker’s stamp.', where:'Abingdon', cost:800,
    no:() => S.year >= 1815 ? 'The Navy Board has bought no canvas since the peace.' : '',
    well:'A ship of seventy-four guns carries above an acre of canvas, and splits it.', ill:'The King’s surveyor has only to find one thin place in a bolt.', state:v => 'Weaving for the Navy since ' + v.year,
    endLabel:'Sell the share', end:() => { S.money += 450; return `Your share in the Abingdon manufactory is sold to the other partners for £450.`; }},
  powderwood:{ fx:['+£38 a year while the war lasts', MINUS + ' Ended by a peace'], risk:0, odds:{"well": 0.9, "dull": 0.1, "ill": 0}, effects:`About £38 a year at Midsummer, while the powder mills are buying. A peace ends it.`,
    name:'Alder and dogwood for the King’s powder mills', line:'The wet bottom of Hanger Wood is cut over every spring. The rods are peeled white, tied in bundles, and sent to the King’s cylinders to be burnt into charcoal for gunpowder.', where:'Hanger Wood', cost:160,
    no:() => S.year >= 1815 ? 'The powder mills have bought no wood since the peace.' : '',
    well:'Fifteen parts in every hundred of the King’s powder are charcoal, and the best of it is dogwood.', ill:'The mills buy while the guns are firing.', state:v => 'Cut for the mills since ' + v.year,
    endLabel:'Leave off cutting', end:() => `The alders in the bottom of Hanger Wood are left to grow, and the peelers are paid off.` },
  colt:{ fx:['+£900 if he wins, and is sold', '+£240 if he is placed, and is sold', '+£30 if he breaks down'], risk:4, odds:{"well": 0.2, "dull": 0.35, "ill": 0.45}, effects:`He runs next summer. £900 to your half if he wins and is sold, £240 if he is placed, and £30 if he breaks down.`,
    name:'Half a colt in training at Ilsley', line:'A bay colt, rising four, by Sorcerer. He is to be tried upon the downs this winter, and to run next summer at Abingdon, at Reading, and for the Cup at Ascot.', where:'East Ilsley', cost:350,
    well:'He is by Sorcerer, whose stock the Prince runs; and nobody has yet seen this one beaten.', ill:'Nobody has yet seen him run.', state:() => 'In training at Ilsley' },
  cress:{ fx:['+£28 a year', '+£60 if sold'], risk:0, odds:{"well": 0.9, "dull": 0.1, "ill": 0}, effects:`About £28 a year at Lady Day. Little after a hard frost. The beds sell for £60.`,
    name:'Water-cress beds below the Mill', line:'The spring ditch below Hatherley Mill is widened into four beds of gravel, with an inch of clear water running over them. The cress is cut, bunched, and sent to London by the night coach.', where:'The Mill', cost:90,
    well:'It grows in winter, when there is nothing else green in Covent Garden.', ill:'It grew in every ditch in the parish before, for whoever would stoop.', state:v => 'Cutting since ' + v.year,
    endLabel:'Let the beds', end:() => { S.money += 60; return `The cress beds are let to a greengrocer of Reading, who pays £60 for the seven years.`; }},
  coalbore:{ no:() => S.t >= 81 ? 'The borer will not be down again before the year is out.' : '', fx:['+ A good deal, if there is anything below worth the digging', '+ Goodwill, if there is water', MINUS + ' The whole, if there is chalk'], risk:4, odds:{"well": 0.15, "dull": 0.3, "ill": 0.55}, effects:`The borer is paid by the foot, to three hundred feet, whatever he finds. Nobody has yet found coal in Berkshire.`,
    name:'A trial for coal in Kintbury Lane', line:'A well-sinker has come upon black, woody stuff at thirty feet, which burns with a smell. A borer from Somersetshire will go down three hundred feet with iron rods, to see what lies under it.', where:'Kintbury Lane', cost:450,
    well:'Coal is thirty shillings the ton at Wyvern, and comes a hundred miles.', ill:'Every well in the parish is sunk in chalk.', state:() => 'Boring' },
  bull:{ fx:['+£55 a year in fees and calves', MINUS + ' The bull, if he dies', '+£200 if sold'], risk:1, odds:{"well": 0.8, "dull": 0.12, "ill": 0.08}, effects:`About £55 a year at Michaelmas, at a guinea the cow. He may die. Sells for £200.`,
    name:'A short-horned bull of Mr Colling’s blood', line:'A yearling son of Comet, red and white, bought of a breeder near Darlington and walked south by a drover. He serves your tenants’ cows, and your neighbours’.', where:'The Home Farm', cost:320,
    well:'His sire made a thousand guineas at the hammer.', ill:'His sire was his dam’s brother.', state:v => 'At the Home Farm since ' + v.year,
    endLabel:'Sell him', end:() => { S.money += 200; return `The bull is sold to a grazier at Abingdon for £200, and walks there in a day.`; }},
  cottage:{ fx:['+£80 a year when it is let', MINUS + ' Nothing in a summer when it stands empty', '+£600 if sold'], risk:1, odds:{"well": 0.8, "dull": 0.2, "ill": 0}, effects:`About £80 for the summer when it is let. Nothing in a year when it is not. Sells for £600.`,
    name:'A cottage by the river, to let furnished', line:'A thatched house of eight bedrooms below the mill, with a verandah upon rustic posts, and windows opening to the lawn. It is let by the summer to families from London.', where:'The Mill', cost:850,
    well:'Eighty guineas, from May to October, for a house with a thatch.', ill:'It stands empty from October to May, and in a wet summer.', state:v => 'Built in ' + v.year,
    endLabel:'Sell the cottage', end:() => { S.money += 600; return `The cottage is sold for £600 to a retired linen-draper of Cheapside, who means to live in it the whole year round.`; }},
  troopers:{ no:() => S.t >= 83 ? 'The Commissary has sold them all by now.' : '', fx:['+£630 if the coach proprietors want them', '+£410 if every fair is full of them', '+£230 if they are known for what they are'], risk:3, odds:{"well": 0.35, "dull": 0.4, "ill": 0.25}, effects:`Bought at £11 a head, fed a month, and sold again at Christmas. £630 if they sell well, £410 if the fairs are full, £230 if the farmers send them back.`,
    name:'Thirty cast troop horses, bought at the hammer', line:'Horses of the light dragoons, sold out of the service at Reading, each with the broad arrow clipped upon his quarter. They are to have a month of Hatherley hay, and be sold again.', where:'Reading', cost:330,
    well:'Every one of them is under nine years old, and has been fed by the King.', ill:'Every one of them has been taught his business, and it was not the plough.', state:() => 'At grass, for Wyvern fair' }
});

VENT_PAPERS.tanyard = { title:'A Twelvemonth in the Pit',
  text:() => `The yard lies below Wyvern bridge, upon the brook; and it has been there, by Mr Slocock’s account, since before there was a bridge, the town having had three hundred years in which to build itself upon the windward side. He meets you at the gate in a leather apron, with his arms brown to the elbow.

“You’ll not smell it in a month, sir. I han’t smelt it since the year ’71.”

There are forty pits, sunk in the ground and lined with oak plank, each of them seven feet long and brimming with a liquor of the colour of porter. The hides come from the Reading butchers with the horns on. They lie a fortnight in lime; they are thrown over a beam, and scraped upon both sides with a knife that has two handles; and they are then laid down in a pit with ground bark between every hide and the next, to be taken up and laid down again in stronger bark four times before they are leather.

It takes a year, and for a sole of the best sort eighteen months. Mr Slocock keeps the reckoning of each pit upon a hazel stick, with a notch for every month, which stands in the corner of the pit itself; and the officer of Excise, who has a hammer with the King’s mark upon the face of it, stamps every hide as it comes out, and takes three halfpence upon the pound.

Your six hundred and fifty pounds buy the half of everything in the yard. As to the greater part of it, which lies under the liquor, you have Mr Slocock’s word, and forty sticks.` };
VENT_PAPERS.sailcloth = { title:'Number One Canvas',
  text:() => `The manufactory is a shed of two hundred feet, standing along the bank of the Ock at Abingdon, with a window to every loom and forty looms in it; and the noise that the forty make together is such that Mr Fletcher, the master, who has passed nine-and-twenty years under that roof, does his business in it by signs, and keeps his speech for the yard.

Flax comes up the Thames from London by the barge, in bales of the Riga mark. It is beaten, hackled and spun upon the premises; and it is woven by men, there being no woman in Abingdon with the arm to drive the lay home upon a web of that weight. A bolt is thirty-eight yards in length and two feet in breadth. Of the first number, which goes to the courses and topsails of a ship of the line, it must weigh four-and-forty pounds, neither more nor less; and upon the end of every bolt, before it leaves the shed, there is struck in black the name of FLETCHER, ABINGDON, as the Act of Parliament directs.

He has a bolt drawn out along the grass for you, and walks upon it in his shoes.

“She’ll go to Deptford, sir; and from Deptford to the Victory, for anything I know.”

At Deptford the surveyor of the Navy Board holds every yard of it up against a window. For one thin place he may refuse the bolt, and for three bolts the whole delivery, which is then to be sold for what a barge-master will give.

You put in eight hundred pounds. The stamp, Mr Fletcher explains, is not altered for a partner.` };
VENT_PAPERS.powderwood = { title:'Black Dogwood',
  text:() => `In the bottom of Hanger Wood, where the spring breaks out and the oaks leave off, there are eleven acres that have never carried anything but alder, with a slender, dark-barked shrub growing under it which the woodmen call dogwood; and nobody has had a penny from the whole within the memory of the parish, unless it were Mudge, who shoots a woodcock there upon most days in November.

The person from Waltham Abbey is a short man in a drab coat, by name Mr Garrod, who buys for the Storekeeper of the King’s mills. He walks into the wet to the tops of his boots; cuts a rod of the dogwood, of the thickness of his thumb; strips the bark from it with his nail, and smells at the wood.

“That’s powder, sir. I could not ask for better if I grew it.”

He will take every rod that the bottom sends him, alder and dogwood alike, cut at four years’ growth, peeled white while the sap is up, and tied in bundles of six feet. It is burnt in iron cylinders at the King’s works in Sussex, and ground at the mills; and of every hundred pounds of the King’s powder, by the receipt, seventy-five are saltpetre from Bengal, ten are brimstone from Sicily, and fifteen are such charcoal as this.

Mudge has stood by throughout with his gun under his arm. When the price is agreed, and Mr Garrod has gone to his horse, he looks for some time at the eleven acres.

“And where be the woodcock to lie?”` };
VENT_PAPERS.colt = { title:'By Sorcerer',
  text:() => `The string comes out upon the down above Ilsley at five in the morning, nine of them, in sheets and hoods, each with a boy upon his back who weighs less than the saddle. Dan Lockett, the training groom, rides behind upon a pony. He has been thirty years upon these downs; and he does not point out the colt, but waits to learn whether you can find him.

He is a bright bay, with one white foot, by Sorcerer, out of a mare that was sent from Yorkshire in foal and died there. You are permitted to look into his mouth. Lockett runs a hand down each of the four legs in turn, as slowly as a man reads a lease, and then stands back from him.

“He have never been beat, sir. He have never been out.”

He is tried over a mile and a half against an old horse who won the Plate at Abingdon two years since, at even weights. They go away together into the mist; and when they come out of it, the colt has the old horse at his girths, and the boy upon the colt is sitting still.

Three hundred and fifty pounds are paid for the half of him, at the Swan, over a breakfast which is charged to you. The other half belongs to a gentleman of Newbury, whose name Lockett is not at liberty to mention, and who has never been known to come and look at his horse. In the list for next summer he is to stand as ${inFull()}’s b. c. by Sorcerer; and as he wants a name besides, Lockett, who has had the naming of forty, puts him down Hatherley.` };
VENT_PAPERS.cress = { title:'By the Hand',
  text:() => `Below the tail of Hatherley Mill there is a ditch, fed by a spring out of the chalk, which has never been known either to freeze or to run thick; and in it, for as long as there has been a mill, the water-cress has grown of itself, to be pulled by whoever came down with a basket. The ditch is now four beds, each of them thirty yards in length, and floored with gravel; and the spring is turned through them, one after another, an inch deep, and as clear as when it left the hill.

It is cut from October to May. Three women of the parish stand in the beds in pattens, with their gowns pinned up, and cut with a knife; they tie it with a rush in bunches, a bunch being as much as will fill the hand; and it is packed wet in flat hampers, eight dozen to the hamper, to go up from the George by the night coach. It is in Covent Garden by five. By seven it is being cried in St Giles’s, at a halfpenny the bunch, to people who have seen nothing green since Michaelmas.

Pocock comes out upon his hatch to watch the first hamper carried up the bank.

“I’ve raked that out of my wheel for fifty year, sir, and cursed it.”

The first hamper makes nine shillings in the market. The coach has two of the nine for carrying it; and the salesman, who is a stranger to you, and writes from the Piazza, has one more for his trouble.` };
VENT_PAPERS.coalbore = { title:'Something Black',
  text:() => `What the well-sinker brought up lies upon a plate in the estate office: a lump of the size of a man’s two fists, brownish black, with the grain of wood in it, and here and there a yellow speck that shines. ${steward()} has put a corner of it into the fire. It burns slowly, with a blue flame, and a smell of brimstone that brings Mrs Bunce to the head of the kitchen stairs.

Mr William Smith, the surveyor, who cut the coal canal in Somersetshire, and is said to be making a map of what lies under the whole of England, is at the George for one night upon his way to London. He is shown the lump by candlelight, and turns it over once.

“That is wood, sir, and it lies upon chalk. I should bore for water.”

The borer comes upon the Monday from Radstock, where they have gone down for coal these five-and-forty years; a spare man, by name Tucker, with a tripod of three fir poles, a windlass, and a cart-load of iron rods that screw one into another. He is to have twenty shillings a foot for the first hundred feet, and five-and-thirty for every foot beyond. He hears Mr Smith’s opinion repeated to him with great respect, and observes that he has never yet been sent for, by any gentleman, to find chalk.

Four men walk round at the windlass. The chisel is let fall, and drawn, and let fall; and at every sixth foot the rods come up, to have another screwed on. By Saturday night he is at forty-one feet, in a blue clay, and has a row of little heaps laid out upon a board beside the hole, each with its depth chalked against it.` };
VENT_PAPERS.bull = { title:'A Son of Comet',
  text:() => `He is nineteen days upon the road from Darlington, at twelve miles a day, with a drover behind him who is understood at Hatherley by nobody, and a pedigree which travels in a tin case upon the drover’s back. He is turned into the home close before breakfast; and Hartopp, who has ridden over without his own, is at the rails with a measuring tape before the gate is well fastened.

“Capabilities, sir! Only look at his capabilities behind!”

He is red and white, fourteen months old, and of one breadth from the shoulder to the tail, so that the bailiff, standing at his head, cannot see the drover, who is standing at his rump. His legs are short. Hartopp girths him at six feet two inches, writes the figure upon his cuff, and girths him again.

The pedigree is then taken out of its case, and read aloud across his back. He is by Comet. Comet was by Favourite; and Comet’s dam was by Favourite also, out of a cow who was Favourite’s own mother. Hartopp reads it as a man reads the Table of Kindred and Affinity, without lifting his eyes; and the bailiff, who has heard him to the end, asks leave to see the paper, and goes through it for himself with his thumb.

Three hundred guineas were given for him, and the drover has nine shillings for his road home. The fee is fixed at a guinea the cow. Upon the Monday morning the first cow is led into the close; and it is Hartopp’s.` };
VENT_PAPERS.cottage = { title:'Thatch, and a Butler’s Pantry',
  text:() => `The cottage stands upon the bank below the mill, with its back to the lane; and the builder from Reading has put into it whatever a cottage ought to have. The thatch, which is eighteen inches thick, has been brought down over the upper windows as far as their middle panes. Before the door runs a verandah, held up by nine trunks of young fir with the bark left on, at the foot of each of which a honeysuckle has been planted, and tied.

Within there are a drawing-room of thirty feet, an eating-room, eight bedrooms, a water-closet upon Mr Bramah’s patent, and a butler’s pantry. The thatcher, who was three weeks upon the roof, and who lives under one himself, asked upon the last day whether he might be shown over it; and came out again without making any observation.

It is taken for the summer, at eighty guineas, by the lady of an Alderman of the Ward of Portsoken, who arrives in June with two carriages, eleven servants, a harp, and a physician’s opinion in writing that she is to live low. You wait upon her the second morning, and find her upon the verandah in a straw hat.

“We mean to live quite as cottagers, and to dine at six.”

She is charmed with the river. Before you have taken your leave she has asked whether the mill is obliged to go on a Sunday, and at what hour the rooks may be expected to have done; and in the afternoon her man is at the Hall, with her compliments, for ice.` };
VENT_PAPERS.troopers = { title:'The Broad Arrow',
  text:() => `They are sold in the Forbury at Reading by a Deputy Commissary in a cocked hat, who stands upon a wagon, and are brought to him one at a time by the men who rode them. Every horse has a number in chalk upon his hip, and the King’s broad arrow clipped into the hair of his near quarter. The troopers have been ordered to say nothing as to temper or soundness, and they obey the order; but each of them, as his number is knocked down, takes off the bridle himself.

You buy thirty, between a brewer who wants ten, and a man from Smithfield who would have taken the four hundred at his own price. They come, one with another, to eleven pounds${vent('remounts') ? `; and there is a chestnut among them, with a white blaze, for whom the same Commissary gave you five-and-twenty at Lady Day` : ''}.

A serjeant, with one sleeve pinned across his coat, is at the gate as they are led out.

“Mind the trumpet, sir. That’s all I say.”

They go home by the Bath road in a string, tied head to tail, with four of your carters to lead them; and they go as quietly as sheep for fourteen miles. At Thatcham the Bath coach comes up behind them, and the guard sounds his horn for the turnpike. The thirty halt. They then wheel to the left out of the string, upon the centre, taking the four carters with them; and they are found formed in two ranks across the turnpike road, dressed by the right, with their ears forward, when the coach comes up.` };

/* ---------- what each pays, and when ---------- */
{ const tick = ventureTick;
  ventureTick = function(line){ tick(line); if (S.dead || S.phase === 'end') return; const y = S.year, q = S.season, earn = (label, a) => { line(label, a); if (a > 0) S.yearIncome += Math.round(a); };
    if (F('kitchen') && q === 3) earn('Coals saved by the Rumford roaster', 14);
    if (!S.vent) return;
    if (live('tanyard') && q === 2 && y > vent('tanyard').year) { if (chance(0.1)) { line('The tan-yard: a pit of hides spoiled', -30); S.notes.push('The brook at Wyvern came over its bank in the night, and stood two days in the lower pits of the tan-yard; and sixty hides, which had lain there ten months, have been sold to the glue-maker.'); }
      else earn('Half the tan-yard at Wyvern', y >= 1815 ? 40 : 70); }
    if (live('sailcloth') && q === 3 && y > vent('sailcloth').year) {
      if (y >= 1815) { earn('The looms at Abingdon, sold', 200); stopVenture('sailcloth', 'Ended by the peace'); S.notes.push('The Navy Board has its ships laid up in ordinary by the score, and wants no canvas; the forty looms at Abingdon have been sold to a maker of sacks, and Mr Fletcher remits you two hundred pounds.'); }
      else if (chance(0.15)) { line('Canvas refused at Deptford', 0); S.notes.push('The surveyor at Deptford has held the Abingdon canvas against his window, and refused the whole delivery for three thin bolts; and it has been sold at Reading wharf, to cover barges.'); }
      else earn('Canvas for the Navy Board', 120); }
    if (live('powderwood') && q === 1 && y > vent('powderwood').year) {
      if (y >= 1815) { stopVenture('powderwood', 'Ended by the peace'); S.notes.push('Mr Garrod writes from Waltham Abbey that the mills have nine thousand barrels of powder in store, and nobody to fire it at; and that he is to buy no wood this year.'); }
      else earn('Alder and dogwood, for the powder mills', 38); }
    if (live('colt') && q === 2 && y > vent('colt').year) { const r = Math.random();
      if (r < 0.2) { earn('Half the colt, and half the Plate', 900); S.notes.push('The colt Hatherley won the Town Plate at Reading in two heats, upon Bulmarsh Heath, with his ears pricked; and was sold upon the course the same evening to a gentleman who trains for the Prince. Your half of him, with your half of the Plate, comes to nine hundred pounds.'); }
      else if (r < 0.55) { earn('Half the colt, sold', 240); S.notes.push('The colt Hatherley ran third at Abingdon, and second at Reading to a horse of Lord Cullerne’s; and Lockett, who does not keep a second horse for anybody, has sold him to an officer of the Tenth for a charger. Your half comes to two hundred and forty pounds.'); }
      else { earn('Half the colt, sold for a hack', 30); S.notes.push('The colt Hatherley was pulled up lame at Abingdon in his first heat, a quarter of a mile from home; and Lockett has sold him to the surgeon at Ilsley, to go in a gig. Your half comes to thirty pounds.'); }
      stopVenture('colt', 'Sold'); }
    if (live('cress') && q === 0 && y > vent('cress').year) { if (y === 1814) { earn('Water-cress, after the frost', 6); S.notes.push('The spring below the mill did not freeze in the great frost; but the cress stood out of the water black from Christmas to the middle of February, and two hampers went to London, where there were commonly sixty.'); }
      else earn('Water-cress, sent to Covent Garden', 28); }
    if (live('coalbore') && S.t - (vent('coalbore').t || 0) >= 3) { const r = Math.random();
      if (r < 0.15) { earn('The clay in Kintbury Lane, let to a pipe-maker', 620); stopVenture('coalbore', 'Clay found, and no coal');
        S.notes.push('The borer has found no coal in Kintbury Lane. Between forty feet and fifty-three he was in a white clay; of which a pipe-maker at Reading, having baked a piece in his kiln, has taken the digging for seven years, and paid down six hundred and twenty pounds.'); }
      else if (r < 0.45) { add({goodwill:3}); fl('borewell'); stopVenture('coalbore', 'Water found, and no coal');
        S.notes.push('At two hundred and ten feet the borer in Kintbury Lane went through into water, which rose in the hole of itself, and has run over the top of it ever since, at a hogshead in the hour. The six cottages there, which fetched from the Kennet, have a spout at their doors; and Tucker has asked to be paid as for coal.'); }
      else { stopVenture('coalbore', 'Given up at three hundred feet');
        S.notes.push('The borer in Kintbury Lane has gone down three hundred and four feet, through sixty of clay and sand and two hundred and forty-four of chalk, and has there broken his chisel upon a flint. He has sent in his rods, his account, and a pill-box of white powder, which is labelled as the lowest sample.'); } }
    if (live('bull') && q === 2 && y > vent('bull').year) { if (chance(0.07)) { stopVenture('bull', 'Dead'); S.notes.push('The short-horned bull was found dead in the home close upon Thursday morning, blown, having broken into the clover in the night; and the farrier, who opened him, gives it as his opinion that nothing ailed him else.'); }
      else earn('The short-horned bull: fees, and calves sold', 55); }
    if (live('cottage') && q === 2 && y > vent('cottage').year) { if (chance(0.18)) { line('The cottage, unlet', 0); S.notes.push('It rained upon St Swithin’s day, and upon thirty of the forty after it; and the cottage below the mill, which two London families came down to see, has stood the summer through with the blinds drawn.'); }
      else earn('The cottage below the mill, let for the summer', 80); }
    if (live('troopers') && q === 3) { const r = Math.random();
      if (r < 0.35) { earn('Thirty troop horses, sold at Wyvern fair', 630); S.notes.push('The thirty troop horses, having had their month of Hatherley hay, were sold at Wyvern fair in pairs; and the coach proprietors, who have gone short of cattle ever since the army began to buy, gave twenty guineas round.'); }
      else if (r < 0.75) { earn('Thirty troop horses, sold at Wyvern fair', 410); S.notes.push('There were troop horses at every fair in the county this autumn, with the arrow upon them; and your thirty went at Wyvern for between thirteen and fourteen pounds apiece.'); }
      else { earn('Thirty troop horses, sold to a dealer', 230); S.notes.push('Eleven of the thirty troop horses were bought at Wyvern fair by farmers, and nine of the eleven were sent back within the week; two plough teams having gone through a hedge in line, it appears, upon the Newbury coach sounding her horn in the lane. The whole were sold at last to a dealer, for two hundred and thirty pounds.'); }
      stopVenture('troopers', 'Sold'); }
  }; }
{ const m0 = marks;
  marks = function(){ const m = m0(), put = (k, n, t) => { if (n) { m.why[k].push((n > 0 ? '+' : MINUS) + Math.abs(n) + ' ' + t); m[k] = clamp(m[k] + n, 5, 95); } };
    put('goodwill', F('engine') ? 1 : 0, 'The parish engine'); put('goodwill', F('monitors') ? 1 : 0, 'The school upon Mr Lancaster’s plan'); put('goodwill', F('almshouses') ? 2 : 0, 'The almshouses'); put('standing', F('almshouses') ? 1 : 0, 'The almshouses');
    put('standing', F('stables') ? 2 : 0, 'The new stables'); put('standing', F('telescope') ? 1 : 0, 'Dr Herschel’s telescope'); put('goodwill', F('shop') ? 1 : 0, 'The parish shop'); put('goodwill', F('savings') ? 1 : 0, 'The savings bank');
    put('goodwill', F('borewell') ? 1 : 0, 'The spout in Kintbury Lane');
    return m; }; }
