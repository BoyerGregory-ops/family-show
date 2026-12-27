// Repères France, en centimes. https://fr.numbeo.com/co%C3%BBt-de-la-vie/pays/France
// Les lots sont calculés au même tarif unitaire, hors promotions.
{
 const items=[
 ['Lait · 1 L','Mleko · 1 l',139],
 ['Pain blanc · 500 g','Biały chleb · 500 g',162],
 ['Riz blanc · 1 kg','Biały ryż · 1 kg',217],
 ['12 œufs','12 jajek',354],
 ['Fromage local · 1 kg','Lokalny ser · 1 kg',1218],
 ['Filets de poulet · 1 kg','Filety z kurczaka · 1 kg',1109],
 ['Rôti de bœuf · 1 kg','Wołowina na pieczeń · 1 kg',2236],
 ['Pommes · 1 kg','Jabłka · 1 kg',269],
 ['Bananes · 1 kg','Banany · 1 kg',233],
 ['Oranges · 1 kg','Pomarańcze · 1 kg',248],
 ['Tomates · 1 kg','Pomidory · 1 kg',345],
 ['Oignons · 1 kg','Cebula · 1 kg',274],
 ['1 laitue','1 sałata',141],
 ['Eau · 1,5 L','Woda · 1,5 l',62],
 ['Cappuccino au café','Cappuccino w kawiarni',374],
 ['Cola au restaurant · 33 cl','Cola w restauracji · 330 ml',320],
 ['Eau au restaurant · 33 cl','Woda w restauracji · 330 ml',197],
 ['Menu fast-food','Zestaw fast food',1200],
 ['Repas au restaurant bon marché','Posiłek w taniej restauracji',1600],
 ['Place de cinéma','Bilet do kina',1390],
 ['Location d’un court de tennis · 1 h le week-end','Kort tenisowy · 1 godz. w weekend',1928],
 ['Lait · 6 × 1 L','Mleko · 6 × 1 l',6*139],
 ['24 œufs','24 jajka',2*354],
 ['Filets de poulet · 500 g','Filety z kurczaka · 500 g',555],
 ['Pommes · 2 kg','Jabłka · 2 kg',2*269],
 ['Fromage local · 500 g','Lokalny ser · 500 g',609],
 ['Eau · 6 × 1,5 L','Woda · 6 × 1,5 l',6*62]
 ];
 items.push(['Ticket de bus','Bilet autobusowy',190],['Pass transport mensuel','Bilet miesięczny',4900],['Taxi · prise en charge','Taxi · start',310],['Taxi · 1 h d’attente','Taxi · godzina oczekiwania',3370],['Essence · 1 L','Benzyna · 1 l',196],['Forfait mobile · mois','Abonament komórkowy',1106],['Internet fixe · mois','Internet domowy',3014],['Salle de sport · mois','Siłownia · miesiąc',3838],['Piscine · adulte','Basen · dorosły',400],['Streaming 4K · mois','Streaming 4K · miesiąc',2199],['Jean type 501','Dżinsy typu 501',8917],['Robe d’été','Sukienka letnia',3647],['Chaussures de running','Buty do biegania',10375],['Coupe homme','Fryzjer męski',2200],['Shampoing + coupe femme','Fryzjer damski',4700],['Ménage · 1 h','Sprzątanie · godzina',1600],['Pommes de terre · 1 kg','Ziemniaki · 1 kg',198],['Repas pour deux · restaurant gamme moyenne','Posiłek dla dwóch osób',6500]);
 items.forEach(([a,b,x],i)=>items.slice(i+1).forEach(([c,d,y])=>{
  const ratio=Math.max(x,y)/Math.min(x,y);
  if(a.replace(/^\d+ × /,'').split(' · ')[0]===c.replace(/^\d+ × /,'').split(' · ')[0]||ratio<1.35||ratio>3.9||a.split(' · ')[0]===c.split(' · ')[0]||a.endsWith('œufs')&&c.endsWith('œufs'))return;
  BANK.push({type:'quiz',cat:'price',level:'medium',historyKey:'prix|'+a+'|'+c,
    opts:[[a,b],[c,d]],prices:[x,y],correct:+(y>x),fr:'Lequel coûte le plus cher ?',pl:'Co kosztuje więcej ?'});
 }));
}
function priceRounds(deck){
 let high=Math.random()<.5;
 for(const q of deck)if(q.prices){
  q.fr=high?'Lequel coûte le plus cher ?':'Lequel coûte le moins cher ?';
  q.pl=high?'Co kosztuje więcej?':'Co kosztuje mniej?';
  q.correct=Number(high?q.prices[1]>q.prices[0]:q.prices[1]<q.prices[0]);
  high=!high;
 }
 return deck;
}
function euros(cents){return (cents/100).toFixed(2).replace('.',',')+' €'}
function priceLabels(q){return q.opts.map((pair,i)=>pair.map(label=>label+' · '+euros(q.prices[i])))}

// Only remember a room once the TV has acknowledged this player.
const lastRoomKey='family-last-room-v1';
function rememberSeat(s){
 if(role!=='player'||s.me!==playerId||!s.players?.some(p=>p.id===playerId))return;
 try{
  const tv=relay?.publicTV||'';
  localStorage.setItem(lastRoomKey,JSON.stringify({code,at:Date.now(),tv,id:playerId}));
 }catch{}
}
function lastSeat(){
 try{
  const r=JSON.parse(localStorage.getItem(lastRoomKey));
  if(!r||Date.now()-r.at>43200000||!/^[A-Z2-9]{6}$/.test(r.code)||!storedName(r.code))return;
  if(localStorage.getItem('family-player-'+r.code)!==r.id)return;
  if(r.tv&&!validReconnectToken(localStorage.getItem('family-token-'+r.code)))return;
  return r;
 }catch{}
}
function forgetSeat(c){
 try{const r=JSON.parse(localStorage.getItem(lastRoomKey)||'null');if(r&&(!c||r.code===c))localStorage.removeItem(lastRoomKey)}catch{}
}
function resumeButton(c){
 const r=lastSeat();
 if(!r||c&&r.code!==c.toUpperCase())return '';
 return '<div id="resume-check" hidden data-code="'+esc(r.code)+'"><button class="wide big" onclick="resumeRoom()">↩ '+tr('Reprendre ma partie','Wróć do gry')+'<small style="display:block">'+esc(storedName(r.code))+' · '+r.code+'</small></button></div>';
}
async function refreshResume(c){
 const node=$('resume-check'),r=lastSeat();
 if(!node||!r||c&&r.code!==String(c).toUpperCase())return;
 // A stored code is not proof the room still exists; verify the room before offering it.
 try{
  const key=await lookupRoom(r.code);
  if(!node.isConnected)return;
  if(!key||key!==r.tv){forgetSeat(r.code);node.remove();return}
  const active=await probeRoom(r.code,key);if(node.isConnected&&active)node.hidden=false;
 }catch{node.hidden=true}
}
function manualCodeChanged(value){
 const c=String(value).trim().toUpperCase(),u=new URL(location.href);
 if(u.searchParams.get('join')!==c){u.hash='';u.search='';history.replaceState(null,'',u.pathname);const n=$('resume-check');if(n)n.hidden=true}
}
async function resumeRoom(){
 const r=lastSeat();
 if(!r||role)return;
 status('Vérification de la salle…');
 try{
  const key=await lookupRoom(r.code);
  if(!key||key!==r.tv){forgetSeat(r.code);joinForm(storedName(r.code),'');status('Cette salle est terminée. Saisis le nouveau code.');return}
  if(!await probeRoom(r.code,key)){joinForm(storedName(r.code),'');status('La TV ne répond plus. Saisis le nouveau code ou demande un nouveau lien.');return}
  if(role)return;
  history.replaceState(null,'',location.pathname+'?join='+r.code+'#tv='+encodeURIComponent(key));
  joinForm(storedName(r.code),r.code);joinStart(true);
 }catch{status('Impossible de vérifier la salle. Réessaie ou saisis le nouveau code.')}
}
function restoreSeat(pid){
 if(!room.escape&&room.phase==='open'&&room.activeIds&&allowed(pid)&&!room.activeIds.includes(pid))room.activeIds.push(pid);
}
