
/* Family Show TV motion graphics. No video download, no external media. */
let cinemaEnabled=true,cinemaStyle='spectacle',cinemaMusic=true,cinemaKey='',cinemaTimer=0,cinemaNode=null;
const MOTION_STYLES={classic:{name:'Classique',desc:'Transitions sobres et rapides'},spectacle:{name:'Grand spectacle',desc:'Vidéo, projecteurs et confettis'},elegance:{name:'Élégance',desc:'Lumière dorée, mouvements doux'}};
const motionAssets={intro:'motion/intro.mp4',transition:'motion/transition.mp4',final:'motion/final.mp4'};
let motionPool=new Map(),motionActive=null,motionSound=null,motionBuffer=null,motionLoad=null,motionPreview=null,motionFeedbackKey='';
try{cinemaEnabled=localStorage.getItem('family-cinema')!=='off';let m=localStorage.getItem('fs-motion-style');if(MOTION_STYLES[m])cinemaStyle=m;cinemaMusic=localStorage.getItem('fs-motion-music')!=='off'}catch{}
function cinemaSave(){try{localStorage.setItem('family-cinema',cinemaEnabled?'on':'off');localStorage.setItem('fs-motion-style',cinemaStyle);localStorage.setItem('fs-motion-music',cinemaMusic?'on':'off')}catch{}}
function motionAllowed(style){return !!MOTION_STYLES[style]&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
function motionVideoAllowed(style,kind){return motionAllowed(style)&&!navigator.connection?.saveData&&(style==='spectacle'||style==='elegance'&&kind!=='transition')}
function motionPolicy(s){const v=s?.motionStyle;return v==='off'||MOTION_STYLES[v]?v:(role==='host'?(cinemaEnabled?cinemaStyle:'off'):'classic')}
function motionPrime(style=cinemaStyle){
 if(!cinemaEnabled||!motionAllowed(style))return;
 for(const [kind,path] of Object.entries(motionAssets))if(motionVideoAllowed(style,kind)&&!motionPool.has(kind)){
  const v=document.createElement('video');v.src=path;v.preload='auto';v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('aria-hidden','true');v.className='motion-video';v.addEventListener('error',()=>{v.remove();if(motionActive===v)motionActive=null});motionPool.set(kind,v);
 }
 if(cinemaMusic&&!motionLoad&&typeof fetch==='function'){
  motionLoad=fetch('motion/opening.mp3').then(r=>{if(!r.ok)throw Error('audio offline');return r.arrayBuffer()}).catch(()=>null);
 }
}
function motionStopSound(){try{motionSound?.stop()}catch{}motionSound=null}
function motionStopVideo(){if(motionActive){motionActive.pause();motionActive.remove();motionActive=null}}
function motionLeaveCountdown(){motionStopSound();motionStopVideo()}
function motionAttach(parent,kind,style){
 if(!parent||!motionVideoAllowed(style,kind))return;
 motionPrime(style);const v=motionPool.get(kind);if(!v||v.error)return;
 motionStopVideo();motionActive=v;try{v.currentTime=0}catch{}
 v.loop=false;parent.prepend(v);v.play().catch(()=>{if(motionActive===v)motionStopVideo()});
}
function motionPlayJingle(valid){
 if(!cinemaMusic||!motionLoad||!audio||audio.state!=='running')return;
 const ctx=audio;const begin=buffer=>{if(!buffer||!valid()||ctx.state!=='running')return;motionStopSound();try{const n=ctx.createBufferSource(),g=ctx.createGain();n.buffer=buffer;g.gain.value=.55;n.connect(g);g.connect(ctx.destination);motionSound=n;n.onended=()=>{if(motionSound===n)motionSound=null};n.start()}catch{}};
 if(motionBuffer){begin(motionBuffer);return}
 motionLoad.then(b=>b&&ctx.decodeAudioData(b.slice(0))).then(b=>{if(b){motionBuffer=b;begin(b)}}).catch(()=>{});
}
function cinemaHide(){clearTimeout(cinemaTimer);if(cinemaNode){if(motionActive&&cinemaNode.contains(motionActive))motionStopVideo();cinemaNode.remove();cinemaNode=null}}
function cinemaReset(){cinemaHide();motionLeaveCountdown();motionFeedbackKey='';cinemaKey='';}
function motionSetStyle(v){if(!MOTION_STYLES[v]&&v!=='off')return;cinemaEnabled=v!=='off';if(cinemaEnabled)cinemaStyle=v;cinemaSave();if(cinemaEnabled)motionPrime(v);document.querySelectorAll('[data-motion-option]').forEach(x=>{x.classList.toggle('motion-selected',x.dataset.motionOption===v);x.setAttribute('aria-pressed',String(x.dataset.motionOption===v))});if($('cinema'))$('cinema').checked=cinemaEnabled;if($('motionMusic'))$('motionMusic').disabled=!cinemaEnabled;}
function motionPanel(){return '<section class="motion-settings"><h3>Habillage de l’émission</h3><div class="motion-choices">'+Object.entries(MOTION_STYLES).map(([v,s])=>'<button type="button" class="motion-choice '+(cinemaEnabled&&cinemaStyle===v?'motion-selected':'')+'" aria-pressed="'+(cinemaEnabled&&cinemaStyle===v)+'" data-motion-option="'+v+'" onclick="motionSetStyle(this.dataset.motionOption)"><span class="motion-swatch '+v+'"><i></i><b>FS</b></span><strong>'+s.name+'</strong><small>'+s.desc+'</small></button>').join('')+'<button type="button" class="motion-choice motion-off '+(!cinemaEnabled?'motion-selected':'')+'" aria-pressed="'+(!cinemaEnabled)+'" data-motion-option="off" onclick="motionSetStyle(this.dataset.motionOption)"><span class="motion-swatch off">—</span><strong>Sans animation</strong><small>Affichage fixe</small></button></div><input id="cinema" type="checkbox" hidden '+(cinemaEnabled?'checked':'')+'><div class="motion-settings-foot"><label><input id="motionMusic" type="checkbox" '+(cinemaMusic?'checked':'')+' '+(!cinemaEnabled?'disabled':'')+' onchange="cinemaMusic=this.checked;cinemaSave();motionPrime()"> Jingle du générique</label><button type="button" class="secondary" onclick="showMotionPreview()">Voir un aperçu</button></div></section>'}
function motionAvatar(){
 let style='show';try{const p=JSON.parse(localStorage.getItem('family-show-presenter-v1')||'{}');if(['show','cinema','cartoon','trailer','calm'].includes(p.style))style=p.style}catch{}
 return '<span class="motion-avatar '+style+'" aria-hidden="true"><i></i><b></b><em></em><span></span></span>';
}
function showMotionPreview(){
 if(motionPreview)return;let style=cinemaEnabled?cinemaStyle:'off';const d=document.createElement('dialog');d.className='motion-preview';d.innerHTML='<section class="motion-preview-stage motion-'+style+'"><button class="secondary motion-close" type="button">Fermer</button><div class="motion-preview-copy">'+motionAvatar()+'<div class="motion-eyebrow">LE PLATEAU EST À VOUS</div><div class="motion-logo">family<span>show.</span></div><label class="motion-preview-style">Ambiance <select aria-label="Ambiance de l’aperçu" class="field">'+Object.entries(MOTION_STYLES).map(([v,x])=>'<option value="'+v+'" '+(v===style?'selected':'')+'>'+x.name+'</option>').join('')+'<option value="off" '+(style==='off'?'selected':'')+'>Sans animation</option></select></label><div class="motion-preview-options"><button type="button" class="secondary" data-preview="intro">Générique</button><button type="button" class="secondary" data-preview="transition">Transition</button><button type="button" class="secondary" data-preview="final">Finale</button></div></div></section>';
 document.body.append(d);motionPreview=d;const panel=d.querySelector('section');
 const close=()=>{if(motionPreview===d){motionLeaveCountdown();motionPreview=null;d.remove()}};
 d.querySelector('.motion-close').onclick=()=>d.close();d.addEventListener('close',close,{once:true});d.addEventListener('cancel',()=>setTimeout(close,0));d.showModal();
 unlockSound();motionPrime(style);
 let previewKind='intro';const play=kind=>{previewKind=kind;motionLeaveCountdown();panel.className='motion-preview-stage motion-'+style+' preview-'+kind;const title=d.querySelector('.motion-logo');title.innerHTML=kind==='intro'?'family<span>show.</span>':kind==='final'?'Le <span>podium</span>':'⚽ <span>Football</span>';if(motionAllowed(style))motionAttach(panel,kind,style);if(kind==='intro'&&style!=='off'){const t=Date.now();motionPlayJingle(()=>motionPreview===d&&panel.classList.contains('preview-intro')&&Date.now()-t<850)}};
 for(const b of d.querySelectorAll('[data-preview]'))b.onclick=()=>play(b.dataset.preview);const sel=d.querySelector('select');if(sel)sel.onchange=()=>{style=sel.value;motionSetStyle(style);play(previewKind)};play('intro');
}
function cinemaSpec(q,round,total,phase,ps,duelNames){
 if(phase==='end')return {kind:'final',eyebrow:'FAMILY SHOW · GRANDE FINALE',title:'LE PODIUM',pl:'WIELKI FINAŁ',detail:(room?.teamCount?teamRank(ps)[0]?.name:ps[0]?.name)||'',icon:'cup',duration:3000};
 if(phase==='reveal'){
  // Keep correction and score fully visible. Reveal effects are non-blocking.
  return null;
 }
 if(phase!=='ready')return null;
 const n=String(round).padStart(2,'0'), label='MANCHE '+n+' / '+total+' · RUNDA '+n;
 if(round===1)return {kind:'intro',eyebrow:'ÉDITION NOËL · FR / PL',title:'FAMILY SHOW.',pl:'DO STOŁU. DO BUZERÓW.',detail:'À table. À vos buzzers.',icon:'star',duration:3000};
 if(q.type==='duel')return {kind:'duel',eyebrow:label,title:'FACE À FACE',pl:'POJEDYNEK',detail:duelNames.join('  ·  VS  ·  '),icon:'duel',duration:2200};
 if(q.type==='music')return {kind:'music',eyebrow:label,title:'BLIND TEST',pl:'ZGADNIJ MELODIĘ',detail:'Tendez l’oreille · Słuchajcie',icon:'wave',duration:2100};
 if(q.type==='photo')return {kind:'photo',eyebrow:label,title:'PHOTO MYSTÈRE',pl:'TAJEMNICZE ZDJĘCIE',detail:'Ouvrez l’œil · Wytężcie wzrok',icon:'lens',duration:2100};
 if(['estimate','price'].includes(q.type))return {kind:'price',eyebrow:label,title:q.type==='price'?'LE JUSTE PRIX':'LE JUSTE CHIFFRE',pl:q.type==='price'?'ODGADNIJ CENĘ':'ODGADNIJ LICZBĘ',detail:'Visez juste · Trafcie w punkt',icon:'target',duration:2100};
 if(q.type==='tf')return {kind:'tf',eyebrow:label,title:'VRAI OU FAUX ?',pl:'PRAWDA CZY FAŁSZ?',detail:'Deux choix · Dwie odpowiedzi',icon:'check',duration:2000};
 if(q.cat==='football')return {kind:'football',eyebrow:label,title:'FOOTBALL',pl:'PIŁKA NOŻNA',detail:'À vous de jouer',icon:'bolt',duration:2000};
 if(q.level==='hard'&&q.cat==='general')return {kind:'expert',eyebrow:label,title:'MODE EXPERT',pl:'TRYB EKSPERTA',detail:'100 points par bonne réponse',icon:'star',duration:2000};
 if(q.level==='easy'&&q.cat==='general')return {kind:'speed',eyebrow:label,title:'QUESTION ÉCLAIR',pl:'BŁYSKAWICZNE PYTANIE',detail:'100 · 80 · 60 · 40 · 20 · 10',icon:'bolt',duration:2000};
 const categoriesMotion={football:['FOOTBALL','PIŁKA NOŻNA'],miss:['MISS FRANCE','MISS FRANCJI'],stars:['LES STARS','GWIAZDY'],route:['CODE DE LA ROUTE','PRZEPISY DROGOWE'],general:['CULTURE GÉNÉRALE','WIEDZA OGÓLNA'],screen:['CINÉMA & SÉRIES','KINO I SERIALE'],sport:['SPORT','SPORT'],generations:['GÉNÉRATIONS','POKOLENIA'],noel:['SPÉCIAL NOËL','BOŻE NARODZENIE']};
 let title=categoriesMotion[q.cat]||['À VOUS DE JOUER','CZAS NA GRĘ'];
 return {kind:'classic',eyebrow:label,title:title[0],pl:title[1],detail:'3, 2, 1…',icon:'star',duration:1900};
}
const cinemaPaths={star:'M50 8 61 36 92 38 68 58 76 90 50 72 24 90 32 58 8 38 39 36Z',bolt:'M57 5 19 56h30L41 95l40-56H52Z',cup:'M32 13h36v31c0 12-8 22-18 25-10-3-18-13-18-25ZM32 22H15v11c0 13 8 20 18 20M68 22h17v11c0 13-8 20-18 20M50 69v14M30 89h40',duel:'M20 14l60 60M68 75l12-12M14 20l8-8M80 14 20 74M20 63l12 12M78 12l8 8',wave:'M7 50h10l9-24 13 49 12-63 13 70 10-42 9 10h10',lens:'M12 30h18l7-10h26l7 10h18v53H12ZM50 41a15 15 0 1 0 0 30 15 15 0 1 0 0-30',target:'M50 10a40 40 0 1 0 0 80 40 40 0 1 0 0-80M50 28a22 22 0 1 0 0 44 22 22 0 1 0 0-44M50 46v8M46 50h8',check:'M11 49 25 64 43 32M60 33 87 65M87 33 60 65',bars:'M15 83V58h20v25M40 83V35h20v48M65 83V13h20v70'};
function cinemaMarkup(s){
 const orbit=Array.from({length:14},(_,i)=>'<i class="cin-particle" style="--i:'+i+';--x:'+((i*37+12)%100)+'%;--y:'+((i*53+7)%100)+'%"></i>').join('');
 return '<div class="cin-grid"></div><div class="cin-orb a"></div><div class="cin-orb b"></div><div class="cin-orb c"></div><div class="cin-sweep"></div>'+orbit+'<div class="cin-frame"><div class="cin-kicker">'+esc(s.eyebrow)+'</div><div class="cin-icon"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" class="cin-ring"/><path d="'+cinemaPaths[s.icon]+'"/></svg></div><div class="cin-title">'+esc(s.title)+'</div><div class="cin-pl">'+esc(s.pl)+'</div><div class="cin-detail">'+esc(s.detail)+'</div><div class="cin-line"></div></div><button type="button" class="cin-skip" aria-label="Passer l’animation / Pomiń animację">Passer / Pomiń ›</button><div class="cin-timeline"></div>';
}
function cinemaSync(){
 if(!room||role!=='host'||!motionAllowed(motionPolicy(room))||document.body.classList.contains('player')){cinemaHide();return}
 const phase=room.phase,key=phase+':'+room.round;
 if(phase!=='end'){cinemaHide();cinemaKey=key;return}
 if(key===cinemaKey)return;
 cinemaHide();cinemaKey=key;
 const spec=cinemaSpec(current||{},room.round,room.total,phase,scores(),[]);if(!spec)return;
 const style=motionPolicy(room);let node=document.createElement('section');node.className='cinema '+spec.kind+' motion-'+style;node.setAttribute('aria-hidden','false');node.style.setProperty('--cin-duration',spec.duration+'ms');node.innerHTML=cinemaMarkup(spec);node.querySelector('.cin-skip').addEventListener('click',cinemaHide);document.body.appendChild(node);cinemaNode=node;motionAttach(node,'final',style);cinemaTimer=setTimeout(cinemaHide,spec.duration);
}
function motionFeedback(s,host=false){
 if(!s||s.phase!=='reveal'||!motionAllowed(motionPolicy(s)))return;
 const key=(host?'host':'player')+':'+s.round+':'+s.phase+':'+s.startsAt;
 if(key===motionFeedbackKey)return;motionFeedbackKey=key;
 const board=host?document.querySelector('.fs-board'):app.querySelector('.panel');if(!board)return;
 board.classList.add('motion-correction');
 if(!host&&s.answered&&s.question?.correct!=null){const good=s.last===s.question.correct;board.classList.add(good?'motion-correct':'motion-wrong')}
}
function startCountdown(go){
 const session=room,ms=room.round===1?5000:3000;
 room.phase='ready';room.deadline=0;room.startsAt=Date.now()+ms;
 const target=room.startsAt;
 publish();
 function launch(){
  if(room!==session||room.phase!=='ready'||room.startsAt!==target)return;
  const left=target-Date.now();
  if(left>0){scheduleAuto('ready',left,launch);return}
  updateCountdown(room);go();
 }
 scheduleAuto('ready',Math.max(0,target-Date.now()),launch);
}
function renderCountdown(s){
 const host=role==='host',first=s.round===1,style=motionPolicy(s),enabled=motionAllowed(style);
 document.body.setAttribute?.('data-motion',enabled?style:'off');
 const signature=[host?'h':'p',s.startsAt,s.round,style].join(':');
 if(app.querySelector('.fs-count')?.dataset.signature===signature){updateCountdown(s);return}
 if(host)motionLeaveCountdown();
 const title=first?'La partie va démarrer':'Question suivante',polish=first?'Gra zaraz się zacznie':'Następne pytanie';
 const names=(s.duel||[]).map(id=>(host?players.get(id):s.players.find(p=>p.id===id))?.name||'');
 const spec=host?cinemaSpec(current||{},s.round,s.total,'ready',[],names):null;
 const label=s.mode==='escape'?'ESCAPE GAME':first?'FAMILY SHOW':spec?.title||'FAMILY SHOW';
 const teams=host&&first&&s.teamCount?teamRank(scores()):[];
 const teamCards=teams.length?'<div class="motion-teamline">'+teams.map((t,i)=>'<div class="motion-team" style="--team:'+['#ff9369','#76dfff','#a99aff','#75ebba','#f3d16f'][t.team%5]+';--team-delay:'+i*.10+'s"><strong>'+esc(t.name)+'</strong><span>'+t.count+' joueur'+(t.count>1?'s':'')+'</span></div>').join('')+'</div>':'';
 app.innerHTML=`<section class="fs-count ${spec?.kind||''} motion-${style} ${enabled?'':'still'}" data-signature="${esc(signature)}">
 <div class="motion-stage-rim"></div><div class="fs-stage">
 <div class="fs-label">${esc(label)} · ${s.round} / ${s.total}</div>
 ${host&&first&&enabled?motionAvatar():''}
 ${host&&first&&enabled?'<div class="motion-logo">family<span>show.</span></div>':`<h1>${host?title:tr(title,polish)}</h1>`}
 ${host&&!first&&spec&&enabled?'<div class="motion-round-label">'+esc(spec.pl)+'</div>':host?'<div class="fs-sub">'+(first?title:polish)+'</div>':''}
 <div class="fs-dial"><strong id="fs-number" role="timer"></strong></div>
 ${names.length?'<div class="motion-duel">'+names.map(n=>'<strong>'+esc(n)+'</strong>').join('<span>VS</span>')+'</div>':''}
 ${teamCards}<div id="status" role="status"></div>
 </div></section>`;
 updateCountdown(s);
 if(host&&enabled){const node=app.querySelector('.fs-count');motionAttach(node,first?'intro':'transition',style);if(first&&!demoMode){const target=s.startsAt;motionPlayJingle(()=>room===s&&room.phase==='ready'&&room.startsAt===target&&target-Date.now()>4200)}}
}
function updateCountdown(s){
 const el=$('fs-number');if(!el)return;
 const left=s.startsAt-(role==='host'?Date.now():hostClock());
 const value=left>0?String(Math.min(s.round===1?5:3,Math.ceil(left/1000))):'…';
 if(el.textContent===value)return;
 el.textContent=value;
 if(motionAllowed(motionPolicy(s)))
  el.animate?.([{transform:'scale(.78)',opacity:.5},{transform:'scale(1)',opacity:1}],{duration:210,easing:'ease-out'});
}
