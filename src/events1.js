/* Henrietta at the Hall, or at Bath: hh(home, away) picks the reading for dated papers. */
const hh = (home, away) => F('henriettaAway') ? away : home;
/* The fixed calendar: what history brings to the door, and when. */
const EVENTS = [];
const ev = e => EVENTS.push(e);
/* The balloon on a paper's cut. Left alone, it is the first speech in the paper (sayOf). A paper whose first speech is a letter says otherwise:
   say:'' for no balloon, where nobody in the drawing could be saying it; say:noHead to drop "My dear Father," and let the writer speak the sentence
   in the scene he is drawn in; or say:'…' for words of the paper's own that the drawing shows spoken. */
const noHead = s => String(s || '').replace(/^(My dear(est)? [A-Z]\w+|Dear(est)? [A-Z]\w+|Sir|Madam|Monsieur), /, '');
/* Dewey has Starveall on his own land until the squire buys it; he is a tenant only when the farm is the squire's and he in it. */
const deweyYours = () => { const f = tenantOf('starveall'); return !!f && /Dewey$/.test(f.tenant); };
/* The tenant who does the sums for the rest: Dewey when he is one of them, and otherwise a farmer who does hold of the squire. */
const auditTenant = () => { if (deweyYours()) return {n:'Dewey', full:'Old Dewey', his:'his'};
  const f = let1(x => /^(young )?Mr /.test(x.tenant)) || let1(x => x.tenant !== 'Edmund'); if (!f) return {n:'Dewey', full:'Old Dewey', his:'his'};
  const she = !!f.she || /^(Widow|Mrs)/.test(f.tenant), full = /^Widow/.test(f.tenant) ? 'The ' + f.tenant : f.tenant.charAt(0).toUpperCase() + f.tenant.slice(1);
  return {n:she ? called(f) : f.tenant.split(' ').pop(), full, his:she ? 'her' : 'his'}; };
const K = () => S.flags.kitty || 'free';
const E = () => S.flags.edmund || null;
const kittyAge = () => 17 + (S.year - 1795);

ev({ id:'speen', fixed:'1795-0', title:'The Pelican at Speen',
  text:() => `The magistrates of Berkshire are met at the Pelican at Speen upon the sixth of May; and, as no business of the county was ever yet opened upon an empty stomach, they sit down first to a turbot.

The business lies on a half-sheet beside every plate, and is soon read. Wheat stands at seventy-five shillings the quarter; the quartern loaf is elevenpence in Newbury market; and a labourer in this county, when he can find a master, has eight shillings a week with which to buy it. Dr Gall, who drew up the paper and who knows his company, waits until the fish has been carried out before he rises.

“Gentlemen, I shall not ask the farmer for a penny. Let wages lie where they are; and let the parish make up each family from the rates, by a table. When the gallon loaf is a shilling, three shillings to the man, and eighteenpence for every mouth he feeds; and as the loaf rises, so shall the table.” He holds his paper out over the cloth. “Who is with me?”

Nobody stirs. The Doctor, having looked along his own side of the table without finding an eye that will meet his, turns his whole body about in his chair until it faces you.

“Mr ${S.sur}?”`,
  choices:[
    {t:'Second him.', go:() => { fl('speen'); add({goodwill:4, standing:1}); reg('gall',2,'You seconded his bread scale at Speen');
      return `“Seconded.” The show of hands is over in less time than the carving took, and a clerk is called in to copy the table fair for the Reading Mercury.

Mr Hartopp, who was never known to waste either a pencil or a shilling, has the first of these out before the cheese comes. He writes upon the back of his half-sheet, turns it about, and pushes it across the cloth to you: “Parish makes a man up to 9s. I pay him 6s. Parish finds 3s.” Beneath this he has ruled a line; and beneath the line, in a larger hand, “Why pay 6?”

Your name goes up to Reading the second upon the list.`; }},
    {t:'Stand. Move that the bench fix a wage by the price of bread, and pay it at Hatherley yourself.', go:() => { fl('wages'); add({goodwill:9, standing:-3}); reg('gall',-1); reg('hartopp',-1,'Thinks your wages will ruin him'); reg('pryor',1);
      return `You rise, and tell the bench that under the statute of Elizabeth it has the power to fix a wage; that it ought to fix one by the price of bread; and that the farmer who hires a man, and not the parish which never sent for him, should have the feeding of him.

“Ruin,” says Hartopp, before you are well seated. A voice lower down the table enquires whether Mr ${S.sur} holds shares in Whitbread’s brewery; and Dr Gall, who would not for the world be thought uncivil to a neighbour, puts your motion to the vote, upon which three hands go up.

On Monday you raise every man at Hatherley to nine shillings. On the Sunday following there are faces in church from Kintbury and from Inkpen which were never seen there before; and it is soon plain, from the quarter to which they are turned throughout the sermon, that they have walked over to look at you.`; }},
    {t:'Help yourself to the turbot.', go:() => { add({goodwill:-3, standing:1});
      return `You help yourself to the turbot; and the table, having waited a decent interval to learn whether you mean to speak, is carried without you.

In the yard afterwards, under the open window of the taproom, your horse is brought round by an ostler whom you do not know. He holds the stirrup with great attention; but it is not until you are in the saddle, and looking down at him, that he recollects to touch his hat.`; }}
  ]});

ev({ id:'flour', fixed:'1795-1', title:'The Old Price',
  text:() => `It is market day at Wyvern, and you hear the business from the bridge before you can see it.

Pocock’s cart stands stopped in the corn market with its tailboard down, and a dozen women of Hatherley have his sacks open upon the cobbles. Sukey Pryor, with the peck measure in one hand and her youngest upon her hip, is crying “Old price! Old price and honest measure!”; while a girl of ten, who has been set to take the money, carries each coin across to the miller as it is paid, and drops it into his hat.

Pocock holds the hat in both hands, having found himself unable either to set it down or to put it on. He sees you over the heads.

“Mr ${S.sur}! You are a magistrate, sir! I call on you!”

The selling stops. Sukey Pryor looks at you, and keeps hold of the measure.`,
  choices:[
    {t:'Read the Riot Act and send for the Volunteers.', go:() => { fl('riotAct'); add({standing:3, goodwill:-10}); reg('pryor',-2,'You read the Riot Act at his wife'); reg('gall',1);
      return `You mount the steps of the Corn Exchange, take off your hat, and read: “Our Sovereign Lord the King chargeth and commandeth all persons, being assembled, immediately to disperse themselves.” The whole is got through in less than a minute; but your voice, which has carried you safely past the King, gives way at “habitations”.

The law allows them one hour; and as not a woman offers to go, and the selling begins again faster than before, you are left to stand upon the steps for fifty minutes of it with the Act in your hand.

At ten minutes to the hour the Volunteers trot in, to find the cobbles white, the sacks folded upon the cart, and Pocock counting. Sukey Pryor walks past the steps with her flour upon her head and the child asleep.

“Good day, sir.”

It is the last time that week that anybody from Hatherley says as much to you.`; }},
    {t:'Buy the whole cart yourself and let them carry on.', note:'£140', go:() => { add({money:-140, goodwill:8, standing:-2}); reg('cullerne',-1,'Thinks you bought off a mob'); reg('pryor',1,'You paid for his wife’s flour');
      return `“What is the load worth today, Pocock?” He tells you. “And at the old price?” He tells you that likewise; and you write him a draft upon Tidmarsh’s bank for the difference: one hundred and forty pounds.

Pocock folds the paper small, and puts it inside his coat without thanking you. The women give you three cheers, and go back to the sacks.

Before the George stands Lord Cullerne’s groom, holding a horse, who has watched the whole from the beginning; and as he has the better beast and the shorter road, he will be at the Castle before you are home.`; }},
    {t:'Take Pocock aside and mention his lease.', go:() => { fl('millerCowed'); add({goodwill:4, standing:1});
      return `You get down, take Pocock by the elbow, and walk him ten yards off to the pump, where you ask him when his lease falls in.

“Michaelmas, sir.”

“So I thought. It is a pretty mill.”

He considers the pump for some time. Then he walks back to his cart. “Old price,” he tells the women. “This week. Out of Christian feeling.” And as nobody appears to have heard the last part of it, he says it a second time, and louder.

That evening he drives home past your gate with his eyes fixed upon the horse.`; }}
  ]});

ev({ id:'powder', fixed:'1795-2', title:'A Guinea a Head',
  text:() => `The collector’s paper comes with the morning post: “Certificate for Using Hair Powder. One Guinea”; and one certificate, it appears, is wanted for every powdered head in the house.

You count heads at breakfast. ${hh(`Henrietta has worn powder every day since she was twelve, and would as soon come down without her gown.`, `Henrietta is at Bath, and must take out her own there.`)} Edmund, who has not had his hair dressed this week, wishes it cut short, in the manner of the Duke of Bedford’s friends. By the sideboard stand the two footmen, both of whom are called John, and both of whom are white to the collar.

${hh(`Henrietta puts down her cup. “Well?”`, `The collector’s man is waiting in the hall.`)}`,
  choices:[
    {t:'Pay for every head in the house, footmen and all.', note:'8 guineas', go:() => { add({money:-9, standing:3, family:2}); reg('henrietta',1);
      return `You send to Wyvern with eight guineas, and eight certificates come back.

On Sunday, by order, the names of all who have paid are pasted upon the church door; where yours stands at the head of the list, and the footmen at the foot of it, entered as “John” and “John”.

The Morning Chronicle has found a name for those who pay, and Edmund reads it out at dinner. “Guinea-pigs.” ${hh(`Henrietta desires him to leave the table.`, `The Johns look at the ceiling.`)}`; }},
    {t:'Crop the lot of you.', go:() => { add({family:-4, standing:-2}); reg('henrietta',-2,'You cropped her footmen'); reg('edmund',1); reg('cullerne',-1); reg('hartopp',1);
      return `The barber walks up from Wyvern with his scissors, and does Edmund first, then you, and then the Johns in the scullery; after which he sweeps up as much hair as would stuff a bolster, and asks whether he may keep it.

Edmund passes the afternoon before the hall glass. Hartopp rides over, looks at you, and says “Sensible”; but on Thursday Lord Cullerne, meeting you in the street at Wyvern, does not appear to know who you are.

${hh(`Henrietta has her dinner sent up for three days, and on the fourth comes down in a turban.`, `Mrs Tamworth writes the whole of it to Gay Street; and by the Friday coach there comes a parcel from Bath, which is found to contain a nightcap.`)}`; }},
    {t:'Pay for Henrietta. Shear everyone else.', note:'1 guinea', go:() => { add({money:-1, family:1});
      return `One guinea; one certificate: “Mrs ${S.sur}, Hatherley Combe.”

The barber shears the rest of you on Saturday. The younger John is found crying in the scullery, and is given a jam tart by Mrs Bunce.

${hh(`At church Henrietta sits at the end of the pew with her head high and white, and everybody else in it has cold ears.`, `The certificate goes to Gay Street by the post; and on Sunday everybody in the Hall pew has cold ears.`)}`; }}
  ]});

ev({ id:'fenn', fixed:'1795-3', at:'turnpike', title:'A Citizen at the Bell',
  text:() => `There is a new man at the Bell: one Absalom Fenn, a shoemaker, who has walked down from London with a pack upon his back, and in the pack nothing but pamphlets.

Every evening at seven he gets upon a settle and reads Tom Paine to the carters. He reads slowly; and whenever he comes to a long word he stops, and tells them what it means.

${F('crabbeGone') ? 'Lark' : 'Crabbe'}, who has been down to look, stands in your library with his notebook open.

“The new Act says fifty, sir. Fifty persons at a political meeting, and they must have a magistrate’s licence. I counted forty-nine. I counted on three nights.” He turns a page. “Forty-nine each night. The fiftieth waits in the yard.”`,
  choices:[
    {t:'Have Fenn taken up as a seditious person.', go:() => { fl('fennTaken'); add({standing:3, goodwill:-5}); reg('gall',2,'You gaoled the shoemaker'); reg('cullerne',1);
      return `The constable takes Fenn at the Bell on Friday, off the settle, with the book in his hand; and he goes to Reading gaol in the carrier’s cart. Dr Gall shakes your hand after church.

But as the evidence consists of forty-nine men and a printed book, the Grand Jury throws out the bill.

Fenn walks back into Hatherley upon a Tuesday, and the carters stand him his beer. A boy asks him what “seditious” means; upon which he climbs on the settle, and tells them.`; }},
    {t:'Go down to the Bell and argue with him.', go:() => { fl('fennDebate'); add({goodwill:5, standing:-2}); reg('cullerne',-1); reg('pryor',1,'Saw you argue with Fenn and pay for the beer');
      return `You walk down to the Bell at seven and take the chair by the fire. Fenn nods to you and goes on reading; and when he stops, you answer him.

You give them the Constitution, in its three parts, of King, Lords and Commons. Fenn, in return, gives them your uncle: his rents, his game, his three votes in Wyvern, and the year in which he stopped the footpath to the mill; for every one of which he is provided with the date.

It lasts two hours, at the end of which the carters decide for Fenn, and you pay for the beer, to the number of forty-nine pots. Jem Pryor, from the corner, lifts his to you.`; }},
    {t:'Buy every copy of Paine in Wyvern and burn them.', note:'£15', go:() => { add({money:-15, standing:1});
      return `Mr Gosling the bookseller has nineteen copies of the Rights of Man, for which he asks fifteen pounds the lot; and you pay it.

On Saturday night you burn them upon the green. Most of the parish comes to see it done; and Fenn comes with the rest, and warms his hands.

On Monday Gosling’s boy is at the coach office with a letter for London, in which the order is for forty.`; }}
  ]});

ev({ id:'edmundFuture', fixed:'1796-0', title:'Edmund Wishes to Be Useful',
  text:() => `Edmund has the Gazette propped against the coffee-pot, and has eaten nothing since he opened it.

“General Bonaparte is twenty-six, sir; and he has beaten the Austrians twice in one week.”

“And how old are you?”

“Twenty.” He folds the paper. “I should like a commission.”

${hh(`Henrietta sets down the teapot. “Dr Gall is an old man, Edmund, and the living is in your father’s gift. Three hundred a year and the vicarage; and you might ride over to dinner whenever you chose.”

They both look at you.`, `From under his saucer he draws a letter in his mother’s hand, dated from Gay Street, and turns it about for you to read. “Dr Gall is an old man, and the living is in your father’s gift. Three hundred a year and the vicarage; and you might ride over to dinner whenever you chose.”

He waits.`)}`,
  choices:[
    {t:'Buy him an ensigncy in the 52nd Foot.', note:'£450', if:() => !T('soldier'), go:() => { fl('edmund','army'); add({money:-450, family:-1}); reg('edmund',3,'You bought him his colours'); reg('henrietta',-2,'You sent her son to the wars');
      return `Four hundred and fifty pounds go to Mr Cox, the army agent in Craig’s Court; and a month afterwards the Gazette has it: “52nd Foot. Edmund ${S.sur}, Gent., to be Ensign, by purchase.”

The coat comes down from London in a box. Edmund puts it on in the hall, and looks at it first in the drawing-room glass, and next in the glass upon the stairs; and is at last discovered by Mrs Bunce in the dairy, standing before the small square one.

${hh(`Henrietta does not come down to see it.`, `He writes to Bath to say how well it fits; and Gay Street returns no answer.`)}`; }},
    {t:'Write to Captain Holloway for a berth in his frigate.', if:() => !T('captain'), go:() => { fl('edmund','navy'); add({family:-1}); reg('edmund',2,'You got him to sea'); reg('henrietta',-2,'You sent her son to sea');
      return `You write to Captain Holloway of the Thetis, thirty-two guns, who served with your uncle; and within the week you have his answer from Portsmouth.

“Sir, Send him. He is six years too old and will be ordered about by children. Good. Holloway.”

Edmund reads it three times, and packs the same night. ${hh(`Henrietta sews his name into eleven shirts, and does not once speak to you while she is about it.`, `Eleven shirts come from Bath with his name sewn into them, and no line for you.`)}`; }},
    {t:'Steer him into the Church.', go:() => { fl('edmund','church'); add({family:1}); reg('edmund',-3,'You steered him into the Church'); reg('henrietta',3); reg('gall',-1,'Dislikes being reminded he is mortal');
      return `Edmund goes up to Oriel to read for orders. He shakes your hand at the coach door, and looks, while he does it, at the coachman.

He writes every Sunday: the weather at Oxford, the text of the sermon, and his duty to his mother; and every letter covers one side of the sheet exactly.

${hh(`Henrietta keeps them in her work-box. Dr Gall`, `A second letter goes by the same post to Gay Street, and covers both sides. Dr Gall`)}, who has heard for what purpose the boy was sent, stops you at the vestry door to ask whether you find him looking ill.`; }},
    {t:'Send him upon the Grand Tour of Europe, with a tutor.', note:'£200 a year', go:() => { goTour(); reg('edmund',1,'You sent him abroad'); reg('henrietta',-1,'You sent her son abroad');
      return tourSetOut(`“You shall see the world first, Edmund, and choose afterwards.”

“The world is shut, sir. The French have it.”

“Then you shall go round them.”`); }}
  ]});

function electionWin(){ return chance(clamp((T('silver') ? 0.5 : 0.3) + (S.standing - 40) / 110 + (S.goodwill - 50) / 250 + (typeof parlPoll === 'function' ? parlPoll() : 0), 0.1, 0.85)); }

ev({ id:'election96', fixed:'1796-1', title:'Burgage Votes',
  text:() => `A cart from Cullerne Castle stands at the kitchen door, with a haunch of venison in it under a cloth, and a groom beside it with a note.

“Lord Cullerne’s compliments to ${inFull()}. Parliament is dissolved. His lordship’s nephew, Mr Fitzroy Bligh, offers himself for Wyvern. His lordship feels sure of Mr ${S.sur}’s three votes.”

Wyvern returns two Members to Parliament; and the right of choosing them goes with one-and-thirty old burgage plots in the town, the greater part of which are at present occupied by pigs. Lord Cullerne is owner of fourteen. Your uncle bought three.

The groom is waiting; and Mrs Bunce has her hand upon the haunch.`,
  choices:[
    {t:'Eat the venison. Vote for Fitzroy.', note:'+£90', go:() => { fl('cullerneMan'); add({standing:3, money:90}); reg('cullerne',3,'You ate his venison and voted his nephew in');
      return `“Thank his lordship.” Mrs Bunce carries the haunch indoors.

The groom, who was told to keep his second paper until the first was answered, now takes it out of his hat: it is a draft upon Tidmarsh’s bank, drawn by his lordship’s agent “for the keep of three sties”, in the sum of ninety pounds.

As there is no other candidate, there is no poll; and at noon Mr Fitzroy Bligh is declared at the Town Hall, where he thanks the electors in four sentences, all four of which he reads from a card.

On Friday a card of another kind comes from the Castle, for dinner upon the fourteenth. It is the first in three years.`; }},
    {t:'Stand yourself.', note:'£900 in beer, ribbons and inducements', go:() => { add({money:-900});
      if (electionWin()) { fl('mp'); S.mpWins = 1; S.mpSince = 1796; add({standing:10}); reg('cullerne',-3,'You beat his nephew at Wyvern'); reg('henrietta',2);
        return `The haunch goes back; and you send to Tidmarsh’s bank for nine hundred pounds, to be laid out in beer at the George, in blue ribbons, and in eleven conversations held in back kitchens.

The poll is taken on Thursday: for yourself, sixteen; for Mr Bligh, fifteen. Six men carry you round the market place in a chair.

You are Member for Wyvern. ${hh(`Henrietta orders a London gown the same evening.`, `Henrietta orders a London gown from Bath by the next post.`)} The Castle gates are shut when you drive past.`; }
      S.mpBeat = 1796; add({standing:-4}); reg('cullerne',-4,'You stood against his nephew, and lost');
      return `The haunch goes back; and you send to Tidmarsh’s bank for nine hundred pounds, to be laid out in beer at the George, in blue ribbons, and in eleven conversations held in back kitchens.

On the morning of the poll Lord Cullerne’s agent takes his breakfast at the Bell; and two of your eleven are observed to take theirs with him.

For yourself, fourteen; for Mr Bligh, seventeen. On Saturday, nobody having thought it worth his trouble to take them down, your ribbons are still flying in the market place.`; }},
    {t:'Send the venison back.', go:() => { add({standing:-1, goodwill:2}); reg('cullerne',-3,'You returned his venison');
      return `“Take it back to the Castle, with my compliments. I have venison of my own.”

The groom looks at Mrs Bunce, who takes her hand away; and he covers the haunch and drives off.

Mr Bligh is returned on Thursday without your votes. At Quarter Sessions Lord Cullerne takes the chair, and contrives, through the whole of a long day, not to see you.`; }}
  ]});

ev({ id:'bank', fixed:'1797-0', title:'Paper and Gold',
  text:() => `The coach brings two pieces of news together: that the French have landed in Wales, and that the Bank of England has left off paying in gold.

By noon there is a line of people before Tidmarsh’s bank at Wyvern, reaching down the High Street as far as the pump: shopkeepers, farmers’ wives, and the saddler in his apron, every one of them with a fistful of Tidmarsh’s notes.

Your own money is in that house, and so is the estate’s.

At an upstairs window the blind is seen to move. Mr Tidmarsh is looking down upon the line; and he is counting it.`,
  choices:[
    {t:'Join the queue and get your gold out.', go:() => { fl('ranOnBank'); fl('bankFailed'); add({standing:-4, goodwill:-5});
      return `You take your place, and are an hour in reaching the counter; where the clerk pays you in guineas, by weight, with hands that shake upon the scales.

You come out with both coat pockets so full that they drag the coat from your shoulders; and the whole line watches you walk to your horse. More people join the end of it.

Tidmarsh puts up his shutters at four o’clock, when the saddler is nine places from the door.`; }},
    {t:'Stand on the bank steps and declare you will take Tidmarsh’s paper.', go:() => { fl('backedBank'); add({standing:6, goodwill:3}); later('bankFate', 2);
      return `You mount the steps of the bank, and turn about.

“My money is in this house, and in this house it stays. I will take Mr Tidmarsh’s paper for any debt that is owed to me, today or any day.”

Nobody cheers. But the saddler, after looking for some time at his notes, puts them into his apron pocket and goes back to his shop; others follow him; and by two o’clock the line is reduced to six.

Tidmarsh comes down, and holds your hand in both of his. You ride home without having seen, then or at any time, the inside of his strong-room.`; }},
    {t:'Stay at home and read Cowper.', go:() => { add({standing:-1});
      return `You stay in the library with the door shut.

At dusk Mudge brings the story back from Wyvern. It seems that at one o’clock a farmer from Lambourn got up on a cart, and called out that he would take Tidmarsh’s paper at its full value from any man there; and that within the hour the line had broken up.

“They chaired him round the pump, sir. He’d never set foot in Wyvern before.”`; }}
  ]});

ev({ id:'bankFate', follow:true, title:'Mr Tidmarsh Calls',
  text:() => `A hired chaise is at the door; and Mr Tidmarsh, being shown into the library, sits down upon the front two inches of a chair, and holds his hat upon his knees.`,
  choices:[
    {t:'Hear him.', go:() => {
      if (chance(0.72)) { fl('cheapCredit'); add({standing:2});
        return `“The house is safe, sir. We paid every note that came in; and I know whose doing that was.”

He takes from inside his hat a paper, which is ${S.mortgage > 0 ? 'your mortgage deed' : 'a blank bond of the bank’s'}; and where it said “Five per Cent.” a line is ruled through the “Five”, and “Four” is written above it, with his initials in the margin.

At the door he takes your hand in a wet palm, and keeps it for some time.`; }
      fl('bankFailed'); add({money:-600, standing:-1});
      return `“Harman’s of Bristol stopped on Tuesday, sir. They owed us eleven thousand. We stopped on Wednesday.”

He has the figures upon a half-sheet, by which the creditors are to have seven shillings in the pound, and your own loss comes to six hundred.

“I am very sorry, sir.”

He goes out to his chaise; and upon the hall table, where he set it down as he came in, there is a pine-apple.`; }}
  ]});


/* The partner in the bank that stopped in 1797 (src/estate.js, ventureTick) is called upon once. */
ev({ id:'bankCall', follow:true, cut:() => 'bankFate', title:'A Call upon the Partners',
  text:() => `Mr Spurling rides over from Wyvern with a printed letter, which he lays upon the table and does not unfold, having read it upon the road.

“To the PARTNERS in the late Bank at Wyvern. The Assignees, having examined the Books, find that a further Sum of Six Hundred Pounds from each Partner would enable the House to meet its Notes in full, and to recover what is owing to it at Bristol. A Partner who declines the Call relinquishes his Share.”

Your share stood in those books at a thousand pounds.

“They may get it in from Bristol, sir,” says Mr Spurling. “And they may not. I have known it go both ways in the one family.”`,
  choices:[
    {t:'Pay the call.', note:'£600', go:() => { add({money:-600});
      if (chance(0.45)) { fl('bankCallBack'); add({money:1600, standing:2});
        return `The draft goes to Wyvern by Mr Spurling’s clerk. At Michaelmas the Bristol house, being itself set upon its legs by a cousin in the sugar trade, pays what it owed, with interest; the assignees meet every note that is brought to the counter; and there comes to Hatherley, by the same clerk, a draft for sixteen hundred pounds, with a receipt to be signed in two places.`; }
      add({money:60});
      return `The draft goes to Wyvern by Mr Spurling’s clerk. The Bristol house pays two shillings in the pound, and is eleven months about it; the assignees, having first met their own charges, declare a final dividend of ninepence; and yours, upon sixteen hundred pounds, is brought over by the same clerk in a canvas bag, and counted out upon the library table at sixty pounds.`; }},
    {t:'Let the share go.', go:() => `Mr Spurling writes “Declined” across the head of the letter, and has you put your name beneath it. The letter goes back into a pocket in which there are four others of the same printing.`}
  ]});
ev({ id:'nore', say:'', fixed:'1797-1', at:'hall', cond:() => E() === 'navy', title:'A Letter from the Nore',
  text:() => `The Mercury has it upon the front page: the fleet at the Nore has run up the red flag. The ships are printed in a column, and the Thetis is the ninth name down.

${hh(`Henrietta reads the column twice, and goes to the window; and at that window, with very little intermission, she remains for ten days.`, `You cut out the column and send it to Gay Street; and for ten days Henrietta writes by every post, each letter containing one question, and the same.`)} On the eleventh the post-boy brings a letter in Edmund’s hand, for which you pay eightpence at the door.

“Sheerness, Sunday night.

My dear Father, I am on shore and not hurt. Tell my mother first.

They sent the officers out of the ship on Friday, and nobody was struck. The cook has the command of her; and he carried my chest to the side himself, and begged I would mind the wet step. The men ask for a shilling a day, and for sixteen ounces to the pound from the purser, who gives them fourteen and keeps two. That is the whole of what they want. I have turned it over for two nights together, and I cannot make them wrong.

Burn this. Captain Holloway dines with people you know.

Your dutiful son, Edmund.”`,
  choices:[
    {t:'Write to the Admiralty. Ask mercy for the men.', go:() => { add({standing:-2}); reg('edmund',2,'You wrote to the Admiralty for his shipmates');
      return `You write to Lord Spencer at the Admiralty, and have your answer from a clerk: “Sir, I am commanded by their Lordships to acknowledge the receipt of your letter.”

The red flags come down in June. Richard Parker is hanged at the yardarm of the Sandwich, and eight-and-twenty follow him; the cook of the Thetis is flogged round the fleet, and lives.

Edmund’s next letter is about a gale off the Texel, and says nothing of yours; but it is signed “Your affectionate son”.`; }},
    {t:'Write to Edmund. Mutiny is mutiny.', go:() => { add({standing:1}); reg('edmund',-1);
      return `You fill four sides: duty; the King; what your uncle would have said. You copy it fair, and send it.

The answer is one side long. The wind has been in the east; he has had a cold; and he is, sir, your obedient son.

Parker is hanged in June with eight-and-twenty others; and in the same month Parliament votes the seamen their shilling.`; }}
  ]});

ev({ id:'defence', fixed:'1798-1', title:'In Case of the French',
  text:() => `A printed schedule has come down from the Lord Lieutenant, ruled in eleven columns.

If the French should land, every parish is to drive its cattle inland, to break its mills, and to burn its ricks; and Reading desires, in the mean time, to be informed what Hatherley has of oxen, sheep, wagons, spades, axes, and men between fifteen and sixty. Each man is to be entered under one of three heads: pioneers, guides, or “to remove live stock and destroy”.

${F('crabbeGone') ? 'Lark has ruled a sheet in readiness, and sharpened two pens.' : 'Crabbe has read it before you. “I have put myself down as a guide, sir. I know the roads.”'}`,
  choices:[
    {t:'Make honest returns, to the last spade.', go:() => { add({standing:2, goodwill:-2});
      return `You are a week in counting: of oxen, two hundred and six; of wagons, forty-one; of sheep, nine hundred and twelve; of men, eighty-three, against eleven of whom the overseer has pencilled, “Able, in a way.”

The return goes to Reading on Saturday.

On Sunday nobody stays to talk in the churchyard; but old Dewey stops you at the gate, to ask whether his wagon is the King’s now.`; }},
    {t:'Raise and equip the Hatherley Volunteers.', note:() => T('soldier') ? '£150' : '£300', go:() => { fl('volunteers'); add({money: T('soldier') ? -150 : -300, standing:7, goodwill:2}); reg('cullerne',1);
      return `Forty men come forward; and for green cloth to make forty coats, and for a drum, you lay out ${T('soldier') ? 'a hundred and fifty' : 'three hundred'} pounds.

As there is not a musket to be had in England, the blacksmith makes forty pike-heads in a fortnight.

They drill upon ${ground()} on Sunday afternoons. On the first Sunday the drummer puts his foot through the drum; on the fourth they march the whole length of ${ground()} in step, and you discover that you are standing very straight.`; }},
    {t:'Leave it all to Crabbe.', if:() => !F('crabbeGone'), go:() => { reg('crabbe',1); later('crabbeList', 3);
      return `“See to it, Crabbe.”

“With pleasure, sir.”

He is three evenings about it; and the return, when it is done, makes four sheets in his best hand, tied with green tape. He holds it out to you as you are going in to dinner, and you tell him to send it.`; }}
  ]});

ev({ id:'crabbeList', follow:true, cond:() => !F('crabbeGone'), title:'Wagons of a Spiritual Character',
  text:() => `A clerk from the Lord Lieutenant’s office is in the yard with a list in his hand, having come, as he says, to see the wagons.

“Fifty-two, sir, by your return.”

You walk him round, and between you make it forty-one.

He shows you the list. There are entered at Hatherley Home Farm eleven wagons which you never owned; and against each of them stands a government allowance of sixpence a day, for exercise, payable to Mr Crabbe, steward.

Crabbe is sent for. He looks at the list, and then at the clerk.

“A reserve, sir. One does not show the enemy everything.”`,
  choices:[
    {t:'Dismiss him on the spot.', go:() => { fl('crabbeGone'); add({standing:2, goodwill:2}); reg('crabbe',-5,'Dismissed over eleven wagons that did not exist');
      return `“You will be out of the steward’s house by Saturday.”

He bows. On Saturday a cart carries his boxes to Newbury, with your uncle’s writing desk on the top of them; and before the month is out a brass plate has gone up in Northbrook Street: “Crabbe. Land Agent.”

The new steward is a Scotchman of six-and-twenty, named Lark. On his first morning you hand him the key of the office, and he writes you a receipt for it.`; }},
    {t:'Repay the allowance quietly and keep him where you can see him.', note:'£70', go:() => { fl('crabbeWatched'); add({money:-70}); reg('crabbe',-1,'Knows that you know about the wagons');
      return `You count down seventy pounds upon the clerk’s list; and he writes “Error” against the eleven wagons, and rides away.

Crabbe has not stirred. “I am obliged to you, sir.”

“I shall read the accounts myself from now on.”

“I should welcome it, sir.”

For a month afterwards every page of the ledger is ruled twice, and totalled in red.`; }},
    {t:'Tell the clerk the wagons are out on exercise.', go:() => { fl('crabbeSkims'); add({standing:-2}); reg('crabbe',2,'You lied to the Lord Lieutenant for him');
      return `“The other eleven are out,” you say. “At exercise.”

The clerk looks at you, and then at Crabbe; writes for some time in his book, without offering to show you the page; and rides away.

Crabbe sees him to the gate, and comes back across the yard at his usual pace. He does not thank you. He asks only whether you will still have the Lady Day accounts on Friday, or whether next week would do.`; }}
  ]});

ev({ id:'incomeTax', fixed:'1799-3', title:'Ten Per Centum',
  text:() => `The form is of four pages, upon Crown paper, printed in London: “An Act for granting to His Majesty certain Duties upon Income.”

It is two shillings in the pound. You are to state what you have from land, what from the funds, and what from every other source whatever; and you are to state it to the commissioners for this division, who are ${F('gallDead') ? 'Lord Cullerne’s agent' : 'Dr Gall'}, Mr Hartopp, and Mr Spurling, the attorney. With two of the three you dined last week.

The last line of the last page is left blank, for a name; and the words printed above it are “I do solemnly declare”.`,
  choices:[
    {t:'Declare every half-crown.', go:() => { fl('taxHonest'); add({standing:2});
      return `You write down the rents, the home farm, ${live('funds') ? 'the timber, and the three per cents' : 'the timber, and the fishing'}; add the whole twice over; and sign.

Spurling reads it at the George with his spectacles pushed up, and then reads it again; after which he sends his clerk to the tithe map, to look for a farm that you have left out.

There is none; but it is a fortnight before he can be brought to believe it.`; }},
    {t:'Declare what the estate was worth in your uncle’s day.', go:() => { fl('taxDodge'); later('taxCaught', 5 + Math.floor(Math.random() * 4));
      return `Your uncle’s rent book for the year 1785 is in the bottom drawer; and it is from that book that you copy the figures.

You sign. ${hh(`For a week you turn the lamp down early, and tell Henrietta that the claret must be made to last.`, `For a week you turn the lamp down early, and drink the table beer.`)}

A note comes from Spurling, of one line: “Received, with interest.”`; }},
    {t:'Pay in full, and denounce it at the Bell.', go:() => { fl('taxHonest'); add({goodwill:3, standing:-1});
      return `You pay to the last shilling; and then you walk down to the Bell.

There, standing upon a settle, you give them twenty minutes of Englishmen, of liberty, and of a tax-gatherer in every man’s desk; in the course of which the landlord twice fills your glass, and twice forgets to chalk it.

The carters cheer you, though there is not a man among them who earns enough to be taxed; and Jem Pryor, very civilly, asks how much it came to.`; }}
  ]});

ev({ id:'taxCaught', follow:true, cond:() => F('taxDodge') && S.t < 28, title:'A Ferret in a Good Coat',
  text:() => `Mr Spurling is in the hall; and with Mr Spurling is a clerk, and with the clerk a tin box.

He lays two papers side by side upon your library table. One is your return. The other is older, and is headed “Particulars of the Hatherley Estate, 1791”; having been drawn up by Lord Cullerne’s lawyers when his lordship had a mind to buy the place of your uncle, and giving the rental farm by farm.

Spurling puts a finger upon each total.

“Nine hundred a year between them, sir. I make it nine hundred.” He smiles at you. “I do enjoy a discrepancy.”`,
  choices:[
    {t:'Pay the arrears and the surcharge.', note:'£420', go:() => { fl('taxDodge', false); fl('taxHonest'); add({money:-420, standing:-5});
      return `You write the draft: four hundred and twenty pounds, for arrears and surcharge; and Spurling locks it in the tin box.

“The commissioners’ proceedings are secret by statute, sir.”

By Thursday the butcher at Wyvern knows the figure; and in the same week he sends in his account, a thing he has not done before Christmas these ten years.`; }},
    {t:'Offer Spurling fifty guineas for his trouble.', note:'£52', go:() => { add({money:-52});
      if (chance(0.5)) { return `You lay a purse upon the table between the two papers. It holds fifty guineas.

Spurling looks at the clerk; and the clerk goes to look out of the window.

When you look down again the purse is gone, and Spurling is shutting the tin box. “Rents do fluctuate,” he says; and he carries the paper of 1791 away with him.`; }
      fl('taxDodge', false); fl('taxHonest'); add({money:-420, standing:-9});
      return `You lay a purse upon the table between the two papers. It holds fifty guineas.

Spurling rises. “Mr Hobbs. You will note the time.” The clerk notes it; and the purse goes into the tin box with a label upon it.

You pay the four hundred and twenty besides. Spurling tells the story at the George the same night; by Saturday it is a hundred guineas; and by Quarter Sessions you were upon your knees.`; }}
  ]});

ev({ id:'dearth', fixed:'1800-2', title:'A Proclamation Concerning Bread',
  text:() => `Wheat is at a hundred and thirteen shillings the quarter, there having been no harvest worth the name these two years.

In the cottages they are baking with barley and bran; and at the Pryors’ there are nettles drying upon a string across the hearth.

Dr Gall reads the King’s Proclamation from the pulpit. Every household that can afford wheat is to eat one third less of it; there is to be no pastry, and no flour in puddings.

Mrs Bunce, who sits in the back pew, walks out before the blessing.`,
  choices:[
    {t:'Sign the pledge. No pastry at the Hall.', go:() => { add({family:-4, goodwill:5, standing:2}); reg('henrietta',-1);
      return `You sign the pledge, and nail a copy of it to the kitchen door.

Mrs Bunce sends up rice pudding on Monday, and rice pudding on Tuesday; and on Wednesday there are potatoes in the bread. ${hh(`Henrietta leaves the table, and has a tray in her room.`, `A letter from Gay Street makes mention of a pastry-cook in Milsom Street.`)}

On Sunday three cottage children stand in the lane under the kitchen chimney with their noses in the air; and, there being no pie, they go home and tell their mothers.`; }},
    {t:'Open a soup kitchen in the old brewhouse.', note:'£250', go:() => { fl('soup'); add({money:-250, goodwill:11, standing:3}); meet('thorne'); reg('thorne',1); reg('gall',-1); reg('pryor',1);
      return `You have the old brewhouse copper scoured. Count Rumford’s receipt is in the Mercury: barley, pease, potatoes, stale bread, one beef bone, and water; and two hundred and fifty pounds will carry it on to the spring.

It makes two hundred quarts a day. The children come at noon with jugs; and Abigail Thorne, who comes on the second day, stays to ladle.

Dr Gall preaches against it. “Teach a poor man to expect soup, and he will expect it.” On Monday his housekeeper is at the brewhouse door with a quart jug.`; }},
    {t:'Sell the home farm wheat while the price holds.', note:'+£90', go:() => { fl('hoarder'); add({money:90, goodwill:-11}); reg('pryor',-1,'Counted your wheat wagons leaving in the dearth'); if (S.seen.rickFire === undefined && !S.queue.some(x => x.id === 'rickFire')) later('rickFire', 2);
      return `A corn factor comes out from Reading, and offers a hundred and fifteen shillings; which you take, and which comes to ninety pounds more than the quarter’s price would have paid.

His three wagons load at the great barn at ten in the morning; and the only road out lies through the village.

Doors open all along the street, and nobody speaks. Jem Pryor stands at his gate with his youngest upon his shoulders, and his lips are seen to move as each sack goes by.`; }}
  ]});

ev({ id:'census', fixed:'1801-1', title:'The Numbering of the People',
  text:() => `Mr Nokes the overseer is at the estate office with a printed form, and an inkhorn hung upon a string; Parliament having resolved that every person in Hatherley shall be counted, and he having been three days about it.

“Hannah Gurney has barred her door, sir. She says King David numbered Israel and the Lord sent a plague. The Coxes, the Dances and the Lovegroves have all gone to cousins at Shefford. And then there is the smith.”

He turns the form about. Under the head of “Children” the blacksmith has made him write “Enough”.`,
  choices:[
    {t:'Go round with Nokes yourself.', go:() => { add({goodwill:4, standing:1});
      return `You go round with him from door to door, carrying a basket of oranges from the hot-house, out of which every child that is counted has one; and by the second day children are being fetched home from Shefford.

Hannah Gurney opens her door a hand’s breadth, takes an orange, and shuts it again; upon which Nokes puts her down.

The whole comes to six hundred and four. He lost his count twice in Mill Lane, and you do not ask him how he made it up.`; }},
    {t:'Tell Nokes to estimate and be done.', go:() => { fl('gurneyDead'); add({goodwill:1});
      return `“Reckon it as near as you can, Nokes.”

He walks once through the village counting chimneys, writes “590”, and sends it to Reading.

Hannah Gurney dies within the year, at the age of ninety. One half of the village lays it to the winter; and the other half looks at Nokes.`; }},
    {t:'Have the constable count the absentees as vagrants.', go:() => { add({goodwill:-4, standing:1});
      return `You send the constable to Shefford with a message, that any family of Hatherley not at home by Friday will be entered as vagrants.

They are home on Thursday. Nokes counts them at their doors, and is not asked into one.

It comes to five hundred and ninety-seven. This time the smith gives in his children, to the number of nine; but under “Occupation” he makes Nokes write “Numbered”.`; }}
  ]});

ev({ id:'paris', fixed:'1802-1', title:'Everyone Is Going to Paris',
  text:() => `The Tamworths are gone to Paris; so are the Lovedays; and Lady Cullerne set out on Monday with nine trunks. There has been peace since March, and the packets are running again from Dover.

${hh(`Henrietta has a letter from Mrs Tamworth lying open by her plate, the whole of which relates to bonnets in the Palais Royal.`, `Henrietta has sent on from Gay Street a letter of Mrs Tamworth’s, the whole of which relates to bonnets in the Palais Royal; and the bonnets are underlined.`)} ${K() === 'free' ? 'Kitty wishes to see Bonaparte, and has said so twice since the fish. ' : ''}${F('gallDead') ? 'The new curate' : 'Dr Gall'}, who is dining with you, has never in his life been further than Bath.

${hh(`“They eat frogs, madam,” he tells Henrietta. “I have it from a man who saw it done.”`, `“They eat frogs, sir,” he tells you. “I have it from a man who saw it done.”`)}`,
  choices:[
    {t:() => hh('Take the family.', 'Fetch Henrietta from Bath and take the family.'), note:'£500', go:() => { fl('paris'); add({money:-500, family:10, standing:3}); reg('henrietta',2,'You took her to Paris in the peace'); if (K() === 'free') reg('kitty',2);
      return `From Dover to Calais is four hours, and from Calais to Paris three days; and it is five hundred pounds before you are home again.

You take the elder John, who was never before out of Berkshire. He stands behind your chair in the Rue de Richelieu while a dinner of nineteen dishes goes round, not one of which he is able to name; and being afterwards offered his own at the servants’ table, where there is a soup, and a salad dressed with oil, he is found in the courtyard with a loaf. By the end of the week he has taught the cook to say “God damn”, and has learnt from him to say “rosbif”; upon which footing they shake hands every morning.

On the Sunday there is a review in the Place du Carrousel. You stand in the crowd while a small sallow man rides down the line upon a white horse, looking along the faces as he passes; and among the rest he looks at yours.

Henrietta buys eleven bonnets, and you catch a cold upon the packet coming home. ${hh(`At Dover you tell her that it will be war again within the year.`, `At Dover you tell her that it will be war again within the year; to which she answers that Bath will do until then.`)}`; }},
    {t:'Send Henrietta with your sister Selina.', note:'£220', go:() => { fl('paris'); add({money:-220, family:4}); reg('henrietta',1);
      return `Your sister Selina goes with her, at a cost of two hundred and twenty pounds.

They are back in six weeks. ${hh(`Henrietta now says “Mon Dieu” when the tea is cold.`, `Henrietta’s letters from Gay Street now begin “Mon cher”.`)} Selina has been shown Madame Récamier’s bed, and describes it at dinner.

Selina has also seen the First Consul. “Common,” she says; and she says it at the Tamworths’, and again at the Castle.`; }},
    {t:'Refuse. The French are not to be trusted.', go:() => { add({family:-6}); reg('henrietta',-2,'You kept her from Paris'); if (!F('gallDead')) reg('gall',1);
      return `${hh(`“The French are not to be trusted. We stay at home.”

Henrietta folds Mrs Tamworth’s letter, and puts it in her sleeve.`, `You write as much to Gay Street. “The French are not to be trusted. You will oblige me by remaining at Bath.”

Your letter comes back torn across.`)}

All that summer there are letters from Paris in the neighbourhood, to be read aloud after dinner at every house you visit; and at the Lovedays’ you hear about the Louvre twice in one evening.`; }}
  ]});

ev({ id:'boulogne', fixed:'1803-2', title:'The Army of England',
  text:() => `The war began again in May.

The Mercury prints a letter from Dover, by which it appears that on a clear day the tents at Boulogne may be seen from the cliff. There are a hundred and fifty thousand men, and two thousand flat boats; and Bonaparte has told his admirals that he wants only six hours of fog.

At the Tamworths’ the nurse has found a new way of getting the children to bed. “Boney will have you.” It answers upon the first night.

There is a handbill upon the church door: “BRITONS! To Arms!”`,
  choices:[
    {t:'Drill the Hatherley Volunteers yourself, twice a week.', if:() => F('volunteers'), go:() => { add({standing:5, goodwill:2, family:-2});
      return `You buy the drill book, and read it on Saturday nights; and on Sundays and Wednesdays you have them out upon ${ground()}.

Form line; form square; charge pikes. By November they can do all three, at the expense of one man stuck in the leg.

The blacksmith is serjeant. He stands six foot four, with a pike in his fist; and the men, who do not always understand you, watch him, and do what he does.`; }},
    {t:'Raise a corps of Volunteers now.', note:() => T('soldier') ? '£160' : '£320', if:() => !F('volunteers'), go:() => { fl('volunteers'); add({money: T('soldier') ? -160 : -320, standing:6, goodwill:2});
      return `Forty men give in their names at the vestry; and green coats, a drum and forty pike-heads come to ${T('soldier') ? 'a hundred and sixty' : 'three hundred and twenty'} pounds.

The ladies of the parish work a flag, upon which there appears a yellow animal in a green field. ${hh(`Henrietta says it is a lion.`, `Mrs Loveday says it is a lion.`)}

The men asked for muskets, and there are none to give them. The blacksmith is serjeant. “A pike,” he tells them, “is a musket with the nonsense left out.”`; }},
    {t:'Send a hundred pounds to the Patriotic Fund at Lloyd’s.', note:'£100', go:() => { add({money:-100, standing:3}); reg('cullerne',1);
      return `You send a hundred pounds to the Patriotic Fund at Lloyd’s Coffee House.

The list of subscribers is in the Times on Tuesday: a duke, fifty pounds; then yourself; then a soap-boiler of Wapping, two hundred.

Lord Cullerne has seen it; and at the Wyvern assembly, with his hand upon your shoulder, he says as much to the whole room.`; }},
    {t:() => hh('Set Henrietta at the head of a flannel committee.', 'Have Henrietta raise a flannel committee at Bath.'), go:() => { add({family:3, goodwill:1, standing:1}); reg('henrietta',1);
      return `${hh(`Henrietta summons the ladies of the parish to the drawing-room, to make flannel shirts for the troops, on Tuesdays at eleven.

You pass the door every week, and count fourteen women and one pair of scissors.`, `Henrietta summons the ladies of Gay Street to her lodgings, to make flannel shirts for the troops, on Tuesdays at eleven.

She sends you the numbers every week: fourteen women and one pair of scissors.`)}

By Christmas there are nine shirts in the basket, and Miss Loveday is engaged to a lieutenant of Militia.`; }}
  ]});

ev({ id:'beacon', fixed:'1804-0', title:'The Beacon on Hatherley Down',
  text:() => `It is the church bell that wakes you, at two in the morning.

There is fire upon Hatherley Down, and fire upon Inkpen Hill behind it; and from the landing window you count five more along the valley.

${F('volunteers') ? 'The Volunteers are falling in' : 'The men of the village are turning out'} upon the green, some of them in coats, and the smith in a nightshirt with a pike. ${hh(`Henrietta is upon the stairs with the ${ended('plate') ? 'spoons' : 'silver'} in a pillowcase.`, `Mrs Bunce is upon the stairs with the ${ended('plate') ? 'spoons' : 'silver'} in a pillowcase.`)}

${F('gallDead') ? 'The sexton comes up the drive at a run. He has buried the communion plate in the vicarage asparagus bed, and wishes you to know in which row, in case he should be killed; but he cannot remember which row.' : 'Dr Gall comes up the drive in his dressing-gown. He has buried the communion plate in his asparagus bed, and wishes you to know in which row, in case he should be killed; but he cannot remember which row.'}`,
  choices:[
    {t:'Mount, and lead the men towards the coast.', go:() => { add({standing:6, goodwill:4, family:-2});
      return `You mount, and take them down the Newbury road: forty men in the dark, who keep step for the first mile.

Fourteen miles on, the Bath mail comes up behind you with its lamps lit, and the guard leans down. “No French, sir. Some fool lit a beacon at Inkpen.”

They sit down in the road, three of them having set out in one boot; and it is the smith who first begins to laugh. You march them home by daylight, singing, past every cottage door standing open.`; }},
    {t:'Ride up to the beacon and find out.', go:() => { add({standing:2, goodwill:1});
      return `You ride up the Down in your nightshirt and greatcoat.

Billy Coombes is beside the beacon, which is burning well, and he is crying; for he saw fire upon Inkpen, and did as he was told. You ride on to Inkpen, where you find a charcoal burner asleep beside his stack.

You are in bed again by four, and ${F('volunteers') ? 'the Volunteers' : 'the men'} are out till noon. On Sunday there is nobody upon the green who will look at you.`; }},
    {t:'Stay, and guard the house.', go:() => { add({family:4, standing:-5}); reg('henrietta',1);
      return `You take down your uncle’s sword from over the hall chimney-piece, and post yourself at the head of the stairs. ${hh(`Henrietta sits upon the top step with the pillowcase.`, `Mrs Bunce sits upon the top step with the pillowcase.`)}

At first light the Bath mail brings the truth through Wyvern: there are no French.

You try to draw the sword; but as it has not been out of the scabbard since the Forty-Five, it will not move. One of the Johns is standing at the foot of the stairs, and has been standing there for some time.`; }}
  ]});

ev({ id:'trafalgar', fixed:'1805-3', title:'Laurel on the Mail',
  text:() => `The London mail comes into Wyvern at noon with laurel tied about the lamps, and black crape upon the bridles of the horses.

The guard stands up on the roof, and shouts it to the street: a battle off Cape Trafalgar; nineteen ships taken; and Lord Nelson killed.

The ringers run to the tower, and begin a peal; somebody stops them, and one bell tolls; and then it is the peal again.${E() === 'navy' && !F('edmundDead') && !S.peril && !F('perilDone') ? `

There is a letter from Edmund in the bag, the writing of which slopes uphill. “The Thetis repeated signals, and we hardly fired. I saw the Victory go into their line. I was not afraid until it was over; and then I was sick into the hammock nettings. The boatswain says everybody is.”` : ''}${lostAtSea() ? `

It is ${sinceNews()} since the letter came from Port Royal. ${hh(`Henrietta has the Mercury sent up to her as soon as it is in the house; and having read the line of battle down to the frigates, and found among them the Thetis, in which he learnt his trade, she brings the paper to the library herself, and lays it upon the table by the quadrant, folded to that column.`, `The Mercury is three days in going to Gay Street and coming back; and when it comes there is a pencil stroke in the margin of the line of battle, against the Thetis, in which he learnt his trade, and not a word written.`)}` : ''}`,
  choices:[
    {t:'Illuminate the Hall.', note:'£40', go:() => { add({money:-40, standing:3});
      return `There is a candle in every window of the Hall; and as the Hall has fifty-four windows, it comes to forty pounds in wax and lamp oil.

People walk out from Wyvern to stand in the road and look, and somebody strikes up “Rule, Britannia”.

${hh(`Henrietta walks the gallery with a snuffer, counting the candles aloud; and at ten o’clock she begins to put them out.`, `The elder John walks the gallery with a snuffer, counting the candles aloud; and at ten o’clock he begins to put them out.`)}${lostAtSea() ? hh(` She puts out fifty-three. The candle in the window of Edmund’s room, which she set there with her own hand, is burning when the house goes to bed; and in the morning there is a new one in the stick.`, ` He puts out fifty-three; for the candle in the window of Mr Edmund’s room was set there by Mrs Bunce, who has let him know that it is not his to touch.`) : ''}`; }},
    {t:'Roast a sheep for the village.', note:'£60', go:() => { add({money:-60, goodwill:6});
      return `You give a sheep and three barrels, and the sheep is roasted upon ${ground()}.

They drink first to Lord Nelson, and not a word is spoken; and next, confusion to the French, with a noise that is heard at the Hall.

The fiddler plays “Hearts of Oak” nine times. Old Dewey sits crying by the fire; and a boy who begins to laugh at him is cuffed by his own mother.${lostAtSea() ? `

Before the barrels are out Mudge, who was never known to make a speech, gets upon the tail of the cart and holds up his mug; and the company drinks to Mr Edmund, of the Navy, in the same silence that it gave the Admiral.` : ''}`; }},
    /* A squire whose son died in the Navy is thought the better of for it, and the house is easier (Ned, 4 Dec 2026). The passing bell tells a man by three strokes thrice, and then his years. */
    {t:'Order the bells tolled, and put the household in black.', go:() => { if (!F('gallDead')) reg('gall',1);
      if (lostAtSea()) { add({standing:2, family:3}); reg('henrietta', 1, 'The ringers gave Edmund his years');
        return `One bell is tolled for an hour; and as the black that was made for the household when the letter came from Port Royal has lain ever since in the press, with pepper in the folds, everybody is in it by evening, and nobody has been measured.

${F('gallDead') ? 'The rector of Kintbury' : 'Dr Gall'}, who has ridden through three parishes this morning, and heard nothing in any of them but pealing, sends up his compliments, and calls it very proper.

When the hour is out the ringers do not come down. No bell was rung for Edmund at Port Royal, where a man is buried upon the evening of the day he dies; and so, nobody having ordered it, the bell is raised again, and gives three strokes three times over, which is for a man, and after them ${deathAge()}, one for each of his years, ${hh('which Henrietta counts aloud at the library window', 'which you count at the library window, and write that night to Gay Street')}.

Afterwards they come to the kitchen door, and stand there, until Mrs Bunce asks what they want. They do not want anything; and she draws the beer.`; }
      add({standing:1, family:-1});
      return `One bell is tolled for an hour, and by evening the household is in black.

As no other parish within ten miles has thought of it, ${F('gallDead') ? 'the rector of Kintbury' : 'Dr Gall'} calls it very proper.

Afterwards the ringers come to the kitchen door, and stand there, until Mrs Bunce asks what they want. They want to know whether it is beer for tolling, the same as for ringing.`; }}
  ]});

ev({ id:'abolition', fixed:'1807-0', title:'A Petition from the Chapel',
  text:() => { meet('thorne'); meet('pinch');
    return `Mrs Thorne is in the hall with her egg basket; and under the eggs lies a roll of paper three yards long, drawn up by the Methodists of Wyvern, which prays Parliament to pass Mr Wilberforce’s bill, and to make an end of the slave trade.

She unrolls the last yard of it upon the hall table, where there is room for one column more.

The library door stands open. ${S.flags.kitty === 'pinch' ? 'Your son-in-law Mr Pinch' : 'Mr Lumley Pinch of Bristol'} is in your best chair with a bowl of your walnuts. ${S.flags.kitty === 'pinch' ? 'He' : 'He is breaking his journey with you; and he'} has sixty thousand pounds, and a sugar estate in Jamaica upon which he has never set eyes.

He has left off cracking walnuts.`; },
  choices:[
    {t:'Sign it, in front of Pinch.', go:() => { fl('signedPetition'); add({standing:2, goodwill:2}); reg('thorne',2,'You signed against the trade with Pinch in the room'); reg('pinch',-4,'You signed the petition under his nose');
      return `You call for a pen, and sign at the head of the empty column, large.

A walnut is cracked in the library.

“Sugar will be dearer,” says Pinch, through the door. “I hope you like your tea bitter.”

You drink it without sugar that evening; and you drink a second cup.`; }},
    {t:'Sign it after Pinch has gone up to bed.', go:() => { fl('signedPetition'); add({goodwill:1}); reg('thorne',1);
      return `“Leave it with me, Mrs Thorne.”

“I’ll wait, sir.”

She waits in the kitchen until Pinch has gone up to bed; and you sign in the estate office, by one candle, while she stands and watches you do it.

“Well, it’s the same ink,” she says; and she puts the roll back under the eggs.`; }},
    {t:'Decline. Trade is trade.', go:() => { add({standing:-2}); reg('thorne',-3,'You would not sign against the slave trade'); reg('pinch',2);
      return `“Trade is trade, Mrs Thorne.”

She rolls up the petition, puts it under the eggs, and goes without wishing you good day.

The bill passes, by two hundred and eighty-three votes to sixteen. At Easter Pinch sends you a sugar loaf, with his compliments.`; }}
  ]});

/* The general elections of 1802, 1806, 1807 and 1812. One event, four years; each year has its own cart from
   the Castle and its own results, and the paper knows how often the squire has been returned or beaten. */
const seated = () => { fl('mp'); S.mpWins = (S.mpWins || 0) + 1; S.mpSince = S.mpSince || S.year; };
const unseated = () => { fl('mp', false); S.mpOut = S.year; S.mpSince = 0; };
const TIMES = ['', 'once', 'twice', 'three times', 'four times', 'five times'];
const mpPast = () => F('mp') ? ((S.mpWins || 1) > 1 ? `Wyvern has returned you ${TIMES[S.mpWins]}.` : `You have sat for Wyvern since ${S.mpSince || 1796}.`)
  : S.mpOut ? `You sat for the borough yourself until ${S.mpOut}. The George has kept your ribbons in a drawer.`
  : S.mpBeat ? `You stood against him in ${S.mpBeat} and lost. The landlord of the George asks whether he is to air the committee room.`
  : F('cullerneMan') ? 'He has sat on your three votes since the last election.' : '';
const POLLS = {
  1802:{ fee:105,
    mp:() => `Parliament is dissolved, and you must be chosen again.

The owners of the Wyvern plots have not forgotten the last occasion. Three of them call at the Hall before breakfast; and each, having asked after your health, goes on to mention the price of bread.

Lord Cullerne’s agent was seen yesterday in Pig Lane with a measuring chain.`,
    out:() => `Parliament is dissolved; and Mr Fitzroy Bligh, who has not yet opened his mouth in the House, offers himself once more for Wyvern.

${mpPast()}

There is a cart from the Castle at the kitchen door, carrying this time a tub, and in the tub a live turtle.

“Lord Cullerne’s compliments, sir.”

The tub is set down in the scullery, where the turtle rests its chin upon the rim, and watches Mrs Bunce.`,
    keep:'Vote for Fitzroy and keep the turtle.', back:'Send the turtle back and stay out of it.',
    hold:() => `It is seven hundred pounds, laid out in the same back kitchens.

You hold the seat, by figures which the returning officer does not read out. Six men chair you round the market place, and drop you once, at the pump, where they dropped the last Member also.`,
    lose:() => `It is seven hundred pounds, laid out in the same back kitchens.

On the day of the poll three of the plots upon which you had counted change hands at breakfast; and the new Member is a brewer of Reading, whom Lord Cullerne calls “biddable”.

${inTown() ? hh(`In Upper Brook Street the cards upon the hall table are counted on Saturday by Henrietta, who finds them eleven short of the week before.`, `In Upper Brook Street the cards upon the hall table are counted on Saturday by the woman who keeps the house; and she sends word to Gay Street, as she was bid, that they are eleven short of the week before.`) : hh(`Henrietta gives up the house in Half Moon Street. “I never liked it,” she says; but she has kept the door-knocker.`, `Henrietta gives up the house in Half Moon Street from Bath. “I never liked it,” she writes; but she has had the door-knocker sent to her.`)}`,
    quit:() => `You write to the electors, that the cares of your estate forbid you to offer yourself again.

The letter is in the Mercury on Saturday; and on Monday there comes a note from the Castle: “Lord Cullerne is obliged to ${inFull()}.”

It is the first note from the Castle in some years. ${hh(`Henrietta reads it, and puts it on the fire.`, `You send it on to Gay Street, and it is not sent back.`)}`,
    vote:() => `“Thank his lordship.”

Mr Bligh is returned; and upon the Saturday Lord Cullerne’s agent, having taken your three plots for the week of the poll, calls to pay the rent of them, which he counts out upon the scullery table in Reading notes, to the amount of a hundred guineas.

A man comes down from London on purpose to deal with the turtle; and Mrs Bunce will not stay in the kitchen while he does it.

The soup comes up in the blue tureen. You take two plates of it, and then a third.`,
    win:() => `You leave the tub where it stands, and lay out nine hundred pounds.

You are in by three votes. One of the electors, who has been dead since Candlemas, votes twice; and it is to the second vote that objection is taken.

You are Member for Wyvern. A week afterwards the tub in the scullery is found empty, and the turtle is discovered by the gardener in the carp pond, where there are fewer carp than there were.`,
    beat:() => `You lay out nine hundred pounds, and thirty-one electors drink it, with their friends.

You lose; and have to show for it a blue ribbon in your hat, and a pain behind the eyes.

The tub goes back to the Castle upon the cart, with the turtle keeping its head over the rim as far as the lodge.`,
    home:() => `“Take it back. My compliments.”

Mr Bligh is returned without your votes, Lord Cullerne having pigsties enough.

Mrs Bunce scrubs the scullery floor twice.`},
  1806:{ fee:105,
    mp:() => `Mr Fox is dead; and the Ministry has dissolved Parliament, in order to count who is left.

${mpPast()} The plot-holders come to the Hall this year one at a time; and every one of them has a son who would like a place in the Excise.

Lord Cullerne has bought the two plots behind the tan-yard, giving four hundred pounds for a pigsty and a pump.`,
    out:() => `Mr Fox is dead, and Parliament is dissolved. Mr Fitzroy Bligh offers himself again for Wyvern, having spoken once in the House, in the session of 1804, to desire that a window might be shut.

${mpPast()}

The Castle cart is at the kitchen door, and brings this time a barrel of Colchester oysters: three hundred of them, the groom says, and alive at Reading.

“Lord Cullerne’s compliments, sir.”

Mrs Bunce puts her ear to the barrel.`,
    keep:'Vote for Fitzroy and open the barrel.', back:'Send the oysters back and stay out of it.',
    hold:() => `It is seven hundred pounds; and a place in the Excise is promised to four sons, there being one place.

You hold the seat by two votes. The last man who polls for you has a fifth son, for whom he has asked nothing; but he says that he will call in the spring.`,
    lose:() => `It is seven hundred pounds.

The two plots behind the tan-yard poll for the Castle, and so do the two beside them, whose owners were seen at the Bell on Wednesday in new hats.

The new Member is a Mr Cheyne, come home from Madras with a liver, who has never seen Wyvern, and who asks the returning officer what county it is in.

${inTown() ? 'The covers stay upon the chairs in Upper Brook Street until May.' : 'Henrietta gives up Half Moon Street by letter.'}`,
    quit:() => `You tell each plot-holder, as he comes, that you will not offer yourself.

The first is sorry to hear it; and as the ninth is sorry in the very same words, it is plain that they have met at the George.

The Castle has the seat without a poll. On Friday there comes a brace of pheasants from Lord Cullerne, and Mrs Bunce hangs them where callers may see.`,
    vote:() => `“Thank his lordship.”

Mr Bligh is returned; and three hundred oysters are to be eaten in four days. You have them raw; you have them stewed; and you have them in a pie with the beef.

At the bottom of the barrel, under the last of them, lies an oilskin packet, tied with tape; in which are a hundred and five pounds, in notes of Tidmarsh’s bank.

On the fifth day Mrs Bunce sends up a boiled egg, and nobody complains.`,
    win:() => `The barrel goes back unopened, and nine hundred pounds go to the George.

They poll in the rain: for yourself, seventeen; for Mr Bligh, fourteen. He shakes your hand upon the hustings, his uncle having gone home.

You are Member for Wyvern. The oysters reached the Castle on Friday; by which time, the groom says, they were no longer alive.`,
    beat:() => `The barrel goes back, and you lay out nine hundred pounds at the George.

You have thirteen votes, and Mr Bligh eighteen; for which he thanks the electors in four sentences, from a card, and it is the card he had in ’96.

On Sunday the Castle servants fill two pews. They have had the oysters.`,
    home:() => `“Take them back. My compliments.”

The groom answers that they will not keep as far as the Castle; and he leaves the barrel at your lodge, and drives off.

Mr Bligh is returned without your votes. As nobody will fetch the barrel, by Thursday the lodge-keeper is gone to his sister’s.`},
  1807:{ fee:120,
    mp:() => `Parliament is dissolved again, at six months old; the King having turned out his Ministers upon the question of the Catholic officers, and the cry being No Popery.

Though there is not a Papist in Wyvern, it is chalked upon the door of the George, and upon your own lodge gate.

${mpPast()} The electors, who were last paid in November, are very warm for the Church.`,
    out:() => `Parliament is dissolved again, at six months old; the King having turned out his Ministers, and the cry being No Popery.

Mr Fitzroy Bligh offers himself. ${mpPast()}

The Castle cart brings a ham, and a bundle of printed bills.

“BLIGH and the PROTESTANT CONSTITUTION. No POPE at WYVERN.”

The groom is to nail one upon your lodge gate, if you have no objection; and he has brought his own hammer.`,
    keep:'Vote for Fitzroy. Let him nail it up.', back:'Nail nothing and stay out of it.',
    hold:() => `It is seven hundred pounds, six months after the last; and Mr Tidmarsh counts it out himself, twice over.

You wear an orange cockade for the Protestant Constitution, and so does the Castle’s man; and the electors, crying No Popery for both, drink with both.

You hold the seat. The chalk remains upon the lodge gate until it rains.`,
    lose:() => `It is seven hundred pounds. The Castle’s bill, posted upon every door in Pig Lane, desires to know how ${inFull()} voted on the Catholic question.

You did not vote, being at Hatherley for the lambing.

There are thirteen for you, and eighteen against. The new Member is Lord Cullerne’s attorney, a Unitarian, who thanks the electors for having saved the Church.

${inTown() ? 'Upper Brook Street is kept; but Mrs Tamworth, whose letters from Henrietta have gone free under your hand since you were returned, is charged eightpence for the next.' : 'Henrietta sells the lease of Half Moon Street to a dentist.'}`,
    quit:() => `You write to the Mercury, that two contests in seven months are more than the estate of a private gentleman will bear; and the letter is printed between a stallion and a deserter.

At the Sessions dinner Lord Cullerne observes that Mr ${S.sur} has shown sense, and passes you the port with his own hand.`,
    vote:() => `“Nail it up.”

The bill is upon the gate by noon; and Lord Cullerne’s agent, who rides over to see that it hangs straight, takes your receipt, “for the hire of a gate”, for one hundred and twenty pounds.

Mr Bligh is returned, nobody standing against him, and no Pope appearing.

The ham is eaten by Whitsun, and the bill hangs until harvest; but the nail is there yet.`,
    win:() => `The ham and the bills go back; and you have your own printed, “${(S.sur || '').toUpperCase()} and the PROTESTANT CONSTITUTION”, at a cost, with the rest, of nine hundred pounds.

The electors, being unable to find any difference between the candidates, poll for the better beer; and the George has it by two.

You are Member for Wyvern. On Sunday ${F('gallDead') ? 'the Vicar' : 'Dr Gall'} preaches against the Bishop of Rome, having first bowed to the Hall pew.`,
    beat:() => `The ham goes back; and for nine hundred pounds your bills go up beside the Castle’s upon every door.

On the Tuesday night it is put about that in ’98 you dined with a priest at Reading. He was a French abbé, and there were nine others at the table.

You have twelve votes. Somebody has chalked a triple crown upon your ${keepsCarriage() ? 'carriage' : 'hall'} door; and although it is washed off, it shows when the sun is low.`,
    home:() => `“I nail my own gate.”

The groom puts up his hammer, but leaves the ham, saying that he was told nothing about the ham.

Mr Bligh is returned without your votes. ${hh(`You eat the ham. Henrietta observes that a ham is not a vote, and takes a second slice.`, `You eat the ham, and it lasts you and the Johns till Thursday.`)}`},
  1812:{ fee:150,
    mp:() => `Parliament is dissolved. Mr Perceval was shot dead in the lobby in May. ${(S.mpSince || 1796) <= 1811 ? 'You heard the pistol from the stairs.' : 'Lord Liverpool has the Treasury.'}

${mpPast()} Wheat is at ${wheatNow()} shillings; and the plot-holders, this time, do not ask for beer.

Lord Cullerne has had the Bell new painted, and there stands in the yard of it a baker’s cart with his crest upon the side.`,
    out:() => `Parliament is dissolved. Mr Perceval was shot dead in the lobby in May, and Lord Liverpool has the Treasury.

Mr Fitzroy Bligh, who is grown stout, and walks with a stick, offers himself for Wyvern. ${mpPast()}

The Castle cart is at the kitchen door with a Cheshire cheese of eighty pounds weight, and two men to lift it down.

“Lord Cullerne’s compliments, sir. His lordship says the times are too dear for turtle.”

Mrs Bunce measures it round with her apron string.`,
    keep:'Vote for Fitzroy and keep the cheese.', back:'Send the cheese back and stay out of it.',
    hold:() => `It is seven hundred pounds, of which one half, by the electors’ own desire, goes in bread.

You are returned; but there is no chairing, the six men declaring that they have not the legs for it this year, and taking five shillings apiece instead.

You walk round the market place upon your own feet, with your hat off.`,
    lose:() => `It is seven hundred pounds.

On the Monday a stranger comes down with two thousand. He has the contract for the army’s biscuit in Spain; and before the poll he buys five plots outright, pigs and all.

You are out by four. He is chaired, having first given the six men a guinea each not to drop him.

${inTown() ? 'Upper Brook Street is shut up at Christmas' : 'Half Moon Street is given up at Christmas'}. ${hh(`Henrietta says that London was always too far from the linen.`, `Henrietta writes that London was always too far from the Pump Room.`)}`,
    quit:() => `You tell the electors at the George that you will not offer yourself again, having spoken in the House twice.

They give you three cheers and a dinner; and you pay for the dinner.

On Monday there comes a note from the Castle, and a haunch with it: “Lord Cullerne is obliged to ${inFull()}.”`,
    vote:() => `“Thank his lordship.”

Mr Bligh is returned, and is helped up the steps of the hustings.

By the Thursday’s post his man of business writes from Lincoln’s Inn; and having mentioned three tenements at Wyvern, and begged the favour of a line to say that it is come safe, encloses a draft for a hundred and fifty pounds.

The cheese has a shelf to itself in the dairy, where the household eats at it until Lady Day, and the mice have the rind.`,
    win:() => `The cheese goes back upon the cart; and as bread is dear, nine hundred pounds go further in Pig Lane than they ever went before.

There are nineteen for you, and twelve for Mr Bligh. He cannot be chaired, and you are not, the six men being paid to stay at home.

You are Member for Wyvern, and take your seat in November; where the gentleman beside you asks whose son you are.`,
    beat:() => `The cheese goes back, and you lay out nine hundred pounds.

Upon the day of the poll the Castle gives a loaf and a pound of cheese to every man in Wyvern, elector or no; and it is the same cheese.

You have fourteen votes. You ride home past forty men eating upon the churchyard wall, several of whom take off their hats.`,
    home:() => `“My compliments. We make our own cheese.”

Two men lift it back, and Mr Bligh is returned without your votes.

At dinner Mrs Bunce brings up the Hatherley cheese, of the bigness of a hat; sets it in the middle of the table; and waits.`}
};
const pollYear = () => Math.max(1802, ...Object.keys(POLLS).map(Number).filter(y => y <= S.year));   // a paper put off a year keeps the poll nearest before it
const poll = () => POLLS[pollYear()];

ev({ id:'election', fixed:['1802-2','1806-2','1807-1','1812-3'], title:'The Writ for Wyvern',
  cut:() => 'election-' + pollYear() + (F('mp') ? '-member' : ''),
  text:() => (F('mp') ? poll().mp() : poll().out()).replace(/\n\n\n+/g, '\n\n').replace(/ +\n/g, '\n'),
  choices:[
    {t:'Fight the seat.', note:'£700', if:() => F('mp'), go:() => { add({money:-700});
      if (electionWin() || chance(0.3)) { add({standing:4}); S.mpWins = (S.mpWins || 1) + 1; return poll().hold(); }
      unseated(); add({standing:-6});
      return poll().lose(); }},
    {t:'Give up the seat and save the money.', if:() => F('mp'), go:() => { unseated(); add({standing:-3, family:1}); reg('cullerne',2,'You gave him back the seat for Wyvern');
      return poll().quit(); }},
    {t:() => poll().keep, note:() => '+' + fmt(poll().fee), if:() => !F('mp'), go:() => { fl('cullerneMan'); add({standing:2, money:poll().fee}); reg('cullerne',2,'You gave Fitzroy your three votes');
      return poll().vote(); }},
    {t:'Stand against him.', note:'£900', if:() => !F('mp'), go:() => { add({money:-900});
      if (electionWin()) { seated(); add({standing:10}); reg('cullerne',-3,'You took a seat at Wyvern from his nephew');
        return poll().win(); }
      S.mpBeat = S.year; add({standing:-4}); reg('cullerne',-4,'You stood against his nephew and lost');
      return poll().beat(); }},
    {t:() => poll().back, if:() => !F('mp'), go:() => { add({goodwill:1}); reg('cullerne',-2);
      return poll().home(); }}
  ]});

ev({ id:'clarke', fixed:'1809-0', cond:() => E() === 'army' && !F('edmundDead'), title:'Mrs Clarke’s Tariff',
  text:() => `Edmund is home from Corunna, a captain, in a coat that hangs off him.

At breakfast he reads aloud from the Parliamentary report. Mrs Mary Anne Clarke, lately under the protection of the Duke of York, is at the bar of the House, where it has come out that she sold commissions in the army, and kept the list of names pinned to her bed curtain.

By the same post there is a letter for you, from a Mr Dawlish, of Craven Street.

“Sir, The regular channels being at present somewhat crowded, I am in a position to obtain for Captain ${eSur()} a Majority in the 52nd. Nine hundred pounds. The matter would be private.”

Edmund is still reading, and has not seen it.`,
  choices:[
    {t:'Pay Dawlish his nine hundred.', note:'£900', go:() => { fl('major'); add({money:-900}); reg('edmund',1);
      if (chance(0.35)) { add({standing:-6}); return `You send Dawlish a draft for nine hundred pounds; and within the month the Gazette has it: “Captain ${eSur()} to be Major.”

In April Dawlish is taken up for fraud, and his ledger is read out at Bow Street; where your name is found upon the fourth page, between a bishop’s nephew and a wine merchant.

Edmund keeps the rank. A cutting from the Morning Chronicle comes by post from the Castle, without a note.`; }
      return `You send Dawlish a draft for nine hundred pounds; and within the month the Gazette has it: “52nd Foot. Captain ${eSur()} to be Major.”

Edmund reads the line at breakfast, and reads it again. He asks you nothing; but he gets up, and goes out to the stables, and is there until dinner.`; }},
    {t:'Burn the letter. He shall rise by merit or not at all.', go:() => { add({standing:1}); reg('edmund',chance(0.5) ? 1 : -1);
      return `You put it on the fire; and then you tell him.

“Quite right, sir.”

He butters his toast. “Harry Tamworth got his for seven hundred.”

He sails for Lisbon a captain. ${hh(`Henrietta has packed him four new shirts and a cheese.`, `Four new shirts and a cheese go after him from Gay Street.`)}`; }},
    {t:'Send the letter to the Horse Guards.', go:() => { add({standing:3}); reg('edmund',-1,'Thinks you made him conspicuous at the Horse Guards');
      return `You enclose Dawlish’s letter to the office of the Commander-in-Chief; from which a colonel thanks you in six lines, and Dawlish is arrested on the Tuesday.

Edmund’s next letter from the regiment is a short one. They have a new name for him in the mess, and he does not tell you what; but Harry Tamworth tells his sister. ${hh(`She tells Henrietta.`, `She writes it to Henrietta at Bath.`)}`; }}
  ]});

ev({ id:'jubilee', fixed:'1809-3', title:'Fifty Years a King',
  text:() => `Upon the twenty-fifth of October the King, who is blind, and of whose blindness the London papers say nothing, enters the fiftieth year of his reign; and as it has been settled, nobody can say by whom, that a loyal parish is one which roasts an ox, Newbury has bought one, and Wyvern two.

The churchwardens are in your hall with their hats in their hands. They have brought the smith, who is to make the spit; and old Dewey, who as a boy saw the ox roasted for the Coronation, and who has come to say that it was raw.

“Wyvern has two, sir,” says the senior churchwarden.

“Wyvern has eleven hundred souls. We have six hundred.”

“Yes, sir. But they have two.”`,
  choices:[
    {t:() => `Roast an ox on ${ground()}.`, note:'£80', go:() => { add({money:-80, goodwill:8});
      return `You give the ox, which with the beer comes to eighty pounds; and it goes upon the smith’s spit at four in the morning, with six men to turn, eleven to advise, and every dog in the parish seated round it in a ring.

It is the fashion of this Jubilee, in every town that has a mayor, for the gentlemen to carve and carry while the poor sit; so that two o’clock finds you at the head of the trestles in one of Mrs Bunce’s aprons, with Mr Hartopp beside you measuring out the gravy, and four hundred plates coming up the table. The ox is black without and red at the bone. The smith, whose turn comes about the three hundredth, looks at what you have put upon his plate, and then, with great civility, at the knife.

“Across the grain, sir. Give un here.”

He carves the rest, and you carry; old Mrs Lovegrove, who has not been waited upon since her wedding, sends you back twice for mustard; and after the bonfire comes the fiddler, and after the fiddler two of the Dances fight behind the cart shed.`; }},
    {t:'Give a dinner to the county instead.', note:'£130', go:() => { add({money:-130, standing:5, goodwill:-2}); reg('cullerne',1);
      return `Forty of the county sit down in the long gallery, at a cost of a hundred and thirty pounds.

Kitty’s old drawing master has painted the King upon a bed sheet, and hung him at the end of the room with lamps behind; where His Majesty has the appearance of looking through a hedge.

There are nineteen toasts. Lord Cullerne proposes the eleventh, and stays for the rest.

The kitchen windows being open, the smell goes down to the village; and at the Bell they drink the King’s health once, in small beer.`; }},
    {t:'Release the parish debtors from Wyvern lock-up, as the King asks.', note:'£45', go:() => { add({money:-45, goodwill:5, standing:2});
      return `It is what the King’s own proclamation asks. You go to the lock-up at Wyvern with forty-five pounds, and the gaoler opens his book.

There are seven debtors. One of them is the baker of Hatherley, who owed four pounds, who has been eleven months inside, and whom it has cost the parish nine pounds to keep there.

He walks home by the turnpike, and is the whole afternoon about it; for he stops at every gate, and looks into the field.`; }}
  ]});

const luddHas = () => !!F('thresher') && !(vent('thresher') && vent('thresher').ended);
ev({ id:'ludd', fixed:'1812-1', title:'A Letter Signed by General Ludd',
  text:() => `Wheat is at a hundred and twenty-six shillings, and nobody living has seen it dearer.

There is a paper under the door of the estate office. It is a leaf torn out of a hymn book, with Hymn 40 upon one side of it; and the other side is written over in capitals.

“SIR. ${luddHas() ? 'YOU HAVE SET UP A THRASHING MACHINE IN THE GRATE BARN.' : 'YOU WAS SEEN AT MR HARTOPS LOOKING AT HIS THRASHING MACHINE AND HAVE SENT FOR THE SAME.'} IT DOES IN A WEEK WHAT 12 MEN DOES ALL WINTER WITH FLAILS. WE HAVE NO OTHER WINTER WORK. WE ARE NOT JACKOBINS WE ARE ONELY HUNGRY. WE WILL HAVE OUR BREAD OR WE WILL HAVE YOUR BARN. GENL LUDD.”

You know the hand; for Jem Pryor makes his G backwards.`,
  choices:[
    {t:() => luddHas() ? 'Take the machine down.' : 'Cancel the order.', go:() => { const had = luddHas(); if (had) { if (live('thresher')) stopVenture('thresher', 'Taken down'); } if (F('thresher')) fl('thresher', false); add({goodwill:7, standing:-1}); reg('hartopp',-2,'Thinks you surrendered to a hymn book'); reg('pryor',2,'You gave up the threshing machine');
      return `${had ? 'The machine is unbolted, and carted to Newbury to be sold.' : 'You write to the maker, and cancel the order.'}

All that winter there are twelve flails going in the great barn, and you can hear them from the library.

Hartopp rides over to tell you that you have put farming back thirty years; and he does not get down from his horse to say it.

On Sunday the hymn book in the third pew has a leaf pasted back into it.`; }},
    {t:'Keep the machine and set a guard on the barn.', note:'£60', go:() => { if (!luddHas()) { fl('thresher'); } add({money:-60, goodwill:-10, standing:2}); reg('pryor',-2,'You set a guard over the machine'); if (S.seen.rickFire === undefined && !S.queue.some(x => x.id === 'rickFire')) later('rickFire', 2);
      return `Mudge sits up in the great barn with two men from Wyvern, two blunderbusses and a dog, at sixty pounds for the winter.

The machine threshes forty quarters in a day, and may be heard at the church.

In the cottages twelve flails hang upon their nails; and at the corner by the Bell, from morning till dark, twelve men stand with their hands in their pockets, and watch the barn.`; }},
    {t:'Keep the machine, and keep the twelve men on at winter wages.', note:'£180', go:() => { if (!luddHas()) { fl('thresher'); } add({money:-180, goodwill:4}); reg('hartopp',1); reg('pryor',1);
      return `The machine threshes; and you keep the twelve men on at winter wages, at a cost of a hundred and eighty pounds.

They hedge; they ditch; and they mend the Kintbury road, where there have been two ruts and a pond ever since your uncle was a boy.

Hartopp calls it “sentimental arithmetic”. On Sunday Jem Pryor is in church, sharing a hymn book with the wheelwright; and they sing Number 40.`; }}
  ]});

ev({ id:'bumper', fixed:'1813-2', title:'A Harvest Too Good',
  text:() => `The wheat upon ${farm('longbarrow') ? 'Long Barrow' : 'the home farm'} stands as high as a man’s chest; and as it is the same upon every farm in the county, and, by the Mercury’s account, in every county in England, the quarter which fetched a hundred and twenty-six shillings last year fetched ninety this week at Newbury, and will fetch less the next.

Your tenants took their leases at the high price. At the audit dinner they eat their beef in silence, while ${auditTenant().n} works something out upon the cloth with the handle of ${auditTenant().his} fork.`,
  choices:[
    {t:'Tell them now that you will look at the rents if prices keep falling.', go:() => { fl('abatePromised'); add({goodwill:6});
      return `You get up before the cheese.

“If the price goes on falling, I will look at the rents.”

You name no figure; but eleven men have heard you say it, with a round of beef upon the table, and ${auditTenant().n} lays down ${auditTenant().his} fork and asks for the mustard.`; }},
    {t:'Say nothing. A lease is a lease.', go:() => { add({goodwill:-3});
      return `You carve; you pass the mustard; and you talk of the weather.

They carry the heaviest harvest of their lives, and sell it for less than the worst.

At Michaelmas they pay to the shilling. Each man counts his rent down upon the table, and then sits back, and looks at you, until the next man has counted his.`; }}
  ]});

ev({ id:'peace', fixed:'1814-1', title:'The Sovereigns in London',
  text:() => `Bonaparte has abdicated; and they have given him Elba, an island of about the bigness of the hundred of Kintbury.

The Emperor of Russia is in London, and the King of Prussia; and so is Marshal Blücher, who is seventy-one, and whose carriage, the Mercury says, is stopped in the streets by women desiring to kiss him.

${hh(`Henrietta has had a letter. “The Tamworths have taken a house in Brook Street for the summer.”

${held('townhouse') ? 'She leaves it by your plate, under the key of the house in Upper Brook Street.' : 'She leaves it by your plate.'}`, `Henrietta writes from Gay Street. “The Tamworths have taken a house in Brook Street for the summer.”

${held('townhouse') ? 'There is nothing else in the cover but the key of the house in Upper Brook Street.' : 'There is nothing else in the letter.'}`)}`,
  choices:[
    {t:() => held('townhouse') ? 'Open the house in Upper Brook Street for the celebrations.' : 'Take a house in town for the celebrations.', note:() => held('townhouse') ? '£150' : '£600', go:() => { const own = held('townhouse'); add({money:own ? -150 : -600, standing:5, family:7}); reg('henrietta',2);
      return `${own ? hh(`The house in Upper Brook Street is opened in June, and the covers are taken off the chairs; and as there is no rent to find, the hundred and fifty pounds go in job horses, in wax candles, and in a transparency of Britannia for the drawing-room window, which Henrietta orders upon learning that the Tamworths, upon the other side of the Square, have a Wellington.`, `The house in Upper Brook Street is opened in June, and Henrietta comes up to it from Bath with five trunks; and as there is no rent to find, the hundred and fifty pounds go in job horses, in wax candles, and in a transparency of Britannia for the drawing-room window, the Tamworths, upon the other side of the Square, having a Wellington.`) : hh(`A house in Clarges Street, until August, is six hundred pounds.`, `A house in Clarges Street, until August, is six hundred pounds; and Henrietta comes up to it from Bath with five trunks.`)}

You see the Tsar at the Opera, and the King of Prussia at a window in St James’s; and in Piccadilly you see the crowd take the horses out of Blücher’s carriage, and draw it to Carlton House by hand.

On the first of August there are fireworks in the Park, where a Chinese pagoda upon the canal takes fire and falls in. Henrietta has your arm, and does not let go of it the whole evening.`; }},
    {t:() => `Feast the village on ${ground()}.`, note:'£70', go:() => { add({money:-70, goodwill:6});
      return `There are trestles upon ${ground()}, and four hundred sit down to beef and plum pudding, at a cost of seventy pounds.

At dusk they burn Bonaparte, who is made of straw and an old coat of Mudge’s, and stuffed with squibs; so that he burns for ten minutes, and goes off at the end.

One of the small Dances looks on with her thumb in her mouth. “Who will come for us now?” she asks; and nobody is able to tell her.`; }},
    {t:'Stay home. It will not last.', go:() => { add({family:-4}); reg('henrietta',-1);
      return `${hh(`“We stay at home. He will be back within the year.”

“You are impossible,” says Henrietta.

She does not speak of London again; but she reads the Tamworths’ letters upstairs.`, `You write to Gay Street. “We stay where we are. He will be back within the year.”

“You are impossible,” Henrietta writes.

She does not write of London again; and the Tamworths’ letters are no longer sent on.`)}`; }}
  ]});

ev({ id:'abatement', fixed:'1814-2', title:'Sunday Coats',
  text:() => { meet('thorne'); const mrsT = (tenantOf('longbarrow') || {}).tenant === 'Mrs Thorne', a = auditTenant();
    return `Your tenants are in the hall. They have come up in a body, upon a Wednesday, and every one of them is in Sunday clothes.

${mrsT ? 'Mrs Thorne' : a.full} has a paper in ${mrsT ? 'her' : a.his} hand, being the one among them who can add.

“Wheat was above a hundred when we signed, sir. It was seventy-four on Thursday. At seventy-four, half of us are sold up by Lady Day.”${F('abatePromised') ? ' The paper is turned over. “You said at the audit dinner that you would look at the rents. We have come so that you can look.”' : ''}

“What do you ask?”

“One fifth off, sir.”`; },
  choices:[
    {t:'Grant the fifth.', go:() => { fl('abated'); S.rentAdj *= 0.8; add({goodwill:11, standing:-1}); reg('thorne',2,'You took a fifth off the rents in the bad year');
      return `“One fifth. From Michaelmas.”

The hall lets out its breath. It will cost you a fifth part of the rental.

In the spring the bailiffs come through the county with their carts. They sell up three farms at Kintbury, and five at Inkpen; and when they come to the Hatherley turning, they pass it.`; }},
    {t:'Grant a tenth, and let the Michaelmas arrears stand over.', go:() => { fl('abatedHalf'); S.rentAdj *= 0.9; add({goodwill: F('abatePromised') ? 2 : 5}); reg('thorne',1);
      return `“One tenth. The Michaelmas arrears may stand over till next year.”

They thank you, and go down the drive in a body; and from the steps you can hear them, as far as the lodge, working the sum again with the other tenth in it.`; }},
    {t:'Refuse. They signed.', go:() => { add({goodwill: F('abatePromised') ? -16 : -11, standing:1}); S.rentAdj *= 0.93; reg('thorne',-2,'You refused the tenants in the fall of 1814'); reg('cullerne',1);
      return `“You signed.”

They put on their hats in the hall.

By Christmas two farms are empty. One of the men went off in the night, leaving the key upon a nail, and beside the key a note of what he owed, made out to the farthing, with no money to it.

In June the thistles upon his land run to seed, and blow across the lane into Dewey’s wheat.`; }}
  ]});

ev({ id:'cornLaw', fixed:'1815-0', title:'The Corn Bill',
  text:() => `The bill is a short one: no foreign wheat is to be landed in England until English wheat shall reach eighty shillings the quarter.

Lord Cullerne has called it the wisest measure since Magna Carta; and he said so at Quarter Sessions, standing.

By the London papers, which come down upon the mail, a crowd has broken the windows of every Member thought to favour it, and there are soldiers about the House of Commons with fixed bayonets.

${F('mp') ? 'The division is on Friday, and you have a vote.' : 'Two petitions lie upon a table at the George in Wyvern, one for the bill and one against it; and beside each there is a pen.'}`,
  choices:[
    {t:() => F('mp') ? 'Vote for the bill.' : 'Sign for the bill.', go:() => { fl('cornFor'); add({standing:3, goodwill:-7}); reg('cullerne',2,'You stood with the land on the Corn Bill'); reg('pryor',-1);
      return F('mp') ? `You vote with the Ayes.

You leave the House between two lines of Life Guards. In the crowd beyond them a man is holding up a loaf upon a pole, hung with black crape; and as you pass, he turns the pole to follow you.

${inTown() ? 'That night every window of the house in Upper Brook Street is broken, and in the morning the glazier sends in his bill.' : 'That night every window of the house in Half Moon Street is broken, and in the morning the landlord sends in the glazier’s bill.'}` : `You sign for the bill, your name standing third, below Lord Cullerne’s and Mr Tamworth’s.

The bill passes; and bread in Hatherley continues dear.

Somebody copies out the names, and nails the copy up in Wyvern market place. On Sunday Jem Pryor does not touch his hat.`; }},
    {t:() => F('mp') ? 'Vote against it.' : 'Sign against it.', go:() => { fl('cornAgainst'); add({standing:-3, goodwill:7}); reg('cullerne',-3,'You went against the land on the Corn Bill'); reg('pryor',1);
      return F('mp') ? `You vote with the Noes, of whom there are seventy-seven, the rest sitting for Manchester, Leeds and the like. One of them asks what it is that you make; and when you tell him that you grow wheat, he begs you will say it again.

The bill passes.

Lord Cullerne is in the lobby. You bow; and he looks at the wall behind your head until you have gone by.` : `You sign against the bill. Yours is the only name upon the sheet with “${styleAfter()}” after it; the name above being a baker’s, and the name below a staymaker’s.

The bill passes.

At the Castle they have a new name for you. ${hh(`Mrs Tamworth lets it out to Henrietta.`, `Mrs Tamworth lets it out in a letter to Gay Street.`)} “The Loaf.”`; }},
    {t:() => F('mp') ? 'Be unavoidably detained in the country.' : 'Sign neither.', go:() => { add({standing:-1});
      return F('mp') ? `On Friday you are at Hatherley, looking at a drain; and the bill passes.` : `You ride past the George on market day without going in; and the bill passes.`; }}
  ]});

ev({ id:'waterloo', fixed:'1815-1', title:'The Gazette Extraordinary',
  /* The officer's breakfast (waterloo1815, in hazards.js) is read before this in the same quarter: where it has been, the Gazette takes up from it, and the news is not brought twice. */
  text:() => `${S.seen.waterloo1815 !== undefined ? `The Captain was as good as his word. He went through Wyvern ${S.flags.waterloo === 'known' || S.flags.waterloo === 'bought' ? 'a little after noon' : 'that morning'}, standing up in his chaise; ${S.flags.waterloo === 'bells' ? 'the ringers there, who had heard Hatherley an hour before him, were at their ropes already' : 'the ringers ran to the tower'}; and the bells of that town, which were hung in the year of Blenheim, have been rung since until the tenor is cracked.

It is Saturday before the Gazette Extraordinary itself comes down, by the mail, with laurel round the coachman’s hat, and the guard holding up the sheet at every door. The Duke’s despatch has the first page; and the killed and wounded, in small type, fill nine columns after it.` : `It is the twenty-second of June when a post-chaise and four comes up the Bath road with a man standing in it, shouting: a battle near Brussels; three days of it; and the French army destroyed.

Wyvern rings its bells until the tenor cracks.

The Gazette follows two days after, with the killed and wounded filling nine columns of small type.`}${E() === 'army' && !F('edmundDead') ? `

The 52nd was in the line. ${hh(`Henrietta met the post-boy at the gate; and she is standing in the hall with the paper in both hands, unopened, and holding it out to you.`, `Under your own Gazette lies a second packet, come by express from Gay Street. It is Henrietta’s copy; and she has not broken the wrapper.`)}` : ''}`,
  choices:[
    {t:'Read the lists.', if:() => E() === 'army' && !F('edmundDead'), go:() => {
      const r = Math.random();
      if (r < 0.2) { fl('edmundDead'); fl('edmundFate','killed at Waterloo'); add({family:-25, standing:4}); reg('henrietta',-1);
        return `You find the 52nd, and go down the column with your finger.

“Killed. ${F('major') ? 'Major' : 'Captain'} ${eSur()}.”

The colonel writes in July. It was in the last half-hour, when the regiment wheeled out of the line upon the flank of the Guard. “He can have felt nothing.”

In August there comes a box: his sword; his watch; eleven shillings; and a letter which begins “My dear Mother”, and stops after six lines.

${hh(`Henrietta gives her coloured gowns to the maids.`, `At Gay Street Henrietta gives her coloured gowns to the maid.`)}`; }
      if (r < 0.6) { fl('edmundFate','lost an arm at Waterloo'); add({family:6, standing:4}); reg('edmund',1);
        return `You find the 52nd, and go down the column with your finger.

“Wounded, severely. ${F('major') ? 'Major' : 'Captain'} ${eSur()}.”

Six weeks afterwards he gets down from the Bath coach, with his left sleeve pinned across his breast. ${hh(`He puts his one arm about his mother.`, `His mother gets down after him.`)}

At dinner he tells it. “A farmyard. The surgeon was very quick. Afterwards he asked if I wanted it. I could not think what for.”

Henrietta cuts up his meat; and he lets her.`; }
      fl('edmundFate','came through Waterloo without a scratch'); add({family:10, standing:4}); reg('edmund',1);
      return `You find the 52nd, and go down the column with your finger; and then a second time, and a third. He is not in it.

${hh(`Henrietta sits down upon the hall floor.`, `You send a groom to Bath with one line, and he is there by dark.`)}

His letter comes nine days after. “Two horses killed under me and a ball through my hat. I am perfectly well. Pray send a hat.”`; }},
    {t:() => S.flags.waterloo === 'bells' ? `Pay the ringers for Thursday, and broach a hogshead on ${ground()}.` : S.seen.waterloo1815 !== undefined ? `Have Hatherley bells rung with Wyvern’s, and broach a hogshead on ${ground()}.` : `Ring the bells and broach a hogshead on ${ground()}.`, note:'£50', if:() => !(E() === 'army' && !F('edmundDead')), go:() => { add({money:-50, goodwill:5, standing:1});
      return `You have a hogshead rolled out upon ${ground()}, at fifty pounds for that and the ringers; and by dusk it is empty.

Two old soldiers are carried round ${ground()} in kitchen chairs, of whom one left a leg at Alexandria, and the other at Talavera; and they dispute the whole way which was the worse place to leave it.

As the war began before the greater part of these children were born, a boy asks his father what the soldiers will do tomorrow.`; }},
    {t:'Open a subscription for the widows.', note:'£100', if:() => !(E() === 'army' && !F('edmundDead')), go:() => { add({money:-100, standing:4, goodwill:2});
      return `You open a book at the vestry for the widows of Waterloo, and put yourself down for a hundred pounds.

Hatherley adds forty-one pounds, four shillings and threepence, the most of it in coppers; and Sukey Pryor brings sixpence in a dock leaf.

Three men of Hatherley were in the battle. Two come home.`; }}
  ]});
