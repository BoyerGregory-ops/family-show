const customThemeInfo={
 general:['🧠','Culture générale','#57d8ff'],screen:['🎬','Cinéma et séries','#cc9aff'],
 sport:['🏆','Sport','#82efa5'],football:['⚽','Football','#a4f07c'],
 miss:['👑','Miss France','#ffbe71'],stars:['⭐','Stars','#ffdc78'],
 generations:['🎙️','Générations et musique','#dda0ed'],noel:['🎄','Noël','#98e0bc'],
 tf:['⚡','Vrai ou faux','#ffce62'],estimate:['🎯','Le juste chiffre','#ff9e7d'],
 price:['🛍️','Le juste prix','#f5a3d8'],photo:['📷','Photos mystères','#83bfff'],
 route:['🚦','Code de la route','#fcb864'],music:['🎵','Blind test MP3','#b7a3ff']
};
let customThemes=new Set(),customDuels=false;
try{const saved=JSON.parse(localStorage.getItem('fs49-custom-themes')||'[]');if(Array.isArray(saved))customThemes=new Set(saved.filter(k=>Object.prototype.hasOwnProperty.call(customThemeInfo,k)));customDuels=localStorage.getItem('fs49-custom-duels')==='1'}catch{}
function saveCustomThemes(){try{localStorage.setItem('fs49-custom-themes',JSON.stringify([...customThemes]));localStorage.setItem('fs49-custom-duels',customDuels?'1':'0')}catch{}}
function customThemeCount(k){return k==='music'?selectedMusicTracks().length:k==='route'?roadQuiz.sets.flat().length:new Set(difficultyPool(BANK.filter(q=>q.cat===k&&q.type!=='manual')).map(questionKey)).size}
function customThemeHTML(){
 return Object.entries(customThemeInfo).map(([k,[icon,label,color]])=>`<label class="theme-tile ${customThemes.has(k)?'chosen-theme':''}" style="--theme-accent:${color}"><input type="checkbox" value="${k}" ${customThemes.has(k)?'checked':''} onchange="toggleCustomTheme(this.value,this.checked)"><span class="theme-icon">${icon}</span><span class="theme-copy"><strong>${label}</strong><small id="theme-count-${k}">${customThemeCount(k)} ${k==='music'?'morceaux':'questions'}</small></span><span class="theme-check" aria-hidden="true">✓</span></label>`).join('');
}
function toggleCustomTheme(k,checked){
 if(!Object.prototype.hasOwnProperty.call(customThemeInfo,k))return;
 if(checked)customThemes.add(k);else customThemes.delete(k);saveCustomThemes();syncMode();
}
function selectCustomThemes(all){
 customThemes.clear();if(all)for(const k of Object.keys(customThemeInfo))if(customThemeCount(k)>0&&(k!=='music'||customThemeCount(k)>=4))customThemes.add(k);
 saveCustomThemes();const box=$('themeTiles');if(box)box.innerHTML=customThemeHTML();syncMode();
}
function customSummary(){return [...customThemes].map(k=>customThemeInfo[k]?.[1]).filter(Boolean).join(' · ')}
function customReady(){if(!customThemes.size)return 'Choisis au moins un thème.';if(customThemes.has('music')&&selectedMusicTracks().length<4)return 'Blind test : importe ou sélectionne au moins 4 morceaux, ou décoche ce thème.';if([...customThemes].some(k=>!customThemeCount(k)))return 'Un thème sélectionné ne contient aucune question à ce niveau. Change le niveau ou décoche ce thème.';return ''}
function syncCustomThemes(){
 const panel=$('customSettings'),mode=$('mode');if(!panel||!mode)return;
 const active=mode.value==='custom';panel.hidden=!active;if(!active)return;
 for(const k of Object.keys(customThemeInfo)){const n=$('theme-count-'+k);if(n)n.textContent=customThemeCount(k)+(k==='music'?' morceaux':' questions')}
 for(const input of panel.querySelectorAll('#themeTiles input')){input.checked=customThemes.has(input.value);input.closest('label').classList.toggle('chosen-theme',input.checked)}
 const duels=$('customDuelsWrap');duels.hidden=!room?.teamCount;if($('customDuels'))$('customDuels').checked=customDuels&&!!room?.teamCount;
 const available=[...customThemes].reduce((n,k)=>n+customThemeCount(k),0),requested=Number($('length').value);
 const problem=customReady();
 $('themeSummary').textContent=problem||customThemes.size+' thème(s) · '+available+' éléments disponibles'+(requested>available?' · Partie limitée au nombre de questions disponibles.':'');
 $('themeSummary').classList.toggle('theme-warning',!!problem||requested>available);
 if(lobbyStep===2&&$('forward'))$('forward').disabled=!!problem;
}
let lobbyStep=0;
const stepNames=['Joueurs','Équipes','Jeu','Départ'];
function syncMode(){
 const v=$('mode').value,mission=v==='escape';
 $('priceInfo').hidden=v!=='price';
 $('escapeSettings').hidden=!mission;
 $('length').parentElement.hidden=mission;
 $('speed').parentElement.hidden=mission;
 $('difficultySettings').hidden=!difficultyMode(v);
 if(difficultyMode(v)){
  const note=$('difficultyInfo'),n=v==='mix'||v==='custom'?null:modeDifficultyCount(v);
  note.textContent=n===null?'Les thèmes sélectionnés suivent ce niveau ; code de la route et blind test restent au format standard.':n+' questions disponibles à ce niveau'+(Number($('length').value)>n?' · La partie sera limitée à '+n+' questions.':'.');
 }
 $('musicSettings').hidden=!(isLibraryMode(v)||v==='mix'||v==='custom'&&customThemes.has('music'));
 syncCustomThemes();if(lobbyStep===2&&$('forward')&&v!=='custom')$('forward').disabled=!!difficultyStatus(v);
}
function stepTo(i,restoring=false){
 if(!$('steps')||i<0||i>3)return;
 if(!restoring){
  if(i>1&&!teamReady())i=1;
  if(i===3&&![...players.values()].some(p=>p.online))i=0;
  if(i===3&&$('mode').value==='custom'&&customReady()){status(customReady());return}
  if(i===3&&difficultyStatus($('mode').value)){status(difficultyStatus($('mode').value));return}
  if(i===3&&isLibraryMode($('mode').value)&&selectedMusicTracks().length<Math.max(4,+$('length').value)){
   $('musicSettings').querySelector('details').open=true;refreshTrackChoice(true);return;
  }
  presenter.stop();cancelPreview();stopClip();status('');
 }
 lobbyStep=i;
 $('steps').innerHTML=stepNames.map((name,j)=>`<button type="button" class="${j===i?'now':j<i?'done':''}" ${j===i?'aria-current="step"':''} ${j>i?'disabled':''} onclick="stepTo(${j})"><b>${j<i?'✓':j+1}</b> ${name}</button>`).join('');
 document.querySelectorAll('[data-step]').forEach(p=>p.hidden=Number(p.dataset.step)!==i);
 $('previous').hidden=i===0;$('forward').hidden=i===3;$('launch').hidden=i!==3;
 $('forward').textContent=['Valider les joueurs →','Valider les équipes →','Valider le jeu →'][i]||'';
 $('forward').disabled=i===1&&!teamReady()||i===2&&($('mode').value==='custom'?!!customReady():!!difficultyStatus($('mode').value));
 if(i===3){
  motionPrime();
  const describe=id=>esc($(id).selectedOptions[0]?.textContent);
  const scope=$('mode').value==='escape'?describe('mission-id')+' · '+describe('mission-minutes'):describe('mode')+' · '+describe('length')+' questions · '+describe('speed')+(difficultyMode($('mode').value)?' · '+difficultyLabels[selectedDifficulty]:'')+($('mode').value==='custom'?'<div class="recap-themes">'+esc(customSummary())+'</div>':'');
  $('recap').innerHTML='<strong>'+scope+'</strong><br>'+[...players.values()].filter(p=>p.online).length+' joueur(s) · '+(room.teamCount?room.teamCount+' équipes':'Individuel');
  if($('launch').disabled)status('Vérifie les joueurs connectés et les équipes avant le départ.');
 }
 if(!restoring){document.querySelector('.setup-body').scrollTop=0;window.scrollTo(0,0)}
}
function startReading(){
 const session=room,q=current,start=Date.now();
 room.phase='reading';room.readDone=false;room.deadline=0;delete room.openedAt;
 publish();
 const fallback=Math.max(3500,Math.min(16000,q.fr.trim().split(/\s+/).length*440));
 function complete(spoken){
  if(room!==session||current!==q||room.phase!=='reading')return;
  const wait=2000+(spoken?0:Math.max(0,fallback-(Date.now()-start)));
  scheduleAuto('reading',wait,()=>{
   if(room!==session||current!==q||room.readDone)return;
   room.readDone=true;
   if(q.type==='music'&&!demoMode)playMelody();else beginRound();
  });
 }
 if(!voiceEnabled||!presenter.speak(q.fr,'fr',false,complete))complete(false);
}
function renderReading(s){
 const host=role==='host',q=host?current:s.question;
 if(!q)return;
 if(host)document.body.classList.add('show-mode');
 app.innerHTML=`<section class="reading panel" aria-live="polite">
 <div class="live-label">QUESTION ${s.round} / ${s.total}</div>
 ${questionTitle(q,host)}${photo(q)}
 <div class="reading-note">${host?'Les réponses arrivent après la lecture':tr('Lis la question. Les réponses vont apparaître.','Przeczytaj pytanie. Za chwilę pojawią się odpowiedzi.')}</div>
 <div id="status"></div></section>`;
 window.scrollTo(0,0);
}
function renderBoard(){
 const reopen=!!$('tableau')?.open;
 const s=room,q=stateFor('').question,ps=scores(),result=s.phase==='reveal',numeric=['estimate','price'].includes(q.type);
 const playing=ps.filter(x=>roundEligible(x.id)&&x.online);
 const winner=ps.find(x=>x.id===s.winner);
 document.body.classList.add('show-mode');
 const hint=q.type==='price'?'Le plus proche sans dépasser / Bez przekroczenia':'Le plus proche gagne / Najbliższa odpowiedź wygrywa';
 const choices=numeric?'<div class="value-card">'+(result?'Réponse · '+esc(q.value)+' '+esc(q.unit):hint)+'</div>':
 q.type==='manual'?'<div class="value-card">BUZZ ! '+esc(winner?.name)+'</div>':answerGrid(q,false,null,true);
 const detail=s.duel?.length?s.duel.map(id=>esc(players.get(id)?.name)).join(' vs '):q.cat==='route'?'🚦 Code de la route':category(q,true);
 const fastest=winner&&s.firstCorrectMs!=null?' · '+(s.firstCorrectMs/1000).toFixed(2).replace('.',',')+' s':'';
 const next=result?`<button class="secondary" onclick="togglePause()">${paused?'▶ Reprendre':'Ⅱ Pause'}</button>`:'';
 app.innerHTML=`<section class="fs-board" style="--round-progress:${Math.min(100,s.round/s.total*100)}%">
  <div class="board-meta"><strong>${demoMode?'DÉMO · ':''}${s.round} / ${s.total}　${detail}</strong><span>${levelLabel(q,true)} · ${q.type==='duel'?150:100} pts max</span><span id="timer"></span></div>
  <div class="board-title">${questionTitle(q,true)}</div>
  <div class="board-main ${q.photo?'with-photo':''}">${photo(q)}${choices}</div>
  <div class="board-foot"><strong>${result?(winner?'🏆 '+esc(winner.name)+' · +'+winner.gain+' pts'+fastest:'Aucun gagnant'):playing.filter(x=>x.answered).length+' / '+playing.length+' réponses'}</strong>
  <span class="leaders">${ps.slice(0,3).map((p,i)=>['🥇','🥈','🥉'][i]+' '+esc(p.name)+' '+p.score).join('　')}</span>
  <div id="soundTools"></div>${next}<button class="secondary" onclick="$('tableau').showModal()">Classement</button></div>
  <div id="status" role="status"></div>
  <dialog id="tableau"><button class="secondary" onclick="this.parentNode.close()">Fermer ×</button><h2>Classement</h2>${showRows(ps)}${teamHTML(teamRank(ps),ps)}</dialog>
 </section>`;
 tick();rememberShow(ps);if(reopen)$('tableau').showModal();
 if(result)showJoke(s);
 window.scrollTo(0,0);
}
let lastJoke=null;
function showJoke(s){
 const pair=s.quote||s.comment;
 if(!pair||lastJoke===pair)return;
 lastJoke=pair;
 const node=document.createElement('aside');
 node.className='fs-joke';node.setAttribute('role','status');
 node.innerHTML=showComment(pair,true);
 app.append(node);
 const hide=()=>{if(!node.isConnected)return;if(presenter.busy()){setTimeout(hide,200);return}node.style.opacity='0';setTimeout(()=>node.remove(),220)};
 setTimeout(hide,Math.min(5900,Math.max(3300,pair[0].length*58)));
}
function fitBoard(){
 const board=document.querySelector('.fs-board');if(!board)return;
 for(const node of board.querySelectorAll('.board-title,.answer')){
  const target=node.querySelector('h2')||node;
  target.style.fontSize='';
  let size=parseFloat(getComputedStyle(target).fontSize);
  while(size>14&&(node.scrollHeight>node.clientHeight+1||node.scrollWidth>node.clientWidth+1||(target!==node&&(target.scrollHeight>node.clientHeight-12||target.scrollWidth>node.clientWidth-12)))){
   size-=1;target.style.fontSize=size+'px';
  }
 }
}
window.addEventListener('resize',fitBoard);
