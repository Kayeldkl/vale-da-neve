// Versão com gráficos realistas: mesma história e mesmas regras, outra camada de imagem (src/graphics).
import{buildSync}from'esbuild';import{readFileSync as r,writeFileSync as w,mkdirSync}from'fs';
const t=buildSync({entryPoints:['src/graphics/three-entry.js'],bundle:true,minify:true,format:'iife',globalName:'THREE',write:false,legalComments:'none'}).outputFiles[0].text.replace(/<\/script/g,'<\\/script');
const f=n=>r(`src/${n}.js`,'utf8'),g=n=>r(`src/graphics/${n}.js`,'utf8');
const troca=(s,...P)=>{for(const[a,b]of P){const p=s.split(a);if(p.length!==2)throw Error('trecho não encontrado uma única vez: '+String(a).slice(0,80)+' ('+(p.length-1)+')');s=p.join(b)}return s};
const entre=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error('marca: '+a);return[i,j]};
export function monta(){
 const mat=g('materiais'),k=mat.indexOf('// Que material é cada cor?');
 const core=troca(f('1-core'),['else if(q<.12)geo=G.lo}','else if(q<(LEVE()?.5:.12))geo=G.lo}else if(geo===G.sphH&&LEVE())geo=G.sph;'],["const SAVE='valebrisa-1';","const SAVE='valebrisa-nova';try{if(!localStorage.getItem(SAVE)&&localStorage.getItem('valebrisa-1'))localStorage.setItem(SAVE,localStorage.getItem('valebrisa-1'))}catch{}"],["const VMAT=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:grad});","const VMAT=hdMat();"],["RoundedBoxGeometry(w,h,d,2,","RoundedBoxGeometry(w,h,d,1,"],["new THREE.MeshToonMaterial({color:c,gradientMap:grad,...o})","hdCor(c,o)"]);
 const gfx=troca(f('1b-gfx'),["uAur:{value:.35}};","uAur:{value:.35},uAl:HU.uAl};"],["uniform float uTime,uNight,uAur;uniform vec3 uTop","uniform float uTime,uNight,uAur,uAl;uniform vec3 uTop"],["uNear,uFar,uAur;","uNear,uFar,uAur,uAl;"],["patch(VMAT,false);const GMAT=patch(new THREE.MeshToonMaterial({vertexColors:true,gradientMap:grad}),true);","const GMAT=hdChao();"],
  [` gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }\`}));sky`,` gl_FragColor=vec4(c*mix(1.12,1.,uNight),max(uAl,smoothstep(1.05,1.5,max(c.r,max(c.g,c.b)))));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }\`}));sky`],["gl_FragColor=vec4(c,1.);\n #include <colorspace_fragment>\n }`});\n\n// Brilho","gl_FragColor=vec4(c,max(uAl,.25));\n #include <tonemapping_fragment>\n #include <colorspace_fragment>\n }`});\n\n// Brilho"]);
 let ch=f('2-chars'),town=f('3-town'),pets=f('3c-pets'),main=f('5-main');
 // heroína: roupas e chapéus originais sobre o corpo novo
 {const i=ch.indexOf('function buildNina(L){'),j=ch.indexOf('function buildBolota(L)');let n=ch.slice(i,j);const[a,b]=entre(n,'const head=part(b=>{const Y=0;b.vary=H;','    // chapéu');n=n.slice(0,a)+'const head=part(b=>{const Y=0;cabecaHD(b,L,sk,H,EY);chapeuHD(b,L,O)});\n  '+n.slice(n.indexOf('head.position.y=1.08;'));const e=n.indexOf('head.position.y=1.08;');n=n.slice(0,e)+'CTX=_c;return corpoHD(g,{body,head,sleeve,leg,shoe,hand,sk,L,FUR})}\n';
  n=troca(n,['const body=part(b=>{','const _c=CTX;CTX="gente";const body=part(b=>{b.xf=roupaXF;'],["b.add(G.cyl,sk,0,.76,0,.07,.1,.07);",""],['const K=L.back;','const K=0;'],["if(O==='jardineira'){leg=","const _r=costura(b,O,C);if(_r){sleeve=_r.sleeve||sk;leg=_r.leg||sk;shoe=_r.shoe||shoe;hand=_r.hand||sk}else if(O==='jardineira'){leg='#33507e';shoe='#fff6ea';hand='#ffc94a';casaco(b,C,{deb:'#fff3df',ouro:'#ffd35c',gema:'#8fe3f5',floco:'#4f9fdc',lenco:'#ffcf3f'})}else if(0){leg="],["if(O==='inverno'){b.add","if(O==='inverno'){leg='#5b4a6d';shoe='#5a3a2e';hand='#ff7f6e';casaco(b,C,{deb:'#fffaf2',ouro:'#ff9ec4',gema:'#ff9ec4',floco:'#ff7f6e'})}else if(0){b.add"]).replaceAll('frust(','frustR(').replace('C=L.outCol&&oi.c?','C=L.outCol&&oi.c?');ch=ch.slice(0,i)+n+ch.slice(j);ch=troca(ch,['const lathe=(pts,seg=18)','const lathe=(pts,seg=48)'])}
 // vila: castelo, calçamento da praça e trilhas de pedra
 {const[i,j]=entre(town,'  // castelo e torre\n','  // portais\n');town=town.slice(0,i)+'  casteloHD(w,b,sol);\n'+town.slice(j)}
 town=troca(town,['dist2(n,G2.act.pos)<52','dist2(n,G2.act.pos)<(LEVE()?34:52)'],['m.scale.setScalar(1.08);g.add(m)','m.scale.setScalar(1.24);m.traverse(q=>{if(q.isMesh)q.castShadow=q===m.P?.body||q===m.P?.head});g.add(m)'],["for(let i=0;i<70;i++){const a=i*2.4,d=2.8+Math.sqrt(i)*1.12;b.box(['#a5c4e6','#e2effb','#b9b8e4'][i%3],Math.sin(a)*d,.02,Math.cos(a)*d,1.1,.06,.8,a)}","for(let i=0;i<44;i++){const a=i/44*TAU;b.com(TP.pedra,()=>b.add(rbox(1.7,.16,.42),i%2?'#c3cad9':'#aeb7ca',Math.sin(a)*12.1,.03,Math.cos(a)*12.1,1,1,1,0,a))}"],
  ["pg.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));","pg.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));{const tp=[];for(let i=0;i<pp.count;i++){const x=pp.getX(i),z=pp.getZ(i),q=Math.hypot(x,z);tp.push(q<12?1:q>92?0:clamp((2.7-pathD(x,z))/1.5,0,.85))}pg.setAttribute('tp',new THREE.Float32BufferAttribute(tp,1))}"]);
 // bichos: os enfeites originais servem na anatomia nova
 let feras=g('feras');{const a=pets.indexOf('const[hx,hy,hz,r]=hd'),e=pets.indexOf('\n  if(id===',a);let acc=pets.slice(a,e).replace('A=o.acc','A=o.acc').replace(/\}\)\);\s*$/,'');feras=feras.replace('@ACC@',()=>acc.replace('const[hx,hy,hz,r]=hd,[ny,nz,nr]=nk,A=o.acc;','const[hx,hy,hz,r]=hd,[ny,nz,nr]=nk;'));}
 pets=troca(pets,['function buildPet(','function buildPet0('],['if(pet){pet.scale.setScalar(petScale(p));','if(pet){setPet(S.pet);']);ch=troca(ch,['function buildBolota(','function buildBolota0(']);
 main=troca(main,['const D=11.5*por*(1+sep*.05),u=6.4*por+','const D=9.6*por*(1+sep*.06),u=4.9*por+'],['py=ty+10.2*k;pz=tz+8.8*k','py=ty+9.1*k;pz=tz+8.3*k'],["({auto:'automático',leve:'leve',linda:'caprichado'})[o.quality]","({auto:'automático ('+({medio:'Médio',alto:'Alto',ultra:'Ultra'})[nivel()]+')',ultra:'Ultra',alto:'Alto',medio:'Médio'})[o.quality]||'Alto'"],
  ["o.quality={auto:'leve',leve:'linda',linda:'auto'}[o.quality];resize()","o.quality={auto:'ultra',ultra:'alto',alto:'medio',medio:'auto'}[o.quality]||'auto';resize()"],
  ["if(!noPost)noPost=true;else if(autoPR>.75)autoPR=Math.max(.75,autoPR-.25);else noShadow=true;resize();","if(autoN==='alto'){autoN='medio';try{localStorage.setItem('valebrisa-gfx2',autoN)}catch{}}else if(!noPost)noPost=true;else noShadow=true;resize();"],
  ["renderer.shadowMap.enabled=false;renderer.setViewport","const eI=thS.environment=ENV.dia;renderer.shadowMap.enabled=false;renderer.setRenderTarget(null);renderer.setViewport"]);
 const jogo=[g('pbrTextures'),mat.slice(0,k),core,mat.slice(k),gfx,g('imagem'),g('escultura'),ch,g('figuras'),g('penteados'),g('chapelaria'),g('costura'),town,...['3b-missions'].map(f),pets,feras,...['3d-sled','3e-more','3f-life','3g-saber','3h-lore','3i-lar','3j-brincar','3k-amigos','3l-mente','4-dungeon','4b-salas'].map(f),g('cenario'),g('criaturas'),g('pets'),main].join('\n');
 mkdirSync('nova',{recursive:true});
 const pag=r('src/page.html','utf8').replace('@FONT@',()=>r('node_modules/@fontsource/baloo-2/files/baloo-2-latin-800-normal.woff2').toString('base64')).replace('@THREE@',()=>t).replace('@GAME@',()=>troca(jogo,["s=.8+(i*7%5)*.16;tree(b,'snow'","s=(.8+(i*7%5)*.16)*(Math.cos(a)>.5?.36:1);tree(b,'snow'"],["location.hostname.endsWith('.github.io')","location.hostname.endsWith('.github.io')&&!location.pathname.includes('/nova/')"]));
 w('nova/index.html',pag);
 // jogo principal: o mesmo, mas com o progresso de sempre
 const a=pag.indexOf("const SAVE='valebrisa-nova'"),z=pag.indexOf('}catch{}',a)+8;if(a<0||z<a)throw Error('chave do progresso');
 mkdirSync('principal',{recursive:true});w('principal/index.html',pag.slice(0,a)+"const SAVE='valebrisa-1';"+pag.slice(z))}
monta();
