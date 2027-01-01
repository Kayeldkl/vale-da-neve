// ───────── Catálogo ─────────
const SKINS=['#fbe0cc','#f1c39d','#d99a6c','#b87547','#8a5233','#5d3522'];
const EYES=['#6f4526','#3f2a1c','#5a8a4a','#2f8f8a','#3f7fd0','#8a63c9','#b07a2e','#6b7a99'];
const HAIRCOL=['#ecbd4f','#3b2219','#17131c','#7a4a25','#c98a3c','#f0d48a','#b8452f','#e87fb0','#7d5fd3','#3fa9c9','#58b36b','#eef0f7'];
const FABRIC=['#ff7f6e','#ffc145','#6fcf97','#2fa8a0','#4d8df0','#8f6be0','#f28fc0','#ffffff','#3a2f4f'];
const HAIR=[['cachos','Cachos'],['afro','Black power'],['coques','Dois coques'],['rabo','Rabo de cavalo'],['longo','Comprido'],['curto','Curtinho'],['tranca','Trança de lado'],['maria','Maria-chiquinha'],['meio','Meio preso com laço'],['coroa','Coroa de trança']].map(([id,n])=>({id,n}));
const it=(id,n,p,c,from)=>({id,n,p,c,from});
const CAT={
 outfit:[it('jardineira','Casaco da aurora',0,'#ff8a5c'),it('vestido','Vestido rodado',30,'#ff7f6e'),it('bailarina','Bailarina',50,'#f28fc0'),it('inverno','Casaco fofinho',60,'#4d8df0'),it('pirata','Capitã pirata',60,'#c0392f'),it('melancia','Melancia',70),it('fada','Fada do jardim',80,'#6fcf97'),it('arcoiris','Arco-íris',90),it('astronauta','Astronauta',110,'#ff9f43'),it('sereia','Sereia',110,'#2fa8a0'),it('gala','Noite estrelada',150,'#3a3a8c'),it('rainha','Rainha do sol',200,'#ffc145'),
  it('caipira','Festa junina',55),it('raposa','Pijama de raposa',65,'#ff8f42'),it('confeiteira','Confeiteira',70,'#ff9ec4'),it('joaninha','Joaninha',75),it('girassol','Girassol',80),it('exploradora','Exploradora',90,'#5f9a5c'),it('heroina','Super-heroína',100,'#e8433f'),it('borboleta','Borboleta',120,'#3f9bff'),it('maga','Aprendiz de maga',130,'#6a52c8'),it('arara','Arara-azul',140),it('cisne','Cisne do lago',160),it('aurora','Vestido da aurora',220),
  it('cogumelo','Vestido cogumelo',0,null,'forest'),it('cristal','Vestido de cristal',0,null,'cave'),it('nuvem','Vestido de nuvem',0,null,'clouds'),it('robo','Robozinha',0,null,'factory'),it('pinguim','Pijama de pinguim',0,null,'snow'),it('guardia','Guardiã das Lanternas',0,null,'castle'),it('faroleira','Casaco do Farol',0,null,'farol'),it('cancao','Vestido Canção do Mar',0,null,'mar'),it('estacoes','Vestido das Quatro Estações',0,null,'tempo'),it('seisluzes','Vestido das Seis Luzes',0,null,'festa')],
 hat:[it('nada','Sem chapéu',0),it('abafador','Abafador de orelha',0),it('gorro','Gorro de pompom',15),it('laco','Laço',15),it('flor','Flor',20),it('palha','Chapéu de palha',25),it('bone','Boné',30),it('gatinho','Orelhas de gato',40),it('coroaflor','Coroa de flores',40),it('tricorne','Chapéu pirata',45),it('cartola','Cartola',50),it('tiara','Tiara',80),it('unicornio','Chifre de unicórnio',90),
  it('festinha','Chapeuzinho de festa',20),it('antenas','Antenas de joaninha',30),it('coelha','Orelhas de coelha',35),it('orelhasraposa','Orelhas de raposa',40),it('safari','Chapéu de exploradora',45),it('chefinha','Chapéu de confeiteira',45),it('ursinho','Touca de urso polar',50),it('sorvete','Sorvete derretido',55),it('toucadragao','Touca de dragão',70),it('chapeumaga','Chapéu de maga',85),it('borboletas','Coroa de borboletas',95),it('coroagelo','Coroa de cristais',120),it('halo','Halo de estrelas',0,null,'stars'),it('lanterna','Tiara de Lanterna',0,null,'festa')],
 back:[it('nada','Nada',0),it('mochila','Mochila',25),it('capa','Capa',45),it('balao','Balão',60),it('asas','Asas de borboleta',90)],
 face:[it('nada','Nada',0),it('sardas','Sardas',0),it('oculos','Óculos',20),it('estrela','Óculos estrela',35)],
 cap:[it('bolota','Cristais de gelo',0),it('cogu','Cogumelo',25),it('flor','Florzinha',30),it('festa','Festa',35),it('melancia','Melancia',45),it('chaleira','Chaleira',60),it('coroa','Coroa',90)],
 extra:[it('nada','Nada',0),it('cachecol','Cachecol',20),it('gravata','Gravatinha',20),it('bigode','Bigode',25),it('oculos','Óculos',25),it('capa','Capa de herói',50)],
 pet:[it('nada','Nenhum',0),it('borboleta','Borboleta',60),it('abelha','Abelhinha',60),it('pintinho','Pintinho',70),it('gatinho','Gatinho',90),it('dragao','Dragãozinho',150)],
 mount:[it('nada','A pé',0),it('skate','Skate',100),it('nuvem','Nuvem voadora',120),it('caracol','Caracol turbo',180)]};
const item=(k,id)=>CAT[k].find(i=>i.id===id)||CAT[k][0];

const lathe=(pts,seg=18)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg);
const DRESS=lathe([[.36,.2],[.33,.26],[.24,.42],[.15,.58],[.15,.72],[.1,.76]]),GOWN=lathe([[.46,.03],[.45,.08],[.33,.26],[.2,.46],[.14,.58],[.15,.72],[.1,.76]]);
const band=(y0,y1,r0,r1)=>lathe([[r0,y0],[r1,y1]]);
const DARK='#2b2030';

function buildNina(L){
  const g=new Group(),sk=SKINS[L.skin]||SKINS[2],H=L.hairCol,O=L.outfit,oi=item('outfit',O),C=L.outCol&&oi.c?L.outCol:(oi.c||'#ffffff');
  const FUR=O==='jardineira'||O==='inverno';let sleeve=C,leg=sk,shoe='#7a3e52',hand=sk;
  const body=part(b=>{
    const dress=(c,geo=DRESS)=>b.add(geo,c);
    b.add(G.cyl,sk,0,.76,0,.07,.1,.07);
    if(O==='jardineira'){leg='#33507e';shoe='#fff6ea';hand='#ffd35c';b.add(frust(.17,.3,.42),C,0,.53,0);b.add(G.tor,'#ffffff',0,.33,0,.29,.29,.42,Math.PI/2);b.box('#ffffff',0,.53,.235,.07,.36,.05);[.62,.5].forEach(y=>[1,-1].forEach(s=>b.add(G.oct,'#8fe3f5',.095*s,y,.23+(.62-y)*.3,.028)));b.add(G.tor,'#ffd35c',0,.75,0,.15,.15,.5,Math.PI/2);b.box('#ffd35c',-.12,.6,.24,.1,.26,.05);b.box('#fff6ea',-.12,.52,.27,.1,.04,.03);for(let i=0;i<14;i++){const a=i/14*TAU;b.add(G.lo,'#ffffff',Math.sin(a)*.3,.33,Math.cos(a)*.3,.062)}for(let i=0;i<8;i++){const a=.55+i/7*(TAU-1.1),r=.262;for(let k=0;k<3;k++)b.add(G.box,'#fff3d6',Math.sin(a)*r,.42,Math.cos(a)*r,.012,.062,.012,-.3*Math.cos(a),a,k*1.047)}[1,-1].forEach(s=>b.box('#d96a40',.155*s,.45,.19,.09,.02,.05,.5*s));b.add(G.tor,'#c9562f',0,.5,0,.215,.215,.13,Math.PI/2)}
    else if(O==='vestido'){dress(C);b.add(band(.2,.26,.365,.34),'#ffffff');b.add(G.tor,'#ffffff',0,.57,0,.15,.15,.2,Math.PI/2)}
    else if(O==='bailarina'){b.add(frust(.15,.16,.3),C,0,.6,0);b.add(frust(.17,.44,.1),C,0,.44,0);b.add(frust(.16,.38,.08),'#ffffff',0,.5,0);leg='#ffe3ef';shoe=C;sleeve=sk}
    else if(O==='inverno'){b.add(frust(.17,.29,.48),C,0,.5,0);b.add(G.tor,'#ffffff',0,.27,0,.28,.28,.35,Math.PI/2);b.add(G.tor,'#ffffff',0,.75,0,.14,.14,.4,Math.PI/2);[.62,.5,.38].forEach((y,i)=>b.add(G.sph,'#ffffff',0,y,.2+i*.035,.028));leg='#5b4a6d';shoe='#5a3a2e';hand='#ff7f6e'}
    else if(O==='pirata'){b.add(frust(.16,.18,.34),'#ffffff',0,.58,0);b.add(frust(.18,.3,.4),C,0,.48,-.03);b.box('#ffffff',0,.55,.17,.14,.32,.1);b.add(G.tor,'#5a3a2e',0,.46,0,.21,.21,.35,Math.PI/2);b.box('#ffc145',0,.46,.23,.1,.08,.04);leg='#3a2f4f';shoe='#3a2418'}
    else if(O==='melancia'){dress('#ef5b63');b.add(band(.2,.27,.375,.35),'#3f9d57');b.add(band(.27,.3,.35,.335),'#e9ffd9');for(let i=0;i<9;i++){const a=i/9*TAU;b.add(G.sph,DARK,Math.sin(a)*(i%2?.25:.31),i%2?.42:.34,Math.cos(a)*(i%2?.25:.31),.018,.03,.018)}sleeve='#3f9d57'}
    else if(O==='fada'){for(let i=0;i<8;i++){const a=i/8*TAU;b.add(G.cone5,i%2?C:'#d8f28b',Math.sin(a)*.2,.36,Math.cos(a)*.2,.13,.36,.06,Math.PI-.35*Math.cos(a)*1,a,0)}b.add(frust(.15,.2,.34),C,0,.58,0);sleeve=sk;shoe='#3f9d57'}
    else if(O==='arcoiris'){['#8f6be0','#4d8df0','#53c483','#ffd35c','#ff9f43','#ef5b63'].forEach((c,i)=>{const y=.18+i*.095,r=y=>y<.45?.38-(y-.18)*.72:.185-(y-.45)*.1;b.add(band(y,y+.1,r(y),r(y+.1)),c)});b.add(frust(.1,.158,.05),'#ef5b63',0,.76,0);sleeve='#ffffff'}
    else if(O==='astronauta'){b.add(frust(.19,.23,.46),'#ffffff',0,.5,0);b.box(C,0,.56,.17,.2,.14,.1);b.add(G.sph,'#4d8df0',-.05,.56,.23,.025);b.add(G.sph,'#53c483',.05,.56,.23,.025);b.add(G.tor,C,0,.75,0,.15,.15,.35,Math.PI/2);sleeve=leg='#ffffff';hand=C;shoe=C}
    else if(O==='sereia'){b.add(lathe([[.4,.04],[.26,.14],[.15,.28],[.22,.44],[.15,.58]]),C);b.add(frust(.14,.16,.18),'#b98cf0',0,.64,0);for(let i=0;i<10;i++){const a=i/10*TAU;b.add(G.sph,'#d6fff4',Math.sin(a)*.2,.4,Math.cos(a)*.2,.03,.03,.02)}sleeve=sk;shoe=C}
    else if(O==='gala'){dress(C,GOWN);for(let i=0;i<14;i++){const a=i*2.4,y=.12+i*.024,r=.45-(y-.06)*.62;b.add(G.oct,'#ffe9a0',Math.sin(a)*r,y,Math.cos(a)*r,.028)}b.add(G.tor,'#ffe9a0',0,.57,0,.145,.145,.2,Math.PI/2)}
    else if(O==='rainha'){dress(C,GOWN);b.add(band(.03,.1,.47,.44),'#ffffff');b.add(frust(.05,.16,.38,4),'#fff3d6',0,.3,.26,1,1,.3);b.add(G.sph,'#ef5b63',0,.68,.15,.04);b.add(G.tor,'#fff3d6',0,.75,-.02,.17,.17,.5,1.3)}
    else if(O==='cogumelo'){b.add(G.half,'#e5484d',0,.3,0,.42,.3,.42);b.add(frust(.14,.2,.3),'#fff3d6',0,.62,0);for(let i=0;i<7;i++){const a=i/7*TAU;b.add(G.sph,'#ffffff',Math.sin(a)*.34,.44,Math.cos(a)*.34,.055,.05,.055)}sleeve='#fff3d6'}
    else if(O==='cristal'){b.add(frust(.14,.44,.7,7),'#9fe6f5',0,.41,0);for(let i=0;i<7;i++){const a=i/7*TAU;b.add(G.oct,i%2?'#c9a7ff':'#e6fbff',Math.sin(a)*.4,.16,Math.cos(a)*.4,.08,.17,.08)}b.add(G.oct,'#c9a7ff',0,.62,.18,.06,.08,.04);sleeve='#e6fbff'}
    else if(O==='nuvem'){for(let i=0;i<9;i++){const a=i/9*TAU;b.add(G.sph,i%2?'#ffffff':'#ffe3ef',Math.sin(a)*.27,.3,Math.cos(a)*.27,.15)}b.add(frust(.14,.24,.36),'#ffffff',0,.58,0);sleeve='#ffe3ef';shoe='#f28fc0'}
    else if(O==='faroleira'){b.add(frust(.17,.36,.52),'#3f4f8f',0,.48,0);b.add(band(.24,.3,.365,.345),'#ffd35c');b.add(G.tor,'#ffffff',0,.75,0,.15,.15,.45,Math.PI/2);for(let i=0;i<6;i++){const a=i/6*TAU;b.add(G.star,'#ffe9a0',Math.sin(a)*.3,.42,Math.cos(a)*.3,.045,.045,.03,0,a)}[.64,.54].forEach(y=>b.add(G.sph,'#ffd35c',0,y,.21+(.64-y)*.3,.026));leg='#2b3566';shoe='#ffd35c';sleeve='#3f4f8f';hand='#ffffff'}
    else if(O==='seisluzes'){dress('#fbfaff',GOWN);const L6=['#8fe3c9','#ffb56b','#c5a0ff','#ffc3dd','#8fd8ff','#ffe27a'];for(let i=0;i<18;i++){const a=i/18*TAU,r=.44-(i%3)*.06;b.add(G.oct,L6[i%6],Math.sin(a)*r,.1+(i%3)*.1,Math.cos(a)*r,.045,.06,.045)}b.add(band(.03,.08,.47,.455),'#ffd35c');b.add(G.tor,'#ffd35c',0,.57,0,.147,.147,.25,Math.PI/2);b.add(G.star,'#ffe27a',0,.67,.15,.05,.05,.03);sleeve='#ffffff';shoe='#ffd35c'}
    else if(O==='robo'){b.box('#b9c6d8',0,.5,0,.42,.46,.34);b.box('#33415c',0,.54,.16,.26,.2,.05);b.add(G.heart,'#ff7f6e',0,.54,.195,.05);b.add(G.cyl,'#ffc145',.22,.6,0,.05,.06,.05,0,0,Math.PI/2);sleeve=leg='#8fa0b8';hand='#ffc145';shoe='#33415c'}
    else if(O==='pinguim'){b.add(G.sph,'#3b4468',0,.48,0,.28,.32,.25);b.add(G.sph,'#ffffff',0,.46,.06,.21,.27,.22);sleeve='#3b4468';leg='#3b4468';shoe='#ffa63d';hand='#3b4468'}
    else {b.add(frust(.17,.3,.46),'#fff8e6',0,.5,0);b.add(band(.27,.34,.31,.285),'#ffc145');b.box('#ffc145',0,.62,.13,.26,.18,.12);b.add(G.sph,'#ff9f43',0,.62,.2,.05);b.add(G.tor,'#ffc145',0,.47,0,.2,.2,.3,Math.PI/2);[1,-1].forEach(s=>b.add(G.sph,'#ffc145',.2*s,.72,0,.09,.07,.1));sleeve='#2fa8a0';leg='#2fa8a0';shoe='#ffc145'}
    // costas
    const K=L.back;
    if(K==='mochila'){b.box('#ff9f43',0,.55,-.25,.3,.34,.18);b.box('#ffd66b',0,.47,-.35,.2,.14,.06);[1,-1].forEach(s=>b.box('#ff9f43',.12*s,.6,.02,.04,.3,.38))}
    if(K==='capa'){b.add(frust(.13,.36,.66,10),'#8f6be0',0,.43,-.13,1,1,.45);b.add(G.sph,'#ffc145',0,.74,.13,.035)}
    if(K==='asas')[1,-1].forEach(s=>{b.add(G.sph,'#ff9ec4',.33*s,.75,-.24,.28,.24,.03,0,.3*s,.5*s);b.add(G.sph,'#ffd35c',.28*s,.45,-.24,.2,.17,.03,0,.3*s,-.4*s);b.add(G.sph,'#ffffff',.36*s,.77,-.24,.12,.1,.04,0,.3*s)});
    if(K==='balao'){b.add(G.cyl,'#ffffff',.2,1.3,-.22,.008,1.2,.008,0,0,-.1);b.add(G.sph,'#ef5b63',.27,2.05,-.22,.26,.31,.26);b.add(G.cone,'#ef5b63',.27,1.74,-.22,.06,.08,.06);b.add(G.sph,'#ffb3ae',.34,2.16,-.03,.06,.08,.04)}
  });
  const lin=(a,c,t)=>new Color(a).lerp(new Color(c),t).getHex(THREE.SRGBColorSpace),EY=L.eye||'#6f4526',EL=lin(EY,'#ffe2b0',.45),BL=lin(sk,'#ff6f6a',.42),HB=lin(H,'#3a2418',.35);
  const head=part(b=>{const Y=0;b.vary=H;
    b.add(G.sph,sk,0,Y,0,.36,.35,.35);[1,-1].forEach(s=>{b.add(G.sph,sk,.35*s,Y-.03,0,.06,.08,.05);
      b.add(G.sph,'#ffffff',.138*s,Y-.012,.298,.086,.1,.052);b.add(G.sph,EY,.131*s,Y-.014,.334,.062,.08,.026);b.add(G.sph,EL,.131*s,Y-.046,.343,.044,.036,.02);b.add(G.sph,'#1d1626',.13*s,Y-.01,.349,.034,.05,.018);b.add(G.sph,'#ffffff',.13*s+.021,Y+.022,.363,.021,.025,.01);b.add(G.sph,'#ffffff',.13*s-.02,Y-.044,.362,.011,.013,.008);
      b.add(G.sph,'#33221f',.142*s,Y+.079,.322,.08,.0115,.03,.25,0,.05*s);[[.21,.075,.7],[.222,.045,1]].forEach(q=>b.add(G.cone5,'#33221f',q[0]*s,Y+q[1],.29,.012,.055,.012,.5,0,-q[2]*s));
      b.add(G.sph,BL,.222*s,Y-.112,.262,.062,.036,.03);b.add(G.sph,HB,.15*s,Y+.15,.306,.05,.012,.02,0,0,-.04*s)});
    b.add(G.sph,new Color(sk).multiplyScalar(.86).getHex(THREE.SRGBColorSpace),0,Y-.07,.348,.03,.024,.025);b.add(G.smile,'#a8404c',0,Y-.112,.322,.076,.05,.05,.18);b.add(G.sph,'#f08a86',0,Y-.156,.318,.03,.011,.012);[1,-1].forEach(s=>b.add(G.sph,BL,.068*s,Y-.116,.318,.014,.012,.01));
    if(L.face==='sardas')[1,-1].forEach(s=>[[.17,-.09],[.22,-.07],[.2,-.12]].forEach(q=>b.add(G.sph,'#a8633f',q[0]*s,Y+q[1],.31-q[0]*.12,.011)));
    if(L.face==='oculos'){[1,-1].forEach(s=>b.add(G.tor,'#ef5b63',.135*s,Y-.01,.36,.095,.095,.1));b.box('#ef5b63',0,Y,.37,.07,.02,.02)}
    if(L.face==='estrela'){[1,-1].forEach(s=>b.add(G.star,'#ffc145',.14*s,Y,.365,.11,.11,.06));b.box('#ffc145',0,Y,.37,.08,.025,.02)}
    // cabelo
    b.add(G.sph,H,0,Y+.065,-.06,.395,.37,.375);const h=L.hair;
    const fr=(n,y,r)=>{for(let i=0;i<n;i++){const a=-1+2*i/(n-1);b.add(G.sph,H,Math.sin(a)*.31,Y+y-Math.abs(a)*.05,Math.cos(a)*.27,r)}};
    if(h==='cachos'){fr(6,.25,.1);for(let i=0;i<22;i++){const a=.95+i/21*(TAU-1.9),r=i%2;b.add(G.lo,H,Math.sin(a)*.37,Y+(r?-.16:.06),Math.cos(a)*.35-.04,.135)}for(let i=0;i<7;i++){const a=i/7*TAU;b.add(G.lo,H,Math.sin(a)*.22,Y+.34,Math.cos(a)*.22-.05,.14)}}
    if(h==='afro'){b.add(G.lo,H,0,Y+.16,-.14,.52,.48,.46);fr(6,.26,.11);for(let i=0;i<12;i++){const a=1+i/11*(TAU-2);b.add(G.lo,H,Math.sin(a)*.42,Y+.1,Math.cos(a)*.4-.08,.2)}}
    if(h==='coques'){fr(5,.26,.09);[1,-1].forEach(s=>{b.add(G.lo,H,.27*s,Y+.38,-.05,.17);b.add(G.tor,'#ff7f6e',.22*s,Y+.3,-.05,.1,.1,.2,1.3,.4*s)})}
    if(h==='rabo'){fr(5,.26,.09);b.add(G.tor,'#ffc145',0,Y+.3,-.34,.09,.09,.2,.6);[[.34,-.46,.15],[.18,-.55,.16],[0,-.57,.14],[-.16,-.55,.1]].forEach(q=>b.add(G.sph,H,0,Y+q[0],q[1],q[2]))}
    if(h==='longo'){fr(5,.26,.09);b.add(frust(.36,.38,.62,16),H,0,Y-.2,-.14,1,1,.66);[1,-1].forEach(s=>b.add(G.sph,H,.33*s,Y-.18,.03,.08,.32,.1))}
    if(h==='curto'){fr(7,.24,.085);[1,-1].forEach(s=>b.add(G.sph,H,.33*s,Y-.02,.02,.08,.17,.12));b.add(G.cone5,H,.05,Y+.43,-.08,.07,.16,.07,0,0,-.5)}
    if(h==='tranca'){fr(5,.26,.09);b.add(G.sph,H,.3,Y-.12,.02,.11);for(let i=0;i<4;i++)b.add(G.sph,H,.33-i*.012,Y-.24-i*.1,.09+i*.03,.095-i*.012);b.add(G.sph,'#6fcf97',.29,Y-.6,.17,.05)}
    if(h==='cachos')for(let i=0;i<9;i++){const a=1.05+i/8*(TAU-2.1);for(let k=0;k<3;k++)b.add(G.lo,H,Math.sin(a+k*.25)*(.39-k*.015),Y-.24-k*.095,Math.cos(a+k*.25)*.35-.05,.105-k*.02)}
    // chapéu
    const T=L.hat,y=Y+.36;
    if(T==='laco'){[1,-1].forEach(s=>b.add(G.cone,'#ff7f6e',.12*s,y+.06,.1,.12,.2,.07,0,0,Math.PI/2*s));b.add(G.sph,'#ffb3a8',0,y+.06,.12,.055)}
    if(T==='abafador'){[1,-1].forEach(s=>{b.add(G.sph,'#8fe3f5',.385*s,Y,0,.09,.14,.14);b.add(G.lo,'#ffffff',.43*s,Y,0,.08,.12,.12)});mecha(b,[...Array(9)].map((_,i)=>{const a=-1.55+i/8*3.1;return[Math.sin(a)*.158,.031+Math.cos(a)*.166,-.024]}),()=>.0135,'#8fe3f5',TP.tecido,{n:20,m:8,ach:.7})}
    if(T==='gorro'){b.add(G.half,'#ff7f6e',0,y-.14,-.05,.43,.4,.41);b.add(G.tor,'#ffffff',0,y-.13,-.05,.41,.4,.45,Math.PI/2);b.add(G.lo,'#ffffff',0,y+.28,-.05,.13)}
    if(T==='flor'){for(let i=0;i<5;i++){const a=i/5*TAU;b.add(G.sph,'#ffffff',.26+Math.cos(a)*.08,Y+.24+Math.sin(a)*.08,.2,.06,.06,.035)}b.add(G.sph,'#ffc145',.26,Y+.24,.23,.05)}
    if(T==='palha'){b.add(G.cyl,'#f0cf85',0,y-.05,-.05,.62,.04,.62);b.add(G.half,'#f0cf85',0,y-.04,-.05,.36,.3,.36);b.add(G.tor,'#ef5b63',0,y,-.05,.355,.355,.3,Math.PI/2)}
    if(T==='bone'){b.add(G.half,'#4d8df0',0,y-.13,-.05,.42,.32,.4);b.add(G.cyl,'#4d8df0',0,y-.1,.34,.26,.035,.24);b.add(G.star,'#ffd35c',0,y+.04,.33,.08)}
    if(T==='gatinho')[1,-1].forEach(s=>{b.add(G.cone5,'#3a2f4f',.23*s,y+.08,-.03,.13,.24,.08,0,0,-.35*s);b.add(G.cone5,'#ff9ec4',.23*s,y+.06,.03,.075,.16,.05,0,0,-.35*s)});
    if(T==='coroaflor')for(let i=0;i<10;i++){const a=i/10*TAU;b.add(G.lo,['#ff9ec4','#ffd35c','#ffffff','#b98cf0'][i%4],Math.sin(a)*.36,y-.1,Math.cos(a)*.34-.03,.085)}
    if(T==='tricorne'){b.add(G.half,'#33263f',0,y-.08,-.05,.36,.3,.34);b.add(G.cyl,'#33263f',0,y-.05,-.05,.52,.05,.46);b.box('#33263f',0,y+.05,.32,.6,.2,.05);b.add(G.star,'#ffd35c',0,y+.05,.36,.08)}
    if(T==='cartola'){b.add(G.cyl,'#3a2f4f',0,y-.03,-.04,.42,.04,.42);b.add(frust(.3,.26,.42),'#3a2f4f',0,y+.18,-.04);b.add(frust(.275,.268,.09),'#ff7f6e',0,y+.04,-.04)}
    if(T==='tiara')for(let i=0;i<7;i++){const a=-1.1+i/6*2.2,k=1-Math.abs(i-3)*.2;b.add(G.oct,i===3?'#ff7f6e':'#ffe08a',Math.sin(a)*.35,y-.04+k*.06,Math.cos(a)*.33-.05,.045,.12*k+.03,.03)}
    if(T==='unicornio'){b.add(G.cone,'#ffe9a0',0,y+.2,.14,.075,.42,.075,.35);[1,-1].forEach(s=>b.add(G.cone5,'#ffffff',.22*s,y+.05,-.02,.07,.2,.05,0,0,-.3*s))}
    if(L.hat==='lanterna'){b.add(G.tor,'#ffd35c',0,Y+.24,-.03,.35,.35,.35,Math.PI/2-.12);['#8fe3c9','#ffb56b','#ffe27a','#ffc3dd','#8fd8ff'].forEach((c,i)=>{const a=(i-2)*.5;b.add(G.sph,c,Math.sin(a)*.35,Y+.34+(i===2?.08:0),Math.cos(a)*.35-.03,i===2?.085:.055)});b.add(G.cone5,'#ffd35c',0,Y+.53,.32,.07,.08,.07)}
    if(T==='halo')for(let i=0;i<7;i++){const a=i/7*TAU;b.add(G.star,'#ffd35c',Math.sin(a)*.36,y+.3,Math.cos(a)*.36,.085,.085,.085,0,a)}
    if(O==='pinguim'&&T==='nada'){b.add(G.sph,'#3b4468',0,Y+.1,-.08,.43,.41,.38);b.add(G.cone5,'#ffa63d',0,y-.02,.3,.07,.17,.05,Math.PI/2)}
  });
  head.position.y=1.08;const lids=part(b=>[1,-1].forEach(s=>{b.add(G.sph,sk,.138*s,-.012,.302,.09,.104,.064);b.add(G.sph,'#33221f',.138*s,-.05,.352,.07,.013,.016,0,0,.12*s)}));lids.castShadow=false;lids.visible=false;head.add(lids);
  const limb=(x,y,fn)=>{const m=part(fn);m.position.set(x,y,0);g.add(m);return m};
  const arm=s=>limb(.19*s,.7,b=>{b.add(G.sph,sleeve,.02*s,-.03,0,.08);b.add(frust(.055,.06,.24,10),sleeve,.05*s,-.14,0,1,1,1,0,0,.2*s);if(FUR)for(let i=0;i<7;i++){const a=i/7*TAU;b.add(G.lo,'#ffffff',.07*s+Math.sin(a)*.05,-.235,Math.cos(a)*.055,.034)}b.add(G.sph,hand,.08*s,-.28,0,.065);b.add(G.sph,hand,.045*s,-.275,.045,.028)});
  const lg=s=>limb(.095*s,.3,b=>{b.add(frust(.07,.065,.24,10),leg,0,-.1,0);b.add(G.sph,shoe,0,-.24,.035,.08,.065,.115);b.box('#5a4034',0,-.292,.035,.15,.03,.24);if(FUR)for(let i=0;i<7;i++){const a=i/7*TAU;b.add(G.lo,'#ffffff',Math.sin(a)*.068,-.165,Math.cos(a)*.068,.036)}});
  const P={body,head,lids,aL:arm(1),aR:arm(-1),lL:lg(1),lR:lg(-1)};g.add(body,head);g.P=P;g.hh=1.45;return g}

function buildBolota(L){const g=new Group(),c=L.col,E=L.extra,lt=new Color(c).lerp(new Color('#ffffff'),.45).getHex(THREE.SRGBColorSpace);
  const body=part(b=>{b.add(G.sph,c,0,.46,0,.36,.38,.34);b.add(G.sph,lt,0,.38,.09,.25,.25,.27);for(let i=0;i<10;i++){const a=.9+i/9*(TAU-1.8);b.add(G.lo,i%2?c:lt,Math.sin(a)*.3,.3+(i%3)*.12,Math.cos(a)*.27,.13)}[1,-1].forEach(s=>b.add(G.cone5,'#8fd3f2',.31*s,.74,-.02,.09,.24,.07,0,0,-.75*s));b.add(G.lo,lt,0,.3,-.36,.17);
    [1,-1].forEach(s=>{b.add(G.sph,'#ffffff',.13*s,.55,.28,.085,.1,.06);b.add(G.sph,DARK,.125*s,.55,.325,.052,.07,.03);b.add(G.sph,'#ffffff',.143*s,.58,.35,.02);b.add(G.sph,'#ff8f7f',.24*s,.44,.24,.05,.032,.03)});
    b.add(G.sph,DARK,0,.45,.345,.05,.035,.02);b.add(G.sph,'#ff7f6e',0,.438,.352,.028,.016,.018);
    if(E==='cachecol'){b.add(G.tor,'#ef5b63',0,.3,0,.32,.31,.45,Math.PI/2);b.box('#ef5b63',.2,.17,.27,.12,.24,.05)}
    if(E==='gravata'){[1,-1].forEach(s=>b.add(G.cone,'#4d8df0',.07*s,.31,.35,.07,.12,.04,0,0,Math.PI/2*s));b.add(G.sph,'#ffd35c',0,.31,.37,.03)}
    if(E==='bigode')[1,-1].forEach(s=>b.add(G.sph,'#4a2d1f',.075*s,.475,.35,.085,.035,.03,0,0,-.3*s));
    if(E==='oculos'){[1,-1].forEach(s=>b.add(G.tor,'#3a2f4f',.13*s,.55,.36,.105,.105,.12));b.box('#3a2f4f',0,.56,.37,.06,.02,.02)}
    if(E==='capa'){b.add(frust(.2,.4,.5,10),'#ef5b63',0,.34,-.16,1,1,.6);b.add(G.sph,'#ffd35c',0,.27,.33,.04)}});
  const head=part(b=>{const T=L.cap;
    if(T==='bolota'){for(let i=0;i<9;i++){const a=i/9*TAU;b.add(G.lo,i%2?'#ffffff':'#d3ecfb',Math.sin(a)*.25,.04,Math.cos(a)*.22,.15)}b.add(G.lo,'#ffffff',0,.1,0,.24);[[0,.33,0,.1,.26],[.17,.25,.02,.075,.18],[-.17,.25,.02,.075,.18],[.08,.24,-.16,.06,.15],[-.08,.24,-.16,.06,.15]].forEach((q,i)=>b.add(G.oct,['#7fd6f5','#b9a7ff','#8fe3f5'][i%3],q[0],q[1],q[2],q[3],q[4],q[3],0,0,-q[0]*1.6))}
    if(T==='cogu'){b.add(G.half,'#e5484d',0,-.03,0,.5,.38,.5);b.add(G.cyl,'#fff3d6',0,-.03,0,.46,.03,.46);for(let i=0;i<6;i++){const a=i/6*TAU;b.add(G.sph,'#ffffff',Math.sin(a)*.38,.18,Math.cos(a)*.38,.08,.06,.08)}b.add(G.sph,'#ffffff',0,.34,0,.1,.04,.1)}
    if(T==='flor'){for(let i=0;i<8;i++){const a=i/8*TAU;b.add(G.sph,'#ff9ec4',Math.sin(a)*.34,.05,Math.cos(a)*.34,.17,.05,.17)}b.add(G.half,'#ffd35c',0,.04,0,.24,.17,.24)}
    if(T==='festa'){b.add(G.cone,'#8f6be0',0,.26,0,.28,.55,.28);b.add(G.sph,'#ffd35c',0,.55,0,.08);[0,1,2,3,4,5].forEach(i=>b.add(G.sph,PARTY[i%5],Math.sin(i*2)*.2,.12+(i%3)*.05,Math.cos(i*2)*.2,.04))}
    if(T==='melancia'){b.add(G.half,'#3f9d57',0,-.02,0,.42,.32,.4);for(let i=0;i<8;i++){const a=i/8*TAU;b.add(G.sph,'#2c7a42',Math.sin(a)*.3,.17,Math.cos(a)*.28,.035,.14,.05,.6*Math.cos(a),0,-.6*Math.sin(a))}b.add(G.cyl,'#2c7a42',0,.33,0,.03,.1,.03)}
    if(T==='chaleira'){b.add(G.half,'#7fc6e8',0,-.02,0,.4,.33,.39);b.add(G.sph,'#ffd35c',0,.35,0,.065);b.add(frust(.05,.09,.3,8),'#7fc6e8',.42,.16,0,1,1,1,0,0,-.8);b.add(G.tor,'#7fc6e8',-.42,.14,0,.14,.14,.25)}
    if(T==='coroa'){b.add(frust(.33,.3,.16),'#ffc145',0,.08,0);for(let i=0;i<6;i++){const a=i/6*TAU;b.add(G.cone5,'#ffc145',Math.sin(a)*.28,.23,Math.cos(a)*.28,.08,.18,.05,0,a);b.add(G.sph,i%2?'#ef5b63':'#4d8df0',Math.sin(a)*.33,.08,Math.cos(a)*.33,.04)}}
  });head.position.y=.66;
  const limb=(x,y,fn)=>{const m=part(fn);m.position.set(x,y,0);g.add(m);return m};
  const arm=s=>limb(.33*s,.42,b=>b.add(G.sph,c,.04*s,-.05,.03,.08,.11,.08)),lg=s=>limb(.14*s,.16,b=>b.add(G.sph,'#6fb6de',0,-.08,.04,.1,.075,.14));
  g.P={body,head,aL:arm(1),aR:arm(-1),lL:lg(1),lR:lg(-1)};g.add(body,head);g.hh=1.05;return g}

function buildMount(id){if(id==='nada')return null;if(id==='pet'){const m=buildPet(S.pet,petOf(S.pet));m.scale.setScalar(2.3);const g=new Group();g.add(m);g.pm=m;m.position.y=m.fly?.45:0;m.sela?.();return g}return part(b=>{
  if(id==='skate'){b.box('#ff7f6e',0,.16,0,.42,.07,1.1);b.add(G.star,'#ffd35c',0,.2,0,.13,.13,.05,Math.PI/2);[1,-1].forEach(s=>[.36,-.36].forEach(z=>b.add(G.cyl,'#fff3d6',.17*s,.08,z,.08,.08,.08,0,0,Math.PI/2)))}
  if(id==='nuvem')[[0,0,.38],[.36,.03,.28],[-.36,.02,.28],[0,.35,.3],[0,-.38,.3],[.27,.3,.24],[-.27,-.3,.24],[.27,-.3,.24],[-.27,.3,.24]].forEach((q,i)=>b.add(G.sph,i%3===1?'#ffe3ef':'#ffffff',q[0],.18,q[1],q[2],q[2]*.62,q[2]));
  if(id==='caracol'){b.add(G.sph,'#f7c98b',0,.14,.1,.27,.14,.75);b.add(G.sph,'#f7c98b',0,.42,.72,.17,.24,.17);b.add(G.tor,'#e8638b',0,.42,-.25,.3,.3,1.1,0,Math.PI/2);b.add(G.sph,'#ffb0c8',0,.42,-.25,.26,.25,.25);[1,-1].forEach(s=>{b.add(G.cyl,'#f7c98b',.08*s,.72,.76,.02,.24,.02);b.add(G.sph,'#ffffff',.08*s,.86,.78,.07);b.add(G.sph,DARK,.08*s,.86,.84,.035)})}})}

// ───────── Personagem: física e animação ─────────
const GRAV=27,JUMP=10.2;
class Hero{constructor(kind){this.kind=kind;this.root=new Group();scene.add(this.root);this.pos=this.root.position;this.v=new Vector3();this.yaw=0;this.r=.34;this.ground=true;this.gs=null;this.safe=new Vector3();
    this.hp=3;this.inv=0;this.cd=0;this.dash=0;this.stay=false;this.t=0;this.pose=0;this.carry=null;this.airJump=0;this.glide=false;
    const s=mk(new THREE.CircleGeometry(1,20),bas('#1c1230',{transparent:true,opacity:.22,depthWrite:false}));s.rotation.x=-Math.PI/2;s.castShadow=s.receiveShadow=false;scene.add(s);this.blob=s;
    this.bub=mk(G.sph,bas('#d6f6ff',{transparent:true,opacity:.28,depthWrite:false}),0,.6,0,.95);this.bub.castShadow=false;this.bub.visible=false;this.root.add(this.bub);
    this.ring=mk(new THREE.RingGeometry(.5,.62,28),bas(kind==='nina'?'#ffd35c':'#6fd6c5',{transparent:true,opacity:.9,depthWrite:false}));this.ring.rotation.x=-Math.PI/2;this.ring.castShadow=false;scene.add(this.ring);
    this.umb=part(b=>{b.add(G.half,'#ff7f6e',0,.9,0,.75,.35,.75);b.add(G.cyl,'#fff3d6',0,.5,0,.025,.9,.025);for(let i=0;i<4;i++)b.add(G.sph,'#fff3d6',Math.sin(i*TAU/4)*.55,1.13,Math.cos(i*TAU/4)*.55,.08,.04,.08)});this.umb.position.set(0,1,0);this.umb.visible=false;this.root.add(this.umb);this.build()}
  get name(){return this.kind==='nina'?S.name:S.bname}
  get maxhp(){return 3+(S.tal.vida||0)}
  build(look){if(this.model){this.root.remove(this.model);this.model.traverse(o=>o.geometry?.dispose())}this.model=hiQ(()=>this.kind==='nina'?buildNina(look||S.look):buildBolota(look||S.bol));this.root.add(this.model)}
  setMount(id){if(this.mnt){this.root.remove(this.mnt);this.mnt.traverse(o=>o.geometry?.dispose())}if(id==='pet'&&(this.kind!=='nina'||S.pet==='nada'))id='nuvem';this.mid=id;this.mnt=buildMount(id);if(this.mnt){if(this.kind!=='nina')this.mnt.scale.setScalar(.85);this.root.add(this.mnt)}}
  place(x,y,z){this.pos.set(x,y,z);this.v.set(0,0,0);this.gs=null;this.safe.set(x,y,z);this.dash=0}
  jump(){if(this.ground||this.coy>0){if(this===G2.act)ev('pulo');this.v.y=JUMP;this.ground=false;this.coy=0;this.gs=null;Snd.fx('jump');puff(this.pos.x,this.pos.y+.1,this.pos.z,'#fff',5,1.5,.08)}}
  act(){if(this.carry){const o=this.carry;o.h=null;o.wait=1;o.m.position.set(this.pos.x,.55,this.pos.z);this.carry=null;Snd.fx('pop');return}if(this.cd>0)return;const nin=this.kind==='nina',kind=nin?'luz':'forca';this.cd=nin?.42-.09*(S.tal.raio||0):.6;this.pose=.3;
    let best=null,bd=nin?10:4.5;for(const t of W.targets){if(t.dead||t.off||!(t.k===kind||t.k==='todos'))continue;const dx=t.x-this.pos.x,dz=t.z-this.pos.z,d=Math.hypot(dx,dz)-t.r;let a=Math.atan2(dx,dz)-this.yaw;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(d<bd&&(a<.95||d<1)){bd=d;best=t}}
    if(best)this.yaw=Math.atan2(best.x-this.pos.x,best.z-this.pos.z);
    if(nin){const n=1+(S.tal.brilho||0);for(let i=0;i<n;i++){const a=this.yaw+(i-(n-1)/2)*.26;shots.push(newShot(this.pos.x+Math.sin(a)*.4,this.pos.y+.75,this.pos.z+Math.cos(a)*.4,a,best))}Snd.fx('star')}
    else{this.dash=.26;this.hitset=new Set();Snd.fx('dash')}}
  hurt(fx,fz){if(this.inv>0||this.bub.visible)return;if(pw('pro')>=2&&shieldCd<=0){shieldCd=16;this.inv=1.2;Snd.fx('open');puff(this.pos.x,this.pos.y+.8,this.pos.z,'#9fe0fa',30,5,.16);UI.toast(petOf(S.pet).name+' protegeu '+this.name+' com um escudo!');return}this.inv=[2.6,1.6,1.3][S.opt.des??1];this.hp--;const d=Math.hypot(this.pos.x-fx,this.pos.z-fz)||1;this.kx=(this.pos.x-fx)/d*7;this.kz=(this.pos.z-fz)/d*7;this.v.y=5;this.ground=false;Snd.fx('hurt');puff(this.pos.x,this.pos.y+.8,this.pos.z,'#ff7f6e',10);UI.hearts();
    if(this.hp<=0){errou('fase');this.hp=this.maxhp;UI.hearts();UI.toast(this.name+' precisou respirar. Corações cheios de novo!');W.rescue?.(this)}}
  move(dt,ix,iz){ // ix,iz já no mundo
    this.t+=dt;this.cd-=dt;this.inv-=dt;this.pose-=dt;const m=Math.hypot(ix,iz);if(m>1){ix/=m;iz/=m}
    const riding=this.mnt&&this.mnt.visible,sp=(riding?11.5:5.6)*(1+.1*(S.tal.pes||0))*(this.carry?.85:1);
    if(this.gs?.on===false)this.gs=null;const ice=this.ground&&(this.gs?.ice||W.iceAt?.(this.pos.x,this.pos.z)),acc=ice?3.2:this.ground?16:9;
    let tx=ix*sp,tz=iz*sp;if(ice){tx*=1.25;tz*=1.25}
    this.v.x+=(tx-this.v.x)*Math.min(1,acc*dt*(ice&&m<.1?.35:1));this.v.z+=(tz-this.v.z)*Math.min(1,acc*dt*(ice&&m<.1?.35:1));
    if(m>.15&&this.dash<=0)this.yaw=angLerp(this.yaw,Math.atan2(ix,iz),Math.min(1,14*dt));
    let mx=this.v.x,mz=this.v.z;if(this.dash>0){this.dash-=dt;mx=Math.sin(this.yaw)*12;mz=Math.cos(this.yaw)*12;const R=.95+.25*(S.tal.pisao||0);
      for(const t of W.targets)if(!t.dead&&!t.off&&(t.k==='forca'||t.k==='todos')&&!this.hitset.has(t)&&Math.hypot(t.x-this.pos.x,t.z-this.pos.z)<t.r+R&&Math.abs((t.y||0)-this.pos.y)<2){this.hitset.add(t);t.hit('forca',this)}
      if(this.dash<=0){puff(this.pos.x,this.pos.y+.1,this.pos.z,'#ffe9b0',10,3,.1)}else puff(this.pos.x,this.pos.y+.2,this.pos.z,'#fff3d6',1,1,.13)}
    if(this.kx||this.kz){mx+=this.kx;mz+=this.kz;this.kx*=Math.exp(-6*dt);this.kz*=Math.exp(-6*dt);if(Math.abs(this.kx)+Math.abs(this.kz)<.2)this.kx=this.kz=0}
    const g=this.gs;if(g&&this.ground){this.pos.x+=g.dx||0;this.pos.z+=g.dz||0;if(g.belt){mx+=g.belt[0];mz+=g.belt[1]}}
    const p=this.pos,r=this.r;
    p.x+=mx*dt;for(const s of W.solids)if(s.on!==false&&this.hitBox(s)){const d=p.x-s.x;p.x=s.x+(d>=0?1:-1)*(s.hx+r+.001);this.v.x*=.2}
    p.z+=mz*dt;for(const s of W.solids)if(s.on!==false&&this.hitBox(s)){const d=p.z-s.z;p.z=s.z+(d>=0?1:-1)*(s.hz+r+.001);this.v.z*=.2}
    W.bound?.(p);
    // vertical
    const was=this.ground;this.coy=was?.12:(this.coy||0)-dt;this.v.y-=GRAV*dt*(this.v.y<0&&this.gl?.18:1);if(this.gl&&this.v.y<-2.2)this.v.y=-2.2;if(this.v.y<-22)this.v.y=-22;
    const oy=p.y;p.y+=this.v.y*dt;let gy=W.ground?W.ground(p.x,p.z):-99,gs=null;
    for(const s of W.solids){if(s.on===false||s.wall)continue;const top=s.y+s.hy;if(Math.abs(p.x-s.x)<s.hx+r*.6&&Math.abs(p.z-s.z)<s.hz+r*.6&&top<=oy+.38&&top>gy){gy=top;gs=s}}
    if(this.v.y<=0&&(p.y<=gy||(was&&p.y-gy<.32))){if(!was&&this.v.y<-6)puff(p.x,gy+.1,p.z,'#fff',5,2,.08);p.y=gy;
      if(gs?.bounce){this.v.y=gs.bounce;this.ground=false;this.gs=null;gs.sq=1;Snd.fx('bounce');puff(p.x,p.y,p.z,PARTY,8)}
      else{this.v.y=0;this.ground=true;this.gs=gs;gs?.step?.(this);if((!gs||gs.safe)&&this.inv<=0)this.safe.copy(p)}}
    else{this.ground=false;this.gs=null}
    if(p.y<(W.killY??-8)){Snd.fx('fall');p.copy(this.safe);p.y+=1.2;this.v.set(0,0,0);this.kx=this.kz=0;this.inv=1;W.onFall?.(this);puff(p.x,p.y,p.z,'#d6f6ff',14)}
    if(this.ground&&!this.gs&&W.type==='town'&&!onLake(p.x,p.z)){this.stp=(this.stp||0)+Math.hypot(this.v.x,this.v.z)*dt;const rd=this.mnt?.visible&&this.mid!=='nuvem';if(this.stp>(rd?.3:.46)){this.stp=0;this.ft=-(this.ft||1);const o=this.ft*(this.kind==='nina'?.1:.14),c=Math.cos(this.yaw),q=Math.sin(this.yaw),x=p.x+c*o,z=p.z-q*o;track(x,terrain(x,z),z,this.yaw,.075,.135,Math.atan(terrain(x,z-.2)-terrain(x,z+.2))*2,0);if(Math.random()<.5)puff(x,p.y+.05,z,'#ffffff',1,.8,.06,3,.4);if(this===G2.act)Snd.fx('step')}}
    this.animate(dt,Math.hypot(this.v.x,this.v.z),gy)}
  hitBox(s){const p=this.pos,r=this.r;return Math.abs(p.x-s.x)<s.hx+r&&Math.abs(p.z-s.z)<s.hz+r&&p.y+.36<s.y+s.hy&&p.y+1>s.y-s.hy}
  animate(dt,sp,gy){const P=this.model.P,riding=this.mnt&&this.mnt.visible,w=Math.min(1,sp/5)*(riding?.15:1),q=this.t*11,nin=this.kind==='nina';
    this.root.rotation.y=this.yaw;const sw=Math.sin(q)*w;P.lL.rotation.x=sw*.95;P.lR.rotation.x=-sw*.95;let a=-sw*.8,b=sw*.8,rl=.12,rr=-.12;
    if(!this.ground){a=b=-.4;rl=1.1;rr=-1.1;P.lL.rotation.x=.4;P.lR.rotation.x=-.3}if(this.gl){a=b=-2.9;rl=.1;rr=-.1}if(this.carry){a=b=-2.7}
    if(this.pose>0)nin?b=-1.7:a=b=-1.5;if(this.dance){a=Math.sin(q*.7)*1.2-1.6;b=-Math.sin(q*.7)*1.2-1.6}
    P.aL.rotation.set(a,0,rl);P.aR.rotation.set(b,0,rr);P.head.rotation.set(0,0,Math.sin(q*.5)*.05*w+(this.dance?Math.sin(q*.35)*.2:0));
    const bob=Math.abs(Math.sin(q))*.05*w+(w<.1?Math.sin(this.t*2.4)*.012:0);this.model.position.y=(riding?({skate:.2,nuvem:.3,caracol:.62,pet:.85}[this.mid]||0):0)+bob;
    this.model.rotation.x=this.dash>0?(.26-this.dash)/.26*TAU*(nin?0:1):riding?.05:0;this.model.position.y+=this.dash>0&&!nin?.1:0;if(this.dash>0&&!nin){this.model.position.y+=.4-Math.cos(this.model.rotation.x)*.4;this.model.position.z=-Math.sin(this.model.rotation.x)*.4}else this.model.position.z=0;
    if(riding&&this.mnt.pm)animPet(this.mnt.pm,this.t,Math.min(1,sp/4));if(riding&&this.mid==='nuvem'){this.mnt.position.y=.1+Math.sin(this.t*3)*.05;this.model.position.y+=this.mnt.position.y-.05}else if(this.mnt)this.mnt.position.y=0;
    this.umb.visible=!!this.gl;this.model.visible=!(this.inv>0&&this.inv<1.55&&Math.floor(this.inv*12)%2);
    if(P.lids){this.bk=(this.bk??2)-dt;if(this.bk<0)this.bk=1.8+Math.random()*3.4;P.lids.visible=this.bk<.11}
    if(w<.1&&this.ground&&!this.dance){this.idl=(this.idl||0)+dt;const k=this.idl;P.head.rotation.y=k>2?Math.sin(k*.7)*.38*smooth((k-2)/1.5):0;P.head.rotation.x=k>2?Math.sin(k*.43)*.08:0;const br=1+Math.sin(this.t*2.4)*.012;P.body.scale.set(br,1,br);if(nin&&k>9&&k%9<1.6&&!this.carry){P.aR.rotation.set(-2.7,0,-.3+Math.sin(k*11)*.3)}}else{this.idl=0;P.body.scale.set(1,1,1)}
    const ld=this.ground&&this.wasAir?1:0;this.wasAir=!this.ground;if(ld)this.sq=.2;this.sq=Math.max(0,(this.sq||0)-dt);const e=this.sq>0?Math.sin(this.sq/.2*Math.PI)*.13:this.ground?0:clamp(this.v.y*.008,-.06,.09)*-1;this.model.scale.set(1+e,1-e,1+e);
    const s=this.blob,by=gy>-50?gy:this.pos.y;s.visible=gy>-50;s.position.set(this.pos.x,by+.03,this.pos.z);s.scale.setScalar(.38*clamp(1-(this.pos.y-by)*.1,.4,1));
    const act=G2.two||G2.act===this;this.ring.visible=act&&gy>-50&&!UI.modal;this.ring.position.set(this.pos.x,by+.045,this.pos.z)}
  floatTo(dt,tx,ty,tz){this.t+=dt;this.cd-=dt;this.inv=0;this.bub.visible=true;const k=1-Math.exp(-5*dt);this.pos.x+=(tx-this.pos.x)*k;this.pos.y+=(ty+.5+Math.sin(this.t*3)*.12-this.pos.y)*k;this.pos.z+=(tz-this.pos.z)*k;this.v.set(0,0,0);this.ground=true;this.gs=null;this.gl=false;this.animate(dt,0,-99)}}

// Estrelas que a Nina lança
const shots=[];const shotGeo=G.star;
function newShot(x,y,z,a,t){const m=mk(shotGeo,bas('#ffe27a'),x,y,z,.2);m.castShadow=false;scene.add(m);return{m,vx:Math.sin(a)*15,vz:Math.cos(a)*15,l:.75,t}}
function tickShots(dt){for(let i=shots.length-1;i>=0;i--){const s=shots[i],p=s.m.position;s.l-=dt;
  if(s.t&&!s.t.dead){const dx=s.t.x-p.x,dz=s.t.z-p.z,d=Math.hypot(dx,dz)||1;s.vx=lerp(s.vx,dx/d*15,.2);s.vz=lerp(s.vz,dz/d*15,.2);p.y=lerp(p.y,(s.t.y||0)+.6,.12)}
  p.x+=s.vx*dt;p.z+=s.vz*dt;s.m.rotation.y+=dt*9;s.m.rotation.z+=dt*7;if(Math.random()<.5)puff(p.x,p.y,p.z,'#fff0b0',1,.4,.08,1,.4);let gone=s.l<=0;
  for(const t of W.targets)if(!gone&&!t.dead&&!t.off&&(t.k==='luz'||t.k==='todos')&&Math.hypot(t.x-p.x,t.z-p.z)<t.r+.25){t.hit('luz');gone=true}
  if(!gone)for(const b of W.solids)if(b.on!==false&&!b.nos&&Math.abs(p.x-b.x)<b.hx&&Math.abs(p.z-b.z)<b.hz&&Math.abs(p.y-b.y)<b.hy){gone=true;break}
  if(gone){puff(p.x,p.y,p.z,'#ffe27a',6,2,.1);scene.remove(s.m);shots.splice(i,1)}}}

// Brilhos (moeda do reino)
class Coins{constructor(max){this.a=[];this.m=new THREE.InstancedMesh(G.star,bas('#ffcf3f'),max);this.m.frustumCulled=false;this.max=max;this.t=0}
  add(x,y,z,v=1){if(this.a.length>=this.max)return;this.a.push({x,y,z,v,got:false})}
  drop(x,y,z,n){for(let i=0;i<n;i++){const o=this.a.find(c=>c.got)||(this.a.length<this.max?(this.a.push({}),this.a.at(-1)):null);if(!o)return;const a=Math.random()*TAU,d=.6+Math.random()*1.6;Object.assign(o,{x:x+Math.cos(a)*d,y,z:z+Math.sin(a)*d,v:1,got:false,w:.5})}}
  tick(dt,hs){this.t+=dt;const ima=(S.tal.ima||0)+(pw('exp')>=1?1.5:0),R=1+1.1*ima;for(let i=0;i<this.max;i++){const c=this.a[i];if(!c||c.got){M4.makeScale(0,0,0);this.m.setMatrixAt(i,M4);continue}
      c.w=(c.w||0)-dt;for(const h of hs){const dx=h.pos.x-c.x,dy=h.pos.y+.5-c.y,dz=h.pos.z-c.z,d=Math.hypot(dx,dy,dz);if(c.w<=0&&d<.85){c.got=true;gain(c.v);ev('moeda',c.v||1);puff(c.x,c.y,c.z,'#ffe27a',5,2,.08);break}if(c.w<=0&&d<R+.9&&ima){c.x+=dx/d*9*dt;c.y+=dy/d*9*dt;c.z+=dz/d*9*dt}}
      const s=.2;M4.makeRotationY(this.t*2.6+i).scale(Batch.s.set(s,s,s)).setPosition(c.x,c.y+Math.sin(this.t*3+i)*.07,c.z);this.m.setMatrixAt(i,M4)}this.m.instanceMatrix.needsUpdate=true}}
let coinCarry=0;function gain(n,silent){coinCarry+=n*(1+.15*(S.tal.sorte||0));const k=Math.floor(coinCarry+1e-6);coinCarry-=k;S.coins+=k;G2.earned+=k;if(!silent)Snd.fx('coin');UI.coins()}
