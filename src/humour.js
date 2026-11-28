/* Papers for the occasions on which the ranks sat down together, and for foreign things come into the parish.
   Wandering papers, each tied to its season. The smith has no name anywhere in the game, and has none here. */

/* Where Hatherley plays: upon the Down, until two acres by the pond are levelled for it (common.js). */
const pitch = () => F('cricket') ? 'the new ground' : 'the Down';
ev({ id:'cricket', from:1796, to:1814, weight:3, cond:() => S.season === 1, who:() => null, title:'Eleven of Hatherley',
  text:() => `There is to be a match upon ${pitch()} on Monday, eleven of Hatherley against eleven of Wyvern, for a barrel of the Bell’s strong beer and the right to mention it for a twelvemonth; and on Saturday evening the smith, who has been captain of Hatherley since your uncle’s time, walks up to the Hall in his Sunday coat.

He is a man short, the wheelwright having put an adze into his own foot.

“I’d thought of you, sir.”

“I have not held a bat since I was at school.”

“No, sir. I’d thought of you for long stop.”

Wyvern, it appears, will have Lord Cullerne, who has gone in first for them these thirty years, the bats being his; and with him his new under-gardener, a man fetched out of Hampshire at Lady Day, who has not yet been seen with a spade.`,
  choices:[
    {t:'Play, and stand where the smith puts you.', go:() => { add({goodwill:5, standing:-1});
      return `You are put at long stop, which is behind the wicket-keeper, to run after whatever he lets by; and you are to go in tenth.

For five hours you do as the smith bids you. “Squarer, sir.” “Not there, sir.” “Wake up, sir, if you please.” Lord Cullerne, in a white beaver hat, has made eleven notches when your own cowman bowls him; upon which his lordship walks down the pitch, and puts a shilling into the cowman’s hand.

“Damn good ball. Don’t do it again.”

Hatherley wants four to win when you go in, with the smith at the other end. The first ball you do not see. The second strikes you upon the shin, and runs away down the hill among the sheep; and the smith, who has run three before you have set out, is heard as far as the church desiring you to come on.

The barrel goes down to the Bell upon a hurdle, with the cowman sitting on it. You are not suffered to pay for anything that night; and until Michaelmas, when he thinks you cannot hear him, the cowman calls you Long Stop.`; }},
    {t:() => 'Play, and take the captaincy, ' + pitch() + ' being yours.', go:() => { add({goodwill:-1, standing:-1});
      return `The smith hears you out, and agrees that ${pitch()} is yours.

You place the field by a diagram in the Sporting Magazine; you go in first; and the under-gardener’s second ball, which you are still looking for, takes your middle stump out of the ground and lays it at the feet of the parish clerk. Wyvern wins by sixty notches.

Nobody says a word of it. The smith himself brings you your coat, and holds it for you; and at the Bell, when Wyvern has done cheering, he stands up and gives your health, “as the gentleman that found us the ground.”`; }},
    {t:'Find the dinner and the tent, and sit by the scorer.', note:'£12', go:() => { add({money:-12, goodwill:3}); reg('cullerne',1);
      return `Mrs Bunce sends ${F('cricket') ? 'down to the new ground' : 'up to the Down'} two rounds of cold beef, nine pies, and a cheese, which with the tent and the ale come to twelve pounds; and you sit in the mouth of it beside the parish clerk, who keeps the score as it has always been kept in Hatherley, by cutting a notch for every run upon a hazel stick.

Wyvern keeps a stick also. At six o’clock, the last man being out, Hatherley’s stick makes Hatherley the winner by two, and Wyvern’s makes Wyvern the winner by three; and as there is a magistrate upon the ground, both sticks are laid before you upon Mrs Bunce’s tablecloth, among the crumbs.

You find for Hatherley. Lord Cullerne says that he never knew a bench go otherwise, and sends for the barrel to be broached where it stands.`; }}
  ]});

ev({ id:'harvestHome', from:1796, to:1814, weight:3, cond:() => S.season === 2, who:() => null, title:'The Last Load',
  text:() => `The last load comes down from the home farm at six in the evening, with a green bough at each corner of the wagon, the smallest of the Dances upon the fore-horse, and every reaper in the parish walking behind and crying “Harvest home!” under the windows of the Hall.

There is supper tonight in the barn, as there has been in every year since the barn was built: boiled beef, plum pudding, and the strong beer that was brewed in March. By the custom of that table your carter takes the foot of it; and the master, if he comes, takes the head, eats what is set before him, and sings when he is called upon.

Hartopp gives his men half a crown apiece in place of their supper, and maintains that they like it better.

“They tell me so,” he says.`,
  choices:[
    {t:'Go down, and take the head of the table.', note:'£15', go:() => { add({money:-15, goodwill:6});
      return `The supper comes to fifteen pounds; and you sit at the head of it between the carter’s wife and the shepherd, with a pewter plate before you, and a horn mug which is never suffered to stand empty.

When the pudding is done the carter beats upon the board with the handle of his knife. They sing your health, the whole barn standing, to the tune their grandfathers had; and then the knife comes down again.

“Master’s song.”

There is no appeal from it. You stand up, and give them as much as you can recollect of “The Roast Beef of Old England”, which is one verse and the half of another; whereupon the shepherd, without rising, supplies the remainder, and the barn takes the chorus away from the pair of you.

At eleven the fiddler begins. You walk home across the yard a little after one, having danced with the dairymaid, with the carter’s wife, and, by some mistake in the figure, with the carter.`; }},
    {t:'Send down the beef and the beer, and dine at the Hall.', note:'£15', go:() => { add({money:-15, goodwill:2});
      return `The beef goes down, and the beer after it, to the amount of fifteen pounds; and you dine at the Hall as upon other days.

At nine they sing your health, which you hear from the library with the window open. You hear the knife upon the board, and the carter’s voice; and then a silence of some length, in which the barn waits for a song from the head of the table.

It is the shepherd who gives it at last. The carter sends up his duty in the morning, and the half of a plum pudding, tied in the cloth.`; }},
    {t:'Do as Hartopp does: half a crown a man, and no supper.', note:'£6', go:() => { add({money:-6, goodwill:-4}); reg('hartopp',1);
      return `Forty-eight men have half a crown apiece at the door of the estate office, which comes to six pounds; and every one of them thanks you for it.

“Better, is it not?” you ask the carter.

“’Tis money, sir.”

The barn is dark that night. But there is a light until two at the Bell, where forty-eight half-crowns are understood to have gone in at the door; and in the morning the carter’s wife, who had looked for pudding, brings him to the stable herself.`; }}
  ]});

ev({ id:'twelfthNight', from:1796, to:1814, weight:3, cond:() => S.season === 3, who:() => null, title:'King of the Bean',
  text:() => `It is Twelfth Night, when by a custom older than the house the servants’ hall has a fiddler, a bowl of punch, and a cake with a bean baked in it; and when the family, if it chooses to come down, comes down upon the hall’s terms. Whoever finds the bean is king until midnight, and may give one order to anybody in the room.

The first dance has always been the master’s and the cook’s. Your uncle went down every year of his life, and it is said in the kitchen that Mrs Bunce had three pair of slippers out of him.

The elder John is at the book-room door, in his own coat.

“The hall’s duty, sir, and they are ready when it suits.”`,
  choices:[
    {t:'Go down, and lead off with Mrs Bunce.', go:() => { add({goodwill:3, family:3});
      return `You hand Mrs Bunce to the top of the set. She is in black silk, and says nothing whatever; but she goes down the middle and up again like a ship of the line, and at the turn it is you who are turned.

Henrietta has the elder John, who dances with his eyes fixed upon the wall above her head, and counts.

The bean is found by the scullery maid, a child of thirteen from Kintbury, who is lifted upon a chair in a paper crown, and required to give her order. She looks a great while round the room, and at last points at you.

“Him to fetch the coals.”

You fetch them. The hall is of opinion, when you set down the scuttle, that you have not brought enough; and you are sent again.`; }},
    {t:'Send down five guineas for the punch, and keep upstairs.', note:'5 guineas', go:() => { add({money:-5, goodwill:1});
      return `Five guineas go down by John, and thanks come up by him.

You sit over the fire with a book. The fiddle may be heard through two floors; and towards eleven there is a noise of chairs, and a cheering, by which you understand that somebody is king.

At breakfast Mrs Bunce’s slippers are standing outside the kitchen door, very much trodden; and it comes out by degrees, from one John and the other, that she opened the dance with the gardener.`; }},
    {t:'Go down; but have the bean left out of the cake.', go:() => { add({goodwill:-2, family:-1});
      return `The cake goes into the oven without its bean, by your order; and you go down, lead off with Mrs Bunce, and are civil to everybody.

At eleven it is cut. Fourteen persons eat it to the last crumb, each of them looking into his slice; and when the plates are empty the elder John observes, to the fiddler, that it is the first Twelfth Night at Hatherley without a king since Oliver Cromwell’s time.

Mrs Bunce makes the rolls next morning as usual. The bean is in yours; and you find it with a tooth.`; }}
  ]});

ev({ id:'imageBoy', from:1803, to:1813, weight:2, who:() => null, title:'Images, Very Cheap',
  text:() => `A boy of about fifteen has come over the bridge with a board upon his head, and upon the board, in plaster of Paris, eleven busts, two parrots, and a cat that nods. He is from Lucca. He has walked from London with thirty words of English, of which “very cheap” makes two; and he has set his board down upon the mounting-block before the Bell.

The parrots sell. So does the cat, to the smith, for his youngest.

Six of the busts are the King, at ninepence. The other five have a cocked hat, a Roman nose, and one hand inside the waistcoat; and the constable, who has seen the prints in the window at Wyvern, has the boy by the collar.

“Bonaparte, sir. Five of him. In Hatherley.”

“Is a general,” says the boy. “Any general. Sixpence.”`,
  choices:[
    {t:'Buy the five, and let the boy go.', note:'half a crown', go:() => { add({goodwill:2, family:1});
      return `You give half a crown for the five, and a shilling over for the collar.

Four of them are set along the kitchen-garden wall; where on Saturday the gardener’s boy, the younger John, and yourself fire at them with your uncle’s fowling-piece, at a penny a shot for the Patriotic Fund, and raise one shilling and fivepence before the last nose is gone.

The fifth cannot be found. It is discovered upon Monday in the still-room, where Mrs Bunce keeps her thimble in his hat.`; }},
    {t:'Have the constable break them on the green.', go:() => { add({goodwill:1, standing:1});
      return `The constable carries the five out upon ${ground()}, and breaks them one after another with his staff, to great applause; and the boy, having watched the first of them go, takes off his cap and carries it round.

He gets fourpence, and a pie from the Bell.

Upon the Thursday he is seen at Wyvern market with a fresh board, on which there are nine Bonapartes and no King; and he has set it down, the market observes, next to the constable’s door.`; }},
    {t:'Commit him as an alien without a pass.', go:() => { add({goodwill:-1});
      return `He lies two nights in the lock-up at Wyvern. On the third morning the gaoler’s wife, who has had the feeding of him, brings him before you herself, washed, and in a clean shirt of the gaoler’s; and she lays upon your table a small bust, which he has made in the cell out of his bread.

It wears no hat. It has your nose, and a better chin than yours.

You discharge him, with a shilling. The bust stands upon the chimney-piece of the justice room until it is as hard as the plaster; and whenever there is a poaching case, Mudge turns it to the wall.`; }}
  ]});
