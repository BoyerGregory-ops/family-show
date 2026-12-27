// Transport integration test using the real Supabase broadcast service on a unique
// synthetic topic, actual NaCl envelopes and real game logic. Registry is isolated
// in-memory: never create test organizer credentials or touch real active rooms.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {randomUUID,webcrypto}=require('node:crypto');
global.self=global;global.importScripts=()=>{};global.location='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/dist/umd/supabase.js';
const {createClient}=require('./vendor/supabase.js'),nacl=require('./vendor/nacl-fast.min.js');
const topic='fs49-qa-'+randomUUID(),registry=new Map(),clients=[];
const files=['questions.js','questions-extra.js','humour.js','cinema.js','show.js','rhythm.js','spotlight.js','route.js','game.js','mission.js','relay.js','stage.js','duos.js','edition.js','photo-manifest.js','bank49.js','smart.js'];
const makeStorage=(map=new Map())=>({getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k)});
function createEnv(role,code,url,storage){
 let location=new URL(url),messages=[],app={innerHTML:'',classList:{add(){},remove(){},toggle(){}},querySelector(){return null},querySelectorAll(){return []},insertAdjacentHTML(){},style:{}};
 const shell={window:{addEventListener(){},nacl,supabase:{createClient(url,key,opts){const client=createClient(url,key,opts),channel=client.channel.bind(client);client.channel=(ignored,options)=>channel(topic,options);clients.push(client);return client;}}},nacl,
 document:{getElementById:id=>id==='app'?app:id==='status'?{set textContent(v){messages.push(v)}}:null,body:app,querySelectorAll:()=>[],createElement:()=>({setAttribute(){},style:{}})},
 localStorage:makeStorage(storage),sessionStorage:makeStorage(),location,history:{replaceState(_a,_b,href){location=new URL(href,location);shell.location=location;ctx.location=location}},
 setTimeout,clearTimeout,setInterval,clearInterval,crypto:webcrypto,navigator:{},performance,URL,URLSearchParams,AbortController,AbortSignal,TextEncoder,TextDecoder,Uint8Array,atob,btoa,console,
 fetch:async(_url,options)=>({ok:true,json:async()=>registry.get(JSON.parse(options.body).p_code)||null}),
 register:async(_code,key,close)=>{if(close){if(registry.get(_code)===key)registry.delete(_code)}else registry.set(_code,key)},
 };
 const ctx=vm.createContext(shell);
 for(const file of files)vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
 vm.runInContext(`
 roomRegistry=register;relayNotice=()=>{};
 renderHost=()=>{};renderPlayer=()=>{};winnerSpotSync=()=>{};onPlayerState=()=>{};
 startRoom=()=>{room={phase:'lobby',round:0,total:10,mode:'football',seconds:30,duel:[],winner:null,teamCount:0};};
 role=${JSON.stringify(role)};code=${JSON.stringify(code)};playerId=roomIdentity(code);
 `,ctx);
 return {ctx,messages,run:expr=>vm.runInContext(expr,ctx)};
}
const wait=async(f,label,ms=12000)=>{let end=Date.now()+ms;while(Date.now()<end){if(f())return;await new Promise(r=>setTimeout(r,80))}throw Error('TIMEOUT: '+label)};
(async()=>{
 const host=createEnv('host','ABCD23','https://example.test/');
 await host.run("relayOpen('')");
 await wait(()=>host.run("!!room"),'host room');
 const key=registry.get('ABCD23');assert(key);
 const alphaStore=new Map(),a=createEnv('player','ABCD23','https://example.test/?join=ABCD23#tv='+encodeURIComponent(key),alphaStore);
 const b=createEnv('player','ABCD23','https://example.test/?join=ZZZZ23#tv=OLD-KEY'); // manually chosen new code, old URL pin ignored
 a.ctx.lookupRoomKey=key;assert(await a.run("probeRoom('ABCD23',lookupRoomKey)"));
 await a.run("relayOpen('Alpha 😃',{age:'teen',skill:'easy',themes:['football']})");await b.run("relayOpen('Beta')");
 await wait(()=>host.run('players.size===2')&&a.run('view?.phase==="lobby"')&&b.run('view?.phase==="lobby"'),'two independent guest joins');
 assert.equal(a.run("spokenText('Alpha 😃 est devant !')"),'Alpha est devant !');
 assert.equal(host.run("roomProfiles.get([...players].find(([,p])=>p.name==='Alpha 😃')[0])?.age"),'teen');
 assert(!a.run("JSON.stringify(view).includes('\"age\"')")&&!b.run("JSON.stringify(view).includes('\"age\"')"));
 assert(![...alphaStore.values()].some(v=>String(v).includes('teen')));
 console.log('PASS: profil facultatif transmis au seul organisateur, aucune tranche d’âge dans les états ni le stockage du joueur');
 console.log('PASS: QR pin, manual code with old invitation, real NaCl/Supabase host + 2 guests, emoji speech');
 const extras=Array.from({length:Number(process.env.FS49_LOAD||0)},(_,i)=>createEnv('player','ABCD23','https://example.test/?join=ABCD23#tv='+encodeURIComponent(key)));
 let t=Date.now();
 await Promise.all(extras.map((p,i)=>p.run("relayOpen('Test-"+i+"')")));
 await wait(()=>host.run('players.size')===extras.length+2&&extras.every(p=>p.run("view?.phase==='lobby'")),'all concurrent guest joins',28000);
 if(extras.length)console.log('PASS:',extras.length+2,'independent guests received lobby in',Date.now()-t,'ms');
 t=Date.now();
 host.run(`current=buildDeck('football',1,false)[0];room.phase='open';room.round=1;room.deadline=Date.now()+40000;room.openedAt=Date.now();room.correctOrder=[];room.activeIds=[...players.keys()];publish();`);
 await wait(()=>a.run("view?.phase==='open'")&&b.run("view?.phase==='open'")&&extras.every(p=>p.run("view?.phase==='open'")),'question reaches every guest');console.log('Question delivery to all devices:',Date.now()-t,'ms');
 let index=host.run('current.correct');
 a.run(`sendTo('host',{type:'answer',index:${index},round:1})`);
 await wait(()=>host.run("[...players.values()].some(p=>p.name==='Alpha 😃'&&p.answered&&p.gain===100)"),'answer scored');
 console.log('PASS: real question delivery and scoring');
 await a.run('relayStop()');a.run('stopPlayerConnection()');
 const oldId=a.run('playerId'),a2=createEnv('player','ABCD23','https://example.test/?join=ABCD23#tv='+encodeURIComponent(key),alphaStore);
 await a2.run("relayOpen('Alpha 😃')");
 await wait(()=>a2.run("view?.phase==='open'&&view.answered===true"),'reconnect same player preserves answer');
 assert.equal(a2.run('playerId'),oldId);assert.equal(host.run("roomProfiles.get([...players].find(([,p])=>p.name==='Alpha 😃')[0])?.age"),'teen');assert.equal(host.run('players.size'),extras.length+2);
 console.log('PASS: reconnect same identity/score, no duplicate');
 await host.run('relayStop()');assert(!registry.has('ABCD23'));assert.equal(host.run('roomProfiles.size'),0);
 const stale=createEnv('player','ABCD23','https://example.test/?join=ABCD23#tv='+encodeURIComponent(key),alphaStore);await stale.run("relayOpen('Alpha')");
 assert.equal(stale.run('role'),'');assert.equal(stale.run('lastSeat()'),undefined);assert(stale.messages.some(x=>x.includes('plus ouverte')));
 console.log('PASS: closed room rejected, stale seat removed');
 for(const p of [b,a2,...extras]){await p.run('relayStop()');p.run('stopPlayerConnection()');}
 process.exit(0);
})().catch(async e=>{console.error(e.message);for(const c of clients){try{await c.removeAllChannels();c.realtime.disconnect()}catch{}}process.exit(1)});
