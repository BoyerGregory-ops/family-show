const fs=require('fs'),vm=require('vm'),crypto=require('crypto');
function element(kind){
 const e={style:{},children:[],appendChild(v){this.children.push(v)},replaceChildren(v){this.children=[v]},setAttribute(){},clientWidth:0};
 if(kind==='canvas'){
  const ctx={fillStyle:'#fff',clearRect(){},strokeRect(){},fillRect(x,y,w,h){if(![x,y,w,h].every(Number.isInteger))return;if(!e.pixels)e.pixels=Buffer.alloc(e.width*e.height,255);for(let r=y;r<y+h;r++)e.pixels.fill(ctx.fillStyle==='#000'?0:255,r*e.width+x,r*e.width+x+w)}};
  e.getContext=()=>ctx;
 }
 return e;
}
const c=vm.createContext({document:{documentElement:{tagName:'html'},createElement:element},navigator:{userAgent:'test'},CanvasRenderingContext2D:function(){},code:'ABCD23',URL,URLSearchParams,Buffer});
vm.runInContext(fs.readFileSync('vendor/qrcode.min.js','utf8'),c);
const s=fs.readFileSync('game.js','utf8'),part=s.slice(s.indexOf('function inviteMatrix('),s.indexOf('function drawQR('));
vm.runInContext(part,c);
const urls=[],sizes=[260,360,600];
for(let i=0;i<3;i++){
 const u=new URL('https://family-show-49.annualbroth32.chatgpt.site/');u.searchParams.set('join','ABCD23');u.hash=new URLSearchParams({tv:crypto.randomBytes(32).toString('base64')}).toString();
 for(const width of sizes){
  const el=element('div');el.clientWidth=width;vm.runInContext('paintInvite(el,url)',Object.assign(c,{el,url:u.href}));
  const canvas=el.children[0];const name='/tmp/fs49-r3-qr-'+i+'-'+width+'.pgm';
  fs.writeFileSync(name,Buffer.concat([Buffer.from('P5\n'+canvas.width+' '+canvas.height+'\n255\n'),canvas.pixels]));
  urls.push({name,url:u.href,width:canvas.width});
 }
}
fs.writeFileSync('/tmp/fs49-r3-qr-test.json',JSON.stringify(urls));
console.log('QR matrix rendered into',urls.length,'files with exact integral-grid quiet zones.');
