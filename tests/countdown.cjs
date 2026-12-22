// node tests/countdown.cjs — vérifie les délais sans attendre ni appeler Supabase.
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const src=fs.readFileSync(require.resolve('../cinema.js'),'utf8');
for(const [round,seconds] of [[1,5],[2,3],[10,3]]){
 let now=1000,task,opened=0,display={};
 const ctx={room:{round},role:'host',Date:{now:()=>now},matchMedia:()=>({matches:true}),
   $:()=>display,publish(){assert.equal(ctx.room.phase,'ready');assert.equal(ctx.room.deadline,0)},
   scheduleAuto(phase,ms,fn){assert.equal(phase,'ready');task={ms,fn}}};
 vm.runInNewContext(src,ctx);
 ctx.startCountdown(()=>opened++);
 assert.equal(task.ms,seconds*1000);
 for(let i=seconds;i>0;i--){
  ctx.updateCountdown(ctx.room);
  assert.equal(display.textContent,String(i));
  assert.equal(opened,0);now+=1000;
 }
 task.fn();assert.equal(opened,1);
 ctx.startCountdown(()=>opened++);
 ctx.room={round,phase:'ready'};now+=seconds*1000;task.fn();
 assert.equal(opened,1);
}
console.log('Décompte et annulation validés');

