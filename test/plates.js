// Plays the built page through many papers and checks that every outcome is struck as its own plate:
// the plate shown after an answer carries that paper's title, a fresh number, and the cut that paper showed.
// Usage: node test/plates.js [papers]   (after ./build.sh)
const {chromium} = require('playwright');
(async () => {
  const want = +process.argv[2] || 100, page = process.env.PAGE || require('path').resolve(__dirname, '..', 'index.html'), b = await chromium.launch(), p = await b.newPage({viewport:{width:1360,height:900}}), bad = [];
  p.on('pageerror', e => bad.push('page error: ' + e.message));
  await p.goto('file://' + page); await p.waitForTimeout(1000);
  await p.click('#keys'); await p.waitForTimeout(200); await p.click('#takeit'); await p.waitForTimeout(300);
  const r = await p.evaluate(want => {
    const out = {papers:0, second:0, bad:[]};
    for (let g = 0; g < 6000 && out.papers < want && S.phase !== 'end'; g++) {
      if (S.phase === 'event') {
        const e = byId(S.pending), shown = eventCut(e) || placeCut(eventPlace(e)); S.plateCut = shown; const n = S.plates.length; out.papers++;
        if (S.t === out.lastT) out.second++; out.lastT = S.t;
        choose(0); planSync(); strike();
        const mine = S.plates.slice(n).filter(x => x.title === e.title && x.key.startsWith(S.t + ':outcome')).pop(), plainCut = mine && (mine.src === shown || mine.src.startsWith(shown + '-'));
        if (S.phase !== 'outcome') { /* a paper that goes straight on to an undertaking is struck as that */ }
        else if (S.plates.length <= n || !mine ) out.bad.push(e.id + ' at t' + S.t + ': no plate of its own (' + n + ' -> ' + S.plates.length + ') ' + S.plates.slice(n).map(x => x.key + '=' + x.title).join('; '));
        else if (mine.title !== e.title) out.bad.push(e.id + ': plate titled ' + mine.title);
        else if (!plainCut) out.bad.push(e.id + ': plate cut ' + mine.src + ', paper showed ' + shown);
        else if (S.plates[S.plates.length - 1] === mine && !plateViewHTML().includes(mine.src)) out.bad.push(e.id + ': outcome view does not carry ' + mine.src);
      } else if (S.phase === 'undertake') undertake(0); else next();
    } return out; }, want);
  console.log('papers', r.papers, '| in a quarter that had already had one', r.second); for (const x of r.bad.slice(0, 20)) console.log('FAIL', x);
  for (const x of bad) console.log('FAIL', x);
  await b.close(); process.exit(r.bad.length || bad.length || r.papers < want || !r.second ? 1 : 0);
})();
