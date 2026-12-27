// Build only the public Family Show 5.0 frontend for Cloudflare Pages.
// No credentials, source tests, private tracks or development artifacts are copied.
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const out = path.join(root, 'dist');
const files = [
  'index.html','recuperation.html','recuperation.js',
  'family-icon.svg','manifest.webmanifest','service-worker.js',
  'questions.js','questions-extra.js','bank49.js','edition.js',
  'photo-manifest.js','game.js','rhythm.js','humour.js','route.js','duos.js',
  'cinema.js','cinema.css','show.js','show.css','stage.js','stage.css',
  'spotlight.js','spotlight.css','mission.js','mission.css','relay.js','smart.js'
];
fs.mkdirSync(out, { recursive: true });
for (const name of files) fs.copyFileSync(path.join(root,name),path.join(out,name));
fs.mkdirSync(path.join(out,'motion'),{recursive:true});
for(const name of ['intro.mp4','transition.mp4','final.mp4','opening.mp3'])if(fs.existsSync(path.join(root,'motion',name)))fs.copyFileSync(path.join(root,'motion',name),path.join(out,'motion',name));
const photos = ['cat.jpg','astronaut.jpg','camera.jpg','clock.jpg','coffee.jpg','rocket.jpg','space.jpg',...fs.readdirSync(path.join(root,'photos')).filter(f=>/^mystery-[a-z0-9-]+\.jpg$/.test(f))];
fs.mkdirSync(path.join(out,'photos'),{recursive:true});
for (const name of photos) fs.copyFileSync(path.join(root,'photos',name),path.join(out,'photos',name));
fs.mkdirSync(path.join(out,'vendor'),{recursive:true});for(const name of ['qrcode.min.js','nacl-fast.min.js','supabase.js','peerjs.min.js','LICENSES.txt'])if(fs.existsSync(path.join(root,'vendor',name)))fs.copyFileSync(path.join(root,'vendor',name),path.join(out,'vendor',name));
const sw=fs.readFileSync(path.join(root,'service-worker.js'),'utf8').replace('const MYSTERY_ASSETS=[];', 'const MYSTERY_ASSETS='+JSON.stringify(photos.filter(f=>f.startsWith('mystery-')).map(f=>'./photos/'+f))+';');fs.writeFileSync(path.join(out,'service-worker.js'),sw);
fs.writeFileSync(path.join(out,'_headers'),'/service-worker.js\n  Cache-Control: no-cache\n/index.html\n  Cache-Control: no-cache\n');
console.log('Family Show 5.0: '+(files.length+photos.length)+' fichiers du jeu prêts dans dist/');

