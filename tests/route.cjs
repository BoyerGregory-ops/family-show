// node tests/route.cjs
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const src=fs.readFileSync(require.resolve('../route.js'),'utf8');
const memory=new Map(),seen=new Set();
for(let i=0;i<4;i++){
 const app=vm.runInNewContext(src+'\nroadQuiz',{
  room:{round:1},shuffle:a=>a,prepared:q=>q,
  localStorage:{getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,String(v))}
 });
 const deck=app.deck();
 assert.equal(deck.length,40);
 for(const q of deck){
  assert.equal(q.series,i%3);
  assert(q.source&&q.fr&&q.opts[q.correct]?.[0]);
  assert.equal(new Set(q.opts.map(pair=>pair[0])).size,3);
  if(i<3)assert(!seen.has(q.fr),q.fr);
  seen.add(q.fr);
 }
 app.opened(deck[0]);
}
assert.equal(seen.size,120);
console.log('120 questions uniques, rotation et persistance validées');
