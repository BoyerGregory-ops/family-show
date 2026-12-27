
/* Host-only spotlight: first correct answer, or closest estimate at reveal. */
let winnerSpotNode=null,winnerSpotKey='',winnerSpotRound='',winnerSpotTimer=0;
function winnerSpotReset(){clearTimeout(winnerSpotTimer);winnerSpotNode?.remove();winnerSpotNode=null;winnerSpotKey='';winnerSpotRound='';}
function winnerSpotData(r,q,p){
 if(!r||!q||!p||!r.winner||!['open','reveal'].includes(r.phase))return null;
 const numeric=['estimate','price'].includes(q.type);
 if(numeric&&r.phase!=='reveal')return null;
 if(!numeric&&!['quiz','tf','photo','music','duel'].includes(q.type))return null;
 const label=numeric?(q.type==='price'?'LE JUSTE PRIX':'LE PLUS PROCHE'):'LA RÉPONSE ÉCLAIR';
 return {label,pl:numeric?'NAJBLIŻSZA ODPOWIEDŹ':'NAJSZYBSZA POPRAWNA ODPOWIEDŹ',name:p.name,points:p.gain||0,time:!numeric&&Number.isFinite(r.firstCorrectMs)?(r.firstCorrectMs/1000).toLocaleString('fr-FR',{minimumFractionDigits:1,maximumFractionDigits:1})+' s':'',numeric};
}
function winnerSpotSound(){
 if(demoMode||!audio||audio.state!=='running')return;
 try{[523.25,659.25,783.99].forEach((f,i)=>{const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+i*.065;o.type='sine';o.frequency.value=f;o.connect(v);v.connect(audio.destination);v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(.055,t+.015);v.gain.exponentialRampToValueAtTime(.001,t+.16);o.start(t);o.stop(t+.17)})}catch{}
}
function winnerSpotSync(){
 if(role!=='host'||!room||!motionAllowed(motionPolicy(room))||document.body.classList.contains('player')){winnerSpotReset();return;}
 const data=winnerSpotData(room,current,players.get(room.winner));
 if(!data){winnerSpotReset();return;}
 const roundKey=room.round+':'+room.winner, key=roundKey+':'+room.phase;
 if(key===winnerSpotKey)return;
 clearTimeout(winnerSpotTimer);winnerSpotNode?.remove();winnerSpotNode=null;
 const first=roundKey!==winnerSpotRound;winnerSpotRound=roundKey;winnerSpotKey=key;
 const el=document.createElement('section');el.className='winner-spot '+(room.phase==='open'?'spot-live':'spot-result');el.setAttribute('role','status');
 el.innerHTML='<div class="spot-glow"></div><div class="spot-copy"><div class="spot-label">'+(data.numeric?'🎯':'⚡')+' '+esc(data.label)+'</div><div class="spot-pl">'+esc(data.pl)+'</div><div class="spot-name">'+esc(data.name)+'</div><div class="spot-meta">+'+data.points+' POINTS'+(data.time?' <span>·</span> '+esc(data.time):'')+'</div></div>';
 // Persistent sibling of app: progress broadcasts never restart the animation.
 app.before(el);winnerSpotNode=el;
 if(first&&room.phase==='open')winnerSpotSound();
 if(room.phase==='open')winnerSpotTimer=setTimeout(()=>{if(winnerSpotNode===el){el.remove();winnerSpotNode=null}},2600);
}
