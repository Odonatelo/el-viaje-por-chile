(() => {
'use strict';
const $=id=>document.getElementById(id), c=$('world'), g=c.getContext('2d'), H=440, END=4480;
const prefersReduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const seed=(i)=>{const n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n)};
const route=[
 {x:450,zone:'Pórtico y bosque',who:'Bernardo Eunom Philippi',kind:'bernardo',title:'Un nombre en el mapa',clue:'En 1842, Bernardo escribió sobre su exploración del lago Llanquihue. Más tarde impulsó la llegada de familias alemanas. El territorio ya era conocido y habitado por pueblos originarios. ¿Qué apellido llevan él y su hermano, y qué nombre recibe este cerro?',options:['Philippi','Osorno','Klenner'],answer:0,hint:'Es el apellido de los dos hermanos exploradores.',fact:'Cerro Philippi. Bernardo (1811–1852) confeccionó una carta de Valdivia publicada en 1846. La colonización impulsada por el Estado desde 1845 transformó tierras y comunidades que ya tenían historia.'},
 {x:1000,zone:'Bosque del chucao',who:'Rodulfo Amando Philippi',kind:'rodulfo',title:'¿Quién canta entre las hojas?',clue:'Un pajarito de patas fuertes, dorso parduzco, pecho anaranjado y potente canto se oculta en el sotobosque. Casi siempre lo escuchas antes de verlo. ¿Cómo se llama?',options:['Treile','Chucao','Gaviota'],answer:1,hint:'Tiene el pecho de color rojizo y camina entre la vegetación.',fact:'Chucao (Scelorchilus rubecula). Es un ave característica del bosque templado del sur. Rodulfo (1808–1904) fue investigador, profesor de botánica y zoología y director del Museo Nacional de Historia Natural.'},
 {x:1600,zone:'Jardín del chilco',who:'Rodulfo Amando Philippi',kind:'rodulfo',title:'Campanitas del bosque',clue:'Mira las florecitas colgantes de pétalos violáceos y sépalos rojos. Este arbusto nativo también vive en la Región de Los Lagos. ¿Cuál es su nombre?',options:['Frutilla','Chilco','Rosa'],answer:1,hint:'Su nombre científico comienza con Fuchsia.',fact:'Chilco (Fuchsia magellanica). Sus flores son un recurso para polinizadores; conservar la vegetación favorece a la fauna. Las flores del juego se inspiran en su forma real.'},
 {x:2200,zone:'Pasarelas de madera',who:'El treile',kind:'treile',title:'El guardián de los claros',clue:'Soy un ave de patas largas, pecho negro y voz de alarma. Hago mi nido en el suelo y vigilo los espacios abiertos. En el sur me llaman…',options:['Chucao','Zorro','Treile'],answer:2,hint:'También me dicen queltehue.',fact:'Treile o queltehue (Vanellus chilensis). Protege su nido con llamados de alarma. Si ves aves en el parque, obsérvalas a distancia y no recojas sus huevos reales.'},
 {x:2800,zone:'Pradera de las frutillas',who:'El duende de la frutilla',kind:'elf',title:'Un pequeño fruto del sur',clue:'Tengo tres hojitas por hoja compuesta, flores blancas y frutos pequeños, aromáticos. Mi nombre científico es Fragaria chiloensis. ¿Quién soy?',options:['Frutilla chilena','Chilco','Nalca'],answer:0,hint:'Mi fruto se parece a una pequeña fresa.',fact:'Frutilla chilena o lahueñe (Fragaria chiloensis). Es una planta nativa presente en Los Lagos. El conejo recoge huevos mágicos: no arranques plantas silvestres.'},
 {x:3420,zone:'Mirador del volcán',who:'Bernardo Eunom Philippi',kind:'bernardo',title:'Geografía desde las alturas',clue:'Al subir al cerro se contempla un gran lago y un volcán de forma cónica al oriente. ¿Cuál es el nombre del lago que baña Puerto Varas, Frutillar y Puerto Octay?',options:['Lago Todos los Santos','Lago Llanquihue','Lago Rupanco'],answer:1,hint:'Es el nombre de la provincia y del circuito de esta audioguía.',fact:'Lago Llanquihue. El Osorno es uno de los volcanes emblemáticos de su paisaje; los miradores del Cerro Philippi conectan la ciudad con ese panorama.'},
 {x:4080,zone:'Mirador de los vapores',who:'Bernardo y Rodulfo Philippi',kind:'both',title:'El lago era un camino',clue:'Observa las embarcaciones y los puertos. En 1869 se aprobó un servicio de vapor por la ribera occidental entre Puerto Varas y Puerto Octay. En 1903, el vapor Santa Rosa inauguró su navegación entre esos puertos. ¿Qué transportaban las embarcaciones?',options:['Solo a los volcanes','Personas, productos y correo','Únicamente piedras'],answer:1,hint:'El lago unía poblaciones, familias y actividades económicas.',fact:'La navegación a vela y vapor conectaba muelles, productos agrícolas, pasajeros y correspondencia. La navegación fue fundamental antes de que caminos y ferrocarril transformaran la conectividad.',nav:true}
];
const friendData=[
 {x:660,kind:'fox',name:'Zorro',msg:'¡El zorro te saluda! Observa a la fauna a distancia; no la alimentes.'},
 {x:1260,kind:'frog',name:'Rana',msg:'La rana te recuerda que los anfibios necesitan agua limpia y refugio.'},
 {x:1920,kind:'chucao',name:'Chucao',msg:'Escucha al chucao entre las hojas. El sotobosque es su hogar.'},
 {x:2470,kind:'fairy',name:'Hada del chilco',msg:'El hada protege a los polinizadores. ¡Deja las flores donde crecen!'},
 {x:3070,kind:'elf',name:'Duende del bosque',msg:'El duende de la frutilla te regala puntos por cuidar el sendero.'},
 {x:3670,kind:'treile',name:'Treile',msg:'¡Treile a la vista! No te acerques a los nidos de las aves.'}
];
const colors=['#e7b64f','#ec8eb0','#93cad0','#b6c986','#a994d7','#f29c76'];
const eggsBase=[];
for(let i=0;i<36;i++){let x=145+i*117;const near=route.find(q=>Math.abs(x-q.x)<49);if(near)x=near.x-62;eggsBase.push({x,yoff:i%5===2?89:i%5===3?64:25+(i%3)*9,color:colors[i%colors.length]});}
const enemyBase=[{x:345,kind:'trash'},{x:795,kind:'smoke'},{x:1155,kind:'trash'},{x:1430,kind:'trash'},{x:1790,kind:'smoke'},{x:2070,kind:'trash'},{x:2370,kind:'smoke'},{x:2680,kind:'trash'},{x:2915,kind:'smoke'},{x:3250,kind:'trash'},{x:3570,kind:'smoke'},{x:3910,kind:'trash'},{x:4350,kind:'smoke'}];
const terrain=x=>343-0.010*x+Math.sin(x/210)*12+Math.sin(x/93)*5;
const trees=Array.from({length:91},(_,i)=>({x:75+i*53+seed(i+701)*29,size:0.75+seed(i+14)*0.7,t:seed(i+123)>.65?'pine':'broad',z:seed(i+94),i}));
const plants=Array.from({length:104},(_,i)=>({x:i*44+seed(i+44)*32,kind:i%5===0?'chilco':i%7===0?'strawberry':'fern',size:0.58+seed(i+28)*.75,i}));
const grass=Array.from({length:780},(_,i)=>({x:i*5.85+seed(i+40)*5,h:6+seed(i+42)*18,c:['#6a8744','#93aa57','#3f623e','#b3bb66'][i%4],i}));
const pebbles=Array.from({length:380},(_,i)=>({x:seed(i+81)*END,y:8+seed(i+344)*66,r:1.3+seed(i+996)*4}));
let lastHud='';
let W=850,scale=1,ox=0,mode='intro',player,eggs,enemies,friends,solved,score,hearts,checkpoint,cleaned,particles,t=0,cam=0,last=0,held={},jumpBuffer=0,toastUntil=0,navRaf=0,navTime=0,navRoute=0,best=0;
try{best=Number(localStorage.getItem('philippi-best')||0)}catch{}
const zoneNames=['Pórtico de acceso','Bosque nativo','Pasarelas y pradera','Miradores al lago'];
function reset(){
 player={x:90,y:terrain(90),vx:0,vy:0,facing:1,onGround:true,walk:0,inv:0}; eggs=eggsBase.map(a=>({...a,taken:false})); enemies=enemyBase.map((a,i)=>({...a,base:a.x,phase:i*1.7,dead:false}));friends=friendData.map(a=>({...a,met:false}));solved=new Set();score=0;hearts=3;checkpoint=90;cleaned=0;particles=[];cam=0;held={};jumpBuffer=0;t=0;updateHud();
}
function updateHud(){
 const found=eggs.filter(a=>a.taken).length;
 const signature=[found,score,hearts,solved.size,Math.floor(player.x/12)].join('|');if(signature===lastHud)return;lastHud=signature;
 $('eggs').textContent=found+'/'+eggs.length;$('score').textContent=score;$('hearts').textContent='♥'.repeat(hearts)+'♡'.repeat(3-hearts);$('hearts').setAttribute('aria-label',hearts+' vidas');$('clues').textContent='Pistas '+solved.size+'/'+route.length;
 const z=player.x<1100?0:player.x<2200?1:player.x<3350?2:3;$('zone').textContent=zoneNames[z];$('progress').style.width=clamp(player.x/END*100,0,100)+'%';document.querySelectorAll('[data-stop]').forEach((el,i)=>el.classList.toggle('active',i<=z));
}
function toast(s){$('toast').textContent=s;$('toast').hidden=false;toastUntil=performance.now()+3800;}
function announce(s){toast(s);updateHud()}
function resize(){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width||!r.height)return; c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);scale=c.height/H;W=c.width/scale;ox=0;draw();}
new ResizeObserver(resize).observe(c);
function ellipse(x,y,rx,ry,color,rot=0){g.beginPath();g.ellipse(x,y,rx,ry,rot,0,Math.PI*2);g.fillStyle=color;g.fill()}
function path(fill,fn,stroke,width=1){g.beginPath();fn();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.lineCap='round';g.lineJoin='round';g.stroke()}}
function poly(points,fill,stroke){path(fill,()=>{g.moveTo(...points[0]);points.slice(1).forEach(p=>g.lineTo(...p));g.closePath()},stroke)}
function line(x,y,X,Y,stroke,w=1){path(null,()=>{g.moveTo(x,y);g.lineTo(X,Y)},stroke,w)}
function gradient(x,y,X,Y,stops){const a=g.createLinearGradient(x,y,X,Y);for(const [offset,color] of stops)a.addColorStop(offset,color);return a}
function label(s,x,y,fill='#fff4da',size=10){g.font='bold '+size+'px system-ui';g.textAlign='center';g.textBaseline='middle';const width=g.measureText(s).width+14;g.fillStyle='#183a2de8';g.beginPath();g.roundRect(x-width/2,y-9,width,18,7);g.fill();g.fillStyle=fill;g.fillText(s,x,y);}
function leaf(x,y,rx,ry,angle,col){ellipse(x,y,rx,ry,col,angle);line(x-Math.cos(angle)*rx*.7,y-Math.sin(angle)*rx*.7,x+Math.cos(angle)*rx*.75,y+Math.sin(angle)*rx*.75,'#d8e3a055',.7)}
function mountain(x,y,w,h){const rock=gradient(x,y-h,x,y,[[0,'#a6c6ca'],[.5,'#597d83'],[1,'#87aeb0']]);poly([[x-w,y],[x-w*.6,y-h*.42],[x-w*.22,y-h*.82],[x,y-h],[x+w*.18,y-h*.88],[x+w*.48,y-h*.43],[x+w,y]],rock);
 poly([[x-w*.32,y-h*.68],[x-w*.22,y-h*.82],[x,y-h],[x+w*.18,y-h*.88],[x+w*.34,y-h*.64],[x+w*.17,y-h*.7],[x+w*.05,y-h*.58],[x-w*.08,y-h*.75],[x-w*.22,y-h*.62]],'#ecf2e7');poly([[x,y-h],[x+w*.18,y-h*.88],[x+w*.48,y-h*.43],[x+w,y],[x+w*.28,y-h*.29]],'#658d9670')}
function backdrop(){
 g.fillStyle=gradient(0,0,0,H,[[0,'#78b3c6'],[.37,'#d4e8d5'],[.72,'#f5e7bd'],[1,'#b4c6a0']]);g.fillRect(0,0,W,H);
 const sunX=W*.78,sunY=83;const glow=g.createRadialGradient(sunX,sunY,7,sunX,sunY,140);glow.addColorStop(0,'#fffadb');glow.addColorStop(.25,'#fff4c9b3');glow.addColorStop(1,'#fff0b800');g.fillStyle=glow;g.fillRect(0,0,W,H);ellipse(sunX,sunY,24,24,'#fff4c9');
 for(let i=0;i<11;i++){let x=((i*190-cam*.065+(prefersReduced?0:t*2))%(W+430)+W+430)%(W+430)-215,y=45+seed(i+71)*87;
   ellipse(x,y,66,9,'#f6f8e86b');ellipse(x+22,y-7,44,12,'#fff9eb59');ellipse(x-29,y-5,38,8,'#edf7e190');}
 mountain(W*.72-cam*.023,228,175,135);mountain(W*.19-cam*.016,236,141,90);mountain(W*1.12-cam*.018,237,143,78);
 for(let i=0;i<3;i++){const base=232+i*22;const shade=['#84aba3','#6b9891','#517e76'][i];path(shade,()=>{g.moveTo(0,H);g.lineTo(0,base+Math.sin(cam*.001)*13);for(let x=0;x<W+30;x+=30){g.lineTo(x,base+Math.sin((x+cam*(.10+i*.035))/95+i)*14+Math.sin((x+cam*.09)/215)*19)}g.lineTo(W,H);g.closePath()});}
 g.fillStyle=gradient(0,235,0,340,[[0,'#b0d2cc'],[.55,'#79b7b6'],[1,'#427a7d']]);g.fillRect(0,258,W,95);
 for(let i=0;i<36;i++){const y=263+seed(i+301)*70,xx=(seed(i+45)*W+(prefersReduced?0:Math.sin(t*.7+i)*11));line(xx,y,xx+10+seed(i+223)*48,y,'#e3eedc6c',.75)}
 // Far shoreline and tiny historic roofs.
 for(let i=0;i<28;i++){let x=i*78-(cam*.18)%78;let y=260+Math.sin(i*2.3)*4;g.fillStyle='#729995';g.fillRect(x,y,25,8);poly([[x-3,y],[x+12,y-10],[x+29,y]],i%3===0?'#b58267':'#6e8b7e');}
 const dim=cam>3300?.4:1;
 g.save();g.globalAlpha=dim;
 const farStart=Math.floor(cam*.30/49)-2;for(let i=farStart;i<farStart+Math.ceil(W/49)+5;i++){const x=i*49-cam*.30,y=335+seed(i+558)*13;tree(x,y,.69+seed(i+928)*.55,'pine',i+99,true)}
 g.restore();
}
function tree(x,y,s,typ,i,distant=false){
 g.save();g.translate(x,y);g.scale(s,s);const col=distant?'#567e69':'#4e5f39';const trunk=gradient(-11,-120,12,-120,[[0,distant?'#446a58':'#4f4432'],[.4,distant?'#668776':'#8d7452'],[.75,distant?'#507762':'#665139'],[1,distant?'#426c52':'#453b2d']]);
 if(typ==='pine'){
  path(trunk,()=>{g.moveTo(-9,1);g.quadraticCurveTo(1,-55,-2,-163);g.lineTo(7,-165);g.quadraticCurveTo(6,-46,12,1);g.closePath()});
  for(let j=0;j<5;j++){let yy=-160+j*24,ww=15+j*10;poly([[0,yy-28],[-ww,yy+24],[-ww*.57,yy+19],[-ww*.86,yy+32],[0,yy+23],[ww*.9,yy+30],[ww*.61,yy+17],[ww,yy+25]],distant?['#547a64','#527862','#4b735e','#456f59','#3f6953'][j]:['#486b40','#517748','#3d653c','#345834','#2f5030'][j])}
 }else{
  path(trunk,()=>{g.moveTo(-13,1);g.bezierCurveTo(-3,-30,-14,-100,-3,-173);g.lineTo(8,-178);g.bezierCurveTo(3,-104,17,-43,15,1);g.closePath()});
  for(let j=0;j<5;j++){let dir=j%2?1:-1,yy=-101-j*12;path(null,()=>{g.moveTo(1,yy+27);g.quadraticCurveTo(dir*18,yy+2,dir*(37+seed(i+j)*20),yy-15)},'#655239',6-j*.55)}
  for(let j=0;j<14;j++){let a=j*2.399,rr=20+seed(i+j*8)*39;let xx=Math.cos(a)*rr,yy=-158+Math.sin(a)*rr*.69;ellipse(xx,yy,32+seed(i+j)*14,23+seed(j+i*3)*10,['#517e46','#426b3f','#618b48','#315a35','#6d944d','#3e6e3e'][j%6]);ellipse(xx-4,yy-6,17,9,'#b1bb6750')}
 }
 if(!distant)for(let j=0;j<6;j++)line(-6+j*2,-63+seed(i+j)*60,-4+j*2,-95+seed(i+j)*50,'#b4a07930',1);
 g.restore();
}
function house(x,y,s){
 g.save();g.translate(x,y);g.scale(s,s);
 ellipse(6,0,67,7,'#264c3044');g.fillStyle=gradient(-45,-70,50,-25,[[0,'#d5b18a'],[.6,'#b68259'],[1,'#966345']]);g.fillRect(-52,-65,104,65);
 for(let j=0;j<13;j++)line(-51+j*8,-64,-51+j*8,0,'#704e4070',1);
 poly([[-61,-65],[0,-115],[61,-65]],'#704438','#4d3c2b');poly([[-48,-68],[0,-107],[0,-65]],'#a66b4d');
 for(let j=0;j<4;j++)line(-46+j*13,-66-j*11,46-j*13,-66-j*11,'#e1ac795c',1);
 for(const xx of [-33,23]){g.fillStyle='#f1e3bd';g.fillRect(xx,-52,19,25);g.fillStyle='#304f50';g.fillRect(xx+3,-49,13,19);line(xx+9,-49,xx+9,-30,'#e3c8a5',1);line(xx+3,-40,xx+16,-40,'#e3c8a5',1);}
 g.fillStyle='#5a4937';g.fillRect(-8,-38,17,38);g.fillStyle='#fff0a0';ellipse(5,-19,1.4,1.4,'#e8c47e');g.restore()
}
function woodDeck(x0,x1){for(let x=x0;x<x1;x+=20){const y=terrain(x);g.fillStyle='#927b58';g.fillRect(x-cam,y-1,19,6);line(x-cam,y+1,x+18-cam,y+1,'#d6b483',2);if(Math.floor(x/20)%3===0){line(x-cam,y-2,x-cam,y-33,'#987a52',4);line(x-cam,y-31,x+60-cam,terrain(x+60)-31,'#bc9d72',3);}}}
function ground(){
 const first=cam-30,last=cam+W+30;path(gradient(0,300,0,H,[[0,'#607d46'],[.18,'#4e6938'],[.27,'#806340'],[.72,'#70503b'],[1,'#4e3b30']]),()=>{g.moveTo(-30,H);g.lineTo(-30,terrain(first));for(let x=first;x<=last;x+=8)g.lineTo(x-cam,terrain(x));g.lineTo(W+30,H);g.closePath()});
 path(null,()=>{g.moveTo(-30,terrain(first));for(let x=first;x<=last;x+=6)g.lineTo(x-cam,terrain(x))},'#a7b56b',4);
 for(const p of pebbles){if(p.x<first||p.x>last)continue;ellipse(p.x-cam,terrain(p.x)+p.y,p.r,p.r*.5,'#b89a644f',.4);}
 for(const a of grass){if(a.x<first||a.x>last)continue;const x=a.x-cam,y=terrain(a.x),bend=prefersReduced?1:Math.sin(t*2.8+a.i*.19)*5+Math.sin(t*1.2+a.i*.04)*4;
   path(null,()=>{g.moveTo(x,y+1);g.quadraticCurveTo(x-1+bend*.25,y-a.h*.67,x+bend,y-a.h)},a.c,1.8)}
 if(cam<2590&&cam+W>2190)woodDeck(2240,2550);
 if(cam<4080&&cam+W>3750)woodDeck(3790,4070);
}
function plant(a){
 const x=a.x-cam,y=terrain(a.x),s=a.size,w=prefersReduced?0:Math.sin(t*2+a.i*.8)*.12;g.save();g.translate(x,y);g.rotate(w);g.scale(s,s);
 if(a.kind==='chilco'){
 for(let j=0;j<5;j++){let xx=(j-2)*16,yy=-42-seed(a.i+j)*19;path(null,()=>{g.moveTo(0,3);g.quadraticCurveTo(xx*.3,-28,xx,yy)},'#46683e',2.4);
  leaf(xx*.5-9,yy+19,12,4,-.55,'#5c8c4b');leaf(xx*.5+10,yy+11,13,5,.55,'#719b56');leaf(xx+1,yy-5,10,3,-.38,'#82a45a');
  line(xx,yy,xx+4,yy+13,'#7c8548',1.4);path('#d94471',()=>{g.moveTo(xx,yy+10);g.bezierCurveTo(xx-8,yy+13,xx-5,yy+23,xx+4,yy+22);g.bezierCurveTo(xx+12,yy+22,xx+14,yy+14,xx,yy+10)});
  poly([[xx-3,yy+19],[xx-13,yy+21],[xx-6,yy+13],[xx+2,yy+21],[xx+14,yy+15],[xx+11,yy+25],[xx+3,yy+24]],'#f37b91');ellipse(xx+3,yy+24,5,9,'#793a86');line(xx+3,yy+29,xx+3,yy+37,'#e39ec5',1.3);ellipse(xx+3,yy+37,1.4,1.4,'#f4d478')}
 }else if(a.kind==='strawberry'){
 for(let j=0;j<4;j++){const xx=j*11-17,yy=-13-(j%2)*8;line(0,0,xx,yy,'#4e7437',2);for(let k=0;k<3;k++)leaf(xx+(k-1)*5,yy-(k===1?5:0),7,4,(k-1)*.9,'#6d9a4b');
 if(j%2===0){for(let k=0;k<5;k++)ellipse(xx+Math.cos(k*1.26)*4,yy-9+Math.sin(k*1.26)*4,4,3,'#fff8db');ellipse(xx,yy-9,2.7,2.7,'#edbe4e')}else{path('#be4a43',()=>{g.moveTo(xx-6,yy-1);g.bezierCurveTo(xx-9,yy+8,xx,yy+15,xx+2,yy+16);g.bezierCurveTo(xx+8,yy+8,xx+9,yy-1,xx-6,yy-1)});for(let k=0;k<6;k++)ellipse(xx-3+(k%3)*3,yy+3+Math.floor(k/3)*5,0.65,1,'#f5cc95');poly([[xx-6,yy],[xx,yy-5],[xx+6,yy],[xx,yy+2]],'#4f793d')}
 }}else{
 for(let j=0;j<5;j++){let a1=(j-2)*.45;g.save();g.rotate(a1);path(null,()=>{g.moveTo(0,0);g.quadraticCurveTo(-4,-19,3,-35)},'#678944',1.5);for(let k=0;k<6;k++){const yy=-5-k*4.7;leaf(-6+k*.4,yy,8-k*.5,2.1,.3,'#799b4e');leaf(5-k*.2,yy-2,8-k*.5,2.2,-.35,'#5a8545')}g.restore()}
 }g.restore();
}
function shadow(x,y,rx,ry,alpha=.25){ellipse(x,y+2,rx,ry,'rgba(16,37,23,'+alpha+')')}
function egg(a){
 const x=a.x-cam,y=terrain(a.x)-a.yoff+Math.sin(t*2.5+a.x)*2;
 g.save();g.translate(x,y);shadow(0,a.yoff-2,9,2,.14);
 const grad=gradient(-11,-13,8,13,[[0,'#fff8dd'],[.32,a.color],[1,'#935e6a']]);
 path(grad,()=>{g.moveTo(0,-13);g.bezierCurveTo(-7,-12,-12,-1,-11,4);g.bezierCurveTo(-11,16,11,16,11,4);g.bezierCurveTo(12,-1,7,-12,0,-13)});
 path(null,()=>{g.moveTo(-10,1);for(let k=0;k<5;k++)g.lineTo(-10+k*5,1+(k%2?5:-2))},'#fff7d8',2.2);
 ellipse(-4,-6,3,5,'#fff9e9b0',.4);g.restore()
}
function rabbit(){
 const p=player,x=p.x-cam,y=p.y,walk=p.walk,bob=p.onGround?Math.sin(walk*2)*1.4:0;
 shadow(x,terrain(p.x),19-(terrain(p.x)-y)*.1,4,clamp(.28-(terrain(p.x)-y)*.002,.05,.28));
 g.save();g.translate(x,y+bob);g.scale(p.facing,1);if(p.inv>0&&Math.floor(t*13)%2===0)g.globalAlpha=.55;
 const fur=gradient(-19,-44,12,1,[[0,'#fff9e4'],[.45,'#e8d8ba'],[1,'#a78f77']]);
 const stride=p.onGround?Math.sin(walk)*8:6;ellipse(-10+stride*.65,-4,12,5,'#b3a08d',-.3);ellipse(5-stride*.7,-5,12,5,'#f2e4ce',.17);ellipse(-18,-15,6.5,7,'#fff3d5');
 ellipse(-3,-19,16,19,fur,-.18);ellipse(5,-13,10,11,'#fff3dc',-.25);
 // Paw and woven egg basket
 ellipse(12,-21,6,10,fur,.65);
 path(null,()=>{g.moveTo(12,-15);g.bezierCurveTo(11,-34,34,-34,31,-14)},'#785338',3);
 path(gradient(9,-19,31,-5,[[0,'#e8bc6c'],[1,'#8a5532']]),()=>{g.moveTo(9,-18);g.lineTo(33,-18);g.lineTo(28,-4);g.lineTo(15,-4);g.closePath()},'#735434');
 for(let j=0;j<3;j++)line(13+j*6,-17,16+j*5,-5,'#f0cd88',1);
 // Neck scarf and head
 path('#ba5a4c',()=>{g.moveTo(-11,-36);g.lineTo(11,-35);g.lineTo(12,-28);g.lineTo(-12,-27);g.closePath()});poly([[-8,-29],[-20,-26],[-15,-18],[-3,-28]],'#b94d48');
 const earMotion=p.onGround?Math.sin(walk)*.08:-.23;
 ellipse(-8,-58,5.5,18,fur,-.34+earMotion);ellipse(-8,-60,2.4,12,'#dfa4a1',-.34+earMotion);
 ellipse(4,-58,6.25,21,fur,.23+earMotion);ellipse(4,-60,2.7,15,'#e8b0a6',.23+earMotion);
 ellipse(3,-38,14.8,15,fur,.1);ellipse(12,-33,8,6.4,'#fff0db');ellipse(9,-43,2.9,3.5,'#3c372e');ellipse(10,-44,1,1,'#ffffff');ellipse(18,-36,3.1,2.2,'#b77f72');line(17,-34,15,-32,'#826859',.9);
 for(let j=0;j<3;j++)line(14,-32+j,23,-36+j*3,'#89746299',.8);
 g.restore();
}
function animal(kind,x,y,s=1,phase=0){
 g.save();g.translate(x,y);g.scale(s,s);const b=prefersReduced?0:Math.sin(t*3+phase)*1.4;g.translate(0,b);
 if(kind==='fox'){
  shadow(0,-b,29,4,.2);path(gradient(-35,-30,10,0,[[0,'#b75733'],[.66,'#e28b4b'],[1,'#b85d39']]),()=>{g.moveTo(-14,-11);g.bezierCurveTo(-34,-1,-49,-9,-42,-25);g.bezierCurveTo(-31,-35,-14,-15,-5,-14);g.closePath()});ellipse(-37,-21,8,5,'#f5e0ba',-.8);
  ellipse(0,-16,22,12,'#ca753e');ellipse(11,-11,10,9,'#eee0be');for(const q of [-13,12]){ellipse(q,-4,4,8,'#654333');ellipse(q,-1,6,3,'#503c2d')}
  poly([[12,-25],[13,-46],[23,-34],[31,-44],[32,-24]],'#ad623c');poly([[15,-29],[16,-39],[20,-32]],'#4f3c34');poly([[25,-31],[30,-38],[30,-28]],'#4f3c34');
  ellipse(23,-23,13,10,'#da8950');poly([[17,-22],[37,-20],[21,-14]],'#f8e4c4');ellipse(37,-21,3.5,2.5,'#352d25');ellipse(23,-27,2.1,2.6,'#402e24')
 }else if(kind==='frog'){
  shadow(0,0,16,3,.22);ellipse(-13,-6,11,6,'#527a37',-.25);ellipse(13,-6,11,6,'#527a37',.25);ellipse(0,-13,18,13,gradient(0,-25,0,3,[[0,'#acc15c'],[1,'#4c8044']]));ellipse(-10,-23,7,8,'#83a449');ellipse(10,-23,7,8,'#83a449');ellipse(-10,-24,4,3,'#f6c974');ellipse(10,-24,4,3,'#f6c974');ellipse(-9,-24,1.7,2,'#302e24');ellipse(11,-24,1.7,2,'#302e24');path(null,()=>{g.moveTo(-9,-11);g.quadraticCurveTo(0,-5,9,-11)},'#335b35',1.2)
 }else if(kind==='treile'||kind==='chucao'){
  const ch=kind==='chucao';shadow(0,0,14,3,.23);
  for(const q of [-6,5]){line(q,-15,q-1,-2,ch?'#a46a47':'#bc756e',2);line(q-1,-2,q+4,0,ch?'#a46a47':'#bc756e',1.5)}
  ellipse(0,-22,13,17,ch?'#78513e':'#87968c',-.45);ellipse(-4,-18,11,10,ch?'#dad4b6':'#e6dfca',.3);
  if(ch){ellipse(6,-27,10,13,'#c77445',.4);for(let k=0;k<5;k++)line(-9,-10-k*3,0,-9-k*3,'#4e4338',1.2)}else{ellipse(7,-25,8,10,'#253631');ellipse(-4,-25,8,11,'#667968',.5)}
  ellipse(9,-36,9,10,ch?'#775441':'#979d91');if(ch)ellipse(12,-36,6,8,'#ce7842');else{ellipse(13,-37,5,6,'#303b37');line(5,-43,-2,-53,'#33413b',2)}
  ellipse(13,-39,2.1,2.3,'#262922');poly([[16,-38],[27,-35],[16,-33]],ch?'#795a3d':'#bc8275');ellipse(14,-39,.75,.75,'#fff7d3');poly([[-8,-19],[-22,-7],[-12,-28]],ch?'#694735':'#425853')
 }else if(kind==='fairy'){
  g.translate(0,-33+Math.sin(t*2)*5);const flap=.4+Math.abs(Math.sin(t*11))*.9;ellipse(-10,-2,12*flap,19,'#d8f0e4a0',-.6);ellipse(10,-2,12*flap,19,'#d8f0e4a0',.6);path('#de7ca5',()=>{g.moveTo(0,-4);g.lineTo(-10,15);g.lineTo(9,15);g.closePath()});ellipse(0,-9,7,7,'#f1cb9b');ellipse(-1,-14,7,3.5,'#eec776');line(7,4,22,-5,'#cda875',1.6);ellipse(23,-5,3,3,'#fff6ad')
 }else if(kind==='elf'){
  shadow(0,0,12,3);ellipse(0,-11,10,13,'#6d9c68');ellipse(-7,-1,6,3,'#734f3c');ellipse(7,-1,6,3,'#734f3c');ellipse(0,-24,10,11,'#e7bd90');poly([[-12,-29],[4,-53],[13,-29]],'#b94f51');ellipse(0,-31,13,3,'#cf765e');poly([[-12,-26],[-17,-23],[-10,-18]],'#e7bd90');poly([[12,-26],[17,-23],[10,-18]],'#e7bd90');ellipse(-4,-25,1.4,1.8,'#473e2d');ellipse(4,-25,1.4,1.8,'#473e2d');path(null,()=>{g.moveTo(-4,-20);g.quadraticCurveTo(0,-17,4,-20)},'#8d5e43',1)
 }else{
  naturalist(kind);
 }
 g.restore()
}
function naturalist(kind){
 const rod=kind==='rodulfo';shadow(0,0,14,3,.28);for(const xx of [-7,7]){line(xx,-18,xx,-3,'#51493b',6);ellipse(xx+2,-2,7,3,'#383c32')}
 path(gradient(-14,-50,14,-16,[[0,rod?'#506951':'#876847'],[1,rod?'#314c40':'#65503b']]),()=>{g.moveTo(-8,-46);g.lineTo(-17,-16);g.lineTo(17,-16);g.lineTo(9,-46);g.closePath()});
 line(-10,-38,-16,-22,'#354b3b',5);line(10,-38,19,-25,'#6a5b40',5);g.fillStyle='#e7cd9d';g.fillRect(15,-29,12,14);line(21,-28,21,-16,'#8e754f',1);
 ellipse(0,-57,11,13,'#e6bc92');ellipse(-8,-62,4,9,rod?'#dad4ba':'#694c36');ellipse(8,-62,4,9,rod?'#dad4ba':'#694c36');
 if(rod){path('#e3d7b8',()=>{g.moveTo(-10,-53);g.quadraticCurveTo(-7,-37,0,-38);g.quadraticCurveTo(8,-40,10,-53);g.quadraticCurveTo(0,-47,-10,-53)});ellipse(-4,-58,4,4,'#594c3e');ellipse(4,-58,4,4,'#594c3e');ellipse(-4,-58,3,3,'#efe2c7');ellipse(4,-58,3,3,'#efe2c7');line(-1,-58,1,-58,'#514c3f',1)}else{ellipse(0,-52,6,2.5,'#79533d');ellipse(-4,-59,1.5,1.9,'#3e392d');ellipse(5,-59,1.5,1.9,'#3e392d')}
 ellipse(0,-68,17,4,'#554b38');path(rod?'#786849':'#6f5b42',()=>{g.moveTo(-10,-69);g.lineTo(-8,-82);g.quadraticCurveTo(0,-86,9,-81);g.lineTo(11,-69);g.closePath()});line(-9,-72,10,-72,'#ad9a6e',3)
}
function enemy(e){
 let x=e.x-cam,y=terrain(e.x),b=Math.sin(t*3+e.phase);shadow(x,y,18,4,.23);g.save();g.translate(x,y);
 if(e.kind==='trash'){g.translate(0,-8+b*2);g.rotate(b*.12);path(gradient(-15,-22,18,8,[[0,'#728779'],[1,'#334943']]),()=>{g.moveTo(-12,-20);g.lineTo(-9,-29);g.lineTo(3,-25);g.lineTo(13,-29);g.lineTo(17,-13);g.lineTo(11,6);g.lineTo(-12,6);g.closePath()},'#39584b',1.2);poly([[-12,-20],[-23,-13],[-16,1],[-6,-5]],'#baceae');poly([[7,-17],[19,-24],[25,-13],[15,-6]],'#c07b51');line(-10,5,-13,10,'#273d37',3);line(9,5,12,10,'#273d37',3);ellipse(-5,-13,4,4,'#f7d36e');ellipse(6,-13,4,4,'#f7d36e');ellipse(-5,-13,1.6,2,'#273f36');ellipse(6,-13,1.6,2,'#273f36');path(null,()=>{g.moveTo(-4,-5);g.quadraticCurveTo(0,-10,5,-5)},'#202f28',2)}
 else {g.translate(0,-24+b*5);for(let j=0;j<6;j++){const xx=(j-2.5)*6,yy=Math.sin(j*1.5+t*3)*5;ellipse(xx,yy,15,12,['#626461','#777b72','#81857a','#62605c','#6d726a','#8b8c80'][j]);}ellipse(-8,-1,5,4,'#f7d47e');ellipse(6,-3,5,4,'#f7d47e');ellipse(-8,-1,2,2,'#313b30');ellipse(6,-3,2,2,'#313b30');line(-5,8,7,7,'#333a31',2);for(let j=0;j<4;j++)ellipse(Math.sin(t+j)*16,-17-j*5,4+j,3+j,'#737a7270')}
 g.restore();
}
function gate(q,i){
 const x=q.x-cam,y=terrain(q.x),done=solved.has(i);
 g.save();g.translate(x,y);
 if(!done){const grd=g.createLinearGradient(0,-130,0,0);grd.addColorStop(0,'#ffd77b00');grd.addColorStop(.6,'#efc66a9c');grd.addColorStop(1,'#f7dc95bb');g.fillStyle=grd;g.fillRect(-6,-125,12,125);for(let j=0;j<5;j++)ellipse(Math.sin(j+t*2)*10,-20-j*20+Math.sin(t+j)*4,2,2,'#fff6b1')}
 if(q.kind==='both'){animal('bernardo',-15,0,.83,i);animal('rodulfo',15,0,.85,i+2)}else animal(q.kind,0,0,q.kind==='elf'?1.1:q.kind==='treile'?1.2:.88,i);
 label(done?'✓ Pista '+(i+1):'◆ Pista '+(i+1),0,-95,done?'#c9e5b7':'#ffe2a6',10);g.restore()
}
function landscape(){
 backdrop();
 // Midground woods thin out towards the highest lookout.
 for(const a of trees){const x=a.x-cam*.90;if(x<-110||x>W+110)continue;if(a.x>3440&&a.i%3!==0)continue;g.save();g.globalAlpha=.89;tree(x,terrain(a.x)-13,a.size,a.t,a.i);g.restore();}
 const hx=[165,303,740];for(const x of hx)if(x-cam>-90&&x-cam<W+90)house(x-cam,terrain(x)-10,.60+(x%3)*.07);
 ground();
 if(cam<440&&cam+W>120){const x=115-cam,y=terrain(115);line(x-36,y,x-36,y-86,'#625245',7);line(x+36,y,x+36,y-86,'#625245',7);g.fillStyle='#805c41';g.fillRect(x-45,y-90,90,21);g.fillStyle='#f3e8c2';g.font='bold 10px Georgia';g.textAlign='center';g.fillText('CERRO PHILIPPI',x,y-76);poly([[x-47,y-90],[x,y-114],[x+47,y-90]],'#6c513a');}
 for(const a of plants){if(a.x-cam>-60&&a.x-cam<W+60)plant(a)}
 if(cam+W>4300){const x=4440-cam,y=terrain(4440);line(x,y,x,y-105,'#5d5952',6);line(x-25,y-79,x+25,y-79,'#5d5952',5);label('Mirador del lago',x,y-117,'#fff1ce',10)}
 for(const a of eggs){if(!a.taken&&a.x>cam-35&&a.x<cam+W+35)egg(a)}
 for(const e of enemies){if(!e.dead&&e.x>cam-40&&e.x<cam+W+40)enemy(e)}
 for(const f of friends){if(f.x>cam-60&&f.x<cam+W+60){animal(f.kind,f.x-cam,terrain(f.x),.9,f.x);label(f.met?'✓ '+f.name:f.name,f.x-cam,terrain(f.x)-(f.kind==='fox'?59:f.kind==='fairy'?80:56),f.met?'#d0e8c1':'#fff0d4',9)}}
 route.forEach((q,i)=>{if(q.x>cam-85&&q.x<cam+W+85)gate(q,i)});
 rabbit();
 for(const p of particles){g.globalAlpha=clamp(p.life,0,1);ellipse(p.x-cam,p.y,p.r,p.r,p.color);g.globalAlpha=1;}
 // Dappled light, drifting seeds and foreground fronds for depth.
 if(!prefersReduced){for(let i=0;i<22;i++){let x=((i*83+t*(7+i%4)+seed(i+90)*W-cam*.1)%(W+30)+W+30)%(W+30)-15;let y=60+seed(i+509)*260+Math.sin(t*.6+i)*9;ellipse(x,y,1.25,1.25,'#fff3b47b')}}
 const shade=g.createLinearGradient(0,0,W,H);shade.addColorStop(0,'#0e3c3028');shade.addColorStop(.55,'#fff7cf04');shade.addColorStop(1,'#173c212d');g.fillStyle=shade;g.fillRect(0,0,W,H);
}
function draw(){if(!player||!c.width||!c.height)return;g.setTransform(scale,0,0,scale,ox,0);g.clearRect(0,0,W,H);landscape();}
function sparkle(x,y,color,count=12){for(let i=0;i<count;i++){particles.push({x,y,vx:(seed(t*83+i)-.5)*125,vy:-30-seed(t*102+i)*120,r:1+seed(i+41)*2.5,life:.75+seed(i+9)*.5,color})}}
function hit(enemy){
 if(player.inv>0)return;
 hearts--;player.inv=1.7;player.vy=-240;player.vx=-player.facing*130;sparkle(player.x,player.y-25,'#e98b67',12);
 if(hearts<=0){mode='paused';showPanel('<span class="eyebrow">EL BOSQUE TE ESPERA</span><h2>¡Descansa un instante!</h2><p>La contaminación agotó tu energía. Conservas las pistas resueltas, los huevos y el puntaje. Vuelve al último punto seguro.</p><button class="primary" id="retry">Continuar desde la última pista</button>');$('retry').onclick=()=>{hearts=3;player.x=checkpoint;player.y=terrain(checkpoint);player.vy=0;player.vx=0;player.inv=2;resume();updateHud()}}
 else announce('¡Cuidado con la contaminación! Salta para evitarla.');
 updateHud();
}
function step(dt){
 t+=dt;
 if(mode!=='running')return;
 const p=player,dir=(held.right?1:0)-(held.left?1:0);
 const target=dir*244;p.vx=lerp(p.vx,target,clamp(dt*15,0,1));if(dir)p.facing=dir;p.walk+=Math.abs(p.vx)*dt*.06;
 if(jumpBuffer>0){jumpBuffer-=dt;if(p.onGround){p.vy=-470;p.onGround=false;jumpBuffer=0;sparkle(p.x,p.y,'#decea0',6);}}
 const oldY=p.y;p.x=clamp(p.x+p.vx*dt,40,END);p.vy+=1120*dt;p.y+=p.vy*dt;
 const floor=terrain(p.x);if(p.y>=floor){p.y=floor;p.vy=0;p.onGround=true}else p.onGround=false;
 if(p.inv>0)p.inv-=dt;
 for(let i=0;i<route.length;i++){const q=route[i];if(!solved.has(i)&&p.x>=q.x-32){p.x=q.x-32;p.vx=0;openQuiz(i);return;}}
 for(const e of eggs){if(e.taken)continue;const yy=terrain(e.x)-e.yoff;if(Math.abs(p.x-e.x)<25&&Math.abs(p.y-31-yy)<35){e.taken=true;score+=10;sparkle(e.x,yy,e.color,13);toast('¡Huevo mágico! +10');updateHud();}}
 for(const a of friends){if(!a.met&&Math.abs(p.x-a.x)<34){a.met=true;score+=25;sparkle(a.x,terrain(a.x)-24,'#fff2a1');announce(a.msg+' +25');}}
 for(const e of enemies){if(e.dead)continue;e.x=e.base+Math.sin(t*.7+e.phase)*24;const ey=terrain(e.x)-(e.kind==='smoke'?26:12);
 if(Math.abs(p.x-e.x)<25&&Math.abs(p.y-23-ey)<31){if(p.vy>90&&oldY<ey-10){e.dead=true;cleaned++;p.vy=-330;score+=20;sparkle(e.x,ey,'#b7e3b0',20);announce('¡Sendero limpio! +20')}else hit(e);}
 if(mode!=='running')break;
 }
 for(const a of particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=170*dt;a.life-=dt*1.3}particles=particles.filter(a=>a.life>0);
 cam=lerp(cam,clamp(p.x-W*.32,0,Math.max(0,END-W+40)),clamp(dt*5,0,1));
 if(p.x>=END-35&&solved.size===route.length){win();return}
 if(toastUntil<performance.now())$('toast').hidden=true;
 updateHud();
}
function animate(now){
 const elapsed=Math.min(.5,Math.max(0,(now-(last||now))/1000));last=now;
 // Substeps keep the jump, collision and walk speed consistent when rendering is slow.
 let remaining=elapsed;
 while(remaining>0.0001){const dt=Math.min(1/60,remaining);step(dt);remaining-=dt;}
 draw();requestAnimationFrame(animate);
}
function showPanel(html,cover=false){cancelAnimationFrame(navRaf);$('panel').className='panel'+(cover?' cover':'');$('panelContent').innerHTML=html;$('overlay').hidden=false;held={};jumpBuffer=0;document.querySelectorAll('.pressed').forEach(x=>x.classList.remove('pressed'));}
function resume(){cancelAnimationFrame(navRaf);mode='running';$('overlay').hidden=true;$('pause').textContent='Ⅱ';$('pause').setAttribute('aria-label','Pausar juego');held={};jumpBuffer=0;c.focus({preventScroll:true})}
function openQuiz(i){
 mode='quiz';const q=route[i];
 showPanel('<span class="eyebrow">PISTA '+(i+1)+' DE '+route.length+' · '+q.who+'</span><h2>'+q.title+'</h2><p>'+q.clue+'</p>'+(q.nav?'<div id="navSlot"></div>':'')+'<div class="choices">'+q.options.map((a,j)=>'<button class="choice" data-letter="'+String.fromCharCode(65+j)+'" data-index="'+j+'">'+a+'</button>').join('')+'</div><div id="feedback" class="feedback" role="status"></div><button id="continue" class="primary" hidden>Continuar explorando →</button>');
 if(q.nav)mountNavigation($('navSlot'),true);
 const choices=Array.from(document.querySelectorAll('.choice'));choices.forEach(b=>b.onclick=()=>{
  if(solved.has(i))return;
  const n=Number(b.dataset.index);if(n!==q.answer){b.classList.add('wrong');$('feedback').className='feedback error';$('feedback').textContent='Prueba otra vez. '+q.hint;return}
  solved.add(i);score+=100;checkpoint=q.x+50;hearts=Math.min(3,hearts+1);b.classList.add('correct');choices.forEach(x=>x.disabled=true);$('feedback').className='feedback';$('feedback').textContent='¡Correcto! +100. '+q.fact;$('continue').hidden=false;$('continue').focus();updateHud();sparkle(q.x,terrain(q.x)-40,'#f9d47d',20);
 });
 $('continue').onclick=()=>{player.x=q.x+36;player.y=terrain(player.x);player.vx=0;player.vy=0;resume();announce('Pista resuelta · '+solved.size+'/'+route.length);};
}
function win(){
 mode='won';best=Math.max(best,score);try{localStorage.setItem('philippi-best',String(best))}catch{}
 const total=eggs.filter(a=>a.taken).length;
 showPanel('<span class="eyebrow">MISIÓN COMPLETADA · MIRADOR DEL LAGO</span><h2>¡Guardián del Cerro Philippi!</h2><p>Completaste las siete pistas de los hermanos Philippi y llegaste al mirador. Recuerda: los huevos del juego son mágicos; en la naturaleza protegemos los nidos, las flores y los animales.</p><div class="resultstats"><div><b>'+score+'</b><small>Puntos</small></div><div><b>'+total+'/'+eggs.length+'</b><small>Huevos</small></div><div><b>'+cleaned+'</b><small>Residuos limpiados</small></div></div><p>Tu mejor puntaje: <b>'+best+'</b></p><button class="primary" id="again">Volver a jugar ↻</button><button class="secondary" id="historyAgain">Ver la navegación histórica del lago</button>');
 $('again').onclick=()=>{reset();resume()};$('historyAgain').onclick=()=>navigationPanel('won');
 if(parent!==window)parent.postMessage({type:'philippi-game',event:'win'},location.origin);
}
function pause(){if(mode==='running'){mode='paused';$('pause').textContent='▶';$('pause').setAttribute('aria-label','Reanudar juego');showPanel('<span class="eyebrow">PAUSA EN EL SENDERO</span><h2>Respira el bosque</h2><p>Has resuelto '+solved.size+' de '+route.length+' pistas. Tu avance está a salvo mientras esta ventana esté abierta.</p><button class="primary" id="resume">Reanudar aventura →</button><button class="secondary" id="histPause">Ver la navegación histórica del lago</button><button class="secondary" id="restart">Empezar otra vez</button>');$('resume').onclick=resume;$('histPause').onclick=()=>navigationPanel('paused');$('restart').onclick=()=>{reset();resume()}}else if(mode==='paused')resume()}
function sourcePanel(){
 if(mode==='quiz')return;const was=mode;mode='sources';showPanel('<span class="eyebrow">PATRIMONIO Y CIENCIA</span><h2>Fuentes y créditos</h2><p>Personajes y diálogos del juego son una interpretación ficticia, no citas históricas. Fauna y flora inspiradas en el sur de Chile; no es un inventario biológico del cerro.</p><ul class="sources-list"><li><a href="https://turismo.ptovaras.cl/atractivos-turisticos/parque-urbano-cerro-philippi" target="_blank" rel="noopener noreferrer">Municipalidad de Puerto Varas · Parque Urbano Cerro Philippi</a></li><li><a href="https://www.memoriachilena.gob.cl/602/w3-article-644499.html" target="_blank" rel="noopener noreferrer">Memoria Chilena · Bernardo Eunom Philippi</a></li><li><a href="https://www.memoriachilena.gob.cl/602/w3-article-795.html" target="_blank" rel="noopener noreferrer">Memoria Chilena · Rodulfo Amando Philippi</a></li><li><a href="https://www.memoriachilena.gob.cl/602/w3-propertyvalue-978.html" target="_blank" rel="noopener noreferrer">Memoria Chilena · Colonización alemana</a></li><li><a href="https://www.redobservadores.cl/aves/chucao/" target="_blank" rel="noopener noreferrer">Red de Observadores de Aves · Chucao</a></li><li><a href="https://catalogoplantas.udec.cl/?q=node%2F4687" target="_blank" rel="noopener noreferrer">Universidad de Concepción · Chilco</a> y <a href="https://catalogoplantas.udec.cl/?q=node%2F5144" target="_blank" rel="noopener noreferrer">Frutilla nativa</a></li><li><a href="https://www.munav.org/historia" target="_blank" rel="noopener noreferrer">Museo de la Navegación · Historia lacustre</a></li><li><a href="https://ptovaras.cl/pr/Informe3/PV_PATRIMONIO_MAY16.pdf#page=11" target="_blank" rel="noopener noreferrer">Municipalidad · historia del vapor Santa Rosa</a></li></ul><button id="backSource" class="primary">Volver</button>');$('backSource').onclick=()=>restore(was);
}
const initialContent=$('panelContent').innerHTML;
function restore(was){if(was==='intro'){mode='intro';showPanel(initialContent,true);bindStart()}else if(was==='won')win();else if(was==='paused'){mode='running';pause()}else resume();}
function navigationPanel(was){
 mode='history';showPanel('<span class="eyebrow">HISTORIA DE LA NAVEGACIÓN · LAGO LLANQUIHUE</span><h2>Cuando el lago era un camino</h2><p>Los primeros servicios lacustres unieron puertos y muelles por vela y vapor. El esquema animado reconstruye conexiones históricas, no itinerarios exactos ni rutas de navegación actuales.</p><div id="navSlot"></div><button id="historyBack" class="primary">Volver al juego</button>');mountNavigation($('navSlot'),false);$('historyBack').onclick=()=>restore(was);
}
function mountNavigation(el,compact){
 el.className='navbox';el.innerHTML='<div class="navtabs" role="group" aria-label="Elegir conexión histórica"><button type="button" data-nav="0" class="selected">1869 · Ruta occidental</button><button type="button" data-nav="1">Siglo XX · Ruta sur</button></div><canvas class="navcanvas" width="620" height="320" aria-label="Mapa esquemático animado de los puertos del Lago Llanquihue. Puerto Varas al sur, Llanquihue y Frutillar al oeste, Puerto Octay al norte, Ensenada al sureste."></canvas><div class="navcaption" id="navcaption"></div><small>Fuentes: <a href="https://upload.wikimedia.org/wikipedia/commons/d/dd/Colonizacion_de_Llanquihue_%28IA_colonizaciondell00vara%29.pdf#page=188" target="_blank" rel="noopener noreferrer">contrato de 1869</a> · <a href="https://ptovaras.cl/pr/Informe3/PV_PATRIMONIO_MAY16.pdf#page=11" target="_blank" rel="noopener noreferrer">vapor Santa Rosa</a> · <a href="https://www.memoriachilena.gob.cl/archivos2/pdfs/MC0075297.pdf#page=85" target="_blank" rel="noopener noreferrer">relato de navegación a Ensenada</a>.</small>';
 const a=el.querySelector('canvas'),ctx=a.getContext('2d');navTime=performance.now();navRoute=0;
 const data=[
 {p:[[185,264],[157,234],[136,183],[155,115],[224,65]],labels:['Puerto Varas','Llanquihue','Frutillar','Puerto Octay'],text:'1869: se autorizó un viaje semanal a vapor por la ribera poniente, desde Puerto Varas hasta Puerto Octay y de regreso. Llanquihue y Frutillar integraban la red de bahías y muelles. En 1903 se inauguró el Santa Rosa en la conexión Puerto Varas–Puerto Octay.'},
 {p:[[185,264],[243,270],[323,254],[389,242],[466,223]],labels:['Puerto Varas','Ensenada'],text:'Un relato histórico conservado en Memoria Chilena describe al vapor Santa Rosa navegando por la costa sur hacia Ensenada, recalando para embarcar carga, pasajeros y correo. El lago conectaba localidades y también recorridos hacia otros lagos.'}
 ];
 const sites=[{x:185,y:264,name:'Puerto Varas',tx:151,ty:290},{x:155,y:229,name:'Llanquihue',tx:91,ty:230},{x:135,y:161,name:'Frutillar',tx:84,ty:155},{x:224,y:65,name:'Puerto Octay',tx:224,ty:39},{x:466,y:223,name:'Ensenada',tx:518,ty:239}];
 const lake=[[185,264],[159,241],[153,208],[128,188],[135,157],[165,136],[148,112],[183,76],[220,61],[256,80],[278,68],[316,83],[336,67],[369,91],[396,105],[409,132],[437,145],[463,167],[461,192],[480,220],[459,240],[420,245],[392,266],[349,275],[315,264],[284,281],[246,277],[210,286]];
 function set(n){navRoute=n;navTime=performance.now();el.querySelectorAll('[data-nav]').forEach((b,i)=>{b.classList.toggle('selected',i===n);b.setAttribute('aria-pressed',String(i===n))});el.querySelector('#navcaption').textContent=data[n].text;if(prefersReduced){cancelAnimationFrame(navRaf);navRaf=requestAnimationFrame(navDraw);}}
 set(0);el.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>set(Number(b.dataset.nav)));
 function navDraw(now){
 if(!el.isConnected)return;const d=data[navRoute],phase=((now-navTime)/1000)%14,ping=phase<=7?phase/7:(14-phase)/7;
 ctx.clearRect(0,0,620,320);let back=ctx.createLinearGradient(0,0,620,320);back.addColorStop(0,'#e9e3c6');back.addColorStop(1,'#a6c3a8');ctx.fillStyle=back;ctx.fillRect(0,0,620,320);
 for(let i=0;i<45;i++){ctx.strokeStyle='#8ba68945';ctx.beginPath();ctx.ellipse(seed(i)*620,seed(i+90)*320,20+seed(i+10)*28,7+seed(i+11)*13,seed(i+20),0,Math.PI*2);ctx.stroke()}
 ctx.beginPath();lake.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle='#6ba9b1';ctx.fill();ctx.strokeStyle='#477d83';ctx.lineWidth=2;ctx.stroke();
 for(let i=0;i<23;i++){const y=95+seed(i+38)*155,x=235+seed(i+3)*150;ctx.strokeStyle='#d3e7dc77';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+10+seed(i+6)*24,y);ctx.stroke()}
 ctx.fillStyle='#f4f0d7';ctx.font='italic 20px Georgia';ctx.textAlign='center';ctx.fillText('Lago Llanquihue',306,177);
 ctx.strokeStyle='#f8e5a5';ctx.lineWidth=4;ctx.lineJoin='round';ctx.setLineDash([7,6]);ctx.beginPath();d.p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.setLineDash([]);
 const segments=d.p.length-1,v=ping*segments,i=Math.min(segments-1,Math.floor(v)),f=v-i;const x=lerp(d.p[i][0],d.p[i+1][0],f),y=lerp(d.p[i][1],d.p[i+1][1],f);
 ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(d.p[i+1][1]-d.p[i][1],d.p[i+1][0]-d.p[i][0])+(phase>7?Math.PI:0));
 ctx.strokeStyle='#e7f1e8aa';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-15,0);ctx.lineTo(-28,-7);ctx.moveTo(-15,0);ctx.lineTo(-28,7);ctx.stroke();ctx.fillStyle='#4c4234';ctx.beginPath();ctx.moveTo(-14,-7);ctx.lineTo(10,-7);ctx.lineTo(17,0);ctx.lineTo(10,7);ctx.lineTo(-14,7);ctx.closePath();ctx.fill();ctx.fillStyle='#f5e2b9';ctx.fillRect(-8,-5,13,10);ctx.fillStyle='#934a37';ctx.fillRect(-7,-2,4,4);ctx.fillStyle='#3a403b';ctx.fillRect(2,-3,4,6);for(let j=0;j<4;j++){ctx.fillStyle='rgba(82,90,79,'+(.23-j*.045)+')';ctx.beginPath();ctx.arc(0-j*5,-8-j*2,3+j,0,Math.PI*2);ctx.fill()}ctx.restore();
 sites.forEach(s=>{ctx.beginPath();ctx.arc(s.x,s.y,5,0,Math.PI*2);ctx.fillStyle='#fff5d8';ctx.fill();ctx.strokeStyle='#355b49';ctx.lineWidth=2;ctx.stroke();ctx.font='bold 15px system-ui';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#e5e9cc';ctx.strokeText(s.name,s.tx,s.ty);ctx.fillStyle='#284b3c';ctx.fillText(s.name,s.tx,s.ty)});
 ctx.fillStyle='#335b47';ctx.font='bold 14px system-ui';ctx.fillText('N ↑',577,29);ctx.font='10px system-ui';ctx.fillText('Esquema histórico',545,306);
 if(!prefersReduced)navRaf=requestAnimationFrame(navDraw);
 }
 navRaf=requestAnimationFrame(navDraw);
}
function bindStart(){const b=$('start');if(b)b.onclick=()=>{reset();resume()};const h=document.createElement('button');h.className='secondary';h.textContent='Ver la navegación histórica del lago';h.id='historyStart';h.onclick=()=>navigationPanel('intro');$('panelContent').append(h)}
function bindHold(id,key){const b=$(id);const release=()=>{held[key]=false;b.classList.remove('pressed')};b.addEventListener('pointerdown',e=>{if(mode!=='running')return;e.preventDefault();b.setPointerCapture(e.pointerId);held[key]=true;b.classList.add('pressed');if(key==='jump')jumpBuffer=.18});['pointerup','pointercancel','lostpointercapture'].forEach(v=>b.addEventListener(v,release));b.addEventListener('keydown',e=>{if(e.code==='Space'||e.key==='Enter'){if(mode==='running'){held[key]=true;if(key==='jump')jumpBuffer=.18;}e.preventDefault()}});b.addEventListener('keyup',release)}
bindHold('left','left');bindHold('right','right');bindHold('jump','jump');
addEventListener('keydown',e=>{if(mode!=='running')return;const m={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'jump',KeyW:'jump',Space:'jump'}[e.code];if(m){e.preventDefault();held[m]=true;if(m==='jump'&&!e.repeat)jumpBuffer=.18;}else if(e.code==='KeyP'||e.key==='Escape'){e.preventDefault();pause();}});
addEventListener('keyup',e=>{const m={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'jump',KeyW:'jump',Space:'jump'}[e.code];if(m)held[m]=false;});
addEventListener('blur',()=>{held={};jumpBuffer=0});document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='running')pause()});
$('pause').onclick=pause;$('sources').onclick=sourcePanel;bindStart();reset();resize();if(new URLSearchParams(location.search).get('historia')==='1')navigationPanel('intro');requestAnimationFrame(animate);
})();
