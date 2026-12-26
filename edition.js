// Family Show 4.9
let seat='',mobileName='',checkingHost=false;
async function openHost(mobile){
 if(checkingHost||role)return;
 checkingHost=true;
 try{
  await cloudReady;
  if(!cloudSession){cloudHome();app.querySelector('h2').textContent='Organisateur · Connecte-toi puis reviens à l’accueil';return}
  await cloudAccessToken();
  if(role||new URLSearchParams(location.search).has('join'))return;
  mobileName='';
  if(mobile){
   const value=prompt(tr('Ton prénom pour jouer','Twoje imię'))?.trim().slice(0,22);
   if(!value)return;
   mobileName=value;
  }
  await hostStart();
 }catch(e){status(e.message||'Connexion impossible.')}
 finally{checkingHost=false}
}
const oldHost=renderHost;
renderHost=function(){
 if(seat&&room&&!room.escape&&['open','reveal'].includes(room.phase)){
  document.body.classList.remove('show-mode');
  playerId=seat;const previousRound=view?.round;view=stateFor(seat);chosen=view.answered?view.last:null;
  if(previousRound!==view.round){estimateDraft='';estimateRound=view.round;}
  const draft=previousRound===view.round?$('guess')?.value:'';
  renderPlayer();
  if(draft&&$('guess'))$('guess').value=draft;
  app.insertAdjacentHTML('beforeend','<section class="panel"><div id="soundTools"></div>'+(room.phase==='reveal'?'<button class="secondary" onclick="togglePause()">'+(paused?'▶ Reprendre':'Ⅱ Pause')+'</button>'+ranking(scores()):'')+'</section>');
  soundPanel();tick();return;
 }
 if(seat)document.body.classList.remove('player');
 oldHost();
 if(seat&&room?.phase==='lobby'){
  $('mode').querySelector('[value="escape"]')?.remove();
  if(!$('mode').value)$('mode').value='mix';
  $('qr')?.parentElement?.insertAdjacentHTML('afterbegin','<div class="pill">📱 '+esc(mobileName)+' · Tu joues aussi</div>');
 }
}
function selfPlay(m){
 hostMessage(seat,{...m,round:room.round});
 if(room.phase==='open')renderHost();
}
const oldRemember=rememberPlayed;
rememberPlayed=function(q){
 if(!demoMode&&q)playedKeys.delete(questionKey(q));
 oldRemember(q);
};
function rotation(pool){
 const rank=new Map([...playedKeys].map((k,i)=>[k,i]));
 const unique=[...new Map(pool.map(q=>[questionKey(q),q])).values()];
 const fresh=[],old=[];
 for(const q of unique)(!demoMode&&rank.has(questionKey(q))?old:fresh).push(q);
 old.sort((a,b)=>rank.get(questionKey(a))-rank.get(questionKey(b)));
 const queue=balancePool(shuffle(fresh)),result=[];
 // Spread out artists, collections and identical products among unseen questions.
 const used=new Set();
 while(queue.length){
  const prev=result.at(-1);
  let i=0;
  if(prev?.artistKey){
   i=queue.findIndex(q=>q.artistKey!==prev.artistKey&&q.genreKey!==prev.genreKey);
   if(i<0)i=queue.findIndex(q=>q.artistKey!==prev.artistKey);
  }else if(prev?.prices&&used.size<60){
   i=queue.findIndex(q=>q.prices&&q.opts.every(x=>!used.has(x[0])));
   if(i<0)used.clear();
  }
  const q=queue.splice(Math.max(0,i),1)[0];result.push(q);
  if(q.prices)q.opts.forEach(x=>used.add(x[0]));
 }
 return result.concat(old);
}
buildDeck=function(mode,n,canDuel){
 if(mode==='route')return rotation(roadQuiz.sets.flat()).slice(0,40).map(prepared);
 if(mode==='melodies')return rotation(BANK.filter(q=>q.notes)).slice(0,n).map(prepared);
 if(isLibraryMode(mode))return rotation(customTracks).slice(0,n).map(prepared);
 const quizzes=BANK.filter(q=>q.type==='quiz'&&q.cat!=='price');
 const duel=q=>({...q,type:'duel',cat:'duel',historyKey:questionKey(q)});
 if(mode==='duel')return rotation(quizzes).slice(0,n).map(duel).map(prepared);
 if(mode!=='mix')return priceRounds(rotation(BANK.filter(q=>q.cat===mode)).slice(0,n).map(prepared));
 const source=[...quizzes,...BANK.filter(q=>['tf','estimate','photo','price'].includes(q.cat)),...customTracks];
 const rank=new Map([...playedKeys].map((k,i)=>[k,i]));
 const unique=[...new Map(source.map(q=>[questionKey(q),q])).values()];
 const fresh=unique.filter(q=>demoMode||!rank.has(questionKey(q)));
 const old=unique.filter(q=>!demoMode&&rank.has(questionKey(q))).sort((a,b)=>rank.get(questionKey(a))-rank.get(questionKey(b)));
 const groups=[rotation(fresh.filter(q=>q.type==='quiz'&&q.cat!=='price')),
 ...['tf','estimate','photo','price','music'].map(c=>rotation(fresh.filter(q=>q.cat===c)))];
 const out=[],pat=[0,1,0,2,3,0,5,6,1,4,0,2,5,0,3];
 for(let i=0;out.length<n&&groups.some(g=>g.length);i++){
  const slot=pat[i%pat.length],q=groups[slot===6?0:slot].shift();
  if(q)out.push(slot===6&&canDuel?duel(q):q);
 }
 return priceRounds(out.concat(old.slice(0,Math.max(0,n-out.length))).map(prepared));
};
for(let i=BANK.length-1;i>=0;i--)if(BANK[i].cat==='photo')BANK.splice(i,1);
const photoCache=new Map();
async function loadPhotos(list){
 const pending=list.filter(q=>q.type==='photo');
 if(!pending.length)return;
 status('Préparation des photos…');
 async function worker(){
  while(pending.length){
   const q=pending.shift(),name=q.photo;
   q.photo='';
   try{
    if(!photoCache.has(name)){
     const r=await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(name),{referrerPolicy:'no-referrer',signal:AbortSignal.timeout(3500)});
     const url=(await r.json()).thumbnail?.source;
     if(!url?.startsWith('https://upload.wikimedia.org/'))continue;
     const img=new Image();img.referrerPolicy='no-referrer';img.src=url;
     await Promise.race([img.decode(),new Promise((_,reject)=>setTimeout(reject,3000))]);
     photoCache.set(name,url);
    }
    q.photo=photoCache.get(name);
   }catch{}
  }
 }
 await Promise.all(Array.from({length:4},worker));
 status('');
}
function photo(q){
 if(q.type!=='photo')return '';
 const hint='<div class="notice">'+esc(q.hint?.[lang==='pl'?1:0]||'Indice')+'</div>';
 if(!q.photo?.startsWith('https://upload.wikimedia.org/'))return hint;
 const reveal=q.correct!=null;
 const parts=q.photo.split('/');const file=decodeURIComponent(parts.includes('thumb')?parts.at(-2):parts.at(-1));
 return '<div class="mystery"><img referrerpolicy="no-referrer" class="photo" style="'+((role==='host'?room?.phase:view?.phase)==='reading'?'filter:blur(16px)':'')+'" alt="Photo mystère" src="'+esc(q.photo)+'" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><div hidden>'+hint+'</div>'+(reveal?'<a target="_blank" rel="noopener noreferrer" href="https://en.wikipedia.org/wiki/File:'+encodeURIComponent(file)+'">Photo · crédits et licence</a>':'')+'</div>';
}
