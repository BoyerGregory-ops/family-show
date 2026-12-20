const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
 await context.route('https://**',route=>route.abort());
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8765/');
 await page.waitForFunction(()=>typeof initializeGame==='function'&&document.querySelector('#app h1'));
 assert.equal(await page.locator('#app h1').count(),1);
 const result=await page.evaluate(()=>{
 const check=(v,m)=>{if(!v)throw Error(m)};
 let completed=[],sent=0;
 const conn=(p)=>({peer:p,open:true,send(msg){sent++;this.last=msg},close(){this.open=false}});
 function join25(){role='host';local=false;players.clear();room={phase:'lobby',round:0,total:1,mode:'mix',winner:null,seconds:30,duel:[]};let cs=[];for(let i=0;i<25;i++){let c=conn('p'+i);hostMessage(c.peer,{type:'join',name:'Player '+i,identity:'player-ident-'+i,token:'token-secret-'+i},c);cs.push(c)}check(players.size===25,'25 participants');return cs}
 let cs=join25();
 let c=conn('dupe');hostMessage(c.peer,{type:'join',name:'player 0',identity:'duplicate-ident',token:'duplicate-token'},c);check(players.size===25&&c.last.type==='error','duplicate name rejected');
 c=conn('impostor');hostMessage(c.peer,{type:'join',name:'Player 0',identity:'player-ident-0',token:'impostor-token'},c);check(c.last.type==='error'&&players.get('player-ident-0').conn===cs[0],'token protection');
 let old=cs[0];c=conn('newpeer');players.get('player-ident-0').score=42;hostMessage(c.peer,{type:'join',name:'Player 0',identity:'player-ident-0',token:'token-secret-0'},c);check(!old.open&&players.size===25&&players.get('player-ident-0').score===42,'reconnect preserves score');cs[0]=c;
 assignTeams(3);let counts=teamRank(scores()).map(x=>x.count);check(Math.max(...counts)-Math.min(...counts)<=1,'balanced assignment');
 for(let p of players.values())p.score=100;check(teamRank(scores()).every(t=>t.average===100),'average fair');
 cinemaEnabled=false;voiceEnabled=false;humourEnabled=false;let timing=performance.now();current={type:'quiz',cat:'general',fr:'Test',pl:'Test',opts:[['A','A'],['B','B'],['C','C'],['D','D']],correct:0,level:'medium'};room.total=1;resetRound();openRound();check(room.activeIds.length===25,'25 eligible');
 // Stale answer rejected, real answers accepted, duplicate rejected.
 hostMessage(cs[0].peer,{type:'answer',index:0,round:0},cs[0]);check(!players.get('player-ident-0').answered,'stale ignored');
 hostMessage(cs[0].peer,{type:'answer',index:0,round:1},cs[0]);let gain=players.get('player-ident-0').gain;hostMessage(cs[0].peer,{type:'answer',index:0,round:1},cs[0]);check(players.get('player-ident-0').gain===gain,'duplicate answer ignored');
 for(let i=1;i<25;i++)hostMessage(cs[i].peer,{type:'answer',index:0,round:1},cs[i]);check(room.phase==='reveal','automatic reveal');check(room.winner==='player-ident-0','fastest winner');check(players.get('player-ident-0').score===200,'score persisted');check(JSON.parse(localStorage.getItem('family-last-result')).players.length===25,'local archive');
 let elapsed=performance.now()-timing;clearTimeout(autoTimer);clearTimeout(deadlineTimer);
 for(let type of ['tf','photo','music','duel','estimate','price']){room.phase='lobby';room.round=0;current={type,cat:type==='duel'?'general':type,fr:'Test',pl:'Test',opts:[['A','A'],['B','B']],correct:0,value:100,level:'medium'};resetRound();/* Synthetic scoring fixture has no media. test-audio.cjs covers the audio gate. */if(type==="music")beginRound();else openRound();let active=room.activeIds;for(let pid of active){let cx=players.get(pid).conn;hostMessage(cx.peer,['estimate','price'].includes(type)?{type:'estimate',value:100,round:1}:{type:'answer',index:0,round:1},cx)}check(room.phase==='reveal',type+' reveal');clearTimeout(autoTimer);clearTimeout(deadlineTimer);completed.push(type)}
 // Actual mission engine, all six stories, all three difficulties, competition and cooperation.
 let runs=0,stages=0;for(let key of Object.keys(MISSIONS)){for(let level of ['easy','normal','hard']){room={phase:'lobby',round:0,total:1,mode:'escape',winner:null,seconds:30,duel:[]};renderHost();$('mission-id').value=key;$('mission-level').value=level;$('team-count').value=level==='easy'?'0':'3';$('mission-minutes').value='15';assignTeams(Number($('team-count').value));startEscape();check(room.escape.key===key,'mission selection');let groups=room.escape.groups;for(let g of groups){let p=g.members[0];check(g.puzzles.length===(level==='easy'?4:level==='normal'?6:8),'difficulty');let clues=new Set();for(let member of g.members){let state=stateFor(member);check(!('code' in state)&&!('puzzles' in state),'secret not in player payload');for(let c of state.clues)clues.add(c.n)}check(clues.size===g.puzzles[0].parts.length,'distributed clue coverage');for(let i=0;i<g.puzzles.length;i++){let q=g.puzzles[i];players.get(p).lastEscapeTry=0;escapeMessage(p,{type:'escapeHint',stage:i+1});check(g.hints===1,'hint progression');escapeMessage(p,{type:'escapeSolve',stage:i+1,code:'99999999'});check(g.stage===i,'wrong code blocked');players.get(p).lastEscapeTry=0;escapeMessage(p,{type:'escapeSolve',stage:i+1,code:q.code});check(g.stage===i+1,'correct code advances');stages++}check(g.finishedAt,'group finish')}check(room.phase==='end','mission end');runs++;stopEscape()}}
 check(runs===18,'18 scenarios');return {completed,simulatedPlayers:25,elapsedMs:Math.round(elapsed),messages:sent,runs,stages};
 });
 console.log(JSON.stringify(result));
 assert.deepEqual(errors,[],'browser errors');
 await page.evaluate(()=>home());await page.setViewportSize({width:390,height:844});await page.locator('button').filter({hasText:'Rejoindre une partie'}).click();assert.equal(await page.locator('#name').count(),1);
 await page.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration())?.active,{},{timeout:20000});
 console.log('Mobile join UI and service worker registration passed; no browser JS errors.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
