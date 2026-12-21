const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,args:["--disable-background-timer-throttling","--disable-renderer-backgrounding",'--no-sandbox']});
 try{
 const errors=[];
 const page=async(width)=>{
  const p=await browser.newPage({viewport:{width,height:840}});
  p.on('pageerror',e=>{errors.push(e.message);console.log('JS error',e.message)});
  p.on('console',m=>{if(m.type()==='error')console.log('Console',m.text().split('?')[0].slice(0,100))});
  p.setDefaultTimeout(23000);
  return p;
 };

 const url=process.env.FS_URL||'http://127.0.0.1:8765/';
 const tv=await page(1400),ps=[];
 await tv.goto(url); console.log('Site',url,await tv.title());
 await tv.click('[onclick="hostStart()"]');await tv.waitForSelector('.code');
 const invite=await tv.locator('.lobby a').getAttribute('href');
 const code=await tv.innerText('.code');
 await tv.waitForFunction(()=>document.querySelector('#qr canvas'));
 const png=require('pngjs').PNG.sync.read(Buffer.from((await tv.evaluate(()=>document.querySelector('#qr canvas').toDataURL())).split(',')[1],'base64'));
 const decoded=require('jsqr')(new Uint8ClampedArray(png.data),png.width,png.height);
 console.log('QR decoded',decoded?.data===invite);
 for(let i=0;i<25;i+=5){
  const batch=await Promise.all(Array.from({length:5},()=>page(390)));
  ps.push(...batch);
  await Promise.all(batch.map(async(p,k)=>{
   const n=i+k;
   const res=await p.goto(n?invite:url);
   if(!res.ok()){console.log('Page status',res.status(),(await p.innerText('body')).slice(0,120));throw Error('HTTP '+res.status())}
   if(!n){await p.getByText('Rejoindre une partie',{exact:false}).first().click();await p.fill('#code',code)}
   await p.fill('#name','Test'+n);await p.click('[onclick="joinStart()"]');
   await p.waitForFunction(()=>view?.phase==='lobby');
  }));
  console.log('Joined',await tv.evaluate(()=>players.size));
 }
 await tv.waitForFunction(()=>players.size===25&&[...players.values()].every(p=>p.online));
 await tv.selectOption('#mode','general');await tv.selectOption('#team-count','2');await tv.selectOption('#length','10');
 await tv.click('[onclick="setup()"]');
 const waits=[];
 for(let i=1;i<=10;i++){
  await tv.waitForFunction(i=>room.round===i&&room.phase==='open',i);
  const [idx,opened]=await tv.evaluate(()=>[current.correct,room.openedAt]);
  await Promise.all(ps.map(async(p,k)=>{
   await p.waitForFunction(i=>view?.phase==='open'&&view.round===i,i);
   waits.push(Date.now()-opened);
   await new Promise(resolve=>setTimeout(resolve,k*65));
   await p.evaluate(idx=>answer(idx),idx);
  }));
  await tv.waitForFunction(i=>room.round===i&&room.phase==='reveal',i);
  const count=await tv.evaluate(()=>scores().filter(x=>x.answered).length);
  console.log('Round',i,'answers',count,'total ms',Date.now()-opened);assert.equal(count,25);
  if(i===1){
   const a=ps[0],before=await tv.evaluate(()=>scores().find(x=>x.name==='Test0').score);
   await a.context().setOffline(true);await a.waitForTimeout(500);await a.context().setOffline(false);
   await a.goto(invite);await a.click('[onclick="joinStart()"]');
   await a.waitForFunction(s=>view?.players.find(x=>x.id===playerId)?.score===s,before);
   assert.equal(await tv.evaluate(()=>players.size),25);console.log('Rejoined with same score');
  }
 }
 await Promise.all(ps.map(p=>p.waitForFunction(()=>view?.phase==='end')));
 await tv.waitForSelector('.show-finale');
 const end=await tv.evaluate(()=>({scores:scores(),teams:teamRank(scores())}));
 assert.deepEqual(end.teams.map(x=>x.count).sort(),[12,13]);
 for(const x of end.teams)assert.equal(x.average,end.scores.filter(p=>p.team===x.team).reduce((s,p)=>s+p.score,0)/x.count);
 for(const p of ps)assert.deepEqual(await p.evaluate(()=>view.players.map(x=>x.score)),end.scores.map(x=>x.score));
 waits.sort((a,b)=>a-b);console.log('25 final scores, teams, podium OK; open detection ms p50 p95 max',waits[125],waits[237],waits.at(-1));
 assert.equal(decoded?.data,invite);assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
