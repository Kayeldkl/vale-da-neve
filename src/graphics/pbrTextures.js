// ───────── Texturas PBR geradas por código ─────────
// Cada material vira uma camada de duas texturas em lista (DataArrayTexture):
//   A = cor (0,5 é neutro, multiplica a cor do vértice) + rugosidade
//   B = relevo (normal xy) + cavidade + metal
const TP={liso:0,neve:1,pedra:2,madeira:3,metal:4,tecido:5,couro:6,pelo:7,pena:8,escama:9,pele:10,gelo:11,cabelo:12,telha:13,reboco:14,folha:15,calcada:16,bordado:17,pelucia:18};
const TPN=19;
function pbrTextures(N){
  // ruído que se repete sem emenda
  const P=256,perm=new Uint8Array(512);{let s=1234567;const a=[...Array(256).keys()];for(let i=255;i>0;i--){s=(s*1103515245+12345)&0x7fffffff;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)perm[i]=a[i&255]}
  const rnd=(i,j,k=0)=>perm[(perm[(i+k*37)&255]+j)&255]/255,sm=t=>t*t*(3-2*t),mod=(a,n)=>((a%n)+n)%n,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,st=(a,b,x)=>sm(cl((x-a)/(b-a)));
  const vn=(u,v,f,g=f,k=0)=>{const x=u*f,y=v*g,i=Math.floor(x),j=Math.floor(y),a=sm(x-i),b=sm(y-j),i0=mod(i,f),i1=mod(i+1,f),j0=mod(j,g),j1=mod(j+1,g);return(rnd(i0,j0,k)*(1-a)+rnd(i1,j0,k)*a)*(1-b)+(rnd(i0,j1,k)*(1-a)+rnd(i1,j1,k)*a)*b};
  const fb=(u,v,f,o=4,k=0,g=f)=>{let s=0,a=.5,t=0;for(let q=0;q<o;q++){s+=a*vn(u,v,f,g,k+q);t+=a;a*=.5;f*=2;g*=2}return s/t};
  const vor=(u,v,f,k=0)=>{const x=u*f,y=v*f,i=Math.floor(x),j=Math.floor(y);let d1=9,d2=9,id=0;for(let q=-1;q<2;q++)for(let w=-1;w<2;w++){const a=mod(i+q,f),b=mod(j+w,f),dx=i+q+.15+.7*rnd(a,b,k)-x,dy=j+w+.15+.7*rnd(a,b,k+9)-y,d=Math.hypot(dx,dy);if(d<d1){d2=d1;d1=d;id=rnd(a,b,k+4)}else if(d<d2)d2=d}return[d1,d2,id]};
  // cada receita devolve [altura, r, g, b, rugosidade, metal]
  const M=[];
  M[TP.liso]=(u,v)=>{const n=fb(u,v,8,3);return[n*.25,.5,.5,.5,.38+n*.1,0]};
  M[TP.neve]=(u,v)=>{const n=fb(u,v,4,5),g=vn(u,v,64,64,3),c=.47+n*.06;return[n*.8+g*.12,c-.008,c,c+.012,.62+g*.2,0]};
  M[TP.pedra]=(u,v)=>{const R=6,y=v*R,j=Math.floor(y),off=j%2?.5:0,W=3,x=u*W+off+(rnd(j,7)-.5)*.0,i=Math.floor(x),fx=x-i,fy=y-j,w=fb(u,v,8,3,5)*.05,e=Math.min(Math.min(fx,1-fx)*R/W,Math.min(fy,1-fy))-w,bl=st(.02,.12,e),id=rnd(mod(i,W),j,2),n=fb(u,v,8,5),cr=vor(u,v,5,3),ck=st(0,.05,cr[1]-cr[0]),h=bl*(.62+id*.18+n*.3)*(.86+.14*ck),mo=st(.52,.72,fb(u,v,4,4,11))*(1-bl*.55),c=(.36+n*.2+id*.07)*(.62+.38*bl);return[h,c*(1-.28*mo),c*(1+.06*mo),c*(1-.36*mo),.9-.25*id*n-mo*.12,0]};
  M[TP.madeira]=(u,v)=>{const B=4,x=u*B,i=Math.floor(x),f=x-i,id=rnd(i,3),e=Math.min(f,1-f),gp=st(.01,.05,e),w=fb(u,v,4,3,i),kx=f-.5-(id-.5)*.4,ky=mod(v-id+.5,1)-.5,k=Math.exp(-(kx*kx*30+ky*ky*420)),gr=.5+.5*Math.sin((x*9+w*5+k*7+id*20)*6.283),fi=vn(u,v,128,8,2),c=(.34+gr*.13+fi*.1+id*.1)*(.55+.45*gp)*(1-k*.35);return[gp*(.6+gr*.16+fi*.14)-k*.1,c*1.05,c*.99,c*.92,.62+fi*.2-gr*.1,0]};
  M[TP.metal]=(u,v)=>{const br=vn(u,v,4,128),n=fb(u,v,6,5),sc=st(.86,.95,vn(u,v,3,96,8)),w=st(.55,.8,fb(u,v,5,4,6)),c=.5+br*.06-w*.13;return[.5+n*.3-sc*.18,c,c*.99,c*.96,.24+br*.12+w*.28,1-w*.25]};
  const we=(u,v,f)=>{const x=u*f,y=v*f,a=(Math.floor(x)+Math.floor(y))%2,p=Math.sin((x%1)*Math.PI),q=Math.sin((y%1)*Math.PI);return a?p*.6+q*.4:p*.4+q*.6};
  M[TP.tecido]=(u,v)=>{const w=we(u,v,48),n=fb(u,v,5,4),c=.42+w*.07+n*.09;return[w*.34+n*.5,c,c,c,.8+n*.12,0]};
  M[TP.bordado]=(u,v)=>{const F=4,x=u*F,y=v*F,i=Math.floor(x),j=Math.floor(y),a=x-i-.5,b=y-j-.5,r=Math.hypot(a,b),t=Math.atan2(b,a),w=we(u,v,48),fl=Math.abs(r-.24-.1*Math.cos(t*6)),sn=Math.min(Math.abs(a),Math.abs(b),Math.abs(a-b)*.7,Math.abs(a+b)*.7),d=Math.min(fl,r<.36?sn*1.2:9,Math.abs(r-.45)),q=1-st(.012,.035,d),c=.4+w*.1;return[w*.3+q*.6,c+q*.3,c+q*.27,c+q*.2,.78-q*.42,q*.55]};
  M[TP.couro]=(u,v)=>{const a=vor(u,v,22),b=vor(u,v,44,5),n=fb(u,v,4,4),h=st(0,.35,a[1]-a[0])*.6+st(0,.3,b[1]-b[0])*.25,c=.34+h*.12+n*.16;return[h+n*.25,c*1.03,c,c*.95,.6-n*.22,0]};
  M[TP.pelo]=(u,v)=>{let h=0,c=0;for(let k=0;k<3;k++){const w=(fb(u,v,3,2,k*5)-.5)*.06,f=vn(u+w,v,[40,64,96][k],[5,7,9][k],k+3);h+=f*[.5,.3,.2][k]}c=.33+h*.34;const cl2=fb(u,v,6,3,20);return[h*.8+cl2*.25,c,c*.99,c*.97,.86,0]};
  M[TP.cabelo]=(u,v)=>{const w=(fb(u,v,2,2,4)-.5)*.05,a=vn(u+w,v,96,3,1),b=vn(u+w,v,40,2,6),c=.3+a*.2+b*.2;return[a*.5+b*.5,c*1.02,c,c*.95,.42+a*.16,0]};
  M[TP.pena]=(u,v)=>{const R=8,W=6;let best=[0,0,0,0];for(let k=1;k>=0;k--){const y=v*R+k,j=Math.floor(y),x=u*W+(j%2?.5:0),i=Math.floor(x),a=(x-i-.5)*2,b=(y-j+ (k?0:0)),L=b/1.0,ed=Math.sqrt(Math.max(0,1-a*a))*.95;if(!k||L<ed){}const inn=L<.25+ed*.75?1:0;if(inn||!k){const ra=st(.0,.09,Math.abs(a)),bar=.5+.5*Math.sin((b*7+Math.abs(a)*3)*6.283),h=(1-Math.abs(a)*.35)*(.45+L*.45),c=(.36+bar*.06+L*.16)*(.86+.14*ra)*(.93+.14*rnd(mod(i,W),mod(j,R),3));best=[h+(1-ra)*.12,c,c,c*1.01]}}return[...best,.62,0]};
  M[TP.escama]=(u,v)=>{const R=12,W=10,y=v*R,j=Math.floor(y),x=u*W+(j%2?.5:0),i=Math.floor(x),a=(x-i-.5)*2,b=y-j,r=Math.hypot(a*.8,b*1.05),h=cl(1.15-r)*.9,id=rnd(mod(i,W),j,1),ri=st(.75,1,r),c=(.42+id*.12)*(1-ri*.45);return[h+vn(u,v,40)*.06,c,c*1.02,c*1.01,.32+ri*.35,.12]};
  M[TP.pelucia]=(u,v)=>{const w=(fb(u,v,4,3,11)-.5)*.10,w2=(fb(u,v,5,2,15)-.5)*.05,f=vn(u+w,v+w2,52,15,31)*.55+vn(u-w,v,84,26,37)*.45,k=fb(u,v,9,3,41);return[f*.62+k*.38,.445+f*.075+k*.035,.443+f*.075+k*.035,.440+f*.074+k*.035,.90,0]};
  M[TP.pele]=(u,v)=>{const n=fb(u,v,4,3);return[n*.2,.5+n*.01,.498,.497,.46+n*.08,0]};
  M[TP.gelo]=(u,v)=>{const a=vor(u,v,4),b=vor(u,v,9,3),n=fb(u,v,5,4),ck=1-st(0,.05,a[1]-a[0]),c2=1-st(0,.035,b[1]-b[0]),c=.44+n*.1+ck*.12+c2*.05;return[n*.5-ck*.15,c*.97,c,c*1.03,.1+ck*.3+n*.1,0]};
  M[TP.telha]=(u,v)=>{const R=8,W=6,y=v*R,j=Math.floor(y),x=u*W+(j%2?.5:0),i=Math.floor(x),a=x-i,b=1-(y-j),id=rnd(mod(i,W),j,2),e=Math.min(a,1-a),g=st(.02,.07,e),n=fb(u,v,16,3),c=(.36+id*.2+n*.08)*(.6+.4*g)*(.72+.28*st(0,.16,1-b));return[(b*.75+.2)*g+n*.08,c,c,c,.66+n*.2,0]};
  M[TP.reboco]=(u,v)=>{const n=fb(u,v,6,5),t=fb(u,v,24,3,8),c=.43+n*.1+t*.04;return[n*.5+t*.35,c*1.01,c,c*.98,.9,0]};
  M[TP.folha]=(u,v)=>{const n=fb(u,v,14,4),s=vn(u,v,60,20,2),c=.3+n*.2+s*.2;return[n*.6+s*.5,c*.95,c*1.03,c*.95,.78,0]};
  M[TP.calcada]=(u,v)=>{const a=vor(u,v,6,1),e=st(.03,.2,a[1]-a[0]),n=fb(u,v,8,4),h=e*(.8-a[0]*.5+n*.2),sn=1-e,c=(.38+a[2]*.14+n*.1)*e+.56*sn;return[h,c*.99,c,c*1.02,.72+sn*.15,0]};
  const amp=[.6,1.1,2.6,1.8,.5,1.5,1.5,1.7,1.9,2.2,.12,.7,1.5,2.4,1.1,1.8,2.4,1.5,1.05],cav=[.1,.12,.55,.5,.2,.35,.4,.4,.45,.55,0,.15,.5,.55,.25,.5,.55,.35,.30],S=N*N,A=new Uint8Array(S*4*TPN),B=new Uint8Array(S*4*TPN),H=new Float32Array(S);
  for(let k=0;k<TPN;k++){const o=k*S*4,f=M[k];let mn=9,mx=-9,q=0;for(let j=0;j<N;j++)for(let i=0;i<N;i++,q++){const r=f(i/N,j/N);H[q]=r[0];if(r[0]<mn)mn=r[0];if(r[0]>mx)mx=r[0];const p=o+q*4;A[p]=cl(r[1])*255;A[p+1]=cl(r[2])*255;A[p+2]=cl(r[3])*255;A[p+3]=cl(r[4])*255;B[p+3]=cl(r[5])*255}
    const s=amp[k]*N/64;q=0;for(let j=0;j<N;j++){const ju=((j+1)%N)*N,jd=((j+N-1)%N)*N;for(let i=0;i<N;i++,q++){const x=(H[j*N+(i+N-1)%N]-H[j*N+(i+1)%N])*s,y=(H[jd+i]-H[ju+i])*s,l=1/Math.sqrt(x*x+y*y+1),p=o+q*4;B[p]=(x*l*.5+.5)*255;B[p+1]=(y*l*.5+.5)*255;B[p+2]=(1-cav[k]+cav[k]*st(0,.55,(H[q]-mn)/(mx-mn||1)))*255}}}
  return[A,B].map(d=>{const t=new THREE.DataArrayTexture(d,N,N,TPN);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=N>256?8:2;t.needsUpdate=true;return t})}
