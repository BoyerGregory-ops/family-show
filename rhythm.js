
let progressTimer=0,clockTimer=0,clockOffset=null,clockSamples=[],fallbackOffset=null;
function nameKey(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ')}
function roomIdentity(c){try{let k='family-player-'+c,v=localStorage.getItem(k);if(!v){v=id();localStorage.setItem(k,v)}return v}catch{return id()}}
function saveName(c,n){try{localStorage.setItem('family-name-'+c,n)}catch{}}
function storedName(c){try{return localStorage.getItem('family-name-'+c)||''}catch{return ''}}
function kickList(ps){return '<details><summary>Gérer les inscriptions / Zarządzaj graczami</summary>'+ps.map(p=>'<div class="score"><span>'+esc(p.name)+'</span><button class="secondary" data-key="'+esc(p.id)+'" onclick="removeLobbyPlayer(this.dataset.key)">Retirer / Usuń</button></div>').join('')+'</details>'}
function removeLobbyPlayer(key){if(room?.phase!=='lobby')return;let p=players.get(key);if(!p||!confirm('Retirer '+p.name+' ?'))return;sendTo(key,{type:'error',message:'Inscription retirée / Usunięto gracza'});players.delete(key);roomProfiles.delete(key);p.conn?.close();publish()}
function resetClock(){clearInterval(clockTimer);clockTimer=0;clockOffset=null;clockSamples=[];fallbackOffset=null;}
function startClock(){clearInterval(clockTimer);const ping=()=>{if(role==='player')sendTo('host',{type:'clockPing',t:performance.now()})};ping();clockTimer=setInterval(ping,3000);}
function acceptClock(m){const t=performance.now(),rtt=t-m.t;if(!Number.isFinite(rtt)||rtt<0||rtt>15000||!Number.isFinite(m.hostNow))return;clockSamples.push({rtt,offset:m.hostNow-(m.t+t)/2});clockSamples=clockSamples.slice(-8);clockOffset=[...clockSamples].sort((a,b)=>a.rtt-b.rtt)[0].offset;tick();}
function updateClockFallback(hostNow){if(Number.isFinite(hostNow))fallbackOffset=hostNow-performance.now();}
function hostClock(){return clockOffset!==null?performance.now()+clockOffset:fallbackOffset!==null?performance.now()+fallbackOffset:Date.now();}
function roundEligible(pid){return allowed(pid)&&(!room.activeIds||room.activeIds.includes(pid));}
function queueProgress(){if(!progressTimer)progressTimer=setTimeout(()=>{progressTimer=0;if(room?.phase==='open')publish()},140);}
function showCue(type){if(demoMode||!audio||audio.state!=='running')return;try{const notes=type==='go'?[660,990]:[880,660];notes.forEach((f,i)=>{let o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+i*.085;o.frequency.value=f;o.type='sine';o.connect(v);v.connect(audio.destination);v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(.075,t+.012);v.gain.exponentialRampToValueAtTime(.001,t+.11);o.start(t);o.stop(t+.12)})}catch{}}
let playedKeys=new Set();try{playedKeys=new Set(JSON.parse(localStorage.getItem('family-played-v1')||'[]'))}catch{}
function questionKey(q){return q.historyKey||[q.fr,q.photo||'',q.type==='music'?q.opts[q.correct]?.[0]||'':''].join('|').normalize('NFC').toLowerCase();}
function rememberPlayed(q){if(demoMode||!q)return;playedKeys.add(questionKey(q));try{localStorage.setItem('family-played-v1',JSON.stringify([...playedKeys]))}catch{}}
function playedCount(){return playedKeys.size;}
function clearPlayed(){if(!confirm('Réinitialiser les questions déjà jouées sur cet appareil ?'))return;playedKeys.clear();try{localStorage.removeItem('family-played-v1')}catch{}}
function buildDeck(mode,n,canDuel){const unique=[...new Map([...BANK,...customTracks].map(q=>[questionKey(q),q])).values()];const fresh=demoMode?unique:unique.filter(q=>!playedKeys.has(questionKey(q)));const first=deckFromPool(mode,n,canDuel,fresh);if(first.length>=n)return first;const used=new Set(first.map(questionKey));const rest=unique.filter(q=>!used.has(questionKey(q))&&!fresh.includes(q));return first.concat(deckFromPool(mode,n-first.length,canDuel,rest));}
function startRoundWatch(){setInterval(()=>{if(role==='host'&&room?.phase==='open'&&!room.escape&&allAnswered())reveal()},500);}

