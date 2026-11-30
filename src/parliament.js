/* ---------- Parliament ----------
   What the squire does with his seat while he is Member for Wyvern. Found on the plan at London, under "The House of Commons", and nowhere while he is out.
   Three standing matters, each set one of three ways, after the manner of the Castle (castle.js): how he votes, how he attends, and what he does for the borough
   between one writ and the next. A setting moves a mark for as long as it stands, may cost money every quarter, and moves Lord Cullerne's regard by the difference.
   Four things to be had once: a speech in print, Mr Speaker's dinner, the garret over the chandelier, and a place under Government.
   True: the Ministers by year; the Speaker's dinners in full dress; speeches printed as "The Substance of a Speech", delivered or not; ladies shut out of the
   gallery in 1778, and listening afterwards at the ventilator in the roof (the earliest dated account is of 1822; its use before that is supposed, not proved);
   a Member taking a place of profit vacates his seat by the Act of 1707 and must be chosen again. Invented: that the squire holds the Green Wax.
   Written in the Hatherley hand (docs/voice/VOICE.md). */
const PLACE_PAY = 220, PLACE_WAIT = 4;
const minister = () => S.year <= 1800 ? 'Mr Pitt' : S.year <= 1803 ? 'Mr Addington' : S.year <= 1805 ? 'Mr Pitt' : S.year === 1806 ? 'Lord Grenville' : S.year <= 1809 ? 'the Duke of Portland' : S.year <= 1811 || (S.year === 1812 && S.season === 0) ? 'Mr Perceval' : 'Lord Liverpool';
const oppMan = () => S.year <= 1805 ? 'Mr Fox' : S.year === 1806 ? 'Mr Canning' : 'Mr Whitbread';
const lodgings = () => inTown() ? 'Upper Brook Street' : 'Half Moon Street';
const parlHas = () => S.parl || {};
function parl(){ if (!S.parl) S.parl = {votes:'own', seat:'great', borough:'none', at:{}}; return S.parl; }
const PARL = {
  votes:{name:'How the Member votes', order:['min', 'own', 'opp'], rest:'own',
    min:{label:'With Ministers', name:() => `Upon ${minister()}’s list at the Treasury`, standing:3, goodwill:-2, cull:-1, mem:'You gave your vote to the Treasury', fx:() => ['army', 'navy'].includes(edmundAt()) ? ['Edmund is remembered at the ' + (edmundAt() === 'navy' ? 'Admiralty' : 'Horse Guards')] : [],
      said:() => `You let the Secretary of the Treasury know, in a note of three lines, that ${minister()} may reckon upon the Member for Wyvern; and upon the morning of the next division a printed card is left at ${lodgings()}, desiring your attendance at four, with your name written in by a clerk who has spelt it right.${T('whig') ? `

Mr Hartopp, who has taken in the Morning Chronicle these twenty years upon the strength of your principles, sends his copy back to the Wyvern news-room with the wrapper unbroken.` : ''}`},
    own:{label:'As you think', name:'A country gentleman, and nobody’s man', cull:0,
      said:() => `You write to nobody; and the Treasury, which keeps the names of its friends in black ink and of its enemies in red, enters the Member for Wyvern in pencil, among forty country gentlemen whom it calls doubtful.`},
    opp:{label:'With Opposition', name:() => `Behind ${oppMan()}, upon the left of the Chair`, standing:-3, goodwill:3, cull:1, mem:'You voted against the Minister',
      said:() => `You cross the floor upon a Tuesday, and take a place on the third bench behind ${oppMan()}, between a brewer and a baronet from Cornwall; and upon the Wednesday the Treasury card, which has come to ${lodgings()} every division morning of the session, does not come.${T('court') && !F('courtLost') && !F('courtSold') ? `

Your sinecure is paid at the Exchequer as before; but the clerk who pays it counts the notes over twice.` : ''}`}},
  seat:{name:'Attendance at the House', order:['every', 'great', 'pair'], rest:'great',
    every:{label:'Every night', name:'At prayers, and there until the House is up', cost:60, bill:'Bellamy’s, and hackney coaches', standing:2, family:-3,
      said:() => `You are in your place at prayers, which keeps it for the night; you dine at Bellamy’s upon a chop and a ${T('bottle') ? 'bottle' : 'pint'} of port, within call of the bell; and when the House is up, at a quarter past three in the morning, you walk home through Palace Yard with a Member for Yorkshire who has not missed a division since the American war.

${hh('Henrietta, who is asleep when you come in, and gone out when you wake, leaves her messages with the footman.', 'Henrietta’s letters from Bath lie four days upon the table with their seals whole.')}`},
    great:{label:'When sent for', name:'Up for the great divisions',
      said:() => `You go up for the Budget, for the Mutiny Bill, and for whatever the Treasury has underlined three times; and through the rest of the session your second hat hangs in the Members’ cloak-room, in the charge of a doorkeeper, to whom you give a guinea at Christmas for knowing the peg.`},
    pair:{label:'Paired', name:'Paired for the session, and at Hatherley', standing:-2, family:2, fx:() => ['No point of Standing each quarter for sitting'],
      said:() => `Colonel Strutt, who sits for a borough in Suffolk, and votes upon the other side, wishes to be at Newmarket; you wish to be at Hatherley; and the two of you having shaken hands upon it in the lobby, neither vote is given for the session, and you are at home to see the ${['ewes lamb', 'hay cut', 'wheat carried', 'ditches scoured'][S.season]}.`}},
  borough:{name:'The borough of Wyvern', order:['open', 'sub', 'none'], rest:'none',
    open:{label:'Open house', name:'The long room at the George, every market day of the recess', cost:80, bill:'The George at Wyvern, for the burgage holders', goodwill:1, poll:0.15, fx:() => ['The seat a good deal safer at the next writ'],
      said:() => `The long room at the George is bespoke in your name for every market day of the recess, with a round of beef, a cheese, and a cask of the landlord’s October. The one-and-thirty burgage holders of Wyvern sit down to it to a man; and the landlord, who makes out his reckoning by heads, reports that the Castle’s fourteen have eaten for twenty.`},
    sub:{label:'Subscribe', name:'Guineas to the pump, the organ and the widows', cost:26, bill:'Subscriptions at Wyvern', poll:0.06, fx:() => ['The seat a little safer at the next writ'],
      said:() => `Five guineas go to the mending of the town pump, ten to the organ, and ten to the widow of a burgage holder in Pig Lane, whose son comes into the plot at Michaelmas; and the Mayor, in returning thanks, lets fall that the clock upon the market house has not gone since the year ’91.`},
    none:{label:'Leave it', name:'Nothing until the writ comes',
      said:() => `The George has no orders from you, and the pump no guineas; and Lord Cullerne’s agent, who is in Wyvern every Thursday, takes to paying for the ringers’ beer.`}} };
const parlAt = dial => (F('mp') && parlHas()[dial]) || PARL[dial].rest;
const parlOf = dial => PARL[dial][parlAt(dial)];
const say = v => typeof v === 'function' ? v() : v;
/* What the seat adds at a poll, and to Edmund's interest; and whether the Member is away from it. */
const parlPoll = () => parlOf('borough').poll || 0;
const parlInterest = () => F('mp') && parlAt('votes') === 'min' ? 1 : 0;
const parlAway = () => parlAt('seat') === 'pair';
const placeHeld = () => !!F('mp') && !!parlHas().place && !parlHas().placeLost;

/* What Parliament adds to the marks: rows of [meter, points, the reason shown]. */
function parlMark(){ const out = []; if (!F('mp')) return out;
  for (const dial in PARL) { const h = parlOf(dial), nm = PARL[dial].name + ': ' + h.label.toLowerCase(); for (const k of ['standing', 'goodwill', 'family']) if (h[k]) out.push([k, h[k], nm]); }
  if (placeHeld()) out.push(['goodwill', -3, 'A placeman']);
  return out; }
function parlFx(dial, lvl){ const h = PARL[dial][lvl], out = [], d = (h.cull || 0) - (parlOf(dial).cull || 0);
  for (const k of ['standing', 'goodwill', 'family']) if (h[k]) out.push((h[k] > 0 ? '+' : '−') + Math.abs(h[k]) + ' ' + ({standing:'Standing', goodwill:'Goodwill of the parish', family:'Peace of the household'})[k]);
  if (d) out.push((d > 0 ? '+' : '−') + Math.abs(d) + ' Lord Cullerne'); if (h.fx) out.push(...h.fx());
  if (dial === 'votes' && lvl !== 'min' && placeHeld()) out.push('The Green Wax is given to another');
  if (dial === 'seat' && lvl === 'pair' && placeHeld()) out.push('The Green Wax is not paid while you are paired');
  return out; }

const PARL_LOTS = {
  speech:{name:'Your speech in print', cost:12, cut:() => F('memSpoke') ? 'events/member-maiden' : 'events/member-register', fx:['+2 Standing', '+1 Goodwill of the parish'],
    line:() => F('memSpoke') ? 'Two hundred and fifty copies in octavo, of Mr Stockdale in Piccadilly, to go down under your own franks.' : 'Two hundred and fifty copies in octavo, of Mr Stockdale in Piccadilly. It need not have been spoken.',
    title:'The Substance of a Speech',
    text:() => F('memSpoke') ? `The reporters sit in the back row of the gallery, where they are forbidden to write, and are not prevented; and the gentleman from the Morning Chronicle, who took down your speech of Tuesday, gave it four lines in the next day’s paper, of which one was “(a laugh)”.

You therefore write it out fair yourself, with those improvements which occurred to you in the chaise; and Mr Stockdale of Piccadilly strikes off two hundred and fifty copies in octavo, upon good paper, at twelve pounds, under the title of “The Substance of a Speech delivered in the House of Commons by ${inFull()}, Member for Wyvern.”

They go down into Berkshire under your own franks, ten a day. ${vicar()} has one, and the Mayor, and every tenant who can read; and Mr Hartopp, having gone through his with a pencil, sends over to enquire whether the figures for oats, upon the ninth page, are the Member’s own.`
      : `You have risen eleven times to catch the Speaker’s eye, and upon the eleventh were looking full at him when he called a gentleman behind you. The speech is written, notwithstanding; and ${hh('Henrietta has heard it', 'Henrietta has had it by the post at Bath')}.

As a speech may be printed whether it was delivered or no, provided that the title page be honest, Mr Stockdale of Piccadilly strikes off two hundred and fifty copies in octavo, at twelve pounds, of “The Substance of a Speech intended to have been spoken in the House of Commons by ${inFull()}, Member for Wyvern.”

They go down into Berkshire under your own franks, ten a day; and at the Wyvern news-room, where a copy lies upon the table between the Mercury and the Farmer’s Magazine, it is the opinion of the room that the Member spoke uncommonly well.`,
    go:() => { add({standing:2, goodwill:1}); }},
  dress:{name:'Mr Speaker’s dinner', cost:45, cut:() => 'events/member-bellamy', fx:['+3 Standing'],
    line:() => 'He dines the House by forties, and nobody sits down but in full dress. A Court suit, with the bag and the sword.',
    title:'In a Bag and Sword',
    text:() => `Mr Speaker dines the House by turns through the session, forty at a time; and it is the rule of his table that no Member sits down to it but in full dress, with a bag to his hair and a sword at his side.

Yours is made in Cork Street, of mulberry cloth with cut steel buttons, at five-and-forty pounds. You are put between a Scotch baronet and a Member for Liverpool; there are two soups; and when the cloth is drawn Mr Speaker takes wine with every gentleman at the table in his turn, and names each of them, without a paper, by his borough.

“Wyvern,” says the Speaker; and bows.

${T('soldier') || T('captain') ? 'You go down the stairs afterwards with your left hand upon the hilt, as you were taught; and the footman who is posted upon the third step, to catch such gentlemen as are not used to a sword, has nothing to do.' : 'Upon the stairs going down, the sword gets between your legs; and you are caught by a footman who is posted upon the third step for that purpose.'}`,
    go:() => { add({standing:3}); }},
  ladies:{name:'A seat for Henrietta, above the chandelier', cost:1, verb:'Take her', cut:() => '', fx:['+3 Peace of the household', '+1 Henrietta'],
    why:() => F('henriettaAway') ? 'Henrietta is at Bath.' : '',
    line:() => 'No lady is suffered in the gallery. There is a garret over the ceiling, and a doorkeeper with a candle.',
    title:'Above the Chandelier',
    text:() => `No lady has been suffered in the gallery of the House since the year ’78, when sixty of them were desired to withdraw, and were two hours in doing it. But over the ceiling of the chapel, where the heat of the great chandelier is carried off through a lantern in the roof, there is a garret; and round the lantern a kind of sentry-box, of deal boards, with eight holes in it.

Henrietta goes up by the back stairs behind a doorkeeper with a candle, who has a guinea for it, and sits two hours upon a broken chair, with her face to one of the holes and the smoke of the candles in her eyes. She sees the mace, half the table, and the top of the Speaker’s wig; and she hears, by her own account, every word.

It is the night of your question upon the Wyvern turnpike. She tells you at supper that the gentleman who answered you had a very fine voice; and that there is a place worn bare upon the crown of your head, of which she had not been aware.`,
    go:() => { add({family:3}); reg('henrietta', 1, 'You took her to hear you in the House'); }},
  place:{name:'A place under Government', cost:200, verb:'Accept it', cut:() => 'events/member-whip', fx:['+' + fmt(PLACE_PAY) + ' a year while you sit and vote with Ministers', '−3 Goodwill of the parish'],
    why:() => parlHas().placeLost ? 'The Treasury does not give twice.' : parlAt('votes') !== 'min' ? 'A place is for a friend of Ministers, and you do not vote with them.' : S.t - (parlHas().minSince || 0) < PLACE_WAIT ? 'The Treasury gives nothing for a vote which it has had less than a year.' : '',
    line:() => 'The Surveyorship of the Green Wax, in the Exchequer. Your seat is vacated by accepting it, and Wyvern must return you again.',
    title:'The Green Wax',
    text:() => `The Surveyor of the Green Wax is an officer of the Court of Exchequer, who had formerly the oversight of such fines as went down to the sheriffs under a green seal; and he has at present two hundred and sixty pounds a year, a deputy in Chancery Lane who does for forty of it whatever is done, and no occasion to learn in what part of Westminster the Exchequer stands.

It is in the gift of the Treasury, the last holder being dead at Cheltenham; and the Secretary names it to you behind the Speaker’s chair, in the time that it takes him to find his snuff-box.${T('court') && !F('courtLost') && !F('courtSold') ? ' It will be paid you, he says, at the same window as the other.' : ''}

As a Member who takes a place of profit under the Crown has vacated his seat ever since the statute of Queen Anne, a new writ is moved for Wyvern upon the Friday. You go down; you are proposed at the market cross by the Mayor, nobody having had notice enough to oppose you; and you are chaired, dined, and returned again within the week, for two hundred pounds, of which the ringers have eleven.`,
    go:() => { parl().place = S.year; }} };

function parlList(){ const c = parlHas(), open = S.phase !== 'end' && !S.dead, shut = open ? '' : 'The books are closed.', at = c.at || {};
  const dials = Object.keys(PARL).map(dial => { const D = PARL[dial]; return {id:dial, name:D.name, levels:D.order.map(lvl => { const h = D[lvl], now = parlAt(dial) === lvl;
    const why = now ? '' : shut || (at[dial] === S.t ? 'Changed once this season already.' : '');
    return {id:lvl, label:h.label, name:say(h.name), now, can:!now && !why, why, yearly:h.cost || 0, fx:parlFx(dial, lvl)}; })}; });
  const lots = []; for (const id in PARL_LOTS) { const L = PARL_LOTS[id]; if (L.if && !L.if()) continue; const done = (c.had || {})[id], state = done ? 'done' : 'open';
    const why = done ? '' : shut || (L.why ? L.why() : '') || (S.money < L.cost ? 'The purse will not stand ' + fmt(L.cost) + '.' : '');
    lots.push({id, name:L.name, line:L.line(), cost:L.cost, verb:L.verb || 'Pay for it', state, note:done ? (id === 'place' ? (placeHeld() ? 'Held since ' + done : 'Given to another') : 'Done, ' + done) : '', why, can:!done && !why, fx:L.fx}); }
  return {member:!!F('mp'), since:S.mpSince || 1796, minister:minister().replace(/^the /, 'The '), said:c.said || '', place:placeHeld(), dials, lots}; }

function setParl(dial, lvl){ if (!F('mp')) return false; const row = parlList().dials.find(d => d.id === dial), o = row && row.levels.find(l => l.id === lvl); if (!o || !o.can) return false;
  const h = PARL[dial][lvl], d = (h.cull || 0) - (parlOf(dial).cull || 0), c = parl(), had = placeHeld();
  c[dial] = lvl; c.at[dial] = S.t; if (dial === 'votes') { if (lvl === 'min') c.minSince = S.t; else delete c.minSince; }
  if (d) reg('cullerne', d, h.mem);
  c.said = h.said(); if (had && dial === 'votes' && lvl !== 'min') { c.placeLost = S.year; c.said += '\n\n' + placeGone(); }
  S.journal.unshift({when:stamp(), title:'Parliament', did:PARL[dial].name + ': ' + say(h.name).charAt(0).toLowerCase() + say(h.name).slice(1)}); save(); render(); return true; }
const placeGone = () => `The Surveyorship of the Green Wax is given within the week to a Member for a Cornish borough; and the deputy in Chancery Lane writes to enquire where he shall send the books, which nobody had told you there were.`;
function takeParl(id){ if (!F('mp')) return false; const x = parlList().lots.find(l => l.id === id); if (!x || !x.can) return false; const L = PARL_LOTS[id], c = parl();
  const text = L.text(); S.money -= L.cost; c.had = c.had || {}; c.had[id] = S.year; L.go(); c.said = '';
  S.journal.unshift({when:stamp(), title:'Parliament', did:L.name + ', ' + fmt(L.cost)}); save(); render();
  if (typeof onPage === 'function' && onPage()) { const cut = L.cut(); holdUp(L.title, text, cut && artURL(cut) ? cut : placeCut('london'), L.cost); }
  return true; }

/* The quarter's reckoning with the House. */
function parlQuarter(line){ const c = S.parl; if (!c) return; c.said = '';
  if (c.place && !c.placeLost && !F('mp')) { c.placeLost = S.year; S.notes.push(`As the Green Wax was given to the Member for Wyvern, and you are no longer he, it is given within the month to the gentleman who is; and the deputy in Chancery Lane sends his last account, with a balance of four shillings in your favour.`); }
  // Out of the House, the three matters go back to rest, and the Treasury's year is to be served again from the day he next gives it his vote.
  if (!F('mp')) { for (const dial in PARL) { const now = c[dial], rest = PARL[dial].rest; if (now && now !== rest) { const d = (PARL[dial][rest].cull || 0) - (PARL[dial][now].cull || 0); if (d) reg('cullerne', d); c[dial] = rest; } } delete c.minSince; return; }
  for (const dial in PARL) { const h = parlOf(dial); if (h.cost) line(h.bill, -h.cost / 4); }
  if (placeHeld() && !parlAway()) line('Surveyor of the Green Wax, less the deputy', PLACE_PAY / 4); }
