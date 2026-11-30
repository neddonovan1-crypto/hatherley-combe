/* The sick room (Ned, 30 Nov 2026: "a few random medical/illness papers", and no more crowding of the quarter).
   Nothing here adds a paper to the roll but one. Kitty's decline goes into her own pool, and Mr Jessop's account into Henrietta's, where they are
   drawn in place of another piece and not beside it. The rest is a single wandering paper, 'sick', which keeps four pieces, none of them read twice in a life, comes round once in
   four years at the soonest, ranks with the county's colour, and is of the household's theme, so that keeping at home may bring it (pacing.js).
   What was here already and is left alone: Henrietta's three complaints (bath), the left foot (tGout), the cow-pox (vaccine), Edmund's wounds.
   Mr Jessop is the apothecary of Wyvern and Mr Ferris the surgeon from Newbury, as elsewhere. Mrs Bunce does not speak. The smith has no name.
   True to the time: an apothecary charged for his physic and not for his coming; Dr James's Powder at 2s. 9d. the packet; the tooth-key;
   asses' milk for a decline; The Children of the Abbey (1796); the influenza of the spring of 1803. */

KITTY.push(
  {id:'kitty-decline', kind:'matter', ta:'Believe her: the sofa to the window, and asses’ milk.', tb:'Sit down by her, and ask about the book.', tc:'Leave her to her mother.', w:() => kittyAtHome(),
    x:() => `Kitty has not come down to breakfast since Sunday. She lies upon the sofa in the morning-room, in a shawl, with the blind half drawn, and the second volume of The Children of the Abbey open face downward upon her; she has left off her music; and of the tray which goes in to her at three o’clock, the wing of a fowl comes out again as it went in.

“I believe it is a decline, Papa.”

“I have read that book,” says Henrietta, in the passage. “The young lady declines for a hundred pages, and is married in the last chapter.”

Mrs Bunce has missed from the larder, upon three nights running, the better half of a cold pudding.`,
    a:() => `The sofa is carried to the south window. An ass is had up from the village every morning at seven, and milked upon the gravel before the door, at sixpence the pint; and Kitty drinks it with her eyes shut, and is no better upon the Monday, nor upon the Tuesday.

Upon the Wednesday ${F('dubreuilWaits') && S.year <= 1813 ? 'Lieutenant Dubreuil is seen coming up the avenue, with a book under his arm' : 'a regiment of light dragoons goes down the turnpike beyond the park pale, with its band playing'}. The glass is not out of her hand before she is at the window; and she walks that afternoon to the lodge and back, and eats two mutton chops at dinner.

The ass having been bespoken for the fortnight, she is brought up each morning to the end of it; and the kitchen-maid has the milk.`,
    b:() => `You draw a chair to the sofa, and ask what is in the book; and she reads you a chapter, in which the young lady, who is in a decline, sits beneath a ruined arch by moonlight, and is not expected to see the spring.

“What had she to her dinner, that day?”

“It does not say, Papa.”

“Then depend upon it, my dear, she had the pudding.”

Kitty looks at you over the top of the volume for some time. She comes in to dinner upon your arm, and is helped twice; and the shawl goes back to Mrs Bunce, whose it was.`,
    c:() => `Henrietta goes in, and draws up the blind to the top.

“There is an assembly at Newbury upon Thursday, and I have taken three tickets. Anybody who is in a decline will stay at home, with a basin of gruel and Mrs Bunce.”

On Thursday Kitty is two hours at her glass. She dances eleven dances, four of them with a young man from Speen who treads upon her; and at half past two in the morning, in the carriage, she asks whether there will be anything cold left out.`});

HENRIETTA.push(
  {id:'henrietta-jessop', kind:'want', ta:'Pay Mr Jessop.', tb:'Tax the bill.', sum:14, w:() => S.season === 3,
    x:() => `Mr Jessop’s account for the year comes in with the Christmas bills, upon two sheets; and Henrietta, who has had it first, reads it out to you across the urn.

“To the saline draught for Mrs ${S.sur}, forty-two. To a box of the aperient pills for the Squire, and the same repeated. ${gouty() ? 'To flannel and a liniment for the Squire’s foot. ' : ''}${T('bottle') ? 'To the black draught for the Squire, upon nineteen mornings. ' : ''}${T('mother') ? 'To the drops for the yellow room, weekly. ' : ''}To a blister for the cook, and dressing the same. To drawing a tooth for the footman, one shilling. To six leeches for the upper housemaid, and the application of them. To a liniment for the keeper, one quart. To the same, one quart.”

She turns the sheet.

“Fourteen pounds, eleven shillings. And he begs at the foot to wish us all a continuance of our health.”`,
    a:() => `You send ${stew()} into Wyvern upon the Saturday, with fourteen pounds eleven shillings in notes.

Mr Jessop, who has not within his memory been paid by a gentleman inside the twelvemonth, counts it twice, and writes a receipt; and upon the Monday he drives out to the Hall in his gig, and asks the footman at the door, in a low voice, whether the family is thinking of leaving the county.`,
    b:() => `You go through the two sheets with a pencil. The pills you allow; and of the forty-two draughts you allow thirty, Henrietta having found twelve of them behind her looking-glass with the corks in.

The leeches you strike out altogether; they having been carried away again alive, and standing likewise, as you have reason to think, in the account of the Tamworths for the same week.

Mr Jessop takes seven pounds, and bows; and the next draught that comes to the Hall comes in a phial of half the size.`,
    c:() => `The account goes into the drawer of the library table, upon the top of the saddler’s, the wine-merchant’s, and Mr Jessop’s of the Christmas before.

He takes off his hat to you in the market place from as far off as ever. But in March there comes a draught for Henrietta, with a paper tied about the neck of the phial; and upon the paper, in the hand of Jessop’s boy, “To Bill delivered, £14. 11s.”`});

const SICK = [
  {id:'sick-cold', title:'A Cold in the Head', once:true, w:() => S.season >= 2,
    x:() => `You sat four hours upon Tuesday at the Petty Sessions in Wyvern, beneath a broken pane which the county has had under its consideration since 1791; and by Thursday you have no voice whatever, and give your orders upon a slate out of the schoolroom.

There have come to your bedside, in the order of their arrival: a treacle posset from Mrs Bunce, in the blue basin; a paper of Dr James’s Powder out of Henrietta’s own drawer; and from Mudge at the lodge a pot of goose grease, with word that it is to be rubbed into the chest at night, and a worn stocking pinned about the throat over it.${T('beloved') ? ` The village, which has known that chest since it went into the mill pond, has sent up besides a roasted onion for the ear, and from Sukey Pryor a rasher of fat bacon, to be tied under the chin.` : ''}

Henrietta stands at the foot of the bed with her hands folded.

“I have a mind to send for Mr Jessop.”

She holds out to you the slate, and the pencil.`,
    o:[{t:'Have Mr Jessop.', note:'£2', go:() => { add({money:-2, family:2}); reg('henrietta', 1);
      return `You write “JESSOP”; and Mr Jessop comes in his gig within the hour, looks at your tongue by the window, and goes away without having given an opinion.

His boy brings the opinion that evening in a basket: twenty-four draughts in twenty-four phials, numbered upon the corks, of which you are to take one every four hours, waking or sleeping; a gargle of port wine and vinegar; and a bolus for the night, of the bigness of a musket ball.

You take them in their order, Henrietta holding the watch. Upon the ninth day the cold leaves you; and the phials, upon which Mr Jessop allows a halfpenny apiece, go back to Wyvern in the same basket, with one pound nineteen shillings.`; }},
    {t:'Take the posset, and the goose grease.', go:() => { add({goodwill:3});
      return `You write “GREASE”, and drink the posset.

As the grease cannot be got on with one’s own hand, Mudge is had up from the lodge, and comes to the bedside in his stockings, having left his boots with the footman. He rubs it in as he would into a pointer’s shoulder, slowly, and speaking low to you the whole time; and the stocking that is pinned over it is of grey worsted, and is out of no drawer of yours.

Upon the ninth day the cold leaves you. Mudge, who is asked at the Bell upon every evening of the nine how the Squire does, has not once been let pay for his beer.`; }},
    {t:'Get up, and go to the bench.', go:() => { add({standing:1, family:-2}); reg('henrietta', -1);
      return `You write “BOOTS”.

On the Tuesday you are upon the bench again, in a comforter, with the slate before you; and nine cases are heard, in each of which the clerk reads out your judgment from the slate, and wipes it with his cuff for the next.

Upon the ninth day the cold leaves you. ${benchMan()} has it by the Sunday, and Mr Hartopp by the Monday; and the pane is glazed within the month, by order of the bench, at a cost to the county of one shilling and fourpence.`; }}]},

  {id:'sick-tooth', title:'A Tooth', once:true,
    x:() => `The tooth is a double one, in the lower jaw upon the left side; and it has kept you three nights in the library chair, with a clove in it, and the brandy within reach.

There are two persons within ten miles who will draw it. Mr Ferris of Newbury has a guinea for coming out to Hatherley, and cannot come before Thursday. The smith, who has had out every tooth in this parish for twenty years with a key of his own forging, asks sixpence, and is at his forge now.

Mudge, being consulted, opens his mouth, and shows you where three of his were.

“He had this un out afore I knowed, sir. Then I knowed.”`,
    o:[{t:'Walk down to the forge.', note:'Sixpence', go:() => { add({goodwill:3});
      return `The smith puts down the shoe that he is making, and washes his hands in the trough, which you have not before seen him do. You are sat upon an upturned pail, with his clean apron over your coat; and his wife, who has come out from the house, takes your head against her as she takes her children’s.

“Look at the door, sir.”

You look at the door; and before you have well found it, he is holding the tooth up to the light of it, in the key.

He will not take the sixpence, and you leave it upon the anvil. On Sunday it is in the plate; and the tooth is to be seen upon the shelf over the forge, between a horseshoe that took a prize at Newbury and the parish cricket ball.`; }},
    {t:'Send for Ferris, and wait for Thursday.', note:'A guinea', go:() => { add({money:-1, family:-1});
      return `Thursday comes at the end of two more nights; and with it Mr Ferris, who has a case lined with red velvet, and lays out the eleven instruments from it upon the library table, in the order of their sizes.

He takes up the largest. The tooth comes away at three attempts, in three pieces, with a part of that in which it grew; and Ferris, having matched the pieces upon a sheet of your writing-paper until he is satisfied that he has the whole, folds them into it and puts them in his waistcoat.

There having been in strictness three extractions, he is so obliging as to charge for one.`; }},
    {t:'Keep the clove in it.', go:() => { add({family:-3});
      return `You keep it a month, upon cloves, and brandy held in the cheek, and a hot brick in flannel; and the household learns in that time to judge of the tooth from the far end of the passage, by the manner in which the library bell is rung.

It comes out of its own accord upon a Sunday, at dinner, in the crust of a pigeon pie.

Mrs Bunce, to whom the crust is carried down upon a plate, sends up for the whole of the week following nothing that requires to be bitten.`; }}]},

  {id:'sick-bunce', title:'Mrs Bunce Keeps Her Bed', once:true,
    x:() => `Mrs Bunce, who has not been out of her kitchen upon a working day since the frost of ’89, is in her bed with the lumbago; and the keys of the store-room have come down to Henrietta in a clean napkin, by the hand of the kitchen-maid.

Dinner yesterday was a cold shoulder of mutton, and came in at twenty minutes before six. This morning the kitchen-maid, who is fourteen, and has been told that the Squire likes his eggs done, has boiled them eleven minutes by the hall clock.

“She will not hear of Mr Ferris,” says Henrietta. “She has sent down word that she never yet cost a master a guinea.”

The egg, being struck with a spoon, rings.`,
    o:[{t:'Send Ferris up to her, at your own charge.', note:'A guinea, and the port', go:() => { add({money:-2, goodwill:2, family:2});
      return `Ferris goes up the back stairs behind the kitchen-maid, and is a quarter of an hour. He orders flannel, a fortnight upon her back, and a glass of port wine twice in the day; and you send up a bottle of your uncle’s ’75.

The port she takes. Of the fortnight she takes three days; for upon the fourth morning, there being a smell of burnt milk as high as the first landing, she is found in the kitchen in her bed-gown, with one hand pressed to the small of her back, and the other upon the handle of the saucepan.

The guinea is entered by ${stew()} under “Kitchen, repairs.”`; }},
    {t:() => crewAboard() ? 'Put Pascoe into the galley.' : 'Dine out until she is down.', go:() => { if (crewAboard()) { add({goodwill:1, family:-1});
        return `Pascoe, who cooked eleven years for the Dryad’s two hundred and sixty, has no receipt for fewer. There is burgoo at breakfast; there is pease and pork upon the Monday, out of the copper in which the linen is boiled; and dinner is piped at noon, when Henrietta is not yet dressed.

On Wednesday there is a plum duff of the weight of a nine-pound shot, which is carried in by two hands, and of which the dining-room eats a quarter of a pound.

Mrs Bunce is down upon the Thursday, before it is light. Pascoe is found at six sitting upon the step of the back door, with his ladle; and the copper has gone back to the wash-house.`; }
      add({standing:1, family:1});
      return `You dine on Monday at ${T('lawsuit') ? 'the Lovedays’' : 'the Tamworths’'}, where there is a haunch; on Tuesday at the Vicarage, where there is the cold of Sunday’s beef, and a great deal of conversation; and on Wednesday with Mr Hartopp, who gives you boiled mutton, with turnips of his own drilling, and the weight of them to the acre.

On Thursday, there being no house left within six miles, the horses are put to for the Bell at Wyvern. Henrietta is in the carriage, and you have one foot upon the step, when the kitchen-maid comes round the corner of the house, running, with her cap off.

Mrs Bunce is down; and there is a fowl.`; }},
    {t:'Carry up her broth yourself.', go:() => { add({goodwill:3, family:2});
      return `The broth is of the kitchen-maid’s making. You carry it up the back stairs, ${T('beloved') ? 'which you last climbed at nine years old, behind a jam tart' : 'which you have not before had occasion to climb'}, being forty-one steps without a carpet; and you knock.

Mrs Bunce is sitting up in a nightcap, with the household book open upon the counterpane. As she cannot rise to curtsey to you, and will not lie down in your presence, she sits a great deal straighter than the lumbago allows; and she takes the basin, and one spoonful, and looks into the spoon.

She is in her kitchen at six the next morning. At dinner there is broth.`; }}]},

  {id:'sick-influenza', title:'The Influenza', once:true, hot:true, w:() => S.year === 1803 && S.season === 0,
    x:() => `The Mercury has had the influenza in London since February, where the physicians are said to be the only persons abroad in the streets; it has come down the Bath road with the coaches, and was in Wyvern upon market day; and at the Hall it began in the garrets on Sunday, and has come down a floor each night.

There are in bed this morning the footman, the coachman, both housemaids, the dairy-maid, ${kittyAtHome() ? 'Kitty, ' : ''}and Henrietta; and there are afoot yourself, Mrs Bunce, and the boy who cleans the knives.

Mr Jessop, who was written to at seven, replies at ten by his own boy:

“Mr Jessop’s respects, and he is in bed. He would order in every case warm barley-water, the feet in flannel, and Dr James’s Powder, which may be had at his shop at 2s. 9d. the packet. He would not bleed.”`,
    o:[{t:'Buy the powder for the Hall and for every cottage.', note:'£11', go:() => { add({money:-11, goodwill:5});
      return `You take eighty packets, being all that Jessop’s boy can find upon the shelf, for eleven pounds; and as there is nobody else to carry them, Mudge goes round the cottages with the powder in his game bag, and says over at each door, he having no letters, what you read out to him from the printed paper at the lodge gate.

Hatherley takes the powder, and sweats, and in ten days is at work again. Kintbury, which had none, is at work again in ten days.

In the week after Easter there are left at the kitchen door two dozen of eggs, a comb of honey, and one morning before it is light a hare, about which Mudge is not asked for his opinion.`; }},
    {t:'Carry the trays yourself.', go:() => { add({money:-1, family:4, goodwill:2});
      return `Mrs Bunce makes gruel in the great copper; the knife-boy ladles; and you carry.

You go up three pair of stairs eleven times between breakfast and dark, with a basin in each hand; and you learn upon the first journey that there is no grate in the housemaids’ garret, and upon the second that the footman sleeps in a cupboard. Henrietta, being told who it is that brings her barley-water, will not believe it of you until the third basin.${kittyAtHome() ? ' Kitty believes it at once, and asks for toast.' : ''}

Upon the tenth day the footman is upon his legs; and meeting you on the stairs with the tray, he takes it out of your hands, looks along the edge of it for chips, and carries it up himself.

At Midsummer a grate is put into the garret, for one pound four shillings.`; }},
    {t:'Keep the library, and have your dinner left at the door.', go:() => { add({family:-3, goodwill:-1}); reg('henrietta', -1);
      return `You keep the library, with a saucer of vinegar upon the chimney-piece and the key turned; and your dinner is set down in the passage by the knife-boy, who knocks once, and is heard running.

For nine days you see nobody. Upon the tenth, the house being upon its legs again, you come out to it; and upon the eleventh you sneeze.

You have it three weeks, in the great bed; and your gruel is brought up to you by the footman, who has had it.`; }}]}
];
pooled('sick', SICK, 'sickP', {from:1796, to:1815, weight:3, repeatGap:16});
Object.assign(byId('sick'), {rank:'colour', theme:'household'});
