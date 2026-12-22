/* FAMILY SHOW v4.8: reconnect, balanced teams and six original escape missions.
   No backend changes; the TV remains authoritative. Never distribute secret answers. */
let retryTimer=0,retryCount=0,playerName='',playerToken='',pendingAnswer=null,answerRetry=0,connectionGeneration=0,forcePlayerRender=false;
function validReconnectToken(t){return typeof t==='string'&&/^[a-zA-Z0-9-]{12,100}$/.test(t)}
function reconnectToken(c){try{let k='family-token-'+c,t=localStorage.getItem(k);if(!validReconnectToken(t)){t=id()+id();localStorage.setItem(k,t)}return t}catch{return id()+id()}}
function stopPlayerConnection(){connectionGeneration++;clearTimeout(retryTimer);clearInterval(answerRetry);retryTimer=answerRetry=0;pendingAnswer=null;resetClock();if(link){try{link.close()}catch{}link=null}if(peer&&role==='player'){try{peer.destroy()}catch{}peer=null}}
function connectPlayer(n){playerName=n;playerToken=reconnectToken(code);retryCount=0;clearInterval(answerRetry);answerRetry=setInterval(()=>{if(pendingAnswer&&view?.phase==='open'&&view.round===pendingAnswer.round&&link?.open&&!view.answered)sendTo('host',pendingAnswer)},1000);openPlayerConnection()}
function openPlayerConnection(){if(role!=='player'||local)return;clearTimeout(retryTimer);let gen=++connectionGeneration;const old=peer;link=null;if(old)try{old.destroy()}catch{};peer=new Peer(id());let accepted=false;const retry=()=>{if(gen!==connectionGeneration||role!=='player')return;resetClock();link=null;status('Connexion interrompue · reconnexion automatique…');if(view&&!view.escape)renderPlayer();else if(view)renderEscapePlayer();status('Connexion interrompue · reconnexion automatique…');clearTimeout(retryTimer);retryTimer=setTimeout(openPlayerConnection,Math.min(8000,800*2**Math.min(4,retryCount++)))};
peer.on('open',()=>{if(gen!==connectionGeneration)return;let c=peer.connect(hostId(code),{reliable:true});link=c;c.on('open',()=>{if(gen!==connectionGeneration)return;c.send({type:'join',name:playerName,identity:playerId,token:playerToken});startClock()});c.on('data',m=>{if(gen!==connectionGeneration)return;if(m.type==='state'){if(!accepted)forcePlayerRender=true;accepted=true;retryCount=0;clearTimeout(retryTimer)}receive(m)});c.on('close',retry);c.on('error',retry)});
peer.on('error',retry);retryTimer=setTimeout(()=>{if(!accepted)retry()},12000)}
function sendAnswer(m){pendingAnswer=m;sendTo('host',m)}
function onPlayerState(s){if(pendingAnswer){if(s.round!==pendingAnswer.round||s.answered||s.phase!=='open')pendingAnswer=null;else if(link?.open)sendTo('host',pendingAnswer)}}

const TEAM_NAMES=['🔥 Flammes','⚡ Éclairs','🦊 Renards','🐉 Dragons','⭐ Étoiles'];
let lobbyConfig={teams:0,mission:'vault',difficulty:'normal',minutes:30};
function captureExtraLobby(){if(!$('team-count'))return;lobbyConfig={teams:Number($('team-count').value),mission:$('mission-id').value,difficulty:$('mission-level').value,minutes:Number($('mission-minutes').value)}}
function extraLobbyHTML(){return '<div class="grid mission-config"><div><label for="mission-id">Mission Escape Game</label><select class="field" id="mission-id">'+Object.entries(MISSIONS).map(([k,m])=>'<option value="'+k+'">'+esc(m.icon+' '+m.name)+'</option>').join('')+'</select></div><div><label for="mission-level">Difficulté / Poziom</label><select class="field" id="mission-level"><option value="easy">Facile / Łatwy</option><option value="normal">Normal</option><option value="hard">Expert</option></select></div><div><label for="mission-minutes">Durée Escape Game</label><select class="field" id="mission-minutes">'+[15,20,30,45,60].map(x=>'<option value="'+x+'">'+x+' min</option>').join('')+'</select></div></div>'}
function restoreExtraLobby(){if(!$('team-count'))return;$('team-count').value=lobbyConfig.teams;$('mission-id').value=lobbyConfig.mission;$('mission-level').value=lobbyConfig.difficulty;$('mission-minutes').value=lobbyConfig.minutes}
function assignTeams(n,draw=false){
 const count=n>=2&&n<=TEAM_NAMES.length?n:0;
 room.teamCount=count;
 const all=[...players.values()],sizes=Array(count).fill(0);
 if(!count){for(const p of all)p.team=null;return}
 for(const p of all){
  if(draw||!Number.isInteger(p.team)||p.team<0||p.team>=count)p.team=null;
  else if(p.online)sizes[p.team]++;
 }
 const pending=all.filter(p=>p.team==null);
 for(const p of shuffle(pending).sort((a,b)=>Number(b.online)-Number(a.online))){
  p.team=sizes.indexOf(Math.min(...sizes));if(p.online)sizes[p.team]++;
 }
}
function teamReady(){
 if(!room.teamCount)return true;
 return TEAM_NAMES.slice(0,room.teamCount).every((_,i)=>[...players.values()].some(p=>p.online&&p.team===i));
}
function changeTeams(draw=false){
 if(room?.phase!=='lobby'||cloudPreparing)return;
 captureExtraLobby();assignTeams(lobbyConfig.teams,draw);publish();
}
function moveMember(field){
 if(room?.phase!=='lobby'||cloudPreparing)return;
 const p=players.get(field.dataset.member),team=Number(field.value);
 if(p&&Number.isInteger(team)&&team>=0&&team<room.teamCount){p.team=team;publish()}
}
function teamEditor(){
 if(!room?.teamCount)return '';
 const names=TEAM_NAMES.slice(0,room.teamCount);
 return `<section class="team-editor"><h3>Composition des équipes</h3>
 <p>Choisis une équipe pour chaque joueur. Le classement utilise la moyenne des points.</p>
 <div class="team-cards">${names.map((name,i)=>{
  const members=[...players].filter(([,p])=>p.team===i);
  return `<div class="team-card"><strong>${name} · ${members.filter(([,p])=>p.online).length}</strong>
  ${members.map(([id,p])=>`<label class="team-member"><span>${esc(p.name)}${p.online?'':' · hors ligne'}</span><select class="field" aria-label="Équipe de ${esc(p.name)}" data-member="${esc(id)}" onchange="moveMember(this)">${names.map((v,j)=>`<option value="${j}" ${i===j?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')||'<p>En attente de joueurs</p>'}</div>`;
 }).join('')}</div>
 <button type="button" class="secondary wide" onclick="changeTeams(true)">🎲 Mélanger les équipes</button>
 ${teamReady()?'':'<p role="status">Il faut au moins un joueur connecté dans chaque équipe.</p>'}</section>`;
}
function teamBadge(p){
 return Number.isInteger(p?.team)?' · '+esc(TEAM_NAMES[p.team]):'';
}
function teamRoster(ps,team){
 return ps.filter(p=>p.team===team).map(p=>esc(p.name)+(p.online===false?' ○':'')).join(' · ');
}
function teamHTML(items,ps,waiting=false){
 if(!items?.length)return '';
 return '<section class="panel team-panel"><h3>'+(waiting?tr('Les équipes','Drużyny'):tr('Classement par équipe · moyenne des scores','Drużyny · średnia punktów'))+'</h3>'+items.map(x=>'<div class="team-card"><strong>'+esc(x.name)+(waiting?'':' · '+Math.round(x.average*10)/10+' pts')+'</strong><div>'+teamRoster(ps,x.team)+'</div></div>').join('')+'</section>';
}
function teamRank(ps){if(!room?.teamCount)return [];return TEAM_NAMES.slice(0,room.teamCount).map((name,i)=>{const a=ps.filter(p=>p.team===i);return {name,team:i,count:a.length,average:a.length?a.reduce((s,p)=>s+p.score,0)/a.length:0}}).sort((a,b)=>b.average-a.average)}
function playerAvatar(name){let hash=0;for(const c of String(name))hash=(hash*31+c.codePointAt(0))>>>0;return ['🦊','🐻','🐯','🐸','🦉','🐼','🦁','🐵','🐨','🐙','🐧','🦄','🐲','🐱','🐶','🦝'][hash%16]}
function saveScoreArchive(){if(demoMode||!room||room.escape)return;try{localStorage.setItem('family-last-result',JSON.stringify({date:new Date().toISOString(),code,round:room.round,total:room.total,players:scores().map(({name,score,team})=>({name,score,team})),teams:teamRank(scores())}))}catch{}}
function birthdayGreeting(){let date=new Date();if(date.getMonth()!==11||date.getDate()!==19)return;let el=document.createElement('div');el.className='birthday-banner';el.innerHTML='<strong>🎂 Joyeux anniversaire Greg !</strong><span>Ce soir, même le présentateur n’a pas le droit de te laisser gagner. Bonne chance, champion !</span>';app.prepend(el)}

const MISSIONS={
 vault:{name:'Le casse du siècle',en:'The grand heist',pl:'Skok stulecia',icon:'💎',color:'#e4b85b',scene:'🏛️',intro:'Une banque entièrement fictive. Le coffre de spectacle protège un diamant de carton. Retrouvez les symboles magiques pour l’ouvrir.',introPl:'Fikcyjny bank. Skarbiec sceniczny chroni papierowy diament. Znajdź magiczne symbole.',objects:['Sceau doré','Carte constellation','Diamant de verre','Clé étoilée','Badge de musée','Étoile d’argent','Médaillon','Couronne'],final:'Le diamant de carton est à vous !'},
 rescue:{name:'Mission 112',en:'Mission 112',pl:'Misja 112',icon:'🚒',color:'#ff6e77',scene:'🚨',intro:'Au centre de secours imaginaire, un festival est privé de lumière. L’équipe doit résoudre les énigmes de coordination pour rétablir les signaux.',introPl:'W fikcyjnym centrum ratunkowym festiwal stracił światło. Rozwiąż zagadki koordynacyjne.',objects:['Écusson','Carte des signaux','Radio virtuelle','Lanterne','Boussole','Badge de secours','Jeton lumière','Fanion'],final:'Les lumières du festival se rallument !'},
 lab:{name:'Le laboratoire secret',en:'Secret laboratory',pl:'Tajne laboratorium',icon:'🧪',color:'#68efad',scene:'⚗️',intro:'Un cristal imaginaire dérègle la machine à bulles du laboratoire. Récupérez les fragments de formule pour arrêter cette expérience farfelue.',introPl:'Fikcyjny kryształ zakłóca maszynę do baniek. Zbierz części formuły.',objects:['Cristal bleu','Tube de lumière','Fragment de formule','Prisme','Atome en papier','Capsule','Miroir','Sceau scientifique'],final:'La machine à bulles est stabilisée !'},
 manor:{name:'Le manoir maudit',en:'The haunted manor',pl:'Nawiedzony dwór',icon:'🕯️',color:'#b8a0f7',scene:'🏚️',intro:'Le manoir chante chaque nuit. Ses portraits et objets gardent les fragments d’une mélodie oubliée. Libérez les habitants de cet enchantement.',introPl:'Dwór śpiewa każdej nocy. Portrety i przedmioty skrywają fragmenty zapomnianej melodii.',objects:['Portrait','Bougie magique','Lettre','Médaillon','Cloche','Broche','Livre','Clé de lune'],final:'La malédiction s’évanouit !'},
 north:{name:'Opération Pôle Nord',en:'Operation North Pole',pl:'Operacja Biegun Północny',icon:'🎄',color:'#66d9ef',scene:'🎅',intro:'Le traîneau du père Noël a perdu ses étoiles de navigation. Les lutins comptent sur vous pour retrouver les cadeaux avant le départ.',introPl:'Sanie Mikołaja zgubiły gwiazdy nawigacyjne. Elfy liczą na was!',objects:['Grelot','Ruban','Étoile','Flocon','Chaussette','Pomme de pin','Bonbon','Clé du traîneau'],final:'Noël est sauvé !'},
 time:{name:'Le voyage temporel',en:'Time travel',pl:'Podróż w czasie',icon:'⌛',color:'#7ebaff',scene:'🌀',intro:'Une horloge fantastique a mélangé les époques. Traversez ses portails et reconstituez la chronologie pour retrouver votre époque.',introPl:'Baśniowy zegar pomieszał epoki. Przejdź przez portale i odtwórz chronologię.',objects:['Sablier','Rune','Engrenage','Boussole','Carte des étoiles','Montre','Fragment du portail','Cristal du temps'],final:'La chronologie est rétablie !'}
};
const sym=['▲','●','◆','■','★','♥','☀','☾'],pitch=['grave / niski','moyen / średni','aigu / wysoki'];
let escapeInterval=0,escapeNotice='',escapeSound=null;
function randInt(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function missionPuzzles(m,level){const len=level==='easy'?4:level==='hard'?8:6;let puzzles=[];for(let i=0;i<len;i++){let kind=i%4,code='',parts=[],prompt='',hints=[],tones=null;
 if(kind===0){const chosen=shuffle(sym).slice(0,level==='hard'?5:4),values=chosen.map(()=>randInt(1,9));code=values.join('');prompt='Associez les symboles dans cet ordre : '+chosen.join('  ')+' . / Dopasuj symbole w tej kolejności.';parts=chosen.map((s,j)=>s+' = '+values[j]);hints=['L’ordre des symboles sur la télévision donne l’ordre des chiffres.','Chaque symbole correspond à un seul chiffre. Communiquez vos cartes.']}
 else if(kind===1){const first=randInt(1,9),step=randInt(2,7),terms=Array.from({length:5},(_,j)=>first+j*step);code=String(first+5*step);prompt='Quel nombre vient ensuite ? / Jaka jest kolejna liczba?';parts=[terms.slice(0,2).join(' → '),terms.slice(2,4).join(' → '),String(terms[4])];prompt+='  (1→5)';hints=['Reconstituez la suite avec les cartes 1, 2 et 3 dans cet ordre.','La différence entre deux nombres successifs est toujours identique.']}
 else if(kind===2){tones=Array.from({length:level==='hard'?5:4},()=>randInt(0,2));code=tones.map(x=>x+1).join('');prompt='Écoutez la séquence originale puis convertissez chaque son en chiffre. / Posłuchaj sekwencji i zamień dźwięki na cyfry.';parts=pitch.map((p,j)=>p+' = '+(j+1));hints=['Trois hauteurs possibles : grave, moyen, aigu.','Le bouton de répétition sur la TV permet de réécouter la séquence.']}
 else {let nums=Array.from({length:4},()=>randInt(1,9));let total=nums.reduce((a,b)=>a+b,0);code=String(total);prompt='Additionnez les quatre fragments de l’objet. / Dodaj cztery fragmenty.';parts=nums.map((x,j)=>'Fragment '+(j+1)+' : '+x);hints=['Chaque fragment est différent, même si deux valeurs sont égales.','Additionnez uniquement les cartes numérotées 1 à 4.']}
 puzzles.push({kind,code,parts,prompt,hints,tones,object:m.objects[i]})}return puzzles}
function startEscape(){captureExtraLobby();clearTimeout(autoTimer);clearTimeout(deadlineTimer);winnerSpotReset();cinemaReset();let m=MISSIONS[lobbyConfig.mission]||MISSIONS.vault;let ids=[...players].filter(([,p])=>p.online).map(([pid])=>pid);if(!ids.length)return;let groupCount=room.teamCount||1;room.escape={key:lobbyConfig.mission,level:lobbyConfig.difficulty,deadline:Date.now()+lobbyConfig.minutes*60000,groups:Array.from({length:groupCount},(_,i)=>({id:i,stage:0,solved:[],hints:0,wrong:0,stageAt:Date.now(),finishedAt:null,members:ids.filter(x=>(players.get(x).team??0)===i),puzzles:missionPuzzles(m,lobbyConfig.difficulty)}))};room.phase='open';room.round=1;room.total=room.escape.groups[0].puzzles.length;room.deadline=room.escape.deadline;room.duel=[];current=null;escapeNotice='';publish();clearInterval(escapeInterval);escapeInterval=setInterval(()=>{if(!room?.escape)return;if(room.phase==='open'&&Date.now()>=room.escape.deadline)finishEscape();else if(room.phase==='open')escapeTick()},250)}
function stopEscape(){clearInterval(escapeInterval);escapeInterval=0;escapeNotice='';if(room?.escape)delete room.escape}
function escapeRegister(pid){let e=room.escape;if(!e)return;let g=e.groups.find(x=>x.members.includes(pid));if(!g){g=[...e.groups].sort((a,b)=>a.members.length-b.members.length)[0];g.members.push(pid);players.get(pid).team=room.teamCount?g.id:null}}
function escapeGroup(pid){return room.escape.groups.find(g=>g.members.includes(pid))}
function escapeClues(g,pid,q){let online=g.members.filter(x=>players.get(x)?.online);if(!online.includes(pid)||!q)return [];let seat=online.indexOf(pid);let cards=q.parts.map((x,i)=>({n:i+1,text:x})).filter((_,i)=>i%online.length===seat);if(!cards.length&&q.parts.length){let i=seat%q.parts.length;cards=[{n:i+1,text:q.parts[i]}]}return cards}
function escapeState(pid,ps,now){let e=room.escape,m=MISSIONS[e.key],g=escapeGroup(pid),q=g?.puzzles[g.stage];return {escape:true,key:e.key,phase:room.phase,hostNow:now,deadline:e.deadline,round:g?g.stage+1:0,total:room.total,duel:[],players:ps,me:pid,group:g?.id,teamCount:e.groups.length,done:!!g?.finishedAt,objects:g?.solved||[],prompt:q?.prompt||'',clues:g?escapeClues(g,pid,q):[],tones:q?.tones||null,hint:q&&g.hints?q.hints[g.hints-1]:'',hintLevel:g?.hints||0,notice:g?.notice||'',groups:e.groups.map(a=>({id:a.id,stage:a.stage,total:a.puzzles.length,finishedAt:a.finishedAt,wrong:a.wrong})),title:m.name,final:m.final}}
function escapeMessage(pid,msg){if(room.phase!=='open'||Date.now()>=room.escape.deadline)return;let g=escapeGroup(pid),q=g?.puzzles[g.stage];if(!q||msg.stage!==g.stage+1)return;if(msg.type==='escapeHint'){g.hints=Math.min(q.hints.length,g.hints+1);publish();return}if(msg.type!=='escapeSolve'||typeof msg.code!=='string'||!/^\d{1,8}$/.test(msg.code))return;let p=players.get(pid);if(Date.now()-(p.lastEscapeTry||0)<700)return;p.lastEscapeTry=Date.now();if(msg.code!==q.code){g.wrong++;g.notice='Code incorrect / Błędny kod. Réessayez !';publish();return}g.solved.push(q.object);g.stage++;g.hints=0;g.stageAt=Date.now();g.notice='Objet découvert : '+q.object;if(g.stage===g.puzzles.length)g.finishedAt=Date.now();if(room.escape.groups.every(x=>x.finishedAt))finishEscape();else publish()}
function finishEscape(){if(!room?.escape||room.phase==='end')return;room.phase='end';clearInterval(escapeInterval);publish();showCue('result')}
function escapeTick(){let s=role==='host'?room:view,el=$('timer');if(!s?.escape||!el)return;let end=role==='host'?s.escape.deadline:s.deadline,n=Math.max(0,Math.ceil((end-(role==='host'?Date.now():hostClock()))/1000));el.textContent=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function escapeTheme(m){return 'style="--mission:'+m.color+'"'}
function renderEscapeHost(){let e=room.escape,m=MISSIONS[e.key];document.body.classList.add('show-mode');let end=room.phase==='end';let groups=[...e.groups].sort((a,b)=>Number(!!b.finishedAt)-Number(!!a.finishedAt)||(a.finishedAt&&b.finishedAt?a.finishedAt-b.finishedAt:b.stage-a.stage)||a.wrong-b.wrong);app.innerHTML='<section class="panel mission-stage" '+escapeTheme(m)+'><div class="mission-scene">'+m.scene+'</div><div class="pill">ESCAPE GAME · '+(e.groups.length>1?'COMPÉTITION':'COOPÉRATION')+'</div><h1>'+esc(m.name)+'</h1><p>'+esc(m.intro)+'</p><p class="translation">'+esc(m.introPl)+'</p><div class="timer mission-timer" id="timer"></div>'+(end?'<h2>'+esc(groups.some(x=>x.finishedAt)?m.final:'Temps écoulé !')+'</h2>':'<div class="notice">Communiquez vos indices privés. Les cartes sont réparties sur les téléphones.</div>')+groups.map(g=>{let q=g.puzzles[g.stage];return '<article class="mission-group"><h3>'+esc(e.groups.length===1?'Tous ensemble':TEAM_NAMES[g.id])+' · '+g.stage+'/'+g.puzzles.length+'</h3><p>'+g.members.map(id=>esc(players.get(id)?.name)).join(' · ')+'</p><div class="progress"><i style="width:'+100*g.stage/g.puzzles.length+'%"></i></div>'+(end||!q?'<strong>'+(g.finishedAt?'🏆 Mission réussie':'🔒 Mission incomplète')+'</strong>':'<p>'+esc(q.prompt)+'</p>'+(q.tones?'<button class="secondary" onclick="playEscapeTone('+g.id+')">🔊 Écouter / Posłuchaj</button>':''))+'<p class="mission-objects">'+g.solved.map(x=>'🔑 '+esc(x)).join(' · ')+'</p></article>'}).join('')+(end?'<button class="wide big" onclick="resetGame()">Nouvelle partie · Choisir le mode</button>'+finalHomeButton():'')+'</section>';escapeTick()}
function playEscapeTone(groupId){let group=room?.escape?.groups.find(g=>g.id===groupId);const tones=group?.puzzles[group.stage]?.tones||view?.tones;if(!tones)return;try{unlockSound();let t=audio.currentTime+.12;tones.forEach((n,i)=>{let o=audio.createOscillator(),v=audio.createGain(),start=t+i*.65;o.type='sine';o.frequency.value=[330,550,880][n];o.connect(v);v.connect(audio.destination);v.gain.setValueAtTime(.001,start);v.gain.linearRampToValueAtTime(.13,start+.02);v.gain.exponentialRampToValueAtTime(.001,start+.40);o.start(start);o.stop(start+.42)})}catch{}}
let escapeDraft='',escapeDraftStage=0;
function renderEscapePlayer(){let s=view,m=MISSIONS[s.key];if(!m)return;if(escapeDraftStage!==s.round){escapeDraft='';escapeDraftStage=s.round}document.body.classList.add('player');app.innerHTML='<section class="panel mission-player" '+escapeTheme(m)+'><div class="mission-scene">'+m.scene+'</div><h2>'+esc(lang==='pl'?m.pl:m.name)+'</h2><div class="timer mission-timer" id="timer"></div><div class="pill">'+esc(s.teamCount>1?TEAM_NAMES[s.group]:'Coopération')+' · '+s.objects.length+'/'+s.total+'</div>'+(s.done?'<h2>🏆 '+esc(m.final)+'</h2>':s.phase==='end'?'<h2>⏱ Temps écoulé / Koniec czasu</h2>':'<p>'+esc(s.prompt)+'</p>'+(s.tones?'<button class="secondary" onclick="playEscapeTone()">🔊 Écouter / Posłuchaj</button>':'')+'<h3>🔎 Tes cartes / Twoje karty</h3><div class="mission-clues">'+(s.clues.length?s.clues.map(c=>'<div class="mission-clue"><small>Carte '+c.n+'</small><strong>'+esc(c.text)+'</strong></div>').join(''):'<p>Coordonne les indices de ton équipe ! / Koordynuj wskazówki zespołu!</p>')+'</div><label for="escape-code">Code secret / Tajny kod</label><input id="escape-code" class="field" inputmode="numeric" maxlength="8" value="'+esc(escapeDraft)+'" oninput="escapeDraft=this.value"><button class="wide big" onclick="submitEscape()">Valider / Potwierdź</button><button class="wide secondary" onclick="requestEscapeHint()">Indice / Wskazówka</button>'+(s.hint?'<div class="notice">'+esc(s.hint)+'</div>':'')+'<p role="status">'+esc(s.notice)+'</p>')+'<h3>Inventaire · '+s.objects.length+'</h3><p class="mission-objects">'+s.objects.map(x=>'🔑 '+esc(x)).join(' · ')+'</p>'+(s.phase==='end'?stayInRoom()+finalHomeButton():'')+'<div id="status" role="status"></div></section>';escapeTick()}
function submitEscape(){let value=$('escape-code')?.value.trim();if(!/^\d{1,8}$/.test(value||'')){status('Entre uniquement des chiffres.');return}if(!local&&!link?.open){status('Reconnexion en cours…');return}sendTo('host',{type:'escapeSolve',stage:view.round,code:value})}
function requestEscapeHint(){sendTo('host',{type:'escapeHint',stage:view.round})}
