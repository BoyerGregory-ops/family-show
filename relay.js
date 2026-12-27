// Internet rooms use Realtime Broadcast. The TV remains the only game authority.
// Invitations pin the TV public key. Manual entry discovers it on first contact.
// Each browser has a fresh box key pair. Identity and reconnect tokens stay inside
// addressed envelopes. Only the public room code and routing keys are visible.
let relay=null;
function useRelay(){
 return !!window.nacl?.box&&!!window.supabase?.createClient;
}
function relay64(b){let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)}
const relayBytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
async function relayStop(){
 const r=relay;relay=null;
 if(!r)return;
 clearInterval(r.beat);clearInterval(r.registryBeat);clearTimeout(r.limit);clearTimeout(r.flush);clearTimeout(r.retryRegistry);
 if(r.registered){resetSmartProfiles();try{await roomRegistry(r.code,r.me,true);const saved=JSON.parse(sessionStorage.getItem('fs49-host-room')||'null');if(saved?.code===r.code&&saved?.key===r.me)sessionStorage.removeItem('fs49-host-room')}catch{}}
 try{await r.client.removeAllChannels()}catch{}finally{r.client.realtime.disconnect()}
 if(!relay)document.getElementById('netBanner')?.remove();
}
function relayNotice(message){
 let el=document.getElementById('netBanner');
 if(!message){el?.remove();return}
 if(!el){el=document.createElement('div');el.id='netBanner';el.setAttribute('role','status');
 el.style.cssText='position:fixed;left:5%;right:5%;bottom:1rem;background:#48193d;color:white;padding:14px;z-index:9000;text-align:center;border-radius:12px';
 document.body.append(el)}
 el.textContent=message;
}
async function roomRegistry(roomCode,key,close=false){
 const response=await cloudFetch('/rest/v1/rpc/fs49_host_room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p_code:roomCode,p_key:key,p_close:close})});
 if(await response.json()!==true)throw Error('Salle non autorisée ou code déjà utilisé.');
}
async function lookupRoom(roomCode){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),8000);
 try{
  const res=await fetch(MUSIC_CLOUD_URL+'/rest/v1/rpc/fs49_find_room',{method:'POST',headers:{apikey:MUSIC_CLOUD_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:roomCode}),signal:controller.signal});
  if(!res.ok)throw Error('Service des salles momentanément indisponible.');
  const key=await res.json();return typeof key==='string'&&/^[a-zA-Z0-9+/]{43}=$/.test(key)?key:null;
 }finally{clearTimeout(timeout)}
}
// A room registry entry alone can survive a disconnected TV for a few minutes.
// An encrypted challenge proves that the room's host is actually responsive.
async function probeRoom(roomCode,target){
 if(!useRelay())return false;
 const keys=nacl.box.keyPair(),me=relay64(keys.publicKey),challenge=relay64(nacl.randomBytes(24));
 const client=window.supabase.createClient(MUSIC_CLOUD_URL,MUSIC_CLOUD_KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
 const channel=client.channel('fs490-'+roomCode,{config:{broadcast:{self:false,ack:true}}});
 let finished=false,timer,again;
 try{return await new Promise(resolve=>{
  function finish(ok){if(finished)return;finished=true;clearTimeout(timer);clearInterval(again);resolve(ok)}
  function ping(){if(finished)return;const nonce=nacl.randomBytes(nacl.box.nonceLength),data=new TextEncoder().encode(JSON.stringify({type:'probe',challenge}));channel.send({type:'broadcast',event:'fs',payload:{from:me,packets:{[target]:[relay64(nonce),relay64(nacl.box(data,nonce,relayBytes(target),keys.secretKey))]}}}).catch(()=>{});}
  channel.on('broadcast',{event:'fs'},({payload})=>{
   if(payload?.from!==target)return;
   try{const pair=payload.packets[me],bytes=nacl.box.open(relayBytes(pair[1]),relayBytes(pair[0]),relayBytes(target),keys.secretKey);const d=JSON.parse(new TextDecoder().decode(bytes));if(d.type==='probeAck'&&d.challenge===challenge)finish(true)}catch{}
  });
  timer=setTimeout(()=>finish(false),4500);
  channel.subscribe(st=>{if(st==='SUBSCRIBED'){ping();clearInterval(again);again=setInterval(ping,1100)}});
 });}finally{try{await client.removeAllChannels()}catch{}client.realtime.disconnect()}
}
async function relayOpen(name,profile){
 const tv=role==='host',keys=nacl.box.keyPair(),me=relay64(keys.publicKey);
 const requestedCode=code;
 let pinned=null;
 try{
  if(tv){
   try{const old=JSON.parse(sessionStorage.getItem('fs49-host-room')||'null');if(old&&old.code!==requestedCode)await roomRegistry(old.code,old.key,true)}catch{}
   await roomRegistry(requestedCode,me);
  }
  else{
   pinned=await lookupRoom(requestedCode);
   if(!pinned){forgetSeat(requestedCode);throw Error('Cette salle n’est plus ouverte. Saisis le nouveau code affiché sur la TV.');}
   const invitedKey=new URLSearchParams(location.search).get('join')===requestedCode?new URLSearchParams(location.hash.slice(1)).get('tv'):null;
   if(invitedKey&&invitedKey!==pinned){forgetSeat(requestedCode);history.replaceState(null,'',location.pathname+'?join='+requestedCode);throw Error('Cette invitation est ancienne. Vérifie le code TV et appuie de nouveau sur Jouer.');}
  }
 }catch(e){if(code===requestedCode){role='';status(e.message||'Accès refusé.');}return;}
 if(role!==(tv?'host':'player')||code!==requestedCode){if(tv)roomRegistry(requestedCode,me,true).catch(()=>{});return;}
 const client=window.supabase.createClient(MUSIC_CLOUD_URL,MUSIC_CLOUD_KEY,{
 auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},
 realtime:{params:{eventsPerSecond:30}}});
 const channel=client.channel('fs490-'+code,{config:{broadcast:{self:false,ack:true}}});
 const r=relay={client,me,connected:false,code:requestedCode,registered:tv};
 const peers=new Map(),out=new Map(),token=tv?'':reconnectToken(code);
 let target=pinned;
 if(!tv)target=pinned;
 let last=0,joined=false,ready=false,missed=0,probeWindow=0,probeCount=0;
 function emit(payload){
  if(relay!==r||!r.connected)return;
  channel.send({type:'broadcast',event:'fs',payload}).then(result=>{
   if(relay===r&&result!=='ok')relayNotice('Envoi interrompu · nouvelle tentative…');
  }).catch(()=>{});
 }
 function box(to,data){
  const nonce=nacl.randomBytes(nacl.box.nonceLength);
  const bytes=new TextEncoder().encode(JSON.stringify(data));
  return [relay64(nonce),relay64(nacl.box(bytes,nonce,relayBytes(to),keys.secretKey))];
 }
 function flush(){
  r.flush=0;if(!out.size||relay!==r)return;
  const packets=Object.create(null);
  for(const [to,data] of out)packets[to]=box(to,data);
  out.clear();emit({from:me,packets});
 }
 function send(to,data){
  if(data.type==='state'){
   out.set(to,data);
   if(!r.flush)r.flush=setTimeout(flush,40);
  }else emit({from:me,packets:{[to]:box(to,data)}});
 }
 function hello(){
  if(!target){emit({ask:true});return}
  link={open:true,send:m=>send(target,m),close(){this.open=false}};
  send(target,{type:'join',identity:playerId,token,name,...(profile===undefined?{}:{profile:sanitizeProfile(profile)})});
 }
 function abort(message){
  if(relay!==r)return;
  relayStop();stopPlayerConnection();role='';
  if(!tv){forgetSeat(code);history.replaceState(null,'',location.pathname+'?join='+code);joinForm(name,code);}
  status(message);
 }
 function receivePacket(payload){
  if(relay!==r||!payload)return;
  if(tv&&payload.ask)return;
  if(!tv&&!target&&typeof payload.advert==='string'&&/^[a-zA-Z0-9+/]{43}=$/.test(payload.advert)){
   target=payload.advert;hello();return;
  }
  const from=payload.from,pair=payload.packets?.[me];
  if(!Array.isArray(pair)||typeof from!=='string'||(!tv&&from!==target))return;
  let m;
  try{
   const bytes=nacl.box.open(relayBytes(pair[1]),relayBytes(pair[0]),relayBytes(from),keys.secretKey);
   if(!bytes)return;
   m=JSON.parse(new TextDecoder().decode(bytes));
  }catch{return}
  if(!m||typeof m.type!=='string')return;
  if(tv){
   if(m.type==='probe'){
    if(Date.now()-probeWindow>1000){probeWindow=Date.now();probeCount=0;}
    if(probeCount++<12&&typeof m.challenge==='string'&&/^[A-Za-z0-9+/]{32}$/.test(m.challenge))send(from,{type:'probeAck',challenge:m.challenge});
    return;
   }
   let conn=peers.get(from);
   if(m.type==='join'){
    if(typeof m.name!=='string'||typeof m.identity!=='string')return;
    if(conn&&conn.playerKey!==m.identity)return;
    if(!conn)conn={peer:from,open:true,send:data=>send(from,data),close(){this.open=false;peers.delete(from);out.delete(from)}};
    hostMessage(from,m,conn);
    if(conn.playerKey)peers.set(from,conn);
   }else if(conn?.open){
    const p=players.get(conn.playerKey);
    if(!p||p.conn!==conn)return;
    if(!p.online){p.online=true;restoreSeat(conn.playerKey);publish()}
    hostMessage(from,m,conn);
    if(m.type==='clockPing'&&m.seq<stateSeq)send(from,{type:'state',seq:stateSeq,state:stateFor(conn.playerKey)});
   }
  }else{
   last=Date.now();relayNotice('');
   if(m.type==='error'){relayStop();receive(m);return}
   if(m.type==='state'&&!joined){
    joined=true;clearTimeout(r.limit);forcePlayerRender=true;
    resetClock();
    const ping=()=>{if(relay===r&&link?.open)send(target,{type:'clockPing',t:performance.now(),seq:stateSeq})};
    setTimeout(ping,80+Math.random()*800);clockTimer=setInterval(ping,6400+Math.random()*1400);
   }
   r.publicTV=target;receive(m);
  }
 }
 channel.on('broadcast',{event:'fs'},({payload})=>receivePacket(payload));
 r.limit=setTimeout(()=>abort(tv?'Relais indisponible. Relance la création.':'Salle reconnue, mais la TV ne répond pas. Vérifie que le jeu est ouvert sur l’écran principal puis rescannes son QR code.'),30000);
 r.beat=setInterval(()=>{
  if(relay!==r||!r.connected)return;
  if(tv){
   let changed=false;
   for(const p of players.values())if(p.online&&Date.now()-p.lastSeen>20000){p.online=false;changed=true}
   if(changed)publish();
  }else if(!joined)hello();
  else if(Date.now()-last>12000){
   relayNotice('TV sans réponse · reconnexion…');hello();
   if(++missed>12)abort('La TV ne répond plus. Vérifie que la salle est toujours ouverte.');
  }else missed=0;
 },2000);
 if(!tv)answerRetry=setInterval(()=>{
  if(pendingAnswer&&view?.phase==='open'&&view.round===pendingAnswer.round&&link?.open&&!view.answered)sendTo('host',pendingAnswer)
 },1100);
 if(tv){
 const refresh=async()=>{if(relay!==r)return;try{await roomRegistry(requestedCode,me);relayNotice('')}catch{if(relay===r){relayNotice('Relais instable · nouvelle tentative…');r.retryRegistry=setTimeout(refresh,4000)}}};
 r.registryBeat=setInterval(refresh,45000);
 // On actual close or refresh, release the registered code using the existing session only.
 try{sessionStorage.setItem('fs49-host-room',JSON.stringify({code:requestedCode,key:me}))}catch{}
 }
 channel.subscribe(s=>{
  if(relay!==r)return;
  r.connected=s==='SUBSCRIBED';
  if(!r.connected){relayNotice('Connexion au relais interrompue · reconnexion…');return}
  relayNotice('');
  if(tv){
   if(!ready){clearTimeout(r.limit);ready=true;startRoom()}else publish();
  }else hello();
 });
}

// Release a host room when the tab is really closed or reloaded (not when it is simply hidden).
window.addEventListener('pagehide',event=>{
 if(event.persisted||role!=='host'||!relay?.registered||!cloudSession?.access_token)return;
 const r=relay;
 fetch(MUSIC_CLOUD_URL+'/rest/v1/rpc/fs49_host_room',{method:'POST',keepalive:true,headers:{apikey:MUSIC_CLOUD_KEY,Authorization:'Bearer '+cloudSession.access_token,'Content-Type':'application/json'},body:JSON.stringify({p_code:r.code,p_key:r.me,p_close:true})}).catch(()=>{});
});
