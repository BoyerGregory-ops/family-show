const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 try{
 const errors=[];
 const page=async(width)=>{
  const p=await browser.newPage({viewport:{width,height:840}});
  p.on('pageerror',e=>{errors.push(e.message);console.log('JS error',e.message)});
  p.on('console',m=>{if(m.type()==='error')console.log('Console',m.text().split('?')[0].slice(0,100))});
  p.setDefaultTimeout(23000);
  return p;
 };
 const [tv,a,b]=await Promise.all([page(1400),page(390),page(370)]);
 const url=process.env.FS_URL||'http://127.0.0.1:8765/';
 await tv.goto(url);
 assert(await tv.evaluate(()=>useRelay()),'Realtime dependencies missing');
 await tv.locator('[onclick="hostStart()"]').click();
 try{await tv.waitForSelector('.code')}catch(e){console.log(await tv.locator('body').innerText());throw e}
 const invite=await tv.locator('.lobby a').getAttribute('href');
 assert(invite.includes('#tv='));
 const join=async(p,n)=>{
  await p.fill('#name',n); await p.locator('[onclick="joinStart()"]').click();
  try{await p.waitForFunction(()=>view?.phase==='lobby')}catch(e){console.log(await p.locator('body').innerText());throw e}
 };
 await Promise.all([a.goto(invite),b.goto(invite.split('#')[0])]);
 await join(a,'QA Alpha');await join(b,'QA Beta');
 await tv.waitForFunction(()=>players.size===2);
 console.log('TV + 2 browsers joined via QR URL and code');
 await tv.selectOption('#mode','general');
 await tv.selectOption('#length','10');
 await tv.locator('[onclick="setup()"]').click();
 for(let i=1;i<=10;i++){
  await Promise.all([a,b].map(p=>p.waitForFunction(i=>view?.phase==='open'&&view.round===i,i)));
  const index=await tv.evaluate(()=>current.correct);
  await a.locator('.answer').nth(index).click();
  await b.locator('.answer').nth(index).click();
  await tv.waitForFunction(i=>room.round===i&&room.phase==='reveal',i);
  console.log('Both answers accepted, round',i);
  if(i===1){
   await a.reload();await a.locator('[onclick="joinStart()"]').click();
   await a.waitForFunction(()=>view?.players.find(p=>p.id===playerId)?.score>0);
   assert.equal(await tv.evaluate(()=>players.size),2);console.log('Reconnection kept score and identity');
  }
 }
 await Promise.all([a,b].map(p=>p.waitForFunction(()=>view?.phase==='end')));
 for(const p of [a,b])assert.deepEqual(await p.evaluate(()=>view.players.map(x=>x.score)),await tv.evaluate(()=>scores().map(x=>x.score)));
 assert.deepEqual(errors,[]);console.log('Final scores match on TV and both phones');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
