"use strict";
/* ============ utilidades ============ */
const $ = s => document.querySelector(s);
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function emit(event, extra){
  try{ parent.postMessage(Object.assign({type:'maipo-vinedo-game', event:event}, extra||{}), location.origin); }catch(e){}
}

/* ============ datos del Valle del Maipo (paradas del tour) ============ */
const SECTORES = {
  alto: {
    nombre:'Alto Maipo Andino', emoji:'🏔️', ruta:'Ruta 1 · parada 5',
    suelo:'Suelos coluviales: piedra y tierra que bajan de la cordillera.',
    clima:'Día caluroso, noche fresca: la uva madura lento y gana estructura.',
    bars:[['Calor del día',62],['Amplitud térmica',95],['Brisa pacífica',30]],
    fx:{calidad:8, rendimiento:0, sustent:0, bolsillo:0},
    cepas:{
      'Cabernet Sauvignon':{tipo:'tinto', notas:['Casis','Cereza negra','Grafito'],
        desc:'La cepa de montaña del Alto Maipo. Estructura, elegancia y gran potencial de guarda: la que puso a Chile en el mapa del vino fino.'},
      'Chardonnay de altura':{tipo:'blanco', notas:['Limón','Manzana verde','Almendra'],
        desc:'Precisión borgoñona a los pies de los Andes: acidez viva y elegancia, del estilo tenso y mineral al más amplio y mantecoso.'}
    }
  },
  central: {
    nombre:'Maipo Central Histórico', emoji:'🌞', ruta:'Ruta 2 · parada 18',
    suelo:'Suelos aluviales profundos de la depresión intermedia, entre Buin, Paine y Talagante.',
    clima:'Corazón cálido del valle: madurez generosa y vinos redondos, de mesa.',
    bars:[['Calor del día',90],['Amplitud térmica',45],['Brisa pacífica',40]],
    fx:{calidad:0, rendimiento:8, sustent:0, bolsillo:4},
    cepas:{
      'Carmenère':{tipo:'tinto', notas:['Ciruela','Pimienta dulce','Zarzamora'],
        desc:'La cepa emblema de Chile, dada por perdida en Burdeos y redescubierta aquí. Textura aterciopelada y carácter propio del Maipo Central.'},
      'Syrah de Talagante':{tipo:'tinto', notas:['Pimienta negra','Fruta negra','Violeta'],
        desc:'El acento de las microbodegas de Talagante: partidas pequeñas, expresión de terroir central y copa con especias.'}
    }
  },
  pacifico: {
    nombre:'Pacific Maipo', emoji:'🌊', ruta:'Ruta 3 · parada 26',
    suelo:'Valle abierto hacia la costa: Isla de Maipo, Padre Hurtado y Melipilla.',
    clima:'La brisa del océano baja hasta las viñas: frescura, salinidad y acidez tensa.',
    bars:[['Calor del día',55],['Amplitud térmica',40],['Brisa pacífica',95]],
    fx:{calidad:3, rendimiento:3, sustent:6, bolsillo:0},
    cepas:{
      'Sauvignon Blanc':{tipo:'blanco', notas:['Cítricos','Maracuyá','Hierbas frescas'],
        desc:'El blanco de la tensión salina: vivo, aromático y gastronómico, para acompañar la mesa del Pacífico.'},
      'Chardonnay costero':{tipo:'blanco', notas:['Pera','Manzana','Sal marina'],
        desc:'Frescura oceánica en copa: fruta blanca crujiente con un fondo mineral que habla de la brisa del oeste.'}
    }
  }
};
const CULTIVOS = {
  convencional:{nombre:'Convencional', tag:'Control y regularidad', yieldText:'Rendimiento de referencia · 100 %',
    pros:['Trabajo predecible y costos controlados'], cons:['Más dependencia de productos de síntesis'],
    fx:{calidad:0, rendimiento:0, sustent:-6, bolsillo:0}},
  organico:{nombre:'Orgánico', tag:'Sin productos de síntesis', yieldText:'Rendimiento −15 %',
    pros:['Suelo vivo','Sin pesticidas de síntesis','El mercado lo revaloriza'], cons:['Rendimientos más variables','Más trabajo manual'],
    fx:{calidad:3, rendimiento:-15, sustent:14, bolsillo:-3}},
  biodinamico:{nombre:'Biodinámico', tag:'Cosmos, suelo y viña en armonía', yieldText:'Rendimiento −25 %',
    pros:['Suelo y planta en equilibrio','Vinos con identidad de lugar'], cons:['Rendimientos más variables','Requiere dedicación total todo el año'],
    fx:{calidad:5, rendimiento:-25, sustent:20, bolsillo:-6}}
};
/* Viñas reales recomendables según el perfil (nº de parada en el tour) */
const RECO = {
  altoTintoLargo:[['Don Melchor (1987)','14','El vino número 1 del mundo: Cabernet de montaña en Puente Alto.'],
    ['Almaviva (1996)','15','Rothschild y Concha y Toro: el ensamble de autor del Alto Maipo.'],
    ['Viñedo Chadwick (1992)','16','Los 99 puntos del Alto Maipo, en cata técnica privada.']],
  altoBlanco:[['William Fevre (1992)','13','Precisión francesa: Chardonnay y Pinot Noir de altura.'],
    ['Aquitania (1990)','7','Un château francés a los pies de los Andes.'],
    ['Viña Don Melchor (1987)','14','Para contrastar el tinto de montaña en su cima.']],
  altoGeneral:[['Cousiño Macul (1856)','6','La única propiedad del siglo XIX aún en familia, en Peñalolén.'],
    ['Concha y Toro (1883)','9','El Casillero del Diablo y la cuna de Pirque.'],
    ['Haras de Pirque (1992)','11','La bodega con forma de herradura frente al valle.']],
  centralCarmenere:[['Viña Carmen (1850)','20','La primera bodega de Chile y el redescubrimiento del Carmenère.'],
    ['Viña Santa Rita (1880)','19','Casona pompeyana, Museo Andino y parque centenario.'],
    ['Viña Undurraga (1885)','21','El parque de un paisajista francés en Talagante.']],
  centralGeneral:[['Viña Tarapacá (1874)','22','Casona toscana en Isla de Maipo y tintos de guarda.'],
    ['Viña Santa Rita (1880)','19','Patrimonio de excepción en Alto Jahuel, Buin.'],
    ['Viña Undurraga (1885)','21','Jardines botánicos y cavas subterráneas en Talagante.']],
  pacifico:[['De Martino (1934)','27','Tinajas de greda y parras sin injertar en Isla de Maipo.'],
    ['TerraMater (1996)','28','Zinfandel, Sangiovese y el restaurante Zinfandel.'],
    ['Viña Chocalán','33','La huella costera hacia Melipilla: vinos de brisa y sal.']]
};

/* ============ estado ============ */
const S = {
  paso:0, total:12, nombre:'', sector:null, cepa:null, cultivo:null,
  ind:{calidad:50, rendimiento:50, sustent:50, bolsillo:60},
  decisiones:{}, helada:null, vendimiaClima:null
};
function aplicar(fx){
  for(const k in fx){ S.ind[k] = clamp(S.ind[k] + fx[k], 2, 98); }
}
function fxChips(fx){
  const nombres={calidad:'Calidad',rendimiento:'Rendimiento',sustent:'Sustentabilidad',bolsillo:'Bolsillo'};
  return Object.keys(fx).map(k=>{
    const v=fx[k]; if(!v) return '';
    return '<span class="fxchip '+(v>0?'pos':'neg')+'">'+nombres[k]+' '+(v>0?'+':'')+v+'</span>';
  }).join('');
}
function barrasIndicadores(){
  const filas=[
    ['calidad','🍷 Calidad','f-calidad'],['rendimiento','🍇 Rendimiento','f-rend'],
    ['sustent','🌱 Sustentabilidad','f-sust'],['bolsillo','💶 Bolsillo','f-bols']
  ];
  return '<div class="indicators"><h3>INDICADORES DE TU VIÑA</h3>'+
    filas.map(f=>'<div class="ind-row"><span class="lbl">'+f[1]+'</span>'+
      '<span class="track"><span class="fill '+f[2]+'" style="display:block;height:100%;width:'+S.ind[f[0]]+'%"></span></span>'+
      '<span class="val">'+S.ind[f[0]]+'</span></div>').join('')+'</div>';
}
function mentorHTML(cita){
  return '<div class="mentor"><div class="avatar" aria-hidden="true">🧑‍🌾</div><div>'+
    '<div class="who">MATEO · TU MENTOR VITICULTOR</div>'+
    '<div class="quote">«'+esc(cita)+'»</div></div></div>';
}
function cabecera(tituloKicker, subtitulo){
  const pct = Math.round((S.paso+1)/S.total*100);
  return '<div class="progress-row"><span class="kicker">'+tituloKicker+'</span>'+
    (S.paso>0?'<button type="button" class="backbtn" id="btnBack">← Etapa anterior</button>':'')+
    '<span class="stepnum">'+(S.paso+1)+' / '+S.total+'</span></div>'+
    '<div class="pbar"><i style="width:'+pct+'%"></i></div>'+
    (subtitulo||'');
}
function bindBack(fn){ const b=$('#btnBack'); if(b) b.addEventListener('click', fn); }

/* ============ pantallas: creación (como «nouvelle» en el original) ============ */
function renderIntro(){
  S.paso=0;
  $('#card').innerHTML = cabecera('NUEVA VIÑA · VALLE DEL MAIPO')+
    '<div style="text-align:center;padding:6px 0 2px"><div style="font-size:54px" aria-hidden="true">🍇</div></div>'+
    '<h1 style="text-align:center">Encantado de conocerte</h1>'+
    '<p class="lead" style="text-align:center;max-width:520px;margin-left:auto;margin-right:auto">'+
    'Hola, soy <b>Mateo</b>. Llevo veinte años trabajando la viña en el Maipo y seré tu mentor. '+
    'Juntos vamos a crear tu viña y tu vino, <b>del río a la copa</b>, tal como lo hace el valle chileno: '+
    'agua andina, parras de pie franco que nunca conocieron la filoxera y decisiones en cada estación.</p>'+
    mentorHTML('De la tierra a la copa, amigo: en cada etapa decides tú. Yo te cuento el oficio.')+
    '<div class="actions" style="justify-content:center"><button type="button" class="bigbtn" id="btnGo">Crear mi viña →</button></div>';
  $('#btnGo').addEventListener('click', ()=>{ emit('start'); renderNombre(); });
}
function renderNombre(){
  S.paso=1;
  $('#card').innerHTML = cabecera('NUEVA VIÑA · BIENVENIDA')+
    '<h2>Le damos la bienvenida a la viña</h2>'+
    '<p class="lead">Antes de plantar la primera parra, cuéntame quién eres y cómo se llamará tu bodega.</p>'+
    '<label class="flabel" for="inpNombre">Nombre de tu bodega</label>'+
    '<input class="namein" id="inpNombre" type="text" maxlength="34" placeholder="Ejemplo: Viña del Explorador" autocomplete="off">'+
    '<p class="lead" style="font-size:13px;margin-top:10px">Si lo dejas en blanco, la bautizaremos <b>Viña del Explorador</b>.</p>'+
    '<div class="actions"><button type="button" class="bigbtn" id="btnNext">Continuar →</button></div>';
  const inp=$('#inpNombre'); inp.value=S.nombre||'';
  inp.focus();
  $('#btnNext').addEventListener('click', ()=>{
    S.nombre = inp.value.trim() || 'Viña del Explorador';
    renderSector();
  });
  bindBack(renderIntro);
}
function renderSector(){
  S.paso=2;
  const cards = Object.keys(SECTORES).map(key=>{
    const s=SECTORES[key];
    const bars = s.bars.map(b=>'<div class="row"><span style="width:118px;flex:none">'+b[0]+'</span>'+
      '<span class="bar"><i style="width:'+b[1]+'%"></i></span></div>').join('');
    return '<button type="button" class="opt" data-sector="'+key+'">'+
      '<span class="t">'+s.emoji+' '+s.nombre+'</span>'+
      '<span class="d">'+s.suelo+' '+s.clima+'</span>'+
      '<span class="meta">📍 '+s.ruta+'</span>'+
      '<span class="statbars">'+bars+'</span></button>';
  }).join('');
  $('#card').innerHTML = cabecera('NUEVA VIÑA · EL TERRUÑO')+
    '<h2>¿Dónde plantar tus parras?</h2>'+
    '<p class="lead">Una sola cuenca, tres mundos. Cada sector tiene su suelo, su clima y su carácter: tócalo para elegirlo.</p>'+
    '<div class="opts cols3">'+cards+'</div>'+
    '<div id="sectorDetail"></div>'+
    '<div class="actions"><button type="button" class="bigbtn" id="btnNext" disabled>Continuar →</button></div>';
  document.querySelectorAll('[data-sector]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('[data-sector]').forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
      S.sector = btn.getAttribute('data-sector');
      const s=SECTORES[S.sector];
      $('#sectorDetail').innerHTML =
        '<div class="outcome good"><b>'+s.emoji+' '+esc(s.nombre)+'</b>'+esc(s.clima)+
        ' Lo verás en detalle en la <b>'+esc(s.ruta)+'</b> de esta misma audioguía.</div>';
      $('#btnNext').disabled=false;
    });
  });
  $('#btnNext').addEventListener('click', ()=>renderCepa());
  bindBack(renderNombre);
}
function renderCepa(){
  S.paso=3;
  const sec = SECTORES[S.sector];
  const cards = Object.keys(sec.cepas).map(nombre=>{
    const c=sec.cepas[nombre];
    return '<button type="button" class="opt" data-cepa="'+esc(nombre)+'">'+
      '<span class="t">'+esc(nombre)+' <span class="badge-type'+(c.tipo==='blanco'?' white':'')+'">'+c.tipo.toUpperCase()+'</span></span>'+
      '<span class="d">'+esc(c.desc)+'</span>'+
      '<span class="notes">'+c.notas.map(n=>'<span>'+esc(n)+'</span>').join('')+'</span></button>';
  }).join('');
  $('#card').innerHTML = cabecera('NUEVA VIÑA · LA CEPA')+
    '<h2>Tu variedad</h2><p class="lead">En el '+esc(sec.nombre)+', dos variedades se te ofrecen. '+
    '¿Cuál contará este terruño a través de ti?</p>'+
    '<div class="opts">'+cards+'</div>'+
    '<div class="actions"><button type="button" class="bigbtn" id="btnNext" disabled>Continuar →</button></div>';
  document.querySelectorAll('[data-cepa]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('[data-cepa]').forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
      S.cepa = btn.getAttribute('data-cepa');
      $('#btnNext').disabled=false;
    });
  });
  $('#btnNext').addEventListener('click', ()=>renderCultivo());
  bindBack(renderSector);
}
function renderCultivo(){
  S.paso=4;
  const cards = Object.keys(CULTIVOS).map(key=>{
    const c=CULTIVOS[key];
    return '<button type="button" class="opt" data-cultivo="'+key+'">'+
      '<span class="t">'+esc(c.nombre)+'</span>'+
      '<span class="d">'+esc(c.tag)+'</span>'+
      '<span class="yield">'+esc(c.yieldText)+'</span>'+
      '<span class="procon" style="display:none" data-pc="'+key+'">'+
        '<span class="p">VENTAJAS<br>'+c.pros.map(p=>'✓ '+esc(p)).join('<br>')+'</span><br>'+
        '<span class="c">RETOS<br>'+c.cons.map(p=>'− '+esc(p)).join('<br>')+'</span></span></button>';
  }).join('');
  $('#card').innerHTML = cabecera('NUEVA VIÑA · MODO DE CULTIVO')+
    '<h2>Modo de cultivo</h2>'+
    '<p class="lead">Cómo trabajas la viña marca el rendimiento y el carácter del vino. En el Maipo conviven los tres caminos: '+
    'de la bodega tradicional a la biodinámica pionera de Antiyal (parada 38).</p>'+
    '<div class="opts cols3">'+cards+'</div>'+
    '<div class="actions"><button type="button" class="bigbtn" id="btnNext" disabled>Plantar mi viña 🌱</button></div>';
  document.querySelectorAll('[data-cultivo]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('[data-cultivo]').forEach(b=>{b.classList.remove('selected'); b.querySelector('[data-pc]').style.display='none';});
      btn.classList.add('selected');
      btn.querySelector('[data-pc]').style.display='block';
      S.cultivo = btn.getAttribute('data-cultivo');
      $('#btnNext').disabled=false;
    });
  });
  $('#btnNext').addEventListener('click', ()=>{
    /* base según sector + cultivo */
    aplicar(SECTORES[S.sector].fx);
    aplicar(CULTIVOS[S.cultivo].fx);
    S.decisiones.cultivo = S.cultivo;
    emit('planted', {sector:S.sector, cepa:S.cepa, cultivo:S.cultivo});
    renderNacimiento();
  });
  bindBack(renderCepa);
}
function renderNacimiento(){
  $('#card').innerHTML = cabecera('TU VIÑA ECHA RAÍCES')+
    '<div style="text-align:center;padding:10px 0 2px"><div style="font-size:52px" aria-hidden="true">🌱</div></div>'+
    '<h1 style="text-align:center">La '+esc(S.nombre)+' ha nacido</h1>'+
    '<p class="lead" style="text-align:center;max-width:560px;margin-left:auto;margin-right:auto">'+
    'Enhorabuena. Ya estás al frente de tu viña en el <b>'+esc(SECTORES[S.sector].nombre)+'</b>, '+
    'con <b>'+esc(S.cepa)+'</b> en modo <b>'+esc(CULTIVOS[S.cultivo].nombre.toLowerCase())+'</b>. '+
    'Manos a la obra: vas a seguirla estación a estación y moldearla, decisión a decisión, hasta el vino que llevará tu firma.</p>'+
    mentorHTML('Un año de viña se vive en cuatro estaciones. Empecemos en invierno, cuando la parra descansa y se poda.')+
    '<div class="actions" style="justify-content:center"><button type="button" class="bigbtn" id="btnGo">Ver mi viña y empezar el año →</button></div>';
  $('#btnGo').addEventListener('click', ()=>renderDecision(0));
}

/* ============ pantallas: el año de viña (decisiones por estación) ============ */
function opcionesDecision(idx){
  const esTinto = SECTORES[S.sector].cepas[S.cepa].tipo==='tinto';
  const D = {
    poda:{
      kicker:'ESTACIÓN 1 · INVIERNO', titulo:'✂️ La poda',
      mentor:'En invierno la vid descansa: la savia bajó a las raíces, como en nuestras parras de pie franco. Suprimimos los sarmientos del año pasado y elegimos cuánta madera queda.',
      pregunta:'¿Qué estrategia de poda?',
      opciones:[
        {id:'corta', label:'Prestigio · poda corta', desc:'Menos racimos, pero la savia se concentra: uvas de mayor calidad.', fx:{calidad:12, rendimiento:-10, bolsillo:-4}},
        {id:'larga', label:'Rendimiento · poda larga', desc:'Más yemas, más racimos: cosecha abundante y honesta.', fx:{calidad:-7, rendimiento:13, bolsillo:2}},
        {id:'cuadrilla', label:'Cuadrilla experimentada', desc:'Trabajo prolijo y parejo en todo el cuartel. La cuadrilla cobra, pero no falla.', fx:{calidad:6, rendimiento:4, bolsillo:-10}}
      ]},
    helada:{
      kicker:'ESTACIÓN 2 · PRIMAVERA', titulo:'🌱 El despertar y la helada',
      mentor:'La savia sube, rezuma en los sarmientos —los «lloros» de la vid— y las yemas se abren. Pero una noche fría de primavera en el cajón del Maipo puede llevarse los brotes en una hora.',
      pregunta:'¿Qué haces frente al riesgo de helada primaveral?',
      opciones:[
        {id:'proteger', label:'Proteger los brotes', desc:'Riego por aspersión y vigilias de madrugada. Caro, pero la viña duerme tranquila.', fx:{calidad:2, rendimiento:0, bolsillo:-9}},
        {id:'confiar', label:'Confiar en el sol del Maipo', desc:'Apostar a que la noche pasa de largo. El cielo reparte su carta… y a veces cobra.', fx:{calidad:0, rendimiento:0, bolsillo:0}, azar:true}
      ]},
    riego:{
      kicker:'ESTACIÓN 3 · VERANO', titulo:'☀️ El agua del río',
      mentor:'El Maipo es la espina dorsal del terroir: el agua andina baja fría y los canales ancestrales la reparten con precisión (parada 2). Cuánta agua des a la parra decide el carácter de la uva.',
      pregunta:'¿Cómo riegas este verano?',
      opciones:[
        {id:'deficit', label:'Riego deficitario controlado', desc:'Agua justa y medida: uvas pequeñas, concentradas, de gran calidad. Exige oficio.', fx:{calidad:11, rendimiento:-6, sustent:5, bolsillo:-3}},
        {id:'generoso', label:'Riego generoso', desc:'Nunca falta el agua: plantas felices y racimos grandes, pero más diluidos.', fx:{calidad:-6, rendimiento:12, sustent:-6, bolsillo:0}},
        {id:'goteo', label:'Goteo eficiente por canales', desc:'La tradición del riego andino con tecnología actual: ahorra agua y cuida el suelo.', fx:{calidad:4, rendimiento:4, sustent:12, bolsillo:-5}}
      ]},
    vendimia:{
      kicker:'ESTACIÓN 4 · VENDIMIA', titulo:'🧺 El momento justo',
      mentor:'La fecha de la vendimia se decide cada mañana observando las uvas, el tiempo y tu instinto. Es una decisión irreversible: no puedes esperar si llega la lluvia, ni adelantarte si falta sol.',
      pregunta:'¿Cuándo cosechas?',
      opciones:[
        {id:'temprana', label:'Vendimia temprana', desc:'Uvas frescas y ácidas: vino tenso, poco alcohólico, de placer inmediato.', azucar:-1, fx:{calidad:2, rendimiento:3, bolsillo:0}},
        {id:'justa', label:'Vendimia en el punto justo', desc:'El equilibrio entre azúcar y acidez, como mandan los consejos del oficio.', azucar:0, fx:{calidad:9, rendimiento:2, bolsillo:0}},
        {id:'tardia', label:'Vendimia tardía', desc:'Uvas pasadas de madurez: vino amplio y cálido, con algo menos de volumen.', azucar:2, fx:{calidad:-3, rendimiento:-8, bolsillo:0}}
      ]},
    maceracion:{
      kicker:'BODEGA · VINIFICACIÓN', titulo:'🍷 La maceración',
      mentor: esTinto
        ? 'El mosto acaba de correr, pero nada está decidido: el color y los taninos duermen en el hollejo y en las pepitas. La maceración es el tiempo de contacto con esas pieles.'
        : 'Para un blanco buscamos frescura: la uva pasa pronto a la prensa y el mosto deja las pieles enseguida, casi sin maceración.',
      pregunta: esTinto ? '¿Cuánto tiempo dejo el mosto con los hollejos?' : '¿Cómo prenso la uva blanca?',
      opciones: esTinto ? [
        {id:'corta', label:'Maceración corta · 4 a 5 días', desc:'Color medio, taninos suaves y fruta en primer plano: vino vivo, para beber joven.', fx:{calidad:4, rendimiento:4, bolsillo:2}},
        {id:'larga', label:'Maceración larga · 2 a 3 semanas', desc:'Color profundo y taninos firmes: materia para un vino de guarda, más austero de joven.', fx:{calidad:12, rendimiento:-4, bolsillo:-5}}
      ] : [
        {id:'directo', label:'Prensado directo y suave', desc:'Mosto claro y vivo, sin maceración: la columna vertebral de un gran blanco fresco.', fx:{calidad:9, rendimiento:-2, bolsillo:-2}},
        {id:'rendimiento', label:'Prensado de rendimiento', desc:'Más mosto de cada racimo: volumen honesto, algo menos de finura.', fx:{calidad:-4, rendimiento:11, bolsillo:2}}
      ]},
    levaduras:{
      kicker:'BODEGA · FERMENTACIÓN', titulo:'🧫 Las levaduras',
      mentor:'Son las levaduras las que transforman el azúcar de la uva en alcohol. Puedes confiar en las que la naturaleza depositó en la pruina de la baya, o añadir levaduras seleccionadas para guiar la fermentación.',
      pregunta:'¿En qué confías para tu fermentación?',
      opciones:[
        {id:'autoctonas', label:'Levaduras autóctonas', desc:'Las de la pruina y las de la bodega llevan la fermentación: el terruño se expresa libre, una vía exigente y más arriesgada.', fx:{calidad:8, rendimiento:-3, sustent:7, bolsillo:0}},
        {id:'seleccionadas', label:'Levaduras seleccionadas', desc:'Una cepa escogida conduce una fermentación segura y regular: estilo nítido, fiel cada año.', fx:{calidad:4, rendimiento:6, sustent:-3, bolsillo:-4}}
      ]},
    crianza:{
      kicker:'BODEGA · CRIANZA', titulo:'🛢️ La crianza',
      mentor:'Tu vino está hecho, pero todavía reposa y se afina. El recipiente de la crianza firma su carácter final… y en el Maipo tenemos tres tradiciones vivas.',
      pregunta:'¿Dónde crías tu vino?',
      opciones:[
        {id:'acero', label:'Estanque de acero', desc:'La fruta en primer plano, sin madera: vino vivo y listo para beber joven.', fx:{calidad:2, rendimiento:6, sustent:2, bolsillo:6}},
        {id:'barrica', label:'Barrica de roble', desc:'Vainilla y cacao terciarios, complejidad y guarda. La parte de los ángeles se lleva su evaporación.', fx:{calidad:12, rendimiento:-7, sustent:0, bolsillo:-11}},
        {id:'tinaja', label:'Tinaja de greda', desc:'La tradición de De Martino (parada 27): textura, mínima intervención y suelo en la copa.', fx:{calidad:8, rendimiento:0, sustent:12, bolsillo:-4}}
      ]}
  };
  return D[idx];
}
const ORDEN = ['poda','helada','riego','vendimia','maceracion','levaduras','crianza'];
function renderDecision(idx){
  const d = opcionesDecision(ORDEN[idx]);
  S.paso = 5 + idx;
  let sel = null;
  $('#card').innerHTML = cabecera(d.kicker) + barrasIndicadores() +
    '<h2>'+esc(d.titulo)+'</h2>' + mentorHTML(d.mentor) +
    '<p class="lead" style="font-weight:700;color:var(--ink)">'+esc(d.pregunta)+'</p>'+
    '<div class="opts">'+ d.opciones.map(o=>
      '<button type="button" class="opt" data-opt="'+o.id+'">'+
      '<span class="t">'+esc(o.label)+'</span>'+
      '<span class="d">'+esc(o.desc)+'</span>'+
      '<span class="fxchips" style="margin-top:8px">'+fxChips(o.fx)+'</span></button>').join('') +'</div>'+
    '<div class="actions"><button type="button" class="bigbtn" id="btnNext" disabled>Continuar →</button></div>';
  document.querySelectorAll('[data-opt]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('[data-opt]').forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
      sel = d.opciones.find(o=>o.id===btn.getAttribute('data-opt'));
      $('#btnNext').disabled=false;
    });
  });
  $('#btnNext').addEventListener('click', ()=>{
    if(!sel) return;
    S.decisiones[d.kicker==='ESTACIÓN 4 · VENDIMIA'?'vendimia':ORDEN[idx]] = sel.id;
    const esHelada = ORDEN[idx]==='helada';
    if(esHelada && sel.azar){
      /* carta del clima: la helada pega o pasa de largo */
      if(Math.random() < 0.38){
        S.helada = 'pego';
        aplicar({calidad:-10, rendimiento:-34, bolsillo:-4});
      } else {
        S.helada = 'paso';
        aplicar({calidad:3, rendimiento:4, bolsillo:2});
      }
      renderHeladaResultado(idx, sel);
      return;
    }
    aplicar(sel.fx);
    emit('decision', {step:ORDEN[idx], choice:sel.id, ind:Object.assign({}, S.ind)});
    avanzar(idx);
  });
  bindBack(()=>{ if(idx===0) renderNacimiento(); else renderDecision(idx-1); });
  window.scrollTo({top:0, behavior:'smooth'});
}
function bindBackDecision(idx){ /* compat: el botón ya quedó enlazado en renderDecision */ }
function renderHeladaResultado(idx, sel){
  const pego = S.helada==='pego';
  $('#card').innerHTML = cabecera('ESTACIÓN 2 · PRIMAVERA') + barrasIndicadores() +
    '<h2>🌱 El despertar y la helada</h2>' +
    '<div class="outcome '+(pego?'bad':'good')+'"><b>'+(pego?'❄️ Helada de primavera en el cajón':'☀️ La noche pasó de largo')+'</b>'+
    (pego
      ? 'El termómetro bajó al amanecer y los brotes recién abiertos se quemaron con el hielo. La viña rebrotará —como rebrotan las parras del Maipo—, pero este año la cosecha será escasa.'
      : 'Amaneció despejado y los brotes siguieron creciendo. Apostaste al sol del Maipo… y esta vez el cielo jugó a tu favor.')+
    '<span class="fxchips">'+fxChips(pego?{calidad:-10,rendimiento:-34,bolsillo:-4}:{calidad:3,rendimiento:4,bolsillo:2})+'</span></div>'+
    mentorHTML(pego
      ? 'No nos engañemos, amigo: es un golpe duro. Pero el oficio de viñatero es también saber rehacerse. Sigue el año con calma.'
      : 'Así es este oficio: una parte se decide con las manos y otra con el cielo. Hoy te tocó a ti.')+
    '<div class="actions"><button type="button" class="bigbtn" id="btnNext">Seguir el año →</button></div>';
  $('#btnNext').addEventListener('click', ()=>{
    emit('decision', {step:'helada', choice:sel.id, helada:S.helada, ind:Object.assign({}, S.ind)});
    avanzar(idx);
  });
}
function avanzar(idx){
  if(idx+1 < ORDEN.length){ renderDecision(idx+1); }
  else { renderFinal(); }
}

/* ============ pantalla final: tu vino ============ */
function perfilFinal(){
  const cepaData = SECTORES[S.sector].cepas[S.cepa];
  const esTinto = cepaData.tipo==='tinto';
  const mac = S.decisiones.maceracion, cri = S.decisiones.crianza, lev = S.decisiones.levaduras, ven = S.decisiones.vendimia;
  let color = esTinto ? (mac==='larga'?92:58) : (mac==='directo'?30:42);
  let taninos = esTinto ? (mac==='larga'?85:46) + (cri==='barrica'?8:0) : 5;
  let acidez = (S.sector==='alto'?68 : S.sector==='pacifico'?72 : 50) + (ven==='temprana'?18 : ven==='tardia'?-16 : 4);
  let alcohol = (ven==='temprana'?11 : ven==='tardia'?15 : 13.5) + (esTinto?0.5:-0.5);
  let guarda = (esTinto?40:22) + (mac==='larga'?30:0) + (cri==='barrica'?22 : cri==='tinaja'?12 : 0) + (S.sector==='alto'?12:0) + (S.ind.sustent>65?8:0);
  return {
    esTinto, color:clamp(color,5,98), taninos:clamp(taninos,3,97),
    acidez:clamp(acidez,8,96), alcohol:Math.round(alcohol*10)/10, guarda:clamp(guarda,5,98),
    primario: cepaData.notas,
    secundario: lev==='autoctonas' ? ['Pan tostado','Hierbas del huerto'] : ['Fruta limpia','Yogur suave'],
    terciario: cri==='barrica' ? ['Vainilla','Cacao'] : cri==='tinaja' ? ['Arcilla','Piedra mojada'] : ['(sin terciarios: vino joven)']
  };
}
function insigniaFinal(){
  if(S.ind.sustent>=72) return ['🌱','Guardián del pie franco','Tu manejo regenerativo dejó el suelo más vivo que como lo encontraste.'];
  if(S.ind.rendimiento<=30) return ['🍃','El año del guardián','El clima te quitó cosecha, pero la viña sigue en pie: como las parras del Maipo, rebrotará.'];
  if(S.decisiones.crianza==='barrica' && S.decisiones.maceracion==='larga') return ['🛢️','Maestro de la guarda','Maceración larga y barrica: construiste un vino para esperarlo con paciencia.'];
  if(S.sector==='alto') return ['🏔️','Enólogo de altura','Tu vino habla el idioma del piedemonte andino: piedra, amplitud térmica y cumbre.'];
  if(S.sector==='pacifico') return ['🌊','Navegante de la brisa','La brisa del Pacífico firma tu copa: frescura y tensión salina del oeste.'];
  return ['🏰','Primera añada del Maipo','Fundaste tu bodega y llegaste con tu vino hasta la copa. ¡Salud!'];
}
function recomendaciones(){
  const esTinto = SECTORES[S.sector].cepas[S.cepa].tipo==='tinto';
  let lista;
  if(S.decisiones.crianza==='tinaja') lista = RECO.pacifico.slice();
  else if(S.sector==='alto' && esTinto && S.decisiones.maceracion==='larga') lista = RECO.altoTintoLargo.slice();
  else if(S.sector==='alto' && !esTinto) lista = RECO.altoBlanco.slice();
  else if(S.sector==='alto') lista = RECO.altoGeneral.slice();
  else if(S.sector==='central' && S.cepa==='Carmenère') lista = RECO.centralCarmenere.slice();
  else if(S.sector==='central') lista = RECO.centralGeneral.slice();
  else lista = RECO.pacifico.slice();
  if(S.cultivo==='biodinamico' && !lista.some(r=>r[1]==='38')){
    lista[2] = ['Antiyal (1996)','38','La casa pionera de la biodinámica en Chile, en Paine.'];
  }
  if(S.cultivo==='organico' && !lista.some(r=>r[1]==='29') && S.sector!=='pacifico'){
    lista[2] = ['Odfjell Vineyards (1994)','29','Vinos orgánicos y tracción animal en Padre Hurtado.'];
  }
  return lista;
}
function renderFinal(){
  S.paso = S.total-1;
  const p = perfilFinal();
  const ins = insigniaFinal();
  const estrellas = S.ind.calidad>=78?5 : S.ind.calidad>=64?4 : S.ind.calidad>=50?3 : 2;
  const colorBottle = p.esTinto ? 'linear-gradient(180deg,#8E1B30,#4A0E1E)' : 'linear-gradient(180deg,#EBC26B,#C9932F)';
  const sectorCorto = S.sector==='alto'?'Alto Maipo':S.sector==='central'?'Maipo Central':'Pacific Maipo';
  const nombreVino = S.nombre + ' · ' + S.cepa + ' ' + sectorCorto;
  const barrasP = [
    ['Intensidad de color',p.color,'#6E1423'],['Taninos',p.taninos,'#B04E2A'],
    ['Acidez',p.acidez,'#C9922E'],['Potencial de guarda',p.guarda,'#2E6B3E']
  ];
  const reco = recomendaciones();
  $('#card').innerHTML = cabecera('TU VINO · AÑADA 2026') +
    '<h2>🍾 Tu cuvée está embotellada</h2>'+
    '<p class="lead">De la tierra a la copa, amigo: así se hace un vino del Maipo. Este es el perfil del que criaste con tus decisiones.</p>'+
    '<div class="finalgrid">'+
      '<div class="bottlewrap"><div class="bottle" role="img" aria-label="Botella de tu vino">'+
        '<div class="cork"></div><div class="neck" style="background:'+colorBottle+'"></div>'+
        '<div class="body" style="background:'+colorBottle+'"></div>'+
        '<div class="label"><div class="ln">'+esc(S.nombre)+'</div>'+
        '<div class="ls">'+esc(S.cepa.toUpperCase())+' · '+esc(sectorCorto.toUpperCase())+'<br>AÑADA 2026</div></div>'+
      '</div></div>'+
      '<div>'+
        '<div class="stars" aria-label="'+estrellas+' de 5 estrellas">'+'★'.repeat(estrellas)+'☆'.repeat(5-estrellas)+'</div>'+
        '<p style="margin:4px 0 0;font-size:13.5px;color:var(--ink-soft)">'+
          '<b style="color:var(--ink)">'+esc(nombreVino)+'</b> · Alcohol estimado '+p.alcohol+' % · '+
          (p.esTinto?'Tinto':'Blanco')+' · '+esc(SECTORES[S.sector].nombre)+'</p>'+
        '<div class="profilebars">'+ barrasP.map(b=>
          '<div class="ind-row"><span class="lbl" style="width:150px">'+b[0]+'</span>'+
          '<span class="track"><span style="display:block;height:100%;width:'+b[1]+'%;background:'+b[2]+'"></span></span>'+
          '<span class="val">'+b[1]+'</span></div>').join('') +'</div>'+
        '<p class="aromas"><b>Aromas primarios</b> (de la uva): '+p.primario.join(' · ')+'<br>'+
        '<b>Aromas secundarios</b> (de la fermentación): '+p.secundario.join(' · ')+'<br>'+
        '<b>Aromas terciarios</b> (de la crianza): '+p.terciario.join(' · ')+'</p>'+
      '</div>'+
    '</div>'+
    '<div class="insignia"><span class="medal" aria-hidden="true">'+ins[0]+'</span>'+
      '<span><b>¡Enhorabuena! Mateo te entrega una nueva insignia: '+esc(ins[1])+'.</b><br>'+esc(ins[2])+'</span></div>'+
    '<h3 style="font-family:Georgia,serif;margin:6px 0 2px">Tu vino te lleva a conocer…</h3>'+
    '<p class="lead" style="margin-bottom:4px">Según tu sector, tu cepa y tu crianza, estas tres paradas de la audioguía son tu próximo sorbo:</p>'+
    '<div class="reco">'+ reco.map(r=>
      '<a href="#parada-'+r[1]+'"><span class="num">'+r[1]+'</span><span><span class="rn">'+esc(r[0])+'</span><br><span class="rs">'+esc(r[2])+'</span></span></a>').join('') +'</div>'+
    '<div class="actions">'+
      '<button type="button" class="bigbtn" id="btnWin">🎉 Seguir la audioguía →</button>'+
      '<button type="button" class="ghostbtn" id="btnAgain">↺ Crear otra viña</button>'+
    '</div>'+
    '<div id="ruta"></div>';
  plan(reco);
  emit('win', {nombre:S.nombre, sector:S.sector, cepa:S.cepa, cultivo:S.cultivo,
    decisiones:Object.assign({}, S.decisiones), helada:S.helada,
    indicadores:Object.assign({}, S.ind), estrellas:estrellas, insignia:ins[1],
    recomendadas: reco.map(r=>r[1])});
  $('#btnWin').addEventListener('click', ()=>{ if(parent!==window)emit('close');else location.href='https://www.interpretaciondelpatrimonio.cl/tour/tour-valle-del-maipo'; });
  $('#btnAgain').addEventListener('click', ()=>location.reload());
  window.scrollTo({top:0, behavior:'smooth'});
}

/* ============ arranque ============ */
(function init(){
  if(parent!==window){
    document.body.classList.add('embed');
  }
  renderIntro();
})();
function plan(reco){
const box=$('#ruta'), all=[["Cousiño Macul", "Alto Maipo", "clasica"], ["Viña Aquitania", "Alto Maipo", "clasica"], ["Quebrada de Macul", "Alto Maipo", "natura"], ["Viña Concha y Toro", "Alto Maipo", "clasica"], ["Viña El Principal", "Alto Maipo", "gastronomica"], ["Haras de Pirque", "Alto Maipo", "monument"], ["Alyan Family Wines", "Alto Maipo", "gastronomica"], ["William Fevre", "Alto Maipo", "gastronomica"], ["Viña Don Melchor", "Alto Maipo", "monument"], ["Viña Almaviva", "Alto Maipo", "monument"], ["Viñeo Chadwick", "Alto Maipo", "monument"], ["Viña Pérez Cruz", "Alto Maipo", "gastronomica"], ["Viña Santa Rita", "Maipo Central", "museum"], ["Viña Carmen", "Maipo Central", "history"], ["Viña Undurraga", "Maipo Central", "monument"], ["Viña Tarapacá", "Maipo Central", "history"], ["Chateau Potrero Seco", "Maipo Central", "gastronomica"], ["Caviahue Wines", "Maipo Central", "gastronomica"], ["Ricardo Lowick Wines", "Maipo Central", "gastronomica"], ["Viña De Martino", "Pacific Maipo", "gastronomica"], ["Viña TerraMater", "Pacific Maipo", "gastronomica"], ["Odfjell Vineyards", "Pacific Maipo", "natura"], ["Viña Teillery", "Pacific Maipo", "gastronomica"], ["Viña Santa Ema", "Pacific Maipo", "gastronomica"], ["Rukumilla", "Pacific Maipo", "gastronomica"], ["Viña Chocalán", "Pacific Maipo", "gastronomica"], ["Viña San Pedro", "Patrimonio", "history"], ["Viña Santa Carolina", "Patrimonio", "monument"], ["Viña Cono Sur", "Patrimonio", "gastronomica"], ["Terranova Wines / Escudo Rojo", "Patrimonio", "gastronomica"], ["Antiyal", "Boutique", "natura"], ["Gandolini", "Boutique", "gastronomica"], ["Viña Laurent", "Boutique", "gastronomica"], ["Viña Monte María", "Boutique", "gastronomica"], ["Viñateros de Raíz", "Boutique", "gastronomica"], ["La Cantina Fantástica", "Boutique", "gastronomica"], ["Cerrillos", "Maipo", "natura"]];
box.innerHTML=`<h3>Planifica tu visita</h3><p>Organiza tus paradas por día. Confirma horarios, traslados y reservas con cada viña.</p>
<label>Zona <select id="zone"><option>Mis recomendaciones</option></select></label>
<label>Días <select id="days"><option>1</option><option selected>2</option><option>3</option></select></label>
<label>Visitas por día <select id="pace"><option>1</option><option selected>2</option><option>3</option></select></label>
<label>Estilo <select id="style"><option>Todos</option></select></label>
<div id="it"></div>
<button type="button" class="bigbtn" id="mail" aria-controls="mailOptions" aria-expanded="false">Enviar por correo</button>
<section id="mailOptions" hidden>
  <h3>Comparte tu itinerario</h3>
  <p>Elige dónde abrir el borrador. Agrega el destinatario y pulsa Enviar en tu correo.</p>
  <div class="actions">
    <a class="ghostbtn" id="gmail" target="_blank" rel="noopener noreferrer">Gmail</a>
    <a class="ghostbtn" id="outlook" target="_blank" rel="noopener noreferrer">Outlook</a>
    <a class="ghostbtn" id="deviceMail" target="_blank" rel="noopener noreferrer">Aplicación de correo</a>
  </div>
  <p>Si no se abre tu correo, copia el itinerario y pégalo en un mensaje.</p>
  <textarea id="routeText" aria-label="Itinerario para copiar" rows="6" readonly style="width:100%;padding:12px;border-radius:10px;font:inherit"></textarea>
  <button type="button" class="ghostbtn" id="copyRoute">Copiar itinerario</button>
  <p id="copyStatus" role="status"></p>
</section>`;
const panel=$('#mailOptions'), draft=$('#routeText');
$('#mail').onclick=()=>{
  panel.hidden=!panel.hidden;
  $('#mail').setAttribute('aria-expanded',String(!panel.hidden));
  if(!panel.hidden) panel.scrollIntoView({block:'nearest'});
};
$('#copyRoute').onclick=async()=>{
  try {
    await navigator.clipboard.writeText(draft.value);
    $('#copyStatus').textContent='Itinerario copiado.';
  } catch {
    draft.focus();
    draft.select();
    $('#copyStatus').textContent='Selecciona Copiar en el menú del dispositivo o pulsa Ctrl+C.';
  }
};
for(let [id,k] of [['zone',1],['style',2]])for(let t of new Set(all.map(x=>x[k])))$('#'+id).add(new Option(t,t));
function update(){
let z=$('#zone').value,n=+$('#pace').value,d=+$('#days').value,s=$('#style').value;
let a=$('#zone').selectedIndex?all.filter(x=>x[1]==z).sort((a,b)=>Number(b[2]==s)-Number(a[2]==s)).map(x=>x[0]):reco.map(x=>x[0]);
$('#style').disabled=!$('#zone').selectedIndex;
$('#it').innerHTML='';
for(let i=0;i<d&&a.length;i++){
let p=document.createElement('p');p.textContent='Día '+(i+1)+' · '+a.splice(0,Math.min(n,Math.ceil(a.length/(d-i)))).join(' → ');$('#it').append(p)}
const subject=encodeURIComponent('Mi itinerario por el Valle del Maipo');
draft.value=['Mi itinerario por el Valle del Maipo','',...Array.from($('#it').children,p=>p.textContent),'','Audioguía: https://www.interpretaciondelpatrimonio.cl/tour/tour-valle-del-maipo'].join('\n');
const body=encodeURIComponent(draft.value.replace(/\n/g,'\r\n'));
$('#gmail').href='https://mail.google.com/mail/?view=cm&fs=1&su='+subject+'&body='+body;
$('#outlook').href='https://outlook.live.com/mail/0/deeplink/compose?subject='+subject+'&body='+body;
$('#deviceMail').href='mailto:?subject='+subject+'&body='+body;
$('#copyStatus').textContent='';
}
box.onchange=update;update();
document.querySelectorAll('.reco a').forEach((a,i)=>{a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(reco[i][0].replace(/ *[(].*/,'')+', Chile');a.target='_blank';a.rel='noopener'})
}
