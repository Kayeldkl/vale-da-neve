import{buildSync}from'esbuild';import{readFileSync as r,writeFileSync as w}from'fs';
const t=buildSync({entryPoints:['src/three-entry.js'],bundle:true,minify:true,format:'iife',globalName:'THREE',write:false,legalComments:'none'}).outputFiles[0].text.replace(/<\/script/g,'<\\/script');
const g=['1-core','1b-gfx','2-chars','3-town','3b-missions','3c-pets','3d-sled','3e-more','3f-life','3g-saber','3h-lore','3i-lar','3j-brincar','3k-amigos','3l-mente','4-dungeon','4b-salas','5-main'].map(f=>r(`src/${f}.js`,'utf8')).join('\n');
w('index.html',r('src/page.html','utf8').replace('@FONT@',()=>r('node_modules/@fontsource/baloo-2/files/baloo-2-latin-800-normal.woff2').toString('base64')).replace('@THREE@',()=>t).replace('@GAME@',()=>g));
