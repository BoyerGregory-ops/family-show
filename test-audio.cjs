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
 await tv.selectOption('#mode','melodies');
 await tv.click('[onclick="setup()"]');
 await a.waitForFunction(()=>view?.phase==='open');
 await signal(tv);await a.click('[onclick="phoneListen()"]');await signal(a);
 console.log('Melody output on master and optional phone passed');
 await tv.evaluate(()=>resetGame());
 await tv.locator('input[type=file]').first().setInputFiles(Array.from({length:5},(_,i)=>({name:'QA'+i+' - Song'+i+'.mp3',mimeType:'audio/mpeg',buffer:Buffer.from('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','base64')})));
 await tv.waitForFunction(()=>libraryTracks.length>=5);
 await tv.waitForTimeout(500);
 await tv.click('[onclick="previewTrack()"]');await signal(tv);
 await tv.waitForFunction(()=>document.querySelector('#status')?.textContent.includes('Signal détecté'));
 console.log('Library preview passed');
 await tv.selectOption('#mode','music');
 await tv.selectOption('#length','5');
 await tv.click('[onclick="setup()"]');
 await a.waitForFunction(()=>view?.phase==='open'&&!view.question.notes);
 await signal(tv);
 assert(await a.getByText('Écoute sur le master',{exact:false}).count());
 await tv.waitForTimeout(2250);
 await tv.click('[onclick="playMelody()"]');await signal(tv);
 console.log('MP3 decoded, output and replay passed');
 await a.locator('.answer').first().click();await b.locator('.answer').first().click();
 await tv.waitForFunction(()=>room.phase==='reveal');
 await tv.waitForFunction(()=>room.round===2&&room.phase==='open');await signal(tv);
 console.log('Next MP3 automatic playback passed');
 await tv.evaluate(()=>{stopClip();current.clip='blob:bad';soundBuffer=null;room.phase='ready';clearTimeout(deadlineTimer);openRound()});
 await tv.waitForFunction(()=>soundBlocked&&room.phase==='ready');
 assert(await tv.getByText('Passer cet extrait').isVisible());
 console.log('Bad file blocked countdown, retry and skip visible');
 await tv.evaluate(async()=>{
  const valid=libraryTracks[0].clip;current.clip=valid;
  await audio.suspend();
  const original=audio.resume.bind(audio);audio.resume=()=>new Promise(()=>{});
  await playMelody();
  if(room.phase!=='ready'||!soundBlocked)throw Error('Missing autoplay gate');
  audio.resume=original;
 });
 await tv.click('[onclick="playMelody()"]');await signal(tv);
 await tv.waitForFunction(()=>room.phase==='open');
 console.log('Blocked audio resumed by gesture, countdown started');
 await tv.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration())?.active);
 await tv.reload();await tv.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await tv.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;await reg.update();if(!await caches.has('family-show-v484b'))throw Error('cache missing')});
 await tv.context().setOffline(true);await tv.reload();await tv.waitForSelector('[onclick="hostStart()"]');
 console.log('PWA active, update check and offline home passed');
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
