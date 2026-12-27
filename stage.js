let lobbyStep=0;
const stepNames=['Joueurs','Équipes','Jeu','Départ'];
function syncMode(){
 const v=$('mode').value,mission=v==='escape';
 $('priceInfo').hidden=v!=='price';
 $('escapeSettings').hidden=!mission;
 $('length').parentElement.hidden=mission;
 $('speed').parentElement.hidden=mission;
 $('musicSettings').hidden=!(isLibraryMode(v)||v==='mix');
}
function stepTo(i,restoring=false){
 if(!$('steps')||i<0||i>3)return;
 if(!restoring){
  if(i>1&&!teamReady())i=1;
  if(i===3&&![...players.values()].some(p=>p.online))i=0;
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
 $('forward').disabled=i===1&&!teamReady();
 if(i===3){
  const describe=id=>esc($(id).selectedOptions[0]?.textContent);
  const scope=$('mode').value==='escape'?describe('mission-id')+' · '+describe('mission-minutes'):describe('mode')+' · '+describe('length')+' questions · '+describe('speed');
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
 app.innerHTML=`<section class="fs-board">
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
