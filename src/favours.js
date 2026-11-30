/* Favours in hand. What the heir does not lay out upon himself at the opening goes into the Hall with him, three at the most (traits.js, engine.js newGame).
   A favour is spent in one of two ways: upon a paper that prints an answer for it, marked with a green dot where a price would stand; or upon the paper of a
   thing just paid for, where it brings a third of the money back. A few answers, spread over the years, earn one. When none is in hand the slip says nothing of them.
   Written in the Hatherley hand (docs/voice/VOICE.md). Whoever is obliged is "under an obligation to Hatherley", so that the words serve a favour left by the uncle and one earned since. */

/* An answer that costs a favour. It is printed last upon its paper, and only while a favour is in hand. */
function owedOn(id, t, go, more){ const e = byId(id); if (!e) return; e.choices.push(Object.assign({t, fav:true, go}, more, {if:() => favLeft() > 0 && (!more || !more.if || more.if())})); }
/* An answer that earns one: once in a life for each, and never beyond three in hand. The paper's own words are left as they stand. */
function gainFavour(key){ if (!S.owedBy) S.owedBy = {}; if (S.owedBy[key] || favLeft() >= FAV_MAX) return false; S.owedBy[key] = S.t + 1; S.favours = favLeft() + 1; return true; }
function earnOn(id, t){ const e = byId(id), c = e && e.choices.find(x => x.t === t); if (!c) throw new Error('favours.js: no such answer upon ' + id + ': ' + t);
  const go = c.go; c.go = function(){ const said = go.apply(this, arguments); gainFavour(id); return said; }; }

/* ---------- spent upon a paper ---------- */
owedOn('ballot', 'Ride over to Sir Gilbert Ansty, who is obliged to the Hall.', () => { add({goodwill:3});
  return `Sir Gilbert Ansty, who is a Deputy Lieutenant, and who is under an obligation to Hatherley of which he has more than once been heard to speak, hears you out in his gun room; and at the end of it he asks only how tall the man is.

On Saturday the balloted men are brought before the meeting at the Town Hall, where a serjeant stands Will Tanner against the door-post without his shoes, lays a ruler upon his head, and calls him five feet three inches and three quarters; the Act requiring five feet four.

Will has measured five feet seven in your stable these six years. He walks home beside your horse, and says nothing as far as the lodge.

“I never knew I was so short, sir.”`; });

owedOn('windows', 'Send for the surveyor of taxes, who is obliged to the Hall.', () => { add({family:2, standing:1});
  return `Mr Docwra, the surveyor of taxes for this division, who is under an obligation to Hatherley, and would be glad to be out from under it, comes upon Thursday and walks the north front with his book.

A window that lights a dairy or a cheese room pays nothing, provided the word is painted over it in letters of two inches; and Mr Docwra, having looked for some time at the still room, at the back stairs, and at the maids’ attic, gives it as his opinion that he has seldom seen so much cheese kept in one house.

The painter is a day about it. Eleven windows are struck out of the assessment; and Sarah, who has slept in the attic these four years, goes up to bed that night under the words CHEESE ROOM.`; });

owedOn('edmundFuture', 'Write to General Maunsell, who is obliged to the Hall, for an ensigncy.', () => { fl('edmund','army'); add({family:-1}); reg('edmund',3,'You got him his colours without purchase'); reg('henrietta',-2,'You sent her son to the wars');
  return `You write to General Maunsell, who is at Bath for his liver, and who is under an obligation to Hatherley which he has acknowledged every Christmas with a brace of pheasants, and in no other manner.

His answer is a fortnight in coming, and is in a shaking hand. He has been to the Horse Guards; he was kept two hours in a passage among the widows; and he begs that the account between the two houses may now be considered as closed.

Within the month the Gazette has it: “52nd Foot. Edmund ${S.sur}, Gent., to be Ensign, without purchase.”

${hh(`Henrietta, who had reckoned upon four hundred and fifty pounds to keep him at home, goes upstairs to count his shirts.`, `Henrietta, who had reckoned upon four hundred and fifty pounds to keep him at home, writes from Gay Street to ask how many shirts he has.`)}`; });

owedOn('navCommission', 'Write to Admiral Garnault, who is obliged to the Hall.', () => { fl('navLtAt', S.year); reg('edmund',2,'You had him made Lieutenant by a friend at the Board');
  return `You have one. Admiral Garnault has sat at the Board these two years, and is under an obligation to Hatherley of older date than his flag; and you write him four lines, of which the last names the obligation.

He answers by return of post, and at no greater length.

“Sir, It is done. I had hoped you had forgot it. Garnault.”

Steel’s List for the month following has Edmund among the Lieutenants, nine names from the bottom; and Captain Holloway, who was not asked to write, writes notwithstanding, to enquire who the young man’s friends may be, having always understood him to have none.`; });

owedOn('taxCaught', 'Ask Mr Spurling what the Hall has paid him these twenty years.', () => { fl('taxDodge', false); fl('taxHonest'); add({money:-200});
  return `“Mr Spurling. How long had you my uncle’s will in that box?”

“Nineteen years, sir.”

“And what had you a year from him, for the keeping of it?”

Spurling takes his finger from the totals, and looks for some time at the clerk, who looks at the window. It is then discovered that a return made upon an old rent book is a return made in error; that an error carries no surcharge; and that the arrears, upon a fresh computation, are two hundred pounds.

You write the draft. The paper of 1791 goes back into the tin box; and of the whole business nothing is heard at the George.`; }, {note:'£200'});

owedOn('clarke', 'Burn it, and write to Colonel Strangways, who is obliged to the Hall.', () => { fl('major'); add({standing:1}); reg('edmund',2,'You got him his majority without purchase');
  return `Mr Dawlish’s letter goes upon the fire; and you write one of your own to Colonel Strangways at the Horse Guards, who is under an obligation to Hatherley, and who has been all this winter the one man in that building whom nobody suspects.

He replies that a Majority in the 52nd is vacant by a death at Corunna, and not by Mrs Clarke; that it is at present the Duke’s wish to be seen giving such things away; and that Captain ${S.sur}’s name went in upon Tuesday.

“52nd Foot. Captain ${S.sur} to be Major, without purchase.”

Edmund reads it at breakfast, and asks whom he is to thank; and being told, he writes the Colonel a letter of four sides, which you advise him to make one.`; });

/* ---------- earned ---------- */
earnOn('bank', 'Stand on the bank steps and declare you will take Tidmarsh’s paper.');
earnOn('canal', 'Take one, to be civil.');
earnOn('poacher', 'Fine him five pounds, and lend him the five pounds.');
earnOn('battue', 'Go, and fire wide all day.');
earnOn('census', 'Go round with Nokes yourself.');
earnOn('ballot', 'Buy him a substitute.');
earnOn('jubilee', 'Release the parish debtors from Wyvern lock-up, as the King asks.');

/* ---------- spent upon a thing just paid for ---------- */
/* The paper of an undertaking, a work or a lot (ventpapers.js) offers it once, when the thing cost ninety pounds or more: a third comes back, and never above three hundred. */
const EASE_MIN = 90, EASE_MAX = 300;
const easeOf = cost => Math.min(EASE_MAX, Math.round(cost / 3 / 5) * 5);
const canEase = () => !!VENTUP && !VENTUP.eased && !VENTUP.owed && favLeft() > 0 && VENTUP.cost >= EASE_MIN;
const EASED = [
  back => `The account goes first to Mr Spurling, who knows of a gentleman concerned in the business that is under an obligation to Hatherley; and it comes back from Wyvern receipted, and the less by ${fmt(back)}.`,
  back => `It is recollected, before the money is sent, that one of the parties owes the Hall a kindness. He is written to; and he strikes ${fmt(back)} from the bill with his own pen, adding that he hopes he may now be thought to have paid.`,
  back => `A note of two lines goes with the order, which names an old obligation and no figure. The figure is supplied in the answer: ${fmt(back)} abated, and compliments.`];
function easeVent(){ if (!canEase()) return; const back = easeOf(VENTUP.cost); S.money += back; S.favours = favLeft() - 1; S.easedN = (S.easedN || 0) + 1;
  VENTUP.text += '\n\n' + EASED[(S.easedN - 1) % EASED.length](back); VENTUP.eased = back; save(); showVentPaper();
  for (const el of document.querySelectorAll('#ventplate, #ventplate .sheet, #ventplate .pside')) el.scrollTop = el.scrollHeight; }
const easeHTML = () => canEase() ? `<div class="choices"><button class="choice" onclick="easeVent()"><span>Call in a favour.</span><em><span class="fav pos" aria-label="A favour">●</span> ${tinted('+' + fmt(easeOf(VENTUP.cost)))}</em></button></div>` : '';

/* ---------- told at the door ---------- */
/* The heir who comes in with a favour in hand is shown the half-sheet before anything else is asked of him. */
function owedPaper(){ const n = favLeft(); if (!n || typeof document === 'undefined') return; if (!S.plates) S.plates = [];
  const text = `Mr Spurling, having given up the keys, has one paper left in the tin box; and he is some time in deciding whether it goes with the estate.

It is a half-sheet in your uncle’s hand, headed “Owing to me”, and there is not a sum of money upon it. Your uncle, it appears, did in forty years a good many people a service; he wrote every one of them down; and he had most of them back, in venison, or in votes, or in a word to the Bishop. There stand uncancelled at his death ${['', 'one name', 'two names', 'three names'][n]}.

“They are gentlemen who pay, sir,” says Mr Spurling. “But I should not present ${n > 1 ? 'any one of them' : 'it'} twice.”`;
  S.plates.push({key:'owed', title:'Owing to Me', src:artURL('opening/owed') ? 'opening/owed' : 'opening/will', did:'', pub:quarterDay(), say:''}); save();
  VENTUP = {text, n:S.plates.length, cost:0, owed:n}; showVentPaper(); }
