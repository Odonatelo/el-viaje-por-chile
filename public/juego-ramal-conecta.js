
"use strict";
/* RAMAL CONECTA — gestión ferroviaria estilo Metro Connect sobre la audioguía del Ramal */

const TOUR_URL = "https://www.interpretaciondelpatrimonio.cl/tour/tour-ramal-talca-constitucion-tren-del-vino";
const STOPS = [
  { id:"stop-ramal-talca-partida", order:1, name:"Talca", lat:-35.4272, lng:-71.6652, color:"#f59e0b",
    title:"Partida en Talca: Un Monumento Histórico a Punto de Viajar", subtitle:"La estación de Talca y la historia del ramal que casi se pierde",
    voiceName:"Kore", durationSeconds:190, stay:25,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Subiendo_al_ramal_Talca_Consti.jpg/1280px-Subiendo_al_ramal_Talca_Consti.jpg",
    imgCaption:"Pasajeros subiendo al buscarril en el andén de Talca, el comienzo del viaje",
    transcript:"Frente a la estación de Talca la carretera sigue, pero tú vas a viajar como viajaban los abuelos: en un buscarril que tarda tres horas en alcanzar el mar. El primer tramo se construyó en 1892 y el tren llegó a Constitución hacia 1915, cuando se terminó el puente sobre el Maule. Ochenta y ocho kilómetros de vía que sobrevivieron al cierre de casi todos los ramales del país y que en dos mil veinticuatro fueron declarados Monumento Histórico Nacional. Revisa el horario en el panel y recuerda que son unas dieciocho estaciones y paraderos antes del mar. Sube, elige ventana y deja que la velocidad se convierta en paisaje.",
    trivia:"¿Sabías que el buscarril de este ramal es uno de los últimos en servicio comercial del mundo? Es un Ferrostaal de fabricación alemana, de los años sesenta. En Chile se los conoce cariñosamente como buscarriles, por su forma de andar sobre la vía. Subirse a él es viajar en una pieza viva de la historia ferroviaria.",
    tips:"Revisa el horario del día en el panel de la estación o en www.efe.cl: el ramal tiene salidas por la mañana y el viaje completo dura cerca de tres horas. Los asientos de madera no reservan numeración, así que llega unos veinte minutos antes para elegir ventana." },
  { id:"stop-ramal-corinto-vinedos", order:2, name:"Corinto", lat:-35.3946, lng:-71.7733, color:"#a855f7",
    title:"Corinto: el Secano que se Vuelve Vino", subtitle:"Parronales, viñedos de secano y la Denominación de Origen Maule",
    voiceName:"Charon", durationSeconds:175, stay:20,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/EFE_ADM_255_Corinto.jpg/1280px-EFE_ADM_255_Corinto.jpg",
    imgCaption:"Buscarril detenido en la estación Corinto, en pleno secano vitivinícola del Maule",
    transcript:"Corinto es una de esas paradas en que el tren se detiene en medio del campo. Nada de andén de cemento: tierra, un letrero verde y el secano costero de la Denominación de Origen Maule. Aquí la viña se cultiva a la antigua, sin riego, en parronales y cepas de país que crecen con el sol y el viento. La Ruta del Vino del Maule recorre este paisaje y el tren es el maridaje y el paisaje el plato. En los servicios especiales del Tren del Vino la gente baja en Corinto a caminar entre las cepas centenarias y vuelve al atardecer, cuando las lomas se tiñen de ocre. La experiencia está en la lentitud con que el tren cruza los viñedos, el mismo camino de las carretas cargadas de uva.",
    trivia:"¿Sabías que zonas como Corinto forman parte de la Denominación de Origen Maule? Es una de las regiones vitivinícolas más antiguas de Chile, con siglos de tradición. Allí las cepas de país llevan más de cuatrocientos años dando fruto sin una gota de riego. Es un viñedo que se sostiene solo con la lluvia y la tierra.",
    tips:"Si quieres la experiencia del Tren del Vino (copa, parada y paisaje), consulta las fechas especiales en EFE: no todos los días el servicio incluye el descenso en Corinto. En invierno el secano se vuelve verde y en verano dorado: cada estación cambia el parronal." },
  { id:"stop-ramal-curtiduria", order:3, name:"Curtiduría", lat:-35.3168, lng:-71.8519, color:"#38bdf8",
    title:"Curtiduría y Los Llocos: Paraderos que Huelen a Pueblo", subtitle:"Estaciones menores, palmas chilenas y la vida de la vía",
    voiceName:"Puck", durationSeconds:170, stay:15,
    img:"https://upload.wikimedia.org/wikipedia/commons/7/7f/Coche_Motor_Ferrostaal_01.jpg",
    imgCaption:"El buscarril Ferrostaal azul y blanco, el personaje que recorre el ramal",
    transcript:"Entre Corinto y González Bastías el tren va perdiendo velocidad entre paraderos de pura vida de campo: Curtiduría, Los Llocos, El Peumo, La Palma. Son paradas facultativas: el maquinista frena solo si alguien espera, y el viaje tiene ese aire de complicidad entre el tren y el territorio. Curtiduría se llama así porque aquí se curtían cueros para monturas y aperos que viajaban en vagones de carga. Hoy los muros de adobe, los corrales y las palmas chilenas acompañan la vía, y en cada paradero la gente saluda, conversa del tiempo y entrega el diario. Aquí la experiencia no se diseña: se vive. Baja el vidrio y escucha la lengua del campo.",
    trivia:"¿Sabías que estos paraderos menores pertenecieron a la llamada chica del ferrocarril? Era la red de ramales rurales que a principios del siglo veinte conectaba hasta los fundos más lejanos con la Red Central. Por esos rieles viajaban productos, encargos y personas. Los paraderos que ves son la huella de aquel tiempo.",
    tips:"No todos los trenes paran en todos los paraderos: confirma las paradas facultativas antes de bajar, porque algunas solo funcionan bajo demanda señalizada desde el andén o desde el propio tren." },
  { id:"stop-ramal-bastias-poeta", order:4, name:"González Bastías", lat:-35.2006, lng:-71.9558, color:"#fb7185",
    title:"Estación González Bastías: el Pueblo del Poeta del Secano", subtitle:"Una estación con nombre de poeta: la tierra que cantó la vid y el campo",
    voiceName:"Zephyr", durationSeconds:185, stay:20,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/MH_RamalTalca_Constituci%C3%B3n_-_L%C3%ADnea_Ferrea_en_Gonzalez_Bast%C3%ADas.JPG/1280px-MH_RamalTalca_Constituci%C3%B3n_-_L%C3%ADnea_Ferrea_en_Gonzalez_Bast%C3%ADas.JPG",
    imgCaption:"La línea férrea en González Bastías, el pueblo del poeta del secano",
    transcript:"Esta es la única estación de Chile que honra en su nombre a un poeta. Jorge González Bastías nació en mil ochocientos setenta y nueve cerca de aquí y cantó al secano del Maule, a los viñedos que crecen entre piedras y a los pueblos que quedaron con la vejez feliz de la vida lenta. En su poema La parra escribió que la viña en sus brazos calienta la vejez. El pueblo es fue de adobes, un almacén, el canto del gallo y la huella del tren. Para la interpretación patrimonial, esta parada es una invitación a la relevancia personal de la que hablaba Freeman Tilden: cuando silba el tren, se detiene la memoria de un mundo rural que eligió quedar escrito en verso. Camina el pueblo, lee la placa de la estación y vuelve al paradero cuando oigas el silbato.",
    trivia:"¿Sabías que González Bastías fue un poeta campesino admirado por Pablo Neruda? Neruda lo consideró el último poeta del campo chileno, y sus versos retratan la vida rural con una sensibilidad única. Su obra une la tierra, el trabajo y la palabra. Recordarlo en este ramal es también recordar a quien le cantó.",
    tips:"El tiempo de parada en estas estaciones intermedias suele ser breve: si bajas, ten en cuenta que el tren parte cuando el guarda lo indica y no espera a rezagados." },
  { id:"stop-ramal-chanquin-pichaman", order:5, name:"Pichamán", lat:-35.1489, lng:-72.1045, color:"#34d399",
    title:"Pichamán y el Cruce del Maule: tierra de Río y Bosque", subtitle:"El río que se cruza dos veces y la estación que mira al monte",
    voiceName:"Charon", durationSeconds:165, stay:15,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Estaci%C3%B3n_Toconey_%2830983607773%29.jpg/1280px-Estaci%C3%B3n_Toconey_%2830983607773%29.jpg",
    imgCaption:"La estación Toconey, uno de los edificios patrimoniales más fotografiados del ramal",
    transcript:"Después de González Bastías el tren cruza el río Maule y entra en la porción más salvaje del ramal. Pichamán es un pueblo al borde del agua rodeado de bosque nativo, donde quedó la memoria de los madereos que bajaban troncos hasta la materialización en Constitución. El tren es la única vía que no se corta cuando llueve, y por eso Pichamán espera el buscarril como quien espera una promesa. Toconey, la estación siguiente, tiene una de las fachadas de madera más fotografiadas del ramal. Esta es zona de paisaje puro: sin viñedos ni villorrios, solo el río plateado y el monte. Baja el vidrio, respira y deja que el silencio haga su trabajo.",
    trivia:"¿Sabías que el tramo entre Pichamán y Constitución cruza el río Maule dos veces? A lo largo de ese recorrido, el tren atraviesa uno de los últimos bosques ribereños de la Región del Maule. Ese bosque es refugio de aves como el martín pescador y el chucao. Un viaje en tren y una reserva de vida al mismo tiempo.",
    tips:"En época de lluvias el río Maule sube: el ramal se opera con precaución y puede haber cambios de último minuto. Revisa el estado del servicio antes de viajar." },
  { id:"stop-ramal-maquehua", order:6, name:"Maquehua", lat:-35.2992, lng:-72.4256, color:"#facc15",
    title:"Maquehua: el Último Pueblo Antes del Mar", subtitle:"El campo que se despide y la campiña que desemboca en la costa",
    voiceName:"Kore", durationSeconds:165, stay:15,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Servicio_Talca_-_Constituci%C3%B3n_%2831381164190%29.jpg/1280px-Servicio_Talca_-_Constituci%C3%B3n_%2831381164190%29.jpg",
    imgCaption:"El servicio Talca–Constitución en plena campiña, a pocos kilómetros del mar",
    transcript:"Maquehua es la última estación rural del viaje y un museo viviente de la vida de vía. Aquí el tren no es un visitante de paso, es el cartero, el diario y el repartidor de la vida: cuando silba al llegar, el pueblo sale a saludar. Desde el andén se ve cómo la cordillera de la costa se empina y el valle se angosta; el aire se hace más salado y el monte se mezcla con las dunas. Los buscarriles que corren por esta vía son los últimos de su especie: máquinas simples y robustas que heredaron la técnica alemana de los años sesenta y la ternura del trato chileno. De Maquehua a Constitución quedan pocos minutos y el paisaje se convierte en umbral.",
    trivia:"¿Sabías que a este tren se le llama el más lento del mundo, pero con más fans? Los Ferrostaal podrían alcanzar sesenta kilómetros por hora, pero la vía y los paraderos lo llevan a un trote rural de unos treinta. Esa lentitud no es un defecto: es lo que permite disfrutar del paisaje y del viaje. Por eso el recorrido completo se ha vuelto una metáfora del buen vivir.",
    tips:"En Maquehua conviene asomarse por la ventana del lado derecho del tren en dirección a Constitución: es el mejor ángulo para ver la cordillera de la costa y el valle que se angosta." },
  { id:"stop-ramal-constitucion-arrivo", order:7, name:"Constitución", lat:-35.3333, lng:-72.4144, color:"#60a5fa",
    title:"Llegada a Constitución: el río que se Encuentra con el Pacífico", subtitle:"El puente sobre el Maule, la bahía y el cierre del viaje lento",
    voiceName:"Fenrir", durationSeconds:190, stay:30,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Puente_ferroviario_sobre_el_r%C3%ADo_Maule_en_Constituci%C3%B3n.jpg/1280px-Puente_ferroviario_sobre_el_r%C3%ADo_Maule_en_Constituci%C3%B3n.jpg",
    imgCaption:"El puente ferroviario sobre el río Maule en Constitución, antesala del Pacífico",
    transcript:"El viaje termina en la orilla norte del río Maule, donde el ferrocarril cruza un puente metálico que es la puerta de entrada al Pacífico. Este puente, de comienzos del siglo veinte, es uno de los hitos que se declaran junto con toda la línea. Al acercarte verás la barra del Maule, el arenal, las dunas y, al fondo, las casas de Constitución. Darwin, al pasar por estas costas, describió el asombro de las olas rompiendo la boca del río; tú puedes repetir la experiencia desde el andén. Es el cierre perfecto de una experiencia de escapismo: el viaje dejó de ser un traslado y se convirtió en el destino. Camina hasta el puente, siente el acero y agradece a los que guardaron este tren para que tú lo vivieras.",
    trivia:"¿Sabías que todo el ramal fue declarado Monumento Histórico Nacional? La protección incluye la línea, las estaciones y el propio buscarril. Es una de las pocas veces en que se resguarda al tren, a la vía y a la forma de viajar completa. Así, el patrimonio no es solo un objeto, sino toda una experiencia.",
    tips:"En Constitución puedes almorzar en los restaurantes de la costanera y, si el día acompaña, subir a los miradores de la zona alta para ver la barra del Maule desde el cerro. El regreso a Talca suele tener su última salida en la tarde: confirma el horario al llegar." }
];

// ---------- Proyección del mapa ----------
const cv=document.getElementById("game"), ctx=cv.getContext("2d");
function haversKm(a,b){
  const R=6371, rad=Math.PI/180;
  const dLat=(b.lat-a.lat)*rad, dLng=(b.lng-a.lng)*rad;
  const h=Math.sin(dLat/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dLng/2)**2;
  return 2*R*Math.asin(Math.sqrt(h));
}
const lngs=STOPS.map(s=>s.lng), lats=STOPS.map(s=>s.lat);
const minLng=Math.min(...lngs), maxLng=Math.max(...lngs), minLat=Math.min(...lats), maxLat=Math.max(...lats);
STOPS.forEach((s,i)=>{
  s.x = 95 + (s.lng-minLng)/(maxLng-minLng) * (cv.width-190);
  s.y = 78 + (maxLat-s.lat)/(maxLat-minLat) * (cv.height-170);
  s.km = i===0 ? 0 : STOPS[i-1].km + haversKm(STOPS[i-1], s);
});
const view={s:1, ox:0, oy:0};
let stationScale=1;
function w2s(x,y){ return {x:x*view.s+view.ox, y:y*view.s+view.oy}; }
function s2w(x,y){ return {x:(x-view.ox)/view.s, y:(y-view.oy)/view.s}; }
function clientToWorld(e){
  const r=cv.getBoundingClientRect();
  return s2w((e.clientX-r.left)*cv.width/r.width, (e.clientY-r.top)*cv.height/r.height);
}
function applyZoom(ns, cx, cy){
  const w=s2w(cx===undefined?cv.width/2:cx, cy===undefined?cv.height/2:cy);
  view.s=Math.max(1, Math.min(2.4, ns));
  view.ox = (cx===undefined?cv.width/2:cx) - w.x*view.s;
  view.oy = (cy===undefined?cv.height/2:cy) - w.y*view.s;
  clampView();
}
function clampView(){
  const maxOx=0, maxOy=0;
  view.ox=Math.min(maxOx, Math.max(cv.width-cv.width*view.s, view.ox));
  view.oy=Math.min(maxOy, Math.max(cv.height-cv.height*view.s, view.oy));
  if (view.s===1){ view.ox=0; view.oy=0; }
}

// ---------- Estado ----------
const G={
  started:false, won:false, wonOverlay:false, paused:false, speed:1,
  money:120, score:0, delivered:0, elapsed:0,
  built:[false,false,false,false,false,false], builtCount:0,
  trains:[], passengers:[], floats:[],
  spawnT:5, currentStop:0, visited:new Set([0]), heard:new Set(),
  selected:null, sound:true,
  upg:{trains:0, platforms:0, turbo:0},
  firstArrival6:false
};
const TRAIN_CAP=14, BASE_SPEED=0.5;
function trainSpeed(){ return BASE_SPEED * Math.pow(1.35, G.upg.turbo) * G.speed; }
function patienceMax(){ return 50 + G.upg.platforms*20; }
function stationCap(){ return 5 + G.upg.platforms*2; }
function postMsg(event, extra={}){
  try{ window.parent.postMessage({type:"ramal-conecta-game", event, ...extra}, "*"); }catch(e){}
}
function fmtTime(s){ const m=Math.floor(s/60), ss=Math.floor(s%60); return m+":"+String(ss).padStart(2,"0"); }
function addScore(n){ G.score+=n; document.getElementById("hudScore").textContent=G.score; }
function toast(msg){
  const el=document.getElementById("toast");
  el.innerHTML=msg; el.classList.add("show");
  clearTimeout(toast._t); toast._t=setTimeout(()=>el.classList.remove("show"), 3400);
}
function refreshHUD(){
  document.getElementById("hudMoney").textContent=G.money;
  document.getElementById("hudPass").textContent=G.delivered;
  document.getElementById("hudSeg").textContent=G.builtCount+" / 6";
  document.getElementById("hudStops").textContent=G.heard.size+" / 7";
  renderUpgrades(); renderRoutebar(); renderObjectives();
}

// ---------- Audio blips + voz de la audioguía ----------
let audioCtx=null;
function blip(f,dur=0.12,type="sine",g=0.05){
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

// ---------- Construcción de vía ----------
function tryConnect(a,b){
  if (a===b || a==null || b==null) return;
  const seg=Math.min(a,b);
  if (Math.abs(a-b)!==1){ toast("🚆 El ramal va estación a estación: conecta estaciones vecinas."); blip(220,0.15,"square",0.04); return; }
  if (G.built[seg]){ toast("Ese tramo ya está construido."); return; }
  if (seg!==G.builtCount){
    toast(`Primero construye: ${STOPS[seg].name} → ${STOPS[seg+1].name}`);
    blip(220,0.15,"square",0.04); return;
  }
  G.built[seg]=true; G.builtCount++;
  addScore(20);
  burst(STOPS[seg+1].x, STOPS[seg+1].y, "#39d98a", 16, 2, 0.8);
  [523,659,784].forEach((f,i)=>setTimeout(()=>blip(f,0.14,"triangle",0.05), i*80));
  toast(`🚆 Tramo construido: <b>${STOPS[seg].name} → ${STOPS[seg+1].name}</b> · +20 pts`);
  postMsg("segment-connected",{from:STOPS[seg].id, to:STOPS[seg+1].id, built:G.builtCount, score:G.score});
  if (G.trains.length===0) spawnTrain(0);
  if (seg+1>G.currentStop) setCurrentStop(seg+1, false);
  refreshHUD();
}
function spawnTrain(pos){
  G.trains.push({pos:pos||0, prev:pos||0, dir:1, dwell:0, onboard:[], at:-1});
  refreshHUD();
}

// ---------- Simulación ----------
function arriveStation(tr, s){
  // entregar
  tr.onboard = tr.onboard.filter(p=>{
    if (p.to===s){
      const hops=Math.abs(p.to-p.from), fare=20+15*hops;
      G.money+=fare; G.delivered++; addScore(hops*10); refreshHUD();
      addFloat(STOPS[s].x, STOPS[s].y-34, "+$"+fare, STOPS[s].color);
      blip(880+hops*40,0.12,"sine",0.05);
      postMsg("passenger-delivered",{from:p.from, to:p.to, fare, delivered:G.delivered});
      return false;
    }
    return true;
  });
  const isTerminus = (s===0 || s===G.builtCount);
  if (s===0) { tr.dir=1; tr.dwell=0.8; }
  if (s===G.builtCount && G.builtCount>0) { tr.dir=-1; tr.dwell=0.8; }
  // recoger según dirección (ya volteada en terminales)
  const here=G.passengers.filter(p=>p.from===s);
  for (const p of here){
    if (tr.onboard.length>=TRAIN_CAP) break;
    if (tr.dir>0 ? p.to>s : p.to<s){
      tr.onboard.push(p);
      G.passengers.splice(G.passengers.indexOf(p),1);
    }
  }
  if (s>G.currentStop && G.built[s]){ /* noop */ }
  if (!G.visited.has(s)){
    G.visited.add(s);
    toast(`🚉 Estación ${STOPS[s].name}${s===6?" · ¡llegaste al Pacífico! 🌊":""}`);
    blip(740,0.12,"triangle",0.05);
    postMsg("station-reached",{station:STOPS[s].id, order:s+1});
  }
  if (s===6 && G.builtCount===6 && !G.firstArrival6){
    G.firstArrival6=true;
    setTimeout(winGame, 700);
  }
}
function updateTrains(dt){
  for (const tr of G.trains){
    if (tr.dwell>0){ tr.dwell-=dt; continue; }
    const prev=tr.pos;
    tr.pos += tr.dir * trainSpeed() * dt;
    if (tr.pos>G.builtCount){ tr.pos=G.builtCount; }
    if (tr.pos<0){ tr.pos=0; }
    // cruces de estación entera entre prev y pos
    const lo=Math.min(prev,tr.pos), hi=Math.max(prev,tr.pos);
    for (let s=Math.ceil(lo); s<=Math.floor(hi); s++){
      if (s>=0 && s<=G.builtCount) arriveStation(tr,s);
    }
    tr.prev=tr.pos;
  }
}
function spawnPassenger(){
  const maxIdx=G.builtCount;
  if (maxIdx<1) return;
  const from=Math.floor(Math.random()*(maxIdx+1));
  const waitingHere=G.passengers.filter(p=>p.from===from).length;
  if (waitingHere>=stationCap()) return;
  let to=from;
  while (to===from) to=Math.floor(Math.random()*(maxIdx+1));
  G.passengers.push({from,to,patience:patienceMax(),max:patienceMax()});
}
function updatePassengers(dt){
  for (let i=G.passengers.length-1;i>=0;i--){
    const p=G.passengers[i];
    p.patience-=dt;
    if (p.patience<=0){
      G.passengers.splice(i,1);
      toast(`😞 Un pasajero se fue caminando desde ${STOPS[p.from].name}…`);
      blip(300,0.2,"square",0.04);
    }
  }
}
function addFloat(x,y,txt,color){
  G.floats.push({x,y,txt,color,t:0});
}
const particles=[];
function burst(x,y,color,n=14,speed=90,life=0.8){
  for(let i=0;i<n;i++) particles.push({x,y,vx:(Math.random()-0.5)*speed,vy:(Math.random()-0.7)*speed,t:0,life:life*(0.6+Math.random()*0.7),color,size:2+Math.random()*3});
}

// ---------- Dibujo ----------
function drawDecor(){
  // fondo valle
  const g=ctx.createLinearGradient(0,0,0,cv.height);
  g.addColorStop(0,"#2e7d4f"); g.addColorStop(0.55,"#1d5c36"); g.addColorStop(1,"#14402a");
  ctx.fillStyle=g; ctx.fillRect(0,0,cv.width,cv.height);
  // mar Pacífico (izquierda)
  const sea=ctx.createLinearGradient(0,0,70,0);
  sea.addColorStop(0,"#1d6fa8"); sea.addColorStop(1,"rgba(29,111,168,0)");
  ctx.fillStyle=sea; ctx.fillRect(0,0,70,cv.height);
  ctx.fillStyle="rgba(255,255,255,.75)"; ctx.font="bold 11px sans-serif"; ctx.textAlign="center";
  ctx.save(); ctx.translate(18,cv.height/2); ctx.rotate(-Math.PI/2); ctx.fillText("OCÉANO PACÍFICO",0,0); ctx.restore();
  // cerros cordillera de la costa (noroeste)
  ctx.fillStyle="rgba(20,64,42,.55)";
  for (let i=0;i<7;i++){
    const x=90+i*52, y=44+(i%3)*10;
    ctx.beginPath(); ctx.moveTo(x-38,y+34); ctx.lineTo(x,y-26); ctx.lineTo(x+38,y+34); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle="rgba(220,255,230,.75)"; ctx.font="11px sans-serif"; ctx.textAlign="left";
  ctx.fillText("Cordillera de la Costa", 78, 34);
  // parronales de Corinto (viñedo)
  const c=STOPS[1];
  ctx.save(); ctx.translate(c.x-72,c.y+34);
  for (let r=0;r<4;r++) for (let c2=0;c2<8;c2++){
    ctx.fillStyle=(r+c2)%2? "#7e5ea7":"#5ea75e";
    ctx.beginPath(); ctx.arc(c2*13, r*11, 4, 0, 6.29); ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle="rgba(255,233,210,.85)"; ctx.font="10px sans-serif";
  ctx.fillText("viñedos de secano", c.x-96, c.y+84);
  // río Maule: curva al sur de las estaciones hasta el mar
  ctx.strokeStyle="rgba(47,127,184,.85)"; ctx.lineWidth=13; ctx.lineCap="round"; ctx.lineJoin="round";
  ctx.beginPath();
  ctx.moveTo(cv.width+10, STOPS[0].y+118);
  for (let i=0;i<STOPS.length;i++){
    const s=STOPS[i];
    ctx.lineTo(s.x+10, s.y+62);
  }
  ctx.lineTo(-6, STOPS[6].y+58);
  ctx.stroke();
  ctx.strokeStyle="rgba(160,210,240,.5)"; ctx.lineWidth=4; ctx.stroke();
  ctx.fillStyle="rgba(190,230,255,.9)"; ctx.font="bold 11px sans-serif"; ctx.textAlign="center";
  ctx.fillText("Río Maule", STOPS[4].x, STOPS[4].y+92);
  // puente en Constitución (tramo sobre el río al final)
  ctx.strokeStyle="#3b2a1a"; ctx.lineWidth=5;
  ctx.beginPath(); ctx.moveTo(STOPS[6].x-26, STOPS[6].y+60); ctx.lineTo(STOPS[6].x+20, STOPS[6].y+66); ctx.stroke();
}
function drawTrack(){
  // vía construida: balasto + durmientes + rieles
  for (let i=0;i<G.builtCount;i++){
    const a=STOPS[i], b=STOPS[i+1];
    ctx.strokeStyle="#8a7a5c"; ctx.lineWidth=11; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
    ctx.strokeStyle="#5b4429"; ctx.lineWidth=2;
    const dx=b.x-a.x, dy=b.y-a.y, len=Math.hypot(dx,dy), ang=Math.atan2(dy,dx);
    const nx=-Math.sin(ang), ny=Math.cos(ang);
    for (let d=8; d<len; d+=17){
      const px=a.x+dx*d/len, py=a.y+dy*d/len;
      ctx.beginPath(); ctx.moveTo(px-nx*8,py-ny*8); ctx.lineTo(px+nx*8,py+ny*8); ctx.stroke();
    }
    ctx.strokeStyle="#d8d8dc"; ctx.lineWidth=1.6;
    for (const off of [-4,4]){
      ctx.beginPath(); ctx.moveTo(a.x+nx*off,a.y+ny*off); ctx.lineTo(b.x+nx*off,b.y+ny*off); ctx.stroke();
    }
  }
  // próximo tramo sugerido (punteado animado)
  if (G.builtCount<6){
    const a=STOPS[G.builtCount], b=STOPS[G.builtCount+1];
    ctx.save();
    ctx.strokeStyle=`rgba(255,233,168,${0.45+0.3*Math.sin(Date.now()/300)})`;
    ctx.lineWidth=3; ctx.setLineDash([9,8]);
    ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
    ctx.restore();
  }
}
function drawStation(s, i){
  const puls = (i===G.builtCount && i>0 && !G.built[i-1]) || (i===G.builtCount && i===0);
  const isNext = (i===G.builtCount+1);
  ctx.save(); ctx.translate(s.x,s.y); ctx.scale(stationScale, stationScale);
  // andén
  ctx.fillStyle="rgba(0,0,0,.25)";
  ctx.beginPath(); ctx.ellipse(0,10,24,9,0,0,6.29); ctx.fill();
  // caseta de estación
  ctx.fillStyle="#e8dcc0"; ctx.fillRect(-13,-14,26,15);
  ctx.fillStyle="#b04e2a"; ctx.beginPath(); ctx.moveTo(-17,-13); ctx.lineTo(0,-23); ctx.lineTo(17,-13); ctx.closePath(); ctx.fill();
  ctx.fillStyle="#14281c"; ctx.fillRect(-3,-9,6,9);
  // círculo de estado
  const built = i<=G.builtCount;
  ctx.fillStyle = built? s.color : "#5b6b60";
  ctx.beginPath(); ctx.arc(0,0,9,0,6.29); ctx.fill();
  ctx.strokeStyle="#fff"; ctx.lineWidth=2; ctx.stroke();
  ctx.fillStyle="#14281c"; ctx.font="bold 10px sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillText(String(i+1),0,1);
  ctx.textBaseline="alphabetic";
  if (isNext || (G.selected===i)){
    ctx.strokeStyle=`rgba(255,233,168,${0.6+0.4*Math.sin(Date.now()/280)})`;
    ctx.lineWidth=3;
    ctx.beginPath(); ctx.arc(0,0,17+3*Math.sin(Date.now()/280),0,6.29); ctx.stroke();
  }
  if (drag && drag.from===i){
    ctx.strokeStyle="#ffe9a8"; ctx.lineWidth=2.5;
    ctx.beginPath(); ctx.arc(0,0,21,0,6.29); ctx.stroke();
  }
  // pasajeros esperando
  const waiting=G.passengers.filter(p=>p.from===i);
  waiting.slice(0,5).forEach((p,k)=>{
    const px=-16+k*11, py=-30-Math.floor(k/4)*12;
    ctx.fillStyle=STOPS[p.to].color;
    ctx.beginPath(); ctx.arc(px,py,5.2,0,6.29); ctx.fill();
    ctx.strokeStyle="#fff"; ctx.lineWidth=1.4; ctx.stroke();
    ctx.fillStyle="#14281c"; ctx.font="bold 8px sans-serif"; ctx.textAlign="center";
    ctx.fillText(String(p.to+1),px,py+2.6);
    // barra de paciencia
    const frac=Math.max(0,p.patience/p.max);
    ctx.fillStyle="rgba(0,0,0,.45)"; ctx.fillRect(px-6,py-11,12,3);
    ctx.fillStyle=frac>0.35? "#57c65a":"#f87171"; ctx.fillRect(px-6,py-11,12*frac,3);
  });
  if (waiting.length>=stationCap()){
    ctx.font="13px serif"; ctx.fillText("⚠️", 20, -24);
  }
  // trenes de esta estación (badge capacidad) omitido: se ven en la vía
  // nombre
  ctx.font="bold 12px sans-serif"; ctx.textAlign="center";
  const label = i===0? "🏙️ Talca" : i===6? "🌊 Constitución" : s.name;
  ctx.fillStyle="rgba(10,25,16,.65)";
  const tw=ctx.measureText(label).width+12;
  ctx.beginPath(); ctx.roundRect(-tw/2,-52,tw,18,8); ctx.fill();
  ctx.fillStyle="#ffe9a8"; ctx.fillText(label,0,-39);
  ctx.restore();
}
function drawTrain(tr){
  const i=Math.max(0,Math.min(G.builtCount, Math.floor(tr.pos)));
  const j=Math.min(G.builtCount, i+1);
  const a=STOPS[i], b=STOPS[j], f=tr.pos-i;
  const x=a.x+(b.x-a.x)*f, y=a.y+(b.y-a.y)*f;
  const ang=(i===j? 0 : Math.atan2(b.y-a.y,b.x-a.x)) + (tr.dir<0? Math.PI:0);
  ctx.save(); ctx.translate(x,y-8); ctx.rotate(ang);
  ctx.fillStyle="rgba(0,0,0,.3)"; ctx.beginPath(); ctx.ellipse(0,9,26,6,0,0,6.29); ctx.fill();
  // carrocería Ferrostaal: blanco arriba, azul abajo
  ctx.fillStyle="#f2f2f0"; ctx.beginPath(); ctx.roundRect(-25,-13,50,14,5); ctx.fill();
  ctx.fillStyle="#2b6cb0"; ctx.beginPath(); ctx.roundRect(-25,-3,50,10,5); ctx.fill();
  ctx.fillStyle="#1a202c";
  for (let k=0;k<5;k++) ctx.fillRect(-20+k*9,-11,6,6);
  ctx.fillStyle="#111"; ctx.beginPath(); ctx.arc(-15,8,4,0,6.29); ctx.arc(15,8,4,0,6.29); ctx.fill();
  ctx.restore();
  // pasajeros a bordo (puntitos de color destino)
  ctx.save(); ctx.translate(x,y-30);
  tr.onboard.slice(0,6).forEach((p,k)=>{
    ctx.fillStyle=STOPS[p.to].color;
    ctx.beginPath(); ctx.arc(-14+k*6,0,3,0,6.29); ctx.fill();
    ctx.strokeStyle="#fff"; ctx.lineWidth=1; ctx.stroke();
  });
  ctx.restore();
}
function drawFloatsAndParticles(dt){
  for (let i=G.floats.length-1;i>=0;i--){
    const f=G.floats[i]; f.t+=dt; f.y-=28*dt;
    if (f.t>1.1){ G.floats.splice(i,1); continue; }
    ctx.globalAlpha=1-f.t/1.1;
    ctx.font="bold 14px sans-serif"; ctx.textAlign="center";
    ctx.fillStyle=f.color; ctx.fillText(f.txt,f.x,f.y);
    ctx.globalAlpha=1;
  }
  for (let i=particles.length-1;i>=0;i--){
    const p=particles[i]; p.t+=dt;
    if (p.t>p.life){ particles.splice(i,1); continue; }
    p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=160*dt;
    ctx.globalAlpha=1-p.t/p.life; ctx.fillStyle=p.color;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,6.29); ctx.fill(); ctx.globalAlpha=1;
  }
}
function render(){
  ctx.clearRect(0,0,cv.width,cv.height);
  ctx.save();
  ctx.translate(view.ox, view.oy); ctx.scale(view.s, view.s);
  drawDecor();
  drawTrack();
  // línea de arrastre
  if (drag){
    ctx.strokeStyle="rgba(255,233,168,.9)"; ctx.lineWidth=3.5; ctx.setLineDash([7,6]);
    ctx.beginPath(); ctx.moveTo(STOPS[drag.from].x, STOPS[drag.from].y); ctx.lineTo(drag.wx, drag.wy); ctx.stroke();
    ctx.setLineDash([]);
  }
  for (const tr of G.trains) drawTrain(tr);
  stationScale=Math.max(1, Math.min(1.9, 680/Math.max(300, cv.clientWidth||680)));
  STOPS.forEach((s,i)=>drawStation(s,i));
  ctx.restore();
  drawFloatsAndParticles(0);
  if (panDrag){
    // nada (el mapa se mueve con el offset)
  }
  if (drag && drag.moved){
    // marcador en la punta del arrastre (coordenadas de pantalla)
    const p=w2s(drag.wx,drag.wy);
    ctx.fillStyle="rgba(255,233,168,.9)";
    ctx.beginPath(); ctx.arc(p.x,p.y,7,0,6.29); ctx.fill();
    ctx.strokeStyle="#14281c"; ctx.lineWidth=2; ctx.stroke();
  }
}

// ---------- Bucle ----------
let lastTs=0;
function step(ts){
  const dt=Math.min(0.05,(ts-lastTs)/1000||0); lastTs=ts;
  if (G.started && !G.paused && !G.wonOverlay){
    G.elapsed+=dt;
    document.getElementById("hudTime").textContent=fmtTime(G.elapsed);
    updateTrains(dt);
    // aparición de pasajeros
    G.spawnT-=dt;
    if (G.spawnT<=0){ spawnPassenger(); G.spawnT=3.8+Math.random()*2.4; }
    updatePassengers(dt);
    for (let i=G.floats.length-1;i>=0;i--){ const f=G.floats[i]; f.t+=dt; f.y-=28*dt; if(f.t>1.1) G.floats.splice(i,1); }
    for (let i=particles.length-1;i>=0;i--){ const p=particles[i]; p.t+=dt; if(p.t>p.life){particles.splice(i,1);continue;} p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=160*dt; }
    updatePrompt();
  }
  render();
  requestAnimationFrame(step);
}
function updatePrompt(){
  const el=document.getElementById("prompt");
  if (!G.started){ el.className=""; return; }
  let html="";
  if (G.builtCount<6){
    const a=STOPS[G.builtCount], b=STOPS[G.builtCount+1];
    html=`🚆 Toca <b>${a.name}</b> y luego <b>${b.name}</b> (o arrastra entre ellas)`;
  } else {
    html=`🌊 ¡Línea completa! El buscarril corre Talca ↔ Constitución`;
  }
  el.innerHTML=html; el.classList.add("show");
}
function winGame(){
  if (G.won) return;
  G.won=true; G.wonOverlay=true;
  burst(STOPS[6].x, STOPS[6].y, "#60a5fa", 30, 160, 1.2);
  burst(STOPS[6].x, STOPS[6].y, "#ffe9a8", 24, 130, 1.2);
  [523,659,784,1046,1318].forEach((f,i)=>setTimeout(()=>blip(f,0.22,"triangle",0.06),i*110));
  document.getElementById("winStats").innerHTML =
    `⭐ <b style="color:#ffe9a8">${G.score} pts</b> · 💲 $${G.money} ganados en pasajes<br>`+
    `🧑‍🤝‍🧑 ${G.delivered} pasajeros entregados · 🎧 ${G.heard.size}/7 paradas escuchadas · ⏱ ${fmtTime(G.elapsed)}`;
  document.getElementById("ovWin").hidden=false;
  postMsg("win",{score:G.score, money:G.money, passengersDelivered:G.delivered, stopsHeard:G.heard.size, timeSeconds:Math.round(G.elapsed)});
}

// ---------- Entrada: arrastrar para conectar (mouse/touch), tap-tap, zoom/pan ----------
let drag=null, panDrag=null, pinch=null;
const activePointers=new Map();
function nearestStation(w, maxD){
  let best=-1, bd=1e9;
  STOPS.forEach((s,i)=>{ const d=Math.hypot(s.x-w.x,s.y-w.y); if(d<bd){bd=d;best=i;} });
  return bd<=maxD? best : -1;
}
function hitRadiusWorld(){
  // ~52 px de pantalla (tamaño cómodo para el dedo), convertido a unidades del mundo
  const r=cv.getBoundingClientRect();
  if (!r.width) return 38/view.s;
  return Math.max(38, 52*(cv.width/r.width)) / view.s;
}
cv.addEventListener("pointerdown", e=>{
  if (e.pointerType==="mouse" && e.button!==0) return;
  primeSpeech();
  activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  try{ cv.setPointerCapture(e.pointerId); }catch(err){}
  if (activePointers.size===2){
    drag=null; panDrag=null;
    const pts=[...activePointers.values()];
    pinch={d0:Math.hypot(pts[0].x-pts[1].x, pts[0].y-pts[1].y)||1, s0:view.s};
    return;
  }
  if (activePointers.size>2) return;
  const w=clientToWorld(e);
  const hit=nearestStation(w, hitRadiusWorld());
  if (hit>=0){
    drag={from:hit, wx:w.x, wy:w.y, moved:false, t:performance.now(), id:e.pointerId};
  } else if (view.s>1){
    panDrag={id:e.pointerId, lx:e.clientX, ly:e.clientY};
  }
});
cv.addEventListener("pointermove", e=>{
  if (activePointers.has(e.pointerId)) activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if (pinch && activePointers.size===2){
    const pts=[...activePointers.values()];
    const d=Math.hypot(pts[0].x-pts[1].x, pts[0].y-pts[1].y);
    const r=cv.getBoundingClientRect();
    const mx=((pts[0].x+pts[1].x)/2-r.left)*cv.width/r.width;
    const my=((pts[0].y+pts[1].y)/2-r.top)*cv.height/r.height;
    applyZoom(pinch.s0*d/pinch.d0, mx, my);
    return;
  }
  const w=clientToWorld(e);
  if (drag && e.pointerId===drag.id){
    drag.wx=w.x; drag.wy=w.y;
    if (Math.hypot(w.x-STOPS[drag.from].x, w.y-STOPS[drag.from].y)>10) drag.moved=true;
  } else if (panDrag && e.pointerId===panDrag.id){
    const r=cv.getBoundingClientRect(), k=cv.width/r.width;
    view.ox+=(e.clientX-panDrag.lx)*k; view.oy+=(e.clientY-panDrag.ly)*k;
    panDrag.lx=e.clientX; panDrag.ly=e.clientY;
    clampView();
  }
});
function endPointer(e){
  const wasPinch=!!pinch;
  activePointers.delete(e.pointerId);
  if (activePointers.size<2) pinch=null;
  else return;
  if (wasPinch) return; // al soltar tras una pinza no conectar por arrastre
  if (drag && e.pointerId===drag.id){
    const w=clientToWorld(e);
    const target=nearestStation(w, hitRadiusWorld());
    const from=drag.from, wasMoved=drag.moved;
    drag=null;
    if (target>=0 && target!==from){
      tryConnect(from, target);
      G.selected=null;
    } else if (!wasMoved){
      // tap-tap: tocar otra estación conecta con la seleccionada
      if (G.selected!==null && G.selected!==from){
        tryConnect(G.selected, from);
        G.selected=null;
      } else {
        G.selected=from;
        setCurrentStop(from, false);
      }
    }
    updatePrompt();
  }
  if (panDrag && e.pointerId===panDrag.id) panDrag=null;
}
cv.addEventListener("pointerup", endPointer);
cv.addEventListener("pointercancel", endPointer);
cv.addEventListener("wheel", e=>{
  e.preventDefault();
  const w=clientToWorld(e);
  const r=cv.getBoundingClientRect();
  const sx=(e.clientX-r.left)*cv.width/r.width, sy=(e.clientY-r.top)*cv.height/r.height;
  applyZoom(view.s*(e.deltaY<0?1.12:0.89), sx, sy);
},{passive:false});
document.getElementById("btnZoomIn").addEventListener("click",()=>applyZoom(view.s*1.3));
document.getElementById("btnZoomOut").addEventListener("click",()=>applyZoom(view.s/1.3));
document.getElementById("btnZoomReset").addEventListener("click",()=>{ view.s=1; view.ox=0; view.oy=0; });

// ---------- Paneles ----------
function setCurrentStop(idx, fromTrain){
  const s=STOPS[idx]; if(!s) return;
  const changed=G.currentStop!==idx;
  G.currentStop=idx;
  const unlocked = idx<=G.builtCount;
  document.getElementById("stopTitle").textContent = `${["①","②","③","④","⑤","⑥","⑦"][idx]} ${s.title}`;
  document.getElementById("stopSub").textContent = s.subtitle+" · estación en km "+Math.round(s.km)+" · "+s.stay+" min en la parada real";
  document.getElementById("stopTranscript").textContent = unlocked? s.transcript : "Construye la vía hasta esta estación para desbloquear su relato. Como en el ramal real: primero llega el tren, después la historia.";
  document.getElementById("stopTrivia").textContent = unlocked? "💡 "+s.trivia : "";
  document.getElementById("stopTips").textContent = unlocked? "🥾 "+s.tips : "";
  const img=document.getElementById("stopImg");
  if (unlocked){ img.src=s.img; img.alt=s.imgCaption; img.style.display="block"; img.onerror=()=>{img.style.display="none";}; }
  else img.style.display="none";
  document.getElementById("stopBioLink").href=`https://www.inaturalist.org/observations?lat=${s.lat}&lng=${s.lng}&radius=2`;
  document.getElementById("stopExternalWrap").style.display="none";
  document.getElementById("audioMeta").textContent = unlocked? `Voz IA original: ${s.voiceName} · ${s.durationSeconds}s` : "Estación aún sin conectar";
  document.getElementById("btnPlayStop").classList.toggle("pulse", unlocked);
  renderStopsChips(); renderObjectives();
  if (changed && unlocked){
    postMsg("audioguide-stop-enter",{stopId:s.id, order:s.order});
  }
}
function renderStopsChips(){
  const wrap=document.getElementById("stopChips"); wrap.innerHTML="";
  STOPS.forEach((s,i)=>{
    const b=document.createElement("button");
    const locked=i>G.builtCount;
    b.className="stopchip"+(G.currentStop===i?" active":"")+(G.heard.has(s.order)?" heard":"")+(locked?" locked":"");
    b.textContent=(G.heard.has(s.order)?"✓ ":"")+(i+1);
    b.title=(locked?"🔒 ":"")+s.name;
    b.onclick=()=>{
      if (locked){ toast(`🔒 ${s.name} aún no está conectada. Tiende la vía hasta allí para desbloquear su relato.`); return; }
      setCurrentStop(i,false);
    };
    wrap.appendChild(b);
  });
}
function renderObjectives(){
  const objs=[
    {done:G.builtCount>=1, txt:"🚆 Conecta el primer tramo"},
    {done:G.builtCount===6, txt:"🌊 Llega a Constitución"},
    {done:G.delivered>=10, txt:"🧑‍🤝‍🧑 Entrega 10 pasajeros"},
    {done:G.heard.size>=7, txt:"🎧 Escucha las 7 paradas"},
    {done:G.upg.trains>=1, txt:"🚆 Compra un segundo tren"},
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
function renderRoutebar(){
  const wrap=document.getElementById("routebar"); wrap.innerHTML="";
  let h=`<span class="stn">Talca</span>`;
  for (let i=0;i<6;i++) h+=`<span class="seg${G.built[i]?" done":""}"></span>`;
  h+=`<span class="stn">Constitución</span>`;
  wrap.innerHTML=h;
}
function renderUpgrades(){
  const bt=document.getElementById("btnBuyTrain");
  const maxT=G.trains.length>=3;
  bt.disabled=maxT||G.money<300;
  bt.textContent=maxT? "Máx.":"$300";
  const bp=document.getElementById("btnBuyPlatforms");
  const maxP=G.upg.platforms>=3;
  bp.disabled=maxP||G.money<200;
  bp.textContent=maxP? "Máx.":"$200";
  document.getElementById("upgPlatformsDs").textContent=`Nivel ${G.upg.platforms}/3 · La gente espera con más paciencia. $200`;
  const bu=document.getElementById("btnBuyTurbo");
  const maxU=G.upg.turbo>=2;
  bu.disabled=maxU||G.money<250;
  bu.textContent=maxU? "Máx.":"$250";
  document.getElementById("upgTurboDs").textContent=`Nivel ${G.upg.turbo}/2 · El buscarril va más rápido. $250`;
}
document.getElementById("btnBuyTrain").addEventListener("click",function(){
  if (G.money<300 || G.trains.length>=3) return;
  G.money-=300; G.upg.trains++;
  spawnTrain(G.builtCount>0? G.builtCount/2:0);
  toast("🚆 ¡Nuevo buscarril en la vía!");
  blip(880,0.15,"triangle",0.06);
  refreshHUD();
});
document.getElementById("btnBuyPlatforms").addEventListener("click",function(){
  if (G.money<200 || G.upg.platforms>=3) return;
  G.money-=200; G.upg.platforms++;
  toast("🏛️ Andenes mejorados: la gente espera más tranquila.");
  blip(784,0.15,"triangle",0.06);
  refreshHUD();
});
document.getElementById("btnBuyTurbo").addEventListener("click",function(){
  if (G.money<250 || G.upg.turbo>=2) return;
  G.money-=250; G.upg.turbo++;
  toast("⚡ ¡Turbo Ferrostaal! El buscarril acelera.");
  blip(1046,0.15,"triangle",0.06);
  refreshHUD();
});

// ---------- Controles globales ----------
document.getElementById("btnPlayStop").addEventListener("click",()=>{
  const s=STOPS[G.currentStop];
  if (G.currentStop>G.builtCount){ toast("🔒 Conecta la vía hasta esta estación para escuchar su relato."); return; }
  speakStop(s);
});
document.getElementById("btnPauseStop").addEventListener("click",pauseSpeech);
document.getElementById("btnStopStop").addEventListener("click",stopSpeech);
document.getElementById("btnPause").addEventListener("click",function(){
  G.paused=!G.paused;
  this.textContent=G.paused?"▶":"⏸";
});
document.getElementById("btnSpeed").addEventListener("click",function(){
  G.speed=G.speed===1?2:1;
  this.textContent=G.speed===1?"▶▶ 1x":"▶▶ 2x";
});
document.getElementById("btnSound").addEventListener("click",function(){
  G.sound=!G.sound;
  this.textContent=G.sound?"🔊":"🔇";
  if(!G.sound) stopSpeech();
});
document.getElementById("btnRestart").addEventListener("click",()=>location.reload());
window.addEventListener("keydown",e=>{
  const tag=(document.activeElement&&document.activeElement.tagName)||"";
  const onButton=tag==="BUTTON"||tag==="A"||tag==="INPUT";
  if (e.code==="Space" && !onButton){
    e.preventDefault();
    G.paused=!G.paused;
    document.getElementById("btnPause").textContent=G.paused?"▶":"⏸";
  }
  if (e.code==="Equal"||e.code==="NumpadAdd") applyZoom(view.s*1.2);
  if (e.code==="Minus"||e.code==="NumpadSubtract") applyZoom(view.s/1.2);
});
document.getElementById("btnStart").addEventListener("click",()=>{
  G.started=true;
  primeSpeech();
  document.getElementById("ovStart").hidden=true;
  cv.focus({preventScroll:true});
  toast("🚆 Arrastra de <b>Talca</b> a <b>Corinto</b> para tender el primer tramo.");
  updatePrompt();
  blip(523,0.12,"triangle",0.05);
});
document.getElementById("btnKeepPlaying").addEventListener("click",()=>{
  document.getElementById("ovWin").hidden=true; G.wonOverlay=false;
});
document.getElementById("btnPlayAgain").addEventListener("click",()=>location.reload());

if (new URLSearchParams(location.search).get("embed")==="1") document.body.classList.add("embed");

// ---------- Arranque ----------
renderStopsChips(); renderObjectives(); renderRoutebar(); renderUpgrades();
if (cv.clientWidth && cv.clientWidth<560) applyZoom(1.65);
setCurrentStop(0,false);
document.getElementById("btnPlayStop").classList.remove("pulse");
if (new URLSearchParams(location.search).get("embed")==="1") document.getElementById("btnStart")?.click();
requestAnimationFrame(step);
