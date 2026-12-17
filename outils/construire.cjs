// Copie le site dans public/ (sans les fichiers techniques) et écrit version.json pour la mise à jour automatique.
const fs = require('fs'), path = require('path');
const exclus = new Set(['public', 'node_modules', 'api', 'outils', '.git', '.vercel', 'package.json', 'package-lock.json', 'vercel.json', 'README.md', '.gitignore']);
fs.rmSync('public', { recursive: true, force: true }); fs.mkdirSync('public');
for (const n of fs.readdirSync('.')) if (!exclus.has(n) && !n.startsWith('.')) fs.cpSync(n, path.join('public', n), { recursive: true });
fs.writeFileSync('public/version.json', JSON.stringify({ v: process.env.VERCEL_GIT_COMMIT_SHA || String(Date.now()) }));
console.log('Site copié dans public/ :', fs.readdirSync('public').join(', '));
