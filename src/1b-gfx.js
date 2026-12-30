// ───────── Imagem: neve que cintila, céu, gelo, brilho e cor ─────────
const U={uTime:{value:0},uNight:{value:0},uRim:{value:new Color('#cfe4ff')},uAur:{value:.35}};
const NOISE=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15;}`;
function patch(m,ground){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vWN;').replace('#include <project_vertex>','#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=normalize(mat3(modelMatrix)*objectNormal);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vWN;uniform float uTime,uNight;uniform vec3 uRim;\n'+NOISE).replace('#include <opaque_fragment>',`
  vec3 Vd=normalize(vViewPosition);float up=normalize(vWN).y,dist=length(vViewPosition);
  #ifdef USE_COLOR
  float code=vColor.r;
  #else
  float code=0.;
  #endif
  if(code>5.){ // janelas, lampiões e luzinhas
    vec3 warm=vec3(1.9,1.15,.42);
    if(code<15.){float g=.5+.5*sin(vWP.x*3.+vWP.y*5.);outgoingLight=mix(mix(vec3(.22,.55,.78),vec3(.62,.86,.96),g*.5+up*.2+.2),warm*(.82+.18*g),uNight);}
    else if(code<25.)outgoingLight=mix(vec3(1.,.86,.55),vec3(2.4,1.6,.7),uNight);
    else{float k=mod(code-30.+.5,5.);k=floor(k);vec3 c=k<1.?vec3(1.,.35,.28):k<2.?vec3(1.,.75,.2):k<3.?vec3(.3,.85,.6):k<4.?vec3(.35,.6,1.):vec3(.75,.5,1.);float tw=.65+.35*sin(uTime*2.2+floor(vWP.x*3.)*1.7+k);outgoingLight=c*(.8+uNight*1.5)*tw;}
  }else{
    outgoingLight=min(outgoingLight,vec3(1.));float fr=pow(1.-clamp(dot(normal,Vd),0.,1.),3.);
    ${ground?`float d1=fbm(vWP.xz*.16),d2=fbm(vWP.xz*.9+d1*3.),rp=sin((vWP.x*.8+vWP.z*.45+d1*9.)*3.2)*.5+.5;
    outgoingLight*=.93+.13*d1;outgoingLight=mix(outgoingLight,outgoingLight*vec3(.86,.92,1.03),smoothstep(.45,.8,d2)*.55);outgoingLight+=vec3(.022,.026,.03)*rp*smoothstep(.35,.7,d1);`
    :`outgoingLight+=uRim*fr*(.16+.34*clamp(up+.5,0.,1.))*(.35+.65*diffuseColor.rgb);`}
    float lum=dot(diffuseColor.rgb,vec3(.3333)),w=smoothstep(.55,.82,lum)*smoothstep(.2,.65,up)*(1.-smoothstep(16.,34.,dist));
    if(w>.01){vec2 cell=floor(vWP.xz*19.);float a=h1(cell),b=h1(cell+31.7);vec3 L=normalize(vec3(a-.5,.55+b*.5,h1(cell+77.1)-.5));vec2 f=fract(vWP.xz*19.)-.5;float s=pow(max(0.,dot(L,normalize(cameraPosition-vWP))),70.)*step(.72,b)*(1.-smoothstep(.12,.42,length(f)));outgoingLight+=w*s*mix(vec3(1.6,1.65,1.8),vec3(.9,1.15,1.7),uNight);}
  }
  #include <opaque_fragment>`)};m.customProgramCacheKey=()=>ground?'neve':'vale';return m}
patch(VMAT,false);const GMAT=patch(new THREE.MeshToonMaterial({vertexColors:true,gradientMap:grad}),true);
{const L=64,d=new Uint8Array(L);for(let i=0;i<L;i++){const x=i/(L-1),st=(a,b)=>smooth((x-a)/(b-a));d[i]=82+st(.18,.36)*72+st(.44,.62)*62+st(.78,.95)*39}const g=new THREE.DataTexture(d,L,1,THREE.RedFormat);g.minFilter=g.magFilter=THREE.LinearFilter;g.needsUpdate=true;VMAT.gradientMap=GMAT.gradientMap=g;Batch.grad=g}
G.sphH=new THREE.SphereGeometry(1,24,16);G.smile=new THREE.TorusGeometry(1,.2,6,14,Math.PI);G.smile.rotateZ(Math.PI);
const hiQ=fn=>{const o=Batch.hi;Batch.hi=true;try{return fn()}finally{Batch.hi=o}};

// Céu com sol, lua, estrelas, nuvens finas e aurora
const SKYU={...U,uTop:{value:new Color('#6fb3ea')},uBot:{value:new Color('#dcefff')},uSun:{value:new Vector3(.35,.5,-.8)}};
const sky=new Mesh(new THREE.SphereGeometry(385,32,20),new THREE.ShaderMaterial({uniforms:SKYU,side:THREE.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform float uTime,uNight,uAur;uniform vec3 uTop,uBot,uSun;${NOISE}
 void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(uBot,uTop,smoothstep(-.02,.55,y));
 float s=max(0.,dot(n,normalize(uSun)));vec3 disc=mix(vec3(1.5,1.35,1.05),vec3(1.25,1.3,1.5),uNight);c+=disc*(smoothstep(.9975,.9985,s)*1.1+pow(s,mix(60.,220.,uNight))*.35+pow(s,8.)*.12*(1.-uNight));
 vec2 p=n.xz/(max(y,.02)+.32);if(y>0.){float cl=smoothstep(.52,.82,fbm(p*vec2(1.6,3.2)+uTime*.012));c=mix(c,mix(vec3(1.),uTop*1.5,uNight*.85),cl*.55*smoothstep(0.,.18,y));
 vec2 g=floor(p*70.);float st=step(.986,h1(g))*(1.-smoothstep(.1,.45,length(fract(p*70.)-.5)));c+=st*uNight*(.7+.6*sin(uTime*2.+h1(g+3.)*40.))*smoothstep(.02,.2,y);
 float a=0.;vec3 ac=vec3(0.);for(int i=0;i<3;i++){float f=float(i);float w=fbm(vec2(p.x*(.7+f*.2)+f*4.+uTime*.018,p.y*.35+uTime*.01));float l=1.-abs(p.y*.55+f*.42-.55-(w-.5)*2.4);float b=pow(max(0.,l),9.)*(.55+.45*vn(vec2(p.x*9.+w*6.,uTime*.25+f)));ac+=b*mix(vec3(.18,.95,.68),vec3(.62,.4,1.),clamp(f*.4+w*.5,0.,1.));}c+=ac*uAur*smoothstep(.02,.25,y);}
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));sky.frustumCulled=false;sky.renderOrder=-10;scene.add(sky);
const _bot=new Color(),_top=new Color();
function setSky(col,night,top){_bot.set(col);SKYU.uBot.value.copy(_bot).lerp(COL.set('#ffffff'),night>.5?.04:.22);SKYU.uTop.value.copy(top?_top.set(top):_top.copy(_bot).multiplyScalar(night>.5?.42:.62));U.uNight.value=night;U.uAur.value=.12+night*.95}

// Gelo do lago
const ICEU={...U,uFog:{value:new Color('#b9dcf5')},uNear:{value:45},uFar:{value:165}};
const ICEM=new THREE.ShaderMaterial({uniforms:ICEU,vertexShader:'varying vec3 w;varying vec3 v;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 m=viewMatrix*q;v=m.xyz;gl_Position=projectionMatrix*m;}',
 fragmentShader:`varying vec3 w;varying vec3 v;uniform float uTime,uNight,uNear,uFar,uAur;uniform vec3 uFog;${NOISE}
 vec2 vor(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 g=vec2(float(i),float(j)),o=vec2(h1(n+g),h1(n+g+9.1));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}
 void main(){vec3 V=normalize(cameraPosition-w);float n=fbm(w.xz*.35);vec2 q=vor(w.xz*.42+n*.9),q2=vor(w.xz*1.3+n);float cr=(1.-smoothstep(.0,.035,q.y-q.x))*.7+(1.-smoothstep(.0,.03,q2.y-q2.x))*.18;
 vec3 deep=mix(vec3(.10,.42,.62),vec3(.04,.12,.34),uNight),li=mix(vec3(.50,.82,.94),vec3(.16,.34,.66),uNight);vec3 c=mix(deep,li,.35+n*.6);
 vec2 par=w.xz-V.xz/max(.2,V.y)*.5;float bub=smoothstep(.78,.86,vn(par*2.6))*.22;c+=bub;c=mix(c,vec3(.93,.98,1.)*(1.-uNight*.45),cr*.75);
 vec3 R=reflect(-V,normalize(vec3((n-.5)*.10,1.,(vn(w.xz*.5)-.5)*.10)));float fr=.12+.6*pow(1.-max(0.,V.y),3.);vec3 sk=mix(vec3(.80,.92,1.),vec3(.12,.18,.42),uNight);float ab=pow(max(0.,1.-abs(R.x*1.4+.3*sin(uTime*.12+w.z*.12)+(n-.5))),5.);sk+=ab*uAur*mix(vec3(.2,1.,.7),vec3(.6,.4,1.),n);c=mix(c,sk,fr);
 float sp=pow(max(0.,dot(R,normalize(vec3(.38,.8,.47)))),90.);c+=sp*vec3(1.4,1.3,1.1)*(1.-uNight*.5);float gl=step(.985,h1(floor(w.xz*14.)))*pow(max(0.,sin(uTime*1.5+h1(floor(w.xz*14.)+2.)*40.)),6.);c+=gl*.5;
 c=mix(c,uFog,smoothstep(uNear,uFar,-v.z));gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`});

// Brilho e acabamento de cor (desliga sozinho se o aparelho ficar lento)
const post={on:true,rt:null};const FSQ=new Mesh(new THREE.PlaneGeometry(2,2)),FSC=new THREE.OrthographicCamera(-1,1,1,-1,0,1),FSS=new THREE.Scene();FSQ.frustumCulled=false;FSS.add(FSQ);
const fsm=(u,f)=>new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;'+f});
const pB=fsm({t:{value:null},px:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px;c+=min(texture2D(t,u+o).rgb,vec3(4.));}c*=.25;float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.02,1.7,m),1.);}');
const pG=fsm({t:{value:null},d:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.38).rgb+texture2D(t,u-d*1.38).rgb)*.316;c+=(texture2D(t,u+d*3.23).rgb+texture2D(t,u-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}');
const pC=fsm({t:{value:null},b:{value:null},b2:{value:null},uNight:U.uNight,asp:{value:1}},`uniform sampler2D t,b,b2;uniform float uNight,asp;void main(){vec3 c=texture2D(t,u).rgb+texture2D(b,u).rgb*.55+texture2D(b2,u).rgb*.75;
 c=c/(1.+max(0.,max(c.r,max(c.g,c.b))-1.)*.55);float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.13);c=mix(c*vec3(.93,.97,1.07),c*vec3(1.03,1.,.97),smoothstep(.08,.7,l));c=mix(c,c*c*(3.-2.*c),.16);
 vec2 q=(u-.5)*vec2(min(asp,1.4),1.);c*=1.-smoothstep(.45,1.05,length(q))*(.2+uNight*.16);gl_FragColor=vec4(max(c,0.),1.);
 #include <colorspace_fragment>
 }`);
function sizePost(){post.rt?.dispose();post.a?.forEach(r=>r.dispose());post.rt=null;if(!post.on)return;const v=renderer.getDrawingBufferSize(new THREE.Vector2()),o={type:THREE.HalfFloatType};post.rt=new THREE.WebGLRenderTarget(v.x,v.y,{...o,samples:4});post.a=[4,4,10,10].map(k=>new THREE.WebGLRenderTarget(Math.max(2,v.x/k|0),Math.max(2,v.y/k|0),{...o,depthBuffer:false}));pC.uniforms.asp.value=v.x/v.y}
function pass(m,to){FSQ.material=m;renderer.setRenderTarget(to);renderer.render(FSS,FSC)}
function draw(){U.uTime.value=performance.now()/1000;sky.position.copy(camera.position);sky.visible=scene.background&&document.body.dataset.w!=='dungeon';ICEU.uFog.value.copy(scene.fog.color);ICEU.uNear.value=scene.fog.near;ICEU.uFar.value=scene.fog.far;
  if(!post.on||!post.rt){renderer.setRenderTarget(null);renderer.render(scene,camera);return}
  renderer.setRenderTarget(post.rt);renderer.render(scene,camera);const[a,b,c,d]=post.a,B=(s,h,w)=>{pG.uniforms.t.value=s.texture;pG.uniforms.d.value.set(1/w.width,0);pass(pG,h);pG.uniforms.t.value=h.texture;pG.uniforms.d.value.set(0,1/w.height);pass(pG,w)};
  pB.uniforms.t.value=post.rt.texture;pB.uniforms.px.value.set(1/post.rt.width,1/post.rt.height);pass(pB,a);B(a,b,a);B(a,d,c);B(c,d,c);pC.uniforms.t.value=post.rt.texture;pC.uniforms.b.value=a.texture;pC.uniforms.b2.value=c.texture;pass(pC,null)}

// Pegadas que ficam na neve
const TN=240,TRK=new THREE.InstancedMesh(new THREE.CircleGeometry(1,12).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#7f9fd2',transparent:true,opacity:.34,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),TN);TRK.frustumCulled=false;scene.add(TRK);let tki=0;const tQ=new THREE.Quaternion(),tE=new THREE.Euler(),tV=new Vector3(),tS=new Vector3();for(let i=0;i<TN;i++)TRK.setMatrixAt(i,M4.makeScale(0,0,0));
function track(x,y,z,yaw,w=.1,l=.16,px=0,rz=0){tE.set(px,yaw,rz,'YXZ');M4.compose(tV.set(x,y+.025,z),tQ.setFromEuler(tE),tS.set(w,1,l));TRK.setMatrixAt(tki,M4);tki=(tki+1)%TN;TRK.instanceMatrix.needsUpdate=true}
function clearTracks(){for(let i=0;i<TN;i++)TRK.setMatrixAt(i,M4.makeScale(0,0,0));TRK.instanceMatrix.needsUpdate=true}
