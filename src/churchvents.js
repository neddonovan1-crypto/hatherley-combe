/* Three ventures about the church, to stand beside the tithe lease (5 Dec 2026).
   rectory   the old Rectory at the churchyard gate, put in repair and let to a gentleman. From 1796.
   pews      doors and locks upon the seats of Hatherley church, let by the sitting. From 1804.
   chapel    a proprietary chapel in Bridge Street, Wyvern: the pews let, the minister hired, a wine-merchant in the vault. From 1810.
   The Rectory is a second house, and not Dr Gall's: he keeps the Vicarage, and Church Farm is a farm as before. The book's account of it is that the abbots of
   Abingdon held the rectory, and sent a vicar; and that house and manor came to the Hall together at the Dissolution. That is how many a squire came to own a
   house called the Rectory in a parish served by a vicar; it is invented for Hatherley.
   Of record (from memory, and to be checked before any of it is leaned upon): seats in the body of a parish church are common to the parishioners, and are
   ordered by the churchwardens under the Ordinary, so that letting them for money wanted an Act or a faculty, and was done widely without either;
   Berkshire an archdeaconry of the diocese of Salisbury until 1836; proprietary chapels built upon shares, licensed by the Bishop with the incumbent's consent,
   their income the pew rents, their minister hired and dismissed by the owners, and no christening, marriage or burial done in them; the Octagon Chapel at Bath
   (1767), which had a wine-merchant in its vaults; St Edmund Hall the evangelical house at Oxford; the pew-opener, who lived upon what she was given.
   The texts are the Authorised Version: Isaiah lv. 1, 2 Timothy iv. 3, 2 Corinthians xiii. 11.
   Invented: Mr and Mrs Twigg, Mr Delamere, Mrs Rudge, Mr Daintry, Mr Varley, Mrs Slocombe, the advertisement, the churchwardens' paper, every sum,
   the pews at Newbury, and what the Octagon divides. Mr Twisleton is the Rector of Wyvern, and Pocock the miller, as elsewhere. */

LATE.rectory = { when:() => S.year >= 1796,
  news:() => `The bailiff who had the kitchen end of the old Rectory is dead; and ${steward()}, who went over the house with a candle, reports eleven bedchambers, a walled garden, and nothing in the whole of it but your uncle’s keeping apples.` };
LATE.pews = { when:() => S.year >= 1804,
  news:() => `The churchwardens of Newbury have put doors upon the seats in their north aisle, and let them by the year at ten shillings a sitting; and there are said to be forty names down for a pew that holds six.` };
LATE.chapel = { when:() => S.year >= 1810,
  news:() => `The proprietors of the Octagon Chapel at Bath, which was built upon speculation, and has a wine-merchant in the vaults beneath it, are said to divide ten per cent.; and a builder of Wyvern has a piece of ground in Bridge Street, and a plan.` };

const RECTORY_WHO = ['Mr Twigg', 'Mr Delamere', 'Mrs Rudge'];
const rectoryWho = v => RECTORY_WHO[Math.min(2, v.who || 0)];

Object.assign(VENTURES, {
  rectory:{ fx:['+£55 a year in rent', MINUS + '£30 in a year when the tenant wants repairs', MINUS + ' A year’s rent lost when a tenant goes'], risk:1, odds:{"well": 0.7, "dull": 0.2, "ill": 0.1}, effects:`£55 a year at Lady Day while the house is let. A tenant may ask repairs, about £30. When one goes the house stands empty until another is found, and a year’s rent is lost.`,
    name:'Let the old Rectory to a gentleman', line:'A house of three gables at the churchyard gate, which came to the Hall with the manor. The roof is laid again, nine rooms are papered, and it is advertised in the Mercury.', where:'The church', cost:220,
    well:'Fifty-five pounds a year, and the tenant pays the window tax.', ill:'A gentleman who takes a house in the country may be tired of the country by the second winter.',
    state:v => v.empty ? 'Standing empty, and advertised' : 'Let to ' + rectoryWho(v),
    endLabel:'Shut the house up again', end:v => `${v.empty ? 'The board is taken down at the Rectory gate' : rectoryWho(v) + ' has notice to quit the Rectory at Lady Day'}; the shutters are put up; and by Michaelmas your keeping apples are laid out again upon the floor of the best bedchamber.` },
  pews:{ fx:['+£30 a year in pew rents', MINUS + '2 Goodwill', MINUS + ' Ended, and a year’s rents returned, if the Archdeacon asks by what right'], risk:1, odds:{"well": 0.6, "dull": 0.25, "ill": 0.15}, effects:`About £30 a year at Lady Day, and £21 in a year when pews are given up. Goodwill falls a little. In any year the Archdeacon may put an end to it, and the year’s rents go back.`,
    name:'Pew rents', line:'The open benches in the nave are taken out, and pews of deal put in, each with a door and a lock. They are let by the year, at seven shillings the sitting.', where:'The church', cost:140,
    well:'Two-and-twenty pews of five sittings, and the farmers’ wives to fill them.', ill:'The seats of a parish church are the parish’s; and the Archdeacon comes round once in three years.',
    begin:() => { add({goodwill:-2}); }, state:v => 'Let from Easter to Easter since ' + v.year,
    endLabel:'Take off the doors', end:() => { add({goodwill:2});
      return `The two-and-twenty doors are lifted off their hinges, and stacked under the tower; the keys are hung upon one nail in the vestry; and upon the Sunday following four old men of the parish are found sitting in Number One.`; }},
  chapel:{ fx:() => ['+£190 a year, if the preacher fills it', '+£40 a year, if it is half let', MINUS + '£45 a year, if it is not let', '+ What the building will fetch, if sold'].concat(F('gallDead') ? [] : [MINUS + '2 Dr Gall']), risk:3, odds:{"well": 0.35, "dull": 0.4, "ill": 0.25}, effects:`If the preacher fills it: £190 a year at Midsummer, clear of his stipend, until he is called elsewhere. If it is half let: £40 a year. If it is not let: £45 a year lost, the stipend being promised. The building sells for £1,600, £1,000 or £600, as it has answered. Dr Gall thinks the worse of you.`,
    name:'A chapel in Bridge Street', line:'A chapel of six hundred sittings is built at Wyvern, under the Bishop’s licence, with a vault beneath. You let the pews, and hire the minister.', where:'Wyvern', cost:1400,
    well:'A guinea the sitting in the body, twelve shillings in the gallery, and a preacher whom the town will pay to hear.', ill:'The minister has his two hundred a year whether the pews are let or no.',
    begin:v => { const r = Math.random(); v.fate = r < 0.35 ? 'hit' : r < 0.75 ? 'dull' : 'flop'; if (!F('gallDead')) reg('gall', -2, 'You built a chapel at Wyvern, and put a preacher into it'); }, state:v => 'Open since ' + v.year,
    endLabel:'Sell the chapel', end:v => { const x = v.fate === 'hit' ? 1600 : v.fate === 'dull' ? 1000 : 600; S.money += x;
      return v.fate === 'hit' ? `The chapel in Bridge Street is sold for £1,600 to nine of the pew-holders, in shares; who keep the minister, and put a shilling upon the sitting.`
        : `The chapel in Bridge Street is sold for ${fmt(x)} to the Baptists of Wyvern, who take down the velvet cushion, and sink a cistern under the floor before the pulpit; Mr Varley, by a clause in the conveyance, keeps the vault.`; }}
});

VENT_PAPERS.rectory = { title:'Fit for a Genteel Family',
  text:() => `There has been no Rector in the Rectory of Hatherley since the abbots of Abingdon, who kept the house to themselves, and sent a vicar to do the duty; and when King Henry took the abbots, house and manor came to the Hall together. It stands at the churchyard gate, in brick and timber, under three gables. Your uncle put a bailiff into the kitchen end of it, and his keeping apples into the rest.

${steward()} has had the roof stripped and laid again, the casements new leaded, and nine rooms hung with paper from a book of patterns sent down from Reading; which, with a pump, and a coach-house made out of the bailiff’s cow-stall, has come to ${pounds(VENTURES.rectory.cost)}. He stands upon the step with the keys.

“Eleven bedchambers, sir, if the gentleman will count the one with the apples.”

The gentleman is a Mr Twigg, who was forty years a wholesale cheesemonger in Thames Street, has made over the business to a nephew, and is come down in a gig, with Mrs Twigg and a small dog, upon reading this in the Mercury:

“To be LETT, and entered upon immediately, HATHERLEY RECTORY, in the County of Berks; a commodious DWELLING-HOUSE, fit for the Reception of a genteel Family, with Coach-house, Stabling for four Horses, a walled Garden well planted, and a PEW in the Church. Distant from Newbury six Miles, and from a Pack of Fox-Hounds three. Enquire of Mr. ${steward().toUpperCase()}, at Hatherley Hall.”

Mr Twigg goes over the house as he has gone over a great many cheeses. He raps the wainscot of the parlour with his knuckles, and listens to it; he has a board of the floor taken up, smells what is beneath, and sees it nailed down again; and from the middle of the road he looks for some time through his glass at the chimneys, upon one of which there are three jackdaws, desiring to be told whether they are the landlord’s or the tenant’s.

${T('trade') ? `It comes out upon the stairs that he knew your father, whose hogsheads were landed for thirty years at the next wharf but one to his own; and Mrs Twigg, who has been at some pains since Reading to leave Thames Street behind her, hears the two of you go through every wharfinger between the Bridge and the Tower.

` : ''}Mrs Twigg has one question, and she puts it to you. She would be glad to know how high the pew is. She is told that it stands across the aisle from the Hall pew, and is of the same height to an inch, the abbots having seen to that; upon which she looks at Mr Twigg, and Mr Twigg puts up his glass.

He will give fifty-five pounds a year, upon a lease of seven years, and pay the window tax himself. The Twiggs are in the Rectory pew upon the Sunday by a quarter before eleven; and upon the Monday there comes to the kitchen door of the Hall, in a wheelbarrow, with Mr Twigg’s compliments, a Cheshire cheese of sixty pounds weight.` };

VENT_PAPERS.pews = { title:'Two-and-Twenty Doors',
  text:() => `“Two-and-twenty doors, sir, and no two keys alike.”

The joiner has been five weeks in the nave. The oak benches, which stood open at both ends since they were made, and were sat upon by whoever came first, are gone to his yard; and in their room, upon either hand of the aisle, there are eleven pews of deal, shoulder high, each having a door, a number painted upon the door, and a lock.

A paper is fixed up in the porch, with the churchwardens’ names to it:

“PEWS in the Body of this Church are to be LETT by the Year, from Easter to Easter, at Seven Shillings the Sitting; each Pew to contain Five Sittings. Application to be made to Mr. ${steward().toUpperCase()}, at the Hall. The Benches at the West End, about the Font, are FREE.”

Pocock, the miller, takes Number One the day that the paper goes up; and though he has only Mrs Pocock to put into it, pays for the five sittings. The two of them are shut in by the joiner upon the Saturday afternoon, to try the height of the seat; and they sit there for a quarter of an hour, with nobody else in the church, as upright as they mean to sit upon the Sunday. Seventeen pews are taken by Easter, which is nine-and-twenty pounds fifteen shillings; and the doors have cost you ${pounds(VENTURES.pews.cost)}.

${T('lawsuit') && !F('pewEnded') ? `The pew next the pulpit, which has been at law with the Tamworths since the year ’61, the joiner has left as he found it, without a number; for until the Court shall say whose it is, nobody can let it.

` : ''}${F('gallDead') ? '' : `Dr Gall has desired a plan of the whole, with the names written into the squares, to be hung up in the vestry; by which he will know from the pulpit, without his glasses, whose door has not been opened.

`}The free benches are two, and stand at the west end, behind the last of the doors. To the nearer of them, upon the same Saturday, come four old men who have sat under the pulpit, on account of their hearing, since before your uncle had the estate. They try it for the length of a psalm, with their hats upon their knees; and the eldest, who was thirty years sexton, and is deaf of the ear next the wall, gets up, changes ends with his neighbour, and sits down again.` };

VENT_PAPERS.chapel = { title:'A Guinea the Sitting',
  text:() => `“Ho, every one that thirsteth, come ye to the waters!”

Mr Daintry gives out his text twice, the second time to the gallery; and as he has before him neither book nor paper, but only a cushion of crimson velvet with four tassels, and a cambric handkerchief, the new chapel in Bridge Street understands that he will preach as he is said to have preached at Clifton, without a note.

He is nine-and-twenty, of St Edmund Hall, and wears his own hair. As a chapel of this kind is let by the sitting, and no sitting was ever yet taken for the pleasure of hearing a dull man, he was chosen out of five, each of whom had a Sunday upon trial; ${steward()} standing in the porch upon every one of the five, with a pencil, to count the heads. Mr Daintry’s Sunday beat the next best by a hundred and forty.

The building has stood you in ${pounds(VENTURES.chapel.cost)}: a plain room of brick, stuccoed, with a gallery upon iron pillars, six hundred sittings, and a vault beneath it, which Mr Varley, the wine-merchant, has taken at twenty pounds a year for his pipes of port. The body is let at a guinea the sitting, and the gallery at twelve shillings. Eighty seats under the gallery stairs are free; and Mrs Slocombe, the pew-opener, who has a key to every door, and no wages, shows strangers into such pews as are not yet taken, and holds out her hand.

Out of the rents there go two hundred pounds a year to Mr Daintry; twenty guineas to Mr Twisleton, the Rector, for his consent, who keeps to himself every christening, wedding and burial in the town, with the fees; and five to the Bishop’s registrar, for the licence.

${F('gallDead') ? '' : `Dr Gall, of whom nothing was asked, Wyvern being no parish of his, has given his opinion without it. He preaches at Hatherley this same morning, to as many of his people as have not walked the four miles to Bridge Street, out of the Second Epistle to Timothy: “For the time will come when they will not endure sound doctrine; but after their own lusts shall they heap to themselves teachers, having itching ears.”

`}Mr Daintry is fifty-five minutes in the pulpit, and has twice to stop for the handkerchief. He comes back to his text at the end, leaning out over the cushion, and giving it very low; so that the ladies in the body of the chapel are already in tears, and the gallery is standing up to hear, when he arrives at the words, “come, buy wine and milk without money and without price”; and it is at those words that Mrs Slocombe, at the door of Number Fourteen, is given a shilling.` };

/* ---------- the quarter's reckoning ---------- */
{ const tick = ventureTick;
  ventureTick = function(line){ tick(line); if (S.dead || S.phase === 'end' || !S.vent) return; const y = S.year, q = S.season, n = id => y - vent(id).year, earn = (label, a) => { line(label, a); if (a > 0) S.yearIncome += Math.round(a); };
    if (live('rectory') && q === 0 && n('rectory') >= 1) { const v = vent('rectory'), who = v.who || 0, name = rectoryWho(v);
      if (v.empty) { line('The Rectory, advertised in the Mercury', -3);
        if (chance(0.7)) { v.empty = false; v.who = Math.min(2, who + 1);
          S.notes.push(v.who === 1 ? `The Rectory is let again, to a Mr Delamere, who drove over from Bath in a curricle, with two pointers; admired the house from the road; took it in a quarter of an hour; and gave for his reference a banker in Milsom Street, to whom ${steward()} has written.`
            : `The Rectory is let again, to a Mrs Rudge, the widow of a Colonel in the Company’s service, who has come from Cheltenham with five daughters, and a harp for each of the two eldest; and ${steward()} has her first half-year in his desk.`); } }
      else if (who === 1 && chance(0.4)) { v.empty = true; line('The Rectory: Mr Delamere’s bills in Wyvern', -25);
        S.notes.push(`Mr Delamere left the Rectory between Saturday night and Monday morning, with his curricle, his two pointers, and the year’s rent. There have since come up to the Hall the butcher, the wine-merchant and the saddler of Wyvern, each with a bill made out to “the Rectory”; and ${steward()} has paid the three, at five-and-twenty pounds, for the credit of the house.`); }
      else if (who === 0 && n('rectory') >= 2 && chance(0.12)) { earn('Rent of the Rectory', 55); v.empty = true;
        S.notes.push(`Mr Twigg has given up the Rectory at Lady Day, Mrs Twigg having learnt in ${numWords(n('rectory'))} winters that the pew is called upon by nobody but the Hall; and he is gone back to Thames Street, where his nephew has given him a stool in the counting-house. The house is in the Mercury again.`); }
      else if (chance(0.12)) { earn('Rent of the Rectory', 55); line('The Rectory, repairs', -30);
        if (!v.mend) { v.mend = y; S.notes.push(who === 0 ? `Mr Twigg has had the Wyvern bricklayer to the Rectory kitchen chimney, which smokes with the wind in the east; and as the lease lays the chimneys upon the landlord, the bill, of thirty pounds, is sent up to the Hall, and a pound of Stilton with it.`
          : `${name} has had the Wyvern bricklayer to the Rectory kitchen chimney, which smokes with the wind in the east; and as the lease lays the chimneys upon the landlord, the bill, of thirty pounds, is sent up to the Hall.`); } }
      else earn('Rent of the Rectory', 55); }
    if (live('pews') && q === 0 && n('pews') >= 1) { const v = vent('pews');
      if (chance(0.05)) { line('Pew rents, returned to the holders', -30); add({goodwill:2}); stopVenture('pews', 'Ended by the Archdeacon');
        S.notes.push(`The Archdeacon of Berks, at his visitation, has asked the churchwardens by what faculty the seats of Hatherley church are let for money, the body of a parish church being common to the parish; and as there is none to show him, the doors are taken off, the keys given up, and the year’s rents returned.`); }
      else if (chance(0.15)) { earn('Pew rents', 21);
        if (!v.thin) { v.thin = y; S.notes.push(`Five pews were given up at Easter. Their late holders are to be seen upon Sunday evenings going in at the meeting-house in Wyvern, where the seats have no doors; and Pocock, in Number One, has asked whether a man who takes two pews may have the partition out.`); } }
      else earn('Pew rents', 30); }
    if (live('chapel') && q === 1 && n('chapel') >= 1) { const v = vent('chapel'), k = n('chapel');
      if (v.fate === 'hit') { earn('The Bridge Street chapel, clear of the minister', 190);
        if (k === 1) S.notes.push(`Every sitting in the Bridge Street chapel is let, and there are sixty names down for the next that falls. Mr Daintry’s Thursday lecture is attended from Newbury in post-chaises; and Mr Varley, in the vault, has asked leave to break through into the cellar next door.`);
        else if (chance(0.15)) { v.fate = 'dull'; v.left = y;
          S.notes.push(`Mr Daintry has accepted a chapel at Cheltenham, at four hundred a year and a house; and he preached his farewell in Bridge Street from the words, “Finally, brethren, farewell”, to more people than could get in. The gentleman who succeeds him reads his sermons from a paper; and forty sittings were given up within the month.`); } }
      else if (v.fate === 'dull') { earn('The Bridge Street chapel, clear of the minister', 40);
        if (k === 1) S.notes.push(`The Bridge Street chapel is half let. Mr Daintry is well spoken of by all who hear him; but the town, having found that the free seats hear as well as the guinea ones, has filled those first; so that when he has had his two hundred there are forty pounds to carry up to the Hall, and twenty of them are Mr Varley’s.`); }
      else { line('The Bridge Street chapel: the minister’s stipend, over the pew rents', -45);
        if (k === 1) S.notes.push(`Mr Daintry was heard in Bridge Street for six Sundays, and upon the seventh preached against cards, naming whist; since which the body of the chapel has been let to nine families, and the gallery to nobody. He has his two hundred under your hand; and ${steward()} has carried the difference to the wrong side of the book.`); } }
  }; }
