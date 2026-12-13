
"use strict";
/* LENTO POR LA FAUNA — Crossy Road patagónico con la audioguía del PN Patagonia */

const TOUR_URL = "https://www.interpretaciondelpatagonia.cl/tour/tour-pn-patagonia-fauna";
const STOPS = [
  { id:"stop-pnp-visitantes-1", order:1, lat:-47.11, lng:-72.39, taxa:"", voiceName:"Puck", durationSeconds:175, stay:40,
    title:"Centro de Visitantes y Museo del Valle Chacabuco", subtitle:"La puerta del parque: historial de restauración, fauna emblemática y protocolo de avistamiento",
    img:"https://commons.wikimedia.org/wiki/Special:FilePath/Valle%20de%20Chacabuco%2C%20Parque%20Patagonia.jpg?width=1280",
    imgCaption:"El Valle Chacabuco, núcleo restaurado del Parque Nacional Patagonia",
    transcript:"Estás en la puerta del Parque Nacional Patagonia, en el Valle Chacabuco. Esta estancia ganadera recuperada por Tompkins Conservation se convirtió en parque nacional en 2018, con 304 mil 527 hectáreas entre Chile Chico y Cochrane. Aquí vive cerca del diez por ciento de los huemules de Chile, junto a guanacos, pumas, zorros, cóndores, choiques y flamencos. Antes de salir, graba el protocolo: distancia, silencio, sin flash, sin alimentar, sin salir del sendero, y entrada registrada en pases parques. Así, observar se convierte en conservar.",
    trivia:"¿Sabías que en este parque vive cerca del diez por ciento de los huemules que quedan en Chile? El huemul es una de las dos especies del escudo nacional, junto al cóndor, y está en peligro de extinción. Por eso esta área se ha convertido en el corazón del Corredor del Huemul. Protegerlo aquí es proteger un símbolo de todo el país.",
    tips:"Compra tus entradas con anticipación en pasesparques.cl; cada sector (Valle Chacabuco, Tamango y Jeinimeni) exige registro CONAF. Pocos refugios; revisa cupos y cierres estacionales antes de viajar." },
  { id:"stop-pnp-confluencia-2", order:2, lat:-47.1247, lng:-72.4896, taxa:"Aves", voiceName:"Charon", durationSeconds:160, stay:30,
    title:"La Confluencia de los ríos Baker y Chacabuco", subtitle:"Aves acuáticas y el río más caudaloso de Chile en la entrada oeste del parque",
    img:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/R%C3%ADo_Baker%2C_sector_Balsa_Baker.jpg/1280px-R%C3%ADo_Baker%2C_sector_Balsa_Baker.jpg",
    imgCaption:"El río Baker, de aguas turquesa glaciares, cerca de su confluencia con el Chacabuco",
    transcript:"El sendero La Confluencia te lleva al encuentro del Chacabuco con el Baker, el río más caudaloso de Chile. Esa agua turquesa viene de los glaciares. Busca bandurrias, caiquenes y cauquenes en las orillas, y carpinteros negros en las lengas. La mejor ventana es entre el amanecer y las diez. Camina en grupo y por el sendero señalizado: el sector también registra pumas y perros asilvestrados.",
    trivia:"¿Sabías que el río Baker es el de mayor caudal de Chile? Nace en el lago Bertrand y desemboca en el océano Pacífico, con un promedio que supera los ochocientos metros cúbicos por segundo. Es un río joven y poderoso, alimentado por glaciares y lluvias del sur. Su fuerza es uno de los grandes espectáculos naturales de la Patagonia.",
    tips:"Lleva binoculares y, si puedes, telescopio. Camina en grupo, mantén el registro y no te acerques a la ribera en crecida: el sector está catalogado con posible presencia de pumas y perros asilvestrados." },
  { id:"stop-pnp-lagunasaltas-3", order:3, lat:-47.078, lng:-72.25, taxa:"Mammalia", voiceName:"Zephyr", durationSeconds:180, stay:120,
    title:"Sendero Lagunas Altas: el Reino del Guanaco y del Cóndor", subtitle:"Manadas de guanacos en la estepa, cóndores en altura y huellas frescas de puma (Lama guanicoe · Vultur gryphus)",
    img:"https://commons.wikimedia.org/wiki/Special:FilePath/Guanaco%20%28Lama%20guanicoe%29%20en%20el%20Parque%20Nacional%20Patagonia.jpg?width=1280",
    imgCaption:"Guanaco (Lama guanicoe) ramoneando ñirres en el Parque Nacional Patagonia",
    transcript:"Lagunas Altas, la caminata clásica del parque: veintiún kilómetros entre estepa y lagunas de altura. Aquí reina el guanaco, el herbívoro más numeroso de la Patagonia, que come el setenta y cinco por ciento de las plantas de la estepa. Acusa su rol: dispersa semillas, abre senderos y sostiene a los pumas. Arriba, el cóndor anda en las térmicas. Parte al amanecer, camina en silencio y mira con binoculares: el respeto por la distancia es el protocolo.",
    trivia:"¿Sabías que el guanaco es el pariente silvestre de la llama? Es la presa principal del puma y, al recuperarse del sobrepastoreo, su regreso ha transformado el paisaje del Valle Chacabuco. Donde vuelve el guanaco, vuelve también el pastizal y con él toda una cadena de vida. Su presencia es señal de un ecosistema que se recupera.",
    tips:"El sendero es exigente por desnivel acumulado y viento; lleva agua (no hay fuentes seguras en altura), cortaviento y reserva energética. En verano verás chulengos, las crías de guanaco, correteando junto a las madres." },
  { id:"stop-pnp-huemul-4", order:4, lat:-47.058, lng:-72.12, taxa:"Mammalia", voiceName:"Kore", durationSeconds:185, stay:90,
    title:"Sendero Huemules y Valle Avilés: El Huemul del Escudo", subtitle:"El ciervo más austral del mundo, símbolo de Chile, en el Corredor del Huemul (Hippocamelus bisulcus)",
    img:"https://commons.wikimedia.org/wiki/Special:FilePath/Foto%20huemul%20%28Jaime%20D%C3%ADaz%20Mancilla%29.jpg?width=1280",
    imgCaption:"Un huemul en territorio ayseño, la mejor ventana al ciervo del escudo",
    transcript:"Llegaste al territorio más sagrado del parque: el del huemul, el ciervo más austral del mundo y símbolo del escudo de Chile. En peligro de extinción, aquí vive cerca del diez por ciento de lo que queda. Se ve al amanecer o al caer el sol, en los bordes de lengas y ñirres, siempre huyendo del ruido. Protocolo: distancia de treinta a cincuenta metros, teleobjetivo, sin flash y sin perseguir. El corredor del huemul, de Rewilding Chile y Conaf, une sus últimas poblaciones.",
    trivia:"¿Sabías que dos senderos de este parque llevan el nombre del huemul? Son Los Huemules, de seis coma ocho kilómetros en Tamango, y Huemules, de veintidós kilómetros en Valle Chacabuco. El nombre no es casual: recuerda al ciervo que este parque protege como ninguna otra área de Chile. Caminarlos es recorrer el hogar de una especie en peligro.",
    tips:"El avistamiento exige paciencia y madrugada. Muévete lento, sin colores llamativos; y si ves a un huemul, congelate, mira con binoculares y disfruta en silencio: tu quietud es el mejor regalo a esta especie." },
  { id:"stop-pnp-tamango-5", order:5, lat:-47.27, lng:-72.29, taxa:"Mammalia", voiceName:"Fenrir", durationSeconds:170, stay:100,
    title:"Sector Tamango y Mirador Douglas Tompkins", subtitle:"El Lago Cochrane desde la Reserva Nacional que hoy es Parque: huemules y bosques de lenga",
    img:"https://commons.wikimedia.org/wiki/Special:FilePath/Cerro%20Tamango%20Reserva%20Nacional%20Lago%20Cochrane%2005.jpg?width=1280",
    imgCaption:"Cerro Tamango, en el sector que la antigua Reserva Nacional Lago Cochrane legó al parque",
    transcript:"Tamango, la antigua reserva del lago Cochrane, ahora dentro del parque. Desde Cochrane subes por un circuito de veinte kilómetros de lengas hasta el Mirador Douglas Tompkins, con el lago entero a tus pies. Sector confiable para huemul, zorros culpeo y el carpintero negro, el grande del bosque. Temprano, en silencio, con binoculares y sin salir del sendero: al atardecer, este mirador es el mejor homenaje.",
    trivia:"¿Sabías que el sendero Los Pumas debe su nombre al depredador tope de estas laderas? El puma ha recorrido históricamente esta zona y aún deja sus señales en el paisaje. Si miras con atención, puedes encontrar huellas, fecas y rasguños en los troncos de lenga. Aprender a leer esos rastros es aprender a ver lo que casi nunca se muestra.",
    tips:"Suma la navegación por el río Cochrane o el lago Cochrane desde el pueblo para completar el avistaje; respeta los cierres invernales (mayo–agosto) del sector." },
  { id:"stop-pnp-jeinimeni-6", order:6, lat:-46.776, lng:-71.66, taxa:"Aves", voiceName:"Charon", durationSeconds:175, stay:70,
    title:"Sector Jeinimeni: Estepa, Flamencos y el Regreso del Ñandú", subtitle:"La estepa del norte del parque: guanacos, flamencos en el lago, zorros y choiques (Rhea pennata)",
    img:"https://commons.wikimedia.org/wiki/Special:FilePath/Jeinimeni%20Lago.jpg?width=1280",
    imgCaption:"Lago Jeinimeni, corazón del sector norte del parque",
    transcript:"Jeinimeni, la antigua reserva del mismo nombre, el sector estepario del norte del parque. Desde el mirador del lago, dos kilómetros, una hora, verás flamencos chilenos y cisnes, mientras los choiques, los ñandúes, corren por la pampa. En 2025, Chile y Argentina translocaron quince choiques silvestres para reforzar la genética de esta población: un hito del rewilding. Amanecer y atardecer, con binoculares, sin salir del sendero, y sin perros: los asilvestrados atacan la fauna.",
    trivia:"¿Sabías que en 2025 se trasladaron choiques entre dos países por razones de conservación? Fue la primera captura y traslado binacional de fauna silvestre entre un país latinoamericano y otro con ese fin. Los choiques viajaron para reforzar las poblaciones del parque y darles un futuro más seguro. Es un ejemplo de cómo la ciencia y la cooperación pueden trabajar juntas.",
    tips:"El sector cuenta con senderismo fácil (Mirador 2 km, Costanera 11,4 km) y la travesía de 3 a 4 días hacia el Valle Chacabuco por el Valle Avilés. Respeta el aviso sanitario de influenza aviar: no toques aves muertas ni enfermas." },
  { id:"stop-pnp-protocolo-7", order:7, lat:-47.108, lng:-72.383, taxa:"Mammalia", voiceName:"Puck", durationSeconds:190, stay:25,
    title:"Protocolo de Avistamiento Responsable: Cómo Observar sin Interferir", subtitle:"Las reglas del parque y la conducta ante un puma: distancia, silencio y respeto",
    img:"https://commons.wikimedia.org/wiki/Special:FilePath/Torres%20del%20Paine%20puma%20JF2.jpg?width=1280",
    imgCaption:"Puma (Puma concolor) en la estepa patagónica: el protocolo dice distancia, calma y retroceso lento",
    transcript:"El protocolo del Parque Nacional Patagonia para avistar sin interferir. Uno: distancia, mínimo diez metros y más de treinta o cincuenta para huemul y puma. Dos: silencio, sin perseguir y sin tocar crías. Tres: sin alimento, sin flash, binoculares y teleobjetivo. Cuatro: solo por senderos habilitados, con cupos y cierres de mayo a agosto. Cinco: sin perros. Seis: ante un puma, nunca corras; retrocede lento, agrúpate, hazte grande y avisa a guardaparques. Si hay influenza aviar, no toques aves. Tus avistamientos cuentan: repórtalos y sé parte del monitoreo del parque.",
    trivia:"¿Sabías que el programa de monitoreo de pumas del parque comenzó en 2008? Nació con el apoyo de National Geographic y la Universidad de California en Davis, y con los años se ha convertido en uno de los estudios de largo plazo más importantes de Sudamérica. Gracias a él se ha aprendido muchísimo sobre la vida de estos felinos. La observación paciente también es una forma de proteger.",
    tips:"Descarga la «Guía de campo | Parque Nacional Patagonia» incluida en esta ruta (Fundación Rewilding Chile) y lleva tus avistamientos a las casetas CONAF: participas del monitoreo de huemules, guanacos y pumas." }
];

const ANIMALS = [
  { key:"guanaco", name:"Guanaco", sci:"Lama guanicoe", emoji:"🦙", stop:2, hopMs:130, hit:0.92, bonus:1, lives:3, desc:"El más abundante de la estepa. Salta normal." },
  { key:"huemul", name:"Huemul", sci:"Hippocamelus bisulcus", emoji:"🦌", stop:3, hopMs:190, hit:0.95, bonus:1, lives:4, desc:"Lento y tímido, pero con 1 vida extra. Ciervo del escudo." },
  { key:"choique", name:"Choique", sci:"Rhea pennata", emoji:"🐦", stop:5, hopMs:95, hit:0.72, bonus:1, lives:3, desc:"Ñandú veloz: salta rapidísimo y es esquivo." },
  { key:"zorro", name:"Zorro culpeo", sci:"Lycalopex culpaeus", emoji:"🦊", stop:4, hopMs:125, hit:0.85, bonus:1, lives:3, desc:"Astuto y liviano. Se cuela por todas partes." },
  { key:"puma", name:"Puma", sci:"Puma concolor", emoji:"🐆", stop:6, hopMs:115, hit:0.97, bonus:2, lives:3, desc:"El depredador tope: sus cruces valen doble." }
];

// ---------- Canvas / grilla ----------
const cv=document.getElementById("game"), ctx=cv.getContext("2d");
const COLS=9, ROWS=9;
const CELL_W=cv.width/COLS, CELL_H=cv.height/ROWS;
// filas (0 arriba → 8 abajo): 0 meta, 1 río (troncos →), 2 carretera ←, 3 carretera →, 4 platina, 5 carretera →, 6 carretera ←, 7 pasto sur, 8 inicio
const ROAD_ROWS={2:{dir:-1,speed:120},3:{dir:1,speed:95},5:{dir:1,speed:105},6:{dir:-1,speed:140}};
const RIVER_ROW=1, MEDIAN_ROW=4, GOAL_ROW=0, START_ROW=8;
function cellCenter(r,c){ return {x:c*CELL_W+CELL_W/2, y:r*CELL_H+CELL_H/2}; }
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
// (mulberry32 corregido abajo si hace falta: se usa versión estándar)
function rngSeed(seed){ let a=seed; return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }

// ---------- Estado ----------
const G={
  started:false, won:false, wonOverlay:false, paused:false,
  animal:ANIMALS[0], lives:3, score:0, crossings:0, crossedAnimals:new Set(),
  row:START_ROW, col:4, px:0, py:0, face:1, hop:null, queued:null,
  invuln:0, elapsed:0, furthest:START_ROW,
  vehicles:{}, logs:[], obstacles:new Set(), seed:7, slowedToastDone:false,
  currentStop:2, heard:new Set(), sound:true
};
G.px=cellCenter(G.row,G.col).x; G.py=cellCenter(G.row,G.col).y;
function trafficMult(){ return Math.min(2.2, 1 + G.crossings*0.09); }
function makeVehicles(){
  const rng=rngSeed(1000+G.crossings*37);
  G.vehicles={};
  const types=[{t:"auto",w:64},{t:"camioneta",w:84},{t:"bus",w:118},{t:"camion",w:132}];
  for (const [rowStr,cfg] of Object.entries(ROAD_ROWS)){
    const row=+rowStr, list=[];
    let x=-160-rng()*180;
    while (x<cv.width+220){
      const tp=types[Math.floor(rng()*types.length)];
      list.push({x, w:tp.w, type:tp.t, color:["#c0392b","#2471a3","#f39c12","#ecf0f1","#7d3c98","#2e86c1"][Math.floor(rng()*6)]});
      x += tp.w + 170 + rng()*240;
    }
    G.vehicles[row]=list;
  }
  G.logs=[];
  let lx=-120;
  while (lx<cv.width+200){ const w=110+Math.random()*90; G.logs.push({x:lx,w}); lx+=w+150+Math.random()*160; }
}
function makeObstacles(){
  const rng=rngSeed(500+G.crossings*91+G.seed);
  G.obstacles=new Set();
  for (const row of [0,4,7,8]){
    const n = row===0?2:2;
    let placed=0, guard=0;
    while (placed<n && guard++<40){
      const c=Math.floor(rng()*COLS);
      if ((row===START_ROW || row===7) && c===4) continue;
      const k=row+","+c;
      if (G.obstacles.has(k)) continue;
      G.obstacles.add(k); placed++;
    }
  }
}
function resetCrossing(){
  G.row=START_ROW; G.col=4;
  const c=cellCenter(G.row,G.col); G.px=c.x; G.py=c.y;
  G.hop=null; G.queued=null; G.furthest=START_ROW; G.invuln=Math.max(G.invuln,0.8);
  makeObstacles();
}
function postMsg(event, extra={}){
  try{ window.parent.postMessage({type:"lento-fauna-game", event, ...extra}, "*"); }catch(e){}
}
function fmtTime(s){ const m=Math.floor(s/60), ss=Math.floor(s%60); return m+":"+String(ss).padStart(2,"0"); }
function addScore(n){ G.score+=n; document.getElementById("hudScore").textContent=G.score; }
let toastT=null;
function toast(msg){
  const el=document.getElementById("toast");
  el.innerHTML=msg; el.classList.add("show");
  clearTimeout(toastT); toastT=setTimeout(()=>el.classList.remove("show"),3400);
}
function refreshHUD(){
  document.getElementById("hudLives").textContent=G.lives;
  document.getElementById("hudCross").textContent=G.crossings;
  document.getElementById("hudAnimal").textContent=G.animal.emoji+" "+G.animal.name;
  document.getElementById("hudStops").textContent=G.heard.size+" / 7";
  renderObjectives(); renderAnimals();
}

// ---------- Audio blips + voz ----------
let audioCtx=null;
function blip(f,dur=0.1,type="sine",g=0.045){
  if(!G.sound) return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    const o=audioCtx.createOscillator(), gn=audioCtx.createGain();
    o.type=type; o.frequency.value=f;
    gn.gain.setValueAtTime(g,audioCtx.currentTime);
    gn.gain.exponentialRampToValueAtTime(0.0001,audioCtx.currentTime+dur);
    o.connect(gn).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime+dur);
  }catch(e){}
}
let ttsTimer=null, ttsPlaying=false, ttsPaused=false, currentUtter=null, ttsPrimed=false;
function pickVoice(){
  const vs=window.speechSynthesis?speechSynthesis.getVoices():[];
  return vs.find(v=>/es[-_]cl/i.test(v.lang))||vs.find(v=>/^es/i.test(v.lang))||null;
}
if (window.speechSynthesis) speechSynthesis.onvoiceschanged=()=>{};
function primeSpeech(){
  if (ttsPrimed || !("speechSynthesis" in window)) return;
  try{ const pu=new SpeechSynthesisUtterance(" "); pu.volume=0; pu.rate=2; speechSynthesis.speak(pu); ttsPrimed=true; }catch(e){}
}
function showSpeechFallback(){
  const w=document.getElementById("stopExternalWrap");
  if (w) w.style.display="block";
  toast("🔇 Tu navegador bloqueó la voz en esta ventana. Ábrela en la audioguía original 👇");
}
function speakStop(stop){
  if (!("speechSynthesis" in window)){ toast("Este navegador no tiene síntesis de voz; lee el guión en el panel."); showSpeechFallback(); return; }
  primeSpeech();
  if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(stop.transcript);
  u.lang="es-CL";
  const v=pickVoice(); if (v) u.voice=v;
  u.rate=1.02; u.pitch=1.0;
  currentUtter=u; ttsPlaying=true; ttsPaused=false;
  let uStarted=false;
  const t0=Date.now(), prog=document.getElementById("audioProg");
  clearInterval(ttsTimer);
  ttsTimer=setInterval(()=>{
    if (ttsPaused) return;
    prog.style.width=Math.min(100,(Date.now()-t0)/1000/stop.durationSeconds*100)+"%";
  },250);
  u.onstart=()=>{ uStarted=true; };
  u.onend=()=>{ if (currentUtter===u) finishUtterance(stop,true); };
  u.onerror=(e)=>{
    if (currentUtter!==u) return;
    finishUtterance(stop,false);
    if (!e || !e.error || (e.error!=="interrupted" && e.error!=="canceled")) showSpeechFallback();
  };
  speechSynthesis.speak(u);
  setAudioUI("playing");
  document.getElementById("audioMeta").textContent=`Voz IA: ${stop.voiceName} (original) · ${stop.durationSeconds}s`;
  blip(660,0.1);
  setTimeout(()=>{
    if (currentUtter!==u || !ttsPlaying || uStarted) return;
    if (!speechSynthesis.speaking && !speechSynthesis.pending){ stopSpeech(); showSpeechFallback(); }
  },2500);
}
function finishUtterance(stop, completed){
  clearInterval(ttsTimer); ttsPlaying=false; ttsPaused=false;
  document.getElementById("audioProg").style.width=completed?"100%":"0%";
  setAudioUI("idle");
  if (completed && !G.heard.has(stop.order)){
    G.heard.add(stop.order); addScore(30);
    toast(`🎧 Parada ${stop.order} escuchada · +30 pts`);
    postMsg("audioguide-stop-heard",{stopId:stop.id, order:stop.order, score:G.score});
    renderStopsChips(); renderObjectives(); refreshHUD();
  }
}
function pauseSpeech(){
  if(!ttsPlaying) return;
  if(ttsPaused){ speechSynthesis.resume(); ttsPaused=false; document.getElementById("btnPauseStop").textContent="⏸ Pausa"; }
  else { speechSynthesis.pause(); ttsPaused=true; document.getElementById("btnPauseStop").textContent="▶ Sigue"; }
}
function stopSpeech(){
  if (window.speechSynthesis) speechSynthesis.cancel();
  clearInterval(ttsTimer); ttsPlaying=false; ttsPaused=false;
  document.getElementById("audioProg").style.width="0%";
  setAudioUI("idle");
}
function setAudioUI(state){
  document.getElementById("btnPauseStop").disabled=state!=="playing";
  document.getElementById("btnStopStop").disabled=state!=="playing";
  const play=document.getElementById("btnPlayStop");
  play.textContent=state==="playing"?"▶ Escuchar de nuevo":"▶ Escuchar parada";
  if (state==="playing") play.classList.remove("pulse");
}

// ---------- Movimiento (saltos estilo Crossy) ----------
function tryHop(dir){
  if (!G.started || G.wonOverlay || G.paused) return;
  primeSpeech();
  if (G.hop){ G.queued=dir; return; }
  let nr=G.row, nc=G.col;
  if (dir==="up") nr--;
  else if (dir==="down") nr++;
  else if (dir==="left") nc--;
  else if (dir==="right") nc++;
  if (nc<0||nc>=COLS||nr<0||nr>=ROWS) return;
  if (G.obstacles.has(nr+","+nc)){ blip(180,0.08,"square",0.04); return; }
  if (dir==="left") G.face=-1;
  if (dir==="right") G.face=1;
  const from=cellCenter(G.row,G.col);
  G.hop={fromRow:G.row, fromCol:G.col, toRow:nr, toCol:nc, fx:G.px, fy:G.py, t:0, dur:G.animal.hopMs/1000};
  G.row=nr; G.col=nc;
  blip(520,0.06,"sine",0.03);
}
function landHop(){
  const destRow=G.hop.toRow;
  G.hop=null;
  if (destRow<G.furthest){ G.furthest=destRow; addScore(10); }
  if (destRow===GOAL_ROW) completeCrossing();
  if (G.queued){ const q=G.queued; G.queued=null; tryHop(q); }
}
function completeCrossing(){
  const key=G.animal.key;
  const firstTime=!G.crossedAnimals.has(key);
  G.crossedAnimals.add(key);
  G.crossings++;
  const pts=100*G.animal.bonus;
  addScore(pts);
  [523,659,784,1046].forEach((f,i)=>setTimeout(()=>blip(f,0.15,"triangle",0.05),i*85));
  toast(`🏁 ¡${G.animal.name} cruzó sano y salvo! +${pts} pts`);
  postMsg("crossing-complete",{animal:key, crossings:G.crossings, score:G.score, firstWithAnimal:firstTime});
  makeVehicles();
  resetCrossing();
  refreshHUD();
  if (G.crossedAnimals.size>=ANIMALS.length && !G.won){
    setTimeout(winGame, 650);
  }
}
function loseLife(why){
  if (G.invuln>0 || G.hop) { /* durante salto también puede golpear: se permite */ }
  G.lives--;
  refreshHUD();
  blip(220,0.25,"sawtooth",0.06);
  if (G.lives<=0){
    gameOver(why);
    return;
  }
  toast(`💥 ${why} Te quedan ${G.lives} vida(s).`);
  postMsg("hit",{animal:G.animal.key, lives:G.lives, why});
  resetCrossing();
  G.invuln=1.4;
}
function gameOver(why){
  G.wonOverlay=true;
  stopSpeech();
  document.getElementById("deadStats").innerHTML =
    `⭐ ${G.score} pts · 🏁 ${G.crossings} cruces · 🎧 ${G.heard.size}/7 paradas · ⏱ ${fmtTime(G.elapsed)}`;
  document.getElementById("ovDead").hidden=false;
  toast(why);
  postMsg("game-over",{score:G.score, crossings:G.crossings});
}
function winGame(){
  if (G.won) return;
  G.won=true; G.wonOverlay=true;
  [523,659,784,1046,1318].forEach((f,i)=>setTimeout(()=>blip(f,0.22,"triangle",0.06),i*110));
  document.getElementById("winStats").innerHTML =
    `⭐ <b style="color:#ffe9a8">${G.score} pts</b> · 🏁 ${G.crossings} cruces<br>`+
    `❤️ ${G.lives} vidas · 🎧 ${G.heard.size}/7 paradas escuchadas · ⏱ ${fmtTime(G.elapsed)}`;
  document.getElementById("ovWin").hidden=false;
  postMsg("win",{score:G.score, crossings:G.crossings, animalsCrossed:[...G.crossedAnimals], stopsHeard:G.heard.size, timeSeconds:Math.round(G.elapsed)});
}

// ---------- Simulación ----------
function vehicleSpeedFactor(){
  // en la platina central, los conductores frenan por la fauna
  return (G.row===MEDIAN_ROW && !G.hop) ? 0.55 : 1;
}
function updateSim(dt){
  const mult=trafficMult()*vehicleSpeedFactor();
  for (const [rowStr,list] of Object.entries(G.vehicles)){
    const cfg=ROAD_ROWS[+rowStr];
    for (const v of list){
      v.x += cfg.dir * cfg.speed * mult * dt;
      if (cfg.dir>0 && v.x>cv.width+180) v.x=-220-Math.random()*120;
      if (cfg.dir<0 && v.x<-220) v.x=cv.width+180+Math.random()*120;
    }
  }
  // troncos del río (hacia la derecha)
  for (const lg of G.logs){
    lg.x += 95*dt;
    if (lg.x>cv.width+60) lg.x=-lg.w-Math.random()*160;
  }
  // salto en curso
  if (G.hop){
    G.hop.t+=dt;
    const k=Math.min(1, G.hop.t/G.hop.dur);
    const tc=cellCenter(G.hop.toRow,G.hop.toCol);
    G.px=G.hop.fx+(tc.x-G.hop.fx)*k;
    G.py=G.hop.fy+(tc.y-G.hop.fy)*k;
    if (k>=1){ G.px=tc.x; G.py=tc.y; landHop(); }
  } else if (G.row===RIVER_ROW){
    // sobre un tronco: te lleva la corriente
    const lg=G.logs.find(l=>G.px>=l.x && G.px<=l.x+l.w);
    if (lg){
      G.px += 95*dt;
    }
    if (G.px>cv.width+24 || G.px<-24){
      G.px=Math.max(10,Math.min(cv.width-10,G.px));
    }
  } else {
    const c=cellCenter(G.row,G.col);
    G.px+=(c.x-G.px)*Math.min(1,dt*18);
    G.py+=(c.y-G.py)*Math.min(1,dt*18);
  }
  if (G.invuln>0) G.invuln-=dt;
  // colisiones con vehículos
  if (G.invuln<=0 && ROAD_ROWS[G.row]){
    const hw=CELL_W*0.5*G.animal.hit*0.82, hh=CELL_H*0.30*G.animal.hit;
    const laneY=G.row*CELL_H+CELL_H/2;
    for (const v of (G.vehicles[G.row]||[])){
      const vx0=v.x, vx1=v.x+v.w;
      if (G.px+hw>vx0 && G.px-hw<vx1 && Math.abs(G.py-laneY)<CELL_H/2){
        loseLife("Un vehículo te rozó en la carretera.");
        break;
      }
    }
  }
  // río: pisar agua sin tronco
  if (G.row===RIVER_ROW && !G.hop && G.invuln<=0){
    const onLog=G.logs.some(l=>G.px>=l.x-8 && G.px<=l.x+l.w+8);
    if (!onLog) loseLife("¡Al agua! El río Baker no perdona.");
  }
  if (G.row===MEDIAN_ROW && !G.slowedToastDone){
    G.slowedToastDone=true;
    toast("🚗🐾 Los conductores frenan por la fauna en la platina…");
  }
  cv.dataset.row=G.row;
}

// ---------- Dibujo ----------
function drawLane(row, y){
  const h=CELL_H;
  if (row===GOAL_ROW || row===7 || row===START_ROW || row===MEDIAN_ROW){
    const grad=ctx.createLinearGradient(0,y,0,y+h);
    if (row===GOAL_ROW){ grad.addColorStop(0,"#2e7d4f"); grad.addColorStop(1,"#1d5c36"); }
    else if (row===MEDIAN_ROW){ grad.addColorStop(0,"#7a8b4f"); grad.addColorStop(1,"#6d7f45"); }
    else { grad.addColorStop(0,"#2b7a45"); grad.addColorStop(1,"#226638"); }
    ctx.fillStyle=grad; ctx.fillRect(0,y,cv.width,h);
    // pasto punteado
    ctx.fillStyle="rgba(255,255,255,.10)";
    for (let i=0;i<26;i++){
      const px=((i*97+row*57)%cv.width), py=y+((i*53+row*29)%Math.floor(h));
      ctx.fillRect(px,py,4,2);
    }
  } else if (row===RIVER_ROW){
    ctx.fillStyle="#1d6fa8"; ctx.fillRect(0,y,cv.width,h);
    ctx.strokeStyle="rgba(180,225,250,.55)"; ctx.lineWidth=2;
    for (let i=0;i<5;i++){
      const yy=y+10+i*13;
      ctx.beginPath();
      for (let x=0;x<=cv.width;x+=40) ctx.lineTo(x, yy+Math.sin(x/55+i*1.7+Date.now()/900)*3);
      ctx.stroke();
    }
    ctx.fillStyle="rgba(220,245,255,.9)"; ctx.font="bold 11px sans-serif"; ctx.textAlign="left";
    ctx.fillText("RÍO BAKER — cruza sobre los troncos", 10, y+16);
  } else {
    // carretera
    ctx.fillStyle="#3c4048"; ctx.fillRect(0,y,cv.width,h);
    ctx.fillStyle="#454a54"; ctx.fillRect(0,y,cv.width,3);
    ctx.fillStyle="#f5d76e";
    for (let x=6;x<cv.width;x+=52) ctx.fillRect(x, y+h/2-2, 30, 4);
    ctx.fillStyle="rgba(255,255,255,.85)"; ctx.fillRect(0,y+h-4,cv.width,4);
  }
}
function drawVehicle(v, y, dir){
  ctx.save(); ctx.translate(v.x+v.w/2, y); ctx.scale(dir,1);
  const w=v.w, h=30;
  ctx.fillStyle="rgba(0,0,0,.28)";
  ctx.beginPath(); ctx.ellipse(0,h/2+4,w/2,6,0,0,6.29); ctx.fill();
  ctx.fillStyle=v.color;
  ctx.beginPath(); ctx.roundRect(-w/2,-h/2,w,h,7); ctx.fill();
  if (v.type==="bus"){
    ctx.fillStyle="#dfe6ea";
    for (let i=0;i<5;i++) ctx.fillRect(-w/2+8+i*(w-16)/5, -h/2+4, (w-16)/5-4, 10);
  } else if (v.type==="camion"){
    ctx.fillStyle="#e8e8e8"; ctx.fillRect(-w/2,-h/2+2,w*0.62,h-4);
    ctx.fillStyle=v.color; ctx.fillRect(w*0.12,-h/2+2,w*0.38,h-4);
    ctx.fillStyle="#9fd8f0"; ctx.fillRect(w*0.2,-h/2+5,w*0.2,9);
  } else if (v.type==="camioneta"){
    ctx.fillStyle="#9fd8f0"; ctx.fillRect(-w*0.08,-h/2+3,w*0.3,10);
    ctx.fillStyle="rgba(0,0,0,.25)"; ctx.fillRect(-w/2+3,-h/2+3,w*0.36,10);
  } else {
    ctx.fillStyle="#9fd8f0"; ctx.fillRect(-w*0.18,-h/2+3,w*0.34,10);
  }
  ctx.fillStyle="#111";
  ctx.beginPath(); ctx.arc(-w/2+13,h/2-1,6,0,6.29); ctx.arc(w/2-13,h/2-1,6,0,6.29); ctx.fill();
  ctx.restore();
}
function drawSign(x,y,text,sub){
  ctx.save(); ctx.translate(x,y);
  ctx.fillStyle="#6b4429"; ctx.fillRect(-3,-16,6,22);
  ctx.fillStyle="#14532d"; ctx.beginPath(); ctx.roundRect(-60,-34,120,26,6); ctx.fill();
  ctx.strokeStyle="#ffe9a8"; ctx.lineWidth=1.5; ctx.stroke();
  ctx.fillStyle="#ffe9a8"; ctx.font="bold 9px sans-serif"; ctx.textAlign="center";
  ctx.fillText(text,0,-21);
  ctx.fillStyle="#c9f7dd"; ctx.font="8px sans-serif";
  if(sub) ctx.fillText(sub,0,-11);
  ctx.restore();
}
function drawTree(x,y,s){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  ctx.fillStyle="#5b3a24"; ctx.fillRect(-3,-8,6,10);
  ctx.fillStyle="#1e7a3c"; ctx.beginPath(); ctx.arc(0,-16,12,0,6.29); ctx.fill();
  ctx.fillStyle="#2fa84f"; ctx.beginPath(); ctx.arc(-4,-20,8,0,6.29); ctx.fill();
  ctx.restore();
}
function drawLog(lg,y){
  ctx.fillStyle="#7a5230";
  ctx.beginPath(); ctx.roundRect(lg.x,y-9,lg.w,18,9); ctx.fill();
  ctx.strokeStyle="#5e3d22"; ctx.lineWidth=2;
  ctx.beginPath(); ctx.moveTo(lg.x+8,y); ctx.lineTo(lg.x+lg.w-8,y); ctx.stroke();
  ctx.fillStyle="#a9744a";
  ctx.beginPath(); ctx.arc(lg.x+9,y,6,0,6.29); ctx.arc(lg.x+lg.w-9,y,6,0,6.29); ctx.fill();
}
function drawAnimal(px,py){
  const a=G.animal;
  const squash = G.hop? 1+Math.sin(Math.min(1,G.hop.t/G.hop.dur)*Math.PI)*0.18 : 1;
  const blink = G.invuln>0 && Math.floor(Date.now()/140)%2===0;
  ctx.save(); ctx.translate(px,py+8); ctx.scale(G.face*squash, 2-squash>0?1/Math.sqrt(squash):1);
  if (blink) ctx.globalAlpha=0.35;
  ctx.fillStyle="rgba(0,0,0,.3)";
  ctx.beginPath(); ctx.ellipse(0,13,17,6,0,0,6.29); ctx.fill();
  const legSwing = G.hop? Math.sin(G.hop.t*22)*6 : 0;
  ctx.strokeStyle="#4a3520"; ctx.lineWidth=3.4; ctx.lineCap="round";
  const leg=(x1,y1,x2,y2)=>{ ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); };
  if (a.key==="guanaco" || a.key==="huemul"){
    const bodyC = a.key==="guanaco"? "#c9a06b":"#8a6a4a";
    const belly = a.key==="guanaco"? "#efe3cd":"#d8c3a5";
    ctx.strokeStyle=bodyC;
    leg(-12,4,-14+legSwing,14); leg(-7,4,-6-legSwing,14); leg(11,4,13-legSwing,14); leg(16,4,15+legSwing,14);
    ctx.fillStyle=bodyC; ctx.beginPath(); ctx.roundRect(-19,-13,38,19,9); ctx.fill();
    ctx.fillStyle=belly; ctx.beginPath(); ctx.roundRect(-14,-3,28,9,5); ctx.fill();
    ctx.strokeStyle=bodyC; ctx.lineWidth=7;
    ctx.beginPath(); ctx.moveTo(16,-8); ctx.lineTo(23,-26); ctx.stroke();
    ctx.fillStyle=bodyC; ctx.beginPath(); ctx.ellipse(27,-29,8,5.2,-0.3,0,6.29); ctx.fill();
    ctx.fillStyle="#2b1c10"; ctx.beginPath(); ctx.arc(30,-30,1.8,0,6.29); ctx.fill();
    ctx.strokeStyle="#5b4429"; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(23,-33); ctx.lineTo(20,-40); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(25,-34); ctx.lineTo(27,-41); ctx.stroke();
    if (a.key==="huemul"){
      ctx.strokeStyle="#6e5638"; ctx.lineWidth=2.4;
      ctx.beginPath(); ctx.moveTo(24,-34); ctx.lineTo(19,-44); ctx.lineTo(15,-42); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(24,-34); ctx.lineTo(22,-45); ctx.lineTo(26,-47); ctx.stroke();
      ctx.fillStyle="#efe6d8"; ctx.beginPath(); ctx.ellipse(-17,-6,6,7,0.4,0,6.29); ctx.fill();
    } else {
      ctx.fillStyle=bodyC;
      ctx.beginPath(); ctx.moveTo(20,-36); ctx.lineTo(23,-43); ctx.lineTo(26,-36); ctx.closePath(); ctx.fill();
    }
  } else if (a.key==="choique"){
    ctx.strokeStyle="#8a949c";
    leg(-8,3,-11+legSwing*1.6,15); leg(-3,3,-1-legSwing*1.6,15); leg(9,3,12-legSwing*1.6,15); leg(14,3,16+legSwing*1.6,15);
    ctx.fillStyle="#9aa3a8"; ctx.beginPath(); ctx.ellipse(0,-9,19,12,0,0,6.29); ctx.fill();
    ctx.fillStyle="#c3ccd1"; ctx.beginPath(); ctx.ellipse(-3,-12,12,7,-0.2,0,6.29); ctx.fill();
    ctx.strokeStyle="#9aa3a8"; ctx.lineWidth=6;
    ctx.beginPath(); ctx.moveTo(15,-14); ctx.lineTo(24,-27); ctx.stroke();
    ctx.fillStyle="#88929a"; ctx.beginPath(); ctx.ellipse(28,-30,7.5,4.6,-0.3,0,6.29); ctx.fill();
    ctx.fillStyle="#8a949c"; ctx.beginPath(); ctx.ellipse(-16,-10,9,5,0.5,0,6.29); ctx.fill();
  } else if (a.key==="zorro"){
    ctx.strokeStyle="#b25a24";
    leg(-11,4,-13+legSwing,13); leg(-6,4,-5-legSwing,13); leg(10,4,12-legSwing,13); leg(15,4,14+legSwing,13);
    ctx.fillStyle="#d97b36"; ctx.beginPath(); ctx.roundRect(-18,-12,36,17,8); ctx.fill();
    ctx.fillStyle="#f5e0c8"; ctx.beginPath(); ctx.roundRect(-10,-2,24,8,4); ctx.fill();
    ctx.fillStyle="#d97b36";
    ctx.beginPath(); ctx.moveTo(14,-14); ctx.lineTo(24,-10); ctx.lineTo(15,-5); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#2b1c10"; ctx.beginPath(); ctx.arc(16,-9,2,0,6.29); ctx.fill();
    ctx.beginPath(); ctx.moveTo(12,-15); ctx.lineTo(15,-23); ctx.lineTo(19,-15); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#e8893a"; ctx.beginPath(); ctx.ellipse(-24,-4,13,6.5,0.5,0,6.29); ctx.fill();
    ctx.fillStyle="#fff"; ctx.beginPath(); ctx.ellipse(-33,-1,5.5,4,0.5,0,6.29); ctx.fill();
  } else { // puma
    ctx.strokeStyle="#a8743c";
    leg(-13,4,-15+legSwing,14); leg(-7,4,-6-legSwing,14); leg(11,4,13-legSwing,14); leg(17,4,16+legSwing,14);
    ctx.fillStyle="#c08a4e"; ctx.beginPath(); ctx.roundRect(-21,-14,42,20,10); ctx.fill();
    ctx.fillStyle="#e3c9a2"; ctx.beginPath(); ctx.roundRect(-12,-3,30,9,5); ctx.fill();
    ctx.fillStyle="#c08a4e"; ctx.beginPath(); ctx.arc(22,-11,9,0,6.29); ctx.fill();
    ctx.fillStyle="#2b1c10"; ctx.beginPath(); ctx.arc(25,-12,1.9,0,6.29); ctx.fill();
    ctx.beginPath(); ctx.arc(18,-19,4.2,0,6.29); ctx.arc(26,-19,4.2,0,6.29); ctx.fill();
    ctx.strokeStyle="#c08a4e"; ctx.lineWidth=3.5;
    ctx.beginPath(); ctx.moveTo(-20,-6); ctx.quadraticCurveTo(-32,-14,-29,-24); ctx.stroke();
  }
  ctx.restore();
  if (blink) ctx.globalAlpha=1;
}
function render(){
  ctx.clearRect(0,0,cv.width,cv.height);
  for (let r=0;r<ROWS;r++) drawLane(r, r*CELL_H);
  // troncos
  for (const lg of G.logs) drawLog(lg, RIVER_ROW*CELL_H+CELL_H/2);
  // obstáculos (árboles/rocas)
  for (const k of G.obstacles){
    const [r,c]=k.split(",").map(Number);
    const ctr=cellCenter(r,c);
    if (r===MEDIAN_ROW){
      ctx.fillStyle="#8a8f96"; ctx.beginPath(); ctx.arc(ctr.x-6,ctr.y+6,11,0,6.29); ctx.fill();
      ctx.fillStyle="#a9aeb5"; ctx.beginPath(); ctx.arc(ctr.x+7,ctr.y+9,8,0,6.29); ctx.fill();
    } else {
      drawTree(ctr.x, ctr.y+12, 1.15);
    }
  }
  // señalética vial
  drawSign(64, START_ROW*CELL_H+CELL_H/2-4, "LENTO POR LA FAUNA", "animales en la vía");
  drawSign(cv.width-58, MEDIAN_ROW*CELL_H+CELL_H/2-4, "LENTO", "respete el cruce");
  if (G.row===MEDIAN_ROW && !G.hop){
    ctx.fillStyle="rgba(232,182,76,.16)"; ctx.fillRect(0,MEDIAN_ROW*CELL_H,cv.width,CELL_H);
  }
  // vehículos
  for (const [rowStr,list] of Object.entries(G.vehicles)){
    const row=+rowStr, y=row*CELL_H+CELL_H/2;
    for (const v of list) drawVehicle(v,y,ROAD_ROWS[row].dir);
  }
  // meta (arco de llegada)
  ctx.fillStyle="rgba(255,233,168,.20)";
  ctx.fillRect(0,0,cv.width,10);
  ctx.fillStyle="#ffe9a8"; ctx.font="bold 12px sans-serif"; ctx.textAlign="center";
  ctx.fillText("▲ SALIDA DEL PARQUE · OTRO LADO DE LA CARRETERA ▲", cv.width/2, 22);
  drawAnimal(G.px,G.py);
}

// ---------- Bucle ----------
let lastTs=0;
function step(ts){
  const dt=Math.min(0.05,(ts-lastTs)/1000||0); lastTs=ts;
  if (G.started && !G.paused && !G.wonOverlay){
    G.elapsed+=dt;
    document.getElementById("hudTime").textContent=fmtTime(G.elapsed);
    updateSim(dt);
  }
  render();
  requestAnimationFrame(step);
}

// ---------- Entrada ----------
function hopDirFromKeys(e){
  if (e.code==="ArrowUp"||e.code==="KeyW") return "up";
  if (e.code==="ArrowDown"||e.code==="KeyS") return "down";
  if (e.code==="ArrowLeft"||e.code==="KeyA") return "left";
  if (e.code==="ArrowRight"||e.code==="KeyD") return "right";
  return null;
}
window.addEventListener("keydown", e=>{
  const tag=(document.activeElement&&document.activeElement.tagName)||"";
  const onButton=tag==="BUTTON"||tag==="A"||tag==="INPUT";
  const dir=hopDirFromKeys(e);
  if (dir && !onButton){ e.preventDefault(); tryHop(dir); }
  if (e.code==="Space" && !onButton){
    e.preventDefault();
    if (ttsPlaying) pauseSpeech(); else speakStop(STOPS[G.currentStop]);
  }
});
document.querySelectorAll(".dpad button[data-dir]").forEach(b=>{
  b.addEventListener("pointerdown", e=>{
    e.preventDefault();
    try{ b.setPointerCapture(e.pointerId); }catch(err){}
    tryHop(b.dataset.dir);
  });
});
document.querySelector(".dpad").addEventListener("contextmenu", e=>e.preventDefault());
// swipe en el lienzo + tap a celda vecina
let swipe=null;
cv.addEventListener("pointerdown", e=>{
  primeSpeech();
  swipe={id:e.pointerId, x:e.clientX, y:e.clientY, t:performance.now()};
  try{ cv.setPointerCapture(e.pointerId); }catch(err){}
});
cv.addEventListener("pointerup", e=>{
  if (!swipe || e.pointerId!==swipe.id) return;
  const dx=e.clientX-swipe.x, dy=e.clientY-swipe.y, dt=performance.now()-swipe.t;
  swipe=null;
  const dist=Math.hypot(dx,dy);
  if (dist>26){
    const dir=Math.abs(dx)>Math.abs(dy)? (dx>0?"right":"left") : (dy<0?"up":"down");
    tryHop(dir);
    return;
  }
  if (dt<350){
    // tap: convertir a celda y saltar si es vecina
    const r=cv.getBoundingClientRect();
    const wx=(e.clientX-r.left)*cv.width/r.width, wy=(e.clientY-r.top)*cv.height/r.height;
    const c=Math.floor(wx/CELL_W), rw=Math.floor(wy/CELL_H);
    if (rw===G.row-1 && c===G.col) tryHop("up");
    else if (rw===G.row+1 && c===G.col) tryHop("down");
    else if (c===G.col-1 && rw===G.row) tryHop("left");
    else if (c===G.col+1 && rw===G.row) tryHop("right");
  }
});
cv.addEventListener("pointercancel", ()=>{ swipe=null; });

// ---------- Paneles ----------
function setCurrentStop(idx, announce=true){
  const s=STOPS[idx]; if(!s) return;
  G.currentStop=idx;
  document.getElementById("stopTitle").textContent=`${["①","②","③","④","⑤","⑥","⑦"][idx]} ${s.title}`;
  document.getElementById("stopSub").textContent=s.subtitle+" · "+s.stay+" min en la parada real";
  document.getElementById("stopTranscript").textContent=s.transcript;
  document.getElementById("stopTrivia").textContent="💡 "+s.trivia;
  document.getElementById("stopTips").textContent="🥾 "+s.tips;
  const img=document.getElementById("stopImg");
  img.src=s.img; img.alt=s.imgCaption; img.style.display="block";
  img.onerror=()=>{img.style.display="none";};
  document.getElementById("stopBioLink").href=`https://www.inaturalist.org/observations?lat=${s.lat}&lng=${s.lng}&radius=2${s.taxa?`&iconic_taxa=${s.taxa}`:""}`;
  document.getElementById("stopExternalWrap").style.display="none";
  document.getElementById("audioMeta").textContent=`Voz IA original: ${s.voiceName} · ${s.durationSeconds}s`;
  document.getElementById("btnPlayStop").classList.add("pulse");
  renderStopsChips(); renderObjectives();
  if (announce) postMsg("audioguide-stop-enter",{stopId:s.id, order:s.order});
}
function renderStopsChips(){
  const wrap=document.getElementById("stopChips"); wrap.innerHTML="";
  STOPS.forEach((s,i)=>{
    const b=document.createElement("button");
    b.className="stopchip"+(G.currentStop===i?" active":"")+(G.heard.has(s.order)?" heard":"");
    b.textContent=(G.heard.has(s.order)?"✓ ":"")+String(i+1);
    b.title=s.title;
    b.onclick=()=>setCurrentStop(i,true);
    wrap.appendChild(b);
  });
}
function renderAnimals(){
  const wrap=document.getElementById("animals"); wrap.innerHTML="";
  for (const a of ANIMALS){
    const b=document.createElement("button");
    b.className="animalbtn"+(G.animal.key===a.key?" sel":"");
    b.innerHTML=`<span class="em">${a.emoji}</span><span><span class="nm">${a.name}</span><span class="ds">${a.sci} · ${a.desc}</span></span>`+(G.crossedAnimals.has(a.key)?`<span class="done">✓</span>`:"");
    b.onclick=()=>selectAnimal(a.key);
    wrap.appendChild(b);
  }
  document.getElementById("dpadAnimal").textContent=`${G.animal.emoji} ${G.animal.name}`;
}
function selectAnimal(key){
  const a=ANIMALS.find(x=>x.key===key); if(!a) return;
  G.animal=a;
  G.lives=a.lives;
  resetCrossing();
  makeVehicles();
  setCurrentStop(a.stop,false);
  toast(`${a.emoji} Ahora guías al ${a.name.toLowerCase()} (${a.sci}). ${a.desc}`);
  blip(660,0.12,"triangle",0.05);
  refreshHUD();
}
function renderObjectives(){
  const objs=[
    {done:G.crossings>=1, txt:"🏁 Cruza la carretera una vez"},
    {done:G.crossings>=5, txt:"🚗 Sobrevive 5 cruces"},
    {done:G.crossedAnimals.size>=ANIMALS.length, txt:"🏆 Cruza con los 5 animales"},
    {done:G.heard.size>=7, txt:"🎧 Escucha las 7 paradas"},
  ];
  const wrap=document.getElementById("objectives"); wrap.innerHTML="";
  for (const o of objs){
    const d=document.createElement("div");
    d.style.cssText="font-size:13px;line-height:1.5;padding:3px 0;color:"+(o.done?"#8fb89d":"#cfe9d8");
    if (o.done) d.style.textDecoration="line-through";
    d.innerHTML=`<span style="color:${o.done?"#39d98a":"#e8b64c"};font-weight:800;display:inline-block;width:20px">${o.done?"☑":"☐"}</span>${o.txt}`;
    wrap.appendChild(d);
  }
}

// ---------- Controles ----------
document.getElementById("btnPlayStop").addEventListener("click",()=>speakStop(STOPS[G.currentStop]));
document.getElementById("btnPauseStop").addEventListener("click",pauseSpeech);
document.getElementById("btnStopStop").addEventListener("click",stopSpeech);
document.getElementById("btnPause").addEventListener("click",function(){
  G.paused=!G.paused;
  this.textContent=G.paused?"▶":"⏸";
});
document.getElementById("btnSound").addEventListener("click",function(){
  G.sound=!G.sound;
  this.textContent=G.sound?"🔊":"🔇";
  if(!G.sound) stopSpeech();
});
document.getElementById("btnRestart").addEventListener("click",()=>location.reload());
document.getElementById("btnStart").addEventListener("click",()=>{
  G.started=true;
  primeSpeech();
  document.getElementById("ovStart").hidden=true;
  cv.focus({preventScroll:true});
  toast(`🦙 ¡A cruzar! ${G.animal.name} espera en su lado del parque.`);
  blip(523,0.12,"triangle",0.05);
});
document.getElementById("btnKeepPlaying").addEventListener("click",()=>{
  document.getElementById("ovWin").hidden=true; G.wonOverlay=false;
});
document.getElementById("btnPlayAgain").addEventListener("click",()=>location.reload());

if (new URLSearchParams(location.search).get("embed")==="1") document.body.classList.add("embed");

// ---------- Arranque ----------
makeVehicles();
makeObstacles();
renderAnimals(); renderStopsChips(); renderObjectives(); refreshHUD();
setCurrentStop(ANIMALS[0].stop,false);
document.getElementById("btnPlayStop").classList.remove("pulse");
if (new URLSearchParams(location.search).get("embed")==="1") document.getElementById("btnStart")?.click();
requestAnimationFrame(step);
