// Weighs a whole life: serves a laid-out site (tools/site.sh), plays it through by real clicks from the will to the last plate, and counts every byte sent for.
// The page is counted gzipped, as a host would send it. Usage: node tools/life.js <site folder> [desk|small|phone] [lives] [sound]
// "sound" turns the sound on at the door, to weigh what an ear costs. Lives differ by the dice, so weigh three or more and read the middle one.
const {chromium} = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const root = path.resolve(process.argv[2] || '.'), tag = process.argv[3] || 'desk', lives = +process.argv[4] || 1, ear = process.argv[5] === 'sound';
const KIT = {desk: {viewport: {width: 1920, height: 1080}}, small: {viewport: {width: 1366, height: 768}}, phone: {viewport: {width: 390, height: 800}, deviceScaleFactor: 3, isMobile: true, hasTouch: true}};
const TYPES = {html: 'text/html; charset=utf-8', json: 'application/json', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif', mp4: 'video/mp4', mp3: 'audio/mpeg', m4a: 'audio/mp4'};
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])), g = f.endsWith('/') ? f + 'index.html' : f;
  fs.readFile(g, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, {'content-type': TYPES[g.split('.').pop()] || 'application/octet-stream', 'cache-control': 'max-age=31536000'}); r.end(d); }); });
srv.listen(0, async () => {
  const url = 'http://127.0.0.1:' + srv.address().port + '/', b = await chromium.launch(), errs = [], all = [];
  for (let L = 0; L < lives; L++) {
    const c = await b.newContext(KIT[tag]), p = await c.newPage(); let n = 0, bytes = 0, door = 0; const by = {}, miss = []; const fit = {};
    p.on('pageerror', e => errs.push(e.message));
    p.on('response', async r => { if (r.status() === 404) miss.push(r.url()); try { let d = await r.body(); if (/html|json/.test(r.headers()['content-type'] || '')) d = zlib.gzipSync(d); n++; bytes += d.length;
      const k = r.url().slice(url.length).split('?')[0].split('/').slice(0, -1).join('/') || 'page'; by[k] = (by[k] || 0) + d.length; } catch (err) {} });
    const click = async sel => { for (const e of await p.$$(sel)) if (await e.isVisible() && await e.isEnabled()) { const v = []; for (const x of await p.$$(sel)) if (await x.isVisible() && await x.isEnabled()) v.push(x);
      try { await v[Math.floor(Math.random() * v.length)].click({timeout: 3000}); } catch (x) { return false; } await p.waitForTimeout(120); return true; } return false; };
    await p.goto(url); await p.waitForTimeout(4000); door = bytes;
    if (ear) { await click('#hush'); await p.waitForTimeout(1500); }
    await click('#keys'); await p.waitForTimeout(400); await click('#takeit'); await p.waitForTimeout(2500);
    for (let i = 0; i < 2500; i++) {
      const s = await p.evaluate(() => S ? {ph: S.phase, up: PLATEUP, view: VIEW, sheet: SHEET} : null);
      if (!s || s.ph === 'end') break;
      if (i % 3 === 0) for (const [k, w, nat] of await p.evaluate(() => [...document.images].filter(m => m.naturalWidth && m.clientWidth && /\/p\//.test(m.currentSrc)).map(m => [m.currentSrc.split('/p/')[1].split('/').slice(0, -1).join('/') || '.', m.clientWidth * devicePixelRatio, m.naturalWidth]))) {
        const f = fit[k] || (fit[k] = {shown: 0, sent: 0}); if (w > f.shown) { f.shown = Math.round(w); f.sent = nat; } }
      if (await click('#ventplate .go')) continue;
      if (s.view === 'book') { if (!await click('#stage .go')) await p.evaluate(() => next()); continue; }
      if (s.up) { await p.waitForTimeout(250); if (!await click('#plate .choice')) if (!await click('#plate .go')) await p.evaluate(() => S.phase === 'event' ? choose(0) : next()); continue; }
      if (s.ph === 'undertake' && s.sheet === 'season') { if (!await click('#sheet .choice')) await p.evaluate(() => undertake(0)); continue; }
      if (s.sheet) { await p.waitForTimeout(150); await click('#sheet .shut'); continue; }
      if (Math.random() < .1) { await click('#land .lbl.tag'); continue; }   // a player looks about the plan now and then
      if (!await click('#cart .act')) await p.evaluate(() => next());
    }
    const end = await p.evaluate(() => S && [S.t, S.phase]);
    if (end && end[1] === 'end') { await p.waitForTimeout(800); await click('#lastplate .go'); await p.waitForTimeout(1500); }
    await p.waitForTimeout(1500);
    const mb = x => (x / 1048576).toFixed(2);
    console.log(`${tag} life ${L} ended ${end}: ${n} files, ${mb(bytes)} MB (the door ${mb(door)} MB)`);
    console.log('   ' + Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + mb(v)).join(', '));
    console.log('   widest shown, in the screen\'s own dots, against what was sent: ' + Object.entries(fit).map(([k, f]) => `${k} ${f.shown}/${f.sent}`).join(', '));
    if (miss.length) console.log('   not found:', [...new Set(miss)].slice(0, 12));
    all.push(bytes); await c.close();
  }
  all.sort((a, b) => a - b); console.log(`${tag}${ear ? ' with sound' : ''}: middle life ${(all[all.length >> 1] / 1048576).toFixed(2)} MB of ${lives}; errors`, [...new Set(errs)].slice(0, 10));
  await b.close(); srv.close();
});
