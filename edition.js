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
  mobileName='';resetSmartProfiles();
  if(mobile){showMobileProfile();return}
  await hostStart();
 }catch(e){status(e.message||'Connexion impossible.')}
 finally{checkingHost=false}
}
const oldHost=renderHost;
renderHost=function(){
 if(seat&&room&&!room.escape&&['open','reveal'].includes(room.phase)){
  motionLeaveCountdown();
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
// Knowledge difficulty is deliberately separate from the existing scoring styles.
const difficultyLabels={all:'Variée',easy:'Facile',medium:'Intermédiaire',hard:'Expert'};
let selectedDifficulty='all';
try{const d=localStorage.getItem('fs49-difficulty');if(Object.prototype.hasOwnProperty.call(difficultyLabels,d))selectedDifficulty=d}catch{}
function questionDifficulty(q){
 if(q.cat==='route'||q.type==='music'||q.type==='manual')return 'standard';
 if(q.prices){const ratio=Math.max(...q.prices)/Math.min(...q.prices);return ratio>=2.6?'easy':ratio<=1.65?'hard':'medium';}
 return q.difficulty||q.level||'medium';
}
function difficultyPool(pool,d=selectedDifficulty){return d==='all'?pool:pool.filter(q=>['standard',d].includes(questionDifficulty(q)))}
function difficultyMode(mode){return !['route','escape','music','custommusic','melodies','manual'].includes(mode)}
function setDifficulty(value){
 if(!Object.prototype.hasOwnProperty.call(difficultyLabels,value))return;
 selectedDifficulty=value;try{localStorage.setItem('fs49-difficulty',value)}catch{}syncMode();
}
function modeDifficultyCount(mode){
 const pool=mode==='duel'?BANK.filter(q=>q.type==='quiz'&&q.cat!=='price'):BANK.filter(q=>q.cat===mode);
 return new Set(difficultyPool(pool).map(questionKey)).size;
}
function difficultyStatus(mode){
 if(!difficultyMode(mode)||mode==='mix'||mode==='custom')return '';
 const n=modeDifficultyCount(mode);return n===0?'Aucune question à ce niveau : choisis un autre niveau.':'';
}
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
// Each selected theme is represented once per cycle when enough fresh questions exist.
function customDeck(n,canDuel,themes=customThemes,withDuels=customDuels){
 const valid=[...new Set(themes)].filter(k=>Object.prototype.hasOwnProperty.call(customThemeInfo,k));
 const groups=valid.map(k=>rotation(difficultyPool(k==='route'?roadQuiz.sets.flat():k==='music'?customTracks:BANK.filter(q=>q.cat===k&&q.type!=='manual'))));
 const seen=new Set(),fresh=[],old=[],rank=new Map([...playedKeys].map((k,i)=>[k,i]));
 for(const group of groups){const q=[];for(const item of group){const key=questionKey(item);if(seen.has(key))continue;seen.add(key);if(!demoMode&&rank.has(key))old.push(item);else q.push(item)}fresh.push(q)}
 const out=[];
 while(out.length<n&&fresh.some(g=>g.length)){const order=shuffle([...fresh.keys()]);for(const i of order){if(out.length>=n)break;if(fresh[i].length)out.push(fresh[i].shift());}}
 old.sort((a,b)=>rank.get(questionKey(a))-rank.get(questionKey(b)));
 out.push(...old.slice(0,Math.max(0,n-out.length)));
 let eligible=0;return priceRounds(out.map(q=>{if(canDuel&&withDuels&&q.type==='quiz'&&!['price','route'].includes(q.cat)&&++eligible%7===0)q={...q,type:'duel',cat:'duel',historyKey:questionKey(q)};return prepared(q)}));
}
buildDeck=function(mode,n,canDuel){
 if(mode==='custom')return customDeck(n,canDuel);
 if(mode==='route')return rotation(roadQuiz.sets.flat()).slice(0,40).map(prepared);
 if(mode==='melodies')return rotation(BANK.filter(q=>q.notes)).slice(0,n).map(prepared);
 if(isLibraryMode(mode))return rotation(customTracks).slice(0,n).map(prepared);
 const quizzes=difficultyPool(BANK.filter(q=>q.type==='quiz'&&q.cat!=='price'));
 const duel=q=>({...q,type:'duel',cat:'duel',historyKey:questionKey(q)});
 if(mode==='duel')return canDuel?rotation(quizzes).slice(0,n).map(duel).map(prepared):[];
 if(mode!=='mix')return priceRounds(rotation(difficultyPool(BANK.filter(q=>q.cat===mode))).slice(0,n).map(prepared));
 const source=difficultyPool([...quizzes,...BANK.filter(q=>['tf','estimate','photo','price'].includes(q.cat)),...customTracks]);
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
async function loadPhotos(list){
 const pending=list.filter(q=>q.type==='photo');if(!pending.length)return;
 status('Vérification des photos intégrées…');
 const unavailable=new Set();
 await Promise.all(pending.map(async q=>{
  try{const img=new Image();await new Promise((resolve,reject)=>{let timer=setTimeout(()=>reject(Error('missing')),4500);img.onload=()=>{clearTimeout(timer);img.naturalWidth?resolve():reject(Error('missing'));};img.onerror=()=>{clearTimeout(timer);reject(Error('missing'));};img.src=q.photo;});}
  catch{unavailable.add(q)}
 }));
 for(let i=list.length-1;i>=0;i--)if(unavailable.has(list[i]))list.splice(i,1);
 status(unavailable.size?'Photos manquantes retirées de cette partie.':'');
}
function mysteryCredit(path){
 return Object.values(MYSTERY_PHOTOS).find(m=>'photos/'+m.file===path);
}
function photo(q){
 if(q.type!=='photo')return '';
 const m=mysteryCredit(q.photo);if(!m)return '<p class="notice">Photo indisponible.</p>';
 const reveal=q.correct!=null&&(role==='host'?room?.phase:view?.phase)==='reveal';
 const author=esc(m.author.replace(/\s+/g,' ')),credit=reveal?'<small class="photo-credit"><a target="_blank" rel="noopener noreferrer" href="'+esc(m.source)+'">'+author+' · '+esc(m.license)+'</a>'+(m.licenseUrl?' · <a target="_blank" rel="noopener noreferrer" href="'+esc(m.licenseUrl)+'">Licence</a>':'')+' · image redimensionnée</small>':'';
 return '<div class="mystery"><img class="photo" style="'+((role==='host'?room?.phase:view?.phase)==='reading'?'filter:blur(16px)':'')+'" alt="Photo mystère" src="'+esc(q.photo)+'" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><div class="notice" hidden>Photo non chargée sur cet appareil. Regarde la TV.</div>'+credit+'</div>';
}

// Player result animation: one per round, no video downloads on guest devices.
const renderPlayerWithoutMotion=renderPlayer;
renderPlayer=function(){if(view)document.body.setAttribute?.('data-motion',motionAllowed(motionPolicy(view))?motionPolicy(view):'off');renderPlayerWithoutMotion();motionFeedback(view,false)};
