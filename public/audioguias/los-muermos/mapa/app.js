'use strict';
if(new URLSearchParams(location.search).get('embed')==='1')document.documentElement.classList.add('embedded');
const ROOT=location.origin;
const TOUR=ROOT+'/tour/tour-los-muermos-paraiso-perdido';
const MEDIA=ROOT+'/audio/narraciones/';
const stops=[
 {title:'Comuna de Los Muermos',category:'Historia y patrimonio',position:[788,525],file:'stop-muermos-1.mp3'},
 {title:'La costa de Los Muermos: el pasado y el presente de Estaquilla',category:'Historia y costa',position:[188,521],file:'stop-muermos-2.mp3'},
 {title:'Estaquilla y Dunas de Hua Huar',category:'Naturaleza',position:[193,367],file:'stop-muermos-3.mp3'},
 {title:'Gastronomía Muermina: recuerdos para el paladar',category:'Gastronomía',position:[257,559],file:'stop-muermos-4-ambiente.mp3'}
];
const places=[
 ['Los Muermos',788,525,0],['Estaquilla',188,521,1],['Hua Huar',193,367,2],['Dunas Hua-Huar',249,423,2],['Playa Hua-Huar',160,354,2],
 ['Llico Bajo',191,289],['Yerbas Buenas',391,257],['Rincón Anima',523,344],['La Esperanza',432,380],['Pescado',418,416],['Miramar',342,447],['La Pampina',253,453],['Cruce La Pampina',246,470],['Cementerio de alerces',317,410],['San Carlos',605,410],['Los Piques',548,437],['Cordillera Vieja',534,461],['Río Frío',847,311],['Cañitas',815,335],['Millaray',730,400],['Tambor Alto',305,519],['Tambor Bajo',483,553],['Bellavista',583,598],['Paraguay Chico',1014,583],['Caracol',786,651],['Ostiones',1035,695],['Playa Quillahua',150,600],['Playa Pinuno',196,673],['Putrautrao',335,653],['Cruce Cuatro Vientos',389,620],['Cruce Palihue',449,627],['Cruce Cumbre Alta',588,635],['Cruce Canelo',740,669],['Palihue',432,715],['Cumbre Alta',511,743],['Lepihue',528,774],['Huautrunes',681,775],['Quenuir',395,828],['Cululil',477,817],['Piedra Blanca',463,849],['La pasada',555,926],['Maullín',554,965],['Río Maullín',845,794]
].map(([name,x,y,stop])=>({name,x,y,stop}));
const views={
 comunal:{src:'mapa-comunal.webp',dim:[1121,958],origin:[17,17],alt:'Mapa comunal ilustrado de Los Muermos con caminos, localidades, ríos, playas y biodiversidad'},
 urbano:{src:'plano-urbano.webp',dim:[642,880],origin:[18,18],alt:'Plano urbano de Los Muermos, calles y servicios'},
 conectividad:{src:'conectividad.webp',dim:[429,253],origin:[1353,638],alt:'Ubicación geográfica y rutas de conectividad de Los Muermos'}
};
const $=id=>document.getElementById(id);
const viewport=$('viewport'),layer=$('maplayer'), markerLayer=$('markers'),audio=$('audio');
let view='comunal',current=0,zoom=1,left=0,top=0,fit=1,selectedPlace=null;
let intendedPlaying=false,loadingRequest=0;
const playIcon='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
const pauseIcon='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>';
const listeningIcon='<svg class="listenIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 13v-2a9 9 0 0118 0v2M3 13h3a2 2 0 012 2v3a2 2 0 01-2 2H5a2 2 0 01-2-2zm18 0h-3a2 2 0 00-2 2v3a2 2 0 002 2h1a2 2 0 002-2z"/></svg>';
function dimensions(){let m=views[view];return [m.dim[0]*fit*zoom,m.dim[1]*fit*zoom]}
function clamp(n,min,max){return Math.min(max,Math.max(min,n))}
function clampPosition(){let [w,h]=dimensions(),W=viewport.clientWidth,H=viewport.clientHeight;left=w<W?(W-w)/2:clamp(left,W-w,0);top=h<H?(H-h)/2:clamp(top,H-h,0)}
function paint(){let [w,h]=dimensions();clampPosition();layer.classList.toggle('tight',w<530);Object.assign(layer.style,{width:w+'px',height:h+'px',transform:'translate('+left+'px,'+top+'px)'});$('zoomvalue').textContent=Math.round(zoom*100)+'%';$('minus').disabled=zoom<=1;$('plus').disabled=zoom>=5}
function reset(){let m=views[view];fit=Math.min(viewport.clientWidth/m.dim[0],viewport.clientHeight/m.dim[1]);zoom=1;left=(viewport.clientWidth-m.dim[0]*fit)/2;top=(viewport.clientHeight-m.dim[1]*fit)/2;paint()}
function zoomAt(newZoom,x=viewport.clientWidth/2,y=viewport.clientHeight/2){let old=zoom;zoom=clamp(newZoom,1,5);left=x-(x-left)*zoom/old;top=y-(y-top)*zoom/old;paint()}
function relative(x,y){let m=views[view];return [(x-m.origin[0])/m.dim[0],(y-m.origin[1])/m.dim[1]]}
function addAt(el,x,y){let [p,q]=relative(x,y);el.style.left=p*100+'%';el.style.top=q*100+'%';markerLayer.appendChild(el)}
function focusAt(x,y,k=2.3){zoom=k;let [p,q]=relative(x,y),[w,h]=dimensions();left=viewport.clientWidth/2-p*w;top=viewport.clientHeight/2-q*h;paint()}
function makeStop(i,x,y){let el=document.createElement('button');el.className='marker'+(current===i?' selected':'');el.dataset.stop=i;el.title='Parada '+(i+1)+': '+stops[i].title;el.setAttribute('aria-label',el.title);el.setAttribute('aria-pressed',current===i);el.innerHTML='<span>'+(i+1)+'</span>';el.onclick=()=>chooseStop(i,true,false);addAt(el,x,y)}
function renderMarkers(){markerLayer.replaceChildren();
 if(view==='comunal'){
  places.forEach((p,i)=>{if(p.stop!==undefined&&[0,1,2].includes(p.stop)&&[ 'Los Muermos','Estaquilla','Hua Huar'].includes(p.name))return;let b=document.createElement('button');b.className='local-dot'+(selectedPlace===i?' loc-active':'');b.title=p.name;b.setAttribute('aria-label',p.name);b.hidden=!$('localtoggle').checked;b.onclick=()=>choosePlace(i,false);addAt(b,p.x,p.y)});
  stops.forEach((s,i)=>makeStop(i,...s.position));
  const secret=document.createElement('button');secret.type='button';secret.className='secret-hotspot';secret.setAttribute('aria-label','Abrir El Habitante Secreto del Río Llico');secret.setAttribute('aria-haspopup','dialog');secret.innerHTML='<span>+ Descubrir</span>';secret.onclick=openSecret;
  let [sx,sy]=relative(905,828);Object.assign(secret.style,{left:sx*100+'%',top:sy*100+'%',width:(220/views.comunal.dim[0]*100)+'%',height:(112/views.comunal.dim[1]*100)+'%'});markerLayer.appendChild(secret);
  if(selectedPlace!==null){let p=places[selectedPlace],label=document.createElement('span');label.className='loclabel';label.textContent=p.name;addAt(label,p.x,p.y)}
 }else if(view==='urbano'){makeStop(0,261,446)}
 else if(view==='conectividad'){makeStop(0,1645,738);makeStop(1,1517,749);makeStop(2,1517,720);makeStop(3,1543,762)}
}
function setView(v){if(!views[v])return;view=v;selectedPlace=null;document.querySelectorAll('.tab').forEach(t=>{let a=t.dataset.map===v;t.classList.toggle('active',a);t.setAttribute('aria-selected',a)});$('mapimg').src=views[v].src;$('mapimg').alt=views[v].alt;$('toggle-wrap').hidden=v!=='comunal';$('maphelp').innerHTML=v==='comunal'?'<strong>🎧</strong><span>Toca una parada o descubre al chungungo.</span>':v==='urbano'?'<strong>1</strong><span>Comuna de Los Muermos</span>':'<strong>🎧</strong><span>Rutas y accesos a las paradas.</span>';renderMarkers();reset()}
const list=$('stop-list');
stops.forEach((s,i)=>{let b=document.createElement('button');b.className='stop';b.dataset.index=i;b.innerHTML='<span class="number">'+(i+1)+'</span><span><strong></strong><small></small></span>'+listeningIcon;b.querySelector('strong').textContent=s.title;b.querySelector('small').textContent=s.category;b.onclick=()=>chooseStop(i,true,true);list.appendChild(b)});
function updateSelection(){document.querySelectorAll('.stop').forEach(b=>{let active=Number(b.dataset.index)===current;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});$('now-title').textContent=stops[current].title;$('now-category').textContent=stops[current].category;$('player-num').textContent='Parada '+(current+1)+' de 4';$('detail-link').href=TOUR+'/stop-muermos-'+(current+1);renderMarkers()}
function playAudio(){const request=++loadingRequest;intendedPlaying=true;$('status').textContent='Cargando narración…';let pending=audio.play();if(pending)pending.then(()=>{if(request===loadingRequest)$('status').textContent=''}).catch(()=>{if(request!==loadingRequest)return;intendedPlaying=false;updatePlay();$('status').textContent='No se pudo reproducir. Abre la parada oficial para escucharla.'})}
function chooseStop(i,autoplay=true,locate=false){
 if(i!==current){loadingRequest++;intendedPlaying=false;audio.pause();current=i;audio.src=MEDIA+stops[i].file;audio.load();audio.playbackRate=Number($('rate').value);$('progress').value='0';$('elapsed').textContent='00:00';$('duration').textContent='00:00';$('status').textContent=''}
 selectedPlace=null;if(locate&&view!=='comunal')setView('comunal');updateSelection();
 if(locate&&view==='comunal'&&zoom>1)focusAt(...stops[i].position,zoom);
 if(autoplay)playAudio()
}
function choosePlace(i,focus=true){let p=places[i];if(view!=='comunal')setView('comunal');selectedPlace=i;if(p.stop!==undefined){chooseStop(p.stop,false,false);selectedPlace=i}
 $('localtoggle').checked=true;renderMarkers();if(focus)focusAt(p.x,p.y,2.4);$('search').value=p.name;$('results').hidden=true;$('maphelp').innerHTML='<strong>⌖</strong><span></span>';$('maphelp').lastElementChild.textContent=p.name+(p.stop!==undefined?' · Parada '+(p.stop+1):' · Localidad o atractivo del mapa');}
function normalize(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/-/g,' ')}
function showResults(){let q=normalize($('search').value.trim());let rows=places.map((p,i)=>({...p,i})).filter(p=>!q||normalize(p.name).includes(q)).sort((a,b)=>a.name.localeCompare(b.name,'es'));let results=$('results');results.replaceChildren();if(!rows.length){let t=document.createElement('p');t.textContent='Sin localidades coincidentes.';results.appendChild(t)}rows.forEach(p=>{let b=document.createElement('button');b.type='button';let label=document.createElement('span');label.textContent=p.name;b.appendChild(label);if(p.stop!==undefined){let small=document.createElement('small');small.textContent='Parada '+(p.stop+1);b.appendChild(small)}b.onclick=()=>choosePlace(p.i);results.appendChild(b)});results.hidden=false}
$('search').addEventListener('focus',showResults);$('search').addEventListener('input',showResults);$('search').addEventListener('keydown',e=>{if(e.key==='Escape')$('results').hidden=true;if(e.key==='Enter'){e.preventDefault();$('results').querySelector('button')?.click()}});document.addEventListener('pointerdown',e=>{if(!$('placebox').contains(e.target))$('results').hidden=true});
$('localtoggle').onchange=renderMarkers;document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>setView(t.dataset.map));
$('plus').onclick=()=>zoomAt(zoom*1.35);$('minus').onclick=()=>zoomAt(zoom/1.35);$('reset').onclick=()=>{selectedPlace=null;$('search').value='';renderMarkers();reset();$('maphelp').innerHTML='<strong>🎧</strong><span>Toca una parada o descubre al chungungo.</span>'};
viewport.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();let rect=viewport.getBoundingClientRect();zoomAt(zoom*Math.exp(-e.deltaY*.005),e.clientX-rect.left,e.clientY-rect.top)}},{passive:false});
let pointers=new Map(),prevPinch=null,dragPos=null;
viewport.addEventListener('pointerdown',e=>{if(e.target.closest('button, input, a'))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});viewport.setPointerCapture(e.pointerId);viewport.classList.add('dragging');dragPos={x:e.clientX,y:e.clientY};if(pointers.size===2){let [a,b]=[...pointers.values()];prevPinch=Math.hypot(a.x-b.x,a.y-b.y)}});
viewport.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){let [a,b]=[...pointers.values()],d=Math.hypot(a.x-b.x,a.y-b.y),rect=viewport.getBoundingClientRect();if(prevPinch)zoomAt(zoom*d/prevPinch,(a.x+b.x)/2-rect.left,(a.y+b.y)/2-rect.top);prevPinch=d;dragPos=null}else if(pointers.size===1){if(dragPos){left+=e.clientX-dragPos.x;top+=e.clientY-dragPos.y;paint()}dragPos={x:e.clientX,y:e.clientY}}});
function endPointer(e){pointers.delete(e.pointerId);prevPinch=null;dragPos=pointers.size?[...pointers.values()][0]:null;if(!pointers.size)viewport.classList.remove('dragging')}
viewport.addEventListener('pointerup',endPointer);viewport.addEventListener('pointercancel',endPointer);
viewport.addEventListener('keydown',e=>{if(e.target!==viewport)return;let moves={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]};if(moves[e.key]){e.preventDefault();left+=moves[e.key][0];top+=moves[e.key][1];paint()}if(e.key==='+'||e.key==='=')zoomAt(zoom*1.35);if(e.key==='-')zoomAt(zoom/1.35)});
new ResizeObserver(()=>reset()).observe(viewport);
const format=t=>Number.isFinite(t)?Math.floor(t/60).toString().padStart(2,'0')+':'+Math.floor(t%60).toString().padStart(2,'0'):'00:00';
function updatePlay(){let p=audio.paused;$('play').innerHTML=p?playIcon:pauseIcon;$('play').setAttribute('aria-label',p?'Reproducir audio':'Pausar audio')}
$('play').onclick=()=>{if(audio.paused)playAudio();else{loadingRequest++;intendedPlaying=false;audio.pause();$('status').textContent=''}};
$('back').onclick=()=>{audio.currentTime=Math.max(0,audio.currentTime-10)};$('forward').onclick=()=>{if(Number.isFinite(audio.duration))audio.currentTime=Math.min(audio.duration,audio.currentTime+10)};
$('progress').oninput=e=>{if(Number.isFinite(audio.duration))audio.currentTime=Number(e.target.value)/100*audio.duration};$('rate').onchange=e=>audio.playbackRate=Number(e.target.value);
function times(){let d=audio.duration,t=audio.currentTime;$('elapsed').textContent=format(t);$('duration').textContent=format(d);$('progress').value=Number.isFinite(d)&&d>0?t/d*100:0}
audio.addEventListener('loadedmetadata',times);audio.addEventListener('durationchange',times);audio.addEventListener('timeupdate',times);audio.addEventListener('play',updatePlay);audio.addEventListener('pause',updatePlay);audio.addEventListener('playing',()=>{$('status').textContent='';updatePlay()});audio.addEventListener('ended',()=>{intendedPlaying=false;updatePlay();$('status').textContent=current===3?'Recorrido completado en esta parada.':'Parada finalizada. Elige otra para continuar.'});audio.addEventListener('error',()=>{if(intendedPlaying)$('status').textContent='Audio no disponible aquí. Usa el enlace a la parada oficial.';updatePlay()});
const dialog=$('dialog');document.querySelectorAll('[data-legend]').forEach(b=>b.onclick=()=>{$('dialog-title').textContent=b.dataset.title;$('dialog-img').src=b.dataset.legend;$('dialog-img').alt=b.dataset.title;dialog.showModal()});$('close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const secretDialog=$('secret-dialog');
function openSecret(){if(!secretDialog.open)secretDialog.showModal()}
document.querySelectorAll('[data-secret]').forEach(b=>{b.setAttribute('aria-haspopup','dialog');b.addEventListener('click',openSecret)});
$('secret-close').onclick=()=>secretDialog.close();
secretDialog.addEventListener('click',e=>{if(e.target===secretDialog){let r=secretDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)secretDialog.close()}});
$('secret-listen').onclick=()=>{secretDialog.close();chooseStop(2,true,true);if(innerWidth<=760)document.querySelector('.player').scrollIntoView({block:'start',behavior:'smooth'});};
$('secret-locate').onclick=()=>{secretDialog.close();if(view!=='comunal')setView('comunal');selectedPlace=null;focusAt(231,275,2.35);$('maphelp').innerHTML='<strong>⌖</strong><span>Sector Río Llico · ubicación referencial</span>';viewport.scrollIntoView({block:'center',behavior:'smooth'});viewport.focus({preventScroll:true})};
updateSelection();reset();
