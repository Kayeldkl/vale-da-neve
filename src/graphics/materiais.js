// ───────── Material único do cenário e dos personagens ─────────
const HU={tA:{value:null},tB:{value:null},uTime:{value:0},uNight:{value:0},uSnow:{value:1},uAl:{value:1}};
const HDEF={HQ:1};
//          liso neve pedra madei metal tecid couro pelo  pena escam pele  gelo cabel telha rebo  folha calca borda
const ESCT=[1.2, .45, .34,  .55,  2.2,  4.2,  4.6,  4.6,  2.6, 3.4,  5.0,  .6,  4.2,  .5,   .4,   1.2,  .42,  4.0, 4.4];
const GLSLT=`uniform mediump sampler2DArray tA,tB;uniform float uTime,uNight,uSnow,uAl;
const float ESCT[${TPN}]=float[${TPN}](${ESCT.map(v=>v.toFixed(3)).join()});
float hh1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float hvn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh1(i),hh1(i+vec2(1,0)),f.x),mix(hh1(i+vec2(0,1)),hh1(i+vec2(1,1)),f.x),f.y);}
void camada(int k,vec3 op,vec3 N,out vec4 A,out vec4 B,out vec3 Q){vec3 p=op*ESCT[k];float L=float(k);vec3 w=abs(N);
#if HQ>0
 w=pow(w,vec3(5.));w/=w.x+w.y+w.z;vec4 a=vec4(0.),b=vec4(0.);vec3 n=vec3(0.);
 vec2 dx,dy;
 {vec2 u=p.zy;vec4 s=texture(tB,vec3(u,L));vec3 t=vec3(s.xy*2.-1.,0.);t.z=sqrt(max(.05,1.-dot(t.xy,t.xy)));a+=texture(tA,vec3(u,L))*w.x;b+=s*w.x;n+=vec3(t.xy+N.zy,t.z*N.x).zyx*w.x;}
 {vec2 u=p.xz;vec4 s=texture(tB,vec3(u,L));vec3 t=vec3(s.xy*2.-1.,0.);t.z=sqrt(max(.05,1.-dot(t.xy,t.xy)));a+=texture(tA,vec3(u,L))*w.y;b+=s*w.y;n+=vec3(t.xy+N.xz,t.z*N.y).xzy*w.y;}
 {vec2 u=p.xy;vec4 s=texture(tB,vec3(u,L));vec3 t=vec3(s.xy*2.-1.,0.);t.z=sqrt(max(.05,1.-dot(t.xy,t.xy)));a+=texture(tA,vec3(u,L))*w.z;b+=s*w.z;n+=vec3(t.xy+N.xy,t.z*N.z)*w.z;}
 A=a;B=b;Q=normalize(n);
#else
 vec2 u;int ax=w.x>w.y&&w.x>w.z?0:w.y>w.z?1:2;vec2 dx=ax==0?dFdx(p.zy):ax==1?dFdx(p.xz):dFdx(p.xy),dy=ax==0?dFdy(p.zy):ax==1?dFdy(p.xz):dFdy(p.xy);u=ax==0?p.zy:ax==1?p.xz:p.xy;
 A=textureGrad(tA,vec3(u,L),dx,dy);B=textureGrad(tB,vec3(u,L),dx,dy);vec2 t=B.xy*2.-1.;Q=normalize(ax==0?vec3(N.x,t.y+N.y,t.x+N.z):ax==1?vec3(t.x+N.x,N.y,t.y+N.z):vec3(t+N.xy,N.z));
#endif
}`;
function hdPatch(m,chao){m.defines={...m.defines,...HDEF};m.onBeforeCompile=s=>{Object.assign(s.uniforms,HU);
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nattribute float tp;uniform float uTime;${chao?'':'flat '}varying float vTp;varying vec3 vOP,vON,vWP,vWN;`)
   .replace('#include <project_vertex>','{float fr=fract(tp);if(fr>.2&&fr<.3){float k=max(0.,-position.y);transformed.z-=k*k*(.10+.09*sin(uTime*3.1+position.y*7.+position.x*5.)+.04*sin(uTime*7.3-position.y*13.));transformed.x+=k*k*.05*sin(uTime*2.3+position.y*5.);}}vOP=position;vON=normal;vTp=tp;\n#include <project_vertex>\n{vec4 q=vec4(transformed,1.);vec3 n=objectNormal;\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;n=mat3(instanceMatrix)*n;\n#endif\nvWP=(modelMatrix*q).xyz;vWN=mat3(modelMatrix)*n;}');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\n${chao?'':'flat '}varying float vTp;varying vec3 vOP,vON,vWP,vWN;uniform mat3 normalMatrix;\n`+GLSLT)
   .replace('#include <color_fragment>',`#include <color_fragment>
   float code=vColor.r,hNeve=0.,hCav=1.;vec4 hA,hB;vec3 hN;vec3 oN=normalize(vON),wN=normalize(vWN);vec3 emis=vec3(0.);
   ${chao?`int tk=1;float pt=clamp(vTp,0.,1.);
    vec4 A2,B2;vec3 N2;camada(1,vOP,oN,hA,hB,hN);if(pt>.01){camada(16,vOP,oN,A2,B2,N2);float q=smoothstep(.35,.65,pt+(B2.z-.7)*.5+(hvn(vWP.xz*1.7)-.5)*.5);hA=mix(hA,A2,q);hB=mix(hB,B2,q);hN=normalize(mix(hN,N2,q));diffuseColor.rgb*=mix(vec3(1.),vec3(.80,.78,.80),q);}
    float d1=hvn(vWP.xz*.13)*.6+hvn(vWP.xz*.41)*.4;diffuseColor.rgb*=.94+.12*d1;`
   :`int tk=int(vTp+.5);camada(tk,vOP,oN,hA,hB,hN);`}
   if(code>5.){vec3 warm=vec3(3.4,1.75,.55);
     if(code<15.){float g=.5+.5*sin(vWP.x*3.+vWP.y*5.);emis=mix(vec3(1.15,.44,.0)*(.74+.16*g),warm*(.8+.25*g),uNight);diffuseColor.rgb=vec3(.10,.16,.22);hA.a=.06;}
     else if(code<25.){float f=.88+.12*sin(uTime*9.+vWP.x*7.)*sin(uTime*6.3+vWP.z*5.);emis=mix(vec3(1.7,1.05,.42),vec3(4.6,2.5,.85),uNight)*f;diffuseColor.rgb=vec3(.3);}
     else if(code>65.){emis=mix(vec3(3.,1.1,.2),vec3(4.,2.4,.7),.5+.5*sin(uTime*7.+vOP.x*30.));diffuseColor.rgb=vec3(.4,.1,0.);}
     else if(code>55.){float p=.7+.3*sin(uTime*2.4+vOP.y*9.);emis=vec3(.25,1.5,1.9)*p*(1.1+uNight);diffuseColor.rgb=vec3(.1,.5,.6);}
     else if(code>45.){emis=vec3(1.);}
     else{float k=floor(mod(code-29.5,5.));vec3 c=k<1.?vec3(1.,.2,.14):k<2.?vec3(1.,.6,.1):k<3.?vec3(.15,.8,.45):k<4.?vec3(.2,.45,1.):vec3(.62,.32,1.);emis=c*(1.2+uNight*2.2)*(.65+.35*sin(uTime*2.2+floor(vWP.x*3.)*1.7+k));diffuseColor.rgb=c*.4;}
     hB.a=0.;
   }else{
     diffuseColor.rgb*=hA.rgb*2.;hCav=hB.z;if(tk==10)diffuseColor.rgb=min(vec3(1.),pow(diffuseColor.rgb,vec3(.80))*1.08);if(tk>4&&tk!=11&&tk!=10){float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=max(vec3(0.),mix(vec3(l),diffuseColor.rgb,1.22));}
     ${chao?'':`if(tk==2||tk==3||tk==13||tk==15||tk==14){float a=smoothstep(.62,.9,wN.y+(hvn(vWP.xz*2.3+vWP.y)-.5)*.5+(hCav-.7)*.25)*uSnow;hNeve=a;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,.97),a);hN=normalize(mix(hN,oN,a*.7));hA.a=mix(hA.a,.7,a);hCav=mix(hCav,1.,a);}
     if(tk==4){diffuseColor.rgb*=1.12;}`}
   }`)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(hA.a,.05,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=hB.a;')
   .replace('#include <normal_fragment_maps>','normal=normalize(normalMatrix*hN)*(gl_FrontFacing?1.:-1.);')
   .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=emis;')
   .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=hCav;reflectedLight.indirectSpecular*=hCav*hCav;reflectedLight.directDiffuse*=mix(1.,hCav,.55);')
   .replace('#include <opaque_fragment>',`
   {vec3 Vd=normalize(vViewPosition);float fr=pow(1.-clamp(dot(normal,Vd),0.,1.),3.),dist=length(vViewPosition),luz=mix(1.,.35,uNight);
   if(code<5.){
    if(tk==5||tk==7||tk==12||tk==8||tk==17||tk==18)outgoingLight+=diffuseColor.rgb*fr*luz*.75+vec3(.03)*fr;
    if(tk==10)outgoingLight+=diffuseColor.rgb*vec3(1.,.42,.30)*(.10+.22*fr)*luz;
    if(tk==11){outgoingLight+=diffuseColor.rgb*(.22+.5*fr)*luz;}
    if(tk==12){vec3 T=normalize(normalMatrix*vec3(0.,1.,0.));vec3 Hh=normalize(Vd+normalize(vec3(.3,.8,.5)));float th=dot(normalize(T+normal*(hB.z-.7)*.6),Hh);outgoingLight+=diffuseColor.rgb*pow(max(0.,1.-th*th),40.)*.9*luz;}
    float w=(tk==1?1.:hNeve)*smoothstep(.2,.65,wN.y)*(1.-smoothstep(14.,32.,dist));
    if(w>.01){vec2 g=vWP.xz*21.,cell=floor(g);float a=hh1(cell),b=hh1(cell+31.7);vec3 L=normalize(vec3(a-.5,.55+b*.5,hh1(cell+77.1)-.5));float s=pow(max(0.,dot(L,normalize(cameraPosition-vWP))),70.)*step(.7,b)*(1.-smoothstep(.1,.4,length(fract(g)-.5)));outgoingLight+=w*s*vec3(2.6,2.8,3.2)*luz;}
   }}
   #include <opaque_fragment>
   gl_FragColor.a=code>5.?1.:uAl;`)};m.customProgramCacheKey=()=>(chao?'hdc':'hdv')+m.defines.HQ;return m}
const HDM=[];const hdMat=()=>{const m=hdPatch(new THREE.MeshStandardMaterial({vertexColors:true}),false);HDM.push(m);return m},hdChao=()=>{const m=hdPatch(new THREE.MeshStandardMaterial({vertexColors:true}),true);HDM.push(m);return m};
// peças soltas (placas, bolas, portas): esmalte brilhante
const hdCor=(c,o)=>{const m=new THREE.MeshStandardMaterial({color:c,roughness:.36,metalness:0,...o});m.onBeforeCompile=s=>{s.uniforms.uAl=HU.uAl;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uAl;').replace('#include <opaque_fragment>','#include <opaque_fragment>\nif(diffuseColor.a>.99)gl_FragColor.a=max(uAl,clamp(dot(totalEmissiveRadiance,vec3(1.)),0.,1.));')};m.customProgramCacheKey=()=>'hdp';return m};

// Que material é cada cor? (o cenário original só guarda a cor)
let CTX='cena',PELE=TP.pelo;const _hs={h:0,s:0,l:0},clC={},clB={};
function material(col,geo){const k=CTX+PELE+col;let r=clC[k];if(r===undefined){const c=new Color(col);c.getHSL(_hs,THREE.SRGBColorSpace);const h=_hs.h*360,s=_hs.s,l=_hs.l,sat=s*(1-Math.abs(2*l-1));
   if(CTX==='bicho')r=l<.2?TP.liso:PELE;else if(CTX!=='gente'&&CTX!=='chapeu'&&h>10&&h<42&&sat>.12&&sat<.5&&l<.5)r=TP.madeira;else if(h>36&&h<54&&sat>.45&&l>.45&&l<.82)r=-4;else if(CTX==='gente'||CTX==='chapeu'){r=-5;clB[col]=l>.9}
   else if(l>.9&&sat<.2)r=-1;else if(l<.45&&sat<.25&&h>200&&h<290)r=-3;else if(h>185&&h<270&&sat<.42&&l>.35)r=-2;else r=0;clC[k]=r}
  if(geo===G.oct&&r!==-4)return TP.gelo;const redondo=geo===G.lo||geo===G.sph||geo===G.sphH||geo===G.half||geo===G.cone5||geo===G.cone;
  if(r===-4&&CTX==='gente')return geo===G.star||geo===G.oct||geo===G.lo?TP.metal:TP.tecido;if(r===-4&&CTX==='chapeu')return geo===G.half||geo===G.cyl?TP.tecido:TP.metal;if(r===-4)return redondo&&geo!==G.sph&&geo!==G.cone5?TP.liso:TP.metal;if(r===-5)return geo===G.star?TP.metal:clB[col]?(geo===G.lo||geo===G.tor||geo===G.half?TP.pelo:TP.tecido):TP.tecido;
  if(r===-1)return redondo?(CTX==='lar'?TP.tecido:TP.neve):CTX==='lar'?TP.liso:TP.reboco;if(r===-2)return redondo&&geo!==G.lo?TP.liso:TP.pedra;if(r===-3)return geo===G.cyl||geo===G.cone5||geo===G.tor?TP.metal:TP.pedra;return r}

// Batch com material por vértice
Batch.prototype.add=(f=>function(geo,col,...a){const n0=this.p.length/3;f.call(this,geo,col,...a);const t=this.tipo??material(col,geo),n=this.p.length/3;this.t??=[];while(this.t.length<n0)this.t.push(0);for(let i=n0;i<n;i++)this.t.push(t);
  if(col==='LAMP'){const p=this.p,k=n0*3;let x=0,y=0,z=0,q=0;for(let i=k;i<p.length;i+=3){x+=p[i];y+=p[i+1];z+=p[i+2];q++}(this.luzes??=[]).push([x/q,y/q,z/q])}
  if(this.xf)this.xf(n0,n,t);return this})(Batch.prototype.add);
// malha pronta (posições, normais) com cor e material
Batch.prototype.cru=function(P,N,col,t){const n0=this.p.length/3;this.t??=[];while(this.t.length<n0)this.t.push(0);const c=typeof col==='function'?null:Batch.col.set(col).clone();for(let i=0;i<P.length;i+=3){this.p.push(P[i],P[i+1],P[i+2]);this.n.push(N[i],N[i+1],N[i+2]);const q=c||col(P[i],P[i+1],P[i+2],N[i],N[i+1],N[i+2]);this.c.push(q.r,q.g,q.b);this.t.push(typeof t==='function'?t(P[i],P[i+1],P[i+2]):t)}return this};
Batch.prototype.com=function(t,f){const o=this.tipo;this.tipo=t;f(this);this.tipo=o;return this};
Batch.prototype.mesh=function(shadow=true){const g=new THREE.BufferGeometry();const n=this.p.length/3;this.t??=[];while(this.t.length<n)this.t.push(0);g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('tp',new THREE.Float32BufferAttribute(this.t,1));
  const m=new Mesh(g,VMAT);m.castShadow=shadow;m.receiveShadow=true;if(this.luzes)m.userData.luzes=this.luzes;this.p=this.n=this.c=this.t=null;return m};
Batch.prototype.chunks=function(C=38){const g=new Group(),B={};const T=this.t||[];for(let i=0,v=0;i<this.p.length;i+=9,v+=3){const k=Math.floor((this.p[i]+this.p[i+3]+this.p[i+6])/3/C)+','+Math.floor((this.p[i+2]+this.p[i+5]+this.p[i+8])/3/C);const q=B[k]??=new Batch();q.t??=[];for(let j=0;j<9;j++){q.p.push(this.p[i+j]);q.n.push(this.n[i+j]);q.c.push(this.c[i+j])}for(let j=0;j<3;j++)q.t.push(T[v+j]||0)}for(const k in B)g.add(B[k].mesh());g.userData.luzes=this.luzes;this.p=this.n=this.c=this.t=null;return g};
