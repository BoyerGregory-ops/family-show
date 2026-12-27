const fs=require('node:fs'),vm=require('node:vm');
const mem=new Map(), dummy={innerHTML:'',classList:{add(){},remove(){},toggle(){}},querySelector(){return null},querySelectorAll(){return []},insertAdjacentHTML(){},style:{}};
const c=vm.createContext({console,window:{addEventListener(){}},document:{getElementById:id=>id==='app'?dummy:null,body:dummy,querySelectorAll:()=>[]},localStorage:{getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)},setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},crypto:require('node:crypto').webcrypto,navigator:{},performance,URLSearchParams,URL});
for(const f of ['questions.js','questions-extra.js','humour.js','cinema.js','show.js','rhythm.js','spotlight.js','route.js','game.js','mission.js','relay.js','stage.js','duos.js','edition.js','photo-manifest.js','bank49.js','smart.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const found=vm.runInContext(`
(()=>{let norm=s=>' '+String(s??'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' ';return BANK.filter(q=>q.type==='quiz'&&q.cat!=='price'&&q.opts[q.correct]?.[0]).flatMap(q=>[0,1].flatMap(i=>{let prompt=i?q.pl:q.fr,answer=q.opts[q.correct][i];return answer?.length>=3&&norm(prompt).includes(norm(answer))?[{cat:q.cat,lang:i?'pl':'fr',prompt,answer}]:[]}))})()
`,c);
console.log(JSON.stringify(found,null,2));if(found.length)process.exitCode=1;else console.log("PASS : aucune réponse identique dans la question FR/PL (QCM).")
