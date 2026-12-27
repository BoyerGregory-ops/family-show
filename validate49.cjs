const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const mem=new Map(), dummy={innerHTML:'',classList:{add(){},remove(){},toggle(){}},querySelector(){return null},querySelectorAll(){return []},insertAdjacentHTML(){},style:{}};
const c=vm.createContext({console,window:{addEventListener(){}},document:{getElementById:id=>id==='app'?dummy:null,body:dummy,querySelectorAll:()=>[]},localStorage:{getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)},setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},crypto:require('node:crypto').webcrypto,navigator:{},performance,URLSearchParams,URL});
for (const f of ['questions.js','questions-extra.js','humour.js','cinema.js','show.js','rhythm.js','spotlight.js','route.js','game.js','mission.js','relay.js','stage.js','duos.js','edition.js','photo-manifest.js','bank49.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const stats=vm.runInContext(`
(()=>{let cats=Object.fromEntries(Object.entries(Object.groupBy(BANK,q=>q.cat)).map(([k,v])=>[k,v.length]));
let all=buildDeck('football',100,false),keys=all.map(questionKey);
playedKeys.clear();
let a=buildDeck('football',20,false);a.forEach(rememberPlayed);
let b=buildDeck('football',20,false);b.forEach(rememberPlayed);
let overlap=b.some(q=>a.some(x=>questionKey(q)===questionKey(x)));
let c=buildDeck('route',40,false);c.forEach(rememberPlayed);
let d=buildDeck('route',40,false);
let routeOverlap=d.some(q=>c.some(x=>questionKey(q)===questionKey(x)));
let p=buildDeck('price',40,false);
let mixed=buildDeck('mix',300,false);
return {cats,footballUnique:new Set(keys).size,overlap,routeOverlap,routeN:c.length,prices:p.length,priceValid:p.every(q=>q.opts.length===2&&q.correct>=0),mixN:mixed.length,mixUnique:new Set(mixed.map(questionKey)).size,errors:BANK.filter(q=>q.opts.some(x=>x[0]==null||x[1]==null)).length};})()
`,c);
console.log(stats);
assert(!stats.overlap&&!stats.routeOverlap&&stats.routeN===40&&stats.priceValid&&!stats.errors&&stats.mixN===stats.mixUnique);
console.log('PASS : catégories, rotation, prix, parties mélangées et syntaxe.');
const host=vm.runInContext(`
(()=>{role='host';seat='local-host';playerId=seat;local=false;players=new Map([[seat,{name:'Greg',online:true,lastSeen:Infinity,score:0}],[ 'guest',{name:'Invité',online:true,lastSeen:Date.now(),score:0}]]);current=buildDeck('football',1,false)[0];room={phase:'open',round:1,total:10,deadline:Date.now()+10000,openedAt:Date.now(),duel:[],activeIds:[seat,'guest'],correctOrder:[],winner:null};view=stateFor(seat);chosen=null;renderHost=()=>{};winnerSpotSync=()=>{};answer(current.correct);return {answered:players.get(seat).answered,correctCount:players.get(seat).correctCount,gain:players.get(seat).gain,guest:!!players.get('guest').answered};})()
`,c);
console.log('Organisateur-joueur:',host);assert(host.answered&&host.correctCount===1&&host.gain>0&&!host.guest);
const duelQA=vm.runInContext(`
(()=>{
 playedKeys.clear();room={phase:'lobby',round:0,teamCount:0,duel:[]};
 players=new Map(Array.from({length:6},(_,i)=>['p'+i,{name:'Joueur '+i,online:true,score:0,team:null}]));
 const soloNoDuels=!duelsAllowed()&&chooseDuel().length===0&&buildDeck('mix',100,duelsAllowed()).every(q=>q.type!=='duel')&&buildDeck('duel',20,duelsAllowed()).length===0;
 assignTeams(3,true);
 const teamDeck=buildDeck('mix',100,duelsAllowed());
 const teamModes=duelsAllowed()&&teamDeck.some(q=>q.type==='duel')&&buildDeck('duel',20,duelsAllowed()).every(q=>q.type==='duel')&&buildDeck('duel',20,duelsAllowed()).length===20;
 const pairs=[];
 for(let i=0;i<60;i++){let p=chooseDuel();pairs.push(p.length===2&&players.get(p[0]).team!==players.get(p[1]).team);}
 const balanced=[...players.keys()].map(id=>duelHistory.get(id)||0);
 for(const p of players.values())p.online=p.team===0;
 const unavailable=!duelsAllowed()&&chooseDuel().length===0;
 current={...buildDeck('duel',1,true)[0]};startCountdown=()=>{};resetRound();
 const fallback=current.type==='quiz'&&room.duel.length===0;
 assignTeams(0);
 return {soloNoDuels,teamModes,opposing:pairs.every(Boolean),balanced,unavailable,fallback};
})()
`,c);
console.log('Duels:',duelQA);
assert(duelQA.soloNoDuels&&duelQA.teamModes&&duelQA.opposing&&duelQA.unavailable&&duelQA.fallback);
console.log('PASS : duels uniquement en équipes, adversaires d’équipes différentes, repli QCM.');
const customQA=vm.runInContext(`
(()=>{
 playedKeys.clear();demoMode=false;
 const selected=new Set(['football','photo','stars']);
 const a=customDeck(24,false,selected,true);a.forEach(rememberPlayed);
 const b=customDeck(24,false,selected,true);
 const types=Object.fromEntries(['football','photo','stars'].map(k=>[k,a.filter(q=>q.cat===k).length]));
 const unique=[...a,...b].map(questionKey);
 const mixedTeam=customDeck(50,true,new Set(['football','general']),true);
 const mixedSolo=customDeck(50,false,new Set(['football','general']),true);
 const one=customDeck(100,false,new Set(['photo']),false);
 const none=customDeck(10,true,new Set(),true);
 return {types,noOutside:[...a,...b].every(q=>selected.has(q.cat)),noRepeat:new Set(unique).size===unique.length,team:mixedTeam.some(q=>q.type==='duel'),solo:mixedSolo.every(q=>q.type!=='duel'),one:one.length,none:none.length};
})()
`,c);
console.log('Custom:',customQA);
assert(customQA.noOutside&&customQA.noRepeat&&customQA.team&&customQA.solo&&customQA.one===27&&customQA.none===0&&Object.values(customQA.types).every(x=>x===8));
console.log('PASS : choix thématique, équilibre, historique et règle des duels.');
const r5=vm.runInContext(`(()=>{
  const originals=BANK.filter(q=>q.type==='tf'),before=JSON.stringify(originals);
  let correctFirst=0,correctSecond=0,trueFirst=0,falseFirst=0,valid=true;
  for(const q of originals)for(let i=0;i<20;i++){
   const p=prepared(q);valid&&=p.opts[p.correct][0]===q.opts[q.correct][0]&&p.opts[p.correct][1]===q.opts[q.correct][1]&&questionKey(p)===questionKey(q);
   p.correct===0?correctFirst++:correctSecond++;p.opts[0][0]==='Vrai'?trueFirst++:falseFirst++;
  }
  const originalUnchanged=before===JSON.stringify(originals);
  let perLevel={},allValid=true,rotates=true,standard=true,solo=true;
  for(const level of ['easy','medium','hard']){
   selectedDifficulty=level;playedKeys.clear();
   let groups={};
   for(const cat of ['general','screen','sport','football','miss','stars','generations','noel','tf','estimate','price','photo']){
    const deck=buildDeck(cat,1000,false);groups[cat]=deck.length;
    allValid&&=deck.length>0&&deck.every(q=>questionDifficulty(q)===level)&&deck.length===new Set(deck.map(questionKey)).size;
   }
   const a=buildDeck('football',4,false);a.forEach(rememberPlayed);const b=buildDeck('football',4,false);
   rotates&&=a.length===4&&b.length===4&&b.every(q=>!a.some(x=>questionKey(x)===questionKey(q)));
   const mixed=buildDeck('mix',200,false),custom=customDeck(20,false,new Set(['football','tf','photo']),false);
   allValid&&=[...mixed,...custom].every(q=>['standard',level].includes(questionDifficulty(q)))&&custom.every(q=>['football','tf','photo'].includes(q.cat));
   solo&&=[...mixed,...custom].every(q=>q.type!=='duel');
   standard&&=buildDeck('route',40,false).length===40;
   perLevel[level]=groups;
  }
  selectedDifficulty='all';playedKeys.clear();
  // Host publishes the same shuffled bilingual choices; duplicate taps do not get extra points.
  role='host';seat='local-host';playerId=seat;local=false;players=new Map([[seat,{name:'Greg',online:true,lastSeen:Infinity,score:0}],[ 'guest',{name:'Invité',online:true,lastSeen:Date.now(),score:0}]]);
  current=prepared(originals[0]);room={phase:'open',round:1,total:10,deadline:Date.now()+10000,openedAt:Date.now(),duel:[],activeIds:[seat,'guest'],correctOrder:[],winner:null};
  const same=JSON.stringify(stateFor(seat).question.opts)===JSON.stringify(stateFor('guest').question.opts);const hidden=stateFor('guest').question.correct==null;
  view=stateFor(seat);chosen=null;renderHost=()=>{};winnerSpotSync=()=>{};
  hostMessage(seat,{type:'answer',index:current.correct,round:1});const gain=players.get(seat).gain;hostMessage(seat,{type:'answer',index:current.correct,round:1});
  return {valid,originalUnchanged,trueFirst,falseFirst,correctFirst,correctSecond,perLevel,allValid,rotates,standard,solo,same,hidden,duplicateSafe:gain>0&&players.get(seat).gain===gain&&players.get(seat).correctCount===1};
})()`,c);
console.log('R5:',r5);
assert(r5.valid&&r5.originalUnchanged&&r5.trueFirst>0&&r5.falseFirst>0&&r5.correctFirst>0&&r5.correctSecond>0&&r5.allValid&&r5.rotates&&r5.standard&&r5.solo&&r5.same&&r5.hidden&&r5.duplicateSafe);
console.log('PASS : mélange Vrai/Faux, correction, synchronisation des choix, double appui, trois niveaux réels, rotation et route 40.');
