// ───────── Casas da vila: cada uma com forma, telhado e história próprios ─────────
// Tudo é desenhado em volta de (0,0,0), com a porta virada para +z, e depois levado ao lugar.
const CASAS=(()=>{
 const V3=(...a)=>new Vector3(...a),MD='#8a5a38',MD2='#6d4a30',CRM='#fff3df',PD='#cfd5e2',NV='#fbfdff',FLO=['#ff7f8e','#ffd35c','#f7a8d0','#ff9f6a','#c9a0ff'],UN=[1,1,1];
 const gira=(()=>{const e=new THREE.Euler(),f=new THREE.Euler(),q=new THREE.Quaternion();return(ry,rx=0,rz=0)=>{e.set(rx,ry,rz,'YXZ');f.setFromQuaternion(q.setFromEuler(e),'XYZ');return[f.x,f.y,f.z]}})();
 // telha arredondada: desce por +x, com a ponta redonda
 const TELHA=(()=>{const c=[[0,-.5],[.62,-.5],[.86,-.36],[1,0],[.86,.36],[.62,.5],[0,.5]],o=[],t=(a,b,d)=>o.push(...a,...b,...d);for(let i=1;i<6;i++)t([0,1,-.5],[c[i+1][0],1,c[i+1][1]],[c[i][0],1,c[i][1]]);for(let i=1;i<5;i++){const a=c[i],b=c[i+1];t([a[0],1,a[1]],[b[0],1,b[1]],[b[0],0,b[1]]);t([a[0],1,a[1]],[b[0],0,b[1]],[a[0],0,a[1]])}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(o,3));g.computeVertexNormals();return g})();
 const PF={reta:t=>[t,1-t],curva:t=>[t*.94+.06*t*t*t,1-t-.10*Math.sin(t*Math.PI)],celeiro:t=>t<.45?[t/.45*.56,1-t/.45*.34]:[.56+(t-.45)/.55*.44,.66-(t-.45)/.55*.66],barril:t=>[Math.sin(t*Math.PI/2),Math.cos(t*Math.PI/2)]};
 function obra(b,R){const K={b,R,mov:[],ch:[]},T=K.T=bancada(b,1);
  K.cx=(w,h,d,c,t,x,y,z,rx=0,ry=0,rz=0)=>T.ad(G.box,c,t,[x,y,z],[w,h,d],[rx,ry,rz]);
  K.rb=(w,h,d,c,t,x,y,z,r=[0,0,0])=>b.com(t,()=>b.add(rbox(w,h,d),c,x,y,z,1,1,1,...r));
  K.cor=(c,a=.12)=>tom(c,1-a+R()*a*2);
  // malha de grade com a face sempre virada para fora do ponto de referência
  K.malha=(f,W,V,col,t,ref=[0,0,0])=>{if(LEVE()){W=Math.max(4,Math.ceil(W*.7));V=Math.max(2,Math.ceil(V*.7))}const A=[],N=[],e=.002,P=[],M=[];for(let i=0;i<=W;i++)for(let j=0;j<=V;j++){const u=i/W,v=j/V,p=V3(...f(u,v)),a=V3(...f(Math.min(1,u+e),v)).sub(V3(...f(Math.max(0,u-e),v))),c=V3(...f(u,Math.min(1,v+e))).sub(V3(...f(u,Math.max(0,v-e)))),n=a.cross(c),r=p.clone().sub(V3(...ref));if(n.lengthSq()<1e-14)n.copy(r);n.normalize();if(n.dot(r)<0)n.negate();A.push(p);N.push(n)}
   const k=(i,j)=>i*(V+1)+j,tr=(a,c,d)=>{const n=V3().crossVectors(A[c].clone().sub(A[a]),A[d].clone().sub(A[a]));if(n.lengthSq()<1e-12)return;if(n.dot(N[a].clone().add(N[c]).add(N[d]))<0)[c,d]=[d,c];for(const q of[a,c,d]){P.push(A[q].x,A[q].y,A[q].z);M.push(N[q].x,N[q].y,N[q].z)}};
   for(let i=0;i<W;i++)for(let j=0;j<V;j++){tr(k(i,j),k(i+1,j),k(i+1,j+1));tr(k(i,j),k(i+1,j+1),k(i,j+1))}b.cru(P,M,col,t)};
  K.volta=(rf,W,V,col,t,o={})=>K.malha((u,v)=>{const a=lerp(o.a0??0,o.a1??TAU,u),[r,y]=rf(v,a);return[(o.x||0)+Math.sin(a)*r*(o.kx||1),y,(o.z||0)+Math.cos(a)*r*(o.kz||1)]},W,V,col,t,[o.x||0,o.yr??1,o.z||0]);
  // face de parede: a = para o lado, y = altura, o = para fora
  K.face=(ry=0,x=0,z=0)=>{const c=Math.cos(ry),s=Math.sin(ry),F={ry,P:(a,y,o=0)=>[x+a*c+o*s,y,z-a*s+o*c]};
   F.bx=(a,y,o,w,h,e,col,t,rz=0,rx=0)=>T.ad(G.box,col,t,F.P(a,y,o),[w,h,e],gira(ry,rx,rz));
   F.ad=(g,col,t,a,y,o,s,rx=0,rz=0)=>T.ad(g,col,t,F.P(a,y,o),s,gira(ry,rx,rz));
   F.disco=(col,t,a,y,o,rx,ry2=rx,e=.06)=>F.ad(G.cyl,col,t,a,y,o,[rx,e,ry2],Math.PI/2);
   F.tubo=(Q,r,col,t,m={})=>T.ml(Q.map(q=>F.P(...q)),r,col,t,{ach:1,m:6,n:Q.length*2,...m});
   F.viga=(a,y,a2,y2,o,l=.16,e=.14,col=MD2)=>F.bx((a+a2)/2,(y+y2)/2,o,Math.hypot(a2-a,y2-y)+l*.4,l,e,col,TP.madeira,Math.atan2(y2-y,a2-a));return F};
  const arcoQ=(w,h,o,k=.5)=>[[-w/2,0,o],[-w/2,h*.5,o],[-w/2,h,o],...[1,2,3,4,5].map(i=>{const a=i/6*Math.PI;return[-Math.cos(a)*w/2,h+Math.sin(a)*w*k,o]}),[w/2,h,o],[w/2,h*.5,o],[w/2,0,o]];
  K.floreira=(F,a,y,w,o=.18,c=MD)=>{F.bx(a,y,o,w,.2,.26,c,TP.madeira);const n=Math.max(3,Math.round(w/.19));for(let i=0;i<n;i++){const x=a+(i-(n-1)/2)*w/n;F.ad(G.lo,i%2?'#5f9e6a':'#79b56a',TP.folha,x,y+.12,o+.02,.11);F.ad(G.star,FLO[(i+Math.floor(R()*5))%5],TP.tecido,x+.02,y+.23+.05*(i%2),o+.08,.085,-.5,i)}F.ad(G.sph,NV,TP.neve,a-w*.32,y+.11,o+.10,[.12,.05,.08])};
  // janela: vidro aceso, cortina, caixilho, venezianas e floreira
  K.janela=(F,a,y,w,h,o={})=>{const c=o.c||MD2,tp=o.tipo||'arco',mv=(Q)=>Q.map(q=>[a+q[0],y+q[1],q[2]]);
   if(tp==='redonda'){const r=w/2;F.disco('WIN',0,a,y,.03,r);F.ad(G.tor,c,o.t??TP.madeira,a,y,.06,[r*1.04,r*1.04,r*.62+.12]);F.bx(a,y,.075,.05,r*2,.04,c,TP.madeira);F.bx(a,y,.075,r*2,.05,.04,c,TP.madeira);if(o.neve!==0)F.ad(G.sph,NV,TP.neve,a,y+r*1.08,.12,[r*.75,.07,.12]);return}
   F.bx(a,y+h/2,.02,w,h,.05,'WIN',0);if(tp==='arco')F.disco('WIN',0,a,y+h,.02,w/2,w/2,.05);
   if(o.cort)for(const s of[1,-1]){F.bx(a+s*w*.40,y+h*.66,.052,w*.20,h*.70,.02,o.cort,TP.tecido,s*.07);F.bx(a+s*w*.44,y+h*.16,.052,w*.12,h*.32,.02,tom(o.cort,.9),TP.tecido)}
   if(tp==='arco')F.tubo(mv(arcoQ(w+.06,h,.05)),.065,c,TP.madeira,{n:18});else{[1,-1].forEach(s=>F.bx(a+s*(w/2+.03),y+h/2,.05,.11,h+.1,.13,c,TP.madeira));F.bx(a,y+h+.05,.06,w+.30,.13,.17,c,TP.madeira);F.ad(G.sph,NV,TP.neve,a,y+h+.14,.08,[w*.5,.055,.10])}
   F.bx(a,y+h*.5,.06,.045,h*(tp==='arco'?1:1),.04,c,TP.madeira);F.bx(a,y+h*.56,.06,w,.045,.04,c,TP.madeira);if(tp==='arco')F.bx(a,y+h,.06,w,.045,.04,c,TP.madeira);
   F.bx(a,y-.05,.12,w+.28,.10,.26,o.peit||tom(c,1.15),TP.madeira);
   if(o.ven)for(const s of[1,-1]){const x=a+s*(w*.5+.30);F.bx(x,y+h*.52,.06,.36,h*1.04,.06,o.ven,TP.madeira);for(let i=0;i<4;i++)F.bx(x,y+h*(.14+i*.245),.095,.27,h*.11,.02,tom(o.ven,.8),TP.madeira);if(o.cor!==0)F.ad(G.heart,CRM,0,x,y+h*.94,.10,[.07,.07,.05])}
   if(o.flor)K.floreira(F,a,y-.2,w+.10)};
  // porta: tábuas, dobradiças, maçaneta, degrau, lampião
  K.porta=(F,a,w,h,c,o={})=>{const y=o.y??.16,q=o.moldura||PD,mt=o.mm??TP.pedra;
   if(o.redonda){const r=w/2,Y=y+r;F.disco(c,TP.madeira,a,Y,.05,r,r,.14);for(let i=-2;i<3;i++)F.bx(a+i*r*.36,Y,.125,.025,r*2*Math.sqrt(1-Math.pow(i*.36,2))*.95,.02,tom(c,.6),TP.madeira);F.ad(G.tor,q,mt,a,Y,.07,[r*1.07,r*1.07,r*.9]);F.ad(G.sph,OURO,TP.metal,a,Y,.17,.08);[.45,-.45].forEach(k=>F.bx(a-r*.42,Y+k*r,.135,r*.9,.07,.03,FERRO,TP.metal));}
   else{F.bx(a,y+h/2,.04,w,h,.12,c,TP.madeira);F.disco(c,TP.madeira,a,y+h,.04,w/2,w/2,.12);for(let i=-1;i<2;i++)F.bx(a+i*w*.25,y+h*.5+.1,.105,.025,h+.3,.02,tom(c,.62),TP.madeira);
    const A=arcoQ(w+.16,h,.08).map(p=>[a+p[0],y+p[1],p[2]]);F.tubo(A,o.gr||.105,q,mt,{n:22,m:7});[.28,.82].forEach(k=>{F.bx(a-w*.12,y+h*k,.115,w*.70,.07,.03,FERRO,TP.metal);F.ad(G.sph,FERRO,TP.metal,a+w*.24,y+h*k,.12,.05)});F.ad(G.tor,OURO,TP.metal,a+w*.32,y+h*.52,.15,[.07,.07,.07]);
    if(o.visor){F.disco('WIN',0,a,y+h*.96,.11,.17,.17,.03);F.ad(G.tor,OURO,TP.metal,a,y+h*.96,.12,[.18,.18,.14])}}
   F.bx(a,.07,.50,w+.55,.14,.85,PD,TP.pedra);F.bx(a,.155,.48,w*.72,.03,.42,o.tapete||'#d9655a',TP.tecido);
   if(o.guirl){const Y=y+h*.72;for(let i=0;i<9;i++){const t=i/9*TAU;F.ad(G.lo,i%2?'#4f9a5a':'#3f8450',TP.folha,a+Math.sin(t)*.19,Y+Math.cos(t)*.19,.16,.075)}T.laco(F.P(a,Y-.17,.22),[Math.sin(F.ry),0,Math.cos(F.ry)],.20,o.guirl)}
   if(o.lamp!==0){const x=a+(o.lamp||1)*(w/2+.40),p=F.P(x,y+h+.10,.30);lampada(b,...p,1.15);F.bx(x,y+h+.38,.14,.045,.045,.36,FERRO,TP.metal)}};
  // telha solta e telhado de duas águas com qualquer perfil
  const poeT=(p,ry,ang,L,l,c,t,g)=>{const r=gira(ry,0,-ang);b.com(t,()=>b.add(TELHA,c,...p,L,g,l,...r))};K.poeT=poeT;
  K.telhado=(F,o)=>{const{w,h,d,y,col,n=8,lt=.46,neve=.44}=o,pf=o.pf||PF.curva,t0=o.t??TP.liso,g=o.g||.055,borda=o.borda??MD2,pt=(s,t)=>{const[a,c]=pf(t);return[s*a*w/2,y+c*h]},C=typeof col==='function'?col:()=>col,mid=F.P(0,y-h,0);
   const vao=(s,z)=>o.vao&&s<0&&Math.abs(z)<o.vao;
   for(const s of[1,-1]){for(const[za,zb,va,vb]of o.vao&&s<0?[[-d/2,d/2,0,.80],[-d/2,-o.vao,.80,1],[o.vao,d/2,.80,1]]:[[-d/2,d/2,0,1]])K.malha((u,v)=>{const p=pt(s,lerp(va,vb,v));return F.P(p[0]*.985,p[1]-.03,lerp(za,zb,u))},1,10,tom(C(0,0),.55),TP.madeira,mid);
    const m=Math.max(2,Math.round(d/lt));for(let i=0;i<n;i++){if((i+1)/n<neve-.05)continue;const A=pt(s,i/n),B=pt(s,(i+1)/n),L=Math.hypot(B[0]-A[0],B[1]-A[1]),an=Math.atan2(A[1]-B[1],Math.abs(B[0]-A[0]));for(let j=0;j<m+(i%2);j++){const z=-d/2+(j+(i%2?0:.5))*d/m;if(Math.abs(z)>d/2-.02&&!(i%2))continue;if(vao(s,z)&&i>=n-2)continue;const zz=clamp(z,-d/2+d/m*.25,d/2-d/m*.25);poeT(F.P(A[0],A[1]+.01,zz),F.ry+(s<0?Math.PI:0),an-.07,L*1.32,d/m*(zz===z?.97:.5),K.cor(C(i,j,s),.09),t0,g)}}
    if(neve){const nn=t=>{const a=pt(s,Math.max(0,t-.02)),c=pt(s,Math.min(1,t+.02)),l=Math.hypot(c[0]-a[0],c[1]-a[1]),k=smooth(t*9),x=-(c[1]-a[1])/l*s*s*(s>0?1:-1)*Math.sign(1),yy=Math.abs(c[0]-a[0])/l;return[Math.abs(x)*s*k,lerp(1,yy,k)]};
     K.malha((u,v)=>{const q=Math.abs(2*u-1),z=(u-.5)*(d+.20),e=neve+.055*Math.sin(z*2.1+s*2+w)+.035*Math.sin(z*4.7+s)-.02,t=e*v,p=pt(s,t),k=nn(t),th=.24*Math.sqrt(Math.max(0,1-Math.pow(v,7)))*Math.sqrt(Math.max(0,1-Math.pow(q,14)))+.03;return F.P(p[0]+k[0]*th,p[1]+k[1]*th,z)},16,12,NV,TP.neve,mid)}
    if(borda)for(const q of[1,-1]){const M=9;for(let i=0;i<M;i++){const A=pt(s,i/M),B=pt(s,(i+1)/M),L=Math.hypot(B[0]-A[0],B[1]-A[1]);F.bx((A[0]+B[0])/2,(A[1]+B[1])/2-.05,q*(d/2+.045),L*1.06,.19,.09,borda,o.tb??TP.madeira,Math.atan2(B[1]-A[1],B[0]-A[0]));if(o.renda&&q>0)for(let j=0;j<2;j++){const x=lerp(A[0],B[0],(j+.5)/2),Y=lerp(A[1],B[1],(j+.5)/2);F.disco(o.renda,0,x,Y-.19,d/2+.05,.085,.085,.05)}}}
    if(o.gelo!==0)for(let i=0;i<d*2.2;i++){if(vao(s,-d/2+.2+i*.45))continue;const p=pt(s,1);F.ad(G.oct,'#d6f1fd',TP.gelo,p[0],p[1]-.13-.05*(i*7%5),-d/2+.2+i*.45,[.045,.12+.06*(i*7%5),.045])}}
   if(o.emp){const de=o.de/2;for(const q of[1,-1]){const P=[],N=[],nn=F.P(0,0,q),z0=F.P(0,0,0),nx=nn[0]-z0[0],nz=nn[2]-z0[2];for(const s of[1,-1])for(let i=0;i<10;i++){const A=pt(s,i/10),B=pt(s,(i+1)/10),k=.965,a=F.P(0,y-.05,q*de),c=F.P(A[0]*k,A[1]-.06,q*de),e=F.P(B[0]*k,B[1]-.06,q*de);for(const p of s*q>0?[a,e,c]:[a,c,e]){P.push(...p);N.push(nx,0,nz)}}b.cru(P,N,o.emp,o.te??TP.reboco)}}
   if(o.pin!==0){const p=F.P(0,y+h,d/2+.04);T.ad(G.sph,OURO,TP.metal,[p[0],p[1]+.10,p[2]],.10);T.ad(G.cone5,OURO,TP.metal,[p[0],p[1]+.36,p[2]],[.06,.45,.06])}};
  // telhado redondo: anéis de telhas
  K.cupula=(x,z,rf,n,col,o={})=>{const C=typeof col==='function'?col:()=>col,kz=o.kz||1,nv=o.neve??.42;K.volta(v=>{const[r,y]=rf(v);return[r*.985,y-.03]},26,12,tom(C(0,0),.6),TP.madeira,{x,z,kz,yr:rf(1)[1]-1});
   for(let i=0;i<n;i++){if((i+1)/n<nv-.12)continue;const A=rf(i/n),B=rf((i+1)/n),L=Math.hypot(B[0]-A[0],B[1]-A[1]),an=Math.atan2(A[1]-B[1],B[0]-A[0]),m=Math.max(6,Math.round(TAU*B[0]/(o.lt||.44)));for(let j=0;j<m;j++){const a=(j+(i%2)*.5)/m*TAU;poeT([x+Math.sin(a)*A[0],A[1]+.01,z+Math.cos(a)*A[0]*kz],a-Math.PI/2,an-.06,L*1.34,TAU*B[0]/m*1.02,K.cor(C(i,j),.09),o.t??TP.liso,.055)}}
   if(nv)K.volta((v,a)=>{const e=nv+.06*Math.sin(a*5+x)+.035*Math.sin(a*9),[r,y]=rf(v*e),th=.15*Math.sqrt(Math.max(0,1-Math.pow(v,7)))+.02;return[r+th*.6*smooth(v*4),y+th]},40,10,NV,TP.neve,{x,z,kz,yr:rf(1)[1]-1})};
  K.chamine=(x,z,y0,y1,o={})=>{const l=o.l||.56,n=Math.max(2,Math.round((y1-y0)/.34)),q=(y1-y0)/n;for(let i=0;i<n;i++)K.rb(l*(1+.05*(i%2)),.34,l*(1+.05*((i+1)%2)),K.cor(o.c||'#c98a72',.09),TP.pedra,x+(o.torta||0)*Math.sin(i*1.3)*.1,y0+(i+.5)*q,z,[0,(R()-.5)*.08,0]);const X=x+(o.torta||0)*Math.sin((n-1)*1.3)*.1;K.rb(l+.2,.15,l+.2,PD,TP.pedra,X,y1+.04,z);T.ad(frust(.13,.16,.3,10),'#b8705a',TP.pedra,[X,y1+.24,z],1);T.ad(G.sph,NV,TP.neve,[X-l*.2,y1+.13,z+l*.12],[l*.46,.10,l*.40]);K.ch.push([X,y1+.45,z])};
  // alicerce de pedra e cantos
  K.base=(w,d,h=.42,c='#a9b1c4')=>{K.cx(w+.22,h,d+.22,c,TP.pedra,0,h/2-.02,0);K.cx(w+.32,.09,d+.32,PD,TP.pedra,0,h,0)};
  K.cantos=(w,d,y0,y1,c=PD)=>{const n=Math.round((y1-y0)/.36);for(const s of[1,-1])for(const q of[1,-1])for(let i=0;i<n;i++)K.cx(i%2?.44:.30,.32,i%2?.30:.44,K.cor(c,.07),TP.pedra,s*(w/2-(i%2?.17:.10)),y0+(i+.5)*(y1-y0)/n,q*(d/2-(i%2?.10:.17)))};
  // madeiramento: colunas, travessas e escoras nas quatro faces
  K.enxaimel=(w,d,y0,y1,c=MD2,o={})=>{for(const[F,L,fr]of[[K.face(0,0,d/2),w,1],[K.face(Math.PI,0,-d/2),w,0],[K.face(Math.PI/2,w/2,0),d,0],[K.face(-Math.PI/2,-w/2,0),d,0]]){F.viga(-L/2,y0+.06,L/2,y0+.06,.02,.17,.15,c);F.viga(-L/2,y1-.08,L/2,y1-.08,.02,.20,.17,c);for(const s of[1,-1]){F.viga(s*L/2,y0,s*L/2,y1,.02,.21,.17,c);if(!fr||o.escora)F.viga(s*(L/2-.1),y0+(y1-y0)*.36,s*(L/2-.75),y1-.12,.02,.12,.11,c)}if(!fr){F.viga(0,y0,0,y1,.02,.15,.13,c);if(!o.jan)continue;for(const s of[1,-1])K.janela(F,s*L*.25,y0+(y1-y0)*.34,.56,.52,{tipo:'reta',c,cort:o.jan})}}};
  K.neveChao=(w,d,o={})=>{const q=(x,z,a,h,c)=>T.ad(G.sph,NV,TP.neve,[x,.02,z],[a,h,c]);q(-w*.42,d/2+.30,w*.17,.26,.42);q(w*.43,d/2+.26,w*.15,.22,.38);q(w/2+.28,-.2,.42,.28,d*.44);q(-w/2-.28,.1,.42,.26,d*.42);if(!o.sem)q(0,-d/2-.25,w*.42,.3,.4)};
  K.luzinhas=(F,a0,a1,y,o,cai=.10,n)=>{n=n||Math.round(Math.abs(a1-a0)*2.3);for(let i=0;i<=n;i++){const t=i/n;F.ad(G.sph,'BULB'+(i%5),0,lerp(a0,a1,t),y-cai*Math.abs(Math.sin(t*n*.5)),o,[.065,.085,.065])}};
  K.barril=(x,z,s=.6,c='#a5713f',flor=1)=>{barril(b,x,0,z,s,c);if(flor)for(let i=0;i<5;i++){const a=i*1.26;T.ad(G.lo,'#5f9e6a',TP.folha,[x+Math.sin(a)*.17*s*2,.95*s,z+Math.cos(a)*.17*s*2],.17*s*1.6);T.ad(G.star,FLO[i],TP.tecido,[x+Math.sin(a)*.2*s*2,.95*s+.18,z+Math.cos(a)*.2*s*2],.10,[-.8,a,0])}};
  K.trepa=(F,Q,c=['#5f9e6a','#7ab86c'],flor='#ff9ec4')=>{F.tubo(Q,.03,'#7a5a3c',TP.madeira,{n:10,m:5});for(let i=1;i<Q.length;i++)for(let j=0;j<6;j++){const t=j/6,p=[0,1,2].map(k=>lerp(Q[i-1][k],Q[i][k],t));F.ad(G.lo,c[(i+j)%2],TP.folha,p[0]+(R()-.5)*.26,p[1]+(R()-.5)*.2,p[2]+.04,.10+R()*.05);if(j%3===1)F.ad(G.star,flor,TP.tecido,p[0]+(R()-.5)*.3,p[1]+(R()-.5)*.2,p[2]+.15,.085,0,j)}};
  K.placa=(F,y,o,w,h,c,borda=OURO,s=[0])=>{F.bx(0,y,o,w,h,.12,c,TP.madeira);for(const q of[1,-1]){F.bx(0,y+q*h/2,o+.02,w+.12,.09,.16,borda,TP.metal);F.bx(q*w/2,y,o+.02,.09,h+.1,.16,borda,TP.metal);F.ad(G.sph,borda,TP.metal,q*w/2,y+h/2,o+.04,.10);F.ad(G.sph,borda,TP.metal,q*w/2,y-h/2,o+.04,.10)}F.ad(G.sph,NV,TP.neve,-w*.22,y+h/2+.06,o,[w*.26,.08,.11])};
  K.toldo=(F,a,y,o,w,c,c2=CRM,p=1.05)=>{const n=Math.round(w/.42);for(let i=0;i<n;i++){const x=a+(i-(n-1)/2)*w/n,q=i%2?c2:c;F.bx(x,y,o+p/2,w/n*.99,.06,p*1.06,q,TP.tecido,0,.42);F.disco(q,TP.tecido,x,y-p*.23,o+p*.99,w/n*.49,.17,.045)}F.bx(a,y+p*.25,o+.03,w+.1,.09,.09,MD2,TP.madeira)};
  return K}

 // ───── as dezesseis casas ─────
 const P={
 // Ateliê da Amora: telhado de colcha de retalhos, carretel gigante e vitrines
 roupas(K,w,d,h){const F=K.face(0,0,d/2),{T}=K,c='#f7d9cf',co='#e8705f',RT=['#f0897a','#f6c667','#8fc7b8','#f3b6c8','#9db7e6','#fff0d8'];K.base(w,d);K.cx(w,h-.4,d,c,TP.reboco,0,h/2+.2,0);K.enxaimel(w,d,.44,h,'#8d5a45',{jan:'#ffe3dc'});
  K.telhado(K.face(),{w:w+1.2,h:3.0,d:d+1.0,y:h-.12,n:9,lt:.42,neve:.36,de:d,emp:'#fbe7dd',borda:'#8d5a45',renda:CRM,col:(i,j,s)=>RT[(Math.floor(i/2)*3+Math.floor(j/3)*2+(s>0?1:4))%6]});
  K.porta(F,0,1.05,1.45,'#d9655a',{moldura:CRM,mm:TP.madeira,visor:1,lamp:0,tapete:'#f6c667'});
  for(const s of[1,-1]){const x=s*2.15;K.cx(2.0,.55,.62,'#8d5a45',TP.madeira,x,.28,d/2+.28);K.cx(2.1,.08,.7,CRM,TP.madeira,x,.58,d/2+.28);F.bx(x,1.45,.05,1.86,1.72,.05,'WIN',0);for(const q of[1,-1])K.cx(.09,1.72,.09,CRM,TP.madeira,x+q*.95,1.46,d/2+.56);K.cx(2.05,.12,.68,CRM,TP.madeira,x,2.36,d/2+.28);
   // manequins com vestido
   for(const q of[-.42,.42]){const k=RT[(q>0?1:0)+(s>0?3:0)],X=x+q,z=d/2+.34;K.volta(v=>[[.27,.72],[.24,.85],[.15,1.05],[.075,1.24],[.11,1.40],[.125,1.50],[.05,1.60],[.035,1.70]][Math.round(v*7)],14,7,k,TP.tecido,{x:X,z,yr:1.2});T.ad(G.sph,'#e9c795',TP.madeira,[X,1.76,z],.06);T.ad(G.tor,CRM,TP.tecido,[X,1.24,z],[.08,.08,.10],[Math.PI/2,0,0]);T.ad(G.cyl,MD,TP.madeira,[X,.66,z],[.03,.14,.03])}}
  K.toldo(F,0,2.62,.02,w-.1,co,CRM,1.1);K.placa(F,3.42,.42,4.9,.86,'#7d3f3c');
  // botão gigante na empena
  F.disco('#f6c667',TP.liso,0,4.55,.05,.52,.52,.14);F.ad(G.tor,'#e0a83e',TP.liso,0,4.55,.12,[.46,.46,.45]);for(const a of[1,-1])for(const q of[1,-1])F.disco('#8d5a45',0,a*.14,4.55+q*.14,.125,.065,.065,.03);F.tubo([[-.14,4.41,.16],[.14,4.69,.16]],.025,co,TP.tecido,{n:3});F.tubo([[.14,4.41,.17],[-.14,4.69,.17]],.025,co,TP.tecido,{n:3});
  // carretel e agulha
  const cx=-1.95,cy=5.0,cz=.7;T.ad(frust(.62,.62,.16,20),'#c08a52',TP.madeira,[cx,cy,cz],1);T.ad(frust(.62,.62,.16,20),'#c08a52',TP.madeira,[cx,cy+1.25,cz],1);T.ad(G.cyl,'#4d9d94',TP.tecido,[cx,cy+.62,cz],[.44,1.15,.44]);for(let i=0;i<9;i++)T.ad(G.tor,i%2?'#5fb3a8':'#438a82',TP.tecido,[cx,cy+.16+i*.115,cz],[.45,.45,.22],[Math.PI/2,0,0]);T.ad(G.cyl,'#7d5230',TP.madeira,[cx,cy+1.34,cz],[.17,.03,.17]);T.ad(G.sph,NV,TP.neve,[cx-.1,cy+1.36,cz-.1],[.46,.12,.44]);K.cx(.5,.9,.5,'#b98a78',TP.pedra,cx,cy-.45,cz);
  T.ml([[cx+.42,cy+.7,cz+.15],[cx+1.0,cy+.9,cz+1.3],[-.7,4.75,d/2+.7],[.15,4.55,d/2+.24]],.03,'#5fb3a8',TP.tecido,{n:18,m:5});T.ml([[1.55,6.3,.9],[1.9,5.4,1.2],[2.3,4.3,1.55]],u=>.065*(1-u*.75)+.008,'#dfe6f2',TP.metal,{n:8,m:7});T.ad(G.tor,'#dfe6f2',TP.metal,[1.50,6.42,.86],[.09,.17,.10],[0,.4,.3]);
  K.chamine(1.75,-1.3,h+.5,h+2.9);K.barril(-3.2,d/2+.35,.55);K.barril(3.2,d/2+.35,.55);K.luzinhas(F,-3.4,3.4,2.92,.10);K.neveChao(w,d);return{pl:[3.42,.5,4.5,CRM]}},

 // Salão Cachinhos: um coque gigante com pente e laço
 cabelo(K,w,d,h){const F=K.face(0,0,d/2),{T,b}=K,lil='#dccdf2',rx=w/2,hc=['#a678dc','#8f5fd0','#bb92ea'];K.base(w,d);K.cx(w,h-.4,d,lil,TP.reboco,0,h/2+.2,0);
  for(const s of[1,-1])for(const q of[1,-1]){T.ad(G.cyl,CRM,TP.liso,[s*rx,h/2,q*d/2],[.24,h-.1,.24]);for(let i=0;i<7;i++)T.ml([0,1,2,3].map(k=>{const a=i*.0+k*.7+(i%2)*Math.PI;return[s*rx+Math.sin(a)*.235,.35+i*.42+k*.12,q*d/2+Math.cos(a)*.235]}),.045,i%2?'#ff8fb8':'#a678dc',TP.liso,{n:6,m:5});T.ad(G.sph,OURO,TP.metal,[s*rx,h+.02,q*d/2],.22)}
  // beiral ondulado e coque em espiral
  K.volta(v=>[lerp(2.0,4.15,v),h+.28-.38*v*v],48,5,'#f3e9ff',TP.liso,{kz:.76,yr:h-1});K.volta(v=>[lerp(4.15,2.0,v),h-.10-.05*v],48,3,'#c9b0ea',TP.liso,{kz:.76,yr:h+3});
  const S=[];for(let i=0;i<=84;i++){const u=i/84,a=u*TAU*4.6,r=3.35*Math.pow(1-u,.62)+.05;S.push([Math.sin(a)*r,h+.42+2.9*Math.pow(u,.92),Math.cos(a)*r*.74])}
  T.ml(S,u=>lerp(.66,.30,u)*Math.pow(Math.sin(Math.min(1,.06+u*11)*Math.PI/2),.8),(x,y,z,nx,ny)=>{const k=smooth(clamp((ny-.60+.26*Math.sin(x*2.1)*Math.sin(z*2.3+y))/.18,0,1))*.94;return new Color(hc[Math.floor((Math.atan2(x,z)*3+y*4+40))%3]).lerp(new Color(NV),k)},TP.cabelo,{n:LEVE()?200:230,m:12});
  K.volta(v=>[3.1*(1-v),h+.3+2.7*v],20,3,'#7d4fbf',TP.cabelo,{kz:.72,yr:h-1});T.ad(G.sph,hc[0],TP.cabelo,[0,h+3.42,0],[.55,.42,.5]);T.ad(G.sph,NV,TP.neve,[0,h+3.68,0],[.42,.22,.40]);
  // pente e laço
  const pf=K.face(-.35,1.55,1.95);for(let i=-3;i<4;i++)pf.bx(i*.17,h+1.55,.1,.07,.9,.08,'#ffcf5a',TP.liso,.0);pf.tubo([[-.62,h+2.0,.1],[-.3,h+2.22,.1],[.3,h+2.22,.1],[.62,h+2.0,.1]],.13,'#ffcf5a',TP.liso,{n:10,m:8});[-.3,0,.3].forEach((x,i)=>pf.ad(G.star,FLO[i],TP.liso,x,h+2.2,.26,.12));
  T.laco([-1.7,h+1.75,1.95],[-.35,.25,1],1.5,'#ff8fb8',{gema:'#fff0a8'});
  K.porta(F,0,1.05,1.5,'#7d5bc0',{moldura:'#ffd98a',mm:TP.metal,visor:1,lamp:0,tapete:'#ff8fb8'});
  for(const s of[1,-1]){const x=s*2.0;F.disco('#a9d4f2',TP.gelo,x,1.55,.05,.68,.86,.06);F.ad(G.tor,OURO,TP.metal,x,1.55,.09,[.72,.90,.7]);for(let i=0;i<8;i++){const a=i/8*TAU;F.ad(G.sph,i%2?'#ff8fb8':'#a678dc',TP.liso,x+Math.sin(a)*.76,1.55+Math.cos(a)*.94,.14,.075)}for(let i=0;i<3;i++)F.tubo([[x-.4+i*.36,1.95-i*.2,.10],[x-.28+i*.36,1.78-i*.2,.10]],.02,'#ffffff',TP.liso,{n:3,m:4});K.floreira(F,x,.52,1.3,.2,'#7d5bc0')}
  K.placa(F,2.78,.62,4.7,.8,'#5d3f9c');
  // tesoura e pente na placa lateral
  F.bx(-3.35,2.35,.5,.06,.06,1.0,FERRO,TP.metal);F.ad(G.tor,'#ff8fb8',TP.liso,-3.45,1.72,.85,[.13,.13,.12]);F.ad(G.tor,'#ff8fb8',TP.liso,-3.15,1.72,.85,[.13,.13,.12]);F.bx(-3.33,2.05,.85,.07,.55,.03,'#e4eaf4',TP.metal,-.28);F.bx(-3.27,2.05,.87,.07,.55,.03,'#e4eaf4',TP.metal,.28);
  K.chamine(-2.3,-1.35,h+.3,h+2.35,{c:'#c9b3ea'});K.luzinhas(F,-3.3,3.3,h-.36,.55,.08);K.neveChao(w,d);return{pl:[2.78,.70,4.4,CRM]}},

 // Chapelaria do Floco: a casa usa cartola
 bolota(K,w,d,h){const F=K.face(0,0,d/2),{T}=K,az='#4a78c8',cr='#fbeccb';K.base(w,d);K.cx(w,h-.4,d,cr,TP.reboco,0,h/2+.2,0);K.enxaimel(w,d,.44,h,'#6b4a3a',{jan:'#d6e6ff'});
  const br=(v,a)=>[lerp(1.9,4.35,v),h+.36+.34*Math.pow(v,3)*Math.abs(Math.sin(a))-.16*Math.pow(v,2)*Math.abs(Math.cos(a))];K.volta(br,56,7,tom(az,.92),TP.tecido,{kz:.71,yr:h-2});K.volta((v,a)=>{const q=br(1-v,a);return[q[0],q[1]-.16]},56,5,tom(az,.62),TP.tecido,{kz:.71,yr:h+4});T.ml(Array.from({length:41},(_,i)=>{const a=i/40*TAU,q=br(1,a);return[Math.sin(a)*q[0],q[1]-.08,Math.cos(a)*q[0]*.71]}),.13,tom(az,.75),TP.tecido,{n:LEVE()?70:60,m:7});
  const cp=v=>{const y=h+.3+2.85*Math.min(1,v/.82);return v<.82?[2.42-.30*Math.sin(v/.82*Math.PI*.8)+.22*Math.pow(v/.82,3),y]:[2.44*(1-Math.pow((v-.82)/.18,1.4)),y+.10*Math.sin((v-.82)/.18*Math.PI/2)]};K.volta(cp,44,18,(x,y,z)=>new Color(az).multiplyScalar(.96+.05*Math.sin(y*22)),TP.tecido,{kz:.71,yr:h+1});
  K.volta(v=>[2.46-.10*v,h+.42+.62*v],44,2,'#ffc94a',TP.tecido,{kz:.71,yr:h+.6});for(const y of[.42,1.04])T.ml(Array.from({length:33},(_,i)=>{const a=i/32*TAU,r=y<1?2.48:2.38;return[Math.sin(a)*r,h+y,Math.cos(a)*r*.71]}),.05,'#e0a030',TP.tecido,{n:44,m:5});
  K.volta((v,a)=>[2.30*v+.06*Math.sin(a*6)*v,h+3.24+.34*Math.sqrt(Math.max(0,1-Math.pow(v,4)))-.05*v],36,8,NV,TP.neve,{kz:.71,yr:h+1});K.volta((v,a)=>{const q=br(lerp(.22,.80+.07*Math.sin(a*7),v),a);return[q[0],q[1]+.03+.15*Math.sin(Math.PI*Math.pow(v,.7))]},50,7,NV,TP.neve,{kz:.71,yr:h-2});
  T.laco([1.95,h+.74,1.42],[.8,.05,1],1.35,'#ffc94a',{gema:'#ff7f8e'});for(let i=0;i<2;i++)T.pn((u,v)=>{const X=(u-.5)*.5*Math.sin(Math.PI*Math.pow(v,.6)),y=v*2.1;return[2.25+i*.35+X+.5*v*v+i*.3*v,h+.85+y*(1-.25*v)-i*.3,1.25-.5*v]},6,14,i?'#ff8f7e':'#fff3df',TP.pena,1),T.pn((u,v)=>{const X=(.5-u)*.5*Math.sin(Math.PI*Math.pow(v,.6)),y=v*2.1;return[2.25+i*.35+X+.5*v*v+i*.3*v,h+.85+y*(1-.25*v)-i*.3,1.24-.5*v]},6,14,i?'#ff8f7e':'#fff3df',TP.pena,1);
  const J=K.face(0,0,1.93);for(const x of[-.8,.8])K.janela(K.face(x*.35,Math.sin(x*.35)*2.22,Math.cos(x*.35)*2.24*.71+.02),0,h+1.85,.62,0,{tipo:'redonda',c:'#ffc94a',t:TP.metal});
  K.porta(F,0,1.05,1.45,'#3f63a8',{moldura:CRM,mm:TP.madeira,visor:1,lamp:0,tapete:'#ffc94a'});
  // vitrines com chapéus em pedestais
  for(const s of[1,-1]){const x=s*2.12;F.bx(x,1.5,.05,1.8,1.5,.05,'WIN',0);for(const q of[1,-1])F.bx(x+q*.94,1.5,.10,.12,1.62,.2,'#6b4a3a',TP.madeira);F.bx(x,2.3,.12,2.05,.14,.3,'#6b4a3a',TP.madeira);F.bx(x,.68,.24,2.05,.12,.55,'#6b4a3a',TP.madeira);F.bx(x,.52,.2,1.9,.24,.4,az,TP.madeira);
   [[-.48,.95,s>0?'#e8705f':'#53a88a'],[.42,1.2,s>0?'#a678dc':'#ff9f5a']].forEach(([q,y,c],i)=>{const X=x+q,z=d/2+.27;T.ad(G.cyl,'#c08a52',TP.madeira,[X,(y+.72)/2,z],[.035,y-.72,.035]);T.ad(G.cyl,c,TP.tecido,[X,y,z],[.32,.04,.26]);if(i)T.ad(G.half,c,TP.tecido,[X,y,z],[.20,.24,.19]);else T.ad(frust(.21,.17,.30,14),c,TP.tecido,[X,y+.16,z],1);T.ad(G.tor,CRM,TP.tecido,[X,y+.06,z],[.185,.175,.2],[Math.PI/2,0,0])})}
  K.placa(F,2.80,.62,4.9,.78,'#33518f');K.chamine(-2.75,-1.45,h+.2,h+2.1);K.luzinhas(F,-3.3,3.3,2.40,.36,.06);K.neveChao(w,d);return{pl:[2.80,.70,4.5,CRM]}},

 // Bichos e Montarias: celeiro com orelhinhas de gato
 bichos(K,w,d,h){const F=K.face(0,0,d/2),{T}=K,v='#5fae9f',cr='#fff6e6';K.base(w,d);K.cx(w,h-.4,d,v,TP.madeira,0,h/2+.2,0);for(const[f,L]of[[F,w],[K.face(Math.PI/2,w/2,0),d],[K.face(-Math.PI/2,-w/2,0),d]]){for(let i=0;i<L/.5-1;i++)f.bx(-L/2+.5+i*.5,h/2+.2,.02,.06,h-.4,.05,tom(v,.8),TP.madeira);for(const s of[1,-1])f.bx(s*L/2,h/2+.2,.03,.26,h-.4,.14,cr,TP.madeira);f.bx(0,h-.08,.05,L+.2,.24,.16,cr,TP.madeira)}
  K.telhado(K.face(),{w:w+.9,h:3.0,d:d+1.0,y:h-.1,pf:PF.celeiro,n:9,lt:.5,neve:.40,de:d,emp:v,te:TP.madeira,borda:cr,col:'#c8584e'});
  // orelhas
  for(const s of[1,-1]){const e=K.face(0,s*1.72,d/2+.74);const O=(k,c,o)=>{const P=[],N=[];const q=[[-.62*k,0],[.62*k,0],[.12*s*k,1.25*k]];for(const f of[1,-1]){const L=f>0?q:[q[1],q[0],q[2]];for(const p of L){P.push(...e.P(p[0],h+1.80+p[1]+(1-k)*.2,o*1+f*.0));N.push(0,0,f)}}K.b.cru(P,N,c,TP.pelucia)};O(1,'#f3b27a',.02);O(1,'#e79a5c',-.16);O(.60,'#ffc9d2',.05);const q=[[-.62,0],[.12*s,1.25],[.62,0]];e.tubo(q.slice(0,2).map(p=>[p[0],h+1.80+p[1],-.06]),.12,'#f3b27a',TP.pelucia,{n:4});e.tubo(q.slice(1).map(p=>[p[0],h+1.80+p[1],-.06]),.12,'#f3b27a',TP.pelucia,{n:4})}
  // patinha na empena
  F.disco(cr,TP.madeira,0,h+1.25,.06,.78,.78,.12);F.ad(G.tor,'#c8584e',TP.madeira,0,h+1.25,.12,[.78,.78,.6]);F.ad(G.sph,'#ff9fae',TP.pelucia,0,h+1.08,.15,[.32,.26,.10]);[-.38,-.14,.14,.38].forEach((x,i)=>F.ad(G.sph,'#ff9fae',TP.pelucia,x,h+(i%3?1.60:1.42),.15,[.12,.15,.08]));
  // portão de duas folhas com X
  for(const s of[1,-1]){const x=s*.62;F.bx(x,1.24,.08,1.18,2.1,.1,'#c8584e',TP.madeira);[[0,2.2,1.18,.13],[0,.26,1.18,.13],[0,1.3,1.18,.11]].forEach(q=>F.bx(x,q[1],.14,q[2],q[3],.06,cr,TP.madeira));for(const q of[1,-1])F.bx(x+q*.53,1.24,.14,.12,2.05,.06,cr,TP.madeira);F.viga(x-.48,.34,x+.48,1.24,.14,.10,.05,cr);F.viga(x+.48,.34,x-.48,1.24,.14,.10,.05,cr);F.bx(x,1.76,.13,.86,.68,.03,'WIN',0);F.bx(x,1.76,.16,.06,.7,.03,cr,TP.madeira)}F.bx(0,2.42,.1,2.8,.2,.2,MD2,TP.madeira);F.bx(0,.07,.5,2.6,.14,.8,PD,TP.pedra);F.ad(G.tor,OURO,TP.metal,.14,1.15,.2,[.08,.08,.08]);F.ad(G.tor,OURO,TP.metal,-.14,1.15,.2,[.08,.08,.08]);
  for(const s of[1,-1]){K.janela(F,s*2.45,1.05,.85,.8,{tipo:'reta',c:cr,cort:'#ffe0a8',flor:0});const p=F.P(s*1.65,2.1,.3);lampada(K.b,...p,1.1);F.bx(s*1.65,2.38,.16,.045,.045,.34,FERRO,TP.metal)}
  // feno, tigelas e casinha de passarinho
  const fe=(x,z,y,r)=>{T.ad(G.cyl,'#e8c46a',TP.pelo,[x,y,z],[r,.62,r],[0,0,Math.PI/2]);[-.2,.2].forEach(q=>T.ad(G.tor,'#b98a3c',TP.tecido,[x+q,y,z],[r*1.01,r*1.01,.16],[0,Math.PI/2,0]))};fe(-2.9,d/2+.45,.34,.34);fe(-2.25,d/2+.45,.34,.34);fe(-2.6,d/2+.42,.92,.32);
  [['#ff8f7e',2.2],['#5f8fe0',2.75]].forEach(([c,x])=>{T.ad(frust(.24,.19,.17,16),c,TP.liso,[x,.09,d/2+.62],1);T.ad(G.sph,'#b9804f',TP.pelo,[x,.16,d/2+.62],[.19,.07,.19])});K.rb(.42,.46,.36,'#ffcf6a',TP.madeira,3.25,2.55,d/2+.2);K.telhado(K.face(0,3.25,d/2+.2),{w:.72,h:.34,d:.52,y:2.76,n:2,lt:.2,neve:0,gelo:0,pin:0,pf:PF.reta,borda:0,col:'#c8584e'});F.disco('#4a3a2e',0,3.25,2.58,.39,.075,.075,.02);
  K.placa(F,2.92,.32,5.0,.74,'#2f7d72');K.chamine(1.9,-1.5,h+1.1,h+3.1);K.luzinhas(F,-3.3,3.3,2.46,.16,.05);K.neveChao(w,d);return{pl:[2.92,.40,4.7,CRM]}},

 // Casa da torre: pedra clara e torre com telhado de cone
 torre(K,w,d,h){const F=K.face(0,0,d/2),{T}=K,az='#4d7fd0';K.base(w,d);K.cx(w,h-.4,d,'#f6e6bd',TP.reboco,0,h/2+.2,0);K.cantos(w,d,.45,h-.1);K.telhado(K.face(Math.PI/2),{w:d+1.2,h:2.0,d:w+.7,y:h-.1,n:7,de:w,emp:'#f6e6bd',col:az,pin:0});
  const x=-1.45,z=1.15,r=1.15;K.volta(v=>[r*(1.08-.08*v+.10*smooth((v-.9)/.1)),4.55*v],28,8,'#e3e7f0',TP.pedra,{x,z,yr:2});for(const y of[.4,2.9,4.45])T.ad(G.tor,PD,TP.pedra,[x,y,z],[r*1.04,r*1.04,.9],[Math.PI/2,0,0]);K.cupula(x,z,t=>[1.62*(t*.9+.1*t*t),4.45+2.5*(1-t)-.22*Math.sin(t*Math.PI)],8,az,{neve:.44,lt:.38});T.ad(G.sph,OURO,TP.metal,[x,7.05,z],.12);T.ad(G.cyl,FERRO,TP.metal,[x,7.35,z],[.02,.6,.02]);
  K.mov.push({p:[x,7.5,z],f:q=>{q.com(TP.tecido,()=>{for(let i=0;i<6;i++)q.add(G.box,i%2?'#ffd35c':'#ff7f6e',.12+i*.11,-.02*i,0,.12,.30-i*.035,.025)})},t:(m,t)=>{m.rotation.y=.5+Math.sin(t*.8)*.5;m.scale.x=1+Math.sin(t*5)*.05}});
  const A=K.face(-.18,x+Math.sin(-.18)*r,z+Math.cos(-.18)*r);K.janela(A,0,3.3,.55,.55,{c:MD2,cort:'#ffd9a8',flor:1});K.janela(A,0,1.15,.55,.62,{c:MD2,cort:'#ffd9a8',flor:1});
  K.porta(F,.55,1.0,1.40,'#3f69b5',{lamp:1,guirl:'#e8544a',tapete:'#ffd35c'});K.janela(F,1.72,1.15,.5,.62,{cort:'#ffd9a8',flor:1,c:MD2});
  // janela de sótão
  const S=K.face(0,.95,1.25);K.cx(1.0,.95,.9,'#f6e6bd',TP.reboco,.95,h+.55,1.2);K.telhado(K.face(0,.95,1.05),{w:1.55,h:.7,d:1.5,y:h+.98,n:3,lt:.36,neve:.5,de:1.2,emp:'#f6e6bd',col:az,gelo:0,pin:0});K.janela(K.face(0,.95,1.65),0,h+.55,.5,0,{tipo:'redonda',neve:0});
  K.chamine(1.35,-.75,h+.7,h+2.4);K.barril(2.35,d/2+.35,.5);K.luzinhas(F,-.2,2.4,h-.18,.55);K.neveChao(w,d);return{lenha:1}},

 // Sobradinho cor-de-rosa com sacada de corações
 sobrado(K,w,d,h){const F=K.face(0,0,d/2),{T}=K,ro='#e58aa6',H=4.7,mw='#a35a72';K.base(w,d);K.cx(w,2.0,d,'#d8efe0',TP.reboco,0,1.42,0);K.enxaimel(w,d,.44,2.5,CRM,{jan:'#ffd3e0'});K.cx(w+.35,2.2,d+.35,'#fde3ea',TP.reboco,0,3.6,0);K.enxaimel(w+.35,d+.35,2.52,H,CRM,{jan:'#ffd3e0',escora:1});
  K.telhado(K.face(),{w:w+1.4,h:2.2,d:d+1.2,y:H-.1,n:8,neve:.42,de:d+.35,emp:'#fde3ea',borda:CRM,renda:CRM,col:ro});const G2f=K.face(0,0,d/2+.18);
  K.porta(F,0,1.0,1.28,mw,{moldura:CRM,mm:TP.madeira,lamp:0,guirl:'#e8544a',tapete:ro});for(const s of[1,-1])K.janela(F,s*1.45,1.05,.62,.62,{c:CRM,ven:ro,cort:'#fff3df',flor:1});
  // sacada
  K.cx(2.7,.14,.95,CRM,TP.madeira,0,2.62,d/2+.6);[-1.2,1.2].forEach(x=>K.cx(.12,.75,.12,CRM,TP.madeira,x,2.26,d/2+.55,.75));T.ml([[-1.3,3.32,d/2+.22],[-1.3,3.32,d/2+1.02],[1.3,3.32,d/2+1.02],[1.3,3.32,d/2+.22]],.05,mw,TP.madeira,{n:3*8,m:6});for(let i=0;i<7;i++){const x=-1.2+i*.4;F.bx(x,2.98,1.02,.05,.62,.05,CRM,TP.madeira);if(i<6)F.ad(G.heart,ro,TP.madeira,x+.2,2.98,1.02,[.13,.13,.10])}for(const s of[1,-1]){K.cx(.10,.8,.10,CRM,TP.madeira,s*1.3,3.0,d/2+1.02);T.ad(G.sph,NV,TP.neve,[s*1.3,3.42,d/2+1.02],[.11,.07,.11])}K.floreira(F,0,2.86,1.7,1.14,mw);
  K.janela(G2f,0,2.75,.95,1.0,{c:CRM,cort:'#ffd3e0'});for(const s of[1,-1])K.janela(G2f,s*1.72,3.2,.5,.6,{c:CRM,ven:0,cort:'#ffd3e0'});F.ad(G.heart,'WIN',0,0,H+.95,.24,[.34,.34,.10]);F.ad(G.heart,CRM,TP.madeira,0,H+.95,.20,[.43,.43,.10]);
  K.chamine(1.4,-.9,H+.5,H+2.3,{c:'#d99a90'});K.luzinhas(F,-2.4,2.4,2.44,.24);K.trepa(F,[[-2.15,.2,.12],[-2.2,1.3,.14],[-2.05,2.2,.18],[-2.3,3.2,.3],[-2.2,4.1,.3]]);K.neveChao(w,d);return{}},

 // Chalé triangular: telhado até o chão e frente de vidro
 chale(K,w,d,h){const F=K.face(0,0,d/2),{T}=K,ve='#3f9c93',H=5.1,mc='#b98250';K.base(w-.3,d,.36);K.telhado(K.face(),{w:w+.9,h:H,d:d+1.5,y:.30,n:13,lt:.5,pf:PF.reta,neve:.40,de:d,emp:mc,te:TP.madeira,borda:'#8a5a34',col:ve,t:TP.madeira,g:.07});
  for(let i=-4;i<5;i++)F.bx(i*.5,.4+(H-1)*(1-Math.abs(i)*.5/2.75)/2,.015,.035,(H-1)*(1-Math.abs(i)*.5/2.75),.03,tom(mc,.7),TP.madeira);
  // vidraça em leque
  const y0=2.55;for(const s of[1,-1]){const P=[],N=[];for(const p of s>0?[[.06,y0],[1.12,y0],[.06,4.35]]:[[-.06,y0],[-.06,4.35],[-1.12,y0]]){P.push(...F.P(p[0],p[1],.07));N.push(0,0,1)}K.b.cru(P,N,new Color(10/1,10,10).getHex?'#ffcf8a':'#ffcf8a',TP.gelo);F.viga(s*1.2,y0-.05,s*.02,4.55,.09,.12,.12,CRM)}F.bx(0,y0+.0,.09,2.6,.13,.14,CRM,TP.madeira);F.bx(0,3.45,.10,.09,1.9,.08,CRM,TP.madeira);F.bx(0,3.35,.10,1.4,.07,.07,CRM,TP.madeira);for(const s of[1,-1]){F.bx(s*.28,2.95,.075,.42,.66,.02,'WIN',0);F.bx(s*.22,3.62,.075,.28,.42,.02,'WIN',0);F.bx(s*.70,2.83,.075,.30,.42,.02,'WIN',0)}
  K.porta(F,0,1.0,1.3,'#2f7a72',{moldura:CRM,mm:TP.madeira,lamp:0,visor:1,tapete:'#ff9f6a'});for(const s of[1,-1]){K.janela(F,s*1.35,1.0,.66,.62,{tipo:'reta',c:CRM,cort:'#ffd9a8',flor:1})}
  // tirolesa de luzes, esquis e trenó encostado
  for(const s of[1,-1])for(let i=0;i<11;i++){const t=(i+.5)/11;F.ad(G.sph,'BULB'+(i%5),0,s*t*(w+.9)/2*.97,.12+H*(1-t),.86,[.07,.09,.07])}
  for(const[x,c]of[[-2.02,'#ff7f6e'],[-1.84,'#ff7f6e']])T.ml([[x-.12,.05,d/2+.62],[x,1.1,d/2+.36],[x+.05,1.85,d/2+.2],[x+.06,2.0,d/2+.30]],.055,c,TP.liso,{n:8,m:5});K.chamine(1.15,-.7,2.6,5.35);T.ad(G.star,OURO,TP.metal,[0,5.75,d/2+.8],[.26,.26,.2]);K.neveChao(w-.4,d);return{}},

 // Moinho: as pás giram de verdade
 moinho(K,w,d,h){const{T}=K,vm='#d8564c',r=y=>lerp(2.12,1.38,y/5.2);K.volta(v=>[2.3-.06*v,.62*v],36,2,'#a9b1c4',TP.pedra,{yr:0});T.ad(G.tor,PD,TP.pedra,[0,.62,0],[2.22,2.22,1.4],[Math.PI/2,0,0]);K.volta(v=>[r(v*5.2),.6+4.6*v],36,8,'#fff1d2',TP.reboco,{yr:2});
  for(const a of[.95,-.95,1.9,-1.9,2.8,-2.8])T.ml([[0,.6],[0,2.8],[0,5.1]].map(q=>[Math.sin(a)*r(q[1])*1.0,q[1],Math.cos(a)*r(q[1])]),.09,MD2,TP.madeira,{n:4,m:6});for(const y of[2.55,5.1])T.ad(G.tor,MD2,TP.madeira,[0,y,0],[r(y)*1.02,r(y)*1.02,1.0],[Math.PI/2,0,0]);
  // varanda em volta
  T.ad(frust(2.35,2.2,.12,32),MD,TP.madeira,[0,2.62,0],1);T.ml(Array.from({length:33},(_,i)=>{const a=i/32*TAU;return[Math.sin(a)*2.28,3.22,Math.cos(a)*2.28]}),.045,CRM,TP.madeira,{n:44,m:5});for(let i=0;i<18;i++){const a=(i+.5)/18*TAU;T.ad(G.cyl,CRM,TP.madeira,[Math.sin(a)*2.28,2.94,Math.cos(a)*2.28],[.035,.56,.035])}for(let i=0;i<10;i++){const a=i/10*TAU+.3;T.ad(G.sph,NV,TP.neve,[Math.sin(a)*2.1,2.70,Math.cos(a)*2.1],[.35,.08,.22])}
  K.cupula(0,0,t=>[1.80*Math.sin(t*Math.PI/2*.96)*1.02,5.08+1.35*Math.cos(t*Math.PI/2)],6,vm,{neve:.52,lt:.42});T.ad(G.sph,OURO,TP.metal,[0,6.62,0],.13);
  const F=K.face(0,0,r(1)+.10);K.porta(F,0,1.0,1.3,'#b8443c',{lamp:1,guirl:'#ffd35c',tapete:'#ffd35c'});for(const a of[.62,-.62]){const q=r(1.3);K.janela(K.face(a,Math.sin(a)*q,Math.cos(a)*q),0,1.15,.5,.5,{c:MD2,cort:'#ffd9d2',flor:1})}for(const a of[.55,-.55]){const q=r(3.6);K.janela(K.face(a,Math.sin(a)*q,Math.cos(a)*q),0,3.75,.5,0,{tipo:'redonda',c:MD2})}
  T.ad(G.cyl,MD2,TP.madeira,[0,4.95,1.75],[.15,.75,.15],[Math.PI/2,0,0]);
  K.mov.push({p:[0,4.95,2.22],f:q=>{q.com(TP.madeira,()=>{q.add(G.cyl,MD2,0,0,0,.26,.24,.26,Math.PI/2);for(let i=0;i<4;i++){const a=i*Math.PI/2,s=Math.sin(a),c=Math.cos(a),pt=(x,y)=>[x*c+y*s,-x*s+y*c],bx=(x,y,w,h,e,k)=>{const p=pt(x,y);q.add(G.box,k,p[0],p[1],.02,w,h,e,0,0,-a)};bx(0,1.25,.11,2.5,.10,MD2);for(let j=0;j<7;j++)bx(.27,.62+j*.29,.52,.045,.05,MD);bx(.52,1.5,.05,1.8,.05,MD);const p=pt(.29,1.5);q.com(TP.tecido,()=>q.add(G.box,i%2?'#ffffff':'#f0695e',p[0],p[1],-.02,.42,1.72,.02,0,0,-a))}});q.com(TP.metal,()=>q.add(G.star,OURO,0,0,.16,.22))},t:(m,t)=>{m.rotation.z=-t*.55}});
  K.barril(-1.9,1.75,.5,'#a5713f',0);T.ad(G.sph,'#fff3df',TP.tecido,[1.85,.30,1.75],[.34,.36,.30]);T.ad(G.sph,'#f3e2c0',TP.tecido,[2.25,.26,1.45],[.30,.32,.28]);T.ad(G.tor,'#d8564c',TP.tecido,[1.85,.62,1.75],[.10,.10,.12],[Math.PI/2,0,0]);K.ch.push([-.5,6.4,-.7]);K.neveChao(w,d,{sem:1});return{}},

 // Observatório: cúpula com luneta
 observatorio(K,w,d,h){const{T}=K,ro='#7a63c4',r=2.05;K.volta(v=>[r+.2-.05*v,.5*v],36,2,'#a9b1c4',TP.pedra,{yr:0});K.volta(v=>[r,.45+2.75*v],36,4,'#dfe6fb',TP.reboco,{yr:1.6});T.ad(G.tor,PD,TP.pedra,[0,.5,0],[r*1.05,r*1.05,1.2],[Math.PI/2,0,0]);K.volta(v=>[r+.04+.30*smooth(v),3.05+.35*v],36,4,'#8a78d6',TP.pedra,{yr:2});T.ad(G.tor,OURO,TP.metal,[0,3.42,0],[r+.34,r+.34,1.1],[Math.PI/2,0,0]);
  for(let i=0;i<12;i++){const a=(i+.5)/12*TAU;T.ad(G.star,OURO,TP.metal,[Math.sin(a)*(r+.26),3.22,Math.cos(a)*(r+.26)],[.14,.14,.10],[0,a,0])}
  // cúpula em gomos, com fenda
  const R0=r+.12,cu=(a0,a1,W,c)=>K.volta(v=>[R0*Math.cos(v*Math.PI/2),3.42+R0*1.02*Math.sin(v*Math.PI/2)],W,14,c,TP.metal,{a0,a1,yr:3.4});cu(.30,TAU-.30,40,(x,y,z)=>{const a=Math.atan2(x,z);return new Color(ro).multiplyScalar(Math.abs(Math.sin(a*8))<.10?.7:1.02)});K.volta(v=>[R0*.93*Math.cos(v*Math.PI/2),3.42+R0*.95*Math.sin(v*Math.PI/2)],6,10,'#2c2860',0,{a0:-.34,a1:.34,yr:3.4});for(const s of[1,-1])T.ml([0,1,2,3,4,5].map(i=>{const e=i/5*Math.PI/2*.98;return[Math.sin(.30*s)*R0*1.02*Math.cos(e),3.42+R0*1.05*Math.sin(e),Math.cos(.30*s)*R0*1.02*Math.cos(e)]}),.07,OURO,TP.metal,{n:12,m:6});for(let i=0;i<9;i++)T.ad(G.star,'#fff0b0',TP.metal,[Math.sin(-.2+.05*i)*1.9*Math.cos(.2+i*.13)*.9,3.7+i*.19,1.85*Math.cos(.15+i*.14)+.05],.05);
  K.volta((v,a)=>{const e=Math.PI/2*(1-v*(.52+.05*Math.sin(a*6))),th=.13*Math.sqrt(Math.max(0,1-v**7))+.02;return[(R0+th)*Math.cos(e),3.42+(R0+th)*1.02*Math.sin(e)]},40,8,NV,TP.neve,{a0:.36,a1:TAU-.36,yr:3.4});
  // luneta
  const L=[0,4.15,1.35],D=[0,.62,.785],at=k=>[0,L[1]+D[1]*k,L[2]+D[2]*k],rx=Math.atan2(D[2],D[1]);[[0,.34,.95,'#e8b44e'],[.78,.27,.8,'#5a4aa0'],[1.4,.23,.55,'#e8b44e']].forEach(q=>T.ad(G.cyl,q[3],TP.metal,at(q[0]),[q[1],q[2],q[1]],[rx,0,0]));T.ad(G.tor,OURO,TP.metal,at(1.68),[.25,.25,.35],[rx-Math.PI/2,0,0]);T.ad(G.cyl,'#a8dcff',TP.gelo,at(1.66),[.21,.03,.21],[rx,0,0]);
  const f=a=>K.face(a,Math.sin(a)*r,Math.cos(a)*r);K.porta(f(0),0,1.0,1.4,'#5a4aa0',{moldura:OURO,mm:TP.metal,lamp:1,visor:1,tapete:'#ffd35c',gr:.08});for(const a of[.72,-.72]){K.janela(f(a),0,1.75,.72,0,{tipo:'redonda',c:OURO,t:TP.metal});K.floreira(f(a),0,1.0,.8,.18,'#5a4aa0')}
  // lua e estrela na fachada
  const M=f(0);M.ad(G.tor,'#ffe08a',TP.metal,0,2.62,.10,[.24,.24,.5]);M.ad(G.star,'#ffe08a',TP.metal,0,2.62,.14,.15);T.ad(G.cyl,FERRO,TP.metal,[-1.7,.55,1.75],[.03,1.1,.03]);T.ad(G.sph,'#6f9fe0',TP.liso,[-1.7,1.2,1.75],.22);T.ad(G.tor,OURO,TP.metal,[-1.7,1.2,1.75],[.34,.34,.18],[1.2,0,.3]);K.chamine(1.5,-1.35,2.9,4.75,{l:.45});K.neveChao(w,d,{sem:1});return{}},

 // Casa cogumelo
 cogumelo(K,w,d,h){const{T}=K,la='#ef8f3e',r=v=>1.92+.22*Math.pow(1-v,2)-.22*Math.sin(v*Math.PI);K.volta(v=>[r(v),3.1*v],36,10,(x,y,z)=>new Color('#fff0d6').multiplyScalar(.94+.06*Math.sin(Math.atan2(x,z)*26)),TP.reboco,{yr:1.5});
  const c=v=>{const e=v*Math.PI/2;return[3.35*Math.sin(e)*(1+.06*Math.sin(e)),2.62+3.1*Math.pow(Math.cos(e),.80)]};K.volta(c,48,16,(x,y,z)=>new Color(la).multiplyScalar(.90+.13*smooth((y-2.6)/2.4)),TP.liso,{yr:2.2});K.volta(v=>[lerp(3.50,1.7,v),2.62-.26*Math.sin(v*Math.PI*.6)+.10*v],48,4,(x,y,z)=>new Color('#ffe6c4').multiplyScalar(.86+.14*Math.abs(Math.sin(Math.atan2(x,z)*30))),TP.pele,{yr:5});T.ml(Array.from({length:37},(_,i)=>{const a=i/36*TAU;return[Math.sin(a)*3.5,2.62,Math.cos(a)*3.5]}),.12,tom(la,.9),TP.liso,{n:48,m:7});
  for(let i=0;i<17;i++){const B0=i<9,a=B0?(i+.5)/9*TAU:(i-9)/8*TAU+.39,v=(B0?.80:.565)+.03*Math.sin(i*2.3),q=c(v),k=(B0?.30:.24)+.09*Math.sin(i*1.7),e=v*Math.PI/2;T.ad(G.sph,'#fff8ea',TP.pelucia,[Math.sin(a)*q[0],q[1],Math.cos(a)*q[0]],[k,k,.09],gira(a,-(Math.PI/2-e)*.95))}
  K.volta((v,a)=>{const e=.40+.05*Math.sin(a*5)+.03*Math.sin(a*9),q=c(v*e),th=.16*Math.sqrt(Math.max(0,1-v**7))+.02;return[q[0]+th*.4*smooth(v*3),q[1]+th]},40,9,NV,TP.neve,{yr:2});
  const f=(a,v=.4)=>K.face(a,Math.sin(a)*r(v),Math.cos(a)*r(v));T.ad(G.cyl,'#fff0d6',TP.reboco,[0,.90,1.72],[.92,.80,.92],[Math.PI/2,0,0]);T.ad(G.sph,NV,TP.neve,[0,1.80,1.8],[.62,.10,.36]);K.porta(K.face(0,0,2.10),0,1.5,0,'#a8593a',{redonda:1,moldura:'#ffd98a',mm:TP.madeira,lamp:1,tapete:'#8fc78a'});for(const a of[.78,-.78]){K.janela(f(a),0,1.45,.7,0,{tipo:'redonda',c:MD2});K.floreira(f(a),0,.80,.8,.16)}
  // janelinha no chapéu
  {const q=K.face(0,0,2.55);T.ad(G.cyl,'#ffe6c4',TP.reboco,[0,4.0,2.95],[.50,.95,.50],[Math.PI/2,0,0]);K.janela(K.face(0,0,3.44),0,4.0,.66,0,{tipo:'redonda',c:MD2,neve:0});T.ad(G.sph,NV,TP.neve,[0,4.49,3.05],[.46,.14,.48])}
  K.chamine(1.3,-.6,4.3,5.75,{torta:1,l:.42});[[-2.15,1.75,.42,'#ff8f7e'],[-1.75,2.15,.28,'#ffc94a'],[2.3,1.55,.36,'#c9a0ff']].forEach(q=>cogu(K.b,q[0],0,q[1],q[2],q[3]));K.luzinhas(K.face(0,0,0),-1.6,1.6,2.35,3.05,.08,8);K.neveChao(w,d,{sem:1});return{}},

 // Casa barco: casco virado como telhado
 barco(K,w,d,h){const F=K.face(0,0,d/2),{T}=K,az='#3f74bd';K.base(w,d);K.cx(w,h-.9,d,'#eef3fa',TP.liso,0,h/2,0);for(let i=0;i<6;i++)for(const[f,L]of[[F,w],[K.face(Math.PI/2,w/2),d],[K.face(-Math.PI/2,-w/2),d]])f.bx(0,.62+i*.33,.03,L,.31,.05,i%2?'#f4f7fc':'#e6edf7',TP.liso,0,-.09);for(const s of[1,-1])for(const q of[1,-1])K.cx(.24,h-.7,.24,az,TP.madeira,s*w/2,h/2,q*d/2);
  // casco: proa para a direita
  const cas=(v,k)=>{const x=lerp(-3.05,3.35,v),e=(x+.1)/3.3,W=2.45*Math.pow(Math.max(0,1-Math.pow(Math.abs(e),e>0?2.6:5)),.62),H=2.15*(1-.12*Math.pow(Math.abs(e),3));return[x,W,H]};const cc=(a,v,e=0)=>{const[x,W,H]=cas(v);return[x,2.35+(H+e)*Math.pow(Math.max(0,Math.cos(a)),.72),Math.sin(a)*(W+e)]};K.malha((u,v)=>cc((u-.5)*Math.PI,v),30,34,az,TP.madeira,[0,2.2,0]);for(const s of[1,-1]){for(const[a,z,c]of[[1.36,1.571,'#fff3df'],[1.22,1.36,'#e8544a']])K.malha((u,v)=>cc(s*lerp(a,z,u),v,.025),4,34,c,TP.liso,[0,2.2,0]);for(const a of[.45,.66,.86,1.05,1.22])T.ml(Array.from({length:17},(_,i)=>cc(s*a,.015+i/16*.97,.01)),.028,tom(az,.62),TP.madeira,{n:22,m:4})}
  K.malha((u,v)=>{const[x,W]=cas(v);return[x,2.36,(u-.5)*2*W]},6,20,tom(az,.6),TP.madeira,[0,4,0]);T.ml(Array.from({length:31},(_,i)=>{const[x,W]=cas(i/30);return[x,2.38,W]}).concat(Array.from({length:30},(_,i)=>{const[x,W]=cas(1-i/30);return[x,2.38,-W]})),.10,MD,TP.madeira,{n:70,m:6});T.ml([[-3.0,3.6,0],[-2.4,4.52,0],[0,4.62,0],[2.4,4.5,0],[3.2,3.6,0]],.11,MD,TP.madeira,{n:20,m:6});
  K.malha((u,v)=>{const x=lerp(-2.75,2.75,v),q=Math.abs(2*v-1),e=.62+.10*Math.sin(x*2.2)+.06*Math.sin(x*4.1),a=(u-.5)*2*e,[,W,H]=cas((x+3.05)/6.4),th=.17*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(2*u-1),7)))*Math.sqrt(Math.max(0,1-q**12))+.03;return[x,2.35+H*Math.pow(Math.cos(a),.72)+th,Math.sin(a)*(W+th*.6)]},18,26,NV,TP.neve,[0,2.2,0]);
  K.porta(F,0,1.0,1.18,'#e8544a',{moldura:MD,mm:TP.madeira,lamp:0,tapete:az,visor:1});for(const s of[1,-1]){K.janela(F,s*1.5,1.35,.78,0,{tipo:'redonda',c:OURO,t:TP.metal,neve:0});}
  for(const x of[-1.5,0,1.5]){const e=.62;K.janela(K.face(0,x,2.33),0,3.25,.5,0,{tipo:'redonda',c:OURO,t:TP.metal,neve:0})}
  boia(K.b,-2.05,.55,d/2+.35,.42);[[1.95,.1],[2.2,-.1]].forEach(([x,k])=>{T.ml([[x,.05,d/2+.5],[x+k,1.2,d/2+.28],[x+k*1.6,2.2,d/2+.18]],.035,MD,TP.madeira,{n:5,m:5});K.cx(.20,.5,.04,'#ffd35c',TP.madeira,x+.0,.32,d/2+.48,-.18,0,-k*.4)});
  // mastro com bandeirinhas
  T.ad(G.cyl,MD,TP.madeira,[-1.9,5.2,0],[.06,1.7,.06]);T.ad(G.sph,OURO,TP.metal,[-1.9,6.1,0],.10);for(let i=0;i<7;i++){const t=(i+.5)/7;T.ad(G.cone5,PARTY[i%4],TP.tecido,[lerp(-1.9,3.0,t),lerp(5.9,4.3,t)-.35*Math.sin(t*Math.PI),0],[.15,.30,.03],[Math.PI,0,0])}T.ml([[-1.9,6.0,0],[.5,4.95,0],[3.0,4.45,0]],.018,FERRO,TP.tecido,{n:10,m:4});
  T.ml([[2.75,1.15,d/2+.25],[2.75,.35,d/2+.35]],.05,FERRO,TP.metal,{n:3,m:5});T.ml([[2.45,.42,d/2+.35],[2.52,.22,d/2+.35],[2.75,.12,d/2+.35],[2.98,.22,d/2+.35],[3.05,.42,d/2+.35]],.05,FERRO,TP.metal,{n:10,m:5});K.chamine(1.2,-.6,4.1,5.55,{l:.42});K.luzinhas(F,-2.2,2.2,2.26,.55);K.neveChao(w,d);return{}},

 // Toca na colina
 toca(K,w,d,h){const F=K.face(0,0,d/2),{T}=K,H=3.35,A=2.75;const mon=(u,v)=>{const a=lerp(-Math.PI/2,Math.PI/2,u),r=v*Math.PI/2;return[Math.sin(a)*A*1.12,0,0]};
  // morro: neve em cima e grama na beirada da frente
  K.malha((u,v)=>{const a=(u-.5)*Math.PI,q=Math.pow(1-v,1),k=Math.sqrt(Math.max(0,1-Math.pow(v,2.4)));return[Math.sin(a)*(A+.42)*(.35+.65*k),Math.cos(a)*(H+.35)*k-.05,lerp(d/2+.05,-d/2-.55,v)]},34,18,(x,y,z)=>new Color('#8cbf6e').lerp(new Color(NV),smooth((d/2-.38+.16*Math.sin(x*4)+.1*Math.sin(y*6)-z)/.35)),TP.neve,[0,0,-.4]);
  // fachada de pedra em meia-lua
  {const P=[],N=[];for(let i=0;i<24;i++){const p=k=>{const a=(k/24-.5)*Math.PI;return F.P(Math.sin(a)*(A+.02),Math.cos(a)*(H+.0),.02)};for(const q of[F.P(0,0,.02),p(i+1),p(i)]){P.push(...q);N.push(0,0,1)}}K.b.cru(P,N,'#f3dfb4',TP.reboco)}
  for(let i=0;i<19;i++){const a=((i+.5)/19-.5)*Math.PI;F.ad(rbox(1,1,1),K.cor(PD,.10),TP.pedra,Math.sin(a)*(A+.12),Math.cos(a)*(H+.10),.10,[.50,.40,.42],0,-a)}for(let i=0;i<26;i++){const a=((i+.5)/26-.5)*Math.PI;F.ad(G.lo,i%2?'#6faa58':'#8cc46c',TP.folha,Math.sin(a)*(A+.42),Math.cos(a)*(H+.40),.02+.05*(i%3),[.24,.20,.24]);if(i%3===1)F.ad(G.star,FLO[i%5],TP.tecido,Math.sin(a)*(A+.45),Math.cos(a)*(H+.48),.26,.10)}
  F.viga(-2.5,.12,2.5,.12,.05,.26,.2,MD2);K.porta(F,0,1.85,0,'#4f9a5a',{redonda:1,moldura:MD,mm:TP.madeira,lamp:1,tapete:'#ffd35c'});for(const s of[1,-1]){K.janela(F,s*1.78,1.35,.78,0,{tipo:'redonda',c:MD,neve:0});K.floreira(F,s*1.78,.74,.85,.18)}K.janela(F,0,2.62,.55,0,{tipo:'redonda',c:MD,neve:0});
  // cerquinha, caixa de correio e chaminé torta
  for(const s of[1,-1]){for(let i=0;i<4;i++){const x=s*(1.35+i*.38);K.cx(.10,.55,.06,CRM,TP.madeira,x,.28,d/2+.85);T.ad(G.cone5,CRM,TP.madeira,[x,.61,d/2+.85],[.07,.12,.05])}K.cx(1.45,.07,.05,CRM,TP.madeira,s*1.92,.36,d/2+.82)}K.cx(.09,.95,.09,MD,TP.madeira,1.0,.48,d/2+1.0);K.rb(.30,.24,.42,'#e8544a',TP.liso,1.0,1.02,d/2+1.0);K.chamine(1.15,-.7,2.7,4.35,{torta:1,l:.45});return{}},

 // Casa do relógio
 relogio(K,w,d,h){const F=K.face(0,0,d/2),{T}=K,co='#e0705c',px=0,pz=d/2-.62,L=1.75;K.base(w,d);K.cx(w,h-.4,d,'#fbeac0',TP.reboco,0,h/2+.2,0);K.enxaimel(w,d,.44,h,'#7a4a36',{jan:'#ffd9c8'});K.telhado(K.face(Math.PI/2),{w:d+1.2,h:2.0,d:w+.8,y:h-.1,n:7,de:w,emp:'#fbeac0',col:co,pin:0});
  K.cx(L,5.2,L,'#fff3dc',TP.reboco,px,2.6,pz);const Z=pz+L/2,Q=K.face(0,0,Z);for(const s of[1,-1])for(const q of[1,-1])K.cx(.2,5.0,.2,'#7a4a36',TP.madeira,s*L/2,2.7,pz+q*L/2);for(const y of[2.65,5.1])K.cx(L+.3,.2,L+.3,'#7a4a36',TP.madeira,0,y,pz);
  // telhado em pirâmide da torre
  K.cupula(0,pz,t=>[1.55*(t*.86+.14*t*t*t),5.2+1.75*(1-t)-.16*Math.sin(t*Math.PI)],6,co,{neve:.46,lt:.38});T.ad(G.sph,OURO,TP.metal,[0,7.02,pz],.11);T.ad(G.cone5,OURO,TP.metal,[0,7.32,pz],[.06,.5,.06]);
  // mostrador
  Q.disco('#fffdf4',0,0,3.95,.08,.70,.70,.12);Q.ad(G.tor,OURO,TP.metal,0,3.95,.14,[.72,.72,.85]);for(let i=0;i<12;i++){const a=i/12*TAU;Q.bx(Math.sin(a)*.56,3.95+Math.cos(a)*.56,.15,i%3?.035:.06,i%3?.10:.16,.02,'#4a3a5c',0,-a)}Q.ad(G.sph,OURO,TP.metal,0,3.95,.20,.06);
  const po=(l,e)=>q=>q.com(TP.metal,()=>{q.add(G.box,'#4a3a5c',0,l*.42,0,e,l,.025);q.add(G.oct,'#4a3a5c',0,l*.86,0,e*1.5,.10,.03)});K.mov.push({p:[0,3.95,Z+.18],f:po(.56,.05),t:(m,t)=>{m.rotation.z=-t*.21}},{p:[0,3.95,Z+.165],f:po(.36,.07),t:(m,t)=>{m.rotation.z=-t*.21/12-1.2}});
  K.porta(Q,0,.95,1.35,'#b8503f',{moldura:CRM,mm:TP.madeira,lamp:0,guirl:'#ffd35c',tapete:'#8fc7b8'});for(const s of[1,-1]){K.janela(F,s*1.55,1.15,.62,.65,{c:'#7a4a36',ven:co,cort:'#ffd9c8',flor:1})}
  // engrenagens de enfeite girando e pêndulo
  const en=(r,c)=>q=>q.com(TP.metal,()=>{q.add(G.tor,c,0,0,0,r*.72,r*.72,r*1.3);for(let i=0;i<10;i++){const a=i/10*TAU;q.add(G.box,c,Math.sin(a)*r*.94,Math.cos(a)*r*.94,0,r*.24,r*.24,.10,0,0,-a)}for(let i=0;i<3;i++)q.add(G.box,c,0,0,0,r*.12,r*1.4,.06,0,0,i*Math.PI/3)});K.mov.push({p:[1.42,h+.62,d/2+.52],f:en(.40,'#e8b44e'),t:(m,t)=>{m.rotation.z=t*.5}},{p:[1.98,h+.28,d/2+.54],f:en(.26,'#c9d3e4'),t:(m,t)=>{m.rotation.z=-t*.77+.2}});K.cx(.12,.9,.12,MD2,TP.madeira,1.42,h+.2,d/2+.40);K.cx(.10,.6,.10,MD2,TP.madeira,1.98,h+.0,d/2+.42);
  K.chamine(-1.45,-.8,h+.6,h+2.3);K.luzinhas(F,-2.4,-.95,h-.2,.58,.06,4);K.luzinhas(F,.95,2.4,h-.2,.58,.06,4);K.barril(-2.3,d/2+.35,.5);K.neveChao(w,d);return{lenha:1}},

 // Cabana de toras com varanda
 toras(K,w,d,h){const{T}=K,tr=['#b07a4a','#a06c3f','#bd8853'],n=8,r=.175;K.cx(w-.1,h-.2,d-.1,'#7a5233',TP.madeira,0,h/2,0);K.cx(w+.2,.22,d+.2,'#a9b1c4',TP.pedra,0,.10,0);const Z=d/2-.0;
  for(let i=0;i<n;i++){const y=.36+i*r*1.86;for(const q of[1,-1]){const c=tr[(i+(q>0?0:1))%3];T.ad(G.cyl,c,TP.madeira,[0,y,q*(d/2-.06)],[r,w+.55,r],[0,0,Math.PI/2]);for(const s of[1,-1])T.ad(G.cyl,'#ecd0a0',TP.madeira,[s*(w/2+.285),y,q*(d/2-.06)],[r*.86,.02,r*.86],[0,0,Math.PI/2]);T.ad(G.cyl,tr[(i+2)%3],TP.madeira,[q*(w/2-.06),y+r*.93,0],[r,d+.55,r],[Math.PI/2,0,0]);for(const s of[1,-1])T.ad(G.cyl,'#ecd0a0',TP.madeira,[q*(w/2-.06),y+r*.93,s*(d/2+.285)],[r*.86,.02,r*.86],[Math.PI/2,0,0])}}
  K.telhado(K.face(),{w:w+1.4,h:2.05,d:d+2.0,y:h+.02,n:8,neve:.46,pf:PF.reta,de:d,emp:'#a06c3f',te:TP.madeira,borda:'#7a5233',col:(i,j)=>['#8a6a4a','#7a5c40','#9a7a56'][(i*2+j)%3],t:TP.madeira,g:.06,lt:.38});const F=K.face(0,0,d/2+.12);
  for(let i=0;i<4;i++)F.bx(0,h+.35+i*.36,.0,4.4-i*1.05,.05,.03,'#6d4a30',TP.madeira);F.ad(G.star,'#ffd98a',TP.madeira,0,h+.92,.05,[.30,.30,.2]);
  // varanda: colunas, guarda-corpo e cadeira de balanço
  K.cx(w+.4,.14,.95,MD,TP.madeira,0,.09,d/2+.55);for(const s of[1,-1]){T.ad(G.cyl,tr[0],TP.madeira,[s*(w/2+.02),h/2+.05,d/2+.90],[.12,h,.12]);T.ml([[s*(w/2+.02),h-.55,d/2+.90],[s*(w/2-.45),h-.05,d/2+.90]],.07,tr[1],TP.madeira,{n:2,m:6});T.ml([[s*(w/2),.85,d/2+.90],[s*.95,.85,d/2+.90]],.055,tr[2],TP.madeira,{n:2,m:6});for(let i=0;i<4;i++)T.ad(G.cyl,tr[1],TP.madeira,[s*(1.05+i*.33),.50,d/2+.90],[.04,.66,.04]);T.ad(G.sph,NV,TP.neve,[s*1.6,.92,d/2+.90],[.5,.05,.08]);T.ad(G.cyl,tr[1],TP.madeira,[s*.95,.52,d/2+.90],[.07,.86,.07])}T.ad(G.cyl,tr[2],TP.madeira,[0,h+.0,d/2+.90],[.12,w+.5,.12],[0,0,Math.PI/2]);
  K.porta(F,0,1.0,1.28,'#8f4a35',{moldura:'#7a5233',mm:TP.madeira,lamp:0,guirl:'#e8544a',tapete:'#c8584e',y:.2});for(const s of[1,-1])K.janela(F,s*1.48,1.10,.72,.72,{tipo:'reta',c:'#7a5233',ven:'#c8584e',cort:'#ffe6a8'});const p=[0,h-.42,d/2+.88];lampada(K.b,...p,1.3);
  K.chamine(1.45,-.6,h+.4,h+2.6,{c:'#aeb6c6',l:.66});K.luzinhas(K.face(0,0,d/2+.9),-2.4,2.4,h-.10,.14);K.neveChao(w,d+1.2);return{lenha:1}},

 // Casa da Cacau: caneca de chocolate quente
 caneca(K,w,d,h){const{T}=K,cr='#fff1dc',ch='#7a4630',r=v=>2.02+.10*Math.sin(v*Math.PI)+.08*Math.pow(1-v,6);K.volta(v=>[2.55-.10*v*v,.16+.10*v],36,3,'#e58aa6',TP.liso,{yr:-1});K.volta(v=>[2.62,.02+.16*v],36,1,tom('#e58aa6',.85),TP.liso,{yr:0});K.volta(v=>[r(v),.2+3.5*v],44,12,cr,TP.liso,{yr:1.8});for(const[a,z,c,e]of[[.0,.085,'#e58aa6',.02],[.70,.82,'#e58aa6',.02],[.665,.70,'#ffd98a',.035],[.82,.855,'#ffd98a',.035]])K.volta(v=>{const q=lerp(a,z,v);return[r(q)+e,.2+3.5*q]},44,2,c,TP.liso,{yr:1.8});
  T.ad(G.tor,cr,TP.liso,[0,3.7,0],[2.04,2.04,1.7],[Math.PI/2,0,0]);K.volta(v=>[1.95*v,3.62+.10*Math.sin(v*9)*(1-v)],36,8,ch,TP.liso,{yr:2});
  // chocolate escorrendo
  for(const[a,l]of[[.42,.55],[.62,.95],[.85,.5],[-.5,.8],[-.75,.45],[-1.2,.9],[1.4,.7],[2.4,.6],[-2.3,.9]]){const q=y=>[Math.sin(a)*2.13,y,Math.cos(a)*2.13];T.ml([q(3.72),q(3.6),q(3.6-l*.6),q(3.6-l)],u=>.13+.06*Math.pow(u,3),ch,TP.liso,{n:8,m:7})}
  // marshmallows, chantili e canudo de canela como chaminé
  for(let i=0;i<9;i++){const a=i*2.4,k=.45+.95*((i*.618)%1),s=.40+.10*(i%3);T.ad(frust(.5,.5,.8,12),['#ffffff','#ffd9e4','#fff6ea'][i%3],TP.pelucia,[Math.sin(a)*k*1.05,3.92+.10*(i%2),Math.cos(a)*k*1.05],s*1.1,[.5*Math.sin(i),i,.6*Math.cos(i*2)])}for(let i=0;i<4;i++)K.volta(v=>{const e=v*Math.PI;return[(1.0-i*.24)*Math.pow(Math.sin(e),.6),4.10+i*.42+.32*(1-Math.cos(e))-.1]},22,8,(x,y,z)=>new Color('#fffaf2').multiplyScalar(.94+.06*Math.sin(Math.atan2(x,z)*7+i)),TP.liso,{yr:4.2+i*.42,x:-.35,z:-.2});T.ad(G.sph,'#e8434a',TP.liso,[-.35,6.0,-.2],.27);T.ml([[-.35,6.2,-.2],[-.25,6.5,-.2],[-.05,6.68,-.2]],.03,'#5f9e6a',TP.folha,{n:5,m:5});for(let i=0;i<14;i++){const a=i*2.4,k=(i%4);T.ad(G.cyl,FLO[i%5],TP.liso,[-.35+Math.sin(a)*(.98-k*.24),4.35+k*.42,-.2+Math.cos(a)*(.98-k*.24)],[.035,.16,.035],[i,i*2,0])}
  for(const q of[-.13,.13])T.ad(G.cyl,'#a8663c',TP.madeira,[1.25+q,4.55,-.75],[.16,2.2,.16],[0,0,-.12]);K.ch.push([1.4,5.8,-.75]);
  // asa
  T.ml([[1.95,2.95,0],[2.6,3.05,0],[3.15,2.55,0],[3.15,1.7,0],[2.6,1.15,0],[2.0,1.15,0]],.24,cr,TP.liso,{n:18,m:10});T.ad(G.sph,NV,TP.neve,[2.75,3.22,0],[.42,.10,.22]);
  const f=(a,v=.4)=>K.face(a,Math.sin(a)*r(v),Math.cos(a)*r(v));K.porta(f(0,.2),0,1.05,1.3,ch,{moldura:'#ffd98a',mm:TP.liso,lamp:1,tapete:'#e58aa6',visor:1});for(const a of[.80,-.80]){K.janela(f(a),0,1.12,.62,.60,{c:ch,cort:'#ffd3e0',flor:1})}f(0,.7).ad(G.heart,'#e8544a',TP.liso,0,2.42,.08,[.26,.26,.14]);
  // biscoitos no pires
  [[-1.75,1.75],[-2.15,1.35]].forEach(([x,z],i)=>{T.ad(G.cyl,'#d99a55',TP.pele,[x,.34+i*.16,z],[.42,.12,.42],[.12,0,.1]);for(let k=0;k<6;k++)T.ad(G.lo,ch,TP.liso,[x+Math.sin(k*1.9)*.24,.42+i*.16,z+Math.cos(k*1.9)*.24],.06)});K.luzinhas(K.face(),-1.3,1.3,3.28,1.86,.06,6);K.neveChao(w+.4,d+.6,{sem:1});return{}},

 // Casinha da Ana
 ana(K,w,d,h){const F=K.face(0,0,d/2),{T}=K,co='#ee7a68',cr='#fff0e2',mw='#9a5a44';K.base(w,d);K.cx(w,h-.4,d,cr,TP.reboco,0,h/2+.2,0);K.enxaimel(w,d,.44,h,mw,{jan:'#ffd3dc'});K.telhado(K.face(Math.PI/2),{w:d+1.3,h:2.35,d:w+.9,y:h-.1,n:8,de:w,emp:cr,col:co,pin:0,borda:CRM,renda:CRM,vao:1.42});
  // frontão com janela de coração
  K.cx(2.7,h+.1,1.0,cr,TP.reboco,0,(h+.1)/2+.1,d/2-.1);const Q=K.face(0,0,d/2+.4);K.telhado(K.face(0,0,d/2-.65),{w:3.75,h:2.15,d:2.7,y:h-.05,n:7,neve:.40,de:2.1,emp:cr,col:co,borda:CRM,renda:CRM});for(const s of[1,-1])Q.viga(s*1.3,.44,s*1.3,h,.02,.18,.14,mw);Q.viga(-1.3,h-.1,1.3,h-.1,.02,.18,.14,mw);Q.ad(G.heart,CRM,TP.madeira,0,h+.62,.04,[.52,.52,.12]);Q.ad(G.heart,'WIN',0,0,h+.62,.09,[.41,.41,.12]);
  K.porta(Q,0,1.1,1.4,'#e2604f',{moldura:CRM,mm:TP.madeira,visor:0,lamp:1,guirl:'#ffc94a',tapete:'#8fc7e8'});for(const s of[1,-1])K.janela(F,s*2.05,1.1,.72,.75,{c:mw,ven:'#ff9f8e',cort:'#ffd3dc',flor:1});
  // trepadeira florida, banco, vaso e cata-vento de estrela
  K.trepa(Q,[[-1.42,.1,.10],[-1.40,1.1,.12],[-1.35,2.0,.12],[-1.45,2.8,.14],[-1.1,3.3,.16]]);K.trepa(F,[[2.75,.1,.12],[2.72,1.2,.12],[2.7,2.2,.14],[2.4,2.7,.22]],undefined,'#ffd35c');K.barril(-2.0,d/2+.5,.5,'#ff9f8e');K.barril(2.0,d/2+.5,.5,'#8fc7e8');
  T.ad(G.cyl,FERRO,TP.metal,[-1.9,h+2.6,0],[.03,1.0,.03]);K.mov.push({p:[-1.9,h+3.15,0],f:q=>q.com(TP.metal,()=>{q.add(G.star,OURO,.32,0,0,.24);q.add(G.box,OURO,-.12,0,0,.75,.05,.04);q.add(G.cone5,OURO,-.52,0,0,.10,.22,.04,0,0,Math.PI/2)}),t:(m,t)=>{m.rotation.y=Math.sin(t*.35)*1.4}});
  K.chamine(1.85,-.7,h+.8,h+2.75);K.luzinhas(F,-2.75,-1.5,h-.18,.62,.06,3);K.luzinhas(F,1.5,2.75,h-.18,.62,.06,3);K.neveChao(w,d);return{lenha:1,pl:[h-.42,.52,2.3,CRM,'#d9584a']}}
 };
 const ORD=['roupas','cabelo','bolota','bichos','torre','sobrado','chale','moinho','observatorio','cogumelo','barco','toca','relogio','toras','caneca','ana'];
 // letreiro pintado na madeira
 const letras=(t,cor,w)=>{const c=document.createElement('canvas');c.width=1024;c.height=160;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';let s=128;do{x.font=`800 ${s}px Baloo, sans-serif`;s-=4}while(x.measureText(t).width>990);x.fillStyle='rgba(30,14,20,.45)';x.fillText(t,514,92);x.fillStyle=cor;x.fillText(t,512,86);const q=new THREE.CanvasTexture(c);q.colorSpace=THREE.SRGBColorSpace;q.anisotropy=4;return new Mesh(new THREE.PlaneGeometry(w,w*160/1024),new THREE.MeshBasicMaterial({map:q,transparent:true}))};
 return{ORD,ergue(b,i,x,y,z,w,d,h){const q=new Batch(),K=obra(q,RNG(900+i*37)),o=P[ORD[i]](K,w,d,h)||{};const n0=b.p.length/3;(b.t??=[]);while(b.t.length<n0)b.t.push(0);
   if(o.pl&&o.pl[4]){K.placa(K.face(0,0,d/2),o.pl[0],o.pl[1]-.08,o.pl[2]+.1,.46,o.pl[4])}
   for(let k=0;k<q.p.length;k+=3){b.p.push(q.p[k]+x,q.p[k+1]+y,q.p[k+2]+z);b.n.push(q.n[k],q.n[k+1],q.n[k+2]);b.c.push(q.c[k],q.c[k+1],q.c[k+2])}for(let k=0;k<q.p.length/3;k++)b.t.push(q.t[k]||0);for(const l of q.luzes||[])(b.luzes??=[]).push([l[0]+x,l[1]+y,l[2]+z]);
   return{lenha:o.lenha,pl:o.pl,tri:q.p.length/9,ch:K.ch.map(c=>[c[0]+x,c[1]+y,c[2]+z]),mov:K.mov}},
  letreiro(g,h,t){const[y,o,w,c]=h.pl,m=letras(t,c,w);m.position.set(h.x,h.yy+y,h.z+h.d/2+o+.075);g.add(m)},
  // peças que se mexem: pás, ponteiros, bandeira, cata-vento
  mexe(w){w.mexe=[];for(const h of HOUSES)for(const q of h.mov||[]){const m=part(q.f);m.position.set(h.x+q.p[0],h.yy+q.p[1],h.z+q.p[2]);w.group.add(m);w.mexe.push([m,q.t])}}}})();
function house(b,x,z,w,d,h,wall,roof,sol){const y=terrain(x,z),i=HOUSES.length%16;HOUSES.push({x,z,w,d,h,yy:y,...CASAS.ergue(b,i,x,y,z,w,d,h)});sol.push({x,y:y+h/2,z,hx:w/2+.1,hy:h/2+1,hz:d/2+.1})}
