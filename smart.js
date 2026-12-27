// Family Show — suggestions de partie. Aucune donnée de profil n'est persistée.
const smartAges={child:['Moins de 12 ans','Poniżej 12 lat'],teen:['12 à 17 ans','12–17 lat'],young:['18 à 35 ans','18–35 lat'],adult:['36 à 59 ans','36–59 lat'],senior:['60 ans et plus','60 lat i więcej']};
const smartSkills={easy:['Débutant','Początkujący'],medium:['Amateur','Średnio zaawansowany'],hard:['Expert','Ekspert']};
const smartInterests={general:['Culture générale','Wiedza ogólna'],screen:['Cinéma et séries','Kino i seriale'],sport:['Sport','Sport'],football:['Football','Piłka nożna'],miss:['Miss France','Miss Francji'],stars:['Stars','Gwiazdy'],generations:['Générations et musique','Pokolenia i muzyka'],noel:['Noël','Boże Narodzenie'],tf:['Vrai ou faux','Prawda czy fałsz'],estimate:['Le juste chiffre','Oszacuj liczbę'],price:['Le juste prix','Cena'],photo:['Photos mystères','Zdjęcia zagadki']};
const smartOwn=(obj,key)=>typeof key==='string'&&Object.prototype.hasOwnProperty.call(obj,key);
const roomProfiles=new Map();
let mobileGameProfile=null,joinDraft=null,joinDraftCode='';
function sanitizeProfile(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return {age:'',skill:'',themes:[]};
 return {age:smartOwn(smartAges,raw.age)?raw.age:'',skill:smartOwn(smartSkills,raw.skill)?raw.skill:'',themes:Array.isArray(raw.themes)?[...new Set(raw.themes.slice(0,30).filter(x=>smartOwn(smartInterests,x)))].slice(0,3):[]};
}
function hasProfile(p){return !!(p?.age||p?.skill||p?.themes?.length)}
function rememberRoomProfile(pid,raw){const p=sanitizeProfile(raw);if(hasProfile(p))roomProfiles.set(pid,p);else roomProfiles.delete(pid)}
function resetSmartProfiles(){roomProfiles.clear();mobileGameProfile=null;joinDraft=null;joinDraftCode='';smartRun=null;smartLastResult=null}
function profileMarkup(raw){
 const p=sanitizeProfile(raw),langIdx=lang==='pl'?1:0;
 function dropdown(id,label,options,value){return `<div><label for="${id}">${label}</label><select class="field" id="${id}"><option value="">${tr('Je préfère ne pas répondre','Wolę nie odpowiadać')}</option>${Object.entries(options).map(([k,labels])=>`<option value="${k}" ${k===value?'selected':''}>${esc(labels[langIdx])}</option>`).join('')}</select></div>`}
 return `<section class="smart-profile" aria-label="${tr('Profil facultatif','Profil opcjonalny')}"><h3>${tr('Ton profil de jeu (facultatif)','Twój profil gracza (opcjonalnie)')}</h3><p>${tr('Aide l’organisateur à composer les équipes et à choisir les questions. Tu peux tout laisser vide. Tes choix sont transmis uniquement à l’appareil qui organise la salle et effacés à sa fermeture.','Pomóż organizatorowi dobrać drużyny i pytania. Możesz zostawić wszystko puste. Dane trafiają tylko do urządzenia gospodarza i są usuwane po zamknięciu pokoju.')}</p><div class="smart-profile-grid">${dropdown('profile-age',tr('Tranche d’âge','Przedział wiekowy'),smartAges,p.age)}${dropdown('profile-skill',tr('Niveau en quiz','Poziom quizu'),smartSkills,p.skill)}</div><details ${p.themes.length?'open':''}><summary>${tr('Thèmes préférés (3 maximum)','Ulubione tematy (maks. 3)')}</summary><div class="smart-interests">${Object.entries(smartInterests).map(([k,labels])=>`<label class="smart-interest"><input type="checkbox" name="profile-theme" value="${k}" ${p.themes.includes(k)?'checked':''} onchange="limitProfileThemes(this)"><span>${esc(labels[langIdx])}</span></label>`).join('')}</div><small id="profile-limit" role="status">${p.themes.length}/3</small></details></section>`;
}
function readProfileForm(){return sanitizeProfile({age:$('profile-age')?.value,skill:$('profile-skill')?.value,themes:[...document.querySelectorAll('input[name="profile-theme"]:checked')].map(e=>e.value)})}
function limitProfileThemes(input){let n=document.querySelectorAll('input[name="profile-theme"]:checked').length;if(n>3){input.checked=false;n=3}if($('profile-limit'))$('profile-limit').textContent=n+'/3'}
function profileForJoinForm(c){const key=String(c||'').toUpperCase();if($('profile-age')&&$('code')?.value.trim().toUpperCase()===key){joinDraft=readProfileForm();joinDraftCode=key}return joinDraftCode===key?joinDraft:null}
function collectJoinProfile(c){joinDraft=readProfileForm();joinDraftCode=c;return joinDraft}
function showMobileProfile(){
 app.innerHTML=`<section class="panel"><h2>${tr('Créer et jouer','Utwórz grę i zagraj')}</h2><label for="mobile-name">${tr('Ton prénom ou pseudo','Twoje imię lub nick')}</label><input id="mobile-name" class="field" maxlength="22" autocomplete="given-name" placeholder="${tr('Ex. Greg','Np. Adam')}" value="${esc(mobileName)}">${profileMarkup(mobileGameProfile)}<button class="wide big" onclick="finishMobileHost()">${tr('Créer la salle','Utwórz pokój')}</button><button class="wide secondary" onclick="home()">${tr('Retour','Wstecz')}</button><div id="status" class="status" role="status"></div></section>`;
}
async function finishMobileHost(){
 if(role||checkingHost)return;const name=$('mobile-name')?.value.trim().slice(0,22);if(!name){status(tr('Entre ton prénom ou un pseudo.','Wpisz imię lub nick.'));return}
 checkingHost=true;mobileName=name;mobileGameProfile=readProfileForm();try{await hostStart()}catch(e){status(e.message||'Connexion impossible.')}finally{checkingHost=false}
}
function activeProfileEntries(){return [...players.entries()].filter(([,p])=>p.online)}
function profileCount(entries=activeProfileEntries()){return entries.filter(([id])=>hasProfile(roomProfiles.get(id))).length}
function skillValue(profile,neutral){return ({easy:1,medium:2,hard:3})[profile?.skill]||neutral}
// All teams have sizes differing by at most one. Ages are spread across teams,
// never used to estimate a person's skill. Unknown skill receives the group mean.
function balancedProposal(ids,profiles,count){
 if(!Number.isInteger(count)||count<2||count>ids.length)return [];
 const skills=ids.map(id=>({easy:1,medium:2,hard:3})[profiles.get(id)?.skill]).filter(Number.isFinite),mean=skills.length?skills.reduce((a,b)=>a+b,0)/skills.length:2;
 const ages=new Map();for(const id of ids){const age=profiles.get(id)?.age||'unknown';ages.set(age,(ages.get(age)||0)+1)}
 function cost(teams){let total=0;for(const members of teams){const size=members.length,avg=members.reduce((z,id)=>z+skillValue(profiles.get(id),mean),0)/size;total+=8*(avg-mean)**2;const tally=new Map();for(const id of members){const a=profiles.get(id)?.age||'unknown';tally.set(a,(tally.get(a)||0)+1)}for(const [a,qty] of ages){const expected=size*qty/ids.length;total+=((tally.get(a)||0)-expected)**2/(1+expected)}}return total}
 let best=null,bestCost=Infinity;
 const rounds=skills.length||ages.size>1?120:1;
 for(let t=0;t<rounds;t++){
  const teams=Array.from({length:count},()=>[]);shuffle(ids).forEach((id,i)=>teams[i%count].push(id));let score=cost(teams);
  // Exchange two members at a time while preserving perfectly balanced sizes.
  for(let k=0;k<Math.min(50,ids.length*3);k++){
   const a=Math.floor(Math.random()*count),b=(a+1+Math.floor(Math.random()*(count-1)))%count,i=Math.floor(Math.random()*teams[a].length),j=Math.floor(Math.random()*teams[b].length);
   [teams[a][i],teams[b][j]]=[teams[b][j],teams[a][i]];const next=cost(teams);
   if(next<score)score=next;else [teams[a][i],teams[b][j]]=[teams[b][j],teams[a][i]];
  }
  if(score<bestCost){bestCost=score;best=teams}if(bestCost<1e-8)break;
 }
 return best||[];
}
function suggestedTeamCount(n){return n<4?0:Math.min(5,Math.max(2,Math.floor(n/3)))}
function smartTeamsPanel(){
 const online=activeProfileEntries(),n=room?.teamCount>=2?room.teamCount:suggestedTeamCount(online.length),ready=n>=2&&online.length>=n;
 return `<section class="smart-suggestion"><strong>✨ Équipes équilibrées</strong><p>${profileCount(online)} / ${online.length} profils facultatifs renseignés. ${ready?`Proposition de ${n} équipes selon les niveaux déclarés et la diversité des générations.`:'Il faut au moins quatre joueurs pour suggérer automatiquement des équipes (ou choisir un nombre d’équipes ci-dessus).'} Les joueurs non renseignés restent inclus.</p><button class="secondary wide" type="button" ${ready?'':'disabled'} onclick="applySmartTeams()">Proposer des équipes</button></section>`;
}
function applySmartTeams(){
 if(room?.phase!=='lobby'||cloudPreparing)return;const online=activeProfileEntries(),n=room.teamCount>=2?room.teamCount:suggestedTeamCount(online.length),groups=balancedProposal(online.map(([id])=>id),roomProfiles,n);if(!groups.length){status('Pas assez de joueurs pour ces équipes.');return}
 room.teamCount=n;lobbyConfig.teams=n;if($('team-count'))$('team-count').value=String(n);
 groups.forEach((ids,i)=>ids.forEach(id=>{players.get(id).team=i}));assignTeams(n);publish();
 status('Équipes proposées. Tu peux déplacer chaque joueur manuellement.');
}
function smartRecommendation(entries=activeProfileEntries(),profiles=roomProfiles){
 const known=entries.map(([id])=>profiles.get(id)).filter(hasProfile),skills=known.map(x=>x.skill).filter(Boolean),counts={easy:0,medium:0,hard:0},ages=new Set(known.map(p=>p.age).filter(Boolean));for(const s of skills)counts[s]++;
 let difficulty='all';
 if(skills.length&&!(counts.easy&&counts.hard)){
  const target=['easy','medium','hard'].sort((a,b)=>counts[b]-counts[a])[0];if(counts[target]/skills.length>=2/3)difficulty=target;
 }
 // No age or name-based assumption about ability. Varied is safe when profiles are incomplete.
 if(skills.length<Math.ceil(entries.length/2))difficulty='all';
 const votes=new Map();for(const p of known)for(const k of p.themes||[])if(smartOwn(smartInterests,k))votes.set(k,(votes.get(k)||0)+1);
 const themes=[...votes.keys()].sort((a,b)=>votes.get(b)-votes.get(a)||Object.keys(smartInterests).indexOf(a)-Object.keys(smartInterests).indexOf(b)).slice(0,4);
 const extra=ages.size>=2?['general','tf','photo','generations','screen']:['general','tf','photo','screen','generations'];
 for(const k of extra)if(themes.length<4&&!themes.includes(k))themes.push(k);
 const refinement=smartRefinement(difficulty,entries);return {...refinement,themes,profileCount:known.length,voted:votes.size>0};
}
function smartGamePanel(){
 const n=activeProfileEntries().length,r=smartRecommendation();return `<section class="smart-suggestion"><strong>✨ Partie intelligente</strong><p>${r.profileCount} / ${n} profils facultatifs renseignés · Difficulté conseillée : <strong>${difficultyLabels[r.difficulty]}</strong></p><p>${r.themes.map(k=>esc(smartInterests[k][0])).join(' · ')}</p><small>${r.voted?'Les thèmes les plus demandés sont privilégiés.':'Sans préférence, un mélange familial est proposé.'} ${r.refined?'Niveau affiné selon les résultats de la dernière partie. ':''}Tu gardes le choix final.</small><button class="secondary wide" type="button" onclick="applySmartGame()">Appliquer la proposition</button></section>`;
}
function applySmartGame(){
 if(room?.phase!=='lobby'||cloudPreparing||!$('mode'))return;const r=smartRecommendation();
 selectedDifficulty=r.difficulty;customThemes=new Set(r.themes.filter(k=>customThemeCount(k)>0));
 if(!customThemes.size){status('Aucun thème disponible au niveau proposé.');return}
 $('mode').value='custom';$('difficulty').value=selectedDifficulty;refreshTrackChoice();syncMode();status('Proposition appliquée. Les thèmes et le niveau restent modifiables.');
}
let smartRun=null,smartLastResult=null;
function smartRosterKey(){return activeProfileEntries().map(([id])=>id).sort().join('|')}
function startSmartRun(mode){smartRun=difficultyMode(mode)?{difficulty:selectedDifficulty,answered:0,correct:0,roster:smartRosterKey()}:null}
function recordSmartAnswer(q,correct){if(!smartRun||!q||!['quiz','tf','photo'].includes(q.type)||q.cat==='route')return;smartRun.answered++;if(correct)smartRun.correct++}
function finishSmartRun(){if(smartRun?.answered>=10&&smartRun.roster===smartRosterKey()){smartLastResult=smartRun}else smartLastResult=null;smartRun=null}
function smartRefinement(base,entries){
 if(!smartLastResult||smartLastResult.roster!==entries.map(([id])=>id).sort().join('|'))return {difficulty:base,refined:false};
 const ratio=smartLastResult.correct/smartLastResult.answered,d=smartLastResult.difficulty;
 let next=base;if(ratio>=.85){next=d==='easy'?'medium':d==='medium'||d==='all'?'hard':'hard'}else if(ratio<.4){next=d==='hard'?'medium':'easy'};
 return {difficulty:next,refined:next!==base};
}
