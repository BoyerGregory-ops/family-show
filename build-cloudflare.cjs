// Build only the public Family Show 4.9 frontend for Cloudflare Pages.
// No credentials, source tests, private tracks or development artifacts are copied.
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const out = path.join(root, 'dist');
const files = [
  'index.html','recuperation.html','recuperation.js',
  'family-icon.svg','manifest.webmanifest','service-worker.js',
  'questions.js','questions-extra.js','bank49.js','edition.js',
  'game.js','rhythm.js','humour.js','route.js','duos.js',
  'cinema.js','cinema.css','show.js','show.css','stage.js','stage.css',
  'spotlight.js','spotlight.css','mission.js','mission.css','relay.js'
];
fs.mkdirSync(out, { recursive: true });
for (const name of files) fs.copyFileSync(path.join(root,name),path.join(out,name));
const photos = ['cat.jpg','astronaut.jpg','camera.jpg','clock.jpg','coffee.jpg','rocket.jpg','space.jpg'];
fs.mkdirSync(path.join(out,'photos'),{recursive:true});
for (const name of photos) fs.copyFileSync(path.join(root,'photos',name),path.join(out,'photos',name));
fs.writeFileSync(path.join(out,'_headers'),'/service-worker.js\n  Cache-Control: no-cache\n/index.html\n  Cache-Control: no-cache\n');
console.log('Family Show 4.9: '+(files.length+photos.length)+' fichiers du jeu prêts dans dist/');
