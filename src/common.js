/* The Common, while it lies open: three works and three ventures, beside the Inclosure Bill.
   The soil of a common is the lord's, and the grass is the commoners'. Each of these takes from the one or the other.
   The pound and the cricket ground are works, and set a flag. The pit, the fair and the warren are ventures, and move a mark while they stand.
   The fair and the warren are ended by the award. The pit goes on, for the lower end falls to the lord's allotment. */
PROJECTS.pound = { fx:['+2 Goodwill, while the common lies open', MINUS + '1 Jem Pryor'], effects:`Goodwill rises while the common lies open. Jem Pryor cools.`, name:'Mend the pound, and stint the common',
  line:'The court of the manor is called at the Bell, where it has not sat since your uncle was a young man; and a jury of the commoners is to say how many beasts go to a cottage right, the pound being new railed for whatever is found over.',
  seasons:1, cost:() => 50, if:() => !F('enclosed'),
  blurb:`Three rails of the pound are down; and a dealer of Wyvern summers two hundred sheep upon the grass of forty cows.`, gain:'The grass kept for those who have a right to it',
  done:() => { fl('pound'); reg('pryor', -1, 'His geese were the first into your new pound');
    return `The court has sat at the Bell, and the stint is entered in the roll at two cows or ten sheep to a right. The Wyvern dealer drove his flock off upon the Monday; and the first beasts into the new pound, at fourpence a head to the pinder, were six geese of Jem Pryor’s.`; }};
PROJECTS.cricket = { fx:['+2 Goodwill', '+1 Standing'], effects:`Goodwill rises, and standing a little.`, name:'Level a cricket ground upon the common',
  line:'Two acres beside the pond are levelled, turfed and rolled, with a hurdle round them against the geese. Hatherley has an eleven already, which plays in the lane.',
  seasons:1, cost:() => 30, if:() => !F('enclosed'),
  blurb:`Wyvern has a club, which plays Newbury for fifty guineas a side; and Hatherley has a blacksmith who can bowl.`, gain:'A ground, and a match made with Wyvern',
  done:() => { fl('cricket');
    return `Two acres by the pond are levelled, turfed and rolled; and the smith, who is to bowl against Wyvern for a barrel of ale, has been seen behind the forge with a ball in his hand, pitching at a horseshoe.`; }};

/* The covenant. A deed by which the lord grants the cottagers their rights in writing, and binds himself and his heirs never to promote nor consent to an inclosure.
   It shuts the Inclosure Bill for the rest of the life, and the Bill, once brought in, shuts the covenant. Flag: covenant.
   What it gives: goodwill at once and a higher mark for good, a seventh off the poor rate (a cottager with a cow is seldom upon the parish: Arthur Young's inquiry of 1801), Pryor and Mrs Thorne; the fair, the warren and the stint are never ended by an award.
   What it costs: the attorney's bill, a lower mark of standing among the improvers, Lord Cullerne's 190 acres and the vicar's 110, and with them every pound the award would have brought (Church Farm a third dearer, Common Piece, the lime). */
const COVENANT_WHY = 'You have covenanted, for yourself and your heirs, never to promote nor consent to an inclosure; and the deed lies in the parish chest.';
PROJECTS.covenant = { fx:() => ['+6 Goodwill', '+ A seventh off the poor rate', '+2 Jem Pryor', '+1 Abigail Thorne', '+ The fair, the warren and the stint safe from any award', MINUS + '2 Standing', MINUS + '3 Lord Cullerne', MINUS + '1 Mr Hartopp'].concat(F('gallDead') ? [] : [MINUS + '2 Dr Gall']).concat([MINUS + ' The common can never be inclosed: no dearer Church Farm, and no Common Piece']),
  effects:`Goodwill rises, and settles higher for good. The poor rate falls a seventh. Standing settles a little lower, and Lord Cullerne cools. The common can never afterwards be inclosed.`, name:'Covenant never to inclose the common',
  line:'A deed under your hand and seal. It gives the cottagers in writing the cow-gates which they hold by custom only; and it binds you, and whoever has the manor after you, never to promote nor consent to a Bill for inclosing Hatherley Common.',
  seasons:1, cost:() => 60, if:() => !F('enclosed'),
  blurb:`Mr Spurling to draw it upon two skins, and three of the commoners to put their marks.`, gain:'The common open for ever, and the cottagers with a deed to show for it',
  done:() => { fl('covenant'); add({goodwill:6, standing:-2}); S.poorMult *= 0.85; reg('pryor', 2, 'You bound yourself by deed never to inclose the common'); reg('thorne', 1); reg('cullerne', -3, 'Your deed cost him a hundred and ninety acres of the common'); reg('hartopp', -1, 'Calls your deed four hundred acres of furze made perpetual'); if (!F('gallDead')) reg('gall', -2, 'Your deed keeps him to his tithes, and out of a hundred and ten acres');
    return `Mr Spurling has drawn the agreements for inclosing eleven parishes of this county, and keeps a form for them in a drawer; but he owns, upon your asking, that he never yet was instructed to draw the contrary. There being no precedent in his books for a gentleman who desires to leave four hundred acres as he found them, he has taken the form out of its drawer, and gone through it with a pen, putting in “not”.

The deed, since the law takes more words to prevent a thing than to do it, fills two skins. By the first you grant and confirm to the occupiers of nineteen ancient cottages in Hatherley, who have turned out upon the common time out of mind, and never had a line of writing for it, pasture for two cows or ten sheep to a cottage, with furze for the oven and turf for the hearth. By the second you covenant, for yourself, your heirs and assigns, that neither you nor they shall at any time hereafter promote, petition for, or consent to any Bill in Parliament for dividing, allotting or inclosing the same.

“And the geese, Mr Spurling.”

“A goose, sir, is not a commonable beast. Lord Coke is very clear upon it.”

“Put them in.”

They go in above the line, with a caret, “by the custom of the said manor”.

It is read over at the Bell upon a Saturday night, in forty-one folios, to as many of the nineteen as the parlour will hold; and Jem Pryor, being the first of three commoners named to take for the rest, makes his mark at the foot of the second skin, where Mr Spurling has pencilled a small cross to guide him, and makes it four times the size of the pencil. For the skins, the stamps and the forty-one folios Mr Spurling has ${pounds(projCost('covenant'))}.

A fair copy goes up to the Castle, his lordship being the owner to whom an award would have laid a hundred and ninety acres; and it comes back by the same groom, with three lines.

“Sir, I have yours. A man may do as he likes with his own. I had not known till now that it was Pryor’s. Cullerne.”

${F('gallDead') ? '' : `Dr Gall, who was to have had a hundred and ten acres in lieu of all tithes, takes for his text upon the Sunday the servant that hid his lord’s talent in the earth; and is forty minutes upon it, with his face to the Hall pew.

`}The counterpart is lodged for safe keeping in the parish chest, which stands in the vestry under three locks; and of the keys to these the churchwardens have two, and the third ${F('gallDead') ? 'is kept at the vicarage' : 'hangs upon Dr Gall’s watch-chain'}.`; }};
/* The Bill and the covenant shut one another, and say why; and the covenant is listed next under the Bill. */
const worksListCommon = worksList;
worksList = function(){ const L = worksListCommon(), at = id => L.findIndex(w => w.id === id), shut = (w, why) => { if (w && w.state === 'open') { w.off = true; w.can = false; w.why = why; } };
  if (S.projectsDone.covenant) shut(L[at('enclosure')], S.projectsDone.covenant === 'done' ? COVENANT_WHY : 'Mr Spurling is drawing your covenant never to inclose the common; and a Bill cannot be brought in over it.');
  if (S.projectsDone.enclosure === 'begun') shut(L[at('covenant')], 'Your own Bill for inclosing the common is before Parliament. You cannot covenant against it.');
  const c = at('covenant'); if (c >= 0) { const w = L.splice(c, 1)[0], e = at('enclosure'); L.splice(e >= 0 ? e + 1 : L.length, 0, w); }
  return L; };

Object.assign(VENTURES, {
  gravel:{ fx:['+£25 a year', '+£50 a year while you hold the turnpike share', MINUS + '1 Goodwill'], risk:0, odds:{"well": 0.9, "dull": 0.1, "ill": 0}, effects:`£25 a year from the parish surveyors, £50 while you hold a share in the turnpike. Goodwill falls a little while the pit is worked.`,
    name:'A gravel pit on the common', line:'There is flint gravel under the furze at the lower end; and the soil of a common, with whatever lies beneath it, is the lord’s. A pit is opened, and a man put into it with a screen and a cart.', where:'The Common', cost:150, no:() => F('enclosed') ? 'The common is inclosed, and there is no waste left to open a pit in.' : '',
    well:'£25 a year from the surveyors of the parish roads; and twice that from the turnpike trust, while you sit upon it.', ill:'The pit eats an acre of the cottagers’ grass every second year.', state:v => 'Dug since ' + v.year,
    endLabel:'Shut the pit', end:() => `The pit is shut, and the screen sold; and as there are two feet of water in it already, the cottagers’ ducks have taken possession.` },
  sheepfair:{ fx:['+£40 a year in tolls', '+£15 in a wet year', '+1 Standing', '+1 Goodwill', MINUS + ' Ended by an inclosure'], risk:1, odds:{"well": 0.8, "dull": 0.2, "ill": 0}, effects:`About £40 a year in tolls and pennage, and £15 when the day is wet. Standing and goodwill rise a little while the fair is kept. An inclosure ends it.`,
    name:'A sheep fair on the common at Michaelmas', line:'Among your uncle’s deeds is a grant of King Henry the Sixth to the lord of Hatherley, of a fair upon the common, which nobody living has seen held. Hurdles are bought for four thousand sheep, and the day is cried at Wyvern, Newbury and Ilsley.', where:'The Common', cost:200, no:() => F('enclosed') ? 'The common is inclosed, and there is no waste left to hold a fair upon.' : '',
    well:'Tolls and pennage, about £40; and the dealers of three counties two nights at the Bell.', ill:'Upon a wet Michaelmas the flocks go to Ilsley.', state:v => 'Held every Michaelmas since ' + v.year,
    endLabel:'Let the fair drop', end:() => `The fair is not cried this year. The hurdles go to the tenants at a shilling the dozen, and the dealers to Ilsley.` },
  warren:{ fx:['+£60 a year', '+£15 in a bad year', MINUS + '3 Goodwill', MINUS + ' Ended by an inclosure'], risk:2, odds:{"well": 0.6, "dull": 0.25, "ill": 0.15}, effects:`About £60 a year in rabbits and skins, and £15 in a bad year. Goodwill falls while the warren is kept. An inclosure ends it.`,
    name:'A rabbit warren on the common', line:'The lord has free warren over the waste. Thirty acres of the furze are banked round, a lodge is built for a warrener, and two hundred couple of silver-greys are turned down, whose skins go to the hatters and their carcases to Leadenhall.', where:'The Common', cost:250, no:() => F('enclosed') ? 'The common is inclosed, and the lord has no waste left to keep rabbits upon.' : '',
    well:'About £60 a year, when the warrener is honest and the winter soft.', ill:'A bank of turf will not keep a rabbit out of a cottage garden, nor a cottager out of the warren.', state:v => 'Stocked since ' + v.year,
    endLabel:'Give up the warren', end:() => `The warren is given up, and the warrener has his quarter’s wages; but the rabbits, who had no notice, remain.` }
});
const ventureTickCommon = ventureTick;
ventureTick = function(line){ ventureTickCommon(line); if (!S.vent) return; const y = S.year, q = S.season, earn = (label, a) => { line(label, a); if (a > 0) S.yearIncome += Math.round(a); };
  if (live('gravel') && q === 1 && y > vent('gravel').year) earn('Gravel from the pit', live('turnpike') ? 50 : 25);
  if (live('sheepfair')) { if (F('enclosed')) { stopVenture('sheepfair', 'Ended by the award'); S.notes.push('The award has left no common to hold a fair upon. The hurdles are sold at Wyvern, and the dealers are gone to Ilsley.'); }
    else if (q === 2 && y > vent('sheepfair').year) { if (Math.random() < 0.2) earn('Tolls of Hatherley fair, a wet day', 15); else earn('Tolls and pennage of Hatherley fair', 40); } }
  if (live('warren')) { if (F('enclosed')) { stopVenture('warren', 'Ended by the award'); S.notes.push('The award lays the warren to the plough. The warrener is paid off, and the banks are thrown down.'); }
    else if (q === 3 && y > vent('warren').year) { if (Math.random() < 0.25) earn('The warren, after a hard season', 15); else earn('Rabbits and skins from the warren', 60); } }
};
/* What these do to the marks, laid over the reckoning in marks(). */
const marksCommon = marks;
marks = function(){ const m = marksCommon(), put = (k, n, t) => { if (n) { m.why[k].push((n > 0 ? '+' : MINUS) + Math.abs(n) + ' ' + t); m[k] = clamp(m[k] + n, 5, 95); } };
  put('goodwill', F('pound') && !F('enclosed') ? 2 : 0, 'The common stinted'); put('goodwill', F('cricket') ? 2 : 0, 'The cricket ground'); put('standing', F('cricket') ? 1 : 0, 'Cricket against Wyvern');
  put('goodwill', live('gravel') ? -1 : 0, 'The gravel pit'); put('goodwill', live('sheepfair') ? 1 : 0, 'Hatherley fair'); put('standing', live('sheepfair') ? 1 : 0, 'Hatherley fair');
  put('goodwill', live('warren') ? -3 : 0, 'Your rabbits in the cottage gardens');
  put('goodwill', F('covenant') ? 6 : 0, 'The common made sure by deed'); put('standing', F('covenant') ? -2 : 0, 'No improver, by your own deed');
  return m; };
