const $=id=>document.getElementById(id),app=$('app'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tr=(fr,pl)=>lang==='pl'?pl:fr, categories={photo:['📷 Photos mystères','📷 Tajemnicze zdjęcia'],football:['⚽ Football','⚽ Piłka nożna'],miss:['👑 Test Miss France 2027','👑 Miss France 2027'],stars:['⭐ Stars','⭐ Gwiazdy'],route:['🚦 Code de la route · 40 questions','Francuskie przepisy · 40 pytań (FR)'],general:['Culture générale','Wiedza ogólna'],screen:['Cinéma & séries','Filmy i seriale'],sport:['Sport','Sport'],generations:['Générations & musique','Pokolenia i muzyka'],noel:['Noël','Boże Narodzenie'],tf:['Vrai ou faux','Prawda czy fałsz'],estimate:['Le juste chiffre','Najbliższa liczba'],music:['Blind test','Zgadnij melodię'],duel:['Duel','Pojedynek'],manual:['Blind test libre','Otwarty quiz muzyczny'],price:['Le juste prix','Właściwa cena']};
const MAX_PLAYERS=30;
let stateSeq=0,lastSettings=null;
function stayInRoom(){
 return '<p class="notice">'+tr('Reste sur cet écran. La prochaine partie démarre ici, sans rescanner le QR code.','Pozostań tutaj. Następna gra ruszy bez ponownego skanowania kodu.')+'</p>';
}
async function finalExit(){
 if(role==='host'&&players.size&&!confirm('Fermer la salle pour tout le monde ? Pour changer de mode, choisis « Nouvelle partie ».'))return;
 if(role==='host'&&relay){status('Fermeture de la salle…');await relayStop();}
 else if(role==='player')forgetSeat(code);
 resetSmartProfiles();location.replace('./');
}
let humourEnabled=true, winRun=0, lastWinner=null,tvLanguage='both';try{const v=localStorage.getItem('family-tv-language');if(['fr','pl','both'].includes(v))tvLanguage=v}catch{}
let autoTimer=null, paused=false, customTracks=[], musicClip=null, voiceEnabled=true, wakeLock=null;
let libraryTracks=[], musicQuestionMode='mixed', musicCollection='all', musicLibraryMessage='', musicReady=Promise.resolve();try{musicQuestionMode=localStorage.getItem('family-music-mode')||'mixed';musicCollection=localStorage.getItem('family-music-collection')||'all'}catch{}
let lang='fr';try{lang=localStorage.getItem('family-lang')==='pl'?'pl':'fr'}catch{};let role='',peer=null,link=null,code='',room=null,view=null,players=new Map(),deck=[],current=null,chosen=null,playerId='',local=false,clientId='',pollTimer=null,audio=null,deadlineTimer=null,duelIndex=0,duelHistory=new Map(),estimateDraft='',estimateRound=-1,estimateFocused=false;
const id=()=>crypto.randomUUID?.()||Math.random().toString(36).slice(2)+Date.now().toString(36), shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}, status=t=>{if($('status'))$('status').textContent=t},hostId=c=>'familyshow-v48-'+c,codeGen=()=>Array.from({length:6},()=> 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)]).join('');
function joinUrl(){let u=new URL(location.href);u.search='';u.hash='';u.searchParams.set('join',code);if(typeof relay!=='undefined'&&relay)u.hash=new URLSearchParams({tv:relay.me}).toString();else if(!local)u.searchParams.set('direct','1');return u.href}
function changeLang(l){lang=l;document.documentElement.lang=l;try{localStorage.setItem('family-lang',l)}catch{};if(role==='player'&&view)renderPlayer();else if($('name')){let n=$('name').value,c=$('code').value;joinForm(n,c)}else home()}
function languages(){return `<div class="lang"><button class="secondary ${lang==='fr'?'active':''}" onclick="changeLang('fr')">🇫🇷 Français</button><button class="secondary ${lang==='pl'?'active':''}" onclick="changeLang('pl')">🇵🇱 Polski</button></div>`}
function finalHomeButton(){
 return `<button type="button" class="wide secondary" onclick="finalExit()">🏠 ${tr('Retour à l’accueil','Powrót do strony głównej')}</button>`;
}
function home(){resetSmartProfiles();closeLargeQR();if(new URLSearchParams(location.search).has('join')||location.hash)history.replaceState(null,'',location.pathname);mobileName='';seat='';lobbyStep=0;lastSettings=null;lobbyConfig.teams=0;presenter.stop();cancelPreview();stopClip();soundBuffer=null;if(typeof relayStop==="function")relayStop();stopPlayerConnection();if(peer){try{peer.destroy()}catch{}peer=null}clearInterval(pollTimer);clearTimeout(autoTimer);clearTimeout(deadlineTimer);stopEscape();players.clear();room=null;winnerSpotReset();resetClock();cinemaReset();role='';document.body.classList.remove('player','show-mode');app.innerHTML=`<section class="panel hero"><div class="pill">🎄 Édition Noël · FR / PL</div><h1>${tr('À table.<br>À vos buzzers.','Do stołu.<br>Do buzzerów.')}</h1><p>${tr('Le jeu anime la soirée. Un téléphone par joueur.','Jeden ekran do gry. Jeden telefon dla każdego gracza.')}</p>${languages()}${resumeButton()}<div class="chips" style="margin:20px 0">${Object.values(categories).slice(0,10).map(c=>`<span class="chip">${esc(c[lang==='pl'?1:0])}</span>`).join('')}</div><button class="wide big" onclick="openHost(false)">📺 ${tr('Créer avec TV','Graj z TV')}</button><button class="wide big" onclick="openHost(true)">📱 ${tr('Sans TV · Je joue aussi','Bez TV · Też gram')}</button><button class="wide big secondary" onclick="joinForm()">📱 ${tr('Rejoindre une partie','Dołącz do gry')}</button><button class="wide secondary" onclick="cloudHome()">☁️ ${tr('Connexion organisateur','Logowanie organizatora · muzyka')}</button><button class="wide secondary" onclick="startDemo()">🎬 ${tr('Démo TV · 25 joueurs simulés','Demo TV · 25 graczy')}</button><button class="wide secondary" onclick="showMotionPreview()">✨ ${tr('Aperçu du générique et des animations','Podgląd animacji')}</button><div id="status" class="status"></div><p class="small">${BANK.length} ${tr('questions et épreuves · Invités sans compte','pytań i zadań · Goście bez konta')}</p></section>`;refreshResume()}
function joinForm(n='',c=new URLSearchParams(location.search).get('join')||''){const draft=profileForJoinForm(c);document.body.classList.add('player');app.innerHTML=`<section class="panel"><h2>${tr('Rejoindre la partie','Dołącz do gry')}</h2>${languages()}${resumeButton(c)}<label for="code">${tr('Code de partie','Kod gry')}</label><input id="code" class="field" maxlength="6" autocomplete="off" autocapitalize="characters" value="${esc(c)}" oninput="manualCodeChanged(this.value)"><label for="name">${tr('Ton prénom','Twoje imię')}</label><input id="name" class="field" maxlength="22" placeholder="${tr('Ex. Papy','Np. Adam')}" autocomplete="given-name" value="${esc(n||storedName(c))}">${profileMarkup(draft)}<button class="wide big" onclick="joinStart()">${tr('Jouer !','Graj!')}</button><button class="wide secondary" onclick="home()">${tr('Retour','Wstecz')}</button><div class="status" id="status" role="status"></div></section>`;refreshResume(c)}
async function detect(){if(location.protocol==='https:'&&!['localhost','127.0.0.1'].includes(location.hostname))return false;try{const r=await fetch('/api/ping',{cache:'no-store'});return (await r.json()).local===true}catch{return false}}
async function api(action,data){const r=await fetch('/api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw Error((await r.json()).error||'Connexion impossible');return r.json()}
function startPolling(){clearInterval(pollTimer);let busy=false;pollTimer=setInterval(async()=>{if(busy)return;busy=true;try{const data=await api('poll',{code,client:clientId});for(const m of data.messages){if(role==='host')hostMessage(m.from,m.data);else receive(m.data)}}catch(e){status(tr('Connexion interrompue. Vérifiez le Wi-Fi.','Brak połączenia. Sprawdź Wi-Fi.'))}finally{busy=false}},150)}
function sendTo(to,data){if(local){api('send',{code,client:clientId,to,data}).catch(e=>status(tr('Envoi impossible : '+e.message,'Nie udało się wysłać odpowiedzi.')));return}if(role==='host'){const p=players.get(to);if(p?.conn?.open)p.conn.send(data)}else if(link?.open)link.send(data);else status(tr('Connexion perdue.','Utracono połączenie.'))}
async function hostStart(){if(role==='host')return;if(!cloudSession){status('Connexion organisateur requise.');return;}role='host';document.body.classList.remove('player');status('Création de la salle…');local=await detect();code=Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join('');clientId=id();if(local){try{await api('create',{code,client:clientId});startPolling();startRoom()}catch(e){role='';status(e.message)}return}if(useRelay()){relayOpen('');return}if(location.protocol==='https:'){role='';status('Relais sécurisé indisponible. Actualise la page.');return}if(!window.Peer){role='';status('Le service de connexion ne se charge pas. Vérifie Internet.');return}peer=new Peer(hostId(code));peer.on('open',startRoom);peer.on('disconnected',()=>{if(role==='host'&&peer&&!peer.destroyed)try{peer.reconnect()}catch{}});peer.on('error',e=>{if(!room)role='';status('Connexion : '+e.type+' — vérifiez votre réseau.')});peer.on('connection',conn=>{conn.on('data',m=>hostMessage(conn.peer,m,conn));conn.on('close',()=>{let p=players.get(conn.playerKey||conn.peer);if(p&&p.conn===conn){p.online=false;if(!room?.escape&&room?.phase==='open'&&allAnswered())reveal();else publish()}})})}
function startRoom(){if(mobileName&&!seat){seat=id();players.set(seat,{name:mobileName,score:0,online:true,lastSeen:Infinity});if(mobileGameProfile)rememberRoomProfile(seat,mobileGameProfile);mobileGameProfile=null;}winnerSpotReset();clearTimeout(progressTimer);progressTimer=0;cinemaReset();clearTimeout(autoTimer);paused=false;room={phase:'lobby',round:0,total:30,mode:'mix',winner:null,seconds:30,duel:[]};assignTeams(lobbyConfig.teams);renderHost()}
async function joinStart(resuming=false){let n=$('name').value.trim(),c=$('code').value.trim().toUpperCase();if(!n||!/^[A-Z2-9]{6}$/.test(c)){status(tr('Entre un prénom et un code de 6 caractères.','Wpisz imię i kod z 6 znaków.'));return}if(role==='player')return;const profile=resuming?undefined:collectJoinProfile(c);const invitationCode=new URLSearchParams(location.search).get('join');if(invitationCode!==c)history.replaceState(null,'',location.pathname+'?join='+encodeURIComponent(c));resetClock();stateSeq=0;view=null;role='player';code=c;playerId=roomIdentity(c);saveName(c,n);clientId=id();status(tr('Connexion à la partie…','Łączenie z grą…'));local=await detect();if(local){clientId=playerId;try{await api('join',{code,client:clientId,name:n});startPolling();startClock()}catch(e){role='';status(tr('Salle introuvable ou pleine. Vérifie le code.','Nie znaleziono gry lub jest pełna. Sprawdź kod.'))}return}if(useRelay()){relayOpen(n,profile);return}if(location.protocol==='https:'){role='';status('Relais sécurisé indisponible. Actualise la page.');return}if(!window.Peer){role='';status(tr('Le service de connexion ne se charge pas.','Nie można uruchomić połączenia.'));return}connectPlayer(n)}
function allowed(pid){return !room.duel.length||room.duel.includes(pid)}
function hostMessage(from,m,conn){if(seat&&(m?.identity===seat||from===seat&&conn||from===seat&&m?.type==='join'))return;if(!room||!m||typeof m!=='object')return;if(m.type==='join'){if(conn){if(typeof m.identity!=='string'||!/^[a-zA-Z0-9-]{12,80}$/.test(m.identity)){conn.send({type:'error',message:'Recharge le jeu / Odśwież grę'});return}from=m.identity;}const name=String(m.name||'Joueur').trim().slice(0,22)||'Joueur';if([...players].some(([key,p])=>key!==from&&nameKey(p.name)===nameKey(name))){const error={type:'error',message:'Ce prénom est déjà utilisé. Choisis un autre prénom / Ta nazwa jest już zajęta.'};if(conn?.open)conn.send(error);else sendTo(from,error);return}if(!players.has(from)&&players.size>=MAX_PLAYERS){sendTo(from,{type:'error',message:'Salle complète / Gra pełna'});if(conn?.open)conn.send({type:'error',message:'Salle complète / Gra pełna'});return}let p=players.get(from)||{score:0};if(conn&&(!validReconnectToken(m.token)||(p.token&&p.token!==m.token))){conn.send({type:'error',message:'Identité non reconnue. Rechargez la partie.'});return}if(players.has(from))restoreSeat(from);if(conn)p.token=m.token;const previous=p.conn;p.name=name;p.conn=conn;p.online=true;p.lastSeen=Date.now();if(conn)conn.playerKey=from;players.set(from,p);if(conn&&m.profile!==undefined)rememberRoomProfile(from,m.profile);if(room.escape)escapeRegister(from);else if(room.teamCount&&p.team==null){assignTeams(room.teamCount)}if(previous&&previous!==conn)previous.close();publish();return}if(conn){from=conn.playerKey;if(!from||players.get(from)?.conn!==conn)return}let p=players.get(from);if(p&&from!==seat)p.lastSeen=Date.now();if(m.type==='clockPing'){if(p&&Number.isFinite(m.t))sendTo(from,{type:'clockPong',t:m.t,hostNow:Date.now()});return}if(room.escape&&p){escapeMessage(from,m);return}if(!p||m.round!==room.round||room.phase!=='open'||Date.now()>room.deadline||!roundEligible(from)||p.answered)return;
 if(m.type==='answer'&&['quiz','tf','photo','music','duel'].includes(current.type)&&Number.isInteger(m.index)&&m.index>=0&&m.index<current.opts.length){p.answered=true;p.last=m.index;recordSmartAnswer(current,m.index===current.correct);if(m.index===current.correct){p.correctCount=(p.correctCount||0)+1;p.fastest=Math.min(p.fastest||Infinity,Math.max(1,Date.now()-room.openedAt));room.correctOrder.push(from);p.gain=roundPoints(current,room.correctOrder.length);if(!room.winner){room.winner=from;room.firstCorrectMs=Math.max(0,Date.now()-room.openedAt);}}if(allAnswered())reveal();else{winnerSpotSync();queueProgress()}}
 else if(m.type==='estimate'&&['estimate','price'].includes(current.type)&&typeof m.value==='number'&&Number.isFinite(m.value)&&m.value>=0&&m.value<=1e12){p.answered=true;p.last=m.value;p.at=Date.now();if(allAnswered())reveal();else queueProgress()}
 else if(m.type==='buzz'&&current.type==='manual'&&!room.winner){p.answered=true;room.winner=from;clearTimeout(deadlineTimer);room.phase='judge';publish()}}
function allAnswered(){let a=[...players].filter(([pid,p])=>roundEligible(pid)&&p.online&&(!local||pid===seat||Date.now()-(p.lastSeen||0)<12000));return a.every(([,p])=>p.answered)}
function scores(){return [...players.entries()].map(([pid,p])=>({id:pid,name:p.name,score:p.score,correctCount:p.correctCount||0,team:p.team??null,answered:!!p.answered,online:p.online,gain:room.phase==='reveal'?(p.gain||0):0,...(room.phase==='reveal'&&['estimate','price'].includes(current?.type)&&p.answered?{guess:p.last}:{})})).sort((a,b)=>b.score-a.score)}
function stateFor(pid,shared=scores(),now=Date.now()){let p=players.get(pid);if(room.escape)return escapeState(pid,shared,now);return {...room,firstCorrectMs:room.phase==='reveal'?room.firstCorrectMs:null,hostNow:now,correctOrder:undefined,winner:room.phase==='open'?null:room.winner,players:shared,teams:teamRank(shared),me:pid,answered:!!p?.answered,last:p?.last,gain:room.phase==='reveal'?(p?.gain||0):0,feedback:room.phase==='reveal'?p?.feedback:null,question:current&&room.phase!=='ready'?{notes:room.phase==='open'&&current.type==='music'?current.notes:undefined,level:current.level||'medium',cat:current.cat,source:room.phase==='reveal'?current.source:undefined,fr:current.fr,pl:current.pl,type:current.type,opts:room.phase==='reading'?undefined:room.phase==='reveal'&&current.prices?priceLabels(current):current.opts,photo:current.photo,hint:current.hint,unit:current.unit,correct:room.phase==='reveal'?current.correct:null,value:room.phase==='reveal'?current.value:null}:null}}
function publish(){clearTimeout(progressTimer);progressTimer=0;if(demoMode){renderHost();return}const seq=++stateSeq,shared=scores(),now=Date.now();const entries=[...players.keys()].filter(k=>k!==seat).map(pid=>({to:pid,data:{type:'state',seq,state:stateFor(pid,shared,now)}}));if(local){api('broadcast',{code,client:clientId,entries}).catch(e=>status('Envoi groupé impossible : '+e.message));}else{for(const entry of entries)sendTo(entry.to,entry.data)}renderHost()}
function prepared(q){q={...q,historyKey:questionKey(q),level:q.level||'medium'};if(!q.opts.length)return {...q};let opts=shuffle(q.opts);if(q.prices)q.prices=opts.map(o=>q.prices[q.opts.indexOf(o)]);return {...q,opts,correct:opts.indexOf(q.opts[q.correct])}}
function deckFromPool(mode,n,canDuel,source){if(mode==='duel'&&!canDuel)return [];if(mode==='mix')source=source.filter(q=>q.type!=='music'||q.clip||q.cloudPath);if(mode!=='mix'){let pool=mode==='duel'?source.filter(x=>x.type==='quiz'&&x.cat!=='price').map(x=>({...x,type:'duel',cat:'duel'})):source.filter(x=>x.cat===mode);return balancePool(shuffle(pool)).slice(0,n).map(prepared)}
 // Reserve a mix of formats; duel questions are drawn from the unused general questions.
 let groups=[shuffle(source.filter(q=>q.type==='quiz'&&q.cat!=='price')),shuffle(source.filter(q=>q.type==='tf')),shuffle(source.filter(q=>q.type==='estimate')),shuffle(source.filter(q=>q.type==='photo')),shuffle(source.filter(q=>q.type==='music')),shuffle(source.filter(q=>q.cat==='price'))],out=[];let pattern=[0,1,0,2,3,0,4,6,1,5,0,2,4,0,3];groups[0]=balancePool(groups[0]);groups[1]=balancePool(groups[1]);for(let i=0;out.length<n&&groups.some(g=>g.length);i++){let g=pattern[i%pattern.length];if(g===6){if(canDuel&&groups[0].length)out.push({...groups[0].shift(),type:'duel',cat:'duel'});}else if(groups[g].length)out.push(groups[g].shift())}return out.map(prepared)}
async function setup(){closeLargeQR();presenter.stop();if(cloudPreparing)return;cancelPreview();stopClip();unlockSound();requestWake();if($('mode')?.value!=='escape')await Promise.all([musicReady,cloudReady]);if(room?.phase!=='lobby'||cloudPreparing)return;voiceEnabled=$('voice')?.checked!==false;humourEnabled=$('humour')?.checked!==false;cinemaEnabled=$('cinema')?.checked!==false;cinemaSave();room.motionStyle=cinemaEnabled?cinemaStyle:'off';motionPrime();let n=Number($('length').value),v=$('mode').value;assignTeams(Number($('team-count')?.value||0));if(!teamReady()){publish();return}if(v==='duel'&&!duelsAllowed()){$('mode').value=v='mix';syncMode();}if(v==='custom'&&customReady()){stepTo(2);status(customReady());return}
 lastSettings={mode:v,length:String(n),speed:$('speed').value,difficulty:selectedDifficulty};
 if(v==='escape'){
 if(![...players.values()].some(p=>p.online)){status('Attends au moins un joueur connecté.');return}
 captureExtraLobby();room.mode=v;room.round=1;current=null;
 startCountdown(()=>{if(teamReady()&&[...players.values()].some(p=>p.online))startEscape();else{startRoom();publish()}});
 return
}if(isLibraryMode(v)&&selectedMusicTracks().length<4){refreshTrackChoice(true);return}
 customTracks=makeMusicQuestions(selectedMusicTracks(),musicQuestionMode);
 if(v==='custom'&&customThemes.has('music')&&!customTracks.length){stepTo(2);status('Aucun extrait utilisable : sélectionne une autre collection ou décoche Blind test.');return}
 if(isLibraryMode(v)&&customTracks.length<n){refreshTrackChoice(true,customTracks.length);return}
 room.mode=v;room.seconds=Number($('speed').value);deck=buildDeck(v,n,duelsAllowed());room.total=deck.length;cloudPreparing=true;try{await loadPhotos(deck);room.total=deck.length;await cloudPrepareDeck(deck)}catch(e){status('Impossible de charger les extraits : '+e.message+' Réessaie.');deck=[];return}finally{cloudPreparing=false}if(room?.phase==='lobby'){if(deck.length&&teamReady()){startSmartRun(v);next();}else{publish();status('Aucune question disponible pour ce mode.')}}}
function duelCandidates(){return [...players.entries()].filter(([,p])=>p.online&&Number.isInteger(p.team)&&p.team>=0&&p.team<room?.teamCount)}
function duelsAllowed(){return (room?.teamCount||0)>=2&&new Set(duelCandidates().map(([,p])=>p.team)).size>=2}
function chooseDuel(){
 if(!duelsAllowed())return [];
 const available=shuffle(duelCandidates()).sort(([a],[b])=>(duelHistory.get(a)||0)-(duelHistory.get(b)||0));
 const first=available[0],other=available.find(([,p])=>p.team!==first[1].team);
 if(!other)return [];
 return [first[0],other[0]].map(id=>{duelHistory.set(id,(duelHistory.get(id)||0)+1);return id});
}
function resetRound(){presenter.stop();clearTimeout(deadlineTimer);room.round++;room.firstCorrectMs=null;room.activeIds=null;room.correctOrder=[];room.winner=null;room.comment=null;room.quote=null;room.duel=current.type==='duel'?chooseDuel():[];if(current.type==='duel'&&!room.duel.length){current={...current,type:'quiz',cat:'general'}}room.phase='ready';room.deadline=0;for(let p of players.values()){p.answered=false;p.last=null;p.at=null;p.gain=0;p.feedback=null}startCountdown(openRound)}
function next(){soundBlocked='';soundBuffer=null;clearTimeout(autoTimer);clearTimeout(deadlineTimer);stopClip();if(!deck.length){finishSmartRun();room.phase='end';room.comment=humourEnabled&&scores().length?humourPick('end',scores()[0].name):null;publish();if(voiceEnabled&&room.comment)speakText(room.comment[0]);return}current=deck.shift();resetRound()}
function beginRound(){if(room.phase!=='reading'||!room.readDone)return;clearTimeout(autoTimer);room.activeIds=[...players].filter(([id,p])=>p.online&&allowed(id)).map(([id])=>id);room.phase='open';delete room.readDone;if(current.cat==='route')roadQuiz.opened(current);rememberPlayed(current);room.openedAt=Date.now();const duration=demoMode?7:current.level==='hard'?Math.max(45,room.seconds):room.seconds;room.deadline=room.openedAt+duration*1000;publish();if(current.type!=='music')showCue('go');if(demoMode)demoRespond();deadlineTimer=setTimeout(()=>{if(room.phase==='open')reveal()},duration*1000)}
function makeFeedback(){
 let winner=players.get(room.winner),numeric=['estimate','price'].includes(current.type), comeback=winner&&(winner.wrongRun||0)>=3;
 if(winner){winRun=lastWinner===room.winner?winRun+1:1;lastWinner=room.winner;winner.bestWin=Math.max(winner.bestWin||0,winRun)}else{winRun=0;lastWinner=null}
 for(const [pid,p] of players){p.feedback=null;if(!allowed(pid)||!p.online)continue;
  if(pid===room.winner){p.wrongRun=0;continue}
  if(!p.answered){if(humourEnabled)p.feedback=humourPick('missed');continue}
  if(numeric){if(humourEnabled)p.feedback=humourPick('numeric');continue}
  if(p.last!==current.correct){p.wrongRun=(p.wrongRun||0)+1;if(humourEnabled)p.feedback=humourPick(p.wrongRun>=3?'wrongStreak':'wrong',p.name,p.wrongRun)}else{p.wrongRun=0}
 }
 if(!humourEnabled)return;
 room.comment=winner?humourPick(comeback?'comeback':winRun>=2?'streak':'win',winner.name,winRun):humourPick('none');
 if(room.mode==='route'&&room.round%5===0)room.quote=humourPick('road');else if(room.round%8===0)room.quote=humourPick('quote');
}
function showComment(pair,host=false){return pair?`<div class="humour" role="status">🎙️ ${esc(pair[host||lang==='fr'?0:1])}${host?`<span class="translation">${esc(pair[1])}</span>`:''}</div>`:''}
function reveal(){if(!['open','judge'].includes(room.phase))return;clearTimeout(deadlineTimer);if(['estimate','price'].includes(current.type)){let entries=[...players].filter(([pid,p])=>p.answered&&allowed(pid));if(current.type==='price')entries=entries.filter(([,p])=>p.last<=current.value);entries.sort((a,b)=>Math.abs(a[1].last-current.value)-Math.abs(b[1].last-current.value)||a[1].at-b[1].at);if(entries.length){room.winner=entries[0][0];entries[0][1].gain=100}}for(const p of players.values())p.score+=p.gain||0;room.phase='reveal';saveScoreArchive();makeFeedback();stopClip();publish();showCue('result');if(voiceEnabled)announceResult();waitForPunchline(room.mode==='route'?(room.round%5===0?8500:6500):room.round%5===0?6500:4800)}
function manualRound(){if(room.phase==='lobby')room.total=0;current={cat:'manual',fr:'Écoutez le morceau et buzzez !',pl:'Posłuchaj utworu i naciśnij przycisk!',type:'manual',opts:[]};room.total++;resetRound()}
function customPrice(){let q=prompt('Objet à estimer (ex. prix de ce panier en euros) :');if(!q?.trim())return;let p=prompt('Traduction polonaise (facultative) :')||q;let raw=prompt('Prix de référence en euros (vérifié par vous) :');if(raw===null||!raw.trim())return;let v=Number(raw.replace(',','.'));if(!Number.isFinite(v)||v<0||v>1e12){alert('Prix invalide');return}if(room.phase==='lobby')room.total=0;current={cat:'price',fr:q,pl:p,type:'price',opts:[],value:v,unit:'€'};room.total++;resetRound()}
function judge(ok){if(room.phase!=='judge')return;let p=players.get(room.winner);if(ok){if(p)p.gain=100;reveal()}else{room.winner=null;if(allAnswered()){reveal();return}room.phase='open';room.deadline=Date.now()+room.seconds*1000;publish();deadlineTimer=setTimeout(()=>{if(room.phase==='open')reveal()},room.seconds*1000)}}
let soundGeneration=0, soundNodes=[], soundBuffer=null, soundBlocked='', lastPhoneRound=-1;
function stopClip(){
 soundGeneration++;
 for(const n of soundNodes){try{n.stop()}catch{}}
 soundNodes=[];musicClip=null;
}
function unlockSound(){
 try{
  if(!audio||audio.state==='closed')audio=new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state!=='running')audio.resume().catch(()=>{});
 }catch{}
}
async function soundRun(q){
 stopClip();const gen=soundGeneration;
 unlockSound();
 if(!audio)throw Error('Audio indisponible sur ce navigateur.');
 if(audio.state!=='running')await Promise.race([audio.resume(),new Promise(resolve=>setTimeout(resolve,1300))]);
 if(gen!==soundGeneration)return false;
 if(audio.state!=='running')throw Error('Son bloqué. Appuie sur Activer le son.');
 if(q.clip){
  if(soundBuffer?.url!==q.clip){
   const data=await (await fetch(q.clip)).arrayBuffer();
   const decoded=await audio.decodeAudioData(data);
   if(gen!==soundGeneration)return false;
   soundBuffer={url:q.clip,decoded};
  }
  const b=soundBuffer.decoded;
  let start=0;
  for(let ch=0;ch<b.numberOfChannels;ch++){
   const a=b.getChannelData(ch);let i=0;
   while(i<a.length&&Math.abs(a[i])<.001)i++;
   start=ch?Math.min(start,i):i;
  }
  if(start>=b.length)throw Error('Extrait silencieux.');
  if(audio.state!=='running')throw Error('Son interrompu.');
  const node=audio.createBufferSource();node.buffer=b;
  const meter=audio.createAnalyser();
  meter.fftSize=2048;
  node.connect(meter);meter.connect(audio.destination);soundNodes.push(node);
  const offset=Math.max(0,start/b.sampleRate-.08);
  node.start(0,offset,Math.min(15,b.duration-offset));
  const samples=new Float32Array(meter.fftSize),until=performance.now()+2200;
  let detected=false;
  while(performance.now()<until){
   if(gen!==soundGeneration)return false;
   meter.getFloatTimeDomainData(samples);
   if(samples.some(x=>Math.abs(x)>.001)){detected=true;break}
   await new Promise(resolve=>setTimeout(resolve,30));
  }
  if(gen!==soundGeneration)return false;
  if(!detected){stopClip();throw Error('Aucun signal audio détecté. Vérifie la sortie puis réessaie.')}

 }else{
  if(!q.notes?.some(Boolean))throw Error('Extrait manquant.');
  const t=audio.currentTime+.05;
  q.notes.forEach((note,i)=>{
   if(!note)return;
   const o=audio.createOscillator(),v=audio.createGain(),s=t+i*.35;
   o.type='triangle';o.frequency.value=440*2**((note-69)/12);
   o.connect(v);v.connect(audio.destination);v.gain.setValueAtTime(.001,s);
   v.gain.linearRampToValueAtTime(.28,s+.025);v.gain.exponentialRampToValueAtTime(.002,s+.32);
   soundNodes.push(o);o.start(s);o.stop(s+.34);
  });
 }
 return true;
}
async function testSpeaker(){
 cancelPreview();
 try{if(await soundRun({notes:[60,64,67]}))status('Trois notes · si tu ne les entends pas, vérifie le volume multimédia et la sortie Bluetooth.')}
 catch(e){status(e.message)}
}
async function playMelody(){
 const q=current,r=room;
 if(!r||r.phase==='reading'&&!r.readDone||q?.type!=='music'||!['reading','open'].includes(r.phase))return;
 const initial=r.phase==='reading';
 soundBlocked='';soundPanel();
 const attempt=soundGeneration+1;
 try{
  if(!await soundRun(q)||room!==r||q!==current)return;
  if(initial&&room.phase==='reading')beginRound();else soundPanel();
 }catch(e){
  if(room===r&&q===current&&['reading','open'].includes(r.phase)&&soundGeneration<=attempt+1){
   soundBlocked=e.name==='EncodingError'?'Fichier audio illisible.':e.message;
   soundPanel();
  }
 }
}
let previewJob=null;
function cancelPreview(){
 if(previewJob){previewJob.abort();previewJob=null}
}
async function previewTrack(){presenter.stop();
 if(cloudPreparing||room?.phase!=='lobby')return;
 if(previewJob){cancelPreview();stopClip();status('Essai arrêté.');return}
 unlockSound();stopClip();
 const job=previewJob=new AbortController();
 let url=null;
 try{
  await Promise.all([cloudReady,musicReady]);
  if(job.signal.aborted)return;
  const tracks=selectedMusicTracks();
  if(!tracks.length)throw Error('Connecte la bibliothèque ou importe un MP3 sur ce master.');
  const t=tracks[Math.floor(Math.random()*tracks.length)];
  status('Chargement du morceau de test…');
  if(!t.clip){
   const response=await cloudFetch('/storage/v1/object/authenticated/family-show-music/'+encodeURIComponent(t.cloudPath),{signal:job.signal});
   const blob=await response.blob();
   if(job.signal.aborted)return;
   url=URL.createObjectURL(blob);
  }
  if(job.signal.aborted||room?.phase!=='lobby')return;
  if(await soundRun({clip:t.clip||url})){
   status('Signal détecté · vérifie le son sur le master. Aucun fichier envoyé aux joueurs.');
   const gen=soundGeneration;
   setTimeout(()=>{if(gen===soundGeneration){stopClip();status('Essai terminé.')}if(previewJob===job)previewJob=null},5000);
   return;
  }
 }catch(e){if(!job.signal.aborted)status('Essai impossible · '+e.message)}
 finally{if(url)URL.revokeObjectURL(url)}
 if(previewJob===job)previewJob=null;
}
function soundPanel(){
 const old=$('soundPanel');if(old)old.remove();
 if(role!=='host'||!room||room.escape||demoMode)return;
 let html='';
 if(room.phase==='lobby')html='<button type="button" class="secondary" onclick="testSpeaker()">🔊 Tester le son</button> <button type="button" class="secondary" onclick="previewTrack()">🎵 Essayer un morceau · 5 s</button> <small>Les extraits privés sont lus sur cet écran.</small>';
 else if(current?.type==='music'&&(room.phase==='open'||room.phase==='reading'&&room.readDone)){
  if(soundBlocked)html='<strong>'+esc(soundBlocked)+'</strong> <button onclick="playMelody()">🔊 Activer le son</button> <button class="secondary" onclick="next()">Passer cet extrait</button>';
  else if(room.phase==='open')html='<button class="secondary" onclick="playMelody()">🔊 Réécouter</button>';
  else html='<small>Préparation du son…</small>';
 }
 if(html)($('soundTools')||$('status')||app).insertAdjacentHTML($('soundTools')?'beforeend':'beforebegin','<div id="soundPanel" style="padding:8px;text-align:center" role="status">'+html+'</div>');
}
function openRound(){
 if(room?.phase!=='ready')return;
 startReading();
}
function phoneListen(){
 if(view?.phase==='open'&&view.question?.notes)soundRun(view.question).catch(e=>status(e.message));
}
function say(l='fr'){if(current)presenter.speak(current[l],l)}
function ranking(ps,player=false){return ps.length?`<div class="ranking ${ps.length>12?'many':''}">`+ps.map((p,i)=>`<div class="score"><span class="rank">${['🥇','🥈','🥉'][i]||i+1}</span><strong>${esc(p.name)}${p.online===false?' · ✕':''}</strong>${p.guess!==undefined?`<span>${esc(p.guess)}</span>`:''}<strong>${p.score}</strong></div>`).join('')+'</div>':`<p>${player?tr('Personne pour le moment.','Jeszcze nikogo nie ma.'):'Aucun joueur pour l’instant.'}</p>`}
function category(q,host=false){let c=categories[q.cat]||[q.cat,q.cat];return host?`${esc(c[0])} / ${esc(c[1])}`:esc(c[lang==='pl'?1:0])}
function questionTitle(q,host=false){if(host&&q.cat!=='route'&&tvLanguage!=='both')return '<h2>'+esc(q[tvLanguage]||q.fr)+'</h2>';if(q.cat==='route')return `<h2>${esc(q.fr)}</h2>${q.source?`<small>${esc(q.source)}</small>`:''}`;return `<h2>${esc(host?q.fr:q[lang])}${host?`<span class="translation">${esc(q.pl)}</span>`:''}</h2>`}
function legacyPhoto(q){return q.photo?`<img class="photo" alt="Photo mystère / Tajemnicze zdjęcie" src="photos/${esc(q.photo)}">`:''}
function answerGrid(q,active,selected,host=false){return `<div class="options">${q.opts.map((x,i)=>`<button class="answer ${q.correct===i?'correct':''} ${selected===i?'selected':''} ${selected===i&&q.correct!=null&&q.correct!==i?'wrong':''}" ${active?'':'disabled'} onclick="answer(${i})"><b>${'ABCD'[i]}</b>${esc(x[host?(tvLanguage==='pl'?1:0):lang==='fr'?0:1])}${host&&tvLanguage==='both'&&x[0]!==x[1]?`<small>${esc(x[1])}</small>`:''}</button>`).join('')}</div>`}
function copyInvite(){let u=joinUrl();if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(u).then(()=>status('Lien copié !')).catch(()=>prompt('Copie ce lien',u));else prompt('Copie ce lien',u)}
// QR modules are drawn at integral pixel coordinates, with a five-module quiet zone.
function inviteMatrix(url){
 const scratch=document.createElement('div'),qr=new QRCode(scratch,{text:url,width:256,height:256,correctLevel:QRCode.CorrectLevel.M});
 return qr._oQRCode;
}
function paintInvite(el,url){
 const matrix=inviteMatrix(url),n=matrix.getModuleCount(),quiet=5;
 // Integer module widths prevent softened seams when drawn at the appropriate size.
 const scale=Math.max(2,Math.min(16,Math.floor((el.clientWidth||480)/(n+quiet*2))));
 const canvas=document.createElement('canvas'),size=(n+quiet*2)*scale;
 canvas.width=canvas.height=size;canvas.style.width=size+'px';canvas.style.height=size+'px';canvas.setAttribute('role','img');canvas.setAttribute('aria-label','QR code pour rejoindre la partie '+code);
 const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);ctx.fillStyle='#000';
 for(let row=0;row<n;row++)for(let col=0;col<n;col++)if(matrix.isDark(row,col))ctx.fillRect((col+quiet)*scale,(row+quiet)*scale,scale,scale);
 el.replaceChildren(canvas);
}
function drawQR(){
 const el=$('qr');if(!el)return;
 try{paintInvite(el,joinUrl())}catch{el.textContent='Scan indisponible : saisis le code sur ton téléphone.'}
}
function closeLargeQR(){let modal=$('largeQrDialog');if(modal){try{modal.close()}catch{}modal.remove()}}
function largeQR(){
 if(!room||room.phase!=='lobby')return;closeLargeQR();
 const dialog=document.createElement('dialog');dialog.id='largeQrDialog';dialog.className='large-qr-dialog';
 dialog.innerHTML='<div class="large-qr-header"><strong>Rejoindre la partie</strong><button class="secondary" onclick="closeLargeQR()">Fermer ×</button></div><div class="large-qr-area" id="largeQrArea"></div><div class="large-qr-code"><strong>'+esc(code)+'</strong><span>Si le scan ne fonctionne pas, ouvre Family Show et saisis ce code.</span></div>';
 document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove());try{dialog.showModal()}catch{dialog.setAttribute('open','')}
 try{paintInvite($('largeQrArea'),joinUrl())}catch{$('largeQrArea').textContent='Saisis le code de la salle ci-dessous.'}
}

function renderHostBase(){if(!room)return;let ps=scores(),winner=ps.find(p=>p.id===room.winner),p=room.phase; if(p==='open')winner=null;let priorVoice=$('voice')?.checked??voiceEnabled,priorHumour=$('humour')?.checked??humourEnabled;captureExtraLobby();let priorLength=$('length')?.value||lastSettings?.length||'30',priorMode=$('mode')?.value||lastSettings?.mode||'mix',priorSpeed=$('speed')?.value||lastSettings?.speed||'45';if(p==='lobby'){
 const openDetails=[...app.querySelectorAll('details[open]')].map(d=>d.querySelector('summary')?.textContent);
 const scroll=app.querySelector('.setup-body')?.scrollTop||0;
 app.innerHTML=`<section class="panel setup-card">
 <nav id="steps" aria-label="Préparation de la partie"></nav>
 <div class="setup-body">
 <div data-step="0" class="invite-grid">
 <div class="lobby"><h2>Rejoignez le show !</h2><div class="code">${code}</div><div class="qr" id="qr"></div><button class="secondary" onclick="largeQR()">Agrandir le QR code</button><p class="small">Si le scan ne fonctionne pas, ouvre Family Show et saisis ce code. <button class="secondary" onclick="finalExit()">Fermer la salle</button></p>
 <a href="${esc(joinUrl())}" style="color:#ffda80">Lien de la salle</a> <button class="secondary" onclick="copyInvite()">Copier le lien</button></div>
 <div><h2>Joueurs · ${ps.filter(x=>x.online).length} / ${MAX_PLAYERS}</h2><div class="guest-list">${ps.map(p=>'<span>'+esc(p.name)+(p.online?'':' · hors ligne')+'</span>').join('')||'<p>Scannez le QR code avec chaque téléphone, y compris celui de la personne qui lance le jeu.</p>'}</div>${kickList(ps.filter(p=>p.id!==seat))}</div></div>
 <div data-step="1" hidden><h2>Avec qui jouez-vous ?</h2><div><label for="team-count">Équipes / Drużyny</label><select class="field" id="team-count" onchange="changeTeams(true)"><option value="0">Individuel / Solo</option>${[2,3,4,5].map(x=>'<option>'+x+'</option>').join('')}</select></div>${smartTeamsPanel()}${teamEditor()}<p>${room.teamCount?'':'En individuel, chaque joueur défend son propre score.'}</p></div>
 <div data-step="2" hidden><h2>Choisissez votre jeu</h2>
 ${smartGamePanel()}
 <div class="grid" style="margin-top:20px"><div><label for="mode">Mode de jeu</label><select class="field" id="mode" onchange="if(isLibraryMode(this.value))$('length').value='10';refreshTrackChoice();syncMode()"><option value="mix">Grand show (tout mélangé)</option><option value="custom">Partie personnalisée · choisir mes thèmes</option><option value="music">🎵 Blind test · ma bibliothèque MP3</option><option value="escape">Escape Game · 6 missions</option>${Object.entries(categories).filter(([k])=>k!=='manual'&&k!=='music'&&(k!=='duel'||room.teamCount>=2)).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}<option value="melodies">Mélodies synthétiques · jeu séparé</option></select><div class="notice" id="priceInfo" hidden>Deux articles, un choix. On alterne le plus cher et le moins cher. Les deux prix apparaissent à la correction. Repères moyens en France (Numbeo), hors promotions.</div><div class="notice" id="roadInfo" hidden></div><p id="track-choice" role="status" hidden></p></div><div><label>Nombre de questions</label><select class="field" id="length" onchange="refreshTrackChoice();syncMode()"><option>4</option><option>5</option><option>6</option><option>7</option><option>8</option><option>9</option><option>10</option><option>20</option><option>30</option><option>40</option><option>50</option><option>100</option></select></div><div><label>Temps de réponse</label><select class="field" id="speed"><option value="20">20 s · rapide</option><option value="30">30 s · normal</option><option value="45">45 s · confort</option><option value="60">60 s · tranquille</option></select></div></div>
 <div id="difficultySettings" class="notice" style="margin-top:14px"><label for="difficulty">Difficulté des questions</label><select class="field" id="difficulty" onchange="setDifficulty(this.value)"><option value="all">Variée · tous les niveaux</option><option value="easy">Facile · pour toute la famille</option><option value="medium">Intermédiaire · culture générale</option><option value="hard">Expert · pour les passionnés</option></select><small id="difficultyInfo" role="status"></small></div>
 <section id="customSettings" class="custom-settings" hidden><div class="theme-heading"><div><h3>Compose ton show</h3><p>Choisis les thèmes qui te plaisent. Les questions sont mélangées et réparties entre eux.</p></div><div class="theme-tools"><button class="secondary" onclick="selectCustomThemes(true)">Tout sélectionner</button><button class="secondary" onclick="selectCustomThemes(false)">Effacer</button></div></div><div id="themeTiles" class="theme-tiles">${customThemeHTML()}</div><label id="customDuelsWrap" class="custom-duel"><input type="checkbox" id="customDuels" ${customDuels?'checked':''} onchange="customDuels=this.checked;saveCustomThemes()"> Ajouter des duels entre équipes</label><p class="theme-summary" id="themeSummary" role="status"></p></section>
 <div id="escapeSettings">${extraLobbyHTML()}</div>
 <div id="musicSettings"><details style="margin:14px 0"><summary>🎵 Ma bibliothèque musicale</summary>${cloudPanelHTML()}<p>Fichiers locaux (facultatif) : importez vos fichiers audio autorisés, nommés Artiste - Titre.mp3. Les extraits restent dans le navigateur de cet écran, sans envoi aux téléphones.</p><input class="field" type="file" multiple accept="audio/*,.mp3,.m4a,.wav,.ogg" onchange="importTracks(this.files)"><label for="musiccollection">Thème du blind test</label><select class="field" id="musiccollection" onchange="setMusicCollection(this.value)"><option value="all">Toute la bibliothèque</option><option value="2000-2020">Années 2000–2020</option><option value="Multigénérations">Multigénérations</option><option value="Disney-Pixar">Disney &amp; Pixar</option><option value="local">Mes fichiers locaux</option></select><label for="musicmode">Questions musicales</label><select class="field" id="musicmode" onchange="setMusicQuestionMode(this.value)"><option value="mixed">Titre ou artiste / film (mélangé)</option><option value="title">Deviner le titre de la chanson</option><option value="artist">Deviner l'artiste ou le film</option></select><p id="tracks" role="status">${esc(musicLibraryMessage||musicLibrarySummary())}</p><button class="secondary" onclick="clearMusicLibrary()">Vider les fichiers locaux</button></details></div>
 <details class="past"><summary>Historique des questions</summary><p class="small">${playedCount()} questions déjà jouées sur cet appareil · <button class="secondary" onclick="clearPlayed();renderHost()">Réinitialiser l’historique</button></p></details>
 </div>
 <div data-step="3" hidden><h2>Prêts à jouer ?</h2><div id="recap"></div>
 <div class="setup-toggles"><label style="margin-top:16px"><input type="checkbox" id="voice" checked> Voix du présentateur (français)</label><label style="margin-top:8px"><input type="checkbox" id="humour" checked> Humour du présentateur · taquineries bienveillantes</label></div>${motionPanel()}
 <label for="tv-language">Langue de l’écran TV</label><select class="field" id="tv-language" onchange="tvLanguage=this.value;try{localStorage.setItem('family-tv-language',tvLanguage)}catch{}"><option value="both">Français + polonais</option><option value="fr">Français uniquement · plus grand</option><option value="pl">Polonais uniquement · plus grand</option></select><details id="voiceMore"><summary>Choisir et écouter la voix</summary>${presenter.panel()}</details>
 <div id="soundTools"></div></div></div>
 <div id="status" class="status" role="status"></div>
 <div class="setup-nav"><button id="previous" class="secondary" onclick="stepTo(lobbyStep-1)">← Retour</button><button id="forward" onclick="stepTo(lobbyStep+1)">Continuer →</button><button id="launch" onclick="setup()" ${ps.some(x=>x.online)&&teamReady()?'':'disabled'}>Lancer la partie ⚡</button></div>
</section>`;$('mode').value=priorMode;if(!$('mode').value)$('mode').value='mix';$('length').value=priorLength;$('speed').value=priorSpeed;$('difficulty').value=selectedDifficulty;$('voice').checked=priorVoice;$('tv-language').value=tvLanguage;presenter.mount();$('humour').checked=priorHumour;refreshMusicLibrary();restoreExtraLobby();drawQR();syncMode();stepTo(lobbyStep,true);for(const d of app.querySelectorAll('details'))if(openDetails.includes(d.querySelector('summary')?.textContent))d.open=true;app.querySelector('.setup-body').scrollTop=scroll;return}if(p==='end'){app.innerHTML=`<section class="panel hero"><div class="pill">Le podium / Podium</div><h1>🏆 Bravo !</h1><div class="winner">${esc(ps[0]?.name||'')}</div>${showComment(room.comment,true)}${ranking(ps)}<button class="wide" onclick="resetGame()">Nouvelle partie · Choisir le mode</button>${finalHomeButton()}</section>`;return}const q=stateFor('').question;let numeric=['estimate','price'].includes(q.type);let pts=q.type==='duel'?150:100;app.innerHTML=`<section class="panel question"><div class="pill">${category(q,true)} · ${room.round}/${room.total} · ${levelLabel(q,true)} · ${pts} pts max</div><div class="progress"><i style="width:${100*room.round/Math.max(1,room.total)}%"></i></div>${room.duel.length?`<div class="duel">⚔️ ${room.duel.map(id=>esc(players.get(id)?.name)).join(' vs ')}</div>`:''}${p==='ready'&&q.type==='photo'?'<h2>Photo mystère / Tajemnicze zdjęcie</h2>':questionTitle(q,true)}${p==='ready'?'<p>Préparez-vous, les réponses apparaissent automatiquement !</p>':photo(q)}${p!=='ready'?(numeric?`<div class="notice">${p==='reveal'?`Réponse / Odpowiedź : <strong>${esc(q.value)} ${esc(q.unit||'')}</strong>`:q.type==='price'?'Le plus proche sans dépasser / Najbliżej, bez przekroczenia':'Le plus proche gagne / Najbliższa odpowiedź wygrywa'}</div>`:q.type==='manual'?'<p>Premier buzzer : à vous de jouer !</p>':answerGrid(q,false,null,true)):''}<div class="timer" id="timer"></div>${p==='open'?`<div class="notice">${ps.filter(x=>x.answered&&roundEligible(x.id)&&x.online).length} / ${ps.filter(x=>roundEligible(x.id)&&x.online).length} réponses · Jouez sur vos téléphones !</div>`:''}${winner?`<div class="winner">${p==='judge'?'🎤 À toi : ':'🏆 '}${esc(winner.name)}</div>`:''}${p==='reveal'&&!winner?'<div class="notice">Aucun gagnant sur cette manche.</div>':''}${p==='reveal'?showComment(room.comment,true)+showComment(room.quote,true):''}<div class="actions">${p==='ready'?'<div class="notice">Départ automatique dans quelques secondes…</div>':''}${p==='reveal'?`<div class="notice">${paused?'Partie en pause':'Question suivante automatiquement dans quelques secondes…'}</div><button class="secondary" onclick="togglePause()">${paused?'▶ Reprendre':'⏸ Pause entre les questions'}</button>`:''}</div><div id="status" class="status"></div></section><section class="panel"><h3>Classement en direct</h3>${ranking(ps)}</section>`;tick()}
function resetGame(){document.body.classList.remove("player");presenter.stop();soundBlocked='';soundBuffer=null;stopEscape();clearTimeout(autoTimer);clearTimeout(deadlineTimer);stopClip();current=null;deck=[];duelHistory.clear();winRun=0;lastWinner=null;for(let p of players.values()){p.wrongRun=0;p.correctCount=0;p.fastest=null;p.bestWin=0;p.gain=0;p.feedback=null;p.score=0;p.answered=false;p.last=null}showPrev.clear();lobbyStep=2;startRoom();publish();
 const mode=$('mode');if(mode){mode.focus({preventScroll:true});mode.scrollIntoView({block:'center'});}
}
function receive(m){if(m.type==='clockPong'){acceptClock(m);return}if(m.type==='error'){stopPlayerConnection();role='';joinForm(storedName(code),code);status(m.message);return}if(m.type!=='state')return;if(Number.isInteger(m.seq)){if(m.seq<=stateSeq)return;stateSeq=m.seq;}let fresh=!view||view.round!==m.state.round||view.phase==='end'&&m.state.phase==='lobby';if(fresh){chosen=null;estimateDraft='';estimateRound=m.state.round}if(view?.phase==='judge'&&m.state.phase==='open'&&!m.state.answered)chosen=null;let prior=view;view=m.state;if(fresh||prior?.phase!==view.phase)rememberSeat(view);if(view.phase!=='open'||prior?.round!==view.round)stopClip();updateClockFallback(view.hostNow);onPlayerState(view);if(view.escape){renderEscapePlayer();return}if(!forcePlayerRender&&!fresh&&prior?.phase==='open'&&view.phase==='open'&&prior.answered===view.answered){tick();return}forcePlayerRender=false;renderPlayer()}
function canPlay(){return (seat&&role==='host'||local||link?.open)&&view?.phase==='open'&&(role==='host'?Date.now():hostClock())<view.deadline&&(!view.activeIds||view.activeIds.includes(playerId))&&!view.answered&&chosen===null&&(!view.duel.length||view.duel.includes(playerId))}
function answer(i){if(!canPlay())return;if(seat)return selfPlay({type:'answer',index:i});chosen=i;sendAnswer({type:'answer',index:i,round:view.round});renderPlayer()}
function buzz(){if(!canPlay())return;chosen=-1;sendAnswer({type:'buzz',round:view.round});renderPlayer()}
function submitEstimate(){if(!canPlay())return;let s=$('guess').value.trim().replace(',','.');if(!s||!Number.isFinite(Number(s))||Number(s)<0||Number(s)>1e12){status(tr('Entre un nombre valide.','Wpisz poprawną liczbę.'));return}if(seat)return selfPlay({type:'estimate',value:Number(s)});chosen=Number(s);sendAnswer({type:'estimate',value:chosen,round:view.round});renderPlayer()}
function renderPlayer(){if(view?.phase==='reading'){renderReading(view);return}if(view?.phase==='ready'){renderCountdown(view);return}let s=view,p=s.phase,q=s.question,me=s.players.find(x=>x.id===playerId),w=s.players.find(x=>x.id===s.winner),spectator=s.duel.length&&!s.duel.includes(playerId),numeric=['estimate','price'].includes(q?.type);document.body.classList.add('player');let content='';if(p==='lobby'){content=`<h2>${tr('Tu es dans la partie ! 🎉','Jesteś w grze! 🎉')}</h2><p>${tr('Attends le début du jeu.','Poczekaj na rozpoczęcie gry.')}</p>${languages()}`}else if(p==='end'){content=`<h1>🏆</h1><h2>${tr('Partie terminée !','Koniec gry!')}</h2>${showComment(s.comment)}${s.mode==='route'?roadQuiz.result(s.players):ranking(s.players,true)}`}else if(q){content=`<div class="dim">${category(q)} · ${s.round}/${s.total} · ${levelLabel(q)}</div>${p==='ready'&&q.type==='photo'?`<h2>${tr('Photo mystère','Tajemnicze zdjęcie')}</h2>`:questionTitle(q)}${p!=='ready'?photo(q):''}<div class="timer" id="timer"></div>`;if(p==='ready')content+=`<div class="notice">${tr('Prépare-toi ! Attends le GO…','Przygotuj się! Czekaj na START…')}</div>`;else if(spectator&&p!=='reveal')content+=`<div class="notice">⚔️ ${tr('Ce duel oppose','W tym pojedynku grają')} ${s.duel.map(id=>esc(s.players.find(x=>x.id===id)?.name)).join(' / ')}. ${tr('À toi de jouer au prochain tour !','Zagraj w kolejnej rundzie!')}</div>`;else if(numeric){content+=p==='reveal'?`<div class="notice">${tr('Bonne réponse','Poprawna odpowiedź')} : <strong>${esc(q.value)} ${esc(q.unit||'')}</strong>${s.answered?`<p>${tr('Ta réponse','Twoja odpowiedź')} : ${esc(s.last)}</p>`:''}</div>`:`<p>${q.type==='price'?tr('Le plus proche sans dépasser.','Najbliżej, bez przekroczenia ceny.'):tr('Le plus proche gagne.','Najbliższa odpowiedź wygrywa.')}</p><label for="guess">${tr('Ta réponse','Twoja odpowiedź')} ${esc(q.unit||'')}</label><input id="guess" class="field" inputmode="decimal" value="${esc(chosen??estimateDraft)}" oninput="estimateDraft=this.value" ${canPlay()?'':'disabled'}><button class="wide big" onclick="submitEstimate()" ${canPlay()?'':'disabled'}>${tr('Valider','Zatwierdź')}</button>`}else if(q.type==='manual'){content+=`<button class="buzzer" ${canPlay()?'':'disabled'} onclick="buzz()">BUZZ !</button>`}else{content+=answerGrid(q,canPlay(),chosen??s.last)}if(p==='open'&&(s.answered||chosen!==null))content+=`<div class="notice">✓ ${tr('Réponse envoyée. Patience !','Odpowiedź wysłana. Poczekaj!')}</div>`;if(p==='judge')content+=`<div class="notice">🎤 ${esc(w?.name)} · ${tr('Réponds à voix haute.','Odpowiedz na głos.')}</div>`;if(p==='reveal')content+=`<div class="notice">${s.gain?`🎉 +${s.gain} pts !`:w?`🏆 ${esc(w.name)} ${tr('gagne la manche.','wygrywa rundę.')}`:tr('Pas de gagnant.','Brak zwycięzcy.')}</div>`;if(p==='reveal')content+=showComment(s.feedback||s.comment)+showComment(s.quote)}app.innerHTML=`<section class="panel center"><div class="pill">${esc(me?.name||'')}${teamBadge(me)} · ${me?.score||0} pts</div>${p==='open'&&q?.type==='music'?(q.notes?'<button class="secondary" onclick="phoneListen()">🔊 '+tr('Écouter ici','Posłuchaj tutaj')+'</button>':'<p>🔊 '+tr('Écoute sur l’appareil qui anime la partie','Słuchaj na ekranie głównym')+'</p>'):''}${content}${teamHTML(s.teams,s.players,p==='lobby')}${p==='end'?stayInRoom()+finalHomeButton():''}<div id="status" role="status" class="status"></div></section>`;tick()}
function tick(){let s=role==='host'?room:view;if(s?.phase==='ready'){updateCountdown(s);return}if(s?.escape){escapeTick();return}let el=$('timer');if(el)el.textContent=s?.phase==='open'?'⏱ '+Math.max(0,Math.ceil((s.deadline-(role==='host'?Date.now():hostClock()))/1000))+' s':''}
function scheduleAuto(phase,ms,fn){clearTimeout(autoTimer);if(!paused)autoTimer=setTimeout(()=>{if(room?.phase===phase&&!paused)fn()},ms)}
function waitForPunchline(delay){
 const session=room,question=current;
 function advance(){
  if(room!==session||current!==question||paused||room.phase!=='reveal')return;
  if(presenter.busy()){scheduleAuto('reveal',150,advance);return}
  next();
 }
 scheduleAuto('reveal',delay,advance);
}
function togglePause(){if(room?.phase!=='reveal')return;paused=!paused;clearTimeout(autoTimer);renderHost();if(!paused)waitForPunchline(3000)}

async function requestWake(){try{if(navigator.wakeLock)wakeLock=await navigator.wakeLock.request('screen')}catch{}}

// Narration du master. Une voix en ligne nécessite un choix explicite.
const presenter=(()=>{
 const key='family-show-presenter-v1';
 let selected='',speed=0.96,style='show',active=null,watchdog=0,finished=0;
 const styles={show:{label:'Animateur TV',rate:1.04,pitch:1.06},cinema:{label:'Narrateur de cinéma',rate:.91,pitch:.85},cartoon:{label:'Dessin animé enjoué',rate:1.12,pitch:1.42},trailer:{label:'Bande-annonce · voix grave',rate:.88,pitch:.66},calm:{label:'Présentateur chaleureux',rate:.95,pitch:.98}};
 function finish(u){
  if(active!==u)return;
  clearTimeout(watchdog);active=null;finished=Date.now();
 }
 function busy(){return !!active||Date.now()-finished<350}
 try{
  const prefs=JSON.parse(localStorage.getItem(key)||'{}');
  selected=prefs.id||'';if(styles[prefs.style])style=prefs.style;
  if([0.89,0.96,1.04].includes(prefs.speed))speed=prefs.speed;
 }catch{}
 const engine=window.speechSynthesis;
 const id=v=>JSON.stringify([v.voiceURI,v.name,v.lang,v.localService]);
 const quality=v=> (/natural|naturel|neural|premium|enhanced|amélior/i.test(v.name)?100:0)
  +(/^fr[-_]FR$/i.test(v.lang)?20:0)+(/multilingual|google|audrey|thomas|denise|henri/i.test(v.name)?5:0);
 function voices(){
  try{return (engine?.getVoices()||[]).filter(v=>/^fr($|[-_])/i.test(v.lang)).sort((a,b)=>quality(b)-quality(a))}catch{return []}
 }
 function choose(list){
  return list.find(v=>id(v)===selected)||list.find(v=>v.localService);
 }
 function stop(){
  clearTimeout(watchdog);finished=0;if(!active)return;
  active=null;
  try{engine.cancel()}catch{}
 }
 function speak(text,lang='fr',sample=false,done=null){
  if(!text||!engine)return;
  stop();
  const report=()=>{if(sample&&$('voiceNote'))$('voiceNote').textContent='Lecture impossible. Essaie une autre voix française.'};
  try{
   const spoken=spokenText(text);if(!spoken){done?.(false);return false;}const u=new SpeechSynthesisUtterance(spoken);
   const list=voices(),v=lang==='fr'?choose(list):null;
   if(lang==='fr'&&list.length&&!v){report();return}
   if(v)u.voice=v;
   u.lang=v?.lang||(lang==='pl'?'pl-PL':'fr-FR');
   u.rate=Math.min(1.35,Math.max(.7,speed*styles[style].rate));u.pitch=styles[style].pitch;
   u.onend=()=>{if(active===u){finish(u);done?.(true)}};
   u.onerror=()=>{if(active===u){finish(u);report();done?.(false)}};
   active=u;
   // Moteur vocal bloqué ou événement de fin manquant.
   watchdog=setTimeout(()=>{if(active===u){stop();report();done?.(false)}},Math.max(30000,u.text.length*160/speed));
   engine.speak(u);return true;
  }catch{clearTimeout(watchdog);active=null;report()}
 }
 function panel(){
  return `<div id="voicePanel" style="margin:10px 0 16px;min-width:0">
   <label for="voiceStyle">Style du présentateur</label><select class="field" id="voiceStyle">${Object.entries(styles).map(([v,d])=>'<option value="'+v+'">'+d.label+'</option>').join('')}</select><p class="small">Styles originaux : le timbre dépend de la voix française installée sur cet appareil.</p><label for="voiceChoice">Voix française</label>
   <select class="field" id="voiceChoice"></select>
   <p id="voiceNote" role="status" style="font-size:14px"></p>
   <label for="voiceSpeed">Débit</label>
   <select class="field" id="voiceSpeed"><option value="0.89">Posé</option><option value="0.96">Naturel</option><option value="1.04">Dynamique</option></select>
   <button type="button" class="secondary wide" id="voiceTest">▶ Écouter la voix</button>
  </div>`;
 }
 function refresh(){
  const field=$('voiceChoice');if(!field)return;
  const list=voices(),auto=list.find(v=>v.localService);
  field.replaceChildren(new Option(auto?'Auto · '+auto.name:'Voix du navigateur',''));
  for(const v of list)field.add(new Option(v.name+' · '+v.lang+(v.localService?'':' · en ligne'),id(v)));
  if(list.some(v=>id(v)===selected))field.value=selected;
  const online=choose(list)?.localService===false;
  $('voiceNote').textContent=!engine?'Synthèse vocale indisponible sur ce navigateur.':
   online?'Voix en ligne. Le fournisseur reçoit les textes lus, y compris les pseudos et les réponses.':
   list.length&&!auto?'Sélectionne une voix en ligne pour activer la lecture. Le fournisseur recevra les textes lus.':
   selected&&!field.value?'Voix indisponible ici. Sélection automatique en attendant.':
   !list.length?'Aucune voix française détectée. Essaie la voix du navigateur.':
   list.some(v=>!v.localService&&quality(v)>=100)?'Essaie une voix « Natural » dans la liste pour comparer.':'Écoute un exemple avant de lancer la partie.';
  $('voiceTest').disabled=!engine||!!(list.length&&!choose(list));
 }
 function mount(){
  const toggle=$('voice'),field=$('voiceChoice'),rate=$('voiceSpeed'),mood=$('voiceStyle');if(!field)return;
  rate.value=String(speed);mood.value=style;
  toggle.onchange=()=>{if(!toggle.checked)stop();$('voicePanel').hidden=!toggle.checked};
  toggle.onchange();refresh();
  field.onchange=rate.onchange=mood.onchange=e=>{
   stop();if(e.target===field)selected=field.value;
   speed=Number(rate.value);if(styles[mood.value])style=mood.value;
   try{localStorage.setItem(key,JSON.stringify({id:selected,speed,style}))}catch{}
   refresh();
  };
  $('voiceTest').onclick=()=>{cancelPreview();stopClip();speak('Bienvenue dans Family Show ! Tout le monde est prêt ? Alors, à vous de jouer !','fr',true)};
 }
 engine?.addEventListener?.('voiceschanged',refresh);
 return {speak,stop,panel,mount,busy};
})();
function spokenText(text){
 const strip=s=>String(s??'').replace(/(?:[0-9#*]\uFE0F?\u20E3)|[\p{Extended_Pictographic}\p{Emoji_Presentation}\p{Emoji_Modifier}\uFE0F\u200D\u20E3]/gu,'').replace(/\s+/g,' ').trim();
 let value=String(text??'');
 for(const p of players.values())if(p.name&&!strip(p.name))value=value.split(p.name).join('Un joueur');
 return strip(value);
}
function speakText(text){presenter.speak(text)}
function announceResult(){let correct=['estimate','price'].includes(current.type)?`${current.value} ${current.unit||''}`:current.prices?priceLabels(current)[current.correct][0]:current.opts[current.correct]?.[0];let winner=players.get(room.winner)?.name;const answer=correct?(current.type==='music'?'C’était ':'La réponse est ')+correct+' ! ':'';
 const joke=room.quote?.[0]||room.comment?.[0];
 speakText(answer+(joke||(!correct&&winner?'Bravo '+winner+' !':'')))}
function setMusicQuestionMode(value){musicQuestionMode=['mixed','title','artist'].includes(value)?value:'mixed';try{localStorage.setItem('family-music-mode',musicQuestionMode)}catch{}refreshMusicLibrary()}
function setMusicCollection(value){musicCollection=['all','2000-2020','Disney-Pixar','Multigénérations','local'].includes(value)?value:'all';try{localStorage.setItem('family-music-collection',musicCollection)}catch{}musicLibraryMessage='';refreshMusicLibrary()}
function selectedMusicTracks(){const all=allMusicTracks();return musicCollection==='all'?all:musicCollection==='local'?libraryTracks:all.filter(x=>x.collection===musicCollection)}
function isLibraryMode(v){return v==='music'||v==='custommusic'}
function refreshTrackChoice(focus=false,eligible){roadQuiz.settings();syncCustomThemes();
 const box=$('track-choice');
 if(!box)return;
 box.hidden=!isLibraryMode($('mode').value);
 if(box.hidden)return;
 const total=selectedMusicTracks().length,n=Number($('length').value);
 const count=eligible??total;
 let msg=total+' morceaux dans la sélection · '+cloudTracks.length+' en ligne · '+libraryTracks.length+' sur cet appareil.';
 if(!total&&!allMusicTracks().length)msg='Aucun MP3 chargé. Connecte-toi à ta bibliothèque sur cet écran ou importe tes morceaux.';
 else if(total<4)msg='Sélectionne au moins 4 morceaux dans le même thème pour les choix de réponses.';
 else if(count<n)msg=count+' extraits utilisables pour '+n+' questions. Réduis le nombre de questions ou choisis toute la bibliothèque et « Titre ou artiste ».';
 box.textContent=msg;box.style.color=count<n?'#ffcf74':'#8df3cd';
 if(focus){stepTo(2);box.scrollIntoView({block:'center'});status(msg)}
}
function musicLibrarySummary(){const all=allMusicTracks(),selected=selectedMusicTracks();return all.length+' morceaux au total · '+selected.length+' dans le thème sélectionné · '+cloudTracks.length+' en ligne · '+libraryTracks.length+' locaux.';}
function refreshMusicLibrary(){refreshTrackChoice();if($('musiccollection'))$('musiccollection').value=musicCollection;if($('musicmode'))$('musicmode').value=musicQuestionMode;if($('tracks'))$('tracks').textContent=musicLibraryMessage||musicLibrarySummary();refreshCloudUI()}
function musicDB(){return new Promise((resolve,reject)=>{let r=indexedDB.open('family-show-music-v1',1);r.onupgradeneeded=()=>{r.result.createObjectStore('tracks',{keyPath:'key'})};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Stockage local bloqué'))})}
async function musicStore(action,records=[]){let db=await musicDB();return new Promise((resolve,reject)=>{let tx=db.transaction('tracks',action==='read'?'readonly':'readwrite'),st=tx.objectStore('tracks'),req;if(action==='read')req=st.getAll();else if(action==='clear')st.clear();else for(const rec of records)st.put(rec);tx.oncomplete=()=>{let result=req?.result;db.close();resolve(result)};tx.onerror=tx.onabort=()=>{db.close();reject(tx.error||Error('Stockage indisponible'))}})}
function parseMusicFile(file){let name=file.name.replace(/\.[^.]+$/,'').replaceAll('_',' ').trim();let split=name.indexOf(' - '),artist=split>0?name.slice(0,split).trim():'',title=split>0?name.slice(split+3).trim():name;if(!title||!file.size)return null;return {key:nameKey(artist)+'|'+nameKey(title),artist,title,file}}
function addMusicRecords(records){let map=new Map(libraryTracks.map(x=>[x.key,x]));for(const rec of records){if(!rec?.key||!rec.file||!rec.title)continue;let old=map.get(rec.key);if(old)URL.revokeObjectURL(old.clip);map.set(rec.key,{...rec,clip:URL.createObjectURL(rec.file)})}libraryTracks=[...map.values()]}
async function restoreMusicLibrary(){try{addMusicRecords(await musicStore('read'));musicLibraryMessage=''}catch{musicLibraryMessage='Stockage local indisponible. Vous pouvez importer pour cette session.'}refreshMusicLibrary()}
async function importTracks(files){let records=Array.from(files).filter(f=>f.type.startsWith('audio/')||/\.(mp3|m4a|wav|ogg|aac|flac)$/i.test(f.name)).map(parseMusicFile).filter(Boolean);if(!records.length){musicLibraryMessage='Aucun fichier audio compatible sélectionné.';refreshMusicLibrary();return}await musicReady;addMusicRecords(records);try{await musicStore('write',records);musicLibraryMessage=musicLibrarySummary()+' Fichiers locaux enregistrés sur cet appareil.'}catch{musicLibraryMessage=musicLibrarySummary()+' Stockage impossible : gardés pour cette session uniquement.'}refreshMusicLibrary()}
async function clearMusicLibrary(){if(!confirm('Supprimer tous les morceaux enregistrés sur cet appareil ?'))return;await musicReady;try{await musicStore('clear')}catch{musicLibraryMessage='Suppression du stockage impossible. Réessayez.';refreshMusicLibrary();return}for(const rec of libraryTracks)URL.revokeObjectURL(rec.clip);libraryTracks=[];customTracks=[];musicLibraryMessage='Fichiers locaux supprimés. '+musicLibrarySummary();refreshMusicLibrary()}
function musicArtistParts(a){return nameKey(a).split(/\s+(?:feat\.?|ft\.?|&|et)\s+/).filter(Boolean)}
function makeMusicQuestions(tracks,mode){
 const out=[],order=shuffle(tracks),isDisney=x=>x.collection==='Disney-Pixar',hasTitle=x=>x.title!=='Bande originale (titre non indiqué)';
 for(let i=0;i<order.length;i++){
  const x=order[i],disney=isDisney(x),artistParts=musicArtistParts(x.artist),sameTitle=nameKey(x.title);
  const genre=tracks.filter(y=>isDisney(y)===disney);
  const titleChoices=[...new Map(shuffle(genre.filter(y=>hasTitle(y)&&nameKey(y.title)!==sameTitle)).map(y=>[nameKey(y.title),y.title])).values()];
  const artistChoices=x.artist?[...new Map(shuffle(genre.filter(y=>y.artist&&nameKey(y.artist)!==nameKey(x.artist)&&(disney||!musicArtistParts(y.artist).some(p=>artistParts.includes(p))))).map(y=>[nameKey(y.artist),y.artist])).values()]:[];
  if(mode==='title'&&!hasTitle(x))continue;
  if((mode==='artist'||!hasTitle(x))&&artistChoices.length<3)continue;
  const askArtist=(mode==='artist'||!hasTitle(x)||(mode==='mixed'&&i%2===1))&&artistChoices.length>=3;
  const pool=askArtist?artistChoices:titleChoices;
  if(pool.length<3)continue;
  const answer=askArtist?x.artist:x.title;
  out.push({artistKey:nameKey(x.artist||''),genreKey:x.collection,type:'music',cat:'music',fr:askArtist?(disney?'Dans quel film Disney ou Pixar entend-on cet extrait ?':'Quel artiste ou groupe interprète ce morceau ?'):'Quel est le titre de ce morceau ?',pl:askArtist?(disney?'Z którego filmu Disneya lub Pixara pochodzi ten fragment?':'Jaki wykonawca lub zespół wykonuje ten utwór?'):'Jaki jest tytuł tego utworu?',opts:[answer,...pool.slice(0,3)].map(y=>[y,y]),correct:0,clip:x.clip,cloudPath:x.cloudPath,historyKey:'music-library|'+x.key});
 }
 return out;
}
const originalBuildDeck=buildDeck;
buildDeck=function(mode,n,canDuel){if(mode==='route')return roadQuiz.deck();
 if(mode==='melodies')return deckFromPool('music',n,canDuel,BANK.filter(q=>q.type==='music'&&q.notes));
 if(!isLibraryMode(mode))return priceRounds(originalBuildDeck(mode,n,canDuel));
 const fresh=customTracks.filter(q=>!playedKeys.has(questionKey(q))),old=customTracks.filter(q=>playedKeys.has(questionKey(q)));
 return shuffle(fresh).concat(shuffle(old)).slice(0,n).map(prepared);
};

/* Private cloud music library. Only the publishable key is used in the client. */
const MUSIC_CLOUD_URL='https://mhtfqgkhsszqfzdzeqta.supabase.co';
const MUSIC_CLOUD_KEY="sb_publishable_u-Ny_KkQcHEz06jc8SQ97Q_w1So52_N";
const MUSIC_SESSION_KEY='family-show-music-auth-v1';
let cloudTracks=[],cloudSession=null,cloudReady=Promise.resolve(),cloudSessionRefresh=null,cloudBusy=false,cloudPreparing=false,cloudStatus='Connectez-vous une fois pour retrouver vos morceaux en ligne.',cloudActiveUrls=[];
function allMusicTracks(){const map=new Map(cloudTracks.map(t=>[t.key,t]));for(const t of libraryTracks){const old=map.get(t.key);map.set(t.key,{...t,collection:old?.collection||'local'})}return [...map.values()]}
function cloudPanelHTML(){return `<div class="notice" style="text-align:left"><h3>Compte Family Show</h3><div id="cloud-signin"><p>Les organisateurs autorisés peuvent créer des parties. Les invités jouent sans compte. La bibliothèque musicale privée reste réservée à son propriétaire.</p><label for="cloud-email">Adresse e-mail</label><input id="cloud-email" type="email" class="field" autocomplete="username" placeholder="Ton adresse personnelle"><label for="cloud-password">Mot de passe Family Show</label><input id="cloud-password" type="password" class="field" autocomplete="current-password" placeholder="Mot de passe"><button class="wide" onclick="cloudLogin(false)">Se connecter</button><button class="wide secondary" onclick="cloudLogin(true)">Créer mon accès organisateur (sur invitation)</button><a style="color:#ffdc84;display:block;margin:12px 0" href="./recuperation.html">Mot de passe oublié ?</a></div><div id="cloud-connected" hidden><button class="wide secondary" onclick="cloudReload()">Actualiser la bibliothèque</button><button class="wide secondary" onclick="cloudSignOut()">Se déconnecter</button></div><p id="cloud-status" role="status">${esc(cloudStatus)}</p></div>`}
function refreshCloudUI(){if($('cloud-signin'))$('cloud-signin').hidden=!!cloudSession;if($('cloud-connected'))$('cloud-connected').hidden=!cloudSession;if($('cloud-status'))$('cloud-status').textContent=cloudStatus}
function cloudHome(){app.innerHTML=`<section class="panel"><h2>Connexion organisateur</h2>${cloudPanelHTML()}<button class="wide secondary" onclick="home()">Retour à l’accueil</button></section>`;refreshCloudUI()}
function cloudSaveSession(data){const t=data?.session||data;if(!t?.access_token||!t?.refresh_token)throw Error('Session non reçue.');cloudSession={access_token:t.access_token,refresh_token:t.refresh_token,expires_at:t.expires_at||Math.floor(Date.now()/1000)+(t.expires_in||3600)};try{localStorage.setItem(MUSIC_SESSION_KEY,JSON.stringify(cloudSession))}catch{}}
function cloudForget(){cloudSession=null;cloudTracks=[];try{localStorage.removeItem(MUSIC_SESSION_KEY)}catch{}}
async function cloudAuthRequest(path,body){const r=await fetch(MUSIC_CLOUD_URL+'/auth/v1/'+path,{method:'POST',headers:{apikey:MUSIC_CLOUD_KEY,'Content-Type':'application/json'},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.msg||d.message||d.error_description||'Connexion refusée.');return d}
async function cloudAccessToken(){
 if(!cloudSession)throw Error('Connecte-toi à ton compte organisateur.');
 if(cloudSession.expires_at>Math.floor(Date.now()/1000)+75)return cloudSession.access_token;
 if(!cloudSessionRefresh)cloudSessionRefresh=cloudAuthRequest('token?grant_type=refresh_token',{refresh_token:cloudSession.refresh_token}).then(d=>{cloudSaveSession(d);return cloudSession.access_token}).catch(e=>{cloudForget();throw e}).finally(()=>{cloudSessionRefresh=null});
 return cloudSessionRefresh;
}
async function cloudFetch(path,options={}){
 let token=await cloudAccessToken();
 const go=t=>fetch(MUSIC_CLOUD_URL+path,{...(typeof AbortSignal!=='undefined'&&AbortSignal.timeout?{signal:AbortSignal.timeout(20000)}:{}),...options,headers:{apikey:MUSIC_CLOUD_KEY,Authorization:'Bearer '+t,...(options.headers||{})}});
 const r=await go(token);if(!r.ok)throw Error('Accès à la bibliothèque indisponible ('+r.status+').');return r;
}
async function cloudLoadCatalog(){
 let rows=[];for(let offset=0;;offset+=500){const r=await cloudFetch('/rest/v1/music_tracks?select=catalog_key,artist,title,storage_path,verified,collection&order=artist.asc,title.asc&limit=500&offset='+offset);const page=await r.json();if(!Array.isArray(page))throw Error('Catalogue invalide.');rows.push(...page);if(page.length<500)break;if(offset>20000)throw Error('Catalogue trop volumineux.')}
 cloudTracks=rows.filter(x=>x.catalog_key&&x.artist&&x.title&&/^[a-f0-9]{64}\.mp3$/.test(x.storage_path)).map(x=>({key:x.catalog_key,artist:x.artist,title:x.title,cloudPath:x.storage_path,verified:x.verified,collection:x.collection}));
 const uncertain=cloudTracks.filter(x=>!x.verified).length;
 cloudStatus=cloudTracks.length?cloudTracks.length+' morceau(x) disponible(s) dans Supabase'+(uncertain?' · '+uncertain+' identification(s) à confirmer.':'.'):'Compte connecté. La bibliothèque privée est réservée à son propriétaire ; tu peux utiliser tes propres fichiers autorisés.';
 musicLibraryMessage='';refreshMusicLibrary();
}
async function cloudReload(){if(cloudBusy)return;cloudBusy=true;cloudStatus='Actualisation en cours…';refreshCloudUI();try{await cloudLoadCatalog()}catch(e){cloudStatus='Impossible d’actualiser : '+e.message;refreshMusicLibrary()}finally{cloudBusy=false}}
async function cloudLogin(create){
 if(cloudBusy)return;const email=$('cloud-email')?.value.trim(),password=$('cloud-password')?.value||'';
 if(!email||password.length<8){cloudStatus='Saisis ton adresse personnelle et un mot de passe de 8 caractères minimum.';refreshCloudUI();return}
 cloudBusy=true;cloudStatus=create?'Création de ton accès…':'Connexion sécurisée…';refreshCloudUI();
 try{
  const d=await cloudAuthRequest(create?'signup?redirect_to='+encodeURIComponent(location.origin+location.pathname):'token?grant_type=password',{email,password});
  if($('cloud-password'))$('cloud-password').value='';
  if(create&&!d.access_token&&!d.session?.access_token){cloudStatus='Vérifie tes e-mails et les indésirables, confirme ton compte, puis reviens sur Family Show et connecte-toi avec ton mot de passe.';refreshCloudUI();return}
  cloudSaveSession(d);try{await cloudLoadCatalog()}catch{cloudTracks=[];cloudStatus='Compte connecté. Bibliothèque privée indisponible sur ce compte.';refreshMusicLibrary()}
 }catch(e){cloudStatus='Connexion impossible : '+e.message;refreshCloudUI()}finally{cloudBusy=false}
}
async function cloudRestore(){try{const raw=localStorage.getItem(MUSIC_SESSION_KEY);if(!raw)return;const parsed=JSON.parse(raw);if(!parsed?.access_token||!parsed?.refresh_token)return;cloudSession=parsed;cloudStatus='Connexion à la bibliothèque en ligne…';refreshCloudUI();await cloudAccessToken();try{await cloudLoadCatalog()}catch{cloudTracks=[];cloudStatus='Compte connecté. Bibliothèque privée indisponible sur ce compte.';refreshMusicLibrary()}}catch(e){cloudForget();cloudStatus='Reconnecte-toi à ton compte organisateur.';refreshMusicLibrary()}}
async function cloudSignOut(){
 cancelPreview();stopClip();soundBuffer=null;
 if(cloudBusy)return;cloudBusy=true;try{if(cloudSession){const token=await cloudAccessToken();await fetch(MUSIC_CLOUD_URL+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:MUSIC_CLOUD_KEY,Authorization:'Bearer '+token}})}}catch{}finally{cloudForget();cloudStatus='Déconnecté. Tes fichiers locaux restent disponibles.';musicLibraryMessage='';cloudBusy=false;refreshMusicLibrary()}
}
async function cloudPrepareDeck(qs){
 for(const u of cloudActiveUrls)URL.revokeObjectURL(u);cloudActiveUrls=[];
 const remote=qs.filter(q=>q.cloudPath&&!q.clip);
 if(!remote.length)return;
 let finished=0;
 try{for(let start=0;start<remote.length;start+=5){
  const results=await Promise.allSettled(remote.slice(start,start+5).map(async q=>{const r=await cloudFetch('/storage/v1/object/authenticated/family-show-music/'+encodeURIComponent(q.cloudPath));const blob=await r.blob();if(!blob.size)throw Error('Fichier audio vide');q.clip=URL.createObjectURL(blob);cloudActiveUrls.push(q.clip);finished++;status('Préparation des extraits audio : '+finished+' / '+remote.length);}));
  const failed=results.find(x=>x.status==='rejected');if(failed)throw failed.reason;
 }}catch(e){for(const u of cloudActiveUrls)URL.revokeObjectURL(u);cloudActiveUrls=[];throw e}
}

function initializeGame(){startRoundWatch();setInterval(tick,250);if(new URLSearchParams(location.search).has('join'))joinForm();else{home();musicReady=restoreMusicLibrary();cloudReady=cloudRestore();birthdayGreeting()}}


