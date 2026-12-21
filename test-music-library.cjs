const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 try{
 const errors=[];
 const page=async(width)=>{
  const p=await browser.newPage({viewport:{width,height:840},isMobile:width<500,hasTouch:width<500});
  p.on('pageerror',e=>{errors.push(e.message);console.log('JS error',e.message)});
  p.on('console',m=>{if(m.type()==='error')console.log('Console',m.text().split('?')[0].slice(0,100))});
  p.setDefaultTimeout(23000);
  return p;
 };
 const [tv,a,b]=await Promise.all([page(process.env.MOBILE?390:1400),page(390),page(370)]);
 const url=process.env.FS_URL||'http://127.0.0.1:8765/';
 for(const p of [tv,a,b])await p.addInitScript(()=>{
  const original=AudioNode.prototype.connect;
  AudioNode.prototype.connect=function(dest,...args){
   if(dest===this.context.destination){
    const meter=this.context.createAnalyser();
    original.call(this,meter);original.call(meter,dest);
    const data=new Float32Array(1024);
    let count=0;const id=setInterval(()=>{meter.getFloatTimeDomainData(data);
     if(data.some(x=>Math.abs(x)>.01))window.signalAt=Date.now();
     if(++count>300)clearInterval(id)},20);
    return dest;
   }
   return original.call(this,dest,...args);
  };
 });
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

 const signal=async p=>p.waitForFunction(()=>Date.now()-window.signalAt<300,null,{timeout:5000});
 await tv.click('[onclick="testSpeaker()"]');await signal(tv);
 console.log('Speaker check signal passed');
 await tv.selectOption('#mode','music');
 await tv.click('[onclick="setup()"]');
 await tv.waitForFunction(()=>room.phase==='lobby'&&document.querySelector('#track-choice').textContent.includes('Aucun MP3'));
 assert(await tv.evaluate(()=>buildDeck('mix',100,true).every(q=>!q.notes)));
 console.log('Empty library guarded and mix excludes synthetic melodies');

 const {execFileSync}=require('node:child_process');
 const ffmpeg=require('@ffmpeg-installer/ffmpeg').path;
 const tracks=Array.from({length:10},(_,i)=>({name:'QA'+i+' - Song'+i+'.mp3',mimeType:'audio/mpeg',buffer:execFileSync(ffmpeg,['-loglevel','error','-f','lavfi','-i','sine=frequency='+(350+i*40)+':duration=2:sample_rate=16000','-b:a','32k','-f','mp3','pipe:1'])}));
 // Mock only the signed-in catalogue and audio downloads. Real clients and relay.
 const catalogue=Array.from({length:178},(_,i)=>({catalog_key:'sample-'+i,title:'Song '+i,artist:'Artist '+i,collection:i<50?'2000-2020':i<110?'Disney-Pixar':'Multigénérations',storage_path:i.toString(16).padStart(64,'0')+'.mp3',verified:true}));
 let requests=0;
 await tv.route('**/rest/v1/music_tracks?*',route=>route.fulfill({json:catalogue}));
 await tv.route('**/storage/v1/object/authenticated/family-show-music/*',route=>route.fulfill({contentType:'audio/mpeg',body:tracks[requests++%10].buffer}));
 await tv.evaluate(async()=>{cloudSession={access_token:'test-session',expires_at:Date.now()/1000+600};await cloudLoadCatalog()});
 for(const [collection,count] of [['all',178],['2000-2020',50],['Disney-Pixar',60],['Multigénérations',68]]){
  await tv.selectOption('#musiccollection',collection);
  assert.equal(await tv.evaluate(()=>selectedMusicTracks().length),count);
 }
 console.log('Mock catalogue: 178, 50, 60 and 68 selections passed');
 await tv.selectOption('#mode','music');
 assert.equal(await tv.inputValue('#length'),'10');
 assert.equal(await tv.locator('#mode option[value="music"]').count(),1);
 await tv.click('[onclick="setup()"]');
 const keys=new Set();
 for(let i=1;i<=10;i++){
  await tv.waitForFunction(i=>room.phase==='open'&&room.round===i,i);
  await signal(tv);
  const x=await tv.evaluate(()=>({key:current.historyKey,clip:!!current.clip,notes:!!current.notes,total:room.total,idx:current.correct}));
  assert(x.clip&&!x.notes&&x.total===10&&x.key.startsWith('music-library|'));keys.add(x.key);
  await Promise.all([a,b].map(async p=>{
   await p.waitForFunction(i=>view?.phase==='open'&&view.round===i,i);
   assert(await p.evaluate(()=>!view.question.notes&&!view.question.clip&&!view.question.cloudPath));
   await p.locator('.answer').nth(x.idx).click();
  }));
  await tv.waitForFunction(i=>room.phase==='reveal'&&room.round===i,i);
  console.log('MP3 signal + 2 answers, round',i);
 }
 await tv.waitForFunction(()=>room.phase==='end');
 await Promise.all([a,b].map(p=>p.waitForFunction(()=>view?.phase==='end')));
 assert.equal(keys.size,10);assert.equal(requests,10);assert.deepEqual(errors,[]);
 console.log('PASS 10 distinct MP3, no synthetic melody, both players at final');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
