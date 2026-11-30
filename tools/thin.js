// Thins the page of a laid-out site: the script and the stylesheet lose their comments and spare spaces, and nothing else. No name is changed, since the page's
// buttons call the script's functions by name. The repo's own index.html is left as written. Usage: node tools/thin.js <site folder> (tools/site.sh calls it,
// after tools/press.py, which wants the ART line as build.sh wrote it). Wants esbuild; without it the page goes out as it is, and says so.
const fs = require('fs'), path = require('path'), zlib = require('zlib'), {execFileSync} = require('child_process');
const page = path.join(process.argv[2] || '.', 'index.html'), html = fs.readFileSync(page, 'utf8');
const thin = (text, loader) => { const opts = {loader, minifyWhitespace: true, minifySyntax: true, charset: 'utf8', legalComments: 'none', target: 'es2020'};
  try { return require('esbuild').transformSync(text, opts).code; } catch (err) { if (err.code !== 'MODULE_NOT_FOUND') throw err; }
  return execFileSync('npx', ['--yes', 'esbuild@0.28.2', '--loader=' + loader, '--minify-whitespace', '--minify-syntax', '--charset=utf8', '--legal-comments=none', '--target=es2020'], {input: text, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['pipe', 'pipe', 'ignore']}); };
try {
  const s0 = html.lastIndexOf('<script>'), s1 = html.lastIndexOf('</script>'), c0 = html.indexOf('<style>'), c1 = html.indexOf('</style>');
  if (s0 < 0 || s1 < s0 || c0 < 0 || c1 < c0 || c1 > s0) throw new Error('the page is not laid out as build.sh lays it');
  const js = thin(html.slice(s0 + 8, s1), 'js').replace(/<\/script/gi, '<\\/script'), css = thin(html.slice(c0 + 7, c1), 'css');
  new Function(js);   // it must still parse, or the old page stands
  const out = html.slice(0, c0 + 7) + css + html.slice(c1, s0 + 8) + js + html.slice(s1), gz = t => Math.round(zlib.gzipSync(t, {level: 9}).length / 1024);
  fs.writeFileSync(page, out); console.log(`thinned the page: ${gz(html)}K to ${gz(out)}K as a host sends it`);
} catch (err) { console.log('thin.js: the page goes out unthinned (' + String(err.message).split('\n')[0] + ')'); }
