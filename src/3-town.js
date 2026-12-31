// ───────── O Vale da Neve (mapa aberto) ─────────
const DG={ // entradas das fases
 forest:{n:'Bosque Congelado',x:-70,z:-14,c:'#3f8fcf',sky:'#c5e2ee',d:'Portões trançados, labirintos de geada e cogumelos azuis que fazem pular bem alto.',boss:'Dom Cogumelão'},
 cave:{n:'Gruta dos Cristais de Gelo',x:-50,z:-62,c:'#8f6be0',sky:'#241c46',d:'Está escuro lá dentro! Cristais cantam músicas e o chão guarda segredos.',boss:'Dona Toupeira'},
 clouds:{n:'Ilhas da Nevasca',x:4,z:74,c:'#3fa3c9',sky:'#ffd9e4',d:'Plataformas no céu. Segure o pulo para planar com a sombrinha.',boss:'Trovoada'},
 factory:{n:'Oficina do Inverno',x:72,z:18,c:'#7468c8',sky:'#ffe3b0',d:'Esteiras malucas, peças coloridas e bolas que rolam sem parar.',boss:'Urso de Corda'},
 snow:{n:'Pico Escorregadio',x:58,z:-60,c:'#4d8df0',sky:'#cfe8f7',d:'O lugar mais liso do Vale! Patine e fuja das bolas de neve.',boss:'Pinguim Ranzinza'},
 castle:{n:'Torre de Gelo do Resmungo',x:0,z:-40,c:'#2f58a0',sky:'#3a2a5c',d:'O último desafio, com um pouco de tudo. Leve as cinco lanternas.',boss:'Rei Resmungo'},
 farol:{n:'Farol Esquecido',x:58,z:58,c:'#6f7ab8',sky:'#4a5688',d:'Espelhos de luz, blocos de gelo e luzinhas perdidas. É aqui que a sexta lanterna espera.',boss:'A Névoa'},
 mar:{n:'Recife de Cristal',x:-30,z:72,c:'#1f9fb4',sky:'#7fe0ea',d:'Um recife colorido debaixo do gelo! Conchas com memória, marés que sobem e cardumes para contar.',boss:'Maestro Polvilho'},
 tempo:{n:'Relógio das Quatro Estações',x:-72,z:46,c:'#d9704a',sky:'#ffe6c4',d:'Um jardim dentro de um relógio gigante! Marque as horas, troque a estação do ano e fuja dos pêndulos.',boss:'Cuco Atrasildo'}};
const DORDER=['forest','factory','cave','clouds','snow','castle'];
const LAKE={x:-38,z:34,r:11.5},EDGE=99;
const FLATS=[[0,0,34],[0,-42,17],[LAKE.x,LAKE.z,15],[38,-14,11],[26,28,9],[12,36,6],[-55,17,13],[70,-15,12],[-17,-33,5],...Object.values(DG).map(d=>[d.x,d.z,9])];
// pátios de brincadeira: lugares planos, sem árvore nem enfeite, onde as missões acontecem
const PATIOS=[[43,-2],[-3,61],[-57,-10],[-40,-19],[-59,39],[-38,3],[-2,-71],[6,44],[67,9],[15,-34],[16,75],[46,-60],[27,-55],[24,37],[-72,25],[-19,73]];
const noPatio=(x,z,r)=>PATIOS.some(p=>Math.hypot(x-p[0],z-p[1])<r),tapaPatio=(x,z)=>noPatio(x,z,8.2)||PATIOS.some(p=>Math.abs(x-p[0])<5.5&&z>p[1]&&z<p[1]+15);
function terrain(x,z){let h=2.6*Math.sin(x*.066+1)*Math.cos(z*.058)+1.5*Math.sin(x*.12+z*.1)+1.4;h=Math.max(0,h);for(const f of FLATS){const d=Math.hypot(x-f[0],z-f[1]);if(d<f[2]+15)h*=smooth((d-f[2])/15)}
  const dl=Math.hypot(x-LAKE.x,z-LAKE.z);const r=Math.hypot(x,z);if(r>94){h=lerp(h,-3,smooth((r-94)/14))}return h}
const PATHS=[...Object.entries(DG).map(([k,d])=>[0,0,d.x,d.z]),[0,0,LAKE.x+9,LAKE.z-7],[0,0,38,-14],[0,0,26,28],[0,0,12,36],[0,0,-52,21],[0,0,67,-7],[0,0,-17,-29]];
function pathD(x,z){let m=99;for(const p of PATHS){const l=p[2]*p[2]+p[3]*p[3],t=clamp((x*p[2]+z*p[3])/l,0,1),w=Math.sin(t*9)*2.2*Math.sin(t*Math.PI),n=Math.sqrt(l);m=Math.min(m,Math.hypot(x-p[2]*t-w*p[3]/n,z-p[3]*t+w*p[2]/n))}return m}
function biome(x,z){let b='campo',m=36;for(const k of['forest','cave','clouds','factory','snow']){const d=Math.hypot(x-DG[k].x,z-DG[k].z);if(d<m){m=d;b=k}}return b}
const BCOL={campo:'#eef6fd',forest:'#d3e9ec',cave:'#c4cdf0',clouds:'#dbe6fb',factory:'#e5dff6',snow:'#ffffff'};
function onLake(x,z){return Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r}
function groundColor(x,z,out){const r=Math.hypot(x,z);out.set(BCOL.campo);for(const k of['forest','cave','clouds','factory','snow']){const d=Math.hypot(x-DG[k].x,z-DG[k].z);if(d<42)out.lerp(COL.set(BCOL[k]),smooth((42-d)/14))}
  const n=Math.sin(x*1.7)*Math.cos(z*1.9)*.5+.5;out.multiplyScalar(.95+n*.08);if(r>92)out.lerp(COL.set('#a9d8f0'),smooth((r-92)/4));const p=pathD(x,z);if(p<2.6||r<13)out.lerp(COL.set('#bcd3ec'),r<13?1:smooth((2.6-p)/1));return out}

const SHOPS=[{k:'roupas',n:'Ateliê da Amora',x:-17,z:-11,w:'#ffd9d2',r:'#ff7f6e'},{k:'cabelo',n:'Salão Cachinhos',x:17,z:-11,w:'#e4d8ff',r:'#8f6be0'},{k:'bolota',n:'Chapelaria do Floco',x:-21,z:7,w:'#fff0c8',r:'#4d8df0'},{k:'bichos',n:'Bichos e Montarias',x:21,z:7,w:'#d3f3e4',r:'#2fa8a0'}];
const NPCS=[
 {id:'iris',n:'Prefeita Íris',x:4,z:-7,L:{skin:4,hair:'coques',hairCol:'#17131c',outfit:'inverno',outCol:'#8f6be0',hat:'tiara',back:'nada',face:'oculos'}},
 {id:'amora',n:'Dona Amora',x:-11,z:14,L:{skin:1,hair:'curto',hairCol:'#eef0f7',outfit:'inverno',outCol:'#ff7f6e',hat:'gorro',back:'nada',face:'nada'}},
 {id:'bento',n:'Seu Bento',x:-28,z:25,L:{skin:5,hair:'curto',hairCol:'#eef0f7',outfit:'jardineira',outCol:'#4d8df0',hat:'gorro',back:'nada',face:'nada'}},
 {id:'teo',n:'Téo',x:14,z:-24,L:{skin:2,hair:'afro',hairCol:'#3b2219',outfit:'jardineira',outCol:'#2fa8a0',hat:'abafador',back:'mochila',face:'sardas'}},
 {id:'lila',n:'Lila',x:22,z:23,L:{skin:3,hair:'rabo',hairCol:'#e87fb0',outfit:'bailarina',outCol:'#8fc9ee',hat:'abafador',back:'nada',face:'nada'}},
 {id:'zeca',n:'Zeca Vento',x:9,z:35,L:{skin:0,hair:'curto',hairCol:'#c98a3c',outfit:'inverno',outCol:'#33507e',hat:'gorro',back:'nada',face:'oculos'}},
 {id:'sol',n:'Sol',x:33,z:-9,L:{skin:4,hair:'tranca',hairCol:'#17131c',outfit:'inverno',outCol:'#ffc145',hat:'abafador',back:'balao',face:'estrela'}}];
const QUESTS={
 amora:{t:'Morangos para a torta',g:5,r:40,ask:'Quero fazer uma torta enorme, mas meus morangos rolaram pela cidade. Você acha 5 para mim?',go:'Procure perto da praça. Eles são grandões e vermelhos!',ok:'Que cheirinho bom! Obrigada, meu bem. Tome uns brilhos.'},
 bento:{t:'Pescar 3 peixes',g:3,r:40,ask:'Embaixo do gelo está cheio de peixes, mas meus braços cansaram. Pesca 3 para eu desenhar e depois soltar?',go:'Vá até o buraco no gelo, no lago aqui do lado. Dá para patinar!',ok:'Olha que belezas! Já desenhei todos e soltei na água.'},
 teo:{t:'As 3 ovelhinhas perdidas',g:3,r:60,ask:'Minhas 3 ovelhas fugiram pelos campos! Chegue perto que elas voltam para casa.',go:'Elas gostam de lugar aberto, longe da praça. O mapa mostra onde.',ok:'Voltaram todas! Você leva jeito com bichos.'},
 lila:{t:'Dançar no palco',g:1,r:40,ask:'Você dança? Acerte pelo menos 25 passos no palco e vire a estrela do dia!',go:'O palco está aqui do lado. Siga as setas!',ok:'Que ritmo! A plateia adorou.'},
 zeca:{t:'Corrida dos aros',g:1,r:50,ask:'Aposto que você não passa por todos os aros em menos de 75 segundos!',go:'Comece na bandeira aqui do lado. Uma montaria ajuda muito.',ok:'Uau, você voa! Aposta perdida, brilhos ganhos.'}};
const qs=id=>S.quests[id]||0; // 0 nova, 'on' com contagem em S.quests[id+'#'], 'done'
const qn=id=>S.quests[id+'#']||0;
function qAdd(id){if(S.quests[id]!=='on'||qn(id)>=QUESTS[id].g)return;const n=S.quests[id+'#']=Math.min(QUESTS[id].g,qn(id)+1);UI.toast(QUESTS[id].t+': '+n+' de '+QUESTS[id].g+(n>=QUESTS[id].g?'. Volte e conte a novidade!':''));Snd.fx('ok');save()}

function face(b,x,y,z,s){[1,-1].forEach(q=>{b.add(G.sph,DARK,x+.13*s*q,y,z,.035*s,.05*s,.02*s)})}
function buildSheep(){const g=part(b=>{for(let i=0;i<9;i++){const a=i/9*TAU;b.add(G.lo,'#fffaf0',Math.sin(a)*.24,.48+(i%3)*.08,Math.cos(a)*.34,.22)}b.add(G.sph,'#fffaf0',0,.55,0,.33);b.add(G.sph,'#5b4a5e',0,.62,.55,.15,.17,.16);[1,-1].forEach(s=>{b.add(G.sph,'#5b4a5e',.17*s,.66,.5,.09,.04,.05);b.add(G.sph,'#ffffff',.06*s,.67,.69,.028);[.2,-.2].forEach(z=>b.add(G.cyl,'#5b4a5e',.14*s,.14,z,.05,.28,.05))})});return g}
function tree(b,k,x,y,z,s,r){const q=(...a)=>b.add(...a);
  if(k==='snow'){q(G.hex,'#8a6247',x,y+.4*s,z,.16*s,.8*s,.16*s);[0,1,2].forEach(i=>{q(G.cone5,'#5d9d8f',x,y+(1.05+i*.62)*s,z,(1-i*.24)*s,1.05*s,(1-i*.24)*s,0,i);q(G.cone5,'#ffffff',x,y+(1.24+i*.62)*s,z,(.72-i*.19)*s,.72*s,(.72-i*.19)*s,0,i)})}
  else if(k==='cave'){for(let i=0;i<4;i++)q(G.oct,['#b98cf0','#8fd9f0','#e3c7ff','#9f7be8'][i],x+Math.sin(i*2.1)*.45*s,y+(.5+i%2*.35)*s,z+Math.cos(i*2.1)*.45*s,.3*s,(.8+i%2*.6)*s,.3*s,.25*Math.cos(i*2.1),0,-.25*Math.sin(i*2.1))}
  else if(k==='forest'&&r<.45){q(frust(.28,.4,1.6,10),'#fff3d6',x,y+.8*s,z,s);q(G.half,r<.2?'#4f9fdc':'#8a8be0',x,y+1.45*s,z,1.25*s,.95*s,1.25*s);for(let i=0;i<6;i++){const a=i/6*TAU+r*9;q(G.sph,'#ffffff',x+Math.sin(a)*.9*s,y+2.02*s,z+Math.cos(a)*.9*s,.17*s,.12*s,.17*s)}}
  else if(k==='factory'&&r<.6){const c=['#ff7f6e','#4d8df0','#ffd35c','#53c483'];const n=1+Math.floor(r*4);for(let i=0;i<=n;i++)b.box(c[(i+Math.floor(r*20))%4],x,y+(.45+i*.86)*s,z,.9*s,.85*s,.9*s,i*.4+r)}
  else{const lf=k==='clouds'?['#c3cdf7','#ffffff','#a9b9f0']:k==='forest'?['#8fcfce','#ffffff','#78b9c0']:['#a9d8dc','#ffffff','#8fc7d4'];if(r<.72)return tree(b,'snow',x,y,z,s,r);q(G.hex,'#8a6247',x,y+.6*s,z,.17*s,1.2*s,.17*s);q(G.lo,lf[0],x,y+1.75*s,z,1*s,.95*s,1*s,0,r*6);q(G.lo,lf[1],x+.5*s,y+2.15*s,z+.2*s,.66*s,.62*s,.66*s,0,r*3);q(G.lo,lf[2],x-.5*s,y+2*s,z-.15*s,.62*s)}}

let TOWN=null,mapImg=null;
function buildTown(){const w={type:'town',solids:[],targets:[],acts:[],ground:terrain,group:new Group(),t:0,sky:'#a9e0ee',music:'town'},b=new Batch(),r=RNG(2026),sol=w.solids,g=w.group;
  // terreno
  const N=192,R=112,pg=new THREE.PlaneGeometry(R*2,R*2,N,N);pg.rotateX(-Math.PI/2);const pp=pg.attributes.position,cc=[],c=new Color();for(let i=0;i<pp.count;i++){const x=pp.getX(i),z=pp.getZ(i);pp.setY(i,terrain(x,z));groundColor(x,z,c);cc.push(c.r,c.g,c.b)}
  pg.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));pg.computeVertexNormals();const gm=new Mesh(pg,GMAT);gm.receiveShadow=true;g.add(gm);
  const sea=mk(new THREE.CircleGeometry(400,40),bas('#5fa9d8'));sea.rotation.x=-Math.PI/2;sea.position.y=-1.1;sea.castShadow=false;g.add(sea);
  const foam=mk(new THREE.RingGeometry(100.5,103,80),bas('#dff8fb',{transparent:true,opacity:.65}));foam.rotation.x=-Math.PI/2;foam.position.y=-1.04;foam.castShadow=false;g.add(foam);w.foam=foam;
  const lk=mk(new THREE.CircleGeometry(LAKE.r,48),ICEM);lk.rotation.x=-Math.PI/2;lk.position.set(LAKE.x,.035,LAKE.z);const lr=r;for(let i=0;i<16;i++)b.add(G.box,'#d9f4ff',LAKE.x+lr.range(-7,7),.045,LAKE.z+lr.range(-7,7),lr.range(1,3.4),.012,.06,0,lr()*3);for(let i=0;i<30;i++){const a=i/30*TAU;if(i%8)b.add(G.lo,'#ffffff',LAKE.x+Math.sin(a)*(LAKE.r+.3),.05,LAKE.z+Math.cos(a)*(LAKE.r+.3),.75,.32,.6)};lk.castShadow=false;g.add(lk);
  // calçamento da praça
  for(let i=0;i<70;i++){const a=i*2.4,d=2.8+Math.sqrt(i)*1.12;b.box(['#a5c4e6','#e2effb','#b9b8e4'][i%3],Math.sin(a)*d,.02,Math.cos(a)*d,1.1,.06,.8,a)}
  // Farol das Lanternas
  pracaChao(b);lanternaria(b);canteiros(b,sol);
  w.lamps={};['forest','factory','cave','clouds','snow'].forEach((k,i)=>{const a=i/5*TAU,x=Math.sin(a)*2,z=Math.cos(a)*2;
    const l=mk(G.sph,bas('#77708c').clone(),x,4.45,z,[.27,.33,.27]);l.castShadow=false;g.add(l);w.lamps[k]=l});
  for(let i=0;i<9;i++){const a=i/8*TAU,k=i===8?0:1;b.add(G.oct,['#8fdcf5','#d5f3ff','#b7a9f5'][i%3],Math.sin(a)*.85*k,6.2+(k?i%2*.4:1.1),Math.cos(a)*.85*k,.5,k?1.35:2.1,.5,.45*Math.cos(a)*k,0,-.45*Math.sin(a)*k)};sol.push({x:0,y:.35,z:0,hx:2.5,hy:.35,hz:2.5},{x:0,y:3,z:0,hx:.55,hy:3,hz:.55});
  // lojas
  for(const s of SHOPS){house(b,s.x,s.z,7,5,3.4,s.w,s.r,sol);CASAS.letreiro(g,HOUSES.at(-1),s.n);w.acts.push({x:s.x,z:s.z+4.2,r:2.8,label:'Entrar',icon:s.k,fn:()=>openShop(s.k,s)})}
  // casas
  [[-30,-6,'#ffe6a8','#4d8df0'],[-27,-20,'#d3f3e4','#e8638b'],[30,-22,'#ffd9d2','#2fa8a0'],[31,-1,'#fff0c8','#e5484d'],[-9,-22,'#e0ecff','#8f6be0'],[-31,14,'#ffd9e8','#ff9f43'],[33,12,'#e4d8ff','#4d8df0'],[-20,23,'#fff0c8','#53a86a'],[6,-24.5,'#ffe6a8','#ff7f6e'],[-8,26,'#d3f3e4','#d98a3d'],[16,18,'#ffd9d2','#8f6be0']].forEach(h=>house(b,h[0],h[1],4.6,4,2.8,h[2],h[3],sol));
  // castelo e torre
  {const x=0,z=-46;b.box('#cfe6fb',x,3.4,z,17,6.8,8);b.box('#ffffff',x,7.2,z,17.4,.9,8.4);for(let i=0;i<9;i++)b.box('#cfe6fb',x-8+i*2,8,z+4,1,.9,.6);sol.push({x,y:4,z,hx:8.6,hy:4,hz:4.1});
   [[-9,3.4],[9,3.4],[-9,-4],[9,-4]].forEach(p=>{b.add(frust(1.7,1.9,11,14),'#e2f3ff',x+p[0],5.5,z+p[1]);b.add(G.cone,'#5f9fe0',x+p[0],12.9,z+p[1],2.4,4.4,2.4);b.add(G.cone,'#ffffff',x+p[0],13.75,z+p[1],1.5,2.8,1.5);[0,1,2,3].forEach(i=>b.add(G.oct,i%2?'#a9e6fa':'#b7a9f5',x+p[0]+Math.sin(i*1.6)*2,1,z+p[1]+Math.cos(i*1.6)*2,.5,1.7,.5,.2*Math.cos(i*1.6),0,-.2*Math.sin(i*1.6)));b.add(G.star,'#ffd35c',x+p[0],15.4,z+p[1],.4);b.box('#3b6fb5',x+p[0],7.5,z+p[1]+1.75,.7,1.2,.2);sol.push({x:x+p[0],y:5,z:z+p[1],hx:1.8,hy:5,hz:1.8})});
   b.add(frust(2.6,2.9,17,16),'#e2f3ff',x,8.5,z-1);b.add(G.cone,'#5f9fe0',x,20,z-1,3.6,6.4,3.6);b.add(G.cone,'#ffffff',x,21.2,z-1,2.3,4.1,2.3);b.add(G.star,'#ffd35c',x,23.6,z-1,.7);[0,1].forEach(i=>b.box('#3b6fb5',x,11+i*3,z+1.75,1,1.7,.2));[-5,5].forEach(q=>{b.box('#8f6be0',x+q,4.6,z+4.05,1.6,3,.1);b.add(G.star,'#ffd35c',x+q,4.9,z+4.15,.45)})}
  // portais
  for(const[k,d]of Object.entries(DG)){const y=terrain(d.x,d.z),z=k==='castle'?-41.6:d.z,p=(...a)=>b.add(...a);d.pz=z;b.add(frust(3.4,3.8,.3,20),'#fff3d6',d.x,y+.05,z+.6);
    [1,-1].forEach(s=>{const x=d.x+2*s;if(k==='forest'){p(frust(.4,.55,3.4,10),'#fff3d6',x,y+1.7,z);p(G.half,'#4f9fdc',x,y+3.1,z,1.3,1,1.3);for(let i=0;i<5;i++)p(G.sph,'#ffffff',x+Math.sin(i*1.26)*.95,y+3.6,z+Math.cos(i*1.26)*.95,.18,.13,.18)}
      else if(k==='cave')[0,1,2].forEach(i=>p(G.oct,['#b98cf0','#8fd9f0','#e3c7ff'][i],x+(i-1)*.6,y+1.4+(i===1?.7:0),z,.55,2+(i===1?1:0),.55,0,0,(1-i)*.2));
      else if(k==='clouds')for(let i=0;i<7;i++)p(G.sph,i%2?'#ffffff':'#ffe3ef',x+Math.sin(i*2)*.35,y+.4+i*.5,z+Math.cos(i*2)*.2,.7);
      else if(k==='factory')for(let i=0;i<4;i++)b.box(['#ff7f6e','#4d8df0','#ffd35c','#53c483'][(i+(s>0?2:0))%4],x,y+.5+i,z,1.05,1,1.05,i*.12*s);
      else if(k==='snow')[0,1,2].forEach(i=>p(G.oct,['#ffffff','#8fdcf5','#d5f3ff'][i],x+(i-1)*.55,y+1.3+(i===1?.8:0),z,.6,1.9+(i===1?1:0),.6,0,0,(1-i)*.2));
      else if(k==='mar')portaMar(b,x,y,z,s);
      else if(k==='tempo')portaTempo(b,x,y,z,s);
      else{p(frust(.55,.7,4.2,8),'#5b3f8f',x,y+2.1,z);p(G.oct,'#ffd35c',x,y+4.7,z,.35,.6,.35)}sol.push({x,y:y+2,z,hx:.8,hy:2.5,hz:.7})});
    p(G.tor,d.c,d.x,y+2.1,z,1.75,2,1.4);const sw=mk(new THREE.CircleGeometry(1.7,30),bas(d.c,{side:THREE.DoubleSide}).clone(),d.x,y+2.1,z,[1,1.14,1]);sw.castShadow=false;g.add(sw);const st=mk(G.star,bas('#fff8d8'),d.x,y+2.1,z+.12,.55);st.castShadow=false;g.add(st);
    const sg=sign(d.n,d.c,'#ffffff',5.2);sg.position.set(d.x,y+(k==='castle'?5.4:k==='tempo'?4.75:5.2),z+(k==='tempo'?.75:.4));g.add(sg);(w.portals??=[]).push(st);w.acts.push({x:d.x,z:z+1.4,r:2.6,label:'Entrar na fase',fn:()=>UI.portal(k)})}
  // píer, palco, roda-gigante, bandeira, sorvete
  b.add(G.cyl,'#ffffff',LAKE.x+5,.06,LAKE.z-4,1.05,.1,1.05);b.add(G.cyl,'#1f5f8f',LAKE.x+5,.085,LAKE.z-4,.78,.1,.78);b.box('#8a5638',LAKE.x+6.9,.3,LAKE.z-5.2,1,.5,.6);w.pier={x:LAKE.x+6.6,z:LAKE.z-4};w.acts.push({...w.pier,r:2.4,label:'Pescar',fn:()=>startMini('fish')});
  palco(b);sol.push({x:26,y:.3,z:26,hx:3.4,hy:.3,hz:3.4});{const sg=sign('Palco da Dança','#8f6be0','#ffffff',4.4);sg.position.set(26,5.75,23.5);g.add(sg)}w.acts.push({x:26,z:26,r:4.9,label:'Dançar',fn:()=>startMini('dance')});
  {const wh=new Group();wh.position.set(38,7.6,-17);wh.add(part(rodaAro));w.cabs=[];
   for(let i=0;i<8;i++){const c=part(b=>rodaCab(b,i));c.userData.a=i/8*TAU;wh.add(c);w.cabs.push(c)}g.add(wh);w.wheel=wh;rodaBase(b);sol.push({x:38,y:3,z:-17,hx:4.6,hy:4,hz:1.4});w.acts.push({x:38,z:-13.6,r:3,label:'Roda-gigante (5 brilhos)',fn:startRide})}
  largada(b);[1,-1].forEach(s=>sol.push({x:14+2.1*s,y:1.6,z:35,hx:.25,hy:1.8,hz:.25}));w.acts.push({x:14,z:35.5,r:2.4,label:'Corrida dos aros',fn:startRace});
  {const x=9,z=15;quiosque(b,x,z);sol.push({x,y:.8,z,hx:1.35,hy:1,hz:.8});w.acts.push({x,z:z+1.6,r:2.2,label:'Chocolate quente (3 brilhos)',fn:iceCream})}
  sledStation(w,b);muralPost(w);casaTown(w,b);jardimTown(w,b);parqueTown(w,b);torreTown(w,b);
  {const x=DG.farol.x+7,z=DG.farol.z-3,y=terrain(x,z);b.add(frust(1.5,2.2,11,14),'#f4f7ff',x,y+5.5,z);[2.2,5.2,8.2].forEach(q=>b.add(frust(2.04-q*.062,2.12-q*.062,1.3,14),'#6f7ab8',x,y+q,z));b.add(frust(2,1.8,.4,14),'#4a4470',x,y+11.1,z);b.add(G.cyl,'WIN',x,y+12.1,z,1.05,1.7,1.05);b.add(G.cone,'#4a4470',x,y+13.9,z,1.7,1.9,1.7);sol.push({x,y:y+5,z,hx:2,hy:6,hz:2})}
  // lampiões e bancos
  for(let i=1;i<9;i++){const a=i/10*TAU+.3,x=Math.sin(a)*12.6,z=Math.cos(a)*12.6;poste(b,x,z,i)}
  // natureza
  let n=0;for(let i=0;i<900&&n<330;i++){const a=r()*TAU,d=20+Math.sqrt(r())*72,x=Math.sin(a)*d,z=Math.cos(a)*d;if(pathD(x,z)<3.6)continue;if(FLATS.some((f,j)=>Math.hypot(x-f[0],z-f[1])<(j?f[2]*.85:0)))continue;if(sol.some(s=>Math.abs(s.x-x)<s.hx+1.6&&Math.abs(s.z-z)<s.hz+2.2))continue;const s=r.range(.8,1.5),y=terrain(x,z),gi=r(),fora=tapaPatio(x,z);if(!fora)tree(b,biome(x,z),x,y-.05,z,s,gi);sol.push({x,y:y+1,z,hx:.32*s,hy:1.8,hz:.32*s,tree:1,fora});n++}
  const add0=b.add;b.add=function(g,c,x,y,z,...q){return noPatio(x,z,7.6)?this:add0.call(this,g,c,x,y,z,...q)};
  for(let i=0;i<420;i++){const a=r()*TAU,d=14+Math.sqrt(r())*80,x=Math.sin(a)*d,z=Math.cos(a)*d;if(pathD(x,z)<2.2||Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r+.5)continue;const y=terrain(x,z),k=biome(x,z);if(k==='snow'){b.add(G.sph,'#ffffff',x,y,z,.5,.18,.5);continue}b.add(G.cone5,'#a5e2f8',x,y+.14,z,.1,.42,.1,0,0,.2);b.add(G.lo,r.pick(['#8fdcf5','#d5f3ff','#b7a9f5']),x+.12,y+.2,z,.12)}
  // chão vivo: florzinhas de gelo, tufos e pedrinhas onde a neve ficava vazia
  const FL=['#ffc3dd','#c9b6ff','#ffe9a0','#a8f0e0'];for(let i=0,m=0;i<2600&&m<620;i++){const f=i%3?null:FLATS[1+Math.floor(r()*(FLATS.length-1))],a=r()*TAU,d=f?f[2]*(.35+r()*.8):16+Math.sqrt(r())*76,x=(f?f[0]:0)+Math.sin(a)*d,z=(f?f[1]:0)+Math.cos(a)*d;if(Math.hypot(x,z)>94||pathD(x,z)<1.9||Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r+1.2||sol.some(s=>Math.abs(s.x-x)<s.hx+.5&&Math.abs(s.z-z)<s.hz+.5))continue;m++;const y=terrain(x,z),k=r();
    if(k<.5){const c=FL[Math.floor(r()*4)];for(let q=0;q<3;q++){const u=x+Math.sin(q*2.1+k*9)*.34*(q?1:0),v=z+Math.cos(q*2.1+k*9)*.34*(q?1:0),h=.34+r()*.26;b.add(G.cone5,'#5fb89c',u,y+h/2,v,.045,h,.045);for(let j=0;j<5;j++)b.add(G.oct,c,u+Math.sin(j*1.257)*.13,y+h,v+Math.cos(j*1.257)*.13,.1,.045,.1);b.add(G.oct,'#ffd35c',u,y+h+.04,v,.065)}}
    else if(k<.82)for(let j=0;j<5;j++)b.add(G.cone5,j%2?'#6fcbb0':'#a5e8d8',x+(j-2)*.1,y+.22,z+(j%2)*.1,.06,.42+(j%3)*.12,.06,0,0,(2-j)*.2);
    else b.add(G.lo,'#a9bbe0',x,y+.08,z,.22+r()*.16,.17,.2)}
  // montanhas ao longe
  for(let i=0;i<26;i++){const a=i/26*TAU+.1,d=150+r()*40,s=r.range(14,30);b.add(G.cone5,i%2?'#9fc3e6':'#8bb1dc',Math.sin(a)*d,s*.45-3,Math.cos(a)*d,s*1.1,s*1.3,s*1.1,0,r()*3);b.add(G.cone5,'#ffffff',Math.sin(a)*d,s*.45-3+s*.42,Math.cos(a)*d,s*.4,s*.47,s*.4,0,r()*3)}
  buildLife(w,b);b.add=add0;g.add(b.chunks());spawnLife(w);for(let i=sol.length;i--;)if(sol[i].fora)sol.splice(i,1);
  // nuvens
  w.clouds=[];for(let i=0;i<12;i++){const c=part(b=>{for(let j=0;j<5;j++)b.add(G.sph,'#ffffff',(j-2)*1.9,Math.sin(j*1.7)*.4,Math.cos(j)*.8,2-Math.abs(j-2)*.45,1.2-Math.abs(j-2)*.2,1.5)});c.castShadow=c.receiveShadow=false;c.position.set(r.range(-110,110),r.range(24,36),r.range(-120,60));g.add(c);w.clouds.push(c)}
  // moradores
  w.npcs=NPCS.map(n=>{if(n.auto){let B=-9,bx=n.x,bz=n.z;for(let i=0;i<260;i++){const x=n.x+Math.sin(i*2.4)*i*.055,z=n.z+Math.cos(i*2.4)*i*.055,m=Math.min(3,...sol.map(s=>Math.max(Math.abs(s.x-x)-s.hx,Math.abs(s.z-z)-s.hz)),Math.hypot(x-LAKE.x,z-LAKE.z)-LAKE.r);if(m>B+.05){B=m;bx=x;bz=z}if(B>=2.5)break}n.x=bx;n.z=bz}const m=n.owl?(()=>{const q=hiQ(()=>buildPet('coruja',{col:'#c9b6e8',acc:'oculos'}));q.scale.setScalar(2.1);return q})():n.snow?buildBolota({col:'#d9ccff',cap:'bolota',extra:'cachecol'}):(typeof morador==='function'?morador(n):buildNina(n.L));m.position.set(n.x,terrain(n.x,n.z),n.z);m.scale.setScalar(1.08);g.add(m);const mark=mk(G.star,bas('#ffcf3f'),n.x,terrain(n.x,n.z)+2.2,n.z,.2);mark.castShadow=false;g.add(mark);const o={...n,m,mark};const hid=()=>n.id==='rufo'&&!S.lamps.castle;sol.push({x:n.x,y:1,z:n.z,hx:.25,hy:1.2,hz:.25,get on(){return!hid()}});w.acts.push({x:n.x,z:n.z,r:2.3,label:'Conversar',get off(){return hid()},fn:()=>n.id==='coruja'?coruja():falaLore(o)?0:conversa(o)});return o});
  // brilhos, estrelas escondidas, morangos, ovelhas
  w.coins=new Coins(190);g.add(w.coins.m);w.spawnCoins=()=>{w.coins.a=[];const q=RNG(Date.now());for(let i=0;i<12;i++){const a=i/12*TAU;w.coins.add(Math.sin(a)*6,.7,Math.cos(a)*6)}for(let i=0;i<600&&w.coins.a.length<140;i++){const a=q()*TAU,d=10+Math.sqrt(q())*80,x=Math.sin(a)*d,z=Math.cos(a)*d;if(Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r+1||sol.some(s=>Math.abs(s.x-x)<s.hx+.8&&Math.abs(s.z-z)<s.hz+.8))continue;w.coins.add(x,terrain(x,z)+.7,z)}};w.spawnCoins();
  const free=(x,z)=>!sol.some(s=>Math.abs(s.x-x)<s.hx+1&&Math.abs(s.z-z)<s.hz+1)&&Math.hypot(x-LAKE.x,z-LAKE.z)>LAKE.r+2&&Math.hypot(x,z)<90;
  const spot=(a,b)=>{for(;;){const t=r()*TAU,d=r.range(a,b),x=Math.sin(t)*d,z=Math.cos(t)*d;if(free(x,z)&&pathD(x,z)>5)return[x,z]}};
  w.stars=Array.from({length:20},(_,i)=>{const[x,z]=spot(24+i*1.5,48+i*2),m=mk(G.star,bas('#fff3b0'),x,terrain(x,z)+1,z,.42);m.castShadow=false;const h=mk(G.sph,bas('#fff3b0',{transparent:true,opacity:.22,depthWrite:false}),x,terrain(x,z)+1,z,.85);h.castShadow=false;g.add(m,h);return{m,h,i}});
  w.berries=Array.from({length:5},()=>{const[x,z]=spot(15,30),m=part(b=>{b.add(G.cone,'#ef4b58',0,.3,0,.32,.6,.32,Math.PI);b.add(G.sph,'#ef4b58',0,.55,0,.32,.2,.32);for(let i=0;i<5;i++)b.add(G.cone5,'#53a86a',Math.sin(i*1.26)*.15,.72,Math.cos(i*1.26)*.15,.08,.25,.05,1.1,i*1.26);for(let i=0;i<8;i++)b.add(G.sph,'#ffe9a0',Math.sin(i*2.4)*.24,.4+(i%3)*.08,Math.cos(i*2.4)*.24,.03)});m.position.set(x,terrain(x,z),z);g.add(m);return{m}});
  w.sheep=[[-44,8],[46,44],[24,-72]].map(p=>{const m=buildSheep();m.position.set(p[0],terrain(...p),p[1]);g.add(m);return{m,hx:p[0],hz:p[1]}});
  w.ringM=mk(G.tor,bas('#ffd35c'),0,0,0,2);w.ringM.visible=false;w.ringM.castShadow=false;g.add(w.ringM);
  w.bound=p=>{const d=Math.hypot(p.x,p.z);if(d>EDGE){p.x*=EDGE/d;p.z*=EDGE/d}};w.iceAt=onLake;
  
  sculptures(w);w.tick=tickTown;w.day=.18;w.aur=[];{const q=document.createElement('canvas');q.width=8;q.height=128;const X=q.getContext('2d'),gr=X.createLinearGradient(0,0,0,128);[[0,'rgba(170,140,255,0)'],[.35,'rgba(170,150,255,.75)'],[.7,'rgba(95,240,205,.9)'],[1,'rgba(95,240,205,0)']].forEach(s=>gr.addColorStop(...s));X.fillStyle=gr;X.fillRect(0,0,8,128);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;for(let i=0;i<3;i++){const G1=new THREE.PlaneGeometry(260,30+i*8,60,1),P=G1.attributes.position;for(let j=0;j<P.count;j++){const x=P.getX(j);P.setZ(j,Math.sin(x*.04+i*2)*12);P.setY(j,P.getY(j)+Math.sin(x*.03+i)*7)}const a=new Mesh(G1,new THREE.MeshBasicMaterial({map:T,transparent:true,side:THREE.DoubleSide,depthWrite:false,fog:false}));a.position.set((i-1)*40,46+i*13,-125-i*12);g.add(a);w.aur.push(a)}}
  // sombra suave onde os objetos tocam a neve
  {const co=pg.attributes.color,S1=sol.filter(s=>s.hx>.2&&s.hy>.6);for(let i=0;i<pp.count;i++){const x=pp.getX(i),z=pp.getZ(i);if(Math.hypot(x,z)>94)continue;let k=0;for(const s of S1){const dx=Math.max(0,Math.abs(x-s.x)-s.hx),dz=Math.max(0,Math.abs(z-s.z)-s.hz);if(dx>2.2||dz>2.2)continue;k=Math.max(k,(1-Math.hypot(dx,dz)/2.2)*(s.tree?.55:1))}if(k>0)co.setXYZ(i,co.getX(i)*(1-.2*k),co.getY(i)*(1-.15*k),co.getZ(i)*(1-.06*k))}co.needsUpdate=true}
  // minimapa
  const mc=document.createElement('canvas');mc.width=mc.height=220;const mx=mc.getContext('2d'),im=mx.createImageData(220,220);for(let j=0;j<220;j++)for(let i=0;i<220;i++){const x=i-110,z=j-110,o=(j*220+i)*4;let c1=groundColor(x,z,c);if(Math.hypot(x,z)>101)c1=c.set('#5fa9d8');else if(Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r)c1=c.set('#8fd6f2');im.data[o]=Math.pow(c1.r,1/2.2)*255;im.data[o+1]=Math.pow(c1.g,1/2.2)*255;im.data[o+2]=Math.pow(c1.b,1/2.2)*255;im.data[o+3]=255}mx.putImageData(im,0,0);
  mx.fillStyle='#6b4a6e';sol.forEach(s=>{if(!s.tree&&s.hx>1&&s.hy>1)mx.fillRect(s.x-s.hx+110,s.z-s.hz+110,s.hx*2,s.hz*2)});mapImg=mc;
  return w}

const SKY=[['#c9c3f2','#ffe0d0',1.7,2.1],['#aedbfa','#fff4e0',1.62,2.3],['#aedbfa','#fff4e0',1.62,2.3],['#c9aee8','#ffc9b8',1.65,2.1],['#26386f','#a9c4ff',1.3,.95],['#26386f','#a9c4ff',1.3,.95]];
const cA=new Color(),cB=new Color();
function tickTown(dt){const w=this,H=G2.heroes;w.t+=dt;w.day=(w.day+dt/420)%1;const q=w.day*6,i=Math.floor(q),f=smooth(q-i),A=SKY[i],B=SKY[(i+1)%6];scene.background.copy(cA.set(A[0]).lerp(cB.set(B[0]),f));scene.fog.color.copy(scene.background);sun.color.copy(cA.set(A[1]).lerp(cB.set(B[1]),f));hemi.intensity=lerp(A[2],B[2],f);sun.intensity=lerp(A[3],B[3],f);w.night=q>4&&q<5.6;w.dark=clamp(q<4?q-3:q<5?1:6-q,0,1);setSky(scene.background,w.dark);SKYU.uSun.value.set(Math.cos(w.day*TAU-.9)*.7,.42+.2*Math.sin(w.day*TAU),-.8);w.aur.forEach(a=>a.visible=false);Snd.area=w.night?'night':'town';
  for(const k in w.lamps){w.lamps[k].material.color.set(S.lamps[k]?'#ffe27a':'#77708c');if(S.lamps[k])w.lamps[k].material.color.multiplyScalar(1.5+Math.sin(w.t*2)*.2)};
  w.portals.forEach((p,i)=>{p.rotation.z=w.t*.8+i;p.scale.setScalar(.5+Math.sin(w.t*2+i)*.08)});w.foam.scale.setScalar(1+Math.sin(w.t*.8)*.006);
  w.clouds.forEach((c,i)=>{c.position.x+=dt*(.5+i%3*.25);if(c.position.x>130)c.position.x=-130;c.visible=false});tickLife(w,dt);tickVaga(w,dt);tickHort(w);surpresas(w,dt);
  w.aur.forEach((a,i)=>{a.material.opacity=(w.night?.95:.5)+Math.sin(w.t*.6+i*2)*.1;a.position.x=(i-1)*40+Math.sin(w.t*.15+i)*12});w.wheel.rotation.z+=dt*.22;w.cabs.forEach(c=>{const a=c.userData.a;c.position.set(Math.sin(a)*5.6,Math.cos(a)*5.6,0);c.rotation.z=-w.wheel.rotation.z});
  for(const n of w.npcs){if(n.id!=='nevinho'||ms?.id!=='nevinho')n.m.visible=dist2(n,G2.act.pos)<52&&!(n.id==='rufo'&&!S.lamps.castle);if(!n.m.visible){n.mark.visible=false;continue}if(n.owl){n.m.position.y=terrain(n.x,n.z)+.36+Math.sin(w.t*2)*.05;n.m.rotation.y=angLerp(n.m.rotation.y,Math.atan2(G2.act.pos.x-n.x,G2.act.pos.z-n.z),dt*4);animPet(n.m,w.t*.35,.4);n.mark.position.y=terrain(n.x,n.z)+2.6;n.mark.rotation.y+=dt*2;n.mark.visible=true;continue}const P=n.m.P,t=w.t*2+n.x;if(n.m.mor){const h=H.reduce((a,b)=>dist2(b.pos,n)<dist2(a.pos,n)?b:a),d=dist2(h.pos,n);if(d<6)n.m.rotation.y=angLerp(n.m.rotation.y,Math.atan2(h.pos.x-n.x,h.pos.z-n.z),dt*5);n.m.position.y=terrain(n.x,n.z)+animaMor(n.m,w.t,d,dt)}else{n.m.position.y=terrain(n.x,n.z)+Math.abs(Math.sin(t))*.03;P.aL.rotation.set(0,0,.15+Math.sin(t)*.06);if(P.lids)P.lids.visible=(w.t+n.x)%3.4<.11;P.head.rotation.z=Math.sin(t*.4)*.06;const h=H.reduce((a,b)=>dist2(b.pos,n)<dist2(a.pos,n)?b:a),d=dist2(h.pos,n);if(d<6){n.m.rotation.y=angLerp(n.m.rotation.y,Math.atan2(h.pos.x-n.x,h.pos.z-n.z),dt*5);P.aR.rotation.set(-2.6+Math.sin(w.t*8)*.25,0,-.3)}else P.aR.rotation.set(0,0,-.15)}
    const X=extras(n.id).some(k=>!travada(k)&&qs(k)!=='done'),Q=QUESTS[n.id]||MS[n.id],st=X?'':qs(n.id);n.mark.visible=n.id==='iris'||n.id==='bruma'||X||(Q&&st!=='done');n.mark.rotation.y+=dt*2;n.mark.position.y=terrain(n.x,n.z)+(n.m.alt||2.25)+Math.sin(w.t*3)*.08;n.mark.material=st==='on'&&Q&&qn(n.id)<Q.g?bas('#cfc6dc'):bas('#ffcf3f')}
  for(const s of w.stars){const got=S.stars.includes(s.i);s.m.visible=s.h.visible=!got;if(got)continue;s.m.rotation.y+=dt*1.5;for(const h of H)if(dist2(h.pos,s.m.position)<1.2){S.stars.push(s.i);puff(s.m.position.x,s.m.position.y,s.m.position.z,PARTY,30,5,.16);Snd.fx('win');gain(8,1);addXP(10);UI.toast('Estrela escondida! '+S.stars.length+' de 20');if(S.stars.length===20){give('hat','halo');UI.toast('Você achou todas! Ganhou o Halo de estrelas.')}save();break}}
  w.berries.forEach((s,i)=>{s.m.visible=qs('amora')==='on'&&!w['b'+i];s.m.rotation.y+=dt;if(s.m.visible)for(const h of H)if(dist2(h.pos,s.m.position)<1.1){w['b'+i]=1;puff(s.m.position.x,s.m.position.y+.5,s.m.position.z,'#ef4b58',12);qAdd('amora');break}});
  w.sheep.forEach((s,i)=>{if(w['s'+i])return;const p=s.m.position,a=w.t*.4+i*2;p.x=s.hx+Math.sin(a)*2.5;p.z=s.hz+Math.cos(a)*2.5;p.y=terrain(p.x,p.z)+Math.abs(Math.sin(w.t*6))*.06;s.m.rotation.y=a+Math.PI/2;if(qs('teo')==='on')for(const h of H)if(dist2(h.pos,p)<1.8){w['s'+i]=1;puff(p.x,p.y+.5,p.z,'#fff',24,4,.16);s.m.position.set(12+i*1.6,terrain(12+i*1.6,-27),-27);s.m.rotation.y=0;qAdd('teo');break}});
  tickParque(w,dt);w.flut?.forEach((s,i)=>{s.position.y+=Math.sin(w.t*1.6+i*2)*dt*.25;s.rotation.y=Math.sin(w.t*.7+i)*.4});if(ms){ms.t+=dt;MS[ms.id].tick(dt)}if(race)tickRace(dt);if(ride)tickRide(dt);tickLore(dt)}

// Corrida
let race=null;const RINGS=[[12,26],[-2,20],[-12,30],[-24,14],[-34,-2],[-22,-28],[4,-30],[26,-28],[40,-4],[36,18],[30,34],[14,38]];
function startRace(){if(race)return;if(ms)return UI.toast('Termine a missão primeiro!');race={i:0,t:-3};UI.toast('Passe por dentro dos aros dourados!');G2.two||(G2.other.stay=false)}
function tickRace(dt){const w=TOWN,o=Math.ceil(race.t);race.t+=dt;if(race.t<0){if(Math.ceil(race.t)!==o||race.t+dt>-3+dt*2)Snd.fx('tick');UI.obj('Prepare-se… '+Math.ceil(-race.t))}else UI.obj('Aro '+(race.i+1)+' de '+RINGS.length+'  ·  '+race.t.toFixed(1)+' s');
  const r=RINGS[race.i],y=terrain(...r),n=RINGS[Math.min(race.i+1,RINGS.length-1)];w.ringM.visible=true;w.ringM.position.set(r[0],y+1.7,r[1]);const pr=race.i?RINGS[race.i-1]:[14,35];w.ringM.rotation.y=Math.atan2(r[0]-pr[0],r[1]-pr[1]);w.target={x:r[0],z:r[1]};
  if(race.t>0)for(const h of G2.heroes)if(Math.hypot(h.pos.x-r[0],h.pos.z-r[1])<2.4){race.i++;Snd.fx('ok');puff(r[0],y+1.7,r[1],PARTY,20,5);if(race.i>=RINGS.length){const t=race.t,win=t<75;race=null;ev('corrida');w.ringM.visible=false;w.target=null;const c=win?25:12;gain(c,1);Snd.fx('win');if(!S.best.race||t<S.best.race)S.best.race=t;UI.toast('Chegou em '+t.toFixed(1)+' s! +'+c+' brilhos. Recorde: '+S.best.race.toFixed(1)+' s');if(win)qAdd('zeca');addXP(10);save()}return}
  if(race.t>150){race=null;w.ringM.visible=false;w.target=null;UI.toast('O tempo acabou. Tente de novo na bandeira!')}}
// Roda-gigante
let ride=null;function startRide(){if(ms)return UI.toast('Termine a missão primeiro!');if(!pay(5))return;ride={t:0,c:TOWN.cabs[0]};ev('roda');TOWN.wheel.rotation.z=Math.PI;G2.heroes.forEach(h=>h.setMount('nada'));UI.toast('Aproveite a vista! Pule para descer.')}
const VV=new Vector3();
function tickRide(dt){if(ride.f)return ride.f(dt);ride.t+=dt;TOWN.wheel.rotation.z+=dt*.12;ride.c.getWorldPosition(VV);G2.heroes.forEach((h,i)=>{h.pos.set(VV.x+(i?.36:-.36),VV.y-1.05,VV.z+.1);h.yaw=0;h.ground=true;h.animate(dt,0,-99)});if(Math.random()<dt*1.3){puff(38+(Math.random()-.5)*30,10+Math.random()*10,-32,PARTY[Math.floor(Math.random()*5)],26,9,.35,4,1.3);Snd.fx('pop')}
  if(ride.t>26||(ride.t>1&&IN[0].jump)){ride=null;G2.heroes.forEach((h,i)=>{h.place(37+i*1.6,0,-12.5);h.setMount(G2.riding?S.mount:'nada')});gain(1,1)}}
function iceCream(){if(!pay(3))return;G2.speedT=30;G2.heroes.forEach(h=>{h.hp=h.maxhp;puff(h.pos.x,h.pos.y+1,h.pos.z,['#ffb3cf','#fff3d6','#b7f0d8'],20,3,.13)});UI.hearts();UI.toast(['Com marshmallow!','Com canela!','Com chantili!'][Math.floor(Math.random()*3)]+' Você corre mais rápido por 30 segundos.')}
function pay(n){if(S.coins<n){Snd.fx('no');UI.toast('Faltam '+(n-S.coins)+' brilhos. As fases dão bastante!');return false}S.coins-=n;Snd.fx('buy');UI.coins();save();return true}
function give(k,id){if(!S.own[k].includes(id))S.own[k].push(id)}

function talk(n){const Q=QUESTS[n.id],nm=S.name;Snd.fx('talk');
  if(n.id==='iris'){const left=DORDER.filter(k=>k!=='castle'&&!S.lamps[k]);if(!S.quests.iris){S.quests.iris=1;save();return UI.say(n,['Que bom que você chegou, '+nm+'! Eu sou a Íris, prefeita do Vale da Neve.','O Rei Resmungo anda de tão mau humor que apagou as cinco lanternas da aurora e tudo ficou frio demais.','Acenda todas de novo! Cada uma está guardada em uma fase, e as fases mudam toda vez que você entra.',nm+' lança estrelas de luz e '+S.bname+' dá cambalhotas que quebram pedras. Um precisa do outro!','Siga a seta amarela para começar pelo '+DG.forest.n+'. E gaste seus brilhos nas lojas!'])}
    if(S.lamps.castle)return UI.say(n,[S.lf.festa?'O Vale nunca brilhou tanto! O Rufo agora ri até das minhas piadas.':'As cinco lanternas brilham! E o rei… ele está aqui na praça, tentando lembrar o próprio nome.','As fases continuam mudando, e cada vez ficam um pouco mais difíceis. Quer tentar outra?']);
    return UI.say(n,left.length?['Já temos '+(5-left.length)+' de 5 lanternas acesas.','A próxima pode ser a de '+DG[left[0]].n+'. A seta mostra o caminho.']:['As cinco lanternas estão acesas! Agora a porta da Torre de Gelo se abriu, no castelo ao norte.','Lembre-se: ele não é mau. Só esqueceu como se ri.'])}
  if(n.id==='sol')return UI.say(n,['Da roda-gigante dá para ver o reino inteiro!','Sabia que existem 20 estrelas escondidas pelos campos? Você já tem '+S.stars.length+'.',S.stars.length<20?'Quem acha todas ganha um chapéu que ninguém mais tem.':'E você achou todas. Que olhos bons!']);
  const st=qs(n.id);if(!st)return UI.say(n,[Q.ask],[['Aceitar missão',()=>{S.quests[n.id]='on';S.quests[n.id+'#']=0;if(n.id==='amora')for(let i=0;i<5;i++)TOWN['b'+i]=0;if(n.id==='teo')for(let i=0;i<3;i++)TOWN['s'+i]=0;save();UI.toast('Missão nova: '+Q.t)}],['Agora não',()=>{}]]);
  if(st==='on'&&qn(n.id)>=Q.g){lembrar('q:'+n.id,'ajudou '+n.n+' em “'+QUESTS[n.id].t+'”');S.quests[n.id]='done';gain(Q.r,1);addXP(25);Snd.fx('win');save();return UI.say(n,[Q.ok+' (+'+Q.r+' brilhos)'])}
  if(st==='on'){if(n.id==='amora'&&qn('amora')+[0,1,2,3,4].filter(i=>!TOWN['b'+i]).length<5)for(let i=0;i<qn('amora');i++)TOWN['b'+i]=1;return UI.say(n,[Q.go])}
  UI.say(n,[{amora:'A torta ficou deliciosa! Guardei uma fatia para você.',bento:'O lago está calmo hoje. Bom dia para patinar e pescar mais.',teo:'As ovelhas mandaram um "mééé" de abraço.',lila:'O palco é seu sempre que quiser dançar.',zeca:'Seu recorde é '+(S.best.race||0).toFixed(1)+' s. Consegue melhorar?'}[n.id]])}
