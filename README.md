# Hatherley Combe

A role-playing estate game set in Berkshire between 1795 and 1815. You inherit two thousand acres, a mortgage, a steward who smiles like a ledger, and twenty-one years of war, dearth and county society. One season to a turn.

**Play it:** open `index.html` in any browser. No install, no server.

## What is in it

- 84 seasons, each with the quarter's accounts, somebody waiting in the hall, and one undertaking of your own choosing.
- A point-buy at the start: five headings (past, fortune, marriage, name in the county, character) and three favours to balance between them.
- About sixty written events. Half are pinned to the calendar (the Speenhamland meeting of 1795, the Bank Restriction, the income tax, the dearth of 1800, the first Census, the Peace of Amiens, the invasion beacons, Trafalgar, the Jubilee, General Ludd, the Corn Bill, Waterloo). The rest wander in when their conditions suit.
- Thirteen people who remember what you did to them, and act on it years later.
- A working estate: rents (indulgent, customary or rack), a home farm sold at each year's real wheat price, poor rates, land tax, Mr Pitt's income tax at its historical rates, a mortgage, and ten works (drains, cottages, a school, a new front to the Hall) that may be put in hand at any time, two at once, without using up the season.
- An ending written for you by the Reading Mercury.

## Layout

```
src/data.js        prices, harvests, people, news
src/traits.js      advantages and encumbrances for the making of a squire
src/engine.js      seasons, ledger, undertakings, saves, the reckoning
src/estate.js      the rent roll: farms, leases, ventures, household, society, credit
src/common.js      the Common while it lies open
src/farmworks.js   each farm's own works and venture
src/castle.js      Lord Cullerne: the votes, his court, the game, and what may be bought of him
src/king.js        Mr Robinson: the King's physicians take a farm, at three times its rent, for nobody knows how long
src/events1.js     the fixed calendar
src/events2.js     the wandering pool
src/events3.js     one paper for each choice made at the inheritance
src/events4.js     the Post-Captain at the Grange
src/events5.js     the squire's past and character, made to tell
src/ventpapers.js  the papers a venture opens (with ventpapers.css)
src/hallvents.js   four ventures at the Hall: the pigeon-house, white poppies for opium, pines for Mr Gunter, Mrs Bunce's sauce
src/churchvents.js three ventures about the church: the old Rectory let to a gentleman, pew rents, a proprietary chapel at Wyvern
src/swindles.js    two swindles kept for a rich squire: Georgia land grants, and a silver mine in Peru
src/honours.js     the knighthood and the baronetcy: a paper and a plate each, and two papers after
src/peerage.js     the Irish viscountcy: its eight requisites (PEER), the room that opens three times, Mr Winch's paper, and two papers after
src/endings.js     how the life ends, and its last plate (with endings.css)
src/plan.js        the plan of the estate and the plates (with plan.css)
src/planart.js     where each drawn piece sits on the plan
src/stock.js       the beasts and the traffic on the plan
src/sayat.js       where the speaker's mouth is on each cut
src/sayroom.js     where a balloon may hang on each cut (made by tools/balloons/build.py)
src/opening.js     the two plates before the first quarter: the will read, and the making of a squire (with opening.css)
src/ui.js          the ledger (with style.css)
src/sound.js       the sounds of the house, silent until turned on
build.sh           stitches src/ into index.html and lists art/ for the page
test/sim.js        plays hundreds of random lives to catch errors and check balance
test/oldsaves.js   loads saves from earlier builds and plays them out
test/peerage.js    gives a random squire every requisite as the room opens and plays on: the paper comes, the style changes everywhere, the last plate
test/personas.js   shuts and opens an idle squire's book every season, then plays every persona of the sim
tools/play.js      walks the built page at desk and phone widths
tools/voicecheck.js  the checker for docs/voice/VOICE.md
tools/site.sh      lays out a folder a plain web host can serve
tools/press.py     presses art/ for the web: AVIF, two sizes and a few more by rule, the icons on one sheet (site.sh calls it)
tools/weigh.js     counts what a laid-out site sends a desk, a small laptop and a phone
tools/life.js      plays a whole life on a laid-out site by real clicks and counts every byte sent, and the widest each kind of picture was shown
tools/thin.js      takes the comments and spare spaces out of the site's page (site.sh calls it; wants esbuild, and goes without if there is none)
```

After changing anything in `src/`, run `./build.sh`, then `node test/sim.js 500`. The random squire of the sim acts every season; `node test/personas.js` plays the ones who do not, and is to be run whenever saving, `newGame` or a clock in `S` is touched.

## Writing an event

```js
ev({ id:'unique', from:1797, to:1805, weight:2, cond:() => !F('someFlag'),
  title:'A Title',
  text:() => `What walks in.`,
  choices:[
    {t:'What you do.', note:'£40', go:() => { add({money:-40, goodwill:3}); reg('pryor', 1, 'What he will remember'); return `What comes of it.`; }}
  ]});
```

`fixed:'1800-2'` pins an event to a year and season (0 spring, 3 winter). `follow:true` marks one that only arrives through `later('id', seasons)`.

House rules for the prose: British spelling, no em dashes, nothing the period would not recognise, and the joke goes in the detail.

## Pictures on the web

`art/` holds every picture as it was made, and the page opened from the folder uses them so. Put a new one in its folder and run `./build.sh`; nothing else wants telling.

`tools/site.sh <folder>` lays out what a host serves. It runs `tools/press.py`, which turns each picture into AVIF under `p/`, once at a desk size and once smaller for a phone or a small laptop (the widths for each folder are the `RULES` table at its head), with the smaller size again in WebP for a browser that cannot read AVIF. A plate is shown about 560 wide on a desk, so only a sharp screen is sent the desk size of one (`artAt()` in `src/ui.js`), packs `art/icons/` into a single sheet, and writes a `PRESS` table into the site's page so that `artAt()` in `src/ui.js` can find them. A pressed file carries a mark of its contents in its name, and `_headers` tells Netlify that browsers may keep it for a year; redraw a picture and its name changes with it. In the sources, make a picture's address with `artURL()` or `artAt()` and never write `art/` into a string, or the site will ask for a file it has not got. `node tools/weigh.js <folder>` reports what the page sends for and names anything missing.

A redrawn picture leaves the host under its old name the moment a new site is laid out, and a page still open from before would ask for it in vain. `press.py` therefore lays the table beside the page as `press.json`; a picture that fails sends for it once and is asked for again by its new name (`lostPic()` in `src/ui.js`). One that still cannot be had is taken out of its frame, balloon and all.

## Pacing

There are more papers than quarters. `src/pacing.js` decides which comes up: a dated paper keeps its day and has the quarter to itself; then a quest or family paper whose years are running out; then whatever a chain has queued; then a loose draw. A second paper may follow the first, and an undertaking in the season's business may carry a paper of its own theme (goodwill, standing, household, London), named under it. Never more than two papers in a quarter. A paper may instead belong to one piece of business and to nothing else (`by:'sessions'`): it is never drawn loose, and that business brings it for certain when its occasion allows. The Jem Pryor appeal and its three sequels (`src/pryor.js`) come this way.

A paper's rank and theme are read from its own words, so a new paper needs no marking; it may say `rank:`, `theme:` or `hazard:true` outright if the reading is wrong. The dials are in `PACE` at the top of the file.

`PACE=1 node test/sim.js 300` prints the pacing report; `PACE=old` prints it for the old order, to compare.

The last two years are nearly all dated, so a chain that ends there is given room: in the last `PACE.dusk` quarters a queued paper follows a dated one at once, and in the last `PACE.last` a third paper may be read if it is queued. `STUCK=1 node test/sim.js 1000` lists every queued paper of those years, how long it lay, and how often it was still unread when the book shut.

## Saves

The game writes itself to the browser's `localStorage` at every choice and every quarter, and the page resumes the estate in hand when it loads. A save carries `S.v`, the `SAVE_VERSION` that wrote it. `load()` in `src/engine.js` never discards an older save: `mend()` runs the numbered steps in `MENDS`, then fills in whatever a new estate has and the old one lacks, and keeps a copy of the save as it was under `hatherley-combe-save-before`.

Adding a field, a person or a table needs nothing. Renaming or reshaping something a save holds needs a step in `MENDS` and `SAVE_VERSION` raised by one. Do not change `SAVE_KEY`.

`node test/oldsaves.js` loads saves written by earlier builds into this one and plays each to the end. Run it before a deploy.

A new estate must begin with every clock it will ever keep (`duty`, `laid`), or `mend()` cannot tell a squire who never rode from a book too old to have the column. `node test/personas.js` holds that line: it shuts and opens an idle squire's book each season and wants it back unchanged.
