const fs=require('fs'),vm=require('vm'),path=require('path');
// Saves written by older builds are loaded into this one and played to the end. Usage: node test/oldsaves.js [commit ...]
// Each commit named is built from git into a temporary folder; with none named, four builds that were on the Netlify alpha are tried.
const os=require('os'),cp=require('child_process');const ROOT=path.join(__dirname,'..');
function oldDir(c){ const d=fs.mkdtempSync(path.join(os.tmpdir(),'hc-'+c+'-')); cp.execSync(`git archive ${c} src build.sh | tar -x -C "${d}"`,{cwd:ROOT}); return d; }
function world(dir){ const order=fs.readFileSync(path.join(dir,'build.sh'),'utf8').match(/JS="([^"]+)"/)[1].split(' ');
 const src=order.map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n'); let store={};
 const ctx={console,Math,JSON,localStorage:{setItem(k,v){store[k]=v},getItem(k){return k in store?store[k]:null},removeItem(k){delete store[k]}},window:{scrollTo(){}},navigator:{}};
 ctx.render=()=>{}; vm.createContext(ctx);
 vm.runInContext(src+'\nindexEvents(); this.api={get S(){return S},setS(x){S=x},newGame,choose,undertake,next,byId,undertakingOptions,load:typeof load==="function"?load:null,all:()=>{const o=[];for(const f of ["farmsList","worksList","venturesList","societyList","householdList","creditList","castleList","farmsForSale","reckoning"]) if(typeof this[f]==="function"||eval("typeof "+f)==="function") o.push(JSON.stringify(eval(f)()));return o.join("")}};',ctx);
 return {A:ctx.api,store:()=>store,put:(k,v)=>{store[k]=v}}; }
function step(A){ const S=A.S; if(S.phase==='end')return false;
 if(S.phase==='event'){const e=A.byId(S.pending);const n=e.choices.filter(c=>!c.if||c.if()).length;A.choose(Math.floor(Math.random()*n));}
 else if(S.phase==='undertake'){const o=A.undertakingOptions();A.undertake(Math.floor(Math.random()*o.length));}
 else A.next(); return true; }
let ok=0,bad=0;
const COMMITS=process.argv.slice(2).length?process.argv.slice(2):['ea0f6d3','923dad9','a54dbf0','6436165'];
for(const c of COMMITS){ const dir=oldDir(c); for(let run=0;run<60;run++){
 const stop=[0,1,2,3,5,8,13,21,34,55,89,144,200][run%13]+Math.floor(Math.random()*3);
 const old=world(dir); old.A.newGame('Thomas','Merridew',[]);
 try{ for(let i=0;i<stop;i++) if(!step(old.A))break; }catch(e){ continue; }
 const raw=old.store()['hatherley-combe-save-v1']; const was=JSON.parse(raw);
 const nw=world(ROOT); nw.put('hatherley-combe-save-v1',raw);
 try{ const s=nw.A.load(); if(!s||s.t!==was.t||s.money!==was.money||s.phase!==was.phase&&was.pending) throw new Error('not resumed: '+(s&&s.t+' '+s.phase)+' was '+was.t+' '+was.phase);
  if(!nw.store()['hatherley-combe-save-before']) throw new Error('no copy kept');
  nw.A.setS(s); let g=0; const out=nw.A.all(); if(/undefined|NaN/.test(out)) throw new Error('bad lists');
  while(step(nw.A)&&g++<3000){ if(g%7===0){ const o=nw.A.all(); if(/NaN/.test(o)) throw new Error('NaN in lists'); } }
  if(nw.A.S.phase!=='end') throw new Error('never ended'); ok++; }
 catch(e){ bad++; if(bad<12) console.log(c,stop,was.phase,was.pending,(e.stack||'').split('\n').slice(0,3).join(' | ').slice(0,400)); } } }
/* A son left at sea by a build that had no rail: the save is taken in 1813, before the papers of the service were sent for, and must have one of them within two years of being opened here. */
{ const dir=oldDir('2d6606e'); let picked=0,lives=0,tries=0;
 while(lives<25&&tries++<400){ const old=world(dir); old.A.newGame('Thomas','Merridew',[]); let g=0;
  try{ while(old.A.S.phase!=='end'&&old.A.S.year<1813&&g++<3000){ const S=old.A.S;
    if(S.phase==='event'&&S.pending==='edmundFuture'){ const cs=old.A.byId('edmundFuture').choices.filter(c=>!c.if||c.if()); old.A.choose(cs.findIndex(c=>/Holloway/.test(String(typeof c.t==='function'?c.t():c.t)))); }
    else step(old.A); } }catch(e){ continue; }
  const was=JSON.parse(old.store()['hatherley-combe-save-v1']); if(was.year!==1813||was.flags.edmund!=='navy'||was.flags.edmundDead||was.dead) continue; lives++;
  const nw=world(ROOT); nw.put('hatherley-combe-save-v1',JSON.stringify(was)); const s=nw.A.load(); nw.A.setS(s); let seen=false; g=0;
  try{ do{ const S=nw.A.S; if(S.phase==='event'&&/^nav/.test(S.pending)) seen=true; }while(step(nw.A)&&g++<3000); }catch(e){ bad++; console.log('navy save of 1813 broke:',(e.stack||'').split('\n').slice(0,2).join(' | ')); continue; }
  if(seen||nw.A.S.flags.edmund!=='navy') picked++; else { bad++; console.log('navy save of 1813: no paper of the service to the end'); } }
 console.log('navy saves of 1813 that took up the line', picked, 'of', lives); if(!lives){ bad++; console.log('no navy save could be made'); } }
/* A chariot ordered upon Henrietta's paper under the builds of the 27th and 28th of November, which entered it nowhere: opened here, it stands in the coach house, and Long Acre has no second to sell. */
for(const c of ['708bf14','9cfd7a3~1']){ const old=world(oldDir(c)); old.A.newGame('Thomas','Merridew',[]); const o=old.A.S; o.standing=60; o.money=2000; o.did=o.did||{}; o.did['henrietta-chariot']=o.t; o.hen={t:o.t,id:'henrietta-chariot'}; o.pending='henrietta'; o.phase='event';
 try{ old.A.choose(0); }catch(e){ bad++; console.log('chariot save of',c,'could not be made:',e.message); continue; }
 const was=JSON.parse(old.store()['hatherley-combe-save-v1']); if(was.soc&&was.soc.chariot){ bad++; console.log('chariot save of',c,'had it entered already'); continue; }
 const nw=world(ROOT); nw.put('hatherley-combe-save-v1',JSON.stringify(was)); const s=nw.A.load(); nw.A.setS(s);
 if(s&&s.soc.chariot&&/"id":"chariot"[^{}]*"state":"inHand"/.test(nw.A.all())) ok++; else { bad++; console.log('chariot save of',c,': the lot is still open'); } }
console.log('old saves mended and played out', ok, '| failed', bad); process.exit(bad ? 1 : 0);
