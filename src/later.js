/* The later years: what is offered when the first works are built and the first ventures have run out, the Brazil shares brought on to the Ventures page, and Mr Crabbe's opinion of his master.
   Six ventures and three works are kept out of the book until their year comes; each is announced by a line in the memoranda the quarter it opens (S.newLots).
   Sources for the dates: Ellman's Southdowns at Lewes fair; the Dunstable plait trade under the war duties on Leghorn; the Gas Light and Coke Company's charter of 1812;
   the Charter Act of 1813, opening the India trade to private ships from April 1814; the Royal Jennerian Society of 1803; the Jubilee of 25 October 1809. */

/* ---------- when each comes into the book ---------- */
const merinoOver = () => S.year >= 1811 || (!!vent('merino') && !!vent('merino').ended);
const LATE = {
  southdown:{ when:() => S.year >= 1806 && merinoOver(),
    news:() => `Mr Ellman of Glynde is to sell Southdown rams at Lewes fair this year; and Hartopp, who gave forty guineas for a merino, has written for the catalogue.` },
  coach:{ when:() => S.year >= 1805,
    news:() => `A coach called the Defiance is to run from the George at Wyvern to Ludgate Hill in nine hours; and the proprietors, wanting horses for the Hatherley stage, have a share to sell.` },
  plait:{ when:() => S.year >= 1806 && S.year <= 1814,
    news:() => `Leghorn hats being shut out by the war, the Dunstable makers will buy English plait at any price; and a woman who can teach it has asked the vestry for a room.` },
  papermill:{ when:() => S.year >= 1807,
    news:() => `A paper-maker from Thatcham has walked the Kennet below the mill with a level in his hand; and he says there is fall enough for a vat mill, if a gentleman will find the building.` },
  gaslight:{ when:() => S.year >= 1812,
    news:() => `The Gas Light and Coke Company has its charter; and Hartopp has the prospectus in his hat, having marked upon it the names of such proprietors as he has dined with.` },
  indiaman:{ when:() => S.year >= 1814 && !(vent('privateer') && vent('privateer').how === 'Taken'),
    news:() => `The India trade being thrown open by the late Act, the owners of the Hetty have taken out her guns, and advertise her for Bombay in sixteenths.` },
  vaccine:{ work:true, when:() => S.year >= 1803,
    news:() => `The small-pox is at Newbury. The surgeon there has cow-pox matter of Dr Jenner’s own stock, and will come out to any parish that sends for him.` },
  lodge:{ work:true, when:() => S.year >= 1806,
    news:() => `Lord Cullerne has built a lodge at his east gate, in the Gothic taste, and put a man into it to open; the Hall having but the one lodge, upon the village side, and its drive to the London road being shut, as it was in your uncle’s time, by a hurdle.` },
  park:{ work:true, when:() => S.year >= 1803,
    news:() => `Mr Repton has been a week at Cullerne Castle with his theodolite, at five guineas a day; and he lets it be known in Wyvern that he has two days disengaged before he goes into Wiltshire.` },
  wing:{ work:true, when:() => S.year >= 1805,
    news:() => `The Tamworths have added a library to their house, of forty feet, with a bow; and their architect, who was a pupil of Mr Wyatt, has left his card at the Hall.` },
  modelfarm:{ work:true, when:() => S.year >= 1806,
    news:() => `Mr Coke has shown three hundred gentlemen over his new farmyard at Holkham; and Hartopp, who was one of them, has paced out the plan of it upon your lawn.` },
  brewery:{ when:() => S.year >= 1804,
    news:() => `Old Mr Sims, who has brewed at Wyvern these forty years, and owns nine of its public houses, is dead; and his widow will sell the copper, the houses and the goodwill together.` },
  wharf:{ when:() => S.year >= 1811,
    news:() => `The Kennet and Avon Canal is open from Newbury to Bath; and its engineer has ruled a line upon the map from the nearest pound to Hatherley Mill, of a mile and three furlongs.` },
  clock:{ work:true, when:() => S.year >= 1809,
    news:() => S.year === 1809 ? `Every parish in the county is to mark the King’s Jubilee in October. Kintbury has voted an ox, and Inkpen a clock; and Hatherley tower has shown ten minutes past four since your uncle’s time.`
      : `The clock in Hatherley tower has shown ten minutes past four since your uncle’s time; and Thwaites of Clerkenwell will make a new one for a hundred and fifty pounds.` }
};
const lotOpen = id => !LATE[id] || !!(S.newLots && S.newLots[id] !== undefined);
/* A lot that came into the book after the first quarter is new until its own line has been opened once (S.seenLots); the lists set it first and mark it, and the plan puts up a board where one waits.
   A book begun before this was kept has everything a year old or more taken as seen. */
const lotsSeen = () => { if (!S.seenLots) { S.seenLots = {}; for (const id in S.newLots || {}) if (S.t - S.newLots[id] > 3) S.seenLots[id] = 1; } return S.seenLots; };
const lotNew = id => !!LATE[id] && !!S.newLots && S.newLots[id] > 0 && !lotsSeen()[id] && S.phase !== 'end' && !S.dead;
function lotSeen(id){ if (!lotNew(id)) return; lotsSeen()[id] = 1; if (typeof save === 'function') save(); }
function lateTick(){ if (S.dead || S.phase === 'end') return; S.newLots = S.newLots || {};
  for (const id in LATE) if (S.newLots[id] === undefined && LATE[id].when()) { S.newLots[id] = S.t; if (S.t > 0) S.notes.push(LATE[id].news()); } }

/* ---------- three works ---------- */
PROJECTS.vaccine = { fx:() => ['+4 Goodwill'].concat(parsonFx(1)), effects:`Goodwill rises, and settles two higher. The parson is obliged.`, name:'Have the parish vaccinated for the cow-pox',
  line:'A surgeon scratches the arm with a lancet dipped in matter from the cow-pox. Dr Jenner has shown that a person so treated does not take the small-pox.',
  seasons:1, cost:() => 40, if:() => lotOpen('vaccine') && !F('vaccinated'),
  blurb:`A shilling an arm, for every child in the parish and as many grown persons as will come.`, gain:'Goodwill',
  done:() => { fl('vaccine'); fl('vaccinated'); add({goodwill:4}); oblige(1, 'You had the parish vaccinated in his vestry');
    return `The surgeon from Newbury sets up in the vestry, with the cow-pox matter dried upon ivory points in a tin box; and between ten and four he does a hundred and thirty-one children, and nine grown persons, at a shilling an arm.

Old Dewey, who had the small-pox in ’61 and carries the marks of it, stands in the porch the whole day, to tell every mother going in that a child done at Kintbury has since been heard to low.

At Michaelmas the small-pox is at Kintbury and at Inkpen, where it buries eleven; and it does not come up the lane.`; }};
PROJECTS.lodge = { fx:['+4 Standing'], effects:`Standing rises, and settles two higher.`, name:'Build a lodge and iron gates on the London road',
  line:'A second lodge, of flint and brick, where the drive meets the London road. The gates are cast at Reading and hung between stone piers.',
  seasons:2, cost:() => 280, if:() => lotOpen('lodge'),
  blurb:`The drive is shut at that end by a hurdle, which callers lift for themselves; and the old lodge is at the village gate.`, gain:'Standing',
  done:() => { fl('lodge'); add({standing:4});
    return `The lodge stands finished where the drive meets the London road, eight-sided, of flint with brick at the corners, and one chimney rising out of the middle of the roof; and the gates, which came from the Reading foundry upon two wagons, are hung between stone piers, with your crest in iron at the top of each.

A pensioner of the Berkshire Militia is put in with his wife, to open. In the first week he opens to the Tamworths’ carriage, to Lord Cullerne’s agent, and to the fishmonger’s cart; and to the fishmonger, as being the first of the three to arrive, he presents arms.`; }};
PROJECTS.clock = { fx:() => ['+3 Goodwill', '+2 Standing'].concat(parsonFx(1)), effects:`Goodwill and standing both rise, and each settles one higher. The parson is obliged.`, name:'A clock for the church tower',
  line:'An eight-day clock by Thwaites of Clerkenwell, with one painted face to the street. It strikes the hours upon the tenor bell.',
  seasons:1, cost:() => 150, if:() => lotOpen('clock'),
  blurb:`The old clock stopped in your uncle’s time. The parish tells the hour by the sun, and by Mr Hartopp.`, gain:'Goodwill and standing',
  done:() => { fl('clock'); add({goodwill:3, standing:2}); oblige(1, 'You gave his tower a clock');
    return `The clock is up in the church tower, by Thwaites of Clerkenwell, with one face to the street, a gilt hand, and a stroke upon the ${F('bells') ? 'tenor' : 'treble'} bell that is heard at Long Barrow when the wind is south.

Until this week the men in the fields have left off when the farmer told them it was six; and Hartopp has been over to you about it twice.

“They stand and count it, sir. They count it aloud.”`; }};

/* ---------- three great works, and two follies ----------
   The great works open midway, and cost as much as a farm. The follies are listed from 1800, and may be built by a squire with four thousand pounds in hand or a rental of two thousand five hundred. */
PROJECTS.park = { fx:['+6 Standing', '+3 Household'], effects:`Standing rises, and settles three higher. The household pleased.`, name:'Lay out the park after Mr Repton',
  line:'Mr Repton paints the park as it is, and upon a flap of paper as it might be. A lake is dug, the kitchen garden is moved and four hundred trees are planted.',
  seasons:4, cost:() => 1800, if:() => lotOpen('park'),
  blurb:`He charges five guineas a day, and thirty more for the Red Book.`, gain:'Standing; the household',
  done:() => { fl('park'); add({standing:6, family:3});
    return `The park is finished to the Red Book. Where the cow pasture was there is a lake of nine acres, with an island in it; the kitchen garden has been carried a quarter of a mile off, behind a plantation; and the Wyvern road, which used to pass within sight of the windows, has been turned at your expense round the back of a hill.

Mr Repton comes over to see it; and having lifted the flap of his own drawing, he compares the one with the other for some time.

“The water is a little larger than I painted it, sir. I should charge the difference to Nature.”`; }};
PROJECTS.wing = { fx:['+8 Standing', '+4 Household', '+2 Henrietta'], effects:`Standing rises a good deal, and settles four higher. Henrietta and the household pleased.`, name:'Build a new wing, with a library of forty feet',
  line:'A wing upon the east side, of two storeys, in the same red brick. Below is a library with a bow window, and above it are four bedrooms.',
  seasons:4, cost:() => 2400, if:() => lotOpen('wing'),
  blurb:`The Hall has eleven bedrooms. The Tamworths have nineteen.`, gain:'Standing; Henrietta',
  done:() => { fl('wing'); add({standing:8, family:4}); reg('henrietta',2,'You built her the new wing');
    return `The new wing is roofed, glazed and papered: a library of forty feet below, with a bow to the park, and four bedrooms over it, so that the Hall has now fifteen. ${ended('library') ? 'The sermons out of the old book-room, being set up in the new, fill one shelf of it and a part of another' : 'The books out of the old book-room, being set up in the new, fill one wall of it and a part of another'}; and the joiner desires to know what is to stand upon the rest.

A London bookseller supplies two hundred and ten feet of divinity and county history, in calf, at fourteen shillings the foot.`; }};
PROJECTS.modelfarm = { fx:['+ Home farm wheat an eighth more', '+ Every farm worth a twentieth more to let', '+3 Standing'], effects:`The home farm grows about an eighth more wheat, and every farm is worth a twentieth more to let. Standing rises, and settles one higher.`, name:'Rebuild the home farm as a model farmyard',
  line:'A square of brick buildings round a paved yard: feeding houses, a granary upon staddles and stalls for forty beasts. The dung is kept under cover.',
  seasons:3, cost:() => 1600, if:() => lotOpen('modelfarm'),
  blurb:`After the yard at Holkham, where every beast is fed by the bushel and weighed.`, gain:'More wheat, and better rents; standing',
  done:() => { fl('modelfarm'); S.improve += 2; add({standing:3});
    return `The new yard at the home farm is finished, four-square, in brick, with a clock turret over the granary; and there are forty bullocks tied up in it, each having his name, his weight at Michaelmas, and what he has eaten since, chalked upon a board above his head.

Gentlemen come from as far as Abingdon to walk round it. The bailiff, who has the boards to chalk, has asked for a boy that can write.`; }};
const follyWhy = () => S.money >= 4000 || rentalNow() >= 2500 ? '' : 'A folly is for a man with £4,000 in his purse, or a rental of £2,500. You have ' + fmt(Math.max(0, Math.floor(S.money))) + ', and a rental of ' + fmt(Math.round(rentalNow())) + '.';
const follyIf = () => S.year >= 1800 && !follyWhy(), follyEarly = () => S.year >= 1800 ? follyWhy() : '';
PROJECTS.tower = { fx:['+6 Standing'], effects:`Standing rises, and settles two higher.`, name:'A Gothic tower upon the Down',
  line:'Eighty feet of flint, with a stair, battlements and a room at the top to dine in. It is of no use, and is seen from three counties.',
  seasons:3, cost:() => 1200, if:follyIf, early:follyEarly,
  blurb:`Lord Cullerne has an obelisk. It is forty feet.`, gain:'Standing',
  done:() => { fl('tower'); add({standing:6});
    return `The tower stands finished upon the Down, eighty feet of flint and brick, with a stair of a hundred and thirty steps, and a room at the top where six may dine, if the dinner can be got up to them hot.

From the leads upon a clear day there may be counted nine church spires, and the smoke of Reading. Lord Cullerne, who has had an obelisk of forty feet these thirty years, rides over to look; and having walked once round the foot of it, he asks the mason what it is for.

“For the view, my lord.”

“Ain’t there a hill?”`; }};
PROJECTS.hermitage = { fx:['+4 Household', '+3 Standing'], effects:`The household pleased. Standing rises, and settles one higher.`, name:'A hermitage in Cuckoo Copse, and a hermit',
  line:'A hut of roots and bark beside the spring, with a stone seat and a skull. A man is hired to live in it, and to be seen at a distance by company.',
  seasons:1, cost:() => 350, if:follyIf, early:follyEarly,
  blurb:`He is to have fifty pounds a year, a Bible, an hour-glass and a hair shirt, and is not to cut his nails.`, gain:'The household; standing',
  done:() => { fl('hermitage'); add({family:4, standing:3});
    return `The hermitage is built in Cuckoo Copse, of roots and bark, with a skull upon the table; and a hermit is found by advertisement in the Mercury, a man of sixty from Hungerford, who engages for seven years at fifty pounds, and is to wear a beard, speak to nobody, and be seen reading.

He is shown to the Tamworths upon the first fine Sunday, at forty yards, and gives great satisfaction. In the third week Mudge reports that the beard has been seen in the tap of the Bell, with the hermit behind it; and the place is filled at Michaelmas by a second, who brings his own hour-glass.`; }};

/* ---------- six ventures, and two great ones ---------- */
const gasPrice = v => { v.px = v.px || {}; let p = 50;
  for (let y = v.year + 1; y <= S.year; y++) { if (v.px[y] === undefined) v.px[y] = y === v.year + 1 ? Math.round(p - 22 + Math.random() * 24) : Math.max(15, Math.round(p - 8 + Math.random() * 44)); p = v.px[y]; }
  return p; };
Object.assign(VENTURES, {
  southdown:{ fx:['+£55 a year in wool and draft ewes', MINUS + '£40 in a year of rot', '+£180 if sold'], risk:1, odds:{"well": 0.75, "dull": 0.15, "ill": 0.1}, effects:`About £55 a year. £40 lost in a wet year, if the rot comes. The flock sells for £180.`,
    name:'A Southdown flock', line:'Mr Ellman’s breed from Glynde in Sussex, black in the face and short in the leg. You buy two rams and sixty ewes at Lewes fair.', where:'The Down', cost:260,
    well:'Mutton that the London butchers ask for by name, and a fleece of three pounds.', ill:'A down sheep rots in a wet summer like any other.', state:v => 'On the Down since ' + v.year,
    endLabel:'Sell the flock', end:() => { S.money += 180; return `The Southdowns are sold at Ilsley fair in one lot, and make £180.`; }},
  coach:{ fx:['+£70 a year', MINUS + '£45 when a horse is lost', '+£300 if sold'], risk:1, odds:{"well": 0.75, "dull": 0.1, "ill": 0.15}, effects:`About £70 a year from the fares. A horse lost now and then, £45. The share sells for £300.`,
    name:'A share in the Wyvern coach', line:'The Defiance runs from the George at Wyvern to the Bell Savage on Ludgate Hill in nine hours. Each proprietor finds the horses for one stage of the road.', where:'The London road', cost:400,
    well:'Four insides and ten out, every day but Sunday, at fourpence a mile.', ill:'A coach horse lasts four years upon a fast stage.', state:v => 'Horsing the Hatherley stage since ' + v.year,
    endLabel:'Sell the share', end:() => { S.money += 300; return `Your share in the Defiance, with the eight horses of the Hatherley stage, goes to the landlord of the George for £300.`; }},
  plait:{ fx:['+£22 a year', '+2 Goodwill', MINUS + ' Ended by a peace'], risk:1, odds:{"well": 0.7, "dull": 0.3, "ill": 0}, effects:`About £22 a year while Italian straw is kept out by the war. Goodwill settles two higher while the school is kept. A peace ends it.`,
    name:'A straw-plait school', line:'A room over the wheelwright’s, and a woman from Dunstable to teach. The girls split wheat straw and plait it by the score of yards for the hat-makers.', where:'Kintbury Lane', cost:60,
    no:() => S.year >= 1815 ? 'The Dunstable dealers buy no English plait since the peace.' : '',
    well:'A girl of nine can earn three shillings a week at it, and the school takes a penny in the shilling.', ill:'The trade lives upon the war.', state:v => 'Forty girls plaiting since ' + v.year,
    endLabel:'Shut the school', end:() => `The plait school is shut, and the woman from Dunstable has her coach fare home.` },
  papermill:{ fx:['+£110 a year while the war lasts', '+£150 a year in peace', MINUS + '£250 and the mill, if the drying loft takes fire', '+£600 if sold'], risk:2, odds:{"well": 0.65, "dull": 0.2, "ill": 0.15}, effects:`£110 a year while rags are at the war price, and £150 in peace. If the loft takes fire the mill is gone, and £250 with it. Sells for £600.`,
    name:'A paper mill on the Kennet', line:'A vat mill below Hatherley Mill, with a rag-house and a drying loft. It makes writing paper, and the blue paper that sugar loaves are wrapped in.', where:'The Mill', cost:900,
    well:'Every attorney between Reading and Bath writes upon somebody’s paper.', ill:'The loft is of deal, and is full of paper.', state:v => 'Making paper since ' + v.year,
    endLabel:'Sell the mill', end:() => { S.money += 600; return `The paper mill is sold to the Thatcham maker for £600, with the vats, the moulds and eleven hundredweight of rags.`; }},
  gaslight:{ fx:['No dividend as yet', '+ or ' + MINUS + ' the price of the day when sold'], risk:2, odds:{"well": 0.45, "dull": 0.25, "ill": 0.3}, effects:`Ten shares at £50. The company has paid no dividend. They sell at the price of the day, which may be above fifty or a good deal below.`,
    name:'Ten shares in the Gas Light and Coke Company', line:'The company has the King’s charter to light London with gas made from coal. It is laying iron pipes under the streets of Westminster.', where:'Westminster', cost:500,
    well:'Pall Mall has been lit with it, and nobody was killed.', ill:'Sir Humphry Davy asks whether they mean to take the dome of St Paul’s for a gasometer.',
    state:v => 'Ten shares, at ' + fmt(gasPrice(v)) + ' a share to-day',
    worth:v => { const at = gasPrice(v); return {paid:v.paid || 500, now:at * 10, got:'ten shares at ' + fmt(Math.round((v.paid || 500) / 10)), at, per:'a share', par:'issued at £50', was:S.year > v.year + 1 ? v.px[S.year - 1] : S.year > v.year ? 50 : null, since:'last year'}; },
    endLabel:'Sell the shares', end:v => { const p = gasPrice(v) * 10; S.money += p; return `Mr Tidmarsh’s London agent has sold your ten gas shares at ${gasPrice(v)}. It comes to ${fmt(p)}.`; }},
  brewery:{ fx:['+£380 a year', '+£120 a year more while you hold the malthouse', MINUS + '£150 in a year of famine prices', '+£2,400 if sold'], risk:2, odds:{"well": 0.7, "dull": 0.1, "ill": 0.2}, effects:`About £380 a year, and £120 more while the malthouse is yours. £150 lost in a year of famine prices. Sells for £2,400.`,
    name:'Sims’s brewery at Wyvern', line:'The brewhouse in the Butts, with a copper of forty barrels and four drays. Nine public houses are tied to take its beer.', where:'Wyvern', cost:3500,
    well:'Nine houses that may sell no beer but yours.', ill:'Malt is taxed and beer is taxed; and when bread is dear the labourer drinks water.', state:v => 'Brewing since ' + v.year,
    endLabel:'Sell the brewery', end:() => { S.money += 2400; return `The brewery is sold to a Reading house for £2,400, with the copper, the drays and the nine public houses.`; }},
  wharf:{ fx:['+£260 a year in tolls and wharfage', '+2 Goodwill', MINUS + '£90 in a dry summer'], risk:1, odds:{"well": 0.8, "dull": 0.05, "ill": 0.15}, effects:`About £260 a year in tolls and wharfage. Goodwill settles two higher, coal being cheaper. £90 lost when the cut is shut for want of water.`,
    name:'A cut from the canal to Hatherley wharf', line:'A mile and three furlongs of canal, with two locks, from the Kennet and Avon to a wharf below the mill. Coal comes up it, and corn goes down.', where:'The Mill', cost:3000,
    well:'Somerset coal upon the wharf at eighteen shillings the ton, which was thirty by wagon.', ill:'Two locks drink a great deal of water in August.', state:v => 'Open to barges since ' + v.year },
  indiaman:{ fx:['+£1,100 if she comes home full', '+£520 if the market is dull', MINUS + ' The share lost if she does not come home'], risk:3, odds:{"well": 0.45, "dull": 0.35, "ill": 0.2}, effects:`One voyage to Bombay and home, about eighteen months. £1,100 if she comes home full, £520 if the market there is dull, and nothing if she is lost or condemned.`,
    name:'A sixteenth of the Hetty, for Bombay', line:'The Bristol privateer, with her guns out and a new copper bottom. Since April any British ship may trade to India, which till now was the Company’s alone.', where:'The Hetty, 180 tons', cost:500,
    no:() => S.year > 1814 || (S.year === 1814 && S.season === 3) ? 'She sailed with the September convoy, and takes no more owners until she is home.' : '',
    well:'Cotton piece goods, pepper and indigo, bought at Bombay with Birmingham hardware.', ill:'She was built to chase luggers in the Channel.', state:() => 'Sailed for Bombay in 1814' }
});
const ventureTickLate = ventureTick;
ventureTick = function(line){ ventureTickLate(line); lateTick(); brazSync(); if (!S.vent) return; const y = S.year, q = S.season, earn = (label, a) => { line(label, a); if (a > 0) S.yearIncome += Math.round(a); };
  if (live('southdown') && q === 1 && y > vent('southdown').year) { if (WEATHER[y] <= 0.85 && chance(0.5)) { line('Southdowns lost by the rot', -40); S.notes.push('It has been a wet summer upon the Down, and the shepherd has buried nineteen of the Southdowns.'); } else earn('Southdown wool and draft ewes', 55); }
  if (live('coach') && q === 3 && y > vent('coach').year) { if (chance(0.15)) { line('The Defiance: a wheeler dead in the collar', -45); S.notes.push('The Defiance came down Speen hill on Tuesday with a new coachman; and the near wheeler of your team, which was nine years old, fell dead at the George door.'); } else earn('Share of the Wyvern coach', 70); }
  if (live('plait') && q === 1 && y > vent('plait').year) { if (y >= 1815) { earn('The plait school', 5); stopVenture('plait', 'Ended by the peace');
      S.notes.push('Leghorn hats are in the London shops again since the peace, and at half the price; and the Dunstable dealer, who gave fourteenpence the score for Hatherley plait, has not called since March.'); }
    else earn('The plait school', 22); }
  if (live('papermill') && q === 3 && y > vent('papermill').year) { if (chance(0.05)) { if (F('engine')) { line('The paper mill: the loft fired, and put out', -40); S.notes.push('The drying loft of the paper mill took fire on Thursday night from a candle. The parish engine was at the door in nineteen minutes, and played upon it from the mill-pond until two; and the paper-maker has lost a week’s paper by the fire, and a month’s by the water.'); } else { stopVenture('papermill', 'Burnt'); line('The paper mill, burnt to the wheel', -250);
      S.notes.push('The drying loft of the paper mill took fire on Thursday night from a candle, and burnt until morning; the Sun Fire Office, having read its policy, will pay for the wheel.'); } }
    else earn('The paper mill', y >= 1814 ? 150 : 110); }
  if (live('brewery') && q === 3 && y > vent('brewery').year) { if (PRICES[y] >= 100) { line('The brewery, in a dear year', -150); S.notes.push('Bread being at famine price, the nine houses have drawn less beer in the year than in a common harvest month; and the brewery has cost you a hundred and fifty pounds to keep open.'); } else earn('Sims’s brewery, and the nine houses', 380 + (live('malthouse') ? 120 : 0)); }
  if (live('wharf') && q === 2 && y > vent('wharf').year) { if (chance(0.15)) { line('The cut, shut six weeks for want of water', -90); S.notes.push('There has been no rain since June, and the cut to Hatherley wharf was shut six weeks, with nine barges of coal lying in it upon the mud.'); } else earn('Tolls and wharfage, Hatherley wharf', 260); }
  if (live('indiaman') && y === 1815 && q === 2) { const v = vent('indiaman'), r = v.fate === undefined ? Math.random() : v.fate;
    if (r < 0.45) { earn('A sixteenth of the Hetty’s cargo from Bombay', 1100); stopVenture('indiaman', 'Home from Bombay'); S.notes.push('The Hetty is in King Road from Bombay, in a hundred and thirty-one days, with cotton piece goods, pepper and indigo; and Bristol, which has had the Company’s prices for two hundred years, has bought the whole at the ship’s side.'); }
    else if (r < 0.8) { earn('A sixteenth of the Hetty’s cargo from Bombay', 520); stopVenture('indiaman', 'Home from Bombay'); S.notes.push('The Hetty is home from Bombay; where, eleven other free traders having arrived in the same month with the same Birmingham hardware, she sold hers by the hundredweight.'); }
    else { stopVenture('indiaman', 'Condemned at Bombay'); S.notes.push('The Bristol agents write that the Hetty was surveyed at Bombay after her passage, and condemned as unfit to come home; and her hull has been sold there to a Parsee, for a sum which does not reach to sixteenths.'); } }
};
const marksLate = marks;
marks = function(){ const m = marksLate(), put = (k, n, t) => { if (n) { m.why[k].push((n > 0 ? '+' : MINUS) + Math.abs(n) + ' ' + t); m[k] = clamp(m[k] + n, 5, 95); } };
  put('goodwill', F('vaccine') ? 2 : 0, 'The parish vaccinated'); put('standing', F('lodge') ? 2 : 0, 'The lodge and gates'); put('goodwill', F('clock') ? 1 : 0, 'The church clock'); put('standing', F('clock') ? 1 : 0, 'The church clock');
  put('goodwill', live('plait') ? 2 : 0, 'The plait school'); put('goodwill', live('wharf') ? 2 : 0, 'Coal at Hatherley wharf');
  put('standing', F('park') ? 3 : 0, 'Mr Repton’s park'); put('standing', F('wing') ? 4 : 0, 'The new wing'); put('standing', F('modelfarm') ? 1 : 0, 'The model farmyard'); put('standing', F('tower') ? 2 : 0, 'The tower upon the Down'); put('standing', F('hermitage') ? 1 : 0, 'The hermitage');
  return m; };

/* ---------- the Brazil Association, on the Ventures page ----------
   The papers go on as they did (bubbleTip, bubbleRise, bubbleCall, bubbleEnd in estate.js) and S.bub is still the whole account.
   This puts the shares in the book beside the Funds, where they may be bought and sold between papers at the price of the day.
   Bought at the price and sold at two under it, and no proprietor is allotted above forty: so there is nothing to be made by turning them over in one quarter. */
/* While the paper that moves the price lies unanswered upon the table, the page neither buys nor sells: the list in the book is last Saturday's (brazPrice moves only as the paper is answered). */
const brazPaper = () => (S.pending === 'bubbleRise' || S.pending === 'bubbleCall') && byId(S.pending).cond();
const brazPrice = () => { const b = bub(); return !b.rose ? 70 : !b.called ? 90 : b.fate === 'gone' ? 75 : 95; };
VENTURES.brazil = { fx:() => ['+ or ' + MINUS + ' the price of the day when sold. It is ' + brazPrice() + ' now', MINUS + ' Calls upon every share, if the Directors make them'], risk:4, odds:{"well": 0.2, "dull": 0.45, "ill": 0.35},
  effects:`Ten shares at the price of the day. They sell at two pounds under it. A proprietor answers for every call the Directors make.`,
  name:'Ten shares in the Brazil Association', line:'Mr Quill’s company at the Jerusalem Coffee-house, for sending British goods to Rio. The Mercury prints the price of its shares on Saturdays.', where:'Cornhill',
  get cost(){ return 10 * brazPrice(); },
  no:() => { const b = bub(); return b.done ? 'The list is shut.' : brazPaper() ? 'Not until the paper now upon the table is answered.' : b.shares >= 40 ? 'Mr Quill allots no proprietor above forty shares.' : ''; },
  well:'A ship at sea, a list of Directors, and a price that has risen every Saturday.', ill:'It has no charter. Every proprietor answers for its debts with all he has.',
  begin:() => { const b = S.bub, at = brazPrice(); b.shares += 10; b.paid = (b.paid || 0) + 10 * at; },
  state:() => cap1(numWords(bub().shares)) + ' shares, at ' + fmt(brazPrice()) + ' a share to-day',
  /* What the shares still held have cost: all that was paid, less the cost of those sold. A save from before that was reckoned, with half the shares sold (which alone leaves an odd five), or with a figure no share ever cost, shows no cost at all. */
  worth:() => { const b = bub(), n = b.shares, at = brazPrice(), cost = Math.round((b.paid || 0) - (b.off || 0)), known = n > 0 && cost >= 50 * n && cost <= 110 * n && !(b.off === undefined && n % 10 === 5);
    return {paid:known ? cost : null, now:(at - 2) * n, got:numWords(n) + ' shares' + (b.called ? ', with the call' : ''), at, per:'a share', par:(b.called ? '£60' : '£50') + ' paid up on each', sells:at - 2, was:!b.rose ? at : !b.called ? 70 : 100, since:'at the last list'}; },
  get endLabel(){ return 'Sell them at ' + (brazPrice() - 2); },
  canEnd:() => !bub().done && !brazPaper(), get endWhy(){ return S && brazPaper() ? 'Not until the paper now upon the table is answered.' : 'No broker will name a price until the Directors have met.'; },
  end:() => { const b = S.bub, n = b.shares, at = brazPrice() - 2, p = at * n; b.shares = 0; b.off = b.paid; S.money += p; fl('bubbleOut');
    return `Mr Tidmarsh’s London agent has sold your ${numWords(n)} Brazil shares at ${at}. It comes to ${fmt(p)}.`; } };
/* Keeps the page in step with the papers: shares taken by a paper appear in the book, and shares sold or forfeited by one leave it. */
function brazSync(){ const b = S.bub; if (!b || !b.tipped) return; S.vent = S.vent || {}; const v = S.vent.brazil;
  if (b.shares > 0 && (!v || v.ended)) S.vent.brazil = {year:S.year, t:S.t};
  else if (b.shares <= 0 && v && !b.done && !b.kept) delete S.vent.brazil;
  else if (b.shares <= 0 && v && !v.ended) { v.ended = S.year; v.how = b.kept ? 'Kept in the deed box' : F('bubbleMade') ? 'Paid off at £250 a share' : F('bubbleBurnt') ? 'Stopped payment' : 'Sold'; } }

/* The book lists a late lot only from the quarter it was announced, and the Brazil shares only while there is a Brazil Association. */
const venturesListAll = venturesList;
venturesList = function(){ if (S) brazSync();
  return venturesListAll().filter(v => (lotOpen(v.id) || v.state !== 'open') && (v.id !== 'brazil' || (S.bub && S.bub.tipped && (v.state !== 'open' || !S.bub.done)))); };

/* ---------- Mr Crabbe's opinion of his master ----------
   Until now nothing but a handful of papers moved it. He keeps the book, and judges by the book: a year that closes to the good, principal paid off, a rental that rises
   and a master who rides his farms all count with him; tradesmen at the office door, new borrowing, annuities, felled oaks and money put out at hazard count against.
   The points gather in S.stew, and at four (and two more for every step he already stands above Civil) he rises a step, and at three against him he falls one, with a line in the memoranda and a note against his name.
   A steward who is Fond finds money in the tradesmen's bills at Lady Day; one who is Cold loses some. Mr Lark, who has no page among the Persons, is not reckoned. */
const STEW_UP = {
  gain:n => `Crabbe, having cast the year twice, and found it ${pounds(n)} to the good both times, has brought the book up to the library himself, and laid it open at the page.`,
  paid:() => `Crabbe has written the payment into the mortgage account in red ink, which he keeps for that purpose; and Mrs Bunce says that he had to send to Wyvern for the bottle.`,
  clear:() => `The deed box is come home from the lender’s attorney, with whom it has lain since your uncle’s time; and Crabbe, who carried it up from the gig himself, has asked leave to buy a new lock for it.`,
  ride:() => `Crabbe, having ridden the round of the farms behind you, has taken a penknife to three figures in the rental, and written a larger over each.`,
  rent:() => `The rental at Lady Day stands higher than Crabbe has ever had to write it; and he has written it this year upon a fresh skin, in the large hand.`,
  works:() => `Crabbe has begun to walk strangers round the new works on a Sunday; and he tells them what each of them cost, to the shilling.` };
const STEW_DOWN = {
  red:() => `Crabbe has had the chandler, the saddler and the coal merchant in the estate office within the week; and when he brings the book up now, he lays it upon the table shut.`,
  loss:n => `Crabbe has cast the year, and found it ${pounds(n)} to the bad; and he has left the figure in pencil.`,
  borrow:() => `Crabbe, upon being told of the new mortgage, asks only for the lender’s name; which he writes at the head of a clean page, and rules the page for twenty years.`,
  annuity:() => `The annuity office having sent down its surgeon to look at you, Crabbe walked the man back to the gate; and he has since asked Mrs Bunce twice how you slept.`,
  timber:() => `Crabbe was at the felling in Hanger Wood from the first tree to the last, with the rental under his arm; and he has entered the oaks in it, by number, upon the side where he enters what is gone.`,
  hazard:() => `Crabbe has entered the new venture in the book under “Sundries”; there being, he says, no other head that will take it.`,
  rent:() => `The rental at Lady Day is less than it was a twelvemonth since; and Crabbe, who reads it out to you every year standing, has this year asked for a chair.` };
const STEW_NOTE = { gain:'The year closed to the good', paid:'You paid off principal', clear:'You cleared the mortgage', ride:'You rode the farms with him', rent:'The rental rose', works:'You laid money out upon the land, and had it to lay',
  red:'He answered the tradesmen for you', loss:'The year closed to the bad', borrow:'You borrowed again upon the land', annuity:'You sold an annuity upon your life', timber:'You felled the oaks', hazard:'You put money out at hazard' };
const stewOn = () => !!S && !F('crabbeGone') && !S.dead && S.phase !== 'end';
const stewOf = () => (S.stew = S.stew || {pts:0, up:'', down:'', n:0});
function stewScore(n, kind, sum){ if (!stewOn()) return; const s = stewOf(); s.pts += n; if (n > 0) { s.up = kind; if (sum) s.n = sum; } else { s.down = kind; if (sum) s.n = sum; } }
function stewSettle(){ if (!stewOn()) return; const s = stewOf(), c = S.chars.crabbe, need = 4 + 2 * Math.max(0, c.r);
  if (s.pts >= need && c.r < 4) { const k = STEW_UP[s.up] ? s.up : 'gain'; s.pts = 0; reg('crabbe', 1, STEW_NOTE[k]); S.notes.push(STEW_UP[k](s.n || 300)); }
  else if (s.pts <= -3 && c.r > -4) { const k = STEW_DOWN[s.down] ? s.down : 'red'; s.pts = 0; reg('crabbe', -1, k === 'rent' ? 'The rental fell' : STEW_NOTE[k]); S.notes.push(STEW_DOWN[k](s.n || 300)); }
  s.pts = clamp(s.pts, -5, need + 2); }
const stewWorth = () => Math.round(S.money - S.mortgage + ownLandValue());
const regardQuarterStew = regardQuarter;
regardQuarter = function(line){ regardQuarterStew(line); if (!stewOn()) return; const s = stewOf(), q = S.season, c = S.chars.crabbe;
  if (S.money < 0 && S.red) stewScore(estIdx() >= 2 ? -2 : -1, 'red');
  if (q === 3) { const now = stewWorth(); if (s.y0 !== undefined) { const d = now - s.y0;
      if (d >= 1000) stewScore(2, 'gain', Math.round(d / 50) * 50); else if (d >= 300) stewScore(1, 'gain', Math.round(d / 10) * 10); else if (d <= -300) stewScore(d <= -1000 ? -2 : -1, 'loss', Math.round(-d / 10) * 10); }
    s.y0 = now; }
  if (q === 0) { const r = Math.round(rentalNow()); if (s.r0 !== undefined) { if (r > s.r0 + 20) stewScore(1, 'rent'); else if (r < s.r0 - 20) stewScore(-1, 'rent'); } s.r0 = r;
    if (c.r >= 3) { const a = 20 + 10 * c.r; line('Found by Mr Crabbe in the tradesmen’s bills', a, 'He goes through them twice for a master he thinks well of.'); }
    else if (c.r <= -3 && !F('crabbeSkims') && !T('figures')) line('“Sundries” (Mr Crabbe)', -30, 'He does not go through the bills for a master he thinks ill of.', 1); }
  stewSettle(); };
{ const credit = takeCredit; takeCredit = function(id){ const ok = credit(id); if (ok) { if (id === 'repay') stewScore(S.mortgage ? 1 : 2, S.mortgage ? 'paid' : 'clear'); else if (id === 'mortgage') stewScore(-1, 'borrow'); else if (id === 'annuity') stewScore(-2, 'annuity'); else if (id === 'timber') stewScore(-1, 'timber'); else if (id === 'redeem') stewScore(1, 'paid'); save(); } return ok; };
  const work = beginWork; beginWork = function(id){ const ok = work(id); if (ok) { const s = stewOn() && stewOf(); if (S.money < 0) stewScore(-1, 'red'); else if (s && s.built !== S.year) { s.built = S.year; stewScore(1, 'works'); } save(); } return ok; };
  const venture = beginVenture; beginVenture = function(id){ const d = VENTURES[id], ok = venture(id); if (ok && d && d.risk >= 3) { stewScore(-1, 'hazard'); save(); } return ok; };
  const ride = UNDERTAKINGS.find(u => u.id === 'ride'), go = ride.go; ride.go = function(){ const s = stewOn() && stewOf(); if (s && s.rode !== S.year) { s.rode = S.year; stewScore(1, 'ride'); } return go(); }; }

/* ---------- the last five years: four works and three ventures, each behind a gate ----------
   Every one of these is listed from its year, and shut until something else is held: a title, the model farmyard, the new wing, Mr Repton's park, a share in the coach, the cut to the wharf.
   Sources for the dates: Westmacott elected R.A. in 1811, his yard at 14 South Audley Street; Trevithick's threshing engine for Sir Christopher Hawkins at Trewithen, 1812;
   Hopper's cast-iron conservatory at Carlton House and the Regent's fête of 19 June 1811; the Treaty of Paris of 30 May 1814 and the landing at Cannes of 1 March 1815;
   the Kennet and Avon open throughout from December 1810, and the frost of January and February 1814; Davout's evacuation of Hamburg in May 1814, and the glut of British goods upon the Continent that followed. */
const titledNow = () => held('knight') || held('baronet');
const sinceQ = (y, q) => S.year > y || (S.year === y && S.season >= q);
const GATE = {
  monument:() => titledNow() ? '' : 'Mr Westmacott has the peerage and the baronetage upon his list for three years to come, and puts no plain Esquire among them. A knighthood or a baronetcy would get you a place.',
  steam:() => F('modelfarm') ? '' : 'The engine wants a boiler-house and a paved barn to stand in. Yours is of elm board and thatch. Rebuild the home farm as a model farmyard first.',
  conservatory:() => F('wing') ? '' : 'It is built against the new wing, and opens out of the library. Build the wing first.',
  obelisk:() => F('park') ? '' : 'An obelisk wants a park to stand in. Lay out the park after Mr Repton first.',
  bellinn:() => live('coach') ? '' : 'A house upon the road lives by the coaches that change at it, and the Defiance changes where her proprietors bid her. Take a share in the Wyvern coach first.',
  barges:() => live('wharf') ? '' : 'A barge wants a wharf to load at. Make the cut from the canal to Hatherley wharf first.'
};
Object.assign(LATE, {
  monument:{ work:true, when:() => S.year >= 1811,
    news:() => `Mr Westmacott, who is made an Academician this year, has put up a marble in Wyvern church to a Tamworth who died in Jamaica, with a female figure weeping upon an urn; and your uncle lies in the chancel at Hatherley under a slate with his initials.` },
  conservatory:{ work:true, when:() => sinceQ(1811, 2),
    news:() => `At the Regent’s fête at Carlton House two thousand persons sat down to supper; and the Prince’s own table, which ran the whole length of his iron conservatory, had a stream of water down the middle of it, with gold and silver fish.` },
  steam:{ work:true, when:() => S.year >= 1812,
    news:() => `Sir Christopher Hawkins, in Cornwall, has a steam engine of Mr Trevithick’s in his barn, which threshes his barley and is minded by one labourer; and Hartopp has had the account of it copied out, and reads it to whoever will stand.` },
  obelisk:{ work:true, when:() => sinceQ(1814, 1),
    news:() => `The Definitive Treaty is signed at Paris, and Bonaparte is put ashore upon Elba. Wyvern has voted a dinner for nine hundred in the market place; and Lord Cullerne has ordered a column.` },
  bellinn:{ when:() => S.year >= 1813,
    news:() => `The landlord of the Bell is dead of a dropsy; and the house is to be sold by his executors, with the tap, nine beds, and stabling for thirty horses upon the Bath road.` },
  barges:{ when:() => S.year >= 1811,
    news:() => `A Newbury barge-master is selling up, and has two boats of fifty tons lying at West Mills, with their horses; Somerset coal coming up the canal every week, and Berkshire corn going down it.` },
  hamburg:{ when:() => sinceQ(1814, 1),
    news:() => `Marshal Davout has marched out of Hamburg, and the Elbe is open to British ships for the first time in eight years; a Bristol house is loading the Two Brothers with sugar, coffee and Manchester goods, and has shares in the cargo to sell.` }
});
const gated = id => ({ if:() => lotOpen(id) && !GATE[id](), early:() => lotOpen(id) ? GATE[id]() : '' });

PROJECTS.monument = { fx:['+5 Standing', '+2 Household'], effects:`Standing rises, and settles two higher. The household pleased.`, name:'A marble to your uncle, by Mr Westmacott',
  line:'A tablet of white marble for the chancel wall, with a figure in relief and thirty lines of inscription. Mr Westmacott carves it in London, and sends it down by wagon.',
  seasons:2, cost:() => 480, ...gated('monument'),
  blurb:`Your uncle lies under a slate with his initials and the year.`, gain:'Standing',
  done:() => { fl('monument'); add({standing:5, family:2});
    return `The marble is up on the north wall of the chancel, having come from Mr Westmacott’s yard in South Audley Street in four cases upon a wagon; and it shows a female figure, of the size of life, leaning upon an urn, with your uncle’s profile on the urn, and under it thirty lines of his virtues in capital letters.

The parish clerk read them through twice on Sunday before the service, with his finger; and old Dewey, who had come in early to see it, stood behind him with his hat in his hand.

“He never had a nose like that,” says Dewey.`; }};
PROJECTS.steam = { fx:['+£45 a year saved in threshing', MINUS + '3 Goodwill'], effects:`About £45 a year saved in horses and winter wages. Goodwill falls, and settles two lower, threshing being the labourer’s winter work.`, name:'A steam engine for the barn',
  line:'One of Mr Trevithick’s high-pressure engines, with a boiler, a fly-wheel and a strap to the threshing drum. It burns coal, and wants one man to mind it.',
  seasons:1, cost:() => 420, ...gated('steam'),
  blurb:`Hatherley corn is threshed between Michaelmas and Lady Day, by horses walking in a ring and by men with flails.`, gain:'Money',
  done:() => { fl('steam'); add({goodwill:-3});
    return `The engine came from Cornwall to Bristol by sea, and from Bristol by the canal, in nine pieces; and a man of Mr Trevithick’s, who came with it, had it standing in the boiler-house within the fortnight, with an iron chimney through the roof.

Upon its first day it threshes as much barley between breakfast and dusk as the ${live('thresher') || (F('thresher') && !vent('thresher')) ? 'horses in the ring get through in a week; and the men who threshed at Hatherley every winter until the horses came' : 'flails get through in a week; and the six men who have threshed at Hatherley every winter since they were boys'} stand in the yard the whole of that day, to see it done.`; }};
PROJECTS.conservatory = { fx:['+4 Standing', '+3 Household', '+2 Henrietta'], effects:`Standing rises, and settles two higher. Henrietta and the household pleased.`, name:'A conservatory of iron and glass',
  line:'A glass house against the south wall of the new wing, upon cast-iron pillars, with a stove under the floor. Orange trees stand in it in tubs.',
  seasons:2, cost:() => 900, ...gated('conservatory'),
  blurb:`Of the five persons who have described the Carlton House conservatory to Henrietta, one was at the fête.`, gain:'Standing and the household',
  done:() => { fl('conservatory'); add({standing:4, family:3}); reg('henrietta', 2, 'You built her the conservatory');
    return `The conservatory is glazed, and opens out of the library by a glass door: sixty feet of it, upon eleven iron pillars cast at Reading in the form of palm trees, with a stove under the flags, and four orange trees in tubs, which came from a nurseryman at Hammersmith at six guineas the tree.

${hh('Henrietta has her chair carried in after breakfast, and receives there', 'You have a chair carried in after breakfast, and receive there')}; and upon the first Sunday the Tamworths, who had driven over to see it, were kept among the orange trees until the stove, which the gardener had lit at six, drove the whole party out upon the lawn at a quarter past one.`; }};
PROJECTS.obelisk = { fx:['+5 Standing', '+2 Goodwill'], effects:`Standing rises, and settles two higher. The parish has a hogshead at the foot of it.`, name:'An obelisk to the Peace',
  line:'Forty feet of Portland stone upon the rise in the park, with the year and one word of Latin cut upon the base. It is seen from the London road.',
  seasons:2, cost:() => 520, ...gated('obelisk'),
  blurb:`Mr Repton left the rise bare, and marked it upon his plan with a cross.`, gain:'Standing',
  done:() => { fl('obelisk'); add({standing:5, goodwill:2});
    if (S.year === 1815 && S.season === 0) return `The mason from Reading had cut PACI upon the base of the obelisk, and MDCCCXIV under it, and was gilding the last numeral, when the Wyvern coach came by with the news that Bonaparte is landed at Cannes with a thousand men, and is upon the road to Paris.

He has sent up to the Hall to ask whether he is to go on. The stone stands forty feet upon the rise in the park, and may be read from the London road.`;
    if (S.year === 1815) return `The obelisk was begun for the peace of last year, and is finished for the peace of this; and the mason from Reading, having cut PACI upon the base, and MDCCCXIV under it, has had eleven shillings more to take out the last two numerals and put in one.

The parish has its hogshead at the foot of the stone, forty feet under the point; and the health of the Duke of Wellington is drunk three times.`;
    return `The obelisk stands upon the rise in the park, forty feet of Portland stone, brought from the island to Bristol by sea and thence by the canal; and upon the east face of the base the mason from Reading has cut PACI, and under it MDCCCXIV, in letters nine inches high.

The parish is given a hogshead of beer at the foot of it. Mudge, who had the key of the cellar, reports that the healths of the Emperor of Russia, the King of Prussia and Marshal Blücher were drunk in that order, and Marshal Blücher’s a second time.`; }};

Object.assign(VENTURES, {
  bellinn:{ fx:['+£150 a year', MINUS + '£60 if the glanders gets into the stables', '+£1,000 if sold'], risk:1, odds:{"well": 0.8, "dull": 0.05, "ill": 0.15}, effects:`About £150 a year from the tenant and the posting. £60 lost in a year when the glanders gets into the stables. Sells for £1,000.`,
    name:'The Bell at Hatherley, with its posting', line:'The posting house upon the Bath road, with thirty stalls, a tap and nine beds. You put in a tenant, who pays a rent, and so much upon every pair of horses sent out.', where:'The Bath road', cost:1400,
    no:GATE.bellinn, well:'A coach changes horses every ten miles, and her passengers must dine somewhere.', ill:'One glandered horse in a stable of thirty.', state:v => 'Yours since ' + v.year,
    endLabel:'Sell the house', end:() => { S.money += 1000; return `The Bell is sold to a Reading brewer for £1,000, with the stabling, the tap and the sign.`; }},
  barges:{ fx:['+£95 a year', MINUS + '£35 in a winter when the canal freezes', '+£300 if sold'], risk:1, odds:{"well": 0.8, "dull": 0.05, "ill": 0.15}, effects:`About £95 a year in freight. £35 lost in a winter when the canal is frozen. The two boats sell for £300.`,
    name:'Two barges upon the canal', line:'Two boats of fifty tons, each with a horse, a man and a boy. They take corn and timber down to Bristol, and bring coal back to your wharf.', where:'Hatherley wharf', cost:480,
    no:GATE.barges, well:'A horse draws two tons upon a road, and fifty upon water.', ill:'The men are paid while the canal is frozen, and the horses eat.', state:v => 'Upon the canal since ' + v.year,
    endLabel:'Sell the boats', end:() => { S.money += 300; return `The two barges are sold at Newbury wharf, with their horses and lines, for £300.`; }},
  hamburg:{ fx:['+£1,150 if she is early into the Elbe', '+£430 if the market is full', '+£140 if it is glutted'], risk:3, odds:{"well": 0.3, "dull": 0.4, "ill": 0.3}, effects:`One cargo to Hamburg. £1,150 if she is among the first ships in, £430 if the market is full when she arrives, and £140 if it is glutted.`,
    name:'A share in a cargo for Hamburg', line:'Sugar, coffee and Manchester cottons, bought at Bristol and sold upon the quay at Hamburg for what they will fetch. The town has had neither sugar nor coffee since 1806, but what was smuggled.', where:'The Two Brothers, 220 tons', cost:600,
    no:() => S.year > 1814 ? 'The Two Brothers sailed in August, and her cargo is all subscribed.' : '',
    well:'A town of a hundred thousand persons, eight years without sugar.', ill:'Every merchant in Bristol, Liverpool and London has read the same newspaper.', state:() => 'Sailed for the Elbe in 1814' }
});
const ventureTickLast = ventureTick;
ventureTick = function(line){ ventureTickLast(line); if (S.dead || S.phase === 'end') return; const y = S.year, q = S.season, earn = (label, a) => { line(label, a); if (a > 0) S.yearIncome += Math.round(a); };
  if (F('steam') && q === 3) earn('Threshing by steam, saved in horses and wages', 45);
  if (!S.vent) return;
  if (live('bellinn') && q === 3 && y > vent('bellinn').year) { if (chance(0.15)) { line('The Bell: post-horses shot for the glanders', -60); S.notes.push('The farrier has found the glanders in the stables of the Bell, and four post-horses have been shot upon his word; the cost of which the tenant, by his agreement, sets against the rent.'); } else earn('The Bell, rent and posting', 150); }
  if (live('barges') && q === 2 && y > vent('barges').year) earn('Freight by the two barges', 95);
  if (live('barges') && q === 0 && y > vent('barges').year && (y === 1814 || chance(0.1))) { line('The barges, frozen in', -35); S.notes.push(y === 1814 ? 'The canal has been frozen from Christmas to the second week of February; and your two barges lay the whole of that time in the ice at Devizes, with forty tons of coal in each, and their men at the Black Swan.' : 'The canal was frozen for five weeks after Christmas, and your two barges lay in the ice below Newbury, with their men upon full wages.'); }
  if (live('hamburg') && y === 1815 && q === 0) { const r = Math.random();
    if (r < 0.3) { earn('A share of the Two Brothers’ cargo, sold at Hamburg', 1150); S.notes.push('The Two Brothers was the fourth British ship into the Elbe; and her sugar, which cost sixty shillings the hundredweight at Bristol, was sold upon the quay at Hamburg for a hundred and five.'); }
    else if (r < 0.7) { earn('A share of the Two Brothers’ cargo, sold at Hamburg', 430); S.notes.push('The Two Brothers lay five weeks in the Elbe behind a hundred and forty sail from England, all with sugar; and her cargo was sold at last to a house at Altona, at something under what was given for it.'); }
    else { earn('A share of the Two Brothers’ cargo, sold at Hamburg', 140); S.notes.push('The Hamburg merchants, having more British sugar in their warehouses than the town will eat in three years, have bought the cargo of the Two Brothers by auction; and the Bristol house remits you one hundred and forty pounds.'); }
    stopVenture('hamburg', 'Sold at Hamburg'); }
};
{ const marksLast = marks;
  marks = function(){ const m = marksLast(), put = (k, n, t) => { if (n) { m.why[k].push((n > 0 ? '+' : MINUS) + Math.abs(n) + ' ' + t); m[k] = clamp(m[k] + n, 5, 95); } };
    put('standing', F('monument') ? 2 : 0, 'Your uncle’s marble'); put('standing', F('conservatory') ? 2 : 0, 'The conservatory'); put('standing', F('obelisk') ? 2 : 0, 'The obelisk'); put('goodwill', F('steam') ? -2 : 0, 'Threshing by steam');
    return m; }; }
