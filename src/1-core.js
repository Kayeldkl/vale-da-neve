// ───────── Utilidades ─────────
const $=id=>document.getElementById(id);
const {Vector3,Color,Group,Mesh}=THREE;
const TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const dist2=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const angLerp=(a,b,t)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return a+d*t};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function RNG(seed){let s=seed>>>0;const f=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  f.range=(a,b)=>a+(b-a)*f();f.int=(a,b)=>Math.floor(f.range(a,b+1));f.pick=a=>a[Math.floor(f()*a.length)];
  f.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};return f}

// ───────── Progresso salvo ─────────
const SAVE='valebrisa-1';
const NEW=()=>({name:'Ana',bname:'Floco',v:3,started:false,coins:20,xp:0,lvl:1,tal:{},lamps:{},runs:{},stars:[],quests:{},fish:{},best:{},
  look:{skin:2,hair:'cachos',hairCol:'#ecbd4f',outfit:'jardineira',outCol:'',hat:'abafador',back:'nada',face:'nada'},
  bol:{col:'#e4f3fd',cap:'bolota',extra:'nada'},pet:'nada',mount:'nada',pets:{},petPick:false,sled:'classico',sledCol:'#e8543f',slr:{},
  own:{outfit:['jardineira'],hat:['nada','abafador'],back:['nada'],face:['nada','sardas'],cap:['bolota'],extra:['nada'],pet:['nada'],mount:['nada'],pacc:['nada'],sled:['classico']},
  opt:{music:true,sfx:true,quality:'auto',voz:false,des:1},lf:{},eco:[],fun:{},cap:0,amz:{},amd:{},qz:{},pz:{},ended:false});
let S=NEW();
function load(){try{const o=JSON.parse(localStorage.getItem(SAVE)||'null');if(o){const n=NEW();S={...n,...o,look:{...n.look,...o.look},bol:{...n.bol,...o.bol},own:{...n.own,...o.own},opt:{...n.opt,...o.opt}};if((o.v||0)<3&&S.look.hairCol==='#3b2219')S.look.hairCol='#ecbd4f';if(!o.v){if(S.bname==='Bolota')S.bname='Floco';if(S.bol.col==='#e9b872')S.bol.col='#e4f3fd';if(S.look.hat==='nada')S.look.hat='abafador';if(!S.own.hat.includes('abafador'))S.own.hat=[...S.own.hat,'abafador']}S.v=3}}catch(e){}}
function save(){try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}}
load();

// ───────── Som: tudo sintetizado ─────────
const Snd={ctx:null,area:'title',step:0,next:0,
  start(){if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume();return}
    try{const C=window.AudioContext||window.webkitAudioContext;this.ctx=new C();this.out=this.ctx.createGain();this.out.gain.value=.5;this.out.connect(this.ctx.destination);
      this.mus=this.ctx.createGain();this.mus.gain.value=.32;this.mus.connect(this.out);const dl=this.ctx.createDelay(1),fb=this.ctx.createGain(),wt=this.ctx.createGain();dl.delayTime.value=.33;fb.gain.value=.34;wt.gain.value=.4;this.mus.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wt);wt.connect(this.out);this.next=this.ctx.currentTime+.1}catch(e){this.ctx=null}},
  tone(f,t,d,type='sine',v=.2,dest,slide){const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(dest||this.out);o.start(t);o.stop(t+d+.05)},
  noise(t,d,f,v,q=1,ty='bandpass'){const c=this.ctx;if(!this.nb){this.nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const a=this.nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=c.createBufferSource(),g=c.createGain(),b=c.createBiquadFilter();s.buffer=this.nb;s.loop=true;b.type=ty;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0006,t+d);s.connect(b);b.connect(g);g.connect(this.out);s.start(t,Math.random());s.stop(t+d+.02)},
  fx(n,p=0){if(!this.ctx||!S.opt.sfx)return;const t=this.ctx.currentTime,T=(f,d,dl=0,ty='triangle',v=.18,s)=>this.tone(f,t+dl,d,ty,v,null,s);
    ({step:()=>{this.noise(t,.09,2600+Math.random()*900,.09,.8);this.noise(t+.03,.07,1400,.05)},coin(){T(988,.1);T(1319,.22,.06)},jump(){T(300,.16,0,'sine',.2,620)},star(){T(1200,.2,0,'sine',.12,600)},dash(){T(180,.25,0,'triangle',.25,70)},hit(){T(520,.12,0,'square',.07,260)},
      hurt(){T(330,.25,0,'sawtooth',.08,140)},ok(){[523,659,784].forEach((f,i)=>T(f,.2,i*.08))},win(){[523,659,784,1047,784,1047,1319].forEach((f,i)=>T(f,.32,i*.11))},
      open(){T(220,.4,0,'triangle',.2,440);T(440,.4,.15,'triangle',.15,880)},no(){T(220,.18);T(185,.25,.12)},pop(){T(700,.09,0,'sine',.2,1400)},tick(){T(880,.05,0,'sine',.08)},
      bounce(){T(240,.3,0,'sine',.25,900)},note(){T(p,.45,0,'triangle',.25)},talk(){T(420+Math.random()*160,.06,0,'triangle',.07)},buy(){[659,880,1175].forEach((f,i)=>T(f,.18,i*.07))},fall(){T(700,.5,0,'sine',.14,120)}})[n]?.()},
  TUNES:{sled:[294,138,11],title:[262,96,1],town:[262,104,2],forest:[294,96,3],cave:[220,76,4],clouds:[330,100,5],factory:[262,126,6],snow:[294,90,7],castle:[233,112,8],boss:[196,136,9],night:[247,80,10],farol:[247,84,12],mar:[277,108,31],tempo:[311,116,37],lar:[294,100,13],torre:[277,92,17],festa:[262,132,21],nevoa:[185,72,24]},
  tick(){const c=this.ctx;if(!c||!S.opt.music||c.state!=='running')return;const A0=/quiz|pz/.test($('modal').hidden?'':$('modal').className)?'torre':ride?.festa?'festa':W.type==='town'&&(TOWN?.fogk??1)<.7?'nevoa':this.area,[root,bpm,seed]=this.TUNES[A0]||this.TUNES.town,beat=60/bpm/2;
    if(this.next<c.currentTime-1)this.next=c.currentTime+.05;
    if(this.seed!==seed){this.seed=seed;this.step=0;const r=RNG(seed*771),sc=seed===24||seed===9||seed===4||seed===8?[0,3,5,7,10,12,15,17]:[0,2,4,7,9,12,14,16];
      const mk=()=>{let p=3;return Array.from({length:16},(_,i)=>{p=clamp(p+r.int(-2,2),0,7);return r()<(i%2?.38:.82)?sc[p]:null})};const A=mk(),B=mk();
      this.mel=[...A,...A,...B,...A];this.ch=r.pick([[0,9,5,7],[0,5,9,7],[0,7,9,5]]);if(sc[1]===3)this.ch=r.pick([[0,8,3,10],[0,5,8,7]])}
    while(this.next<c.currentTime+.25){const s=this.step%64,t=this.next,F=n=>root*Math.pow(2,n/12),b=this.ch[Math.floor(s/16)];
      const m=this.mel[s];if(m!==null)this.tone(F(m+12),t,beat*1.9,'triangle',.2,this.mus);
      if(s%16===0)[0,7,16].forEach(q=>this.tone(F(b+q),t,beat*15,'sine',.045,this.mus));if((s*5+seed)%7===0){this.tone(F(b+24+[0,7,12][s%3]),t,beat*3,'sine',.05,this.mus);this.tone(F(b+36+[0,7,12][s%3])*1.003,t,beat*1.5,'sine',.018,this.mus)}if(bpm>95&&s%2)this.noise(t,.05,7000,.012,.6);if(s%8===0)this.tone(F(b-12),t,beat*6,'sine',.4,this.mus);if(s%4===2){this.tone(F(b),t,beat*1.4,'sine',.13,this.mus);this.tone(F(b+7),t,beat*1.4,'sine',.1,this.mus)}
      if(bpm>95&&s%4===0)this.tone(110,t,.1,'sine',.28,this.mus,45);this.next+=beat;this.step++}}};

// ───────── Cena ─────────
const canvas=$('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(46,1,.1,420);
scene.background=new Color('#b9dcf5');scene.fog=new THREE.Fog('#b9dcf5',40,150);
const hemi=new THREE.HemisphereLight('#eef5ff','#7d8fb0',1.7),sun=new THREE.DirectionalLight('#fff0cf',2.4);
sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;
Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:110});
scene.add(hemi,sun,sun.target);
const glow=[0,1].map(()=>{const p=new THREE.PointLight('#cfe2ff',0,16,1.3);scene.add(p);return p});
let PR=1;function resize(){const w=innerWidth,h=innerHeight;PR=Math.min(devicePixelRatio||1,S.opt.quality==='leve'?.8:S.opt.quality==='linda'?2:autoPR);renderer.setPixelRatio(PR);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();post.on=S.opt.quality==='linda'||(S.opt.quality==='auto'&&!noPost);sizePost();sun.castShadow=S.opt.quality!=='leve'&&!(S.opt.quality==='auto'&&noShadow)}
let autoPR=matchMedia('(pointer:coarse)').matches?1.25:1.5,noShadow=false,noPost=false;try{const a=JSON.parse(localStorage.getItem('valebrisa-gfx')||'null');if(a)[autoPR,noShadow,noPost]=a}catch{}addEventListener('resize',()=>resize());

const grad=new THREE.DataTexture(new Uint8Array([70,165,225,255]),4,1,THREE.RedFormat);grad.minFilter=grad.magFilter=THREE.NearestFilter;grad.needsUpdate=true;
const VMAT=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:grad});
const mats={};const mat=(c,o={})=>mats[c+JSON.stringify(o)]??=new THREE.MeshToonMaterial({color:c,gradientMap:grad,...o});
const HOT=new Set(['#ffcf3f','#ffd35c','#ffe27a','#fff3b0','#ffc83a','#7ff5d6','#b9a2ff','#8fdcff','#ffb03f','#fff8d8']);
const bas=(c,o={})=>mats['b'+c+JSON.stringify(o)]??=(()=>{const m=new THREE.MeshBasicMaterial({color:c,...o});if(HOT.has(c)&&!o.opacity)m.color.multiplyScalar(1.45);return m})();

const G={box:new THREE.BoxGeometry(1,1,1),sph:new THREE.SphereGeometry(1,12,8),lo:new THREE.IcosahedronGeometry(1,1),oct:new THREE.OctahedronGeometry(1,0),
  cyl:new THREE.CylinderGeometry(1,1,1,14),hex:new THREE.CylinderGeometry(1,1,1,7),cone:new THREE.ConeGeometry(1,1,14),cone5:new THREE.ConeGeometry(1,1,7),tor:new THREE.TorusGeometry(1,.16,8,22),half:new THREE.SphereGeometry(1,16,8,0,TAU,0,Math.PI/2)};
const rbCache={};
function rbox(w,h,d){const k=[w,h,d].map(v=>v.toFixed(2)).join();return rbCache[k]??=new THREE.RoundedBoxGeometry(w,h,d,2,Math.min(.14,Math.min(w,h,d)*.3))}
const frCache={};
function frust(rt,rb,h,s=14){const k=[rt,rb,h,s].join();return frCache[k]??=new THREE.CylinderGeometry(rt,rb,h,s)}
const starShape=(()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*TAU+Math.PI/2,r=i%2?.5:1;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}s.closePath();return s})();
G.star=new THREE.ExtrudeGeometry(starShape,{depth:.3,bevelEnabled:true,bevelSize:.1,bevelThickness:.12,bevelSegments:1});G.star.translate(0,0,-.15);
const hs=new THREE.Shape();hs.moveTo(0,-1);hs.bezierCurveTo(-1.6,.1,-.9,1.2,0,.45);hs.bezierCurveTo(.9,1.2,1.6,.1,0,-1);
G.heart=new THREE.ExtrudeGeometry(hs,{depth:.3,bevelEnabled:true,bevelSize:.08,bevelThickness:.1,bevelSegments:1});G.heart.translate(0,0,-.15);

// Junta muitas formas em uma malha só (rápido para tablets)
const CODES={WIN:10,LAMP:20,BULB0:30,BULB1:31,BULB2:32,BULB3:33,BULB4:34};
class Batch{constructor(){this.p=[];this.n=[];this.c=[]}
  add(geo,col,x=0,y=0,z=0,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0){if(geo===G.sph){const q=Math.max(sx,sy,sz);if(Batch.hi){if(q>.07)geo=G.sphH}else if(q<.12)geo=G.lo}const cd=CODES[col],g=geo.index?(geo._ni??=geo.toNonIndexed()):geo,P=g.attributes.position.array,N=g.attributes.normal.array,
      m=Batch.m.compose(Batch.v.set(x,y,z),Batch.q.setFromEuler(Batch.e.set(rx,ry,rz)),Batch.s.set(sx,sy,sz)).elements,c=cd?Batch.col.setRGB(cd,cd,cd):Batch.col.set(col);if(this.vary===col&&(geo===G.lo||geo===G.sph||geo===G.sphH)){this.vk=(this.vk||0)+1;const vv=(this.vk*.618)%1;c.r*=1.02+vv*.2;c.g*=.96+vv*.24;c.b*=.95+vv*.3}
    const q=new THREE.Matrix4().makeRotationFromQuaternion(Batch.q).elements;
    for(let i=0;i<P.length;i+=3){const a=P[i],b=P[i+1],d=P[i+2];this.p.push(m[0]*a+m[4]*b+m[8]*d+m[12],m[1]*a+m[5]*b+m[9]*d+m[13],m[2]*a+m[6]*b+m[10]*d+m[14]);
      let u=N[i]/sx,v=N[i+1]/sy,w=N[i+2]/sz;const X=q[0]*u+q[4]*v+q[8]*w,Y=q[1]*u+q[5]*v+q[9]*w,Z=q[2]*u+q[6]*v+q[10]*w,l=Math.hypot(X,Y,Z)||1;this.n.push(X/l,Y/l,Z/l);this.c.push(c.r,c.g,c.b)}return this}
  box(col,x,y,z,w,h,d,ry=0){return this.add(rbox(w,h,d),col,x,y,z,1,1,1,0,ry)}
  // divide o cenário grande em blocos: só o que aparece na tela é desenhado
  chunks(C=38){const g=new Group(),B={};for(let i=0;i<this.p.length;i+=9){const k=Math.floor((this.p[i]+this.p[i+3]+this.p[i+6])/3/C)+','+Math.floor((this.p[i+2]+this.p[i+5]+this.p[i+8])/3/C);const q=B[k]??=new Batch();for(let j=0;j<9;j++){q.p.push(this.p[i+j]);q.n.push(this.n[i+j]);q.c.push(this.c[i+j])}}for(const k in B)g.add(B[k].mesh());this.p=this.n=this.c=null;return g}
  mesh(shadow=true){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));
    const m=new Mesh(g,VMAT);m.castShadow=shadow;m.receiveShadow=true;this.p=this.n=this.c=null;return m}}
Batch.m=new THREE.Matrix4();Batch.v=new Vector3();Batch.s=new Vector3();Batch.q=new THREE.Quaternion();Batch.e=new THREE.Euler();Batch.col=new Color();
const part=fn=>{const b=new Batch();fn(b);return b.mesh()};
function mk(geo,m,x=0,y=0,z=0,s=1){const o=new Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);o.castShadow=true;o.receiveShadow=true;return o}
function disposeWorld(g){g.traverse(o=>{if(o.isMesh&&o.material===VMAT)o.geometry.dispose();if(o.material?.map){o.material.map.dispose();o.material.dispose()}});scene.remove(g)}
function sign(text,bg='#fff3d6',fg='#4a2545',w=3.4){const c=document.createElement('canvas');c.width=512;c.height=120;const x=c.getContext('2d');x.fillStyle=bg;x.beginPath();x.roundRect(4,4,504,112,34);x.fill();x.lineWidth=8;x.strokeStyle=fg;x.stroke();
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let s=64;do{x.font=`800 ${s}px Baloo, sans-serif`;s-=3}while(x.measureText(text).width>460);x.fillText(text,256,66);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new Mesh(new THREE.PlaneGeometry(w,w*120/512),new THREE.MeshBasicMaterial({map:t,transparent:true,side:THREE.DoubleSide}))}

// ───────── Partículas ─────────
const PN=260,pm=new THREE.InstancedMesh(G.oct,new THREE.MeshBasicMaterial({color:'#fff'}),PN);pm.frustumCulled=false;scene.add(pm);
const parts=Array.from({length:PN},()=>({t:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,l:1,g:0}));let pi=0;const M4=new THREE.Matrix4(),COL=new Color();
for(let i=0;i<PN;i++)pm.setColorAt(i,COL.set('#fff'));
function puff(x,y,z,col='#fff',n=12,sp=3,s=.12,g=5,l=.7){for(let i=0;i<n;i++){const p=parts[pi],a=Math.random()*TAU,u=Math.random();Object.assign(p,{t:l,l,x,y,z,vx:Math.cos(a)*sp*u,vz:Math.sin(a)*sp*u,vy:sp*(.3+Math.random()*.8),s:s*(.6+Math.random()*.8),g});pm.setColorAt(pi,COL.set(Array.isArray(col)?col[i%col.length]:col));pi=(pi+1)%PN}pm.instanceColor.needsUpdate=true}
const PARTY=['#ffd35c','#ff7f6e','#6fd6c5','#b98cf0','#ffffff'];
function tickParts(dt){for(let i=0;i<PN;i++){const p=parts[i];if(p.t>0){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=p.g*dt;const s=Math.max(0,p.t/p.l)*p.s;M4.makeScale(s,s,s).setPosition(p.x,p.y,p.z)}else M4.makeScale(0,0,0);pm.setMatrixAt(i,M4)}pm.instanceMatrix.needsUpdate=true}
