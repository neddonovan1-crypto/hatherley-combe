/* Figure and consequence for the middle and later years (28 Nov 2026): six things to be had in London and four at Wyvern, each kept out of the book until its year (LATE, later.js),
   and each with a paper and a plate upon the day (TOWN_PAPERS, london.js; plates art/london/<id>.jpg).
   London   institution 1803, bust 1806, cgbox 1809, lawrence 1811, almacks 1813 (wants the house in town), sovereigns 1814 (that summer only).
   Wyvern   premiums 1805, colonel 1808, jubilee 1809 (that year only), rooms 1813.
   Of record: Mr Davy's lectures at the Royal Institution, 1801 to 1812, the carriages in Albemarle Street, and the lady's remark upon his eyes; Mr Nollekens's busts of Mr Pitt from the death mask,
   at a hundred and twenty guineas, his habit of wetting the clay from his mouth, and his economy in coals; Covent Garden burnt September 1808 and opened 18 September 1809 with Macbeth,
   the private boxes at three hundred pounds, and the O.P. riots of sixty-seven nights; Mr Lawrence's four hundred guineas for a whole length from 1810, and the canvases he never finished;
   Almack's in King Street, its Patronesses, its bread and butter, and its door shut at eleven (a rule attested by 1819, and kept here for 1813); the entry of the Sovereigns, 7 June 1814, when the Emperor came in
   unknown in Count Lieven’s carriage and four to the Pulteney Hotel, and Marshal Blücher was taken by the Horse Guards to Carlton House, where the people burst the gates; premiums to labourers who had reared most children without parish relief;
   the Local Militia Act of 1808, and its twenty-eight days; the Jubilee of 25 October 1809, its oxen and its debtors.
   Checked against the sources 28 Nov 2026: Bence Jones on the Institution, J. T. Smith on Nollekens, the Covent Garden Journal, Williams on Lawrence, Gronow, the Annual Register for 1814, Mavor’s Berkshire, Fortescue’s County Lieutenancies, and the Birmingham Account of the Jubilee.
   The Royal Society (30 Nov 2026, Ned: a lot that follows from the Institution and gives F.R.S.): royalsoc 1804, wants the subscription in Albemarle Street and a standing of 56 (70 since 5 Dec 2026, BAR.frs in estate.js).
   Of record, from Weld's History of the Royal Society (1848), vol. ii: the candidate presented to Sir Joseph Banks at one of his Thursday morning breakfasts in Soho Square; the certificate fixed up ten weeks
   in the Meeting-room; the ballot, and Sir Joseph's way of asking for a black ball; the admission fee of five guineas and the composition of twenty-six, as they stood from 1766 until 1823; the Transactions given to the Fellows.
   The words of the certificate and of the admission are the Society's forms. Mr Davy was elected in November 1803. Mr Hatchett was a Fellow, and Mr Home (a baronet from 1813) read there for thirty years, much of it upon stomachs.
   Not checked: the cocked hat in the chair, and the vellum book as the one Newton signed. Invented: the breakfast party, the other two signers, the count of the balls, which stomach, and the surveyor.
   Invented: the Wyvern Agricultural Society, the Wyvern battalion and its adjutant, the Assembly Rooms in the Butts, the hatter, and the subscription to the Institution at a hundred guineas, the price of a window, and every sum but those above. */

const townGone = { sovereigns:() => S.year > 1814 || (S.year === 1814 && S.season > 1), jubilee:() => S.year > 1809 };
Object.assign(LATE, {
  institution:{ soc:true, when:() => S.year >= 1803,
    news:() => `Mr Davy, who is four-and-twenty, lectures upon chemistry at the Royal Institution to five hundred persons at a time, of whom the half are ladies; and the Tamworths have come home from town able to say what water is made of.` },
  royalsoc:{ soc:true, when:() => S.year >= 1804,
    news:() => `Mr Davy is made a Fellow of the Royal Society; and Mr Tamworth, who sat within four of him at Albemarle Street through the whole of one lecture, has twice asked Dr Gall what a gentleman must discover in order to be made another.` },
  premiums:{ soc:true, when:() => S.year >= 1805,
    news:() => `The Wyvern Agricultural Society, which has dined every October these eleven years, and has done nothing else, is resolved to hold a ploughing match; and it wants premiums.` },
  bust:{ soc:true, when:() => sinceQ(1806, 1),
    news:() => `Mr Pitt is buried in the Abbey; and Mr Nollekens, who took a mask of the face, is cutting him in marble at a hundred and twenty guineas, for as many noblemen and gentlemen as put down their names.` },
  colonel:{ soc:true, when:() => sinceQ(1808, 2),
    news:() => `There is to be a Local Militia, of three regiments for the county of Berks, into which the Volunteers are invited to go over in a body, and the rest to be found by ballot; and the Lord Lieutenant has three Lieutenant-Colonels to find.` },
  jubilee:{ soc:true, when:() => sinceQ(1809, 3),
    news:() => `The King enters upon the fiftieth year of his reign on the twenty-fifth of October. Windsor is to roast an ox whole in Bachelors’ Acre, and Maidenhead another; and Wyvern has called a meeting, to learn which of its gentlemen will find one.` },
  cgbox:{ soc:true, when:() => sinceQ(1809, 2),
    news:() => `The new theatre in Covent Garden opens this month, with Mr Kemble and Mrs Siddons in Macbeth; the pit is raised to four shillings; and the whole third tier is made into private boxes, at three hundred pounds.` },
  lawrence:{ soc:true, when:() => S.year >= 1811,
    news:() => `Mr Lawrence has raised his price for a whole length to four hundred guineas, and has more sitters at four than he had at two; and Mr Tamworth was hung at Somerset House this summer, in the great room, upon the line.` },
  almacks:{ soc:true, when:() => S.year >= 1813,
    news:() => `Mrs Tamworth’s sister, who has twelve thousand pounds, and was presented, has been refused a voucher for Almack’s by the Lady Patronesses; and the Tamworths have not dined out since.` },
  rooms:{ soc:true, when:() => S.year >= 1813,
    news:() => `Reading dances in its Town Hall, and Newbury in its Mansion House; and a meeting at the George has resolved, with one voice against, that Wyvern can dance no longer over a stable.` },
  sovereigns:{ soc:true, when:() => sinceQ(1814, 1),
    news:() => `The Emperor of Russia and the King of Prussia are to land at Dover, with Marshal Blücher, and to enter London by the Kent road; and every window between Westminster Bridge and St James’s is advertised to be let.` }
});

const henHome = () => !F('henriettaAway');
const henPleased = () => S && S.flags && !henHome() ? 'The household pleased.' : 'Henrietta and the household pleased.';
Object.assign(SOCIETY, {
  institution:{ get effects(){ return `Standing settles two higher. ${henPleased()} Nothing to keep.`; }, name:'A subscription to the Royal Institution', line:'The Royal Institution in Albemarle Street has a theatre for nine hundred, and a laboratory under it. A subscriber for life has tickets to every lecture of the season.', where:'Albemarle Street', cost:105, mark:2, held:'A subscriber for life', verb:'Subscribe',
    well:'A ticket for yourself, and one that may be lent.', ill:'A hundred guineas, to be told what air is made of.',
    begin:() => { add({family:2}); if (henHome()) reg('henrietta', 1, 'You took her to the lectures in Albemarle Street'); }},
  royalsoc:{ effects:`Standing settles two higher. The household pleased. Nothing to keep. The letters F.R.S. go after your name, upon the plan and in the prints.`, name:'A Fellowship of the Royal Society', line:'The Royal Society meets at Somerset House upon Thursdays, with Sir Joseph Banks in the chair. A candidate is recommended in writing by Fellows who know him; the paper hangs ten weeks in the meeting-room; and he is then balloted for.', where:'Somerset House', cost:33, mark:2, held:'F.R.S.', verb:'Be put up',
    if:() => held('institution'), ifWhy:'A candidate must be recommended by Fellows who know him, and you know none. They are to be met with upon the stairs in Albemarle Street: subscribe to the Institution first.',
    needs:() => [standNeed(BAR.frs, 'Sir Joseph reads every certificate himself, and has had eleven gentlemen black-balled')],
    well:'Three letters after your name, and the Transactions sent to you every year in quarto.', ill:'A paper is read at every meeting, and no Fellow is known to have gone out before the end of one.',
    begin:() => { fl('frs'); add({family:1}); }},
  bust:{ effects:`Standing settles two higher. The household pleased. Nothing to keep.`, name:'Your bust in marble, by Mr Nollekens', line:'Mr Nollekens of Mortimer Street is the first maker of busts in England. He models the head in clay at four sittings, and his men cut it in marble.', where:'The library', cost:126, mark:2, held:'Upon a pedestal', verb:'Sit to him',
    well:'A hundred and twenty guineas; which is what was given for Mr Pitt.', ill:'His men have cut nothing but Mr Pitt since January.',
    begin:() => { add({family:2}); }},
  cgbox:{ get effects(){ return `Standing settles two higher. ${henPleased()} Nothing to keep.`; }, name:'A private box at Covent Garden', line:'The theatre was burnt in the year ’8, and is built up again behind a portico of stone, with a tier of private boxes, each having a room behind it and a door that locks.', where:'Bow Street', cost:300, mark:2, held:'Upon the third tier', verb:'Take it',
    well:'Six-and-twenty boxes upon the tier, and a key to each.', ill:'The pit paid three and sixpence at the old house, and has not forgotten it.',
    begin:() => { add({family:2}); if (henHome()) reg('henrietta', 1, 'You took the box at Covent Garden'); }},
  lawrence:{ effects:`Standing settles three higher. The household pleased. Nothing to keep.`, name:'A whole length by Mr Lawrence', line:'Mr Lawrence paints the Regent’s friends at four hundred guineas the whole length. He wants the head for eight or nine sittings, and puts in the figure at his leisure.', where:'Mr Lawrence’s painting-room', cost:420, mark:3, held:'Sat for, and paid for', verb:'Sit to him',
    well:'Yourself, seven feet high, with a column, a curtain, and a thunderstorm.', ill:'He has canvases in his passage that were begun in the year ’94.',
    begin:() => { add({family:3}); }},
  almacks:{ get effects(){ return `Standing settles three higher. ${S && S.flags && !henHome() ? 'The household pleased.' : 'Henrietta much pleased.'} £40 every season.`; }, name:'Vouchers for Almack’s', line:'Almack’s Rooms in King Street hold a ball upon every Wednesday of the season. No ticket is sold without a voucher, and a committee of ladies of rank decides who shall have one.', where:'King Street, St James’s', cost:42, keep:40, mark:3, held:'Upon the list', verb:'Apply to the Patronesses',
    if:() => held('townhouse'), ifWhy:'The Patronesses give no voucher to a family that has not a door in town. Take the house in Upper Brook Street first.',
    needs:() => [standNeed(62, 'The Lady Patronesses strike out three names in four, and keep such as they have heard of')],
    well:'A ball every Wednesday, and nobody in the room who was not chosen.', ill:'Tea, lemonade, and bread and butter; and the door is shut at eleven.',
    begin:() => { add({family:3}); if (henHome()) reg('henrietta', 2, 'You got her upon the list at Almack’s'); },
    endLabel:'Give up the subscription', sell:0, end:() => `The subscription is not renewed. The vouchers go, within the week, to the wife of a general who has been two years upon the list for them.` },
  sovereigns:{ effects:`Standing settles one higher. The household pleased.`, name:'A window in St James’s Street, for the Sovereigns', line:'The Emperor of Russia, the King of Prussia and Marshal Blücher come up from Dover in June. A first-floor window upon their road is let for the day, with four chairs.', where:'St James’s Street', cost:52, mark:1, held:'Taken for the seventh of June', verb:'Take it',
    if:() => S.year === 1814, ifWhy:'The Sovereigns have gone home.',
    well:'An Emperor, a King and a Marshal, as the hatter says, for fifty guineas.', ill:'They may come by another street.',
    begin:() => { add({family:3}); }},
  premiums:{ effects:`Standing settles two higher. Goodwill rises. £30 every year until you stop.`, name:'Premiums at the Wyvern ploughing match', line:'The Agricultural Society meets in October upon somebody’s stubble. Gentlemen find its prizes: for the straightest furrow, the best ram, and the labourer who has reared most children without the parish.', where:'The county', cost:30, keep:30, mark:2, held:'Given yearly', verb:'Give them',
    well:'Your name read out by the secretary, before nineteen ploughs and four hundred people.', ill:'A premium once given is looked for every October.',
    begin:() => { add({goodwill:2}); },
    endLabel:'Give no premiums this year', sell:0, end:() => `The secretary is told that there will be no Hatherley premiums. The match is held, and the winners have a dinner ticket.` },
  colonel:{ effects:`Standing settles three higher. £40 a year, in dinners and lace.`, name:'The command of the Wyvern Local Militia', line:'A battalion of seven hundred men, Volunteers who have gone over and men drawn by ballot, who train twenty-eight days in the year and are marched no farther than the next county. The Lord Lieutenant names a gentleman to command it.', where:'The county', cost:220, keep:40, mark:3, held:'Lieutenant-Colonel Commandant', verb:'Accept it',
    needs:() => [standNeed(52, 'The Lord Lieutenant gives a battalion to a gentleman whom the division will follow')],
    well:'A scarlet coat with two epaulettes, and seven hundred men who must stand still when you say so.', ill:'The coat, the horse, the band, and the dinner to the officers are at the Colonel’s charge.',
    begin:() => { reg('cullerne', 1); }},
  jubilee:{ effects:`Standing settles one higher. Goodwill rises.`, name:'An ox for Wyvern, upon the Jubilee', line:'Every town in England is to roast something upon the twenty-fifth of October, and looks to its gentlemen to pay for it. Wyvern wants an ox, four hogsheads, and two hundred puddings.', where:'Wyvern market place', cost:120, mark:1, held:'Given, 25th October 1809', verb:'Give it',
    if:() => S.year === 1809, ifWhy:'The Jubilee is over.',
    well:'Eight hundred persons at table in the market place, and your health drunk next after the King’s.', ill:'An ox roasted whole is burnt upon the outside, and raw at the bone.',
    begin:() => { add({goodwill:3}); }},
  rooms:{ effects:`Standing settles two higher. The household pleased. Nothing to keep.`, name:'A founder’s share in the Wyvern Assembly Rooms', line:'Rooms are to be built in the Butts by ten founders: a ball-room of sixty feet, a card-room, and a gallery for the music. Wyvern has danced these forty years at the George.', where:'Wyvern', cost:250, mark:2, held:'A founder, and a steward', verb:'Subscribe',
    well:'Your name upon a board in the vestibule, in gold, and a steward’s wand at every ball.', ill:'Ten founders, at two hundred and fifty pounds; and tickets at seven shillings.',
    begin:() => { add({family:2}); }}
});
Object.assign(SOCIETY_FX, {
  institution:['+2 Household', '+1 Henrietta'], royalsoc:['+1 Household'], bust:['+2 Household'], cgbox:['+2 Household', '+1 Henrietta'], lawrence:['+3 Household'], almacks:['+3 Household', '+2 Henrietta'], sovereigns:['+3 Household'],
  premiums:['+2 Goodwill'], colonel:['+1 Lord Cullerne'], jubilee:['+3 Goodwill'], rooms:['+2 Household'] });
/* Her regard is given for these three only while she is at home to be taken (begin, above); the list says so. */
{ const was = societyFx; societyFx = function(id){ const x = was(id); return henHome() || !['institution', 'cgbox', 'almacks'].includes(id) || held(id) ? x : x.filter(s => !/Henrietta/.test(s)); }; }

/* A lot of these is listed from the quarter it is announced; and the two that belong to one summer leave the book when the summer is over, unless they were bought. */
{ const all = societyList;
  societyList = function(){ return all().filter(r => r.state !== 'open' || (lotOpen(r.id) && !(townGone[r.id] && townGone[r.id]()))); }; }

Object.assign(TOWN_PAPERS, {
  institution:{ title:'Albemarle Street, at Two',
    text:() => { const davy = S.year <= 1811, who = davy ? 'Mr Davy' : 'Mr Brande';
      return `There are so many carriages in Albemarle Street upon a lecture day that the coachmen are ordered, by a printed paper, to set down with their horses’ heads towards Grafton Street, and to go off the other way; and you are twenty minutes in the line. The theatre is a half circle, with benches rising to a gallery, lit from the roof, and holding nine hundred. It is full at a quarter before two. ${hh('Henrietta has brought a pocket-book and a pencil; and the lady upon her other hand has brought an opera-glass.', 'You have a pocket-book and a pencil, that Henrietta may have the heads of it at Bath; and the lady upon your left hand has brought an opera-glass.')}

${who} comes in at the hour, behind a table covered with glasses, bladders and a trough of quicksilver. ${davy ? 'He is a slight young man, with a Cornish tongue, who speaks without a note; and what he says of the gases is taken down upon three hundred knees.' : 'He is a careful young man, who reads from a paper, and names Sir Humphry in every third sentence; and what he says of the gases is taken down upon three hundred knees.'}

“${davy ? 'Those eyes were made for something besides poring over crucibles.' : 'It is not what it was in Sir Humphry’s time.'}”

It is the lady with the opera-glass, to her daughter. Upon the table, in the mean time, water is taken to pieces by a wire, and found to be two airs; a bladder of a third air is given to a gentleman out of the front row to breathe, who laughs for four minutes, and tries to embrace the assistant; ${S.year >= 1808 ? 'and a piece of potash, touched with the same wire, runs into bright beads, which take fire of themselves.' : 'and two points of charcoal, brought together at the ends of the same wire, give a light at which nobody in the theatre is able to look.'}

${hh('Henrietta has written down, under the day of the month, the word Oxygen, with the spelling of which she is not satisfied, and beneath it the name of the lady’s milliner.', 'You have written down, under the day of the month, the word Oxygen, with the spelling of which you are not satisfied, and the price of the subscription; which was a hundred guineas.')}`; } },
  bust:{ title:'Mortimer Street',
    text:() => `Mr Nollekens’s yard is entered by a gate from Titchfield Street; and there stand in it this morning, under a shed, one-and-thirty Mr Pitts, in marble, in every stage between the block and the bust, of whom nine have as yet no nose. Four men are at work upon them with points and mallets. They do not look up.

The sculptor is a very little old man, in a coat that was made for somebody else, with a head too large for him, and a face which he never keeps still. He sits you in a chair upon a box, near a grate with two coals in it, and builds up before you a lump of wet clay upon a stick. He measures your nose with a pair of callipers; he measures it again; and whenever the clay wants wetting, he fills his mouth from a basin, and wets it.

“Hold your chin up, sir. Mr Pitt held his up, and he was dead.”

He has done the King in the same manner, and tells you so. He talks, through four sittings, of the price of coals, of the nutmegs at the Academy Club, of which he has two about him, and of what the Duke of Bedford’s head weighed in the clay; and at the end of the fourth he steps down from his stool, and throws a wet cloth over you.

The marble comes down in March, by the Bath wagon, in a case of sawdust. The carrier, who has delivered eleven of the like size along that road since Christmas, enquires at the door which of the two gentlemen it is.` },
  cgbox:{ title:'Old Prices',
    text:() => S.year === 1809 ? `The box is upon the third tier, and has behind it a small room with a sofa, a looking-glass, and a fire; for all which, with the key, you have paid Mr Kemble’s treasurer three hundred pounds. ${hh('Henrietta takes the front chair.', 'You take the front chair.')} The curtain rises upon a heath in Scotland, and upon three witches, who are seen to open their mouths.

Not one word is heard from that moment until the end. The pit is standing upon its benches with its back to the stage. It has brought watchmen’s rattles, post-horns and a dustman’s bell; it has the letters O.P. in its hats; and it holds up to the private boxes, upon poles, a number of painted boards, of which the plainest says NO PRIVATE BOXES. A gentleman in the front row of the pit, having looked for some time along the third tier, finds your door, and points you out to his friends with an umbrella.

“Three hundred pound a year, to sit in a cupboard!”

Mr Kemble comes forward in the dress of Macbeth three several times, and bows, and is supposed to speak. In the fourth act the whole pit joins hands, and performs upon the benches a dance of its own, to the tune of the rattles. ${hh('Henrietta, who sat forward through the first act, sits back through the other four.', 'You sit forward through the first act, and back through the other four.')}

At ten minutes before eleven Mrs Siddons walks in her sleep, with a candle; and it is judged, from the motion of her lips, that she has got through the whole of the speech.`
      : `The box is upon the third tier, and has behind it a small room with a sofa, a looking-glass, and a fire; for all which, with the key, you have paid Mr Kemble’s treasurer three hundred pounds. The pit has had its old price again since the riots, and sits with its face to the stage. It has kept, of that winter, nothing but a habit of looking up at the third tier between the acts, and counting.

“Three hundred pound a year, to sit in a cupboard!”

It is said by a man in the two-shilling gallery, to nobody in particular, at the falling of the curtain upon the first act. ${hh('Henrietta, who had sat forward, sits back.', 'You had sat forward, and you sit back.')}

${S.year <= 1812 ? 'The play is Macbeth. Mr Kemble is in a bonnet with one feather, and is a quarter of an hour in dying. Mrs Siddons walks in her sleep at ten minutes before eleven, with a candle, during which the whole house is so still that the snuffing of the lamps is heard; and a lady in the next box, who has seen her do it nineteen times, is carried out.' : 'The play is Macbeth. Mrs Siddons took her leave of the stage in that part, in the summer of the year ’12; and a lady in the next box, who saw her walk in her sleep nineteen times, shows her daughter during the whole of the fifth act, with a candle from the sconce, how it was done.'}` },
  lawrence:{ title:'A Whole Length',
    text:() => `Mr Lawrence lives ${S.year >= 1813 ? 'at number sixty-five, upon the east side of Russell Square' : 'in Greek Street, Soho'}, and paints in a room hung with green cloth, where there is one chair upon a platform, and a glass so placed that the sitter may look at himself. He is a handsome man of forty, with a very soft voice. He has the chalk in his hand before you are seated; and he draws the whole head upon the bare canvas, of the size of life, while he asks after your county.

“I never had a head, sir, that gave me so little trouble.”

He says it at the end of the first sitting, with his own head a little upon one side. There are eight sittings more, of three hours, in which he paints the face as far as the cravat; and he then lays down the palette, and explains that for the figure, the column, the curtain, and the sky, which is to have weather in it, he need not bring a gentleman up from Berkshire. A coat may be sent. His man will put the coat upon a frame.

It is the custom of the house to take the half of the price at the first sitting, and the rest when the picture goes home. His man mentions upon the stairs that gentlemen from the country very commonly prefer to pay the whole; and you give him a draft for the four hundred guineas.

His man shows you out by the passage, where the canvases stand six deep along both walls with their faces turned in. He moves one of them to let you by. It is a lady in the hoop and feathers of the year ’94, finished as far as the chin; and her chair-men, the man tells you, called for her that summer every Tuesday.` },
  almacks:{ title:'Eleven o’Clock',
    text:() => `The vouchers come from Lady Jersey, by a footman, upon the Monday: two cards of strong pasteboard, with the name written in, and her ladyship’s initials in the corner. ${hh('Henrietta reads them standing; sits down; and reads them again.', 'You send them down to Bath by that night’s post, under a frank, and have them back by Wednesday with a letter of four sheets.')} You are measured the same day for knee-breeches, there being no gentleman admitted in anything longer, whatever his rank; and it is mentioned to you by the tailor, by the hairdresser, and by the man who brings the cards, that the door is shut at eleven.

You are in King Street at seven minutes before the hour. The ball-room is a hundred feet long, with gilt columns, a great many looking-glasses, and a rope across it; behind the rope the Patronesses sit upon a sofa, raised a step; and for supper there are tea, lemonade, and bread and butter, cut thin, upon a table in the next room.

The clock upon the stairs strikes while you are still upon them. Below you Mr Willis, who keeps the rooms, has put himself across the door before a young man in a general’s coat, with a star, who has that moment got down from his carriage.

“It has struck, my lord. Those are her ladyship’s orders.”

The general looks at the clock, and goes away. There is dancing until two: country dances, a Scotch reel, and the new German waltz, which is performed by eleven couples, and watched by everybody else through their glasses.

${hh('Lady Jersey, in passing to the tea-room, is distinctly seen by four persons to bow to Henrietta.', 'Lady Jersey, in passing to the tea-room, is distinctly seen by four persons to bow to you; which you write to Bath before you sleep.')}` },
  sovereigns:{ title:'The Seventh of June',
    text:() => `The window is upon the first floor, over a hatter’s, upon the west side of St James’s Street, and is had for the day at fifty guineas, with four chairs, a cold fowl, and the hatter’s wife to say who everybody is. You are in it by nine. The street below has been full since six: there are people upon the lamp-irons, and upon the roof of White’s; and a scaffold of three stages, put up before the grocer’s opposite, is let by the foot.

Nothing comes until half past two, when a plain carriage and four, without one servant behind it, goes up the street towards Piccadilly at a trot. Nobody upon the pavement turns his head. A baker’s boy is nearly run over by it.

At six there is a roar from the Pall Mall end, which grows, and comes no nearer. It is Marshal Blücher. He has been brought in by the Horse Guards in the Regent’s open carriage, with a party of light horse, and driven straight to Carlton House, where the people have burst the stable gates and gone up the yard with him. There arrives in St James’s Street, some minutes after, a man without a hat, who has seen the moustache.

The hatter comes up when it is over, to ask how the fowl was.

“That was him, sir, in the carriage and four. The Emperor. At half past two.”

The Emperor, it appears, was brought in by the Russian ambassador’s carriage, to avoid the crowd, and has been at the Pulteney Hotel ever since. The King of Prussia came by the Park. The hatter has the window let again for Saturday, when the three go to the Opera; and he can do the same four chairs, if it is taken to-night, at forty.` },
  premiums:{ title:'A Furrow of Two Hundred Yards',
    text:() => `The match is held upon forty acres of Mr Hartopp’s barley stubble, staked out in lands of half an acre, with nineteen ploughs entered, and the whole of the Wyvern division standing along the hedge. By a rule of the Society, which Hartopp moved, every plough is to be drawn by two horses abreast, and guided by the ploughman with reins, as they do it in Norfolk; whereas a Berkshire plough wants four horses, and upon wet land has them in a line, with a boy to walk at the head of the first.

The nineteen start by a pistol. Eleven of the teams, finding no boy before them, go straight to the hedge where the boys are standing. The judges follow the rest with a rod marked in inches, which they thrust into every furrow; and the first premium, of five guineas, is awarded to a man of Hartopp’s, with a Norfolk plough, and a pair that Hartopp bred.

The last is yours: three guineas to the labourer in husbandry who shall have brought up the greatest number of children without relief from his parish. The secretary reads a name out of his list. A carter of Inkpen comes forward across the furrows in a clean frock, with eight of them walking behind him, according to their heights.

“Eleven, sir. There was thirteen; but two is in service.”

You give him the three guineas into his hat, there being no purse provided. He looks at them where they lie; and his wife, who has stood all this while in the gap of the hedge with the youngest upon her arm, comes out through it, and takes the hat.` },
  colonel:{ title:'Twenty-eight Days',
    text:() => `The coat is made at Reading: scarlet, faced with blue, with two epaulettes of gold bullion, and a sash; and it comes, with the hat and the feather, to forty-one pounds. A charger is found, that has heard a drum. The commission is under the Lord Lieutenant’s hand; and with it there comes down an Adjutant, by name Mr Quelch, who was nineteen years serjeant-major of a regiment of the Line, and has a voice that is heard from the market cross to the bridge.

The battalion assembles in Wyvern market place upon the second Monday in May, seven hundred and four men out of thirty parishes, the old Volunteers and the balloted men together, of whom some few are your own carters. Mr Quelch has them in two ranks by nine o’clock. He rides at your left knee; and every word of command that the regiment hears from you in the course of twenty-eight days, it has heard half a second sooner, and a good deal lower, from him.

Upon the nineteenth day it marches out by the Newbury road in column, with the band before it, to be exercised in a meadow. You ride at the head. The meadow is entered by a gate; it is crossed, at the quick step, in very tolerable order; and upon the farther side of it there is the Kennet.

“I should halt them now, sir. That is the river.”

You halt them. The dinner to the officers, at the George, is of one-and-thirty covers, and is yours. Upon the twenty-eighth day the men are paid, and dismissed to their parishes until next May; and you ride home through Hatherley in the coat, by daylight, at a walk.` },
  jubilee:{ title:'An Ox, Whole',
    text:() => `The ox is yours, and weighs ninety stone. He is put down to roast in the market place at midnight upon the twenty-fourth, before a fire of two wagon-loads of faggots and a ton of coal, upon a spit which the blacksmith has made of a wagon axle; and six men turn him by a wheel, in spells of one hour, with a hogshead standing by.

At one o’clock upon the Jubilee day eight hundred persons sit down to tables which reach from the cross to the church gate. There are two hundred plum puddings, boiled in the brewery copper, twenty at a time. Grace is said by the Vicar of Wyvern; the King’s health is given by the bailiff of the town; and the ox is carried to the head table by twelve men, upon a door.

He is black upon the outside to the depth of an inch. The butcher, who has been named carver by the committee, gets up beside him upon the table with a knife and a steel; and having made the first cut, and looked into it, he addresses the company.

“Them as likes it brown, this side. Them as likes it red, walk round.”

Your health is drunk next after the King’s, with three times three. Two debtors, who have lain in the town gaol since Lady Day for eleven pounds between them, are let out by subscription, and are set down at the bottom table with their hats on. At dusk every window in the market place has its candles; and over the door of the George there hangs a transparency of His Majesty, by the same hand that painted the sign, which was a Saracen’s Head.` },
  rooms:{ title:'Sixty Feet by Thirty',
    text:() => `The rooms are opened with a ball. They stand in the Butts, with a portico of four columns: a ball-room of sixty feet by thirty, having three lustres from Birmingham, and a floor chalked in a pattern of wreaths; a card-room, with six tables; and a gallery over the door for the music, which is five persons from Reading. The names of the ten founders are upon a board in the vestibule, in gold. Yours is the fourth.

A hundred and forty tickets are taken, at seven shillings. There is a Master of the Ceremonies, who is a captain upon half-pay, with a wand; and there are printed rules, by which no gentleman is admitted in boots, no lady may stand up above her place, and the waltz is forbidden, having been put to the committee, and lost by six voices to four.

The first dance is called at eight. It is to be a cotillion, which the committee has from Bath in a printed book; and the top couples being formed, it is discovered that nobody in the room knows the figures but the Captain, who cannot dance, having left a leg at Talavera. They have Sir Roger de Coverley, twice.

The landlord of the George, who was the one voice against, has taken a ticket. He stands in the doorway from eight o’clock until supper, with his hands behind him, and looks for some time at the floor, the lustres, and the ceiling.

“They’ll come back to me, sir. There’s no smell of horse; they’ll miss it.”

Supper is at twelve, for a hundred and forty. It is sent in by the George, at four shillings a head.` }
});

Object.assign(TOWN_PAPERS, {
  royalsoc:{ title:'Somerset House, upon a Thursday',
    text:() => { const kit = F('kittyBotanist'), ram = !kit && F('merino'), home = S.year >= 1813 ? 'Sir Everard Home' : 'Mr Home';
      return `No gentleman is balloted for at Somerset House whom Sir Joseph Banks has not first seen eat; and you are accordingly carried by Mr Hatchett, upon a Thursday at ten, to breakfast in Soho Square. Sir Joseph has the head of his own table, in the red ribbon of the Bath, with one foot laid along a stool; eleven persons are at the tea and rolls, of whom two are foreigners; and behind every chair there stands a cabinet of dried plants, as high as the cornice.

${kit ? `“Mr ${S.sur}. Berkshire. I had an orchis out of Berkshire, drawn at four times the size of life, and drawn right. It was a lady’s hand.”

“My daughter’s, Sir Joseph.”

“Then you shall come in for her. We cannot have her.”` : ram ? `“Mr ${S.sur}. You have the Spanish sheep. What does your ram clip?”

“Seven pounds and a half, Sir Joseph, in the grease.”

“The King’s clip eight. You shall be put up.”` : `“Mr ${S.sur}. What have you printed?”

“Nothing, Sir Joseph.”

“Good. We have forty who print, and want a few who will read.”`}

The certificate is drawn before the cloth is taken away, and has three names to it: Mr Hatchett’s, a physician’s, and that of a Post Captain who has asked you twice for the muffins and once for your name.

“${styled()}, of Hatherley Combe in the County of Berks, a Gentleman ${kit ? 'much attached to the Study of Botany' : ram ? 'conversant with the Breeding of Sheep' : 'well versed in various Branches of Natural Knowledge'}, being desirous of becoming a Fellow of the Royal Society, we whose Names are hereunto subscribed do, from our personal Knowledge, recommend him as deserving that Honour, and likely to become a useful and valuable Member.”

It hangs for ten Thursdays in the meeting-room at Somerset House, upon a nail between a surgeon of Guy’s and an astronomer of Dublin; and upon the eleventh the box is carried round. There are turned out of it by the Secretary, upon the green cloth, forty-three balls for you and two against.

You pay to the Treasurer five guineas for your admission, and twenty-six more that you may never be asked for another; you write your name in a vellum book that has Sir Isaac Newton’s in it; and Sir Joseph, getting up with some labour under his cocked hat, gives you his hand across the mace.

“I do, by the authority and in the name of the Royal Society of London for improving natural knowledge, admit you a Fellow thereof.”

You are then shown to a bench, from which, for an hour and ten minutes by the clock over the door, you hear ${home} upon the stomach of the whale. Upon the Saturday you bespeak a new plate of cards from an engraver in the Strand; and you write by the same post to Crabbe, that the surveyor is to be had back to the plan of the estate, and is to bring his smallest pen.`; } }
});
