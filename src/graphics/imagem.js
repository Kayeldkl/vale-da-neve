// ───────── Imagem: luz de cinema, reflexos, sombra de contato, névoa e brilho ─────────
const NIVEL={medio:{pr:[1,1.75],mp:3.2,longe:[52,185],gente:38,sombra:1536,tex:256,hq:0,post:0,ao:0,luzes:2},alto:{pr:[1.25,2.25],mp:6,longe:[62,215],gente:60,sombra:3072,tex:256,hq:1,post:1,ao:8,luzes:3},ultra:{pr:[1.75,3],mp:10,longe:[72,250],gente:85,sombra:4096,tex:512,hq:1,post:1,ao:16,luzes:4,pontos:1}};
const TOQUE=matchMedia('(pointer:coarse)').matches;let autoN=TOQUE?'medio':'alto';try{const a=localStorage.getItem('valebrisa-gfx2');if(NIVEL[a])autoN=a}catch{}
const nivel=()=>({leve:'medio',linda:'alto',medio:'medio',alto:'alto',ultra:'ultra'})[S.opt.quality]||autoN;
let QG=null,texN=0;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.92;
// céu procedural que vira mapa de reflexos (HDR)
function hdEnv(top,mid,chao,solC,forca){const s=new THREE.Scene(),m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,toneMapped:false,uniforms:{a:{value:new Color(top)},b:{value:new Color(mid)},c:{value:new Color(chao)},d:{value:new Color(solC)},f:{value:forca}},vertexShader:'varying vec3 d0;void main(){d0=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 d0;uniform vec3 a,b,c,d;uniform float f;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
  void main(){vec3 v=normalize(d0);vec3 k=v.y>0.?mix(b,a,pow(v.y,.55)):mix(b*.8,c,min(1.,-v.y*3.));float cl=smoothstep(.45,.8,n(v.xz/(abs(v.y)+.25)*2.)*.6+n(v.xz/(abs(v.y)+.25)*5.)*.4);if(v.y>0.)k=mix(k,b*1.5,cl*.7);float s=max(0.,dot(v,normalize(vec3(.38,.62,.47))));k+=d*(pow(s,420.)*f+pow(s,24.)*f*.05);float r=smoothstep(.75,.95,v.z*-.6+v.y*.55)*.0;gl_FragColor=vec4(k+r,1.);}`});
  const o=new Mesh(new THREE.SphereGeometry(10,48,32),m);s.add(o);const g=new THREE.PMREMGenerator(renderer),t=g.fromScene(s,.01).texture;g.dispose();m.dispose();return t}
const ENV={dia:hdEnv('#4f9be8','#d8ecff','#c9d6ea','#fff0d0',42),noite:hdEnv('#0d1a4a','#3b4f9c','#26345f','#cfe0ff',12),gruta:hdEnv('#24408c','#4f78c9','#1d2c5c','#bfe0ff',9)};scene.environment=ENV.dia;

function resize(){const k=nivel(),q=NIVEL[k],w=innerWidth,h=innerHeight;QG=q;PR=Math.min(clamp((devicePixelRatio||1)*(k==='ultra'?1.25:1),...q.pr),Math.sqrt(q.mp*1e6/Math.max(1,w*h)));if(S.opt.quality==='auto')PR=Math.max(Math.min(PR,.75),PR*RESN[resN]);renderer.setPixelRatio(PR);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  if(texN!==q.tex){texN=q.tex;HU.tA.value?.dispose();HU.tB.value?.dispose();[HU.tA.value,HU.tB.value]=pbrTextures(q.tex)}
  for(const t of[HU.tA.value,HU.tB.value]){const n=q.hq?8:4;if(t.anisotropy!==n){t.anisotropy=n;t.needsUpdate=true}}
  HDM.forEach(m=>{if(m.defines.HQ!==q.hq){m.defines.HQ=q.hq;m.needsUpdate=true}});
  if(sun.shadow.mapSize.x!==q.sombra){sun.shadow.mapSize.set(q.sombra,q.sombra);sun.shadow.map?.dispose();sun.shadow.map=null}sun.castShadow=!(S.opt.quality==='auto'&&noShadow);sun.shadow.radius=q.pontos?2.4:1.8;
  post.on=!!q.post;sizePost()}
// resolução que se ajusta sozinha: sobe enquanto o aparelho aguenta e desce se engasgar
const RESN=[.5,.6,.7,.8,.9,1];let resN=TOQUE?3:4,escTeto=5,ajN=0,ajS=0,aj30=0,ajBom=0,ajAnt=0,ajFim=0,ajPula=0,ajMau=0;try{const a=JSON.parse(localStorage.getItem('valebrisa-gfx3')||'null');if(a&&RESN[a[0]])[resN,escTeto]=a}catch{}
const longe=()=>QG?.longe||[45,165];
function ajuste(raw){if(S.opt.quality!=='auto'||ajFim||!document.hasFocus()||document.hidden||raw>.4||UI.modal||G2.mode!=='play'){ajN=ajS=aj30=0;return}
  if(ajPula>0){ajPula--;return}ajN++;ajS+=raw;if(Math.abs(raw-1/30)<.0011)aj30++;if(ajN<75)return;const a=ajS/ajN,preso=aj30/ajN>.85;ajN=ajS=aj30=0;const muda=()=>{ajPula=25;resize();try{localStorage.setItem('valebrisa-gfx3',JSON.stringify([resN,escTeto]));localStorage.setItem('valebrisa-gfx',JSON.stringify([autoPR,noShadow,noPost]));localStorage.setItem('valebrisa-gfx2',autoN)}catch{}};
  if(preso&&!noShadow){ajBom=0;return}
  if(a>.0285&&++ajMau<2)return;if(a>.0285){ajBom=ajMau=0;const ant=ajAnt;ajAnt=a;if(resN>0&&!(ant&&a>ant*.94)){escTeto=Math.max(0,resN-1);resN=escTeto;return muda()}ajAnt=0;if(autoN==='ultra'||autoN==='alto'){autoN='medio';resN=escTeto=3}else if(!noShadow)noShadow=true;else if(resN>0)resN=escTeto=0;else{ajFim=1;return}return muda()}
  ajAnt=ajMau=0;if(a<.0190&&++ajBom>=4&&resN<escTeto){ajBom=0;resN++;muda()}}
function sizePost(){post.rt?.depthTexture?.dispose();post.rt?.dispose();post.a?.forEach(r=>r.dispose());post.ao?.dispose();post.rt=null;if(!post.on)return;const v=renderer.getDrawingBufferSize(new THREE.Vector2()),o={type:THREE.HalfFloatType};
  post.rt=new THREE.WebGLRenderTarget(v.x,v.y,{...o,samples:4});post.rt.depthTexture=new THREE.DepthTexture(v.x,v.y);post.a=[3,3,8,8].map(k=>new THREE.WebGLRenderTarget(Math.max(2,v.x/k|0),Math.max(2,v.y/k|0),{...o,depthBuffer:false}));post.ao=new THREE.WebGLRenderTarget(Math.max(2,v.x>>1),Math.max(2,v.y>>1),{depthBuffer:false});hdC.uniforms.asp.value=v.x/v.y;hdC.uniforms.px.value.set(2/v.x,2/v.y);hdA.defines.NS=QG.ao;hdA.needsUpdate=true}
// só brilha o que foi marcado como luz (alfa)
const hdB=fsm({t:{value:null},px:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px;vec4 s=texture2D(t,u+o);float m=max(s.r,max(s.g,s.b));c+=min(s.rgb,vec3(6.))*clamp(s.a,0.,1.)*smoothstep(1.02,1.6,m);}gl_FragColor=vec4(c*.25,1.);}');
const HP={d:{value:null},iP:{value:new THREE.Matrix4()},iV:{value:new THREE.Matrix4()},P:{value:new THREE.Matrix4()}};
const PROF='uniform sampler2D d;uniform mat4 iP,iV,P;vec3 vp(vec2 q){float z=texture2D(d,q).r;vec4 c=iP*vec4(vec3(q,z)*2.-1.,1.);return c.xyz/c.w;}';
const hdA=fsm({...HP},PROF+`void main(){vec3 p=vp(u);if(p.z<-60.){gl_FragColor=vec4(1.);return;}vec3 n=normalize(cross(dFdx(p),dFdy(p)));float r=.55,an=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,o=0.;vec2 sc=vec2(P[0][0],P[1][1])*.5*r/-p.z;sc=min(sc,vec2(.12));
 for(int i=0;i<NS;i++){float f=(float(i)+.5)/float(NS),a=an+f*6.283*2.4;vec2 q=u+vec2(cos(a),sin(a))*sc*sqrt(f);vec3 v=vp(q)-p;float l=length(v);o+=max(0.,dot(n,v)/(l+.001)-.12)*smoothstep(r*2.2,r*.4,l);}
 float k=1.-clamp(o/float(NS)*1.9,0.,.8);gl_FragColor=vec4(mix(k,1.,smoothstep(30.,60.,-p.z)));}`);hdA.defines={NS:8};
const NL=4,hdL=Array.from({length:NL},()=>new Vector3(0,-99,0));
const hdC=fsm({t:{value:null},b:{value:null},b2:{value:null},ao:{value:null},...HP,uNight:U.uNight,uTime:U.uTime,asp:{value:1},px:{value:new THREE.Vector2()},ab:{value:0},olho:{value:new Vector3()},sol:{value:new Vector3(.4,.7,.4)},nevoa:{value:new Color()},nv:{value:.02},L:{value:hdL},Lc:{value:new Color('#ff9a3c')},lf:{value:0}},
 PROF+`uniform sampler2D t,b,b2,ao;uniform float uNight,uTime,asp,ab,nv,lf;uniform vec2 px;uniform vec3 olho,sol,nevoa,L[${NL}],Lc;
 float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
 void main(){vec2 q=u-.5;vec3 c;if(ab>.01){vec2 o=q*dot(q,q)*ab*.05;c=vec3(texture2D(t,u+o).r,texture2D(t,u).g,texture2D(t,u-o).b);}else{c=texture2D(t,u).rgb;vec2 e=px*.5;vec3 a1=texture2D(t,u+vec2(e.x,0.)).rgb,a2=texture2D(t,u-vec2(e.x,0.)).rgb,a3=texture2D(t,u+vec2(0.,e.y)).rgb,a4=texture2D(t,u-vec2(0.,e.y)).rgb;vec3 mn=min(c,min(min(a1,a2),min(a3,a4))),mx=max(c,max(max(a1,a2),max(a3,a4)));c=clamp(c+(c-(a1+a2+a3+a4)*.25)*.75,mn*.92,mx*1.06);}
 float A=0.;A+=texture2D(ao,u+px*vec2(-1.,-1.)).r+texture2D(ao,u+px*vec2(1.,-1.)).r+texture2D(ao,u+px*vec2(-1.,1.)).r+texture2D(ao,u+px*vec2(1.,1.)).r;c*=mix(vec3(.10,.12,.24),vec3(1.),A*.25);
 vec3 p=vp(u);float d=length(p);vec3 rd=normalize((iV*vec4(p,0.)).xyz);d=min(d,120.);
 // névoa baixa em camadas
 float k=.55,y0=olho.y,ry=abs(rd.y)<.002?.002:rd.y;float od=nv*exp(-max(0.,y0)*k*.35)*(1.-exp(-d*ry*k*.35))/(ry*k*.35);vec3 w=olho+rd*d;od*=.6+.8*vn(w.xz*.09+uTime*.05)*vn(w.xz*.03-uTime*.02+4.)*1.6;float fo=1.-exp(-max(0.,od));float sg=pow(max(0.,dot(rd,normalize(sol))),6.);c=mix(c,nevoa*(1.+sg*.9)+vec3(.35,.22,.08)*sg*(1.-uNight),clamp(fo,0.,.55));
 // luz das tochas espalhada no ar
 if(lf>0.)for(int i=0;i<${NL};i++){vec3 e=olho-L[i];float B=dot(rd,e),s=1./sqrt(max(.02,dot(e,e)-B*B));float g=s*(atan((d+B)*s)-atan(B*s));c+=Lc*g*.028*lf;}
 c+=texture2D(b,u).rgb*.42+texture2D(b2,u).rgb*.6;
 float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.16);c*=mix(vec3(.94,.98,1.07),vec3(1.05,1.,.95),smoothstep(.1,.9,l));
 vec2 vq=q*vec2(min(asp,1.4),1.);c*=1.-smoothstep(.5,1.1,length(vq))*(.30+uNight*.12);{float L=dot(c,vec3(.25,.65,.10));c=mix(vec3(L),c,1.32);c=pow(max(c,0.)/.42,vec3(1.16))*.42;c*=mix(mix(vec3(.90,.98,1.10),vec3(1.06,1.005,.93),smoothstep(.12,.75,L)),vec3(1.),uNight);}gl_FragColor=vec4(max(c,0.),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(h1(gl_FragCoord.xy+fract(uTime))-.5)/255.;
 }`);
let abT=0;Snd.fx=(f=>function(k,...a){if(k==='hit'||k==='hurt')abT=1;return f.call(this,k,...a)})(Snd.fx);

// luz das tochas: as mais próximas acendem de verdade
const fogo=Array.from({length:4},(_,i)=>{const p=new THREE.PointLight('#ff9f4a',0,11,1.6);if(i===0){p.shadow.mapSize.set(512,512);p.shadow.bias=-.004;p.shadow.normalBias=.06}scene.add(p);return p});let fT=0,fL=[];
const luzesDe=g=>g._lz??=(()=>{const o=[];g.updateMatrixWorld(true);g.traverse(m=>m.userData.luzes?.forEach(l=>o.push(new Vector3(...l).applyMatrix4(m.matrixWorld))));return o})();
// poeira de luz e brasas no ar
const PÓ=220,poG=new THREE.BufferGeometry();{const a=new Float32Array(PÓ*3),b=new Float32Array(PÓ);for(let i=0;i<PÓ;i++){a[i*3]=Math.random()*24;a[i*3+1]=Math.random()*9;a[i*3+2]=Math.random()*24;b[i]=Math.random()}poG.setAttribute('position',new THREE.Float32BufferAttribute(a,3));poG.setAttribute('s',new THREE.Float32BufferAttribute(b,1))}
const poM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{c:{value:new Vector3()},uTime:U.uTime,uNight:U.uNight,h:{value:600},br:{value:0}},vertexShader:`attribute float s;uniform vec3 c;uniform float uTime,h,br;varying float a,k;void main(){vec3 p=position;float e=step(1.-br*.45,s);p.y+=uTime*mix(-.12,.9,e)*(.4+s);p.x+=sin(uTime*.5+s*40.)*.7;p.z+=cos(uTime*.4+s*70.)*.7;p=mod(p-c,vec3(24.,9.,24.))+c-vec3(12.,2.,12.);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=(.035+.03*s)*h/-m.z;k=e;a=(.35+.65*sin(uTime*(1.+s*2.)+s*90.))*smoothstep(1.5,4.,-m.z)*(1.-smoothstep(16.,24.,-m.z));}`,
 fragmentShader:'varying float a,k;uniform float uNight;void main(){float r=length(gl_PointCoord-.5);float g=smoothstep(.5,.05,r);gl_FragColor=vec4(mix(mix(vec3(1.,.93,.7)*.5,vec3(.6,.8,1.)*.9,uNight),vec3(3.2,1.1,.25),k)*g*max(0.,a),g*k);}'});
const po=new THREE.Points(poG,poM);po.frustumCulled=false;scene.add(po);

let envT='';
function luzHD(){const dg=W.type==='dungeon',lar=W.type==='lar'&&W.key!=='quintal',n=U.uNight.value,dk=dg?(W.T.dark||0):0,k=dk>.3?'gruta':n>.5?'noite':'dia';if(k!==envT){envT=k;scene.environment=ENV[k]}
  scene.environmentIntensity=k==='dia'?lerp(.62,.5,Math.min(1,n*2)):k==='noite'?lerp(.75,1.05,(n-.5)*2):1;HU.uTime.value=U.uTime.value;HU.uNight.value=lar?.55:Math.max(n,dk);HU.uSnow.value=lar?0:dg?(W.T.nv??1):1;
  const h=G2.act?.pos;if(W.group&&h){const L=luzesDe(W.group);if(L.length){L.forEach(l=>l.d=(l.x-h.x)**2+(l.z-h.z)**2);fL=L.slice().sort((a,b)=>a.d-b.d).slice(0,QG.luzes)}else fL=[]}
  const f=lar?.5:Math.max(n,dg?Math.max(.35,dk):0),t=U.uTime.value;fogo.forEach((p,i)=>{const l=fL[i];if(l){p.position.copy(l);p.position.y+=.05;p.intensity=16*f*(.9+.1*Math.sin(t*11+i*4)*Math.sin(t*7.3+i))}else p.intensity=0;p.visible=i<QG.luzes;p.castShadow=!!QG.pontos&&i===0&&f>.3;hdL[i].copy(l||hdL[i].set(0,-99,0))});hdC.uniforms.lf.value=f>.05?f:0;
  poM.uniforms.c.value.copy(camera.position).addScaledVector(camera.getWorldDirection(VVh),9);poM.uniforms.h.value=innerHeight*PR;poM.uniforms.br.value=Math.max(dk,n)*(fL.length?1:.3);po.visible=!lar&&!!QG.post}
const VVh=new Vector3();
function draw(){U.uTime.value=performance.now()/1000;sky.position.copy(camera.position);sky.visible=scene.background&&document.body.dataset.w!=='dungeon';ICEU.uFog.value.copy(scene.fog.color);ICEU.uNear.value=scene.fog.near;ICEU.uFar.value=scene.fog.far;
  luzHD();const a0=hemi.intensity,s0=sun.intensity;hemi.intensity*=.22;sun.intensity*=1.36;abT*=.86;
  HU.uAl.value=post.on&&post.rt?0:1;if(!post.on||!post.rt){renderer.setRenderTarget(null);renderer.render(scene,camera);hemi.intensity=a0;sun.intensity=s0;return}
  renderer.setRenderTarget(post.rt);renderer.render(scene,camera);hemi.intensity=a0;sun.intensity=s0;
  const[a,b,c,e]=post.a,B=(s,h,w)=>{pG.uniforms.t.value=s.texture;pG.uniforms.d.value.set(1/w.width,0);pass(pG,h);pG.uniforms.t.value=h.texture;pG.uniforms.d.value.set(0,1/w.height);pass(pG,w)},un=hdC.uniforms;
  HP.d.value=post.rt.depthTexture;HP.iP.value.copy(camera.projectionMatrixInverse);HP.iV.value.copy(camera.matrixWorld);HP.P.value.copy(camera.projectionMatrix);pass(hdA,post.ao);
  hdB.uniforms.t.value=post.rt.texture;hdB.uniforms.px.value.set(1/post.rt.width,1/post.rt.height);pass(hdB,a);B(a,b,a);B(a,e,c);B(c,e,c);
  un.t.value=post.rt.texture;un.b.value=a.texture;un.b2.value=c.texture;un.ao.value=post.ao.texture;un.ab.value=abT;un.olho.value.copy(camera.position);un.sol.value.subVectors(sun.position,sun.target.position);un.nevoa.value.copy(scene.fog.color).multiplyScalar(lerp(1.05,.8,U.uNight.value));un.nv.value=W.type==='lar'?0:W.type==='dungeon'?.014:.0048;pass(hdC,null);HU.uAl.value=1}
