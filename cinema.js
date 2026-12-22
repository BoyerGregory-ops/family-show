
/* Family Show TV motion graphics. No video download, no external media. */
let cinemaEnabled=true,cinemaKey='',cinemaTimer=0,cinemaNode=null;
try{cinemaEnabled=localStorage.getItem('family-cinema')!=='off'}catch{}
function cinemaSave(){try{localStorage.setItem('family-cinema',cinemaEnabled?'on':'off')}catch{}}
function cinemaHide(){clearTimeout(cinemaTimer);cinemaNode?.remove();cinemaNode=null;}
function cinemaReset(){cinemaHide();cinemaKey='';}
function cinemaSpec(q,round,total,phase,ps,duelNames){
 if(phase==='end')return {kind:'final',eyebrow:'FAMILY SHOW · GRANDE FINALE',title:'LE PODIUM',pl:'WIELKI FINAŁ',detail:ps[0]?.name||'',icon:'cup',duration:2800};
 if(phase==='reveal'){
  if(round%5===0)return {kind:'podium',eyebrow:'LIVE · '+round+' / '+total,title:'LE CLASSEMENT',pl:'KLASYFIKACJA',detail:'Les scores bougent !',icon:'bars',duration:1900};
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
 if(q.level==='hard')return {kind:'expert',eyebrow:label,title:'MODE EXPERT',pl:'TRYB EKSPERTA',detail:'100 points par bonne réponse',icon:'star',duration:2000};
 if(q.level==='easy')return {kind:'speed',eyebrow:label,title:'QUESTION ÉCLAIR',pl:'BŁYSKAWICZNE PYTANIE',detail:'100 · 80 · 60 · 40 · 20 · 10',icon:'bolt',duration:2000};
 const categoriesMotion={general:['CULTURE GÉNÉRALE','WIEDZA OGÓLNA'],screen:['CINÉMA & SÉRIES','KINO I SERIALE'],sport:['SPORT','SPORT'],generations:['GÉNÉRATIONS','POKOLENIA'],noel:['SPÉCIAL NOËL','BOŻE NARODZENIE']};
 let title=categoriesMotion[q.cat]||['À VOUS DE JOUER','CZAS NA GRĘ'];
 return {kind:'classic',eyebrow:label,title:title[0],pl:title[1],detail:'3, 2, 1…',icon:'star',duration:1900};
}
const cinemaPaths={star:'M50 8 61 36 92 38 68 58 76 90 50 72 24 90 32 58 8 38 39 36Z',bolt:'M57 5 19 56h30L41 95l40-56H52Z',cup:'M32 13h36v31c0 12-8 22-18 25-10-3-18-13-18-25ZM32 22H15v11c0 13 8 20 18 20M68 22h17v11c0 13-8 20-18 20M50 69v14M30 89h40',duel:'M20 14l60 60M68 75l12-12M14 20l8-8M80 14 20 74M20 63l12 12M78 12l8 8',wave:'M7 50h10l9-24 13 49 12-63 13 70 10-42 9 10h10',lens:'M12 30h18l7-10h26l7 10h18v53H12ZM50 41a15 15 0 1 0 0 30 15 15 0 1 0 0-30',target:'M50 10a40 40 0 1 0 0 80 40 40 0 1 0 0-80M50 28a22 22 0 1 0 0 44 22 22 0 1 0 0-44M50 46v8M46 50h8',check:'M11 49 25 64 43 32M60 33 87 65M87 33 60 65',bars:'M15 83V58h20v25M40 83V35h20v48M65 83V13h20v70'};
function cinemaMarkup(s){
 const orbit=Array.from({length:14},(_,i)=>'<i class="cin-particle" style="--i:'+i+';--x:'+((i*37+12)%100)+'%;--y:'+((i*53+7)%100)+'%"></i>').join('');
 return '<div class="cin-grid"></div><div class="cin-orb a"></div><div class="cin-orb b"></div><div class="cin-orb c"></div><div class="cin-sweep"></div>'+orbit+'<div class="cin-frame"><div class="cin-kicker">'+esc(s.eyebrow)+'</div><div class="cin-icon"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" class="cin-ring"/><path d="'+cinemaPaths[s.icon]+'"/></svg></div><div class="cin-title">'+esc(s.title)+'</div><div class="cin-pl">'+esc(s.pl)+'</div><div class="cin-detail">'+esc(s.detail)+'</div><div class="cin-line"></div></div><button type="button" class="cin-skip" aria-label="Passer l’animation / Pomiń animację">Passer / Pomiń ›</button><div class="cin-timeline"></div>';
}
function cinemaSync(){
 if(!room||role!=='host'||!cinemaEnabled||document.body.classList.contains('player')||matchMedia('(prefers-reduced-motion: reduce)').matches){cinemaHide();return}
 let phase=room.phase,key=phase+':'+room.round;
 if(phase==='open'||phase==='lobby'||phase==='judge'){cinemaHide();cinemaKey=key;return}
 if(key===cinemaKey)return;
 cinemaHide();cinemaKey=key;
 const q=current||{},ps=scores(),names=(room.duel||[]).map(id=>players.get(id)?.name||'');
 const spec=cinemaSpec(q,room.round,room.total,phase,ps,names);if(!spec)return;
 let node=document.createElement('section');node.className='cinema '+spec.kind;node.setAttribute('aria-hidden','false');node.style.setProperty('--cin-duration',spec.duration+'ms');node.innerHTML=cinemaMarkup(spec);node.querySelector('.cin-skip').addEventListener('click',cinemaHide);document.body.appendChild(node);cinemaNode=node;cinemaTimer=setTimeout(cinemaHide,spec.duration);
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
 const host=role==='host',first=s.round===1;
 const title=first?'La partie va démarrer':'Question suivante';
 const polish=first?'Gra zaraz się zacznie':'Następne pytanie';
 const names=(s.duel||[]).map(id=>(host?players.get(id):s.players.find(p=>p.id===id))?.name||'');
 const spec=host?cinemaSpec(current||{},s.round,s.total,'ready',[],names):null;
 const label=s.mode==='escape'?'ESCAPE GAME':(first?'FAMILY SHOW':spec?.title||'FAMILY SHOW')+' · '+s.round+' / '+s.total;
 app.innerHTML=`<section class="fs-count ${spec?.kind||''} ${cinemaEnabled?'':'still'}">
  <div class="fs-stage">
   <div class="fs-label">${esc(label)}</div>
   <h1>${host?title:tr(title,polish)}</h1>
   ${host?'<div class="fs-sub">'+polish+'</div>':''}
   <div class="fs-dial"><strong id="fs-number" role="timer"></strong></div>
   ${names.length?'<div class="fs-sub">'+esc(names.join('  vs  '))+'</div>':''}
   <div id="status" role="status"></div>
  </div></section>`;
 updateCountdown(s);
}
function updateCountdown(s){
 const el=$('fs-number');if(!el)return;
 const left=s.startsAt-(role==='host'?Date.now():hostClock());
 const value=left>0?String(Math.min(s.round===1?5:3,Math.ceil(left/1000))):'…';
 if(el.textContent===value)return;
 el.textContent=value;
 if(cinemaEnabled&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
  el.animate?.([{transform:'scale(.78)',opacity:.5},{transform:'scale(1)',opacity:1}],{duration:210,easing:'ease-out'});
}
