/* Two errands in one season (Ned, 20 Dec 2026: "only choosing one is maybe boring").
   The rule itself is in engine.js: a second errand out of the hand, done by halves, with one figure slighted for it. Here is what comes of it.

   CLASH   Two errands that fall foul of one another. When the second is taken, and the pair has a piece not yet read, there is CLASH_ODDS that
           the piece is read in place of the second errand's own; which is done and paid for as ever (the same way that the season's business
           carries a paper, pacing.js). It counts among the quarter's papers, and is not read above PACE.cap. Each piece once in a life.
   NOTICES    A squire who takes two errands season after season is told of it. S.thin goes up one for a season of two errands and down one for
           a season of fewer; at THIN_AT a notice is queued (a piece of NOTICES, each once), or, when all have been read, a line in the quarter's notes.
           An answer may bind him to one errand for the quarter then running (S.tied, read by ridesLeft).

   The cuts are borrowed from papers already drawn (art:), by Ned's leave to reuse plates where they fit.
   What is of record: appeals between parishes upon a pauper's settlement, heard at Quarter Sessions with counsel, and Sessions adjourned to an inn;
   ten shillings for a wagoner riding without reins or asleep upon the shafts (the General Turnpike Act); the deputation by which a man who
   rents a shooting is made a gamekeeper; the great wash at long intervals; letters charged to the receiver, and Members' franks. All persons are made up. */
const CLASH_ODDS = 0.4, THIN_AT = 4;
const clashHen = () => !F('henriettaAway');
const clashEarl = () => !F('crimcon') && S.chars.cullerne.r >= 0;
const clashMaster = () => let1(f => !f.she && f.tenant !== 'Edmund' && f.id !== 'grange');
const pair = (x, y) => (a, b) => (a === x && b === y) || (a === y && b === x);
const bindQuarter = () => { S.tied = S.t; };

const CLASH = [
  {id:'clash-appeal', on:pair('sessions', 'dine'), art:'undertakings/sessions-clock', title:'The Appeal of Inkpen',
    x:() => `The Sessions at Wyvern, which were to have risen at one, have before them at two an appeal between the parishes of Inkpen and Kintbury, touching the settlement of one Thomas Dance, a hedger, with a wife and seven children; and as each parish has brought a barrister from Reading to prove that the nine of them belong to the other, the counsel for Inkpen is now in his second hour.

Your watch lies open upon the desk. Eighteen cards went out from the Hall three weeks ago, for four o’clock this day; the haunch was put down at noon; and from Wyvern to your own gate, with the roads as they are, is an hour and a half.

“In the year ’88, as I shall show,” says counsel, “the pauper hired himself for a twelvemonth to a farmer of Kintbury, at Michaelmas.”

He turns over a leaf, under which you can count eleven more.`,
    o:[{t:'Take up your hat, and leave the appeal to the rest of the bench.', go:() => { add({standing:-2, goodwill:-1});
      return `You bow to the chair, and are upon the road by ten minutes past two; and the soup goes in at the Hall as the stable clock strikes four, with its master at the foot of the table.

The bench, wanting you, divides three and three. The appeal therefore stands over to the next Sessions; and Thomas Dance, his wife and the seven children are carried back to Inkpen poorhouse, to be kept there a quarter of a year longer at the charge of whichever parish shall be found to have lost.

Mr Tamworth, who was in the chair, sends a note after you by the carrier, of two lines, to ask whether the venison was good.`; }},
    {t:'Sit it out, and send the groom home with a line.', go:() => { add({standing:1, family:-2}); const hen = clashHen();
      return `Your groom is at the Hall by half past three, with a leaf of your pocket-book; upon which ${hen ? 'Henrietta takes the head of the table herself, gives the foot of it to Mr Hartopp, and has the haunch carved by the Colonel' : 'Mr Hartopp, as the oldest neighbour, takes the foot of your table without being asked twice, and carves the haunch himself'}.

At Wyvern, counsel sits down at twenty minutes past four. The bench finds for Inkpen, by four voices to three; and the Dances go to Kintbury that night in the overseer’s cart.

You come in with the candles, in your boots, to eighteen people and the walnuts.

“We kept you the knuckle,” says ${hen ? 'Henrietta' : 'Hartopp'}.`; }},
    {t:'Move that the court adjourn to the Hall, and hear the rest after dinner.', note:'£6', go:() => { add({money:-6, standing:2, family:-3});
      return `Quarter Sessions have been adjourned before now to the George; and nobody upon the bench can find it in the book that they may not be adjourned to a gentleman’s dining-room. The motion is carried without a division.

There sit down at the Hall, accordingly, at a quarter before five, your eighteen guests, seven magistrates, the Clerk of the Peace and two barristers, with the overseers of both parishes in the steward’s room; and Mrs Bunce, to whom thirty covers were announced by a boy upon a pony, at forty minutes’ notice, sends up the haunch with the servants’ own leg of mutton behind it.

The appeal is determined over the second bottle, for Inkpen. It is entered by the Clerk as heard at Hatherley; and Thomas Dance, who was brought over in the cart as part of the evidence, has his dinner in the kitchen before he is removed to Kintbury.`; }}]},

  {id:'clash-shafts', on:pair('ride', 'sessions'), w:() => !!clashMaster(), art:'undertakings/ride-gates', title:'Over a Gate',
    x:() => { const f = clashMaster(); return `You are a week from the Sessions when you ride over ${f.name}; and ${f.tenant}, having shown you a cart-shed that wants a new plate, and a pond that wants cleaning, walks beside your horse as far as the road gate, and there keeps his hand upon the latch.

It appears that his wagoner is summoned to Wyvern for Tuesday, having been found by the turnpike surveyor between Speen and the Halfway House, at eleven at night, asleep upon the shafts, with four horses and a load of barley going on without him; for which the Act gives ten shillings.

“The horses knowed the road, sir. Nine year they’ve gone it. Now, what I say is this.”

You will be upon the bench on Tuesday.`; },
    o:[{t:'Hear what he says.', go:() => { const f = clashMaster(); add({goodwill:3, standing:-2});
      return `He says it for twenty minutes, with the gate between you. The man has a wife lying in; he had been up two nights with a mare; and the surveyor who took his name is a cousin of the miller at Kintbury, to whom ${f.tenant} once sold a short load.

On Tuesday the case is called fourth. Before the surveyor is sworn you are obliged to tell the chairman that you have heard one side of it already, over a gate; and you go down from the bench, and sit among the attorneys, until it is done.

The wagoner is fined five shillings. ${f.tenant}, who pays it, looks round the court for you before he puts up his purse.`; }},
    {t:'Tell him that it must be said at Wyvern, upon oath.', go:() => { add({goodwill:-2, standing:1});
      return `“Then it must be said on Tuesday, at Wyvern, with your hand upon the book.”

He takes his hand from the latch, and opens the gate for you to its full width.

On Tuesday he says it, in his Sunday coat, and is asked by the chairman whether the horses were sworn also. The fine is ten shillings; and the bench being equally divided upon the costs, it is your own voice that lays a further four and sixpence upon your own tenant.`; }}]},

  {id:'clash-gig', on:pair('ride', 'home'), w:clashHen, art:'undertakings/home-gig', title:'The Gig',
    x:() => { const f = swMaster(); return `You had given Henrietta your word for the week at home; and upon the Thursday of it ${steward()} has your cob at the door at nine, with the farm book under his arm.

Henrietta, who has seen both from the breakfast-room window, comes out upon the step with her bonnet in her hand.

“I have not been over ${f.name === 'the home farm' ? 'the farms' : f.name} since the year we were married. I suppose there is still a dairy? If you are to go round the tenants, Mr ${S.sur}, I shall go round them too; and we will have the gig.”

${steward()} looks at the cob.`; },
    o:[{t:'Have the gig round.', go:() => { const f = swMaster(), at = f.name === 'the home farm' ? 'the home farm' : f.name; add({goodwill:2, family:3}); reg('henrietta', 1);
      return `The gig goes at the old grey’s pace; and at ${at} Henrietta is taken in to see the dairy, the cheese room, and a child with the hooping-cough, for which she writes out a receipt upon a leaf of the farm book.

You had meant to be round the whole estate before dinner, and you get no further. But ${swWho(f)}’s wife, who has never in her life been further into the Hall than the steward’s room, walks with Henrietta the whole length of her own garden; and there come home under the seat of the gig a cream cheese, a setting of Dorking eggs, and the root of a white rose.

${steward()} rides behind with the book, in which nothing is entered.`; }},
    {t:'Ride alone, and be home by four.', go:() => { add({goodwill:1, family:-3});
      return `You are in the saddle before she has tied the bonnet, and round the nearer farms by two o’clock; but at the last of them there is a drain to be looked at, which lies at the far end of a forty-acre piece, and ${steward()} has brought the plan of it.

It is twenty minutes past five when you come up the drive. The dinner, which was a pair of soles and a neck of mutton, has been kept hot for an hour and twenty minutes, by Henrietta’s particular order.

She helps you to it herself.`; }}]},

  {id:'clash-wash', on:pair('dine', 'home'), art:'undertakings/home-carpets', title:'The Great Wash',
    x:() => `The great wash at Hatherley is every fifth week, and has been since the year ’75; and Mrs Bunce having reckoned it forward upon the kitchen almanack at Christmas, it falls this quarter upon the very Tuesday for which your cards are gone out to eighteen of the county.

By Monday night the thing is past hiding. There are four women from the village in the wash-house, at a shilling a day and their beer; the copper in which the soup should be made is full of shirts; and the sheets of five weeks, with every table-cloth the house owns but two, are spread upon the quickset hedge the whole length of the carriage drive.

Mrs Bunce has sent up the key of the linen-press, upon a plate.`,
    o:[{t:'Stop the wash until Thursday.', go:() => { add({family:-3});
      return `The fires are drawn under the copper at six in the morning; the four women are paid for two days in which they are to do nothing; and what was upon the hedge comes in as wet as it went out, and lies in the wash-house in baskets.

Your dinner is served upon the two table-cloths, and it is observed by nobody but Mrs Tamworth that they do not match.

On Thursday it rains; and the household, which was to have had clean sheets upon the Wednesday, lies in its old ones until the Monday following.`; }},
    {t:'Put off the county by a week.', go:() => { add({standing:-2});
      return `You write eighteen notes before breakfast, each regretting that a domestic occurrence obliges Mr ${S.sur} to defer the pleasure; and the groom is out with them until dark.

The county is not accustomed to be put off. Mrs Tamworth sends over the same evening to enquire who is dead; Mr Hartopp, who had refused another table for that day, dines at home upon cold mutton, and says so in Wyvern market; and when the dinner is given at last, upon the Tuesday following, it sits down fourteen.

The wash is got in dry.`; }},
    {t:'Let them dine among the linen.', go:() => { add({standing:-1, goodwill:3}); const earl = clashEarl();
      return `The carriages cannot come up the drive without taking the sheets off the hedge upon their wheels, and are set down at the lodge; from which eighteen persons in their dinner dress walk a quarter of a mile to the house, between two white walls, with a washerwoman curtseying at every gap.

${earl ? 'Lord Cullerne' : 'The Colonel'} does not arrive with the rest. He is found in the drying-ground${earl ? ', in his star' : ''}, holding up one end of a wet table-cloth for Sukey Pryor, who has the other, and who is telling him how it should be folded.

“Hold hard, woman,” says ${earl ? 'his lordship' : 'the Colonel'}. “Which way did you say?”

The soup is made in the brewing copper, and tastes of nothing worse than hops.`; }}]},

  {id:'clash-anyday', on:pair('ride', 'dine'), w:() => !!clashMaster(), art:'undertakings/dine-mud', title:'Any Day He Liked',
    x:() => { const f = clashMaster(); return `Upon your ride, at the gate of ${f.name}, after a quart of his own October, you told ${f.tenant} that he must come and eat his mutton at the Hall; and being asked what day, you said, any day he liked.

${f.tenant} is a man who takes a landlord at his word. At ten minutes before four, upon the afternoon when you dine the county, he comes up the carriage drive on his cart mare, between Mr Tamworth’s chariot and the Colonel’s; gets down at the front door; and gives the footman his hat, and the mare’s bridle with it.

He has on the blue coat in which he was married. Sixteen persons are assembled in the drawing-room, and the door of it stands open.`; },
    o:[{t:'Take him in upon your arm, and seat him by Mrs Tamworth.', go:() => { const f = clashMaster(); add({goodwill:4, standing:-2});
      return `You name him to the room as your tenant at ${f.name}, and your guest; and Mrs Tamworth, who has not sat next a farmer since she was a girl in Wiltshire, is handed in to dinner by the blue coat.

She asks him, over the fish, how a ham should be cured. He tells her; and as the true way of it takes three weeks, and he omits no day of them, the haunch has come and gone before the ham is hung in the chimney. She has the whole written down by the curate upon the back of a card.

Mr Tamworth is heard to say in the carriage that he supposes the cowman will be asked next. But at ${f.name} the hat that was given to your footman is not worn again upon any common day.`; }},
    {t:() => `Send him to dine with ${steward()}, upon the same haunch.`, go:() => { const f = clashMaster(); add({goodwill:-2, standing:1});
      return `The footman, who knows what is meant by a look, has him across the hall and through the baize door before the drawing-room is aware of a blue coat; and ${f.tenant} dines in the steward’s room with ${steward()}, upon a cut from the same haunch, and a bottle of the same port.

He eats a good dinner, and says that it is one. At seven he sends up his duty by the footman, and rides home.

At the next rent day he brings the rent to the shilling; and for the first time since he took the farm, he declines the glass of ale.`; }},
    {t:'Tell him that you are engaged today, and name Thursday.', go:() => { add({goodwill:1, family:-1}); const hen = clashHen();
      return `You go out to him upon the step, and tell him that the house is full of people who will talk of nothing but the militia; that he would be starved among them; and that he shall have the same table to himself on Thursday.

He considers the two chariots, takes back his hat, and says that Thursday will do as well.

On Thursday he comes at the same minute, and brings his wife, who was not asked, upon a pillion behind him. The ${hen ? 'four' : 'three'} of you sit down to the cold haunch hashed; and ${hen ? 'Henrietta, being told that the dairy at the Hall is managed all wrong, goes over the next week to see it done right' : 'you learn, before the cloth is drawn, what every gate upon the farm has cost him since Lady Day'}.`; }}]},

  {id:'clash-post', on:pair('town', 'ride'), art:'undertakings/home-pocketbook', title:'By the Post',
    x:() => { const f = swFarm(); return `You are ${inTown() ? 'in Upper Brook Street' : 'in your lodgings in town'} for the Season, and ${steward()} is at Hatherley; and as the farms were to have been ridden this spring, and are not, he rides them for you, and writes.

He writes every day but Sunday. Each letter is numbered at the head, and is charged at your door; and each begs the favour of your directions upon a single matter: whether the six-acre at ${f.name === 'the home farm' ? 'the home farm' : f.name} may be broken up for oats; whether the pump at the Bell is the landlord’s to mend, or the tenant’s; whether a widow, whose cow has died of the staggers, is to be forgiven it in the half-year.

There are fourteen upon the chimney-piece by the tenth of May. ${clashHen() ? 'Henrietta has' : 'You have'} a card for Lady Salt’s on the eleventh.`; },
    o:[{t:'Post down for three days, and see to it yourself.', note:'£12', go:() => { add({money:-12, goodwill:3, family:-2});
      return `A chaise and pair to Hatherley and back, with the boys and the gates, is twelve pounds; and you are three days about it, in which you see the six-acre, the pump and the widow, and give fourteen answers standing in a yard.

${steward()} enters every one in the book, with the hour.

${clashHen() ? `Henrietta goes to Lady Salt’s under the care of a cousin, and is asked by eleven persons whether Mr ${S.sur} is unwell` : 'Your card for Lady Salt’s lies upon the chimney-piece, under the fourteen letters'}; and on the fourth morning there is a fifteenth upon the table, which was written before you left the county.`; }},
    {t:'Answer them all by return.', go:() => { add({goodwill:1, standing:-1});
      return `You take the back parlour for an office, and give it your mornings; so that for a fortnight of the Season you are to be seen in the Park by nobody, and are at a writing-table, with a map of your own estate, in the only month of the year when you are not upon it.

${F('mp') ? 'Your answers go down under your own frank.' : 'Your answers go down under a frank, when a Member can be found to give one.'} ${steward()} acknowledges each by the next post, and upon the same sheet proposes a new question, having, as he says, the paper before him.

The oats are sown in the six-acre eleven days late.`; }},
    {t:'Write that he is to do as he thinks best.', go:() => { add({goodwill:-2}); if (!F('crabbeGone')) reg('crabbe', 1);
      return `You write four lines; and no fifteenth letter comes.

${steward()} thinks best as a steward does. The six-acre is broken up; the pump is found to be the tenant’s; and the widow, having had it explained to her that the staggers are not named in her agreement, pays the half-year in full, with eleven shillings of it in copper.

He sends you the whole at Midsummer, fairly written out, under the head of Matters Determined in Mr ${S.sur}’s Absence.`; }}]},

  {id:'clash-covey', on:pair('shooting', 'dine'), art:'undertakings/shooting-mudge', title:'A Covey upon the Lawn',
    x:() => `By the paper which you signed at Michaelmas, Mr Sheldrake of Mark Lane has the right of sporting over the whole of the manor; and neither he nor the attorney who drew it thought of excepting the lawn.

You are at the second course, with eighteen of the county, when a covey of partridges, which has been walked up out of the stubble beyond the sunk fence, comes over the fence and pitches in front of the dining-room windows. Mr Sheldrake comes after it, in a green coat, with two friends and a liver-coloured dog.

There are three reports, and a pane of the middle window falls in upon the sideboard.

“Who’s your friend?” says ${clashEarl() ? 'Lord Cullerne' : 'the Colonel'}.`,
    o:[{t:'Send out your compliments, and a chair at the table.', go:() => { add({standing:-2, family:2});
      return `He comes in as he stands, gives his gun to the footman to hold, and is found a chair between the Colonel’s lady and the curate; and the dog lies down under the sideboard, among the glass.

He is a civil man, and the best judge of wine who ever sat at that table. Upon tasting your port he names the shipper, the year, and what you gave for it, within a shilling the dozen; and tells Mr Tamworth across the cloth what Mr Tamworth ought to have given for his.

Three gentlemen of the county have his card in their pockets when the carriages come round; and there arrives at the Hall, by the Bath wagon, a fortnight afterwards, three dozen of Madeira, carriage paid, with Mr Sheldrake’s respects to the lady of the house.`; }},
    {t:'Send Mudge to show him the stubbles.', note:'£5', go:() => { add({standing:1, money:-5});
      return `Mudge goes out by the garden door with his hat on, and is seen from the table to point with his whole arm toward the Wyvern road.

Mr Sheldrake goes where the arm sends him. But he is a man of business; and there comes by Thursday’s post a letter from his attorney in the City, citing the words “the whole of the said manor”, and claiming an abatement of five pounds, for a covey lost and the use of a lawn denied.

${steward()} advises that it be paid; and the glazier is one and ninepence more.`; }},
    {t:'Tell the table that he is your gamekeeper, and let him shoot.', go:() => { add({standing:1, family:-2}); const earl = clashEarl(), who = earl ? 'Lord Cullerne' : 'The Colonel';
      return `You tell the table that the gentleman is your gamekeeper, by deputation under the Act; and that a gamekeeper may shoot where his master sets him.

The second barrel of one of the friends brings down a bird upon the gravel, and a second pane with it. ${who}, who has not left his chair for a shot these fifteen years, is at the window with his napkin in his hand, and has the bird marked before the dog is over the fence.

“Low and behind,” he says. “Tell him to lead ’em more.”

It is told him; and Mr Sheldrake kills a brace and a half upon the lawn before the cheese, ${earl ? 'his lordship' : 'the Colonel'} calling the shots.`; }}]}
];

const NOTICES = [
  {id:'thin-almanack', w:clashHen, who:() => 'henrietta', art:'events/henrietta', title:'Nineteen Crosses',
    x:() => `Henrietta comes down to breakfast with your pocket almanack, which she has had out of your greatcoat; and lays it open beside the toast, at a quarter of the year in which she has put a small cross in pencil against every day that you dined at home.

“I make it nineteen, in thirteen weeks. On the other days you were upon the bench, or upon a farm, or at somebody’s table, or on the road between two of them; and I do not say that any of it was ill done. I say only that ${kittyHome() ? 'Kitty asked on Sunday whether the gentleman in the hall was the new curate' : 'Mrs Bunce has left off sending up to ask how many are to dine'}.”

She pours out your tea.

“Give me one quarter. One thing in it for the county or the farms, whichever you please; and the rest for this house.”`,
    o:[{t:'Give her your word for the quarter.', go:() => { bindQuarter(); add({family:4}); reg('henrietta', 1);
      return `You give it; and she has it in writing, upon the almanack, under the crosses, with the date.

It is to be kept to the letter. One thing may be undertaken this quarter; and upon every other morning you are to be found in your own book-room, where you are sent for to look at a damp wall, to hear a housemaid’s character read, and to give an opinion upon two patterns of chintz, between which you can discover no difference.

Henrietta sharpens the pencil.`; }},
    {t:'Tell her that an estate is not to be managed from the breakfast table.', go:() => { add({family:-4}); reg('henrietta', -1, 'You were not to be had at home');
      return `“An estate, my dear, is not to be managed from a breakfast table.”

“No,” says Henrietta. “Nor a family from the Wyvern road.”

She shuts the almanack, and returns it to you across the cloth. When you next have occasion for it, upon the bench, to find the day of the month, there is a cross against that day also, with the words “from home” written small beside it, and against every day to the end of the year.`; }}]},

  {id:'thin-letters', who:() => F('crabbeGone') ? null : 'crabbe', art:'events/crabbeSums', title:'Nineteen Letters',
    x:() => `${steward()} asks whether he may have ten minutes; and being told that he may, lays upon your table a bundle tied in red tape, with a list upon the top of it in his own hand.

“These, sir, being the letters which have come to the Hall since the last quarter day, and which, as they were directed to yourself, I did not conceive it my place to open, are nineteen. I can speak only to the outsides. There are two, I believe, from the bank at Wyvern; one bears the seal of the Tax Office; and a person at Reading, whose hand I do not know, has written three times, and upon the third has underlined the direction.”

He turns the bundle about, so that the knot is towards you.

“If I am to answer them, sir, I had rather be told so. And if I am not, I should be glad of a morning.”`,
    o:[{t:'Give him the morning, and every morning until they are done.', go:() => { bindQuarter(); add({goodwill:2}); if (!F('crabbeGone')) reg('crabbe', 1);
      return `You break the first seal at ten, and the nineteenth upon the Thursday; and ${steward()}, who will not be persuaded to sit, stands at your elbow throughout with a pen ready dipped.

The person at Reading proves to be a wheelwright, to whom your late uncle owed four pounds eleven for a tumbril. The two from the bank are the same letter, the second being a copy of the first, sent in case the first had miscarried. The Tax Office desires the number of your windows.

One thing may be undertaken this quarter beside, and no second; and at the end of the week the red tape goes back into ${steward()}’s pocket, round nothing.`; }},
    {t:'Tell him to open what comes, and answer it in your name.', go:() => { add({goodwill:-3}); if (!F('crabbeGone')) reg('crabbe', 1);
      return `${steward()} bows, and takes the bundle away under his arm.

He answers the nineteen by Saturday, and every letter after them upon the day it comes. The person at Reading, who proves to be a wheelwright, is informed that an account of the year ’93 is barred by the statute. A tenant who writes for timber to mend a barn floor has it explained to him, in four paragraphs, under which clause of his agreement the floor is his own; and a cottager’s letter, asking a week’s grace, is returned to her with the spelling corrected.

All of it goes out over the words, “By order of Mr ${S.sur}.”`; }},
    {t:'Tell him that what has waited a quarter may wait a week.', go:() => { add({goodwill:-2, standing:-1}); if (!F('crabbeGone')) reg('crabbe', -1, 'You left nineteen letters tied up');
      return `${steward()} says that it shall be as you please, and carries the bundle back to the office, where it is set upon the high shelf, beside the land-tax receipts.

In the week it becomes twenty-three. The person at Reading, having underlined the direction to no purpose, comes over by the carrier, and sits a whole forenoon in the servants’ hall with his bill upon his knee; and the Tax Office, which is not accustomed to write twice, sends a man.

${steward()} receives them both, and makes a memorandum of the hour.`; }}]},

  {id:'thin-martha', who:() => F('gallDead') ? null : 'gall', art:'undertakings/home-fifthly', title:'Careful and Troubled',
    x:() => { const v = F('gallDead') ? 'the Vicar' : 'Dr Gall'; return `You are in the Hall pew upon Sunday, for the third time in the quarter; and ${v}, who has looked at the pew before he gives out his text, takes it from the tenth chapter of St Luke: “Martha, Martha, thou art careful and troubled about many things.”

He is forty minutes upon it. The parish learns that Martha was a woman of property; that she was seen in a single week at the market, the vestry, the Sessions and three dinners; that her own hearth, meanwhile, was swept by hirelings; and that there is one thing needful, which is not to be met with upon the turnpike road.

At the word “turnpike” eleven heads in the free seats turn round to look at you. ${swCap(v)} waits for you afterwards in the porch, with his hand held out.`; },
    o:[{t:'Tell him that he shall see you in it every Sunday of the quarter.', go:() => { const v = F('gallDead') ? 'the Vicar' : 'Dr Gall'; bindQuarter(); add({goodwill:3}); if (!F('gallDead')) reg('gall', 1);
      return `“You shall see me in it every Sunday of this quarter, ${F('gallDead') ? 'sir' : 'Doctor'}; and upon most Mondays in the parish, if you will walk so far.”

He presses your hand, and says that he never meant to be personal.

You are held to it. One thing may be undertaken this quarter, and no second; and ${v}, who is not a man to waste a sermon, has already found his text for the last Sunday of it, which is to be upon Mary, who sat still.`; }},
    {t:'Tell him that it was Martha who got the dinner.', go:() => { const v = F('gallDead') ? 'the Vicar' : 'Dr Gall'; add({standing:1, goodwill:-2}); if (!F('gallDead')) reg('gall', -1, 'You told him that Martha got the dinner');
      return `“I have always understood, ${F('gallDead') ? 'sir' : 'Doctor'}, that it was Martha who got the dinner; and that the company sat down to it.”

${swCap(v)}, who dines at the Hall upon the first Thursday of every month, lets go your hand.

The answer is all over the parish by Monday, and is thought a good one at the George, and at Mr Hartopp’s. It is not repeated at the Bell; and upon the next Sunday the text is from the twenty-seventh of Proverbs: “As a bird that wandereth from her nest, so is a man that wandereth from his place.”`; }}]}
];
/* When every notice has been read, the quarter's notes say it instead, and the house is a little the worse. */
const THIN_NOTES = [
  () => `The cob has been shod three times since quarter day; and the smith, who never kept a book in his life, has opened one in your name.`,
  () => `${steward()} has taken to leaving your letters upon the saddle.`,
  () => `Dinner at the Hall was put back to five upon eleven days of the quarter; and upon two of the eleven you dined at Wyvern.`,
  () => `A stranger in Mill Lane, asking of a cottager which was the way to the squire, is told that there are four ways, and that the squire is upon one of them.`
];

/* ---------- the two papers ---------- */
const did = id => !!S.did && S.did[id] !== undefined;
const pieceNow = (pool, slot) => { const s = S[slot]; return (s && pool.find(p => p.id === s.id)) || pool[0]; };
function ownPaper(id, pool, slot, extra){ const now = () => pieceNow(pool, slot);
  ev(Object.assign({ id, follow:true, theme:'none', who:() => { const w = now().who; return (w && w()) || null; }, get title(){ return now().title; }, art:() => now().art, text:() => now().x(),
    choices:[0, 1, 2].map(i => ({ t:() => { const t = (now().o[i] || {}).t || ''; return typeof t === 'function' ? t() : t; }, note:() => (now().o[i] || {}).note || '', if:() => !!now().o[i], go:() => now().o[i].go() })) }, extra)); }
ownPaper('clash', CLASH, 'clash', {rank:'colour', cond:() => !!S.clash && S.clash.t === S.t});
ownPaper('spreadThin', NOTICES, 'thinAt', {rank:'family', cond:() => { const p = S.thinAt && !S.thinAt.read && NOTICES.find(x => x.id === S.thinAt.id); return !!p && (!p.w || p.w()); }});

const clashFor = (a, b) => CLASH.filter(p => p.on(a, b) && !did(p.id) && (!p.w || p.w()));
const thinFresh = () => NOTICES.filter(p => !did(p.id) && (!p.w || p.w()));

/* The second errand is taken: it may fall foul of the first. */
{ const take = undertake; undertake = function(i){
    if (!S || S.phase !== 'undertake' || !secondNow() || ridesLeft() <= 0 || typeof paceNow !== 'function') return take(i);
    const u = undertakingOptions()[i], a = firstRode(); if (!u || !a || u.id === 'rest' || u.id === 'deed' || carried(u.id)) return take(i);
    const P = paceNow(), pool = clashFor(a, u.id); if (!PACE.on || P.n >= PACE.cap || !pool.length || !chance(CLASH_ODDS)) return take(i);
    const p = pick(pool), whole = JSON.stringify(S), b = snapshot(); let said = ''; HUSH = true; try { said = bankSay(u.run()) || ''; } finally { HUSH = false; }
    S.clash = {t:S.t, id:p.id}; S.pending = 'clash'; const ok = pendingStands(); S.pending = null;
    if (!ok) { S = JSON.parse(whole); return take(i); }
    S.did = S.did || {}; S.did[p.id] = S.t;
    S.rides = (S.rides || 0) + 1; S.rode = (S.rode || []).concat(u.id);
    S.journal.unshift({when:stamp(), title:'The season’s undertaking', did:u.t});
    const Q = paceNow(); Q.n++; Q.from = 'biz'; Q.snap = b;
    if (said) { Q.bring = 'clash'; S.outcome = {title:u.t, text:said, d:deltas(b), cut:null}; S.phase = 'undone'; save(); render(); return; }
    S.pending = 'clash'; S.phase = 'event'; save(); render(); if (typeof callOn === 'function' && S.phase === 'event') callOn(); }; }

/* Called as the season shuts (engine.js, next): the count of seasons in which he did two things. */
function seasonShut(){ const two = (S.rode || []).filter(id => id !== 'deed').length >= 2;
  S.thin = clamp((S.thin || 0) + (two ? 1 : -1), 0, THIN_AT);
  if (S.thin < THIN_AT) return; S.thin = 0;
  const fresh = thinFresh();
  if (fresh.length && !S.queue.some(x => x.id === 'spreadThin')) { S.thinAt = {id:pick(fresh).id}; later('spreadThin', 1); }
  else if (!fresh.length) S.thinSay = true; }
{ const answer = choose; choose = function(i){ const mine = S && S.phase === 'event' && S.pending === 'spreadThin' && S.thinAt, r = answer(i);
    if (mine && S.thinAt && S.phase !== 'event') { S.did = S.did || {}; S.did[S.thinAt.id] = S.t; S.thinAt.read = true; } return r; };
  const quarter = regardQuarter; regardQuarter = function(line){ quarter(line);
    if (S.thinSay) { delete S.thinSay; S.thinN = (S.thinN || 0) + 1; S.notes.push(THIN_NOTES[S.thinN % THIN_NOTES.length]()); S.family = clamp(S.family - 2, 0, 100); } }; }
