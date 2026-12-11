"use strict";
/* ================= DATOS (fuentes en INTEGRACION_JUEGO_FELINOS_TOUR.md) ================= */
const SPECIES = {
  puma: {
    id:"puma", emoji:"🐆", name:"PUMA", sci:"Puma concolor",
    color:"#c68b4e", dark:"#8a5a2b", status:"Preocupación Menor", statusClass:"st-minor",
    habitat:"De Arica a Magallanes · cordillera de los Andes y de la Costa",
    perk:"Territorio amplio: +15% de velocidad",
    speedMul:1.15, fright:6, extraLives:0, enemyMul:1,
    fact:"<span class='fname'>🐆 PUMA · <i>Puma concolor</i></span><br>El felino <b>más grande de Chile</b>: puede medir cerca de 2 m. Solitario y territorial, recorre casi todo el país, de Arica a Magallanes. Es el principal carnívoro terrestre chileno.<br><b>Estado:</b> Preocupación Menor (UICN), pero la pérdida y fragmentación de su hábitat es su gran amenaza."
  },
  andino: {
    id:"andino", emoji:"🐈‍⬛", name:"GATO ANDINO", sci:"Leopardus jacobita",
    color:"#a8b0b5", dark:"#5f6b70", status:"En Peligro", statusClass:"st-ends",
    habitat:"Altiplano y cordillera · roqueríos entre 2.000 y 5.000 m",
    perk:"Sigilo de 'fantasma de los Andes': las amenazas se mueven 20% más lento",
    speedMul:1, fright:8, extraLives:0, enemyMul:0.80,
    fact:"<span class='fname'>⛰️ GATO ANDINO · <i>Leopardus jacobita</i></span><br>El <b>'fantasma de los Andes'</b>: esquivo, de roqueríos altoandinos entre 2.000 y 5.000 m. Se lo reconoce por su <b>nariz negra</b> y su cola muy larga y anillada.<br><b>Estado:</b> En Peligro — es el felino más amenazado de América, con solo ~1.378 adultos estimados (UICN)."
  },
  colocolo: {
    id:"colocolo", emoji:"🐈", name:"GATO COLO COLO", sci:"Leopardus colocolo",
    color:"#c27a35", dark:"#7a4a1d", status:"Casi Amenazado", statusClass:"st-nt",
    habitat:"Matorrales, bosques y estepas · nocturno y buen trepador",
    perk:"Ágil entre ramas: comienza con 1 vida extra",
    speedMul:1.05, fright:6, extraLives:1, enemyMul:0.95,
    fact:"<span class='fname'>🌿 GATO COLO COLO · <i>Leopardus colocolo</i></span> (Molina, 1782)<br>Nocturno y buen trepador. Se diferencia del gato andino por su <b>nariz rosada</b> y las rayas muy marcadas de sus patas delanteras.<br><b>Estado:</b> Casi Amenazado. <i>Nota:</i> la taxonomía reciente propone <i>Leopardus colocola</i> para la forma de Chile central."
  }
};
const ENEMIES = [
  {id:"cazador", name:"el cazador con escopeta", color:"#ff7a1a", dark:"#3a4023", personality:0},
  {id:"motosierra", name:"el hombre con la motosierra", color:"#dc2626", dark:"#7f1d1d", personality:1},
  {id:"retroexcavadora", name:"la retroexcavadora", color:"#facc15", dark:"#a16207", personality:2},
  {id:"trampa", name:"la trampa con dientes", color:"#9ca3af", dark:"#374151", personality:3}
];
function aName(e){ return e.name.startsWith("el ")? "al "+e.name.slice(3) : "a "+e.name; } // "a el cazador" -> "al cazador"
const ZONES = [
  {name:"Zona 1 · Altiplano y desierto andino (2.000–5.000 m)", wall:"#ffb000",
   intro:"⛰️ <b>Altiplano y desierto andino.</b> Entre roqueríos de altura vive el <b>gato andino</b>, el 'fantasma de los Andes'. Sigue las huellas… ¡y no dejes que te atrapen las amenazas!"},
  {name:"Zona 2 · Matorral y bosque de Chile central", wall:"#4ade80",
   intro:"🌿 <b>Chile central: matorral y bosque.</b> Aquí el <b>gato colo colo</b> caza de noche y trepa entre los árboles. Busca su ficha en el laberinto."},
  {name:"Zona 3 · Patagonia: estepa y bosque de lenga", wall:"#2f6cff",
   intro:"🌬️ <b>Patagonia: estepa y bosque de lenga.</b> El <b>puma</b> recorre todo Chile, de Arica a Magallanes. Completa esta última zona para conocer a las tres especies."}
];
const POWER_FACTS = [
  "🎯 <b>Refugio seguro:</b> matorrales, roqueríos y bosque dejan a los felinos moverse y cazar sin exponerse. Por eso proteger el hábitat es protegerlos a ellos.",
  "⚠️ <b>Amenazas reales:</b> el cazador con escopeta, el hombre con la motosierra, la retroexcavadora y la trampa con dientes destruyen los hogares de los felinos silvestres. Proteger el hábitat es protegerlos a ellos.",
  "🌎 <b>Chile, país de felinos:</b> su geografía extrema —desierto, cordillera, bosque y estepa— alberga a <b>5 felinos nativos</b>. Hoy conociste a 3 de ellos."
];
const MAP = [
  "###################",
  "#........#........#",
  "#.##.###.#.###.##.#",
  "#o##.###.#.###.##o#",
  "#.................#",
  "#.##.#.#####.#.##.#",
  "#....#...#...#....#",
  "####.###.#.###.####",
  "####.#.......#.####",
  "#......##.##......#",
  "#.####.#...#.####.#",
  "#.#....#.#.#....#.#",
  "#.#.##.#.#.#.##.#.#",
  "#.#....#...#....#.#",
  "#.##.####.####.##.#",
  "#....#...#...#....#",
  "####.#.#####.#.####",
  "####.#.......#.####",
  "#........#........#",
  "#o##.###.#.###.##o#",
  "###################"
];
const TOKENS_POS = [ // [col,row,speciesId]
  [9,13,"colocolo"], [1,9,"puma"], [17,9,"andino"]
];

/* ================= ESTADO ================= */
const TILE=24, COLS=19, ROWS=21;
const canvas=document.getElementById("game"), ctx=canvas.getContext("2d");
const $=id=>document.getElementById(id);
const overlay=$("overlay"), factBox=$("factBox");
if(new URLSearchParams(location.search).get("embed")==="1") document.body.classList.add("embed");

let state="menu"; // menu | playing | paused | caught | clear | over | win
let species=SPECIES.puma, level=1, score=0, lives=3, frightTimer=0, ghostChain=0, powerIdx=0;
let dots=new Set(), powers=new Set(), tokens=[];
let player=null, enemies=[];
let soundOn=false, audioCtx=null, lastTs=0, caughtTimer=0;

const key=(x,y)=>x+","+y;
const tileOf=e=>({x:Math.floor(e.x/TILE), y:Math.floor(e.y/TILE)});
const center=t=>t*TILE+TILE/2;
function isWall(x,y){ return x<0||y<0||x>=COLS||y>=ROWS||MAP[y][x]==="#"; }
function post(event, extra={}){
  try{ window.parent && window.parent!==window &&
    window.parent.postMessage({type:"felinos-chile-game",event,score,species:species.id,level,...extra},"*"); }catch(e){}
}

/* ================= AUDIO 80s (opcional) ================= */
function beep(f0,f1,dur=0.07,type="square",vol=0.05){
  if(!soundOn) return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    const t=audioCtx.currentTime, o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type=type; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(Math.max(f1,1),t+dur);
    g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
    o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t+dur);
  }catch(e){}
}
const sfx={
  dot:()=>beep(880,660,0.04,"square",0.025),
  power:()=>{beep(220,990,0.18,"sawtooth",0.04);},
  ghost:()=>{[523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f,f,0.09,"triangle",0.06),i*70));},
  token:()=>{[659,880,1318].forEach((f,i)=>setTimeout(()=>beep(f,f,0.1,"triangle",0.06),i*80));},
  lose:()=>beep(400,60,0.5,"sawtooth",0.06),
  win:()=>{[523,659,784,1046,784,1046,1318].forEach((f,i)=>setTimeout(()=>beep(f,f,0.12,"triangle",0.06),i*110));}
};

/* ================= CONSTRUCCIÓN ================= */
function buildLevel(lv){
  dots=new Set(); powers=new Set();
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
    if(MAP[y][x]===".") dots.add(key(x,y));
    if(MAP[y][x]==="o") powers.add(key(x,y));
  }
  tokens=TOKENS_POS.map(([x,y,id])=>({x,y,id,got:false}));
  if(lv>1){ // en niveles siguientes, dos fichas reaparecen en las esquinas inferiores (repaso)
    tokens[1].y=19; tokens[2].y=19;
  }
  resetPositions();
  $("level").textContent=lv;
  $("zoneLabel").textContent=ZONES[lv-1].name;
  setFact(ZONES[lv-1].intro);
  renderSpeciesCards();
}
function mkEntity(tx,ty,dir,speed){ return {x:center(tx),y:center(ty),dir:{...dir},nextDir:{...dir},speed,spawn:{x:tx,y:ty}}; }
function resetPositions(){
  player=mkEntity(9,17,{x:-1,y:0},132*species.speedMul);
  enemies=ENEMIES.map((e,i)=>({...e, ...mkEntity(7+i,8, i%2?{x:1,y:0}:{x:-1,y:0}, 0), inactive:0}));
  // velocidades base por amenaza: menores que la del jugador (juego familiar, no arcade punitivo)
  enemies.forEach((e,i)=>{ e.speed=[104,112,94,84][i]*species.enemyMul*(1+ (level-1)*0.07); });
}
function startRun(sp){
  species=SPECIES[sp]; score=0; level=1; lives=3+species.extraLives; powerIdx=0;
  buildLevel(1); updateHUD();
  overlay.hidden=true; state="playing";
  showReady("¡A JUGAR! 🐾");
  post("start"); sfx.win();
}

/* ================= UI ================= */
function updateHUD(){
  $("score").textContent=score;
  const faces={puma:"🐆",andino:"🐈‍⬛",colocolo:"🐈"};
  $("lives").textContent=(faces[species.id]||"♥").repeat(Math.max(lives,0))||"—";
  $("level").textContent=level;
}
function setFact(html){ factBox.innerHTML=html; }
function renderSpeciesCards(){
  const wrap=$("speciesCards"); wrap.innerHTML="";
  Object.values(SPECIES).forEach(sp=>{
    const got=tokens.some(t=>t.id===sp.id&&t.got)|| (window.__found && window.__found[sp.id]);
    const b=document.createElement("button");
    b.className="card"+(got?" found":""); b.id="card-"+sp.id;
    b.innerHTML=`<span class="tick">${got?"✓":"?"}</span>${sp.emoji} <span class="nm">${sp.name}</span><br><i>${sp.sci}</i> · ${sp.status}`;
    b.onclick=()=>setFact(sp.fact + (got?"":"<br><br><i>⬆ Encuentra su ficha en el laberinto para completar el registro.</i>"));
    wrap.appendChild(b);
  });
}
function markFound(id){ // persiste entre niveles dentro de la partida
  window.__found=window.__found||{}; window.__found[id]=true; renderSpeciesCards();
}
function showMenu(){
  state="menu";
  overlay.hidden=false;
  overlay.innerHTML=`<h2>FELINOS DE CHILE</h2>
    <p>Recorre Chile recogiendo huellas. Ahuyenta las amenazas con los <b>refugios seguros</b> y encuentra a las <b>3 especies</b>.</p>
    <p class="blink">— ELIGE TU FELINO —</p>` +
    Object.values(SPECIES).map(sp=>`
      <button class="pick" data-sp="${sp.id}">
        <span class="emo">${sp.emoji}</span>
        <span><span class="nm">${sp.name}<span class="chip ${sp.statusClass}">${sp.status}</span></span><br>
        <span class="sci">${sp.sci}</span><br>
        <span class="det">${sp.habitat}<br>★ ${sp.perk}</span></span>
      </button>`).join("") +
    `<p style="font-size:11px;color:#8fa3cc">Puma · Gato Andino · Gato Colo Colo — la biodiversidad felina de Chile, en modo 1980 🕹️</p>`;
  overlay.querySelectorAll(".pick").forEach(b=>b.onclick=()=>{ window.__found={}; startRun(b.dataset.sp); });
}
function showReady(text){
  overlay.hidden=false;
  overlay.innerHTML=`<h2>${text}</h2><p>${ZONES[level-1].name}</p><p class="blink">¡PREPARADO!</p>`;
  setTimeout(()=>{ if(state==="playing"){overlay.hidden=true;} },900);
}
function showMessage(html, btnText, onBtn){
  state="paused"; overlay.hidden=false;
  overlay.innerHTML=`${html}` + (btnText?`<button class="bigbtn" id="ovBtn">${btnText}</button>`:"");
  if(btnText) $("ovBtn").onclick=onBtn;
}
function pauseToggle(force){
  if(state==="playing" && force!==false){
    state="paused";
    showMessage(`<h2>❚❚ PAUSA</h2><p>Respira… los felinos también descansan de día. 🌿</p>`,"SEGUIR ▶",()=>{state="playing";overlay.hidden=true;});
  } else if(state==="paused" && !overlay.querySelector(".pick")){ state="playing"; overlay.hidden=true; }
}

/* ================= MOVIMIENTO ================= */
const DIRS=[{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1}];
function atCenter(e,tol=3){ const t=tileOf(e); return Math.abs(e.x-center(t.x))<tol && Math.abs(e.y-center(t.y))<tol; }
function snap(e){ const t=tileOf(e); e.x=center(t.x); e.y=center(t.y); return t; }
function free(x,y,d){ return !isWall(x+d.x,y+d.y); }

function decidePlayer(e,t){
  if((e.nextDir.x!==e.dir.x||e.nextDir.y!==e.dir.y) && free(t.x,t.y,e.nextDir)) e.dir={...e.nextDir};
  return free(t.x,t.y,e.dir); // false = detenido frente a un muro
}
function moveEntity(e,dt,isPlayerEnt){
  let sp=e.speed;
  if(frightTimer>0 && !isPlayerEnt) sp*=0.55;
  let remaining=sp*dt, guard=0;
  while(remaining>0 && guard++<8){
    const t=tileOf(e), cx=center(t.x), cy=center(t.y);
    if(e.dir.x!==0) e.y=cy; else e.x=cx; // alineado al eje de movimiento
    let dAhead;
    if(e.dir.x>0) dAhead=cx-e.x; else if(e.dir.x<0) dAhead=e.x-cx;
    else if(e.dir.y>0) dAhead=cy-e.y; else dAhead=e.y-cy;
    if(dAhead>0.001 && dAhead>remaining){ // el centro queda más lejos que este paso: avanzar
      e.x+=e.dir.x*remaining; e.y+=e.dir.y*remaining; remaining=0; break;
    }
    if(dAhead>0.001){ // llegar al centro exacto, decidir y seguir con el resto
      e.x=cx; e.y=cy; remaining-=dAhead;
    }
    if(isPlayerEnt){ // decidir una vez por tile, y de nuevo si el jugador pide otro giro
      const nd=e.nextDir.x+","+e.nextDir.y;
      if(e._decided!==key(t.x,t.y) || e._nd!==nd){
        e._decided=key(t.x,t.y); e._nd=nd;
        if(!decidePlayer(e,t)) return;
      }
    } else if(e._decided!==key(t.x,t.y)){
      e._decided=key(t.x,t.y);
      decideEnemy(e,t);
    }
    // si la nueva dirección apunta a un muro, quedarse quieto en el centro
    if(isPlayerEnt && !free(t.x,t.y,e.dir)) return;
    if(!isPlayerEnt && !free(t.x,t.y,e.dir)){ decideEnemy(e,t,true); if(!free(t.x,t.y,e.dir)) return; }
    const s=Math.min(remaining,2);
    if(s<=0) break;
    e.x+=e.dir.x*s; e.y+=e.dir.y*s; remaining-=s;
  }
}
function decideEnemy(e,t,forceAny){
  const rev={x:-e.dir.x,y:-e.dir.y};
  let opts=DIRS.filter(d=>free(t.x,t.y,d) && !(d.x===rev.x&&d.y===rev.y));
  if(!opts.length || forceAny) opts=DIRS.filter(d=>free(t.x,t.y,d));
  if(!opts.length) return;
  let pick;
  if(frightTimer>0){ pick=opts[Math.floor(Math.random()*opts.length)]; }
  else{
    const pt=tileOf(player||{x:0,y:0});
    let target={x:pt.x,y:pt.y};
    if(e.personality===1) target={x:pt.x+player.dir.x*2, y:pt.y+player.dir.y*2};       // emboscador
    if(e.personality===2){ const c={x:16,y:2}; target = Math.hypot(pt.x-c.x,pt.y-c.y)>6 ? c : {x:pt.x,y:pt.y}; } // patrulla la esquina NE; persigue solo si estás cerca
    pick=opts.reduce((best,d)=>{ const dd=(t.x+d.x-target.x)**2+(t.y+d.y-target.y)**2; return dd<best.dd?{d,dd}:best; },{dd:1e9}).d;
  }
  e.dir={...pick};
}

/* ================= COMER / COLISIONES ================= */
function eatAtPlayer(){
  const t=tileOf(player), k=key(t.x,t.y);
  if(dots.has(k)){ dots.delete(k); score+=10; sfx.dot(); }
  if(powers.has(k)){
    powers.delete(k); score+=50; ghostChain=0;
    frightTimer=species.fright;
    enemies.forEach(e=>{ if(e.inactive<=0) e.dir={x:-e.dir.x,y:-e.dir.y}; });
    setFact("🌿 <b>¡Refugio seguro!</b> Las amenazas huyen unos segundos — ahora tú las ahuyentas a ellas.<br><br>"+POWER_FACTS[powerIdx++ % POWER_FACTS.length]);
    sfx.power();
  }
  const tok=tokens.find(tk=>!tk.got && tk.x===t.x && tk.y===t.y);
  if(tok){
    tok.got=true; score+=250; markFound(tok.id);
    setFact(SPECIES[tok.id].fact);
    sfx.token(); post("speciesFound",{speciesId:tok.id});
  }
  updateHUD();
  if(dots.size===0 && powers.size===0) levelClear();
}
function checkCollisions(){
  for(const e of enemies){
    if(e.inactive>0) continue;
    const d=Math.hypot(e.x-player.x,e.y-player.y);
    if(d<17){
      if(frightTimer>0){
        const pts=[200,400,800,1600][Math.min(ghostChain,3)];
        score+=pts; ghostChain++;
        e.inactive=2.5;
        setFact(`🏃 ¡Ahuyentaste <b>${aName(e)}</b>! (+${pts})<br><br>En la vida real cuidamos a los felinos así: protegiendo el bosque, sin cazar, sin talar ilegalmente y sin instalar trampas.`);
        sfx.ghost(); updateHUD();
      } else { caughtBy(e); return; }
    }
  }
}
function caughtBy(e){
  lives--; updateHUD(); sfx.lose(); state="caught"; caughtTimer=1.6;
  setFact(`💥 Te atrapó <b>${aName(e)}</b>.<br><br>`+
    (e.id==="cazador"?"La caza furtiva con escopeta está prohibida en Chile: los felinos silvestres están protegidos por ley.":
     e.id==="motosierra"?"La motosierra tala el bosque nativo: sin árboles no hay refugio, presas ni corredores para los felinos.":
     e.id==="retroexcavadora"?"La maquinaria pesada remueve el suelo y fragmenta el hábitat: cada camino y cada faena cortan el territorio de los felinos.":
                              "Las trampas con dientes hieren y matan indiscriminadamente a la fauna silvestre, incluidos los felinos protegidos. Están prohibidas."));
  if(lives<0){
    setTimeout(gameOver,700);
  } else {
    overlay.hidden=false;
    overlay.innerHTML=`<h2>¡ATRAPADO!</h2><p>Te atrapó ${aName(e)}.<br>Te quedan ${lives} ${lives===1?"vida":"vidas"} ${species.emoji}</p><p class="blink">¡OTRA VEZ!</p>`;
  }
}
function levelClear(){
  state="clear"; sfx.win(); post("levelClear",{level});
  if(level>=3){
    state="win"; post("win");
    const cards=Object.values(SPECIES).map(sp=>`<div style="text-align:left;background:#101030;border:2px solid #7CFC98;border-radius:10px;padding:8px 12px;width:min(100%,410px);font-size:12px;line-height:1.5">${sp.emoji} <b>${sp.name}</b> · <i>${sp.sci}</i><br>${sp.habitat}<br><b>${sp.status}</b></div>`).join("");
    showMessage(`<h2>★ ¡FELINOS DE CHILE! ★</h2>
      <p>Completaste el recorrido de Arica a Magallanes y conociste a las <b>3 especies</b>. Chile alberga <b>5 felinos nativos</b>: su biodiversidad cordillerana los necesita como depredadores tope. 🌎</p>
      ${cards}
      <p>🐾 Puntaje final: <b>${score}</b> · Gracias por jugar y aprender en esta parada de la audioguía.</p>`,
      "SEGUIR LA AUDIOGUÍA ▶", ()=>{ post("close"); showMenu(); });
    return;
  }
  showMessage(`<h2>¡ZONA COMPLETA! ✓</h2><p>${ZONES[level-1].name}<br>Puntaje: <b>${score}</b></p><p>${level===1?"Siguiente: el matorral y el bosque de Chile central 🌿":"Siguiente: la Patagonia, estepa y bosque de lenga 🌬️"}</p>`,
    "SIGUIENTE ZONA ▶", ()=>{ level++; buildLevel(level); state="playing"; overlay.hidden=true; showReady("ZONA "+level); updateHUD(); });
}
function gameOver(){
  state="over"; post("gameover");
  showMessage(`<h2>GAME OVER</h2><p>Los felinos silvestres son escurridizos… pero con calma se aprende.<br>Puntaje: <b>${score}</b></p>
    <p style="font-size:12px">Recuerda: puma (<i>Puma concolor</i>) · gato andino (<i>Leopardus jacobita</i>) · gato colo colo (<i>Leopardus colocolo</i>).</p>`,
    "↺ INTENTAR DE NUEVO", ()=>startRun(species.id));
  const b=document.createElement("button"); b.className="bigbtn"; b.textContent="CAMBIAR DE FELINO"; b.onclick=()=>{window.__found={}; showMenu();};
  overlay.appendChild(b);
}

/* ================= DIBUJO (estilo 1980) ================= */
/* ---- Amenazas reales (reemplazan a los fantasmas): dibujo por amenaza ---- */
function eyesAt(y,fr,dx,dy){
  if(fr){ // ojos asustados: X X
    ctx.strokeStyle="#ffb8b8"; ctx.lineWidth=1.3;
    [-3.4,3.4].forEach(ex=>{ ctx.beginPath();
      ctx.moveTo(ex-1.5,y-1.5); ctx.lineTo(ex+1.5,y+1.5); ctx.moveTo(ex+1.5,y-1.5); ctx.lineTo(ex-1.5,y+1.5); ctx.stroke(); });
  } else {
    ctx.fillStyle="#14281c";
    [-3.4,3.4].forEach(ex=>{ ctx.beginPath(); ctx.arc(ex+dx*1.2,y+dy*1.2,1.5,0,7); ctx.fill(); });
  }
}
function rect(x,y,w,h){ ctx.fillRect(x,y,w,h); }
function circ(x,y,r){ ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); }

function drawCazador(e,C,fr){ // 🎯 gorra, chaleco naranja y escopeta apuntando a la marcha
  const ang=Math.atan2(e.dir.y,e.dir.x);
  ctx.fillStyle=C.dark; rect(-7,6,4.5,5); rect(2.5,6,4.5,5); // piernas/botas
  ctx.save(); ctx.translate(3,1); ctx.rotate(ang); // escopeta
  ctx.fillStyle=C.metal; rect(-1,-1.6,19,3.2); // cañón
  ctx.fillStyle=C.dark; rect(15,-1.9,3.5,3.8); // boca
  ctx.fillStyle=C.stock; rect(-8,0.5,7,3.2); // culata
  ctx.beginPath(); ctx.moveTo(-8,3.7); ctx.lineTo(-4,6); ctx.lineTo(-1,3.7); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle=C.jacket; rect(-8,0,16,7); // torso
  ctx.fillStyle=C.main; rect(-8,2.5,16,2.6); // chaleco fluorescente
  ctx.fillStyle=C.skin; circ(0,-4,4.6); // cabeza
  ctx.fillStyle=C.cap; ctx.beginPath(); ctx.arc(0,-4.2,4.9,Math.PI,2*Math.PI); ctx.closePath(); ctx.fill(); // gorra
  rect(-5.4,-4.6,10.8,1.6);
  eyesAt(-3.6,fr,e.dir.x,e.dir.y);
  if(!fr){ ctx.strokeStyle="#14281c"; ctx.lineWidth=1.3; ctx.beginPath(); // cejas bravas
    ctx.moveTo(-5,-6.4); ctx.lineTo(-1.8,-5.4); ctx.moveTo(5,-6.4); ctx.lineTo(1.8,-5.4); ctx.stroke(); }
}
function drawMotosierra(e,C,fr,now){ // 🪚 barba, camisa a cuadros y sierra con dientes en marcha
  const ang=Math.atan2(e.dir.y,e.dir.x);
  ctx.fillStyle=C.dark; rect(-7,6,4.5,5); rect(2.5,6,4.5,5); // jeans
  ctx.save(); ctx.translate(3,2); ctx.rotate(ang); // motosierra
  ctx.fillStyle=C.metal; rect(2,-1.7,12,3.4); // espada guía
  ctx.fillStyle=C.dark; ctx.beginPath(); // dientes de la cadena (animados)
  const off=(now/70)%2;
  for(let i=0;i<6;i++){ const dx=2.5+i*2-off;
    ctx.moveTo(dx,-1.7); ctx.lineTo(dx+1,-3.1); ctx.lineTo(dx+2,-1.7);
    ctx.moveTo(dx,-(-1.7)+3.4-3.4+1.7); ctx.lineTo(dx+1,3.1); ctx.lineTo(dx+2,1.7); }
  ctx.fill();
  ctx.fillStyle=C.main; rect(-6,-3,8,6); // cuerpo naranja
  ctx.fillStyle=C.dark; rect(-3,-5.2,3.4,2.4); // manilla
  ctx.restore();
  ctx.fillStyle=C.shirt; rect(-8,0,16,7); // camisa a cuadros
  ctx.strokeStyle=C.dark; ctx.lineWidth=1; ctx.beginPath();
  [-4,0,4].forEach(lx=>{ ctx.moveTo(lx,0); ctx.lineTo(lx,7); }); ctx.moveTo(-8,3.5); ctx.lineTo(8,3.5); ctx.stroke();
  ctx.fillStyle=C.skin; circ(0,-4,4.6);
  ctx.fillStyle=C.beard; ctx.beginPath(); ctx.arc(0,-3.6,4.4,Math.PI*0.06,Math.PI*0.94); ctx.closePath(); ctx.fill(); // barba
  ctx.fillStyle=C.cap; ctx.beginPath(); ctx.arc(0,-4.2,4.9,Math.PI,2*Math.PI); ctx.closePath(); ctx.fill(); // casco/gorro
  ctx.fillStyle=C.main; circ(-4.9,-3.6,1.8); circ(4.9,-3.6,1.8); // orejeras
  eyesAt(-4.4,fr,e.dir.x,e.dir.y);
}
function drawRetro(e,C,fr,now){ // 🚜 perfil: orugas, cabina con operador y brazo con balde
  const flip=e.dir.x<0?-1:e.dir.x>0?1:(e._flip||1); e._flip=flip; ctx.scale(flip,1);
  const bob=Math.sin(now/320)*1.4;
  ctx.fillStyle=C.track; rect(-11,6,22,5); // oruga
  ctx.fillStyle=C.metal; [-7,0,7].forEach(wx=>{ circ(wx,8.5,2); });
  ctx.fillStyle=C.dark; [-7,0,7].forEach(wx=>{ circ(wx,8.5,0.9); });
  ctx.fillStyle=C.main; rect(-10,1,13,5); // chasis
  ctx.fillStyle=C.dark; rect(-11,-1.5,4,3.5); // contrapeso trasero
  ctx.fillStyle=C.main; rect(-9,-8,8,9); // cabina
  ctx.fillStyle=C.glass; rect(-8,-7,6,6); // vidrio
  ctx.fillStyle=C.dark; circ(-5,-4.6,1.7); rect(-6.6,-2.6,3.2,1.8); // operador
  ctx.fillStyle=C.dark; rect(0.5,-3,2,4); // escape
  ctx.lineCap="round"; ctx.lineJoin="round";
  ctx.strokeStyle=C.dark; ctx.lineWidth=5; ctx.beginPath(); // brazo (borde oscuro)
  ctx.moveTo(3,1); ctx.lineTo(7,-5+bob); ctx.lineTo(11,-1+bob); ctx.stroke();
  ctx.strokeStyle=C.main; ctx.lineWidth=3.2; ctx.beginPath();
  ctx.moveTo(3,1); ctx.lineTo(7,-5+bob); ctx.lineTo(11,-1+bob); ctx.stroke();
  ctx.save(); ctx.translate(11,-1+bob); ctx.rotate(0.55); // balde con dientes
  ctx.fillStyle=C.metal; ctx.beginPath(); ctx.moveTo(-2,-2.5); ctx.lineTo(5,-1); ctx.lineTo(4,3.5); ctx.lineTo(-1.5,3); ctx.closePath(); ctx.fill();
  ctx.fillStyle=C.dark; ctx.beginPath(); ctx.moveTo(0.5,3.4); ctx.lineTo(1.7,5.4); ctx.lineTo(2.7,3.2); ctx.moveTo(3,3.2); ctx.lineTo(4.2,5.2); ctx.lineTo(5,2.6); ctx.fill();
  ctx.restore();
}
function drawTrampa(e,C,fr,now){ // 🪤 fauces de acero con dientes que se abren y cierran
  const ang=Math.atan2(e.dir.y,e.dir.x); ctx.rotate(ang);
  const open=fr?0.06:0.10+(Math.sin(now/240)*0.5+0.5)*0.26;
  const jaw=(sign)=>{ // sign -1: fauces superior; +1: inferior
    ctx.save(); ctx.rotate(sign*open);
    ctx.strokeStyle=C.metal; ctx.lineWidth=3; ctx.beginPath();
    if(sign<0) ctx.arc(0,0,9.5,Math.PI,2*Math.PI); else ctx.arc(0,0,9.5,0,Math.PI);
    ctx.stroke();
    ctx.fillStyle=C.light; ctx.strokeStyle=C.dark; ctx.lineWidth=0.7;
    for(let i=0;i<=6;i++){
      const a=sign<0? Math.PI+i*Math.PI/6 : i*Math.PI/6;
      const px=Math.cos(a)*9.5, py=Math.sin(a)*9.5;
      const tx=-Math.sin(a), ty=Math.cos(a); // tangente
      const ix=-Math.cos(a), iy=-Math.sin(a); // hacia adentro
      ctx.beginPath();
      ctx.moveTo(px+tx*1.7,py+ty*1.7); ctx.lineTo(px+ix*4.4,py+iy*4.4); ctx.lineTo(px-tx*1.7,py-ty*1.7);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  };
  jaw(-1); jaw(1);
  ctx.fillStyle=C.dark; circ(-9.5,0,2.4); circ(9.5,0,2.4); // resortes laterales
  ctx.fillStyle=C.metal; circ(-9.5,0,1.1); circ(9.5,0,1.1);
  ctx.fillStyle=C.dark; circ(0,0,4); ctx.fillStyle=C.metal; circ(0,0,2.6); // plato central
  ctx.fillStyle=C.main; circ(0,0,1.6); // cebo
  ctx.strokeStyle=C.dark; ctx.lineWidth=1.4; ctx.beginPath(); ctx.arc(-11.5,0,1.7,0,7); ctx.stroke(); // eslabón de cadena
}
function drawEnemy(e,x,y,now){
  const fr=frightTimer>0;
  const flash=fr && frightTimer<2 && Math.floor(now/180)%2===0;
  const BLUE={main:flash?"#f8f8f8":"#2438ff",dark:"#101a5c",light:"#ffb8b8",skin:"#93a5ff",
              metal:"#5b7cff",glass:"#2438ff",track:"#101a5c",cap:"#5b7cff",jacket:"#2438ff",
              shirt:"#2438ff",beard:"#101a5c",stock:"#101a5c"};
  const pal=(normal)=>fr?BLUE:normal;
  ctx.save(); ctx.translate(x,y);
  if(fr) ctx.translate(Math.sin(now/45)*0.7,Math.cos(now/57)*0.7); // tiembla de miedo
  if(e.id==="cazador") drawCazador(e,pal({main:"#ff7a1a",dark:"#2b2f1c",skin:"#f2c49b",cap:"#556b2f",jacket:"#5b6236",metal:"#2f3542",stock:"#8a5a2b",light:"#e8edf5",glass:"#9fd8ef",track:"#26292f",shirt:"#dc2626",beard:"#6b4423"}),fr);
  else if(e.id==="motosierra") drawMotosierra(e,pal({main:"#ea580c",dark:"#334155",skin:"#f2c49b",cap:"#facc15",shirt:"#dc2626",beard:"#6b4423",metal:"#c7cedb",light:"#e8edf5",glass:"#9fd8ef",track:"#26292f",jacket:"#5b6236",stock:"#8a5a2b"}),fr,now);
  else if(e.id==="retroexcavadora") drawRetro(e,pal({main:"#facc15",dark:"#a16207",metal:"#8b95a5",glass:"#9fd8ef",track:"#26292f",skin:"#f2c49b",cap:"#556b2f",jacket:"#5b6236",shirt:"#dc2626",beard:"#6b4423",stock:"#8a5a2b",light:"#e8edf5"}),fr,now);
  else drawTrampa(e,pal({main:"#dc2626",dark:"#374151",metal:"#9ca3af",light:"#e8edf5",skin:"#f2c49b",glass:"#9fd8ef",track:"#26292f",cap:"#556b2f",jacket:"#5b6236",shirt:"#dc2626",beard:"#6b4423",stock:"#8a5a2b"}),fr,now);
  ctx.restore();
}
function drawPlayer(x,y,now){
  const r=11, sp=species;
  const ang=Math.atan2(player.dir.y,player.dir.x);
  const mouth=0.32+Math.abs(Math.sin(now/90))*0.35;
  ctx.save(); ctx.translate(x,y);
  // cola
  ctx.strokeStyle=sp.dark; ctx.lineWidth=3.4; ctx.beginPath();
  const ta=ang+Math.PI; ctx.moveTo(Math.cos(ta)*r*0.8,Math.sin(ta)*r*0.8);
  ctx.quadraticCurveTo(Math.cos(ta)*r*1.5, Math.sin(ta)*r*1.5+Math.sin(now/160)*3, Math.cos(ta+0.6)*r*1.35, Math.sin(ta+0.6)*r*1.35); ctx.stroke();
  ctx.rotate(ang);
  // orejas (atrás-arriba respecto a la boca)
  ctx.fillStyle=sp.color;
  [[-r*0.55,-r*0.55],[ -r*0.55, r*0.55]].forEach(([ex,ey])=>{
    ctx.beginPath(); ctx.moveTo(ex-4,ey+(ey<0?-2:2)); ctx.lineTo(ex-1,ey+(ey<0?-9:9)); ctx.lineTo(ex+5,ey+(ey<0?-2:2)); ctx.closePath(); ctx.fill();
  });
  // cabeza con boca estilo Pac-Man
  ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,r,mouth,Math.PI*2-mouth); ctx.closePath(); ctx.fill();
  // manchas (colo colo / andino)
  if(species.id!=="puma"){
    ctx.fillStyle=sp.dark;
    [[-6,-5],[-8,2],[-3,7],[-9,-1]].forEach(([mx,my])=>{ ctx.beginPath(); ctx.arc(mx,my,1.7,0,7); ctx.fill(); });
  }
  // ojo + nariz
  ctx.fillStyle="#14281c"; ctx.beginPath(); ctx.arc(2,-4.5,2,0,7); ctx.fill();
  ctx.fillStyle= species.id==="andino" ? "#111" : "#e88ca0";
  ctx.beginPath(); ctx.arc(r-2.5,0,1.9,0,7); ctx.fill();
  ctx.restore();
}
function draw(now){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="#06061a"; ctx.fillRect(0,0,canvas.width,canvas.height);
  const wallCol=ZONES[level-1].wall;
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
    if(MAP[y][x]==="#"){
      ctx.fillStyle="#0d1440"; ctx.fillRect(x*TILE,y*TILE,TILE,TILE);
      ctx.strokeStyle=wallCol; ctx.lineWidth=2;
      ctx.strokeRect(x*TILE+2.5,y*TILE+2.5,TILE-5,TILE-5);
    }
  }
  ctx.fillStyle="#ffe9a8";
  dots.forEach(k=>{ const [x,y]=k.split(",").map(Number); ctx.beginPath(); ctx.arc(center(x),center(y),3,0,7); ctx.fill(); });
  const pulse=5.5+Math.sin(now/180)*1.6;
  powers.forEach(k=>{ const [x,y]=k.split(",").map(Number);
    ctx.fillStyle="#7CFC98"; ctx.beginPath(); ctx.arc(center(x),center(y),pulse,0,7); ctx.fill();
    ctx.strokeStyle="#0d2417"; ctx.lineWidth=1.5; ctx.stroke(); });
  tokens.forEach(tk=>{
    if(tk.got) return;
    const sp=SPECIES[tk.id], x=center(tk.x), y=center(tk.y)+Math.sin(now/300)*1.5;
    ctx.fillStyle=sp.color; ctx.beginPath(); ctx.arc(x,y,10,0,7); ctx.fill();
    ctx.strokeStyle="#ffe600"; ctx.lineWidth=2; ctx.stroke();
    ctx.font="bold 11px 'Courier New',monospace"; ctx.fillStyle="#101030"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText(sp.emoji,x,y+1);
  });
  if(player){
    enemies.forEach(e=>{ if(e.inactive<=0) drawEnemy(e,e.x,e.y,now); });
    if(state!=="over") drawPlayer(player.x,player.y,now);
  }
  if(frightTimer>0){
    ctx.fillStyle="rgba(36,56,255,.9)"; ctx.font="bold 11px 'Courier New',monospace"; ctx.textAlign="left";
    ctx.fillText("◉ REFUGIO ACTIVO",6,14);
  }
}

/* ================= BUCLE ================= */
function frame(ts){
  const dt=Math.min((ts-lastTs)/1000||0.016, 0.033); lastTs=ts;
  if(state==="playing" && player){
    moveEntity(player,dt,true);
    enemies.forEach(e=>{
      if(e.inactive>0){ e.inactive-=dt; if(e.inactive<=0){ const s=e.spawn; e.x=center(s.x); e.y=center(s.y); e.dir={x:-1,y:0}; } return; }
      moveEntity(e,dt,false);
    });
    if(frightTimer>0){ frightTimer-=dt; if(frightTimer<=0) ghostChain=0; }
    eatAtPlayer();
    if(state==="playing") checkCollisions();
  } else if(state==="caught"){
    caughtTimer-=dt;
    if(caughtTimer<=0 && lives>=0){
      buildLevelKeep(level); overlaysHide(); state="playing"; updateHUD();
    }
  }
  draw(ts);
  requestAnimationFrame(frame);
}
function buildLevelKeep(lv){ // reinicia posiciones sin reconstruir puntos ni puntaje
  resetPositions();
}
function overlaysHide(){ overlay.hidden=true; }

/* ================= CONTROLES ================= */
const KEYMAP={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0},
  w:{x:0,y:-1},s:{x:0,y:1},a:{x:-1,y:0},d:{x:1,y:0},W:{x:0,y:-1},S:{x:0,y:1},A:{x:-1,y:0},D:{x:1,y:0}};
function setDir(d){ if(player && state==="playing"){ player.nextDir={...d};
  // giro inmediato si ya está alineado (más responsivo)
  if(atCenter(player,4)){ player.x=center(tileOf(player).x); player.y=center(tileOf(player).y); } } }
addEventListener("keydown",ev=>{
  if(KEYMAP[ev.key]){ ev.preventDefault(); setDir(KEYMAP[ev.key]); }
  else if(ev.key==="p"||ev.key==="P"||ev.key==="Escape") pauseToggle();
  else if(ev.key==="r"||ev.key==="R") startRun(species.id);
  else if((ev.key==="Enter"||ev.key===" ") && state==="menu"){ ev.preventDefault(); startRun("puma"); }
});
let touchStart=null;
canvas.addEventListener("touchstart",ev=>{ const t=ev.touches[0]; touchStart={x:t.clientX,y:t.clientY}; },{passive:true});
canvas.addEventListener("touchmove",ev=>{
  if(!touchStart) return; ev.preventDefault();
  const t=ev.touches[0], dx=t.clientX-touchStart.x, dy=t.clientY-touchStart.y;
  if(Math.hypot(dx,dy)<24) return;
  setDir(Math.abs(dx)>Math.abs(dy)?{x:Math.sign(dx),y:0}:{x:0,y:Math.sign(dy)});
  touchStart={x:t.clientX,y:t.clientY};
},{passive:false});
document.querySelectorAll(".dpad button[data-dir]").forEach(b=>{
  const map={up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}};
  b.addEventListener("pointerdown",ev=>{ ev.preventDefault(); setDir(map[b.dataset.dir]); });
});
$("padPause").onclick=()=>pauseToggle();
$("btnPause").onclick=()=>pauseToggle();
$("btnRestart").onclick=()=>startRun(species.id);
$("btnSound").onclick=ev=>{
  soundOn=!soundOn; ev.target.textContent=soundOn?"🔊 Sonido: on":"🔇 Sonido: off";
  if(soundOn) sfx.token();
};

/* ================= INICIO ================= */
buildLevel(1); player=mkEntity(9,17,{x:-1,y:0},132); enemies=[];
showMenu(); updateHUD();
requestAnimationFrame(frame);
