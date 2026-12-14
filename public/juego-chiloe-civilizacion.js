
"use strict";
/* CHILOÉ: UNA HISTORIA INCREÍBLE — Civ por turnos en la Isla Grande */

const TOUR_URL = "https://www.interpretaciondelpatrimonio.cl/tour/tour-chiloe-magico";
const STOPS = [
  { id:"stop-chiloe-1", order:1, lat:-42.48278, lng:-73.76694, taxa:"", voiceName:"Catalina y Lorenzo (voces neuronales es-CL)", durationSeconds:88, stay:30,
    title:"Palafitos de Gamboa y el Borde Costero de Castro", subtitle:"Vida sobre el agua al compás de las mareas del Pacífico",
    img:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Palafitos_De_Castro_%2872870335%29.jpeg/1280px-Palafitos_De_Castro_%2872870335%29.jpeg",
    imgCaption:"Coloridos palafitos sobre el Fiordo de Castro reflejados en el agua",
    transcript:"Estás en el borde costero de Castro, frente a los palafitos de Gamboa. Antes de mirar las fachadas de colores, mira el suelo: bajo tus pies, la marea acaba de descubrir el fondo. En Chiloé, la diferencia entre marea alta y baja puede superar los seis metros.\n\n—Aquí uno pesca desde el balcón cuando el agua sube. Cuando baja, se camina por abajo.\n\nLos palafitos se construyeron sobre pilotes de maderas duras, luma y ciprés de las Guaitecas, anclados al fondo marino. Así, la casa queda a salvo de la marea y del suelo blando. Durante generaciones, familias de pescadores vivieron sobre el agua: la lancha amarrada al pie de la escalera, la ropa tendida al viento y el fuego encendido en la cocina.\n\n—La madera aguanta, pero hay que cuidarla. Cada cierto tiempo se cambian los pilotes.\n\nCastro creció de espaldas al agua y de cara al agua a la vez. Los palafitos son la estampa más célebre de Chiloé, pero también son una solución práctica: una casa que sube con la marea sin mojarse.\n\nCamina por la pasarela y observa los balcones, las escaleras y los colores. Piensa que cada casa fue construida por carpinteros que conocían el bosque y el mar. Antes de irte, mira cómo cambia el paisaje según la hora: la misma calle puede ser playa o canal.",
    trivia:"¿Sabías que las tejuelas de alerce llevan diseños decorativos? En las fachadas se ven figuras como punta de flecha, cola de castor y media luna. Cada diseño es una seña de identidad de los carpinteros y sus familias. La geometría decora y a la vez cuenta quién construyó.",
    tips:"Prueba la gastronomía tradicional en los cafés y bistrós ubicados dentro de los propios palafitos." },
  { id:"stop-chiloe-2", order:2, lat:-42.48194, lng:-73.7625, taxa:"", voiceName:"Catalina y Lorenzo (voces neuronales es-CL)", durationSeconds:75, stay:20,
    title:"Iglesia de San Francisco de Castro", subtitle:"La catedral de madera del archipiélago",
    img:"https://commons.wikimedia.org/wiki/Special:FilePath/Iglesia%20San%20Francisco%20de%20Castro%20%281%29.jpg?width=1280",
    imgCaption:"Torre de madera pintada de fucsia de la Iglesia de San Francisco de Castro",
    transcript:"Estás frente a la Plaza de Armas de Castro, delante de la iglesia de San Francisco. Levanta la vista hasta la torre: está cubierta de tejuelas y pintada de fucsia. Es la iglesia de madera más grande de Chiloé.\n\n—Todo esto es madera. No hay piedra que sostenga la torre.\n\nEl templo fue proyectado a inicios del siglo XX por el arquitecto italiano Eduardo Provasoli. Él trajo las formas del gótico europeo y las puso en manos de la carpintería chilota: maderas nobles unidas a caja y espiga, y un techo de tejuelas que protege la nave.\n\nEn el año 2000, la Unesco inscribió dieciséis iglesias de madera de Chiloé en la Lista del Patrimonio Mundial. No protegió solo cada templo: reconoció un sistema de fe, comunidad y trabajo en madera que sigue vivo.\n\n—Aquí se celebra, se reza y también se arregla el techo entre todos.\n\nEntra si está abierta y mira la altura de la nave. Después rodea el templo por el pasaje Gamboa: desde ahí, la torre fucsia y los palafitos aparecen en la misma postal. La iglesia no está sola: pertenece a un pueblo que la construyó y la mantiene.",
    trivia:"¿Sabías que las iglesias de madera de Chiloé son Patrimonio Mundial? El conjunto fue inscrito por la Unesco el año 2000. No se protegió solo cada templo, sino todo un sistema de fe y comunidad en madera. Es un reconocimiento a una cultura única.",
    tips:"Desde el pasaje Gamboa, detrás del templo, obtendrás una postal que reúne la torre de la iglesia y los palafitos a la vez." },
  { id:"stop-chiloe-mercado-castro", order:3, lat:-42.48349, lng:-73.75972, taxa:"Plantae", voiceName:"Catalina y Lorenzo (voces neuronales es-CL)", durationSeconds:91, stay:30,
    title:"Mercado Municipal de Castro y la despensa de la isla", subtitle:"Curanto en olla, milcaos y papas de todos los colores",
    img:"https://www.interpretaciondelpatrimonio.cl/images/chiloe-vivo/castro.jpg",
    imgCaption:"La iglesia de San Francisco, a pocas cuadras del mercado de Castro · Rodrigo Gillibrand · CC BY-SA 3.0",
    transcript:"Estás en el Mercado Municipal de Castro, en la calle Eusebio Lillo, a pocas cuadras de la plaza. Sube al segundo piso y detente un momento antes de mirar las vitrinas. Escucha: la cuchara golpea la olla, el vapor sube, alguien ofrece una mesa libre.\n\n—Pase, joven. Hoy hay curanto en olla, con cholga, almeja, pollo, cerdo y papa. Y milcao, recién hecho.\n\nEl mercado es una de las despensas del archipiélago. Aquí llegan papas nativas, cholgas, almejas, luche y hortalizas de las huertas cercanas. En las cocinerías, el curanto también se sirve en olla: los mismos mariscos, carnes y papas del curanto al hoyo, cocinados por capas, con un caldo que se bebe al final.\n\nPide un plato y mira lo que trae. Busca una papa de color, un trozo de milcao y algo que venga del mar. El milcao mezcla papa rallada y papa cocida; el chapalele, papa y harina. Ninguno se parece a lo que comiste antes.\n\n—¿Quiere probar la papa con piel? Así se siente el sabor.\n\nAntes de irte, pregunta qué producto está en su mejor momento este mes. La respuesta cambia con la marea, con la lluvia y con la estación. Ahí empieza el viaje: una mesa puede contar cómo se trabaja la tierra y cómo se espera el mar.",
    trivia:"¿Sabías que el curanto en olla respeta el mismo orden que el curanto al hoyo? Primero los mariscos, luego las carnes, las papas y las masas. En la olla, el caldo queda al fondo y se sirve aparte. Así, el plato guarda la lógica de la cocina bajo tierra.",
    tips:"Las cocinerías abren al mediodía y se llenan temprano. Pregunta por el horario de la olla del día y por los platos que se acaban primero." },
  { id:"stop-chiloe-curanto-nercon", order:4, lat:-42.50122, lng:-73.78543, taxa:"", voiceName:"Catalina y Lorenzo (voces neuronales es-CL)", durationSeconds:85, stay:60,
    title:"El curanto al hoyo en Nercón", subtitle:"Piedras calientes, hojas de pangue y una mesa compartida",
    img:"https://commons.wikimedia.org/wiki/Special:FilePath/Curanto%20al%20Hoyo%2C%20Chilo%C3%A9.JPG?width=1280",
    imgCaption:"Curanto al hoyo con mariscos, carnes, papas, milcaos y chapaleles · Fabiola Cárcamo · CC BY-SA 3.0",
    transcript:"Estás en Nercón, a unos cinco kilómetros al sur de Castro, junto a la iglesia de Nuestra Señora de Gracia. Si hay curanto, el olor aparece antes que la mesa: leña, tierra húmeda y hojas verdes calentándose.\n\n—El hoyo se prepara desde temprano. Se calientan las piedras al fuego y se van acomodando.\n\nEl curanto se cocina en un hoyo con piedras que se calientan hasta ponerse al rojo. Sobre ellas se ponen mariscos, carnes, papas, milcaos y chapaleles, separados por capas de hojas de pangue o nalca. Todo se cubre con tierra y ramas. El vapor hace el resto.\n\nAbrir el hoyo es el momento que reúne a la familia y a los vecinos. Se retiran las hojas con cuidado, y el aroma sale de golpe.\n\n—Ya está. Sirva no más, sin apuro.\n\nPregunta cuánto tiempo estuvo tapado y qué ingredientes trajo cada casa. El curanto no se prepara para una persona: es una comida de minga, de trabajo compartido y de visita. Si no alcanzas a probarlo aquí, busca una cocinería que lo sirva en olla y guarda la diferencia para el final del viaje.\n\nAntes de irte, mira la iglesia y el bosque alrededor: la madera, el fuego y la huerta son parte de la misma cocina.",
    trivia:"¿Sabías que el pangue y la nalca son la misma planta? Sus hojas, de casi un metro, cubren el hoyo y atrapan el vapor. Se retiran antes de servir y dejan su aroma en las papas. También se usan en el curanto en olla.",
    tips:"El curanto se encarga con anticipación: avisa el día anterior. Si llueve, el hoyo se cubre y la cocción sigue." },
  { id:"stop-chiloe-3", order:5, lat:-42.3775, lng:-73.64972, taxa:"", voiceName:"Catalina y Lorenzo (voces neuronales es-CL)", durationSeconds:80, stay:25,
    title:"Iglesia de Dalcahue y su Feria Artesanal", subtitle:"Herencia jesuita frente al canal de Quinchao",
    img:"https://commons.wikimedia.org/wiki/Special:FilePath/Iglesia%20de%20Dalcahue.jpg?width=1280",
    imgCaption:"Iglesia de madera de Dalcahue, Patrimonio Mundial de la Unesco",
    transcript:"Estás en la plaza de Dalcahue, frente a la iglesia parroquial. Su fachada blanca de arcos y su torre de madera miran al canal que separa la Isla Grande de Quinchao.\n\n—La lancha cruza a Quinchao varias veces al día. Aquí todo llega y sale por el agua.\n\nEl templo se levantó a mediados del siglo XIX bajo la influencia de la Compañía de Jesús. Es una de las iglesias de madera inscritas por la Unesco, y su arquitectura mezcla la nave amplia de los jesuitas con la carpintería local.\n\nJunto al templo, la feria del canal muestra la vida del archipiélago: lancheros que descargan mercancía, tejedoras en telar y puestos de curanto, hortalizas y tejidos. No es una feria para turistas: es el mercado donde se abastece el pueblo.\n\n—El curanto se vende por porción. Y la papa, por kilo.\n\nRecorre los puestos y fíjate en lo que cambia con la estación: en invierno aparecen los productos guardados, en verano los frescos. Pregunta de dónde viene lo que compras y quién lo hizo.\n\nAntes de cruzar a Quinchao, mira el movimiento del canal. Dalcahue vive de ese paso: la feria, la iglesia y las lanchas comparten el mismo borde de agua.",
    trivia:"¿Sabías que la iglesia de Dalcahue no usa clavos de metal? Está construida enteramente en maderas nativas unidas a caja y espiga, un ensamble tradicional de carpintería. Los maestros chilotas dominan esta técnica desde hace generaciones. La unión sin clavos es más flexible y resistente.",
    tips:"Cruza a Quinchao en la lancha del canal: en 10 minutos llegarás a la iglesia de Santa María de Loreto de Achao, una de las más antiguas de Chiloé." },
  { id:"stop-chiloe-cocinerias-dalcahue", order:6, lat:-42.3807, lng:-73.649, taxa:"", voiceName:"Catalina y Lorenzo (voces neuronales es-CL)", durationSeconds:76, stay:50,
    title:"Cocinerías de Dalcahue: el humo y el luche", subtitle:"Cazuela de cordero, mariscos y el canal servido en la mesa",
    img:"https://commons.wikimedia.org/wiki/Special:FilePath/Feria%20y%20cociner%C3%ADas%20de%20Dalcahue%20en%20la%20tarde.jpg?width=1280",
    imgCaption:"Feria y cocinerías de Dalcahue al atardecer · Lin linao · CC BY-SA 4.0",
    transcript:"Estás en la costanera de Dalcahue, junto a la feria artesanal, mirando el canal que separa la Isla Grande de Quinchao. Antes de pedir, mira las ollas: el humo y el color del caldo dicen qué se cocinó hoy.\n\n—Hay cazuela de cordero con luche. El luche lo lavamos varias veces, para que no quede tan salado.\n\nEn Dalcahue la cocina mira al agua. La cazuela de cordero con luche junta la carne del campo con un alga que se cosecha en la orilla. El curanto, los mariscos y las papas llegan en las mismas lanchas que cruzan a Quinchao.\n\nPregunta de dónde viene el marisco y si el cordero es del campo cercano. Si puedes, prueba un plato de mariscos y otro de cordero: son dos formas de leer el mismo paisaje.\n\n—Si quiere, después cruza a la feria. Ahí están los tejidos y las papas.\n\nCuando termines, camina entre los puestos y mira los tejidos, las papas y las conservas. La comida y la artesanía comparten mesa en este pueblo.\n\nAquí el canal no es solo paisaje: es la despensa que llega cada mañana, y el horario de la lancha también ordena el almuerzo.",
    trivia:"¿Sabías que el luche se vende seco y se hidrata antes de cocinar? Es un alga de la orilla que también se usa en ensaladas. Su sabor salino es parte del caldo chilote.",
    tips:"Prueba la cazuela de cordero con luche y pregunta si el marisco es del día. En verano, reserva mesa antes de las 13:30." },
  { id:"stop-chiloe-achao-mesa", order:7, lat:-42.471, lng:-73.48808, taxa:"", voiceName:"Catalina y Lorenzo (voces neuronales es-CL)", durationSeconds:75, stay:40,
    title:"Achao: el mercado del canal y la mesa quinchana", subtitle:"Mariscos, lanchas y una iglesia de madera frente al agua",
    img:"https://www.interpretaciondelpatrimonio.cl/images/chiloe-vivo/achao.jpg",
    imgCaption:"Iglesia Santa María de Loreto, Achao · Pedro Rebolledo Rubilar (Pedrebol) · CC BY 2.5",
    transcript:"Bajaste de la lancha en Achao, en la isla Quinchao. Camina hasta la plaza. Este fue puerto de intercambio antes que pueblo turístico: aquí llegaban embarcaciones con papas, mariscos y tejidos de las islas vecinas.\n\n—Mire, hoy hay cholga, picoroco y erizo. Todo del día.\n\nHoy el mercado es pequeño, pero la cocina sigue mirando al canal. Busca picorocos, cholgas y erizos cuando sea temporada; pregunta cómo se preparan y con qué papas. En las cocinerías cercanas, el pescado y el marisco se sirven con ensalada de luche o papas cocidas.\n\nAntes de comer, entra a la iglesia de Santa María de Loreto, una de las más antiguas del archipiélago. Su madera y sus naves recuerdan que la fe y la carpintería también organizaron este pueblo.\n\nAl salir, mira las lanchas y piensa en lo que traen: la comida de Achao empieza en el agua y en la huerta de Quinchao.\n\n—Y no se olvide: la última lancha no espera.\n\nSi te quedas hasta la tarde, pregunta a qué hora vuelve la lancha. El canal marca el horario del regreso.",
    trivia:"¿Sabías que la iglesia de Achao está entre las más antiguas de las iglesias de madera de Chiloé? Su construcción combinó técnicas jesuitas y carpintería local. La madera permitió levantar naves amplias sin piedra.",
    tips:"Cruza desde Dalcahue en lancha y confirma el horario de regreso antes de almorzar. En temporada, pregunta por erizos y picorocos del día." },
  { id:"stop-chiloe-papa-nativa", order:8, lat:-42.59926, lng:-73.67627, taxa:"Plantae", voiceName:"Catalina y Lorenzo (voces neuronales es-CL)", durationSeconds:77, stay:45,
    title:"Puqueldón y la ruta de la papa nativa", subtitle:"Cientos de variedades, una huerta y la memoria de la minga",
    img:"https://www.interpretaciondelpatrimonio.cl/images/chiloe-vivo/lemuy.jpg",
    imgCaption:"Iglesia de Puqueldón, isla Lemuy · Rjcastillo · CC BY-SA 4.0",
    transcript:"Llegaste a Puqueldón, en la isla Lemuy. Fíjate en los colores de la feria: las papas no son todas iguales. Hay rojas, azules, alargadas y redondas, y cada una tiene su nombre y su sabor.\n\n—Esta es la papa nativa. Se da aquí, con la tierra y el clima de la isla.\n\nEn Chiloé se conservan cientos de variedades de papa nativa. En Puqueldón, la papa es parte de la vida diaria y de las fiestas: la ruta de la papa nativa, los jardines de variedades y las guardianas de semillas mantienen ese conocimiento vivo. El trabajo se hace en minga, con vecinos que colaboran y comparten la comida.\n\nPrueba una papa cocida sola, sin salsa, para sentir la diferencia. Pregunta por el milcao y por el chapalele, y por los platos de invierno, como el yoco del reite.\n\n—En enero hacemos la fiesta. Ahí está la papa en todas sus formas.\n\nSi vienes en enero, busca la fiesta “En Lemuy está la papa”. Si vienes en otra época, pregunta qué se cosechó esta semana. Cada variedad que llega a la mesa guarda una decisión de quien la sembró.",
    trivia:"¿Sabías que Chiloé es reconocido por la FAO como Sistema Importante del Patrimonio Agrícola Mundial (SIPAM)? Ese reconocimiento valora el cultivo de papa nativa y el conocimiento campesino asociado.",
    tips:"Consulta la fecha de la fiesta «En Lemuy está la papa» (enero) y las ferias costumbristas. Compra papa nativa directamente a quienes la cultivan." },
  { id:"stop-chiloe-chonchi-sabores", order:9, lat:-42.624, lng:-73.77234, taxa:"Plantae", voiceName:"Catalina y Lorenzo (voces neuronales es-CL)", durationSeconds:80, stay:40,
    title:"Chonchi: manzanas, murta y la cocina de los tres pisos", subtitle:"Sidra, licores caseros y el dulce del sur",
    img:"https://www.interpretaciondelpatrimonio.cl/images/chiloe-vivo/chonchi.jpg",
    imgCaption:"Iglesia de Chonchi · Pedro Rebolledo Rubilar (Pedrebol) · CC BY 2.5",
    transcript:"Estás en la plaza de Chonchi. Levanta la vista: las casas de tres pisos, con sus balcones y escaleras de madera, son la seña de este pueblo. Aquí la madera también ordena la mesa: despensas, cocinas y huertos se apilan en la ladera.\n\n—La chicha se hace con manzana del huerto. Se majan las manzanas y se dejan fermentar.\n\nChonchi creció entre manzanos y bosque. La manzana se convirtió en chicha y sidra, y la murta en licor y mermelada. En las cocinerías de la plaza y la costanera, el pescado, el cordero y los dulces conviven con esas bebidas.\n\nPregunta cómo se hace la chicha en esta casa y si la manzana es del huerto. En Chiloé, majar la manzana es una faena colectiva: se machaca la fruta en un dornajo, una canoa de una sola pieza, y se deja fermentar.\n\n—Pruebe la murta. Es ácida, pero con azúcar queda distinta.\n\nPrueba una sidra o un licor de murta en pequeña cantidad y acompáñalo con algo salado. El dulce del sur se entiende mejor junto al mar. Antes de volver, asómate a la costanera: el mismo canal que trajo la madera y la manzana sigue moviendo las lanchas.",
    trivia:"¿Sabías que en Chiloé la molienda de manzanas se llama «maja»? Se machacan las frutas en un dornajo, una canoa de madera de una sola pieza. De ahí sale la chicha que acompaña las fiestas.",
    tips:"Prueba la sidra o la chicha de la temporada y el licor de murta con moderación. Pregunta por las ferias costumbristas de verano." }
];

// ---------- Mapa de Chiloé ----------
const COLS=26, ROWS=36, TILE=28;
const cv=document.getElementById("game"), ctx=cv.getContext("2d");
function rngSeed(seed){ let a=seed; return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function tileHash(x,y){ const s=Math.sin(x*127.1+y*311.7)*43758.5453; return s-Math.floor(s); }
// Mapa del archipiélago real (lat/lng → grilla). Polígonos costeros simplificados:
// Isla Grande alargada N–S, Quinchao y Caguach al oriente, Lemuy al suroriente.
const MAP_LAT_TOP=-41.60, MAP_LAT_BOT=-43.50, MAP_LNG_LEFT=-74.35, MAP_LNG_RIGHT=-73.00;
function tileLatLng(r,c){
  return { lat:MAP_LAT_TOP-(r/(ROWS-1))*(MAP_LAT_TOP-MAP_LAT_BOT), lng:MAP_LNG_LEFT+(c/(COLS-1))*(MAP_LNG_RIGHT-MAP_LNG_LEFT) };
}
const ISLA_GRANDE=[
  [-73.96,-41.82],[-73.82,-41.76],[-73.68,-41.80],[-73.56,-41.90],[-73.47,-42.02],[-73.38,-42.16],[-73.34,-42.30],[-73.45,-42.38],[-73.54,-42.42],[-73.62,-42.47],[-73.72,-42.49],[-73.82,-42.52],[-73.70,-42.56],[-73.63,-42.63],[-73.60,-42.72],[-73.58,-42.85],[-73.62,-42.98],[-73.66,-43.08],[-73.74,-43.16],[-73.85,-43.14],[-73.94,-43.02],[-73.98,-42.82],[-74.03,-42.62],[-73.99,-42.42],[-74.05,-42.22],[-74.03,-42.02],[-74.02,-41.92]
];
const QUINCHAO_IS=[[-73.56,-42.40],[-73.42,-42.38],[-73.32,-42.45],[-73.34,-42.55],[-73.46,-42.59],[-73.57,-42.54],[-73.58,-42.46]];
const CAGUACH_IS=[[-73.62,-42.58],[-73.55,-42.55],[-73.48,-42.58],[-73.49,-42.64],[-73.56,-42.66],[-73.63,-42.63]];
const LEMUY_IS=[[-73.73,-42.58],[-73.63,-42.56],[-73.55,-42.60],[-73.54,-42.68],[-73.60,-42.74],[-73.70,-42.73],[-73.75,-42.65]];
const LAND_POLYS=[ISLA_GRANDE,QUINCHAO_IS,CAGUACH_IS,LEMUY_IS];
const LAND_ELLIPSES=[
  {lng:-73.35,lat:-42.27,dlng:0.08,dlat:0.05}, // Mechuque
  {lng:-73.48,lat:-42.22,dlng:0.07,dlat:0.04}, // Chauques
  {lng:-73.85,lat:-43.35,dlng:0.12,dlat:0.10}, // Guaitecas (sur)
];
function pointInPoly(lat,lng,poly){
  let inside=false;
  for (let i=0,j=poly.length-1;i<poly.length;j=i++){
    const xi=poly[i][0], yi=poly[i][1], xj=poly[j][0], yj=poly[j][1];
    if (((yi>lat)!==(yj>lat)) && (lng < (xj-xi)*(lat-yi)/(yj-yi)+xi)) inside=!inside;
  }
  return inside;
}
function isLand(r,c){
  if (r<0||r>=ROWS||c<0||c>=COLS) return false;
  const ll=tileLatLng(r,c);
  for (const poly of LAND_POLYS) if (pointInPoly(ll.lat,ll.lng,poly)) return true;
  for (const e of LAND_ELLIPSES){
    const dx=(ll.lng-e.lng)/e.dlng, dy=(ll.lat-e.lat)/e.dlat;
    if (dx*dx+dy*dy<=1) return true;
  }
  for (const s of UNESCO_SITES) if (s.r===r&&s.c===c) return true;
  return false;
}
function terrainAt(r,c){
  if (!isLand(r,c)) return "water";
  const ll=tileLatLng(r,c);
  const adjWater = !isLand(r-1,c)||!isLand(r+1,c)||!isLand(r,c-1)||!isLand(r,c+1);
  if (adjWater && tileHash(c,r)<0.9) return "beach";
  if (ll.lng>=-73.97 && ll.lng<=-73.80 && ll.lat<=-42.58 && ll.lat>=-43.08) return "hills"; // cordillera Pirulil
  const h=tileHash(c*3+7,r*5+2);
  if (h>0.62) return "forest";
  return "grass";
}
const YIELDS={
  water:{food:0,prod:0,sci:0}, beach:{food:2,prod:0,sci:0},
  grass:{food:2,prod:1,sci:1}, forest:{food:1,prod:2,sci:1}, hills:{food:1,prod:3,sci:1}
};
// ---------- Las 16 iglesias UNESCO de Chiloé (nombres oficiales) ----------
// Coordenadas en la grilla estilizada del mapa (r=fila norte→sur, c=columna oeste→este).
const UNESCO_SITES=[
  {place:"Colo",      church:"Iglesia San Antonio de Colo", r:6,  c:10},
  {place:"Tenaún",    church:"Iglesia de Nuestra Señora del Patrocinio de Tenaún", r:13, c:18},
  {place:"San Juan",  church:"Iglesia San Juan Bautista de San Juan", r:14, c:10},
  {place:"Dalcahue",  church:"Iglesia Nuestra Señora de los Dolores de Dalcahue", r:14, c:13},
  {place:"Chelín",    church:"Iglesia de Nuestra Señora del Rosario de Chelín", r:15, c:14},
  {place:"Castro",    church:"Iglesia San Francisco de Castro", r:16, c:11},
  {place:"Rilán",     church:"Iglesia Santa María de Rilán", r:16, c:14},
  {place:"Achao",     church:"Iglesia Santa María de Loreto de Achao", r:16, c:16},
  {place:"Quinchao",  church:"Iglesia Nuestra Señora de Gracia de Villa Quinchao", r:16, c:17},
  {place:"Nercón",    church:"Iglesia Nuestra Señora de Gracia de Nercón", r:17, c:11},
  {place:"Caguach",   church:"Iglesia Jesús Nazareno de Caguach", r:18, c:15},
  {place:"Chonchi",   church:"Iglesia de Nuestra Señora del Rosario de Chonchi", r:19, c:11},
  {place:"Ichuac",    church:"Iglesia Natividad de María de Ichuac", r:19, c:13},
  {place:"Aldachildo",church:"Iglesia Jesús Nazareno de Aldachildo", r:20, c:12},
  {place:"Detif",     church:"Iglesia Santiago Apóstol de Detif", r:20, c:14},
  {place:"Vilupulli", church:"Iglesia de San Antonio de Vilupulli", r:21, c:10},
];
function siteAt(r,c){ return UNESCO_SITES.find(s=>s.r===r&&s.c===c)||null; }
function unescoBuiltCount(){ return G.villages.filter(v=>v.site&&v.iglesia).length; }
function discoverSitesAround(r,c,announce=true){
  const found=[];
  for (const s of UNESCO_SITES){
    if (G.unescoSeen.has(s.place)) continue;
    if (Math.hypot(s.r-r,s.c-c)<=3.4){ G.unescoSeen.add(s.place); found.push(s); addScore(5); }
  }
  if (found.length){
    if (announce) toast(`🏛️ Descubres <b>${found[found.length-1].church}</b>. Funda allí tu aldea y levántala en minga.`);
    postMsg("unesco-church-discovered",{church:found[found.length-1].church, place:found[found.length-1].place});
    renderChurchList();
  }
  return found;
}

// ---------- Gastronomía chilota ----------
const GASTRO=[
  {id:"curanto", name:"Curanto", desc:"Mariscos, papas, carnes, milcaos y chapaleles cocidos sobre piedras calientes en un hoyo tapado con pangue."},
  {id:"milcao", name:"Milcao", desc:"Papa cruda rallada y exprimida mezclada con papa cocida, con manteca, sal y a veces chicharrones."},
  {id:"chochoca", name:"Chochoca", desc:"Masa de papa asada al fuego adherida al palo chochoquero, como un asado al palo."},
  {id:"reitimiento", name:"Reitimiento / yoco", desc:"Faena de matanza del chancho: manteca, chicharrones, prietas y milcaos compartidos; el «lloco/yoco» se envía a los vecinos ausentes."},
];
function knownGastro(id, announce=true){
  if (G.gastro.has(id)) return false;
  G.gastro.add(id);
  addScore(15);
  const g=GASTRO.find(x=>x.id===id);
  if (announce && g) toast(`🍲 Sabores de Chiloé: <b>${g.name}</b>. ${g.desc} · +15 pts`);
  if (G.gastro.size>=4) addScore(25);
  renderGastroList(); renderObjectives();
  return true;
}

// chozas de descubrimiento
const HUTS=[];
{ const rng=rngSeed(1612); let placed=0, guard=0;
  while (placed<6 && guard++<600){
    const r=2+Math.floor(rng()*(ROWS-4)), c=Math.floor(rng()*COLS);
    if (isLand(r,c) && terrainAt(r,c)!=="water" && !siteAt(r,c) && !(Math.abs(r-16)<=2&&Math.abs(c-11)<=2)){ HUTS.push({r,c,loto:false}); placed++; }
  }
}

// ---------- Tecnologías (cadena por eras, estilo Civ I) ----------
const TECHS=[
  {id:"ceramica", name:"Cerámica huilliche", cost:25, era:"Poblamiento", desc:"+1🌽 en colinas; el fogón cocina la chochoca"},
  {id:"pesca", name:"Pesca y marisqueo", cost:30, era:"Poblamiento", desc:"+1🌽 en playas · el curanto del mar interior"},
  {id:"navegacion", name:"Navegación en dalca", cost:40, era:"Poblamiento", desc:"Dalca +1 movimiento: bogadores chonos unen las islas"},
  {id:"papa", name:"Agricultura de la papa nativa", cost:55, era:"Poblamiento", desc:"+1🌽 en praderas · milcao y chochoca de papa"},
  {id:"trueque", name:"Trueque y registro", cost:65, era:"Contacto", desc:"+$ por aldea · reitimiento y yoco del chancho"},
  {id:"mision", name:"Misión circular jesuita", cost:85, era:"Contacto", desc:"Desbloquea Misionero en dalca, iglesia de madera en minga y su fiscal"},
  {id:"madera", name:"Construcción en madera", cost:110, era:"Misiones", desc:"Desbloquea la Gran Iglesia (Maravilla) · +1🔨 en bosques"},
  {id:"astillero", name:"Astillero chilote", cost:90, era:"Misiones", desc:"Desbloquea Muelle (+$) · Dalca +1 movimiento"},
  {id:"defensa", name:"Defensa costera", cost:80, era:"Misiones", desc:"Desbloquea Fortaleza (protege de corsarios)"},
];
const ERA_NAMES=["Poblamiento","Contacto","Misiones"];

// ---------- Estado ----------
const G={
  started:false, won:false, wonOverlay:false, paused:false, ended:false,
  year:900, turn:1, money:60, sciPool:0, focus:"sci", score:0,
  techIdx:0, techProg:0, techsDone:new Set(),
  units:[], villages:[], selected:null, selKind:null,
  explored:new Set(), visible:new Set(),
  unescoSeen:new Set(), gastro:new Set(),
  currentStop:0, heard:new Set(), sound:true, missionVisited:false,
  corsairs:[], corsairsRepelled:0,
  eventsDone:new Set(), startCol:0, startRow:0
};
const UNIT_DEFS={
  poblador:{name:"Poblador", emoji:"🧑‍🌾", mp:1, sight:2, water:false},
  dalca:{name:"Dalca", emoji:"🛶", mp:3, sight:3, water:true},
  misionero:{name:"Misionero jesuita", emoji:"⛪", mp:2, sight:2, water:true, both:true},
  corsario:{name:"Corsario", emoji:"🏴‍☠️", mp:4, sight:3, water:true}
};
// Nombres genéricos para aldeas fuera de los sitios UNESCO (esas localidades se reconocen en UNESCO_SITES).
const PLACE_NAMES=["Ancud","Puqueldón","Queilén","Calen","Lincay","Mechuque","Apiao","Chequián","Quemchi","Manao","Huillinco","Cucao","Chadmo","Yaldad","Compu","Linlín"];
function hasTech(id){ return G.techsDone.has(id); }
function addScore(n){
  G.score+=n;
  const el=document.getElementById("hudScore");
  if (el) el.textContent=G.score;
}
function unitMp(u){
  let mp=UNIT_DEFS[u.type].mp;
  if (u.type==="dalca" && hasTech("navegacion")) mp++;
  if (u.type==="dalca" && hasTech("astillero")) mp++;
  return mp;
}
function postMsg(event, extra={}){
  try{ window.parent.postMessage({type:"chiloe-civ-game", event, ...extra}, "*"); }catch(e){}
}
function fmtYear(y){ return String(y); }
let toastT=null;
function toast(msg){
  const el=document.getElementById("toast");
  el.innerHTML=msg; el.classList.add("show");
  clearTimeout(toastT); toastT=setTimeout(()=>el.classList.remove("show"),3600);
}
function blip(f,dur=0.1,type="sine",g=0.04){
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
let audioCtx=null;

// ---------- Vista (zoom/pan/pinza) ----------
const view={s:1, ox:0, oy:0};
function clampView(){
  const W=cv.width, H=cv.height;
  view.ox=Math.min(0, Math.max(W-W*view.s, view.ox));
  view.oy=Math.min(0, Math.max(H-H*view.s, view.oy));
  if (view.s<=1){ view.ox=0; view.oy=0; }
}
function applyZoom(ns, cx, cy){
  const W=cv.width, H=cv.height;
  const px=cx===undefined? W/2:cx, py=cy===undefined? H/2:cy;
  const wx=(px-view.ox)/view.s, wy=(py-view.oy)/view.s;
  view.s=Math.max(1, Math.min(3.2, ns));
  view.ox=px-wx*view.s; view.oy=py-wy*view.s;
  clampView();
}
function clientToWorld(e){
  const r=cv.getBoundingClientRect();
  const sx=(e.clientX-r.left)*cv.width/r.width, sy=(e.clientY-r.top)*cv.height/r.height;
  return {x:(sx-view.ox)/view.s, y:(sy-view.oy)/view.s};
}
function fitView(){
  view.s=1; view.ox=0; view.oy=0;
}

// ---------- Niebla de guerra ----------
function revealAround(r,c,rad){
  for (let rr=r-rad;rr<=r+rad;rr++) for (let cc=c-rad;cc<=c+rad;cc++){
    if (rr<0||rr>=ROWS||cc<0||cc>=COLS) continue;
    if (Math.hypot(rr-r,cc-c)<=rad+0.4){ G.explored.add(rr+","+cc); }
  }
}
function recomputeVisible(){
  G.visible=new Set();
  const mark=(r,c,rad)=>{ for(let rr=r-rad;rr<=r+rad;rr++)for(let cc=c-rad;cc<=c+rad;cc++){ if(rr>=0&&rr<ROWS&&cc>=0&&cc<COLS&&Math.hypot(rr-r,cc-c)<=rad+0.4) G.visible.add(rr+","+cc); } };
  for (const u of G.units) mark(u.r,u.c,UNIT_DEFS[u.type].sight);
  for (const v of G.villages) mark(v.r,v.c,2);
}
function revealAllVisible(){
  for (const u of G.units) revealAround(u.r,u.c,UNIT_DEFS[u.type].sight);
  for (const v of G.villages) revealAround(v.r,v.c,2);
  recomputeVisible();
}

// ---------- Movimiento por turnos (BFS) ----------
function passable(u, r, c){
  if (r<0||r>=ROWS||c<0||c>=COLS) return false;
  const terr=terrainAt(r,c);
  const def=UNIT_DEFS[u.type];
  if (def.water && def.both) return true;
  if (def.water) return terr==="water";
  return true; // el poblador cruza brazos de mar en canoa; solo funda en tierra firme
}
function moveCost(u, r, c){
  const terr=terrainAt(r,c);
  if (u.type==="dalca") return 1;
  if (terr==="hills") return 2;
  if (terr==="forest") return 1;
  return 1;
}
function reachable(u){
  const mp=u.mpLeft;
  const dist=new Map([[u.r+","+u.c,0]]);
  const q=[[u.r,u.c]];
  while (q.length){
    const [r,c]=q.shift(); const d=dist.get(r+","+c);
    for (const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const nr=r+dr, nc=c+dc, k=nr+","+nc;
      if (!passable(u,nr,nc)) continue;
      const nd=d+moveCost(u,nr,nc);
      if (nd>mp) continue;
      // no atravesar aldeas ocupadas por otra unidad de poblador fundando: libre
      if (!dist.has(k)){ dist.set(k,nd); q.push([nr,nc]); }
    }
  }
  dist.delete(u.r+","+u.c);
  return dist;
}
function unitAt(r,c){ return G.units.find(u=>u.r===r&&u.c===c); }
function villageAt(r,c){ return G.villages.find(v=>v.r===r&&v.c===c); }

// ---------- Fundar y producir ----------
function placeNameFor(r){
  // nombres reales de norte a sur según la fila
  const idx=Math.min(PLACE_NAMES.length-1, Math.floor(r/ROWS*PLACE_NAMES.length));
  for (let k=idx;k<PLACE_NAMES.length;k++) if (!G.villages.some(v=>v.name===PLACE_NAMES[k])) return PLACE_NAMES[k];
  for (let k=0;k<idx;k++) if (!G.villages.some(v=>v.name===PLACE_NAMES[k])) return PLACE_NAMES[k];
  return "Aldea "+(G.villages.length+1);
}
function foundVillage(u){
  const terr=terrainAt(u.r,u.c);
  if (terr==="water"){ toast("🌊 Una aldea necesita tierra firme. Mueve al poblador a una casilla de tierra."); return; }
  if (villageAt(u.r,u.c)){ toast("Ya hay una aldea aquí."); return; }
  const site=siteAt(u.r,u.c);
  const v={ r:u.r, c:u.c, name:site?site.place:placeNameFor(u.r), pop:1, food:8, prodPoints:0, current:"poblador", iglesia:false, granIglesia:false, muelle:false, fortaleza:false, fogon:false, fiscal:false, site:site?site.place:null, unescoChurch:site?site.church:"", churchName:"" };
  G.villages.push(v);
  G.units=G.units.filter(x=>x!==u);
  revealAround(v.r,v.c,2); recomputeVisible();
  if (site && !G.unescoSeen.has(site.place)){ G.unescoSeen.add(site.place); addScore(5); }
  discoverSitesAround(v.r,v.c,false);
  if (site) toast(`🏛️ ¡Fundaste <b>${v.name}</b>! Sitio de la <b>${site.church}</b>: construye su iglesia en minga tras investigar la Misión circular.`);
  else toast(`🛖 ¡Fundada la aldea de <b>${v.name}</b>! Tocarla para elegir qué producir.`);
  blip(659,0.15,"triangle",0.06); setTimeout(()=>blip(880,0.18,"triangle",0.05),90);
  postMsg("village-founded",{name:v.name, year:G.year, site:site?site.place:null, church:site?site.church:null});
  selectVillage(v);
  refreshHUD();
}
const PRODUCTION=[
  {id:"poblador", name:"🧑‍🌾 Poblador", cost:20, desc:"Fundar otra aldea"},
  {id:"dalca", name:"🛶 Dalca", cost:20, desc:"Explorar el mar interior y unir islas, como los bogadores de la misión circular"},
  {id:"fogon", name:"🍲 Fogón y curanto comunitario", cost:35, desc:"+🌽 en minga · requiere Pesca y marisqueo", reqTech:"pesca"},
  {id:"iglesia", name:"⛪ Iglesia de madera en minga", cost:60, desc:"La comunidad la levanta; su fiscal guía la oración entre visitas · requiere Misión circular jesuita", reqTech:"mision"},
  {id:"muelle", name:"⚓ Muelle", cost:50, desc:"+$ por turno · requiere Astillero", reqTech:"astillero"},
  {id:"fortaleza", name:"🛡️ Fortaleza costera", cost:70, desc:"Ahuyenta corsarios que amenacen esta aldea · requiere Defensa costera", reqTech:"defensa"},
  {id:"granIglesia", name:"🏆 GRAN IGLESIA (Maravilla)", cost:400, desc:"Tu obra cumbre en madera · requiere Construcción en madera + una iglesia", reqTech:"madera", wonder:true},
];
function prodAvailable(p, v){
  if (p.reqTech && !hasTech(p.reqTech)) return false;
  if (p.wonder && G.villages.some(x=>x.granIglesia)) return false;
  if (p.wonder && !G.villages.some(x=>x.iglesia)) return false;
  if (p.id==="fogon" && v.fogon) return false;
  if (p.id==="iglesia" && v.iglesia) return false;
  if (p.id==="muelle" && v.muelle) return false;
  if (p.id==="fortaleza" && v.fortaleza) return false;
  return true;
}
function completeProduction(v){
  const p=PRODUCTION.find(x=>x.id===v.current);
  if (!p) return;
  if (p.id==="poblador"){
    const spot=[[0,1],[1,0],[0,-1],[-1,0],[1,1],[-1,-1],[1,-1],[-1,1]].map(([dr,dc])=>[v.r+dr,v.c+dc]).find(([r,c])=>isLand(r,c)&&!unitAt(r,c)&&!villageAt(r,c));
    if (spot){ G.units.push({type:"poblador", r:spot[0], c:spot[1], mpLeft:0}); toast(`🧑‍🌾 ¡Nuevo poblador en ${v.name}!`); }
  } else if (p.id==="dalca"){
    const waters=[[0,1],[1,0],[0,-1],[-1,0],[1,1],[-1,-1],[1,-1],[-1,1]].map(([dr,dc])=>[v.r+dr,v.c+dc]).filter(([r,c])=>terrainAt(r,c)==="water"&&!unitAt(r,c));
    const openWaters=waters.filter(([r,c])=>[[1,0],[-1,0],[0,1],[0,-1]].filter(([dr,dc])=>terrainAt(r+dr,c+dc)==="water").length>=2);
    const spot=(openWaters[0]||waters[0]);
    if (spot){ G.units.push({type:"dalca", r:spot[0], c:spot[1], mpLeft:0}); toast(`🛶 ¡Nueva dalca botada desde ${v.name}!`); }
    else toast(`🌊 ${v.name} no tiene mar a la vista para botar una dalca.`);
  } else if (p.id==="fogon"){
    v.fogon=true;
    if (!knownGastro("curanto")) toast(`🍲 ¡Fogón encendido en ${v.name}! El curanto reúne a la minga.`);
  } else if (p.id==="iglesia"){
    v.iglesia=true; v.fiscal=true;
    v.churchName=v.unescoChurch||`Iglesia de madera de ${v.name}`;
    if (v.site){ addScore(40); toast(`⛪ La comunidad levantó en minga la <b>${v.churchName}</b>. Su fiscal —vecino elegido— rezará, enseñará la doctrina y cuidará el templo entre visita y visita.`); }
    else toast(`⛪ ¡Iglesia de madera terminada en ${v.name}, levantada en minga! Su fiscal guiará la oración entre visita y visita.`);
    postMsg("church-built",{village:v.name, church:v.churchName, site:v.site, fiscal:true, year:G.year});
  } else if (p.id==="muelle"){
    v.muelle=true; toast(`⚓ Muelle construido en ${v.name}: el comercio crece.`);
  } else if (p.id==="fortaleza"){
    v.fortaleza=true; toast(`🛡️ Fortaleza levantada en ${v.name}.`);
  } else if (p.id==="granIglesia"){
    v.granIglesia=true; v.iglesia=true; v.fiscal=true;
    if (!v.churchName) v.churchName=v.unescoChurch||`Gran Iglesia de Madera de ${v.name}`;
    toast("🏆 ¡La Gran Iglesia de Madera está terminada! La levantó la comunidad entera, con su fiscal y sus carpinteros de ribera.");
    setTimeout(winGame, 700);
  }
  blip(784,0.15,"triangle",0.06);
  v.current="poblador"; v.prodPoints=0;
  refreshHUD();
  if (G.selKind==="village") selectVillage(v);
}

// ---------- Rendimientos ----------
function villageTiles(v){
  const tiles=[];
  for (let r=v.r-2;r<=v.r+2;r++) for (let c=v.c-2;c<=v.c+2;c++){
    if (r<0||r>=ROWS||c<0||c>=COLS) continue;
    const terr=terrainAt(r,c);
    if (terr!=="water") tiles.push(terr);
  }
  return tiles;
}
function villageYields(v){
  let food=0, prod=0, sci=0;
  const tiles=villageTiles(v);
  // trabajar las mejores casillas hasta cubrir a la población (mínimo centro)
  let worked=[terrainAt(v.r,v.c)];
  const scored=tiles.map(t=>({t, s:YIELDS[t].food*2+YIELDS[t].prod+YIELDS[t].sci*1.5})).sort((a,b)=>b.s-a.s);
  for (const s of scored){ if (worked.length>=Math.max(1,v.pop)) break; worked.push(s.t); }
  if (worked.length===1 && scored.length) worked=[scored[0].t];
  for (const t of worked){ food+=YIELDS[t].food; prod+=YIELDS[t].prod; sci+=YIELDS[t].sci; }
  if (hasTech("ceramica")) food+=worked.filter(t=>t==="hills").length;
  if (hasTech("pesca")) food+=worked.filter(t=>t==="beach").length;
  if (hasTech("papa")) food+=worked.filter(t=>t==="grass").length;
  if (hasTech("madera")) prod+=worked.filter(t=>t==="forest").length;
  sci+=1; // conocimiento oral y memoria de la comunidad, incluso en aldeas de playa
  if (v.fogon){ food+=2; prod+=1; }
  if (v.iglesia) sci+=2;
  if (v.fiscal){ sci+=1; food+=1; }
  if (v.muelle) prod+=1;
  // multiplicadores de enfoque global
  const fm=G.focus==="food"?1.5:0.75, sm=G.focus==="sci"?1.5:0.75, pm=G.focus==="prod"?1.5:0.75;
  return {food:Math.round(food*fm), prod:Math.round(prod*pm), sci:Math.round(sci*sm)};
}

// ---------- Turnos ----------
const EVENTS=[
  {year:1540, msg:"🌍 1540: Alonso de Camargo avista el archipiélago. Europa ya sabe que existe Chiloé.", fx(){ G.sciPool+=10; }},
  {year:1567, msg:"🏰 1567: Martín Ruiz de Gamboa funda Santiago de Castro. Con el chancho y la manteca llega también el reitimiento: chicharrones, prietas, milcaos y yoco compartido.", fx(){ addScore(20); knownGastro("reitimiento", false); }},
  {year:1600, msg:"🏴‍☠️ 1600: El corsario Baltasar de Cordes ronda las costas. Un barco amenaza tu costa: defiéndela con una dalca cercana o una fortaleza.", fx(){ spawnCorsair("corsario de Baltasar de Cordes"); }},
  {year:1608, msg:"⛪ 1608: Llegan los jesuitas a Chiloé. Pronto navegarán en dalca, de isla en isla, aprendiendo la lengua y el mar.", fx(){ G.sciPool+=10; }},
  {year:1617, msg:"🛶 1617: Desde la Residencia de Castro parte la misión circular permanente: dos misioneros recorren cada año decenas de capillas en dalca. La comunidad levanta su iglesia y elige a su fiscal.", fx(){ if (hasTech("mision")) G.sciPool+=20; }},
  {year:1621, msg:"🧭 1621: Las autoridades reconocen a los fiscales, laicos que bautizan en peligro, ayudan a bien morir, enseñan la doctrina y cuidan la capilla todo el año.", fx(){ G.sciPool+=G.villages.filter(v=>v.fiscal).length*5; }},
  {year:1643, msg:"🏴‍☠️ 1643: La expedición de Enrique Brouwer ronda el archipiélago. Un barco amenaza tu costa: defiéndela con dalcas y fortalezas.", fx(){ spawnCorsair("expedición de Brouwer"); }},
  {year:1712, msg:"🔥 1712: Rebelión huilliche contra los abusos de la encomienda. Las aldeas sin iglesia ni comunidad organizada sufren; el fiscal ayuda a resistir.", fx(){ G.villages.forEach(v=>{ if(!v.iglesia && v.pop>1){ v.pop--; } }); }},
  {year:1767, msg:"🕊️ 1767: Tras la expulsión de los jesuitas, los franciscanos de Ocopa continúan la misión circular. La red de capillas y fiscales sigue viva.", fx(){ G.sciPool+=15; }},
  {year:1780, msg:"📜 1780: Se abolen las encomiendas chilotas (pervive el tributo). Tiempos de alivio para las comunidades.", fx(){ G.money+=80; }},
];
function corsairAt(r,c){ return G.corsairs.find(x=>x.r===r&&x.c===c)||null; }
function isCoastalVillage(v){
  for (let r=v.r-2;r<=v.r+2;r++) for (let c=v.c-2;c<=v.c+2;c++) if (terrainAt(r,c)==="water") return true;
  return false;
}
function spawnCorsair(label){
  const targets=[...G.villages].filter(isCoastalVillage).sort((a,b)=>(a.fortaleza-b.fortaleza)||(b.pop-a.pop));
  const target=targets[0]||G.villages[0];
  if (!target) return;
  let spot=null;
  for (let rad=1;rad<=5&&!spot;rad++){
    for (let r=target.r-rad;r<=target.r+rad&&!spot;r++) for (let c=target.c-rad;c<=target.c+rad;c++){
      if (Math.max(Math.abs(r-target.r),Math.abs(c-target.c))!==rad) continue;
      if (terrainAt(r,c)==="water" && !unitAt(r,c) && !corsairAt(r,c)){ spot={r,c}; break; }
    }
  }
  if (!spot){ toast(`🌊 ${label} no encuentra fondeadero frente a ${target.name}.`); return; }
  const co={r:spot.r,c:spot.c,target:target.name,turnsLeft:4,label:label||"corsario"};
  G.corsairs.push(co);
  toast(`🏴‍☠️ <b>¡${co.label} a la vista!</b> Amenaza <b>${target.name}</b>: saqueará en ${co.turnsLeft} turnos si no lo detienes. Lleva una dalca 🛶 a 2 casillas del corsario o termina una 🛡️ Fortaleza costera allí.`);
  postMsg("corsair-sighted",{target:target.name,label:co.label,year:G.year});
  renderGuide();
}
function processCorsairs(){
  if (!G.corsairs.length) return;
  for (const co of [...G.corsairs]){
    let target=G.villages.find(v=>v.name===co.target);
    if (!target) target=[...G.villages].filter(isCoastalVillage).sort((a,b)=>(a.fortaleza-b.fortaleza)||(b.pop-a.pop))[0]||G.villages[0];
    if (!target){ G.corsairs=G.corsairs.filter(x=>x!==co); continue; }
    co.target=target.name;
    const fleetNear=G.units.some(u=>(u.type==="dalca"||u.type==="misionero") && Math.abs(u.r-co.r)+Math.abs(u.c-co.c)<=2);
    if (target.fortaleza || fleetNear){
      G.corsairs=G.corsairs.filter(x=>x!==co);
      G.corsairsRepelled++; addScore(35);
      toast(target.fortaleza?`🛡️ La fortaleza costera de ${target.name} ahuyenta al ${co.label} · +35 pts`:`🛶 ¡Tu flota ahuyenta al ${co.label} frente a ${target.name}! · +35 pts`);
      postMsg("corsair-repelled",{target:target.name,label:co.label,year:G.year,score:G.score});
      continue;
    }
    const reach=reachable({type:"dalca",r:co.r,c:co.c,mpLeft:4});
    let best=null, bestD=1e9;
    for (const k of reach.keys()){
      const [r,c]=k.split(",").map(Number);
      const d=Math.abs(r-target.r)+Math.abs(c-target.c);
      if (d<bestD){ bestD=d; best={r,c}; }
    }
    if (best){ co.r=best.r; co.c=best.c; }
    co.turnsLeft--;
    if (co.turnsLeft<=0){
      G.money=Math.max(0,G.money-40);
      target.food=Math.max(0,target.food-5);
      if (target.pop>1) target.pop--;
      G.corsairs=G.corsairs.filter(x=>x!==co);
      toast(`🏴‍☠️ El ${co.label} saquea ${target.name}: pierdes $40, comida y población. Levanta 🛡️ Fortalezas costeras y mantén una dalca de guardia para la próxima.`);
      postMsg("corsair-plundered",{target:target.name,label:co.label,year:G.year});
    } else {
      toast(`🏴‍☠️ El ${co.label} está frente a ${target.name} (${co.turnsLeft} turno(s) para el saqueo). Trae una dalca 🛶 a 2 casillas del barco.`);
    }
  }
  refreshHUD();
}
function endTurn(){
  if (!G.started || G.paused || G.wonOverlay) return;
  G.turn++; G.year+=10;
  for (const u of G.units) u.mpLeft=unitMp(u);
  processCorsairs();
  // aldeas: comida, crecimiento, producción, comercio
  for (const v of G.villages){
    const y=villageYields(v);
    v.food += y.food - v.pop;
    if (v.food<0) v.food=0;
    if (v.food>=15 && v.pop<9){ v.pop++; v.food-=15; if (v.pop>=3) knownGastro("chochoca"); }
    v.prodPoints += y.prod;
    G.sciPool += y.sci;
    if (v.muelle) G.money += 4+v.pop;
    else if (hasTech("trueque")) G.money += Math.min(4, v.pop);
    const p=PRODUCTION.find(x=>x.id===v.current);
    if (p && v.prodPoints>=p.cost){ v.prodPoints-=p.cost; completeProduction(v); }
  }
  if (hasTech("mision")) G.sciPool+=G.villages.filter(v=>v.iglesia).length;
  // investigación (cadena lineal)
  while (G.techIdx<TECHS.length){
    const t=TECHS[G.techIdx];
    const need=t.cost;
    const have=G.techProg+G.sciPool;
    if (have<need){ G.techProg+=G.sciPool; G.sciPool=0; break; }
    G.sciPool=have-need; G.techProg=0;
    G.techsDone.add(t.id); G.techIdx++;
    const eraNow=TECHS[Math.min(G.techIdx, TECHS.length-1)].era;
    toast(`🔬 ¡Tecnología investigada: <b>${t.name}</b>! ${t.desc}`);
    blip(988,0.18,"triangle",0.06);
    postMsg("tech-researched",{tech:t.id, year:G.year});
    if (t.id==="pesca") knownGastro("curanto", false);
    if (t.id==="papa") knownGastro("milcao", false);
    if (t.id==="trueque") knownGastro("reitimiento", false);
    if (t.id==="mision" && G.villages.length){
      const mis={type:"misionero", r:G.villages[0].r, c:G.villages[0].c, mpLeft:0};
      G.units.push(mis);
      G.selected=mis; G.selKind="unit";
      toast("⛪ Un <b>misionero jesuita</b> parte en dalca desde tu primera aldea: cruza entre islas, visita capillas y conoce a los fiscales.");
    }
  }
  // eventos por año
  for (const ev of EVENTS){
    if (G.year>=ev.year && !G.eventsDone.has(ev.year)){
      G.eventsDone.add(ev.year);
      toast(ev.msg);
      ev.fx();
    }
  }
  if (G.year>=1660 && (G.year-1660)%40===0 && !G.corsairs.length && G.villages.length) spawnCorsair("corsario");
  // fin de la historia (1826) si no se ganó
  if (G.year>=1826 && !G.ended && !G.won){
    G.ended=true;
    document.getElementById("endStats").innerHTML=
      `⭐ <b style="color:#ffe9a8">${G.score} pts</b> · 💲 $${G.money}<br>`+
      `🛖 ${G.villages.length} aldeas · 👥 ${totalPop()} pobladores · ⛪ ${G.villages.filter(v=>v.iglesia).length} iglesias · 🏛️ UNESCO ${unescoBuiltCount()}/16 · 🍲 ${G.gastro.size}/4 sabores · 🏴‍☠️ ${G.corsairsRepelled} corsarios rechazados · 🎧 ${G.heard.size}/9 paradas`;
    document.getElementById("ovEnd").hidden=false;
    G.wonOverlay=true;
    postMsg("history-ended",{year:G.year, score:G.score});
  }
  revealAllVisible();
  for (const u of G.units) discoverSitesAround(u.r,u.c,false);
  for (const v of G.villages) discoverSitesAround(v.r,v.c,false);
  refreshHUD();
  if (G.selKind==="unit" && G.selected) selectUnit(G.selected, false);
  else if (G.selKind==="village" && G.selected) selectVillage(G.selected);
  blip(440,0.08,"sine",0.04);
}
function totalPop(){ return G.villages.reduce((a,v)=>a+v.pop,0); }
function winGame(){
  if (G.won) return;
  G.won=true; G.wonOverlay=true;
  addScore(200);
  [523,659,784,1046,1318].forEach((f,i)=>setTimeout(()=>blip(f,0.22,"triangle",0.06),i*110));
  const unescoNames=G.villages.filter(v=>v.site&&v.iglesia).map(v=>v.churchName||v.unescoChurch);
  document.getElementById("winStats").innerHTML =
    `⭐ <b style="color:#ffe9a8">${G.score} pts</b> · 💲 $${G.money} · 📅 año ${G.year}<br>`+
    `🛖 ${G.villages.length} aldeas · 👥 ${totalPop()} pobladores · ⛪ ${G.villages.filter(v=>v.iglesia).length} iglesias · 🏛️ UNESCO ${unescoBuiltCount()}/16 · 🍲 ${G.gastro.size}/4 sabores · 🏴‍☠️ ${G.corsairsRepelled} corsarios rechazados · 🎧 ${G.heard.size}/9 paradas`+
    (unescoNames.length?`<br><span style="color:#ffe9a8">${unescoNames.join(" · ")}</span>`:"");
  document.getElementById("ovWin").hidden=false;
  postMsg("win",{score:G.score, year:G.year, villages:G.villages.length, population:totalPop(), churches:G.villages.filter(v=>v.iglesia).length, unesco:unescoBuiltCount(), unescoChurches:unescoNames, gastro:[...G.gastro], stopsHeard:G.heard.size});
}

// ---------- HUD / paneles ----------
function refreshHUD(){
  document.getElementById("hudYear").textContent=G.year;
  document.getElementById("hudMoney").textContent=G.money;
  document.getElementById("hudSci").textContent=G.sciPool + (G.techIdx<TECHS.length? " +"+G.techProg:"");
  document.getElementById("hudPop").textContent=totalPop();
  document.getElementById("hudVillages").textContent=G.villages.length;
  document.getElementById("hudChurches").textContent=G.villages.filter(v=>v.iglesia).length;
  document.getElementById("hudUnesco").textContent=unescoBuiltCount()+"/16";
  document.getElementById("hudStops").textContent=G.heard.size+" / 9";
  document.getElementById("hudScore").textContent=G.score;
  renderTech(); renderObjectives(); renderChurchList(); renderGastroList(); renderGuide();
}
function renderTech(){
  const now=TECHS[G.techIdx];
  document.getElementById("techNow").textContent = now? `Investigando: ${now.name} (${now.era})` : "¡Todas las tecnologías dominadas! 🏆";
  const bar=document.getElementById("techBar");
  bar.style.width = now? Math.min(100,(G.techProg+G.sciPool)/now.cost*100)+"%" : "100%";
  const wrap=document.getElementById("techList");
  wrap.innerHTML=TECHS.map((t,i)=>{
    const done=G.techsDone.has(t.id), next=i===G.techIdx;
    return `<div class="${done?"done":next?"next":""}">${done?"☑":next?"▶":"☐"} ${t.name} <span style="color:#8fb89d">(${t.cost}🔬 · ${t.era})</span></div>`;
  }).join("");
}
function renderChurchList(){
  const wrap=document.getElementById("churchList");
  if (!wrap) return;
  wrap.innerHTML=UNESCO_SITES.map(s=>{
    const v=G.villages.find(x=>x.site===s.place);
    const built=!!(v&&v.iglesia), seen=G.unescoSeen.has(s.place);
    return `<div class="${built?"built":seen?"seen":""}">${built?"☑":seen?"◉":"☐"} ${s.church}</div>`;
  }).join("");
}
function renderGastroList(){
  const wrap=document.getElementById("gastroList");
  if (!wrap) return;
  wrap.innerHTML=GASTRO.map(g=>{
    const known=G.gastro.has(g.id);
    return `<div class="${known?"known":""}">${known?"☑":"☐"} <b>${g.name}</b> — ${g.desc}</div>`;
  }).join("");
}
function renderObjectives(){
  const objs=[
    {done:G.villages.length>=1, txt:"🛖 Funda tu primera aldea"},
    {done:G.techsDone.size>=4, txt:"🔬 Investiga 4 tecnologías"},
    {done:G.villages.some(v=>v.fogon), txt:"🍲 Enciende el fogón y conoce el curanto"},
    {done:G.gastro.size>=4, txt:"🍲 Curanto, milcao, chochoca y reitimiento ("+G.gastro.size+"/4)"},
    {done:G.villages.some(v=>v.iglesia), txt:"⛪ Construye una iglesia de madera en minga"},
    {done:G.villages.some(v=>v.fiscal), txt:"🧭 Dale un fiscal a tu iglesia"},
    {done:unescoBuiltCount()>=1, txt:"🏛️ Levanta una iglesia UNESCO por su nombre ("+unescoBuiltCount()+"/16)"},
    {done:G.corsairsRepelled>=1, txt:"🏴‍☠️ Rechaza una incursión corsaria con dalcas o una fortaleza"},
    {done:G.villages.some(v=>v.granIglesia), txt:"🏆 Levanta la Gran Iglesia"},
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
function focusTile(r,c){
  if (view.s<1.45) applyZoom(1.55);
  view.ox=cv.width/2-(c*TILE+TILE/2)*view.s;
  view.oy=cv.height/2-(r*TILE+TILE/2)*view.s;
  clampView();
}
function firstOfType(type){ return G.units.find(u=>u.type===type)||null; }
function guideInfo(){
  const pob=firstOfType("poblador"), dal=firstOfType("dalca"), mis=firstOfType("misionero");
  const v0=G.villages[0]||null;
  const unescoVillage=G.villages.find(v=>v.site)||null;
  const anyFogon=G.villages.some(v=>v.fogon);
  const anyIglesia=G.villages.some(v=>v.iglesia);
  const maxPop=G.villages.reduce((a,v)=>Math.max(a,v.pop),0);
  if (!G.started) return {title:"▶ Pulsa JUGAR", text:"Al empezar te mostraré, paso a paso, qué tocar primero.", label:"▶ Jugar ahora", act:()=>document.getElementById("btnStart").click()};
  if (!G.villages.length) return {title:"1 · Funda tu primera aldea", text:pob?"Tu poblador 🧑‍🌾 ya viene seleccionado: pulsa «🛖 Fundar aldea aquí». Si puedes, hazlo junto a un marcador ⛪ UNESCO o cerca de la costa.":"No queda ningún poblador libre: termina el turno y produce uno en tu aldea.", label:pob?"Centrar al poblador":null, act:pob?()=>{ selectUnit(pob,false); focusTile(pob.r,pob.c); }:null};
  if (G.corsairs.length){
    const co=G.corsairs[0]; const tgt=G.villages.find(v=>v.name===co.target)||G.villages[0];
    return {title:"⚠️ ¡Corsario frente a "+co.target+"!", text:"Saqueará en "+co.turnsLeft+" turno(s): lleva una dalca 🛶 a 2 casillas del barco 🏴‍☠️ o termina una 🛡️ Fortaleza costera en "+co.target+".", label:tgt?"Ir a la aldea amenazada":null, act:tgt?()=>{ selectVillage(tgt); focusTile(tgt.r,tgt.c); }:null};
  }
  if (G.techsDone.size===0) return {title:"2 · Termina turnos e investiga 🔬", text:"Pulsa ⏭ Fin del turno: cada aldea suma ciencia y producción. La primera meta es Cerámica huilliche; con el Enfoque 🔬 Ciencia avanzas más rápido.", label:"Ir a mi aldea", act:()=>{ selectVillage(v0); focusTile(v0.r,v0.c); }};
  if (!hasTech("pesca")) return {title:"3 · Rumbo a la Pesca y el curanto 🍲", text:"Sigue terminando turnos hasta completar Pesca y marisqueo. La dalca 🛶 ya explora el mar: selecciónala y muévela por casillas doradas de agua para descubrir sitios.", label:dal?"Ver la dalca":"Ir a mi aldea", act:dal?()=>{ selectUnit(dal,false); focusTile(dal.r,dal.c); }:()=>{ selectVillage(v0); focusTile(v0.r,v0.c); }};
  if (!anyFogon) return {title:"4 · Enciende el fogón comunitario 🍲", text:"Toca tu aldea y elige «🍲 Fogón y curanto comunitario»: suma comida y deja el curanto en tu ruta de sabores. Después sigue investigando la papa.", label:"Ir a producir", act:()=>{ selectVillage(v0); focusTile(v0.r,v0.c); }};
  if (!hasTech("papa")) return {title:"5 · Investiga la papa nativa 🥔", text:"La Agricultura de la papa te dará el milcao y más comida. Mientras tanto, produce un Poblador extra y funda una segunda aldea en la costa o sobre un sitio UNESCO.", label:"Ir a mi aldea", act:()=>{ selectVillage(v0); focusTile(v0.r,v0.c); }};
  if (!G.gastro.has("chochoca") && maxPop<3) return {title:"6 · Haz crecer una aldea 🌱", text:"Al llegar una aldea a población 3 se enciende el fogón de la chochoca, asada al palo chochoquero. Termina turnos: la comida sobrante hace crecer a tu gente.", label:"Enfoque alimentos", act:()=>setFocus("food")};
  if (!hasTech("mision")) return {title:"7 · Meta mayor: la Misión circular jesuita ⛪", text:"Completa Trueque y luego Misión circular. Entrará un misionero que navega en dalca entre islas, y podrás levantar iglesias de madera en minga con su fiscal.", label:"Enfoque ciencia", act:()=>setFocus("sci")};
  if (!anyIglesia) return {title:"8 · Levanta tu primera iglesia en minga ⛪", text:unescoVillage?("Tu aldea de "+unescoVillage.name+" está sobre un sitio UNESCO: tócala y produce «⛪ Iglesia de madera en minga». Su nombre completo será "+unescoVillage.unescoChurch+"."):"Toca una aldea y produce «⛪ Iglesia de madera en minga». La comunidad la levantará y elegirá a su fiscal.", label:"Ir a construirla", act:()=>{ const v=unescoVillage||v0; selectVillage(v); focusTile(v.r,v.c); }};
  if (mis && !G.missionVisited) return {title:"9 · El misionero ya navega 🛶", text:"Toca al misionero jesuita ⛪ y muévelo por tierra y mar hasta entrar a una aldea: bendecirá la capilla, saludará a su fiscal y sumará 🔬.", label:"Ir al misionero", act:()=>{ selectUnit(mis,false); focusTile(mis.r,mis.c); }};
  if (unescoBuiltCount()===0) return {title:"10 · Ahora, una iglesia UNESCO con nombre 🏛️", text:unescoVillage?"Ya tienes una aldea sobre un sitio UNESCO: construye allí su iglesia para sumarla a tu colección.":"Busca marcadores ⛪ dorados en el mapa: lleva un poblador hasta uno, funda la aldea allí y luego construye su iglesia en minga.", label:unescoVillage?"Ir a la aldea UNESCO":"Ver la isla completa", act:unescoVillage?()=>{ selectVillage(unescoVillage); focusTile(unescoVillage.r,unescoVillage.c); }:()=>fitView()};
  if (G.villages.length<3) return {title:"11 · Expándete por tierra y mar 🗺️", text:"Produce otro Poblador en una aldea, muévelo por casillas doradas y funda en la costa o sobre otro sitio UNESCO. Las dalcas te conectan entre islas.", label:"Ir a producir", act:()=>{ selectVillage(v0); focusTile(v0.r,v0.c); }};
  if (G.gastro.size<4){
    const missing=GASTRO.filter(g=>!G.gastro.has(g.id)).map(g=>g.name).join(", ");
    return {title:"12 · Sabores que faltan: "+missing, text:"Pesca y fogón = curanto · papa = milcao · población 3 = chochoca · trueque o 1567 = reitimiento. Revisa el panel de sabores para ver las pistas de cada plato.", label:"Ver sabores", act:()=>document.getElementById("gastroList")?.scrollIntoView({behavior:"smooth",block:"center"})};
  }
  if (hasTech("madera") && !G.villages.some(v=>v.granIglesia)) return {title:"13 · Prepara la Gran Iglesia 🏆", text:"Elige una aldea con iglesia y produce la Maravilla (400🔨). Junta producción con el Enfoque 🔨 cerca de bosques, fogón y muelle; al terminarla ganarás la partida.", label:"Enfoque producción", act:()=>setFocus("prod")};
  if (unescoBuiltCount()<16) return {title:"14 · Colección UNESCO "+unescoBuiltCount()+"/16 🏛️", text:"Te faltan iglesias por nombre: descubre marcadores ⛪, funda sobre ese sitio y repite la iglesia en minga. La lista completa está en el panel UNESCO.", label:"Ver lista UNESCO", act:()=>document.getElementById("churchList")?.scrollIntoView({behavior:"smooth",block:"center"})};
  return {title:"🎧 Historia casi completa", text:"Ya recorriste la isla, las misiones y los fogones. Escucha la parada actual de la audioguía o sigue jugando en modo libre hasta 1826.", label:"🎧 Escuchar parada", act:()=>speakStop(STOPS[G.currentStop])};
}
function renderGuide(){
  const titleEl=document.getElementById("guideTitle"), textEl=document.getElementById("guideText"), btn=document.getElementById("btnGuideAction");
  if (!titleEl || !textEl || !btn) return;
  const g=guideInfo();
  titleEl.textContent=g.title;
  textEl.textContent=g.text;
  btn.hidden=!g.label;
  btn.textContent=g.label||"";
  btn.onclick=g.act?()=>g.act():null;
}
function selectUnit(u, announce=true){
  G.selected=u; G.selKind="unit";
  const def=UNIT_DEFS[u.type];
  document.getElementById("selTitle").textContent=`${def.emoji} ${def.name}`;
  const terr=terrainAt(u.r,u.c);
  const siteHere=siteAt(u.r,u.c);
  document.getElementById("selInfo").innerHTML=
    `Movimiento: <b>${u.mpLeft}/${unitMp(u)}</b> · Terreno: ${terr==="water"?"mar":terr}<br>`+
    (siteHere?`🏛️ <b>${siteHere.church}</b><br>`:"")+
    `<span style="color:#8fb89d">${u.type==="poblador"?"Puede caminar y cruzar brazos de mar en canoa; funda solo en tierra firme (ideal en un sitio UNESCO).":u.type==="dalca"?"Navega el mar interior, une islas y descubre sitios como los bogadores chonos.":"Viaja en dalca entre islas: visita capillas, suma ciencia y conoce a los fiscales."}</span>`;
  const act=document.getElementById("selActions"); act.innerHTML="";
  if (u.type==="poblador"){
    const b=document.createElement("button");
    b.className="abtn primary"; b.textContent="🛖 Fundar aldea aquí";
    b.onclick=()=>foundVillage(u);
    act.appendChild(b);
  }
  // audioguía: parada más cercana a la unidad
  const ll=tileLatLng(u.r,u.c);
  let best=0, bd=1e9;
  STOPS.forEach((s,i)=>{ const d=Math.hypot(s.lat-ll.lat,s.lng-ll.lng); if(d<bd){bd=d;best=i;} });
  if (best!==G.currentStop) setCurrentStop(best,false);
  if (announce) blip(760,0.08,"sine",0.04);
  renderReachable();
  renderGuide();
}
function selectVillage(v){
  G.selected=v; G.selKind="village";
  document.getElementById("selTitle").textContent=`🛖 ${v.name}`;
  const y=villageYields(v);
  const p=PRODUCTION.find(x=>x.id===v.current);
  document.getElementById("selInfo").innerHTML=
    `👥 Población ${v.pop} · 🌽 reservas ${v.food}<br>`+
    `Rinde/turno: 🌽${y.food} 🔨${y.prod} 🔬${y.sci}<br>`+
    `<span style="color:#8fb89d">Produciendo: ${p? p.name:"—"} (${v.prodPoints}/${p? p.cost:"—"})</span>`+
    (v.site? `<br>🏛️ <b>${v.unescoChurch}</b> — sitio UNESCO aún ${v.iglesia?"consagrado":"por levantar en minga"}`:"")+
    (v.iglesia? `<br>⛪ ${v.churchName||"Iglesia de madera construida"}`:"")+
    (v.fiscal? `<br>🧭 <b>Fiscal:</b> vecino que reza con la comunidad, enseña la doctrina, bautiza en peligro y cuida capilla y cementerio.`:"")+
    (v.fogon? `<br>🍲 Fogón comunitario: curanto y minga`:"")+
    (v.muelle?` · ⚓ Muelle`:"")+(v.fortaleza?` · 🛡️ Fortaleza`:"");
  const act=document.getElementById("selActions"); act.innerHTML="";
  const list=document.createElement("div"); list.className="prodlist";
  for (const pr of PRODUCTION){
    const b=document.createElement("button");
    b.className="abtn"+(v.current===pr.id?" primary":"");
    const avail=prodAvailable(pr,v);
    b.disabled=!avail;
    b.innerHTML=`${pr.name} · ${pr.cost}🔨<span style="display:block;font-size:10.5px;color:#9fc7ab">${pr.desc}${pr.reqTech&&!hasTech(pr.reqTech)?" · 🔒 requiere "+TECHS.find(t=>t.id===pr.reqTech).name:""}</span>`;
    b.onclick=()=>{ v.current=pr.id; v.prodPoints=0; selectVillage(v); blip(700,0.08,"sine",0.04); };
    list.appendChild(b);
  }
  const note=document.createElement("p");
  note.style.cssText="font-size:11px;color:#8fb89d;margin:4px 0 0";
  note.textContent="La producción avanza cada fin de turno según el enfoque del pueblo. Las iglesias no las baja ningún arquitecto: las levanta la comunidad en minga y las mantiene su fiscal.";
  act.appendChild(list); act.appendChild(note);
  const ll=tileLatLng(v.r,v.c);
  let best=0, bd=1e9;
  STOPS.forEach((s,i)=>{ const d=Math.hypot(s.lat-ll.lat,s.lng-ll.lng); if(d<bd){bd=d;best=i;} });
  if (best!==G.currentStop) setCurrentStop(best,false);
  renderGuide();
}
let reachMap=null;
function renderReachable(){
  reachMap=null;
  if (G.selKind!=="unit"||!G.selected) return;
  reachMap=reachable(G.selected);
}

function showCorsairInfo(co){
  G.selected=co; G.selKind="corsair"; reachMap=null;
  document.getElementById("selTitle").textContent="🏴‍☠️ Corsario";
  document.getElementById("selInfo").innerHTML=
    `<b>${co.label}</b> frente a <b>${co.target}</b> · saqueo en <b>${co.turnsLeft}</b> turno(s)<br>`+
    `<span style="color:#8fb89d">Defensa: una dalca 🛶 o el misionero a 2 casillas de este barco ahuyenta al corsario; una 🛡️ Fortaleza costera en ${co.target} también lo repele al terminar el turno.</span>`;
  const act=document.getElementById("selActions"); act.innerHTML="";
  const dal=G.units.find(u=>u.type==="dalca");
  if (dal){
    const b=document.createElement("button");
    b.className="abtn primary"; b.textContent="🛶 Ver mi dalca";
    b.onclick=()=>{ selectUnit(dal,false); focusTile(dal.r,dal.c); };
    act.appendChild(b);
  }
  blip(180,0.12,"square",0.05);
}
function showSiteInfo(site){
  G.selected=site; G.selKind="site"; reachMap=null;
  document.getElementById("selTitle").textContent=`🏛️ ${site.place}`;
  document.getElementById("selInfo").innerHTML=
    `<b>${site.church}</b><br>`+
    `<span style="color:#8fb89d">Una de las 16 iglesias UNESCO de Chiloé. Lleva un poblador hasta esta casilla y funda la aldea; luego investiga <b>Misión circular jesuita</b> y construye el templo en minga, con su fiscal.</span>`;
  document.getElementById("selActions").innerHTML="";
  blip(880,0.1,"triangle",0.05);
}

// ---------- Audioguía (patrón de los juegos anteriores) ----------
function setCurrentStop(idx, announce=true){
  const s=STOPS[idx]; if(!s) return;
  const changed=G.currentStop!==idx;
  if (changed && ttsPlaying) stopSpeech();
  G.currentStop=idx;
  const glyphs=["①","②","③","④","⑤","⑥","⑦","⑧","⑨"];
  document.getElementById("stopTitle").textContent=`${glyphs[idx]} ${s.title}`;
  document.getElementById("stopSub").textContent=s.subtitle+" · "+s.stay+" min en la parada real";
  document.getElementById("stopTranscript").textContent=s.transcript;
  document.getElementById("stopTrivia").textContent="💡 "+s.trivia;
  document.getElementById("stopTips").textContent="🥾 "+s.tips;
  const img=document.getElementById("stopImg");
  img.src=s.img; img.alt=s.imgCaption; img.style.display="block";
  img.onerror=()=>{img.style.display="none";};
  document.getElementById("stopBioLink").href=`https://www.inaturalist.org/observations?lat=${s.lat}&lng=${s.lng}&radius=2${s.taxa?`&iconic_taxa=${s.taxa}`:""}`;
  document.getElementById("stopExternalWrap").style.display="none";
  document.getElementById("audioMeta").textContent=`🎧 ${s.voiceName} · audio del tour · ${s.durationSeconds}s`;
  document.getElementById("btnPlayStop").classList.add("pulse");
  renderStopsChips();
  if (changed && announce) postMsg("audioguide-stop-enter",{stopId:s.id, order:s.order});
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
function pickVoice(){
  const vs=window.speechSynthesis?speechSynthesis.getVoices():[];
  return vs.find(v=>/es[-_]cl/i.test(v.lang))||vs.find(v=>/^es/i.test(v.lang))||null;
}
if (window.speechSynthesis) speechSynthesis.onvoiceschanged=()=>{};
let ttsTimer=null, ttsPlaying=false, ttsPaused=false, currentUtter=null, ttsPrimed=false;
let audioMode=null, currentAudioStop=null;
const stopAudioEl=new Audio();
stopAudioEl.preload="metadata";
stopAudioEl.addEventListener("ended",()=>{ if (currentAudioStop && audioMode==="mp3") finishUtterance(currentAudioStop,true); });
stopAudioEl.addEventListener("error",()=>{ if (currentAudioStop && audioMode==="mp3"){ const s=currentAudioStop; audioMode=null; speakStopWithTts(s); } });
function primeSpeech(){
  if (ttsPrimed || !("speechSynthesis" in window)) return;
  try{ const pu=new SpeechSynthesisUtterance(" "); pu.volume=0; pu.rate=2; speechSynthesis.speak(pu); ttsPrimed=true; }catch(e){}
}
function showSpeechFallback(){
  const w=document.getElementById("stopExternalWrap");
  if (w) w.style.display="block";
  toast("🔇 Tu navegador bloqueó la voz en esta ventana. Ábrela en la audioguía original 👇");
}
function speakStopWithTts(stop){
  if (!("speechSynthesis" in window)){ toast("Este navegador no tiene síntesis de voz; lee el guión en el panel."); showSpeechFallback(); return; }
  primeSpeech();
  try{ stopAudioEl.pause(); }catch(e){}
  audioMode="tts"; currentAudioStop=stop;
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
  document.getElementById("audioMeta").textContent=`Voz IA: ${stop.voiceName} · ${stop.durationSeconds}s`;
  blip(660,0.1);
  setTimeout(()=>{
    if (currentUtter!==u || !ttsPlaying || uStarted) return;
    if (!speechSynthesis.speaking && !speechSynthesis.pending){ stopSpeech(); showSpeechFallback(); }
  },2500);
}
function speakStop(stop){
  const src=stop.audioUrl||`/audio/narraciones/${stop.id}.mp3`;
  playStopMp3(stop,src);
}
function playStopMp3(stop,src){
  stopSpeech();
  audioMode="mp3"; currentAudioStop=stop; ttsPlaying=true; ttsPaused=false;
  stopAudioEl.src=src;
  stopAudioEl.playbackRate=1;
  try{ stopAudioEl.currentTime=0; }catch(e){}
  const prog=document.getElementById("audioProg");
  clearInterval(ttsTimer);
  ttsTimer=setInterval(()=>{
    if (ttsPaused) return;
    const d=stopAudioEl.duration||stop.durationSeconds;
    if (d && isFinite(d)) prog.style.width=Math.min(100,stopAudioEl.currentTime/d*100)+"%";
  },250);
  setAudioUI("playing");
  document.getElementById("audioMeta").textContent=`🎧 Voces Catalina y Lorenzo (audio del tour) · ${stop.durationSeconds}s`;
  blip(660,0.1);
  const p=stopAudioEl.play();
  if (p && p.catch) p.catch(()=>{ if (currentAudioStop===stop && audioMode==="mp3"){ audioMode=null; speakStopWithTts(stop); } });
}
function finishUtterance(stop, completed){
  clearInterval(ttsTimer); ttsPlaying=false; ttsPaused=false; audioMode=null; currentAudioStop=null;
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
  if (audioMode==="mp3"){
    if (stopAudioEl.paused){
      const p=stopAudioEl.play();
      if (p && p.catch) p.catch(()=>{ if (currentAudioStop) speakStopWithTts(currentAudioStop); });
      ttsPaused=false; document.getElementById("btnPauseStop").textContent="⏸ Pausa";
    } else {
      stopAudioEl.pause(); ttsPaused=true; document.getElementById("btnPauseStop").textContent="▶ Sigue";
    }
    return;
  }
  if(ttsPaused){ speechSynthesis.resume(); ttsPaused=false; document.getElementById("btnPauseStop").textContent="⏸ Pausa"; }
  else { speechSynthesis.pause(); ttsPaused=true; document.getElementById("btnPauseStop").textContent="▶ Sigue"; }
}
function stopSpeech(){
  try{ stopAudioEl.pause(); stopAudioEl.currentTime=0; }catch(e){}
  audioMode=null; currentAudioStop=null;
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
  if (state==="idle") document.getElementById("btnPauseStop").textContent="⏸ Pausa";
  if (state==="playing") play.classList.remove("pulse");
}

// ---------- Dibujo del mapa ----------
const TERRAIN_COLORS={water:0, beach:1, grass:2, forest:3, hills:4};
function drawTile(r,c){
  const terr=terrainAt(r,c);
  const x=c*TILE, y=r*TILE;
  const key=r+","+c;
  const isExpl=G.explored.has(key), isVis=G.visible.has(key);
  let col;
  if (terr==="water") col="#1d6fa8";
  else if (terr==="beach") col="#e8d5a8";
  else if (terr==="grass") col=(r+c)%2? "#3d8b4f":"#37914a";
  else if (terr==="forest") col="#226638";
  else col="#8a7a5c";
  ctx.fillStyle=col; ctx.fillRect(x,y,TILE,TILE);
  if (terr==="water"){
    ctx.strokeStyle="rgba(190,230,250,.5)"; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.moveTo(x+4,y+TILE*0.4); ctx.lineTo(x+TILE-4,y+TILE*0.4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x+7,y+TILE*0.68); ctx.lineTo(x+TILE-7,y+TILE*0.68); ctx.stroke();
  } else if (terr==="forest"){
    ctx.fillStyle="#175c33";
    ctx.beginPath(); ctx.arc(x+9,y+19,7,0,6.29); ctx.arc(x+19,y+14,8,0,6.29); ctx.arc(x+13,y+23,6,0,6.29); ctx.fill();
  } else if (terr==="hills"){
    ctx.strokeStyle="#6e5a3c"; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(x+4,y+TILE-6); ctx.lineTo(x+TILE/2,y+7); ctx.lineTo(x+TILE-4,y+TILE-6); ctx.stroke();
  } else if (terr==="beach"){
    ctx.fillStyle="rgba(120,90,40,.35)";
    ctx.fillRect(x+5,y+8,3,3); ctx.fillRect(x+19,y+18,3,3);
  }
  if (reachMap && reachMap.has(key)){
    ctx.fillStyle="rgba(255,233,168,.30)"; ctx.fillRect(x,y,TILE,TILE);
    ctx.strokeStyle="rgba(255,233,168,.85)"; ctx.lineWidth=1.6; ctx.strokeRect(x+1.5,y+1.5,TILE-3,TILE-3);
  }
  if (!isExpl){
    ctx.fillStyle="rgba(6,16,10,.88)"; ctx.fillRect(x,y,TILE,TILE);
  } else if (!isVis){
    ctx.fillStyle="rgba(6,16,10,.45)"; ctx.fillRect(x,y,TILE,TILE);
  }
}
function drawMap(){
  for (let r=0;r<ROWS;r++) for (let c=0;c<COLS;c++) drawTile(r,c);
  // chozas de descubrimiento
  for (const h of HUTS){
    if (h.loto) continue;
    if (!G.explored.has(h.r+","+h.c)) continue;
    ctx.font="15px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText("🛖", h.c*TILE+TILE/2, h.r*TILE+TILE/2);
    ctx.textBaseline="alphabetic";
  }
  // sitios UNESCO ya explorados (sin aldea encima)
  for (const s of UNESCO_SITES){
    if (villageAt(s.r,s.c)) continue;
    if (!G.explored.has(s.r+","+s.c)) continue;
    const x=s.c*TILE+TILE/2, y=s.r*TILE+TILE/2;
    ctx.save(); ctx.translate(x,y);
    const sel=G.selKind==="site"&&G.selected===s;
    ctx.strokeStyle=sel?"#ffe9a8":"rgba(232,182,76,.9)"; ctx.lineWidth=sel?2.2:1.6;
    ctx.beginPath(); ctx.arc(0,0,sel?13+2*Math.sin(Date.now()/240):12,0,6.29); ctx.stroke();
    ctx.font="14px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText("⛪",0,1);
    ctx.textBaseline="alphabetic";
    if (view.s>=1.45){
      ctx.font="bold 8.5px sans-serif";
      const tw=ctx.measureText(s.place).width+7;
      ctx.fillStyle="rgba(10,25,16,.78)";
      ctx.beginPath(); ctx.roundRect(-tw/2,10,tw,11,5); ctx.fill();
      ctx.fillStyle="#ffe9a8"; ctx.fillText(s.place,0,19);
    }
    ctx.restore();
  }
  // aldeas
  for (const v of G.villages){
    const x=v.c*TILE+TILE/2, y=v.r*TILE+TILE/2;
    ctx.save(); ctx.translate(x,y);
    ctx.fillStyle="rgba(0,0,0,.3)"; ctx.beginPath(); ctx.ellipse(0,11,17,6,0,0,6.29); ctx.fill();
    ctx.font="20px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText(v.granIglesia? "⛪": v.iglesia? "⛪":"🏠", 0, -2);
    ctx.textBaseline="alphabetic";
    ctx.font="bold 9.5px sans-serif";
    ctx.fillStyle="rgba(10,25,16,.7)";
    const tw=ctx.measureText(v.name).width+8;
    ctx.beginPath(); ctx.roundRect(-tw/2,-27,tw,13,6); ctx.fill();
    ctx.fillStyle="#ffe9a8"; ctx.fillText(v.name,0,-17);
    ctx.fillStyle="#fff"; ctx.font="bold 9px sans-serif";
    ctx.fillText(String(v.pop), 13, 12);
    ctx.restore();
  }
  // unidades
  for (const u of G.units){
    const px=u.c*TILE+TILE/2, py=u.r*TILE+TILE/2;
    const sel=G.selKind==="unit"&&G.selected===u;
    ctx.save(); ctx.translate(px,py);
    if (sel){
      ctx.strokeStyle="#ffe9a8"; ctx.lineWidth=2.4;
      ctx.beginPath(); ctx.arc(0,0,15+2*Math.sin(Date.now()/240),0,6.29); ctx.stroke();
    }
    ctx.fillStyle="rgba(255,255,255,.92)";
    ctx.beginPath(); ctx.arc(0,0,12,0,6.29); ctx.fill();
    ctx.strokeStyle=sel?"#e8b64c":"#2b6b46"; ctx.lineWidth=sel?2.4:1.6; ctx.stroke();
    ctx.font="15px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText(UNIT_DEFS[u.type].emoji,0,1);
    ctx.textBaseline="alphabetic";
    ctx.restore();
  }
  // barcos corsarios (amenaza activa)
  for (const co of G.corsairs){
    const px=co.c*TILE+TILE/2, py=co.r*TILE+TILE/2;
    ctx.save(); ctx.translate(px,py);
    const sel=G.selKind==="corsair"&&G.selected===co;
    ctx.strokeStyle=sel?"#ffe9a8":"#e05252"; ctx.lineWidth=sel?2.4:1.8;
    ctx.beginPath(); ctx.arc(0,0,14+1.6*Math.sin(Date.now()/220),0,6.29); ctx.stroke();
    ctx.fillStyle="rgba(12,8,8,.94)";
    ctx.beginPath(); ctx.arc(0,0,12,0,6.29); ctx.fill();
    ctx.font="13px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText("🏴‍☠️",0,1);
    ctx.textBaseline="alphabetic";
    ctx.fillStyle="#e05252";
    ctx.beginPath(); ctx.arc(11,-11,7,0,6.29); ctx.fill();
    ctx.fillStyle="#fff"; ctx.font="bold 9px sans-serif";
    ctx.fillText(String(co.turnsLeft),11,-8);
    ctx.restore();
  }
}
function render(){
  ctx.clearRect(0,0,cv.width,cv.height);
  ctx.fillStyle="#0d2b1b"; ctx.fillRect(0,0,cv.width,cv.height);
  ctx.save();
  ctx.translate(view.ox,view.oy); ctx.scale(view.s,view.s);
  drawMap();
  ctx.restore();
}

// ---------- Entrada (tap/click, pinch, pan) ----------
function clientToTile(e){
  const r=cv.getBoundingClientRect();
  const sx=(e.clientX-r.left)*cv.width/r.width, sy=(e.clientY-r.top)*cv.height/r.height;
  const wx=(sx-view.ox)/view.s, wy=(sy-view.oy)/view.s;
  return {c:Math.floor(wx/TILE), r:Math.floor(wy/TILE), wx, wy};
}
let tapStart=null, panDrag=null, pinch=null;
const activePointers=new Map();
cv.addEventListener("pointerdown", e=>{
  if (e.pointerType==="mouse" && e.button!==0) return;
  primeSpeech();
  activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  try{ cv.setPointerCapture(e.pointerId); }catch(err){}
  if (activePointers.size===2){
    const pts=[...activePointers.values()];
    pinch={d0:Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y)||1, s0:view.s};
    tapStart=null; panDrag=null;
    return;
  }
  if (activePointers.size>2) return;
  const t=clientToTile(e);
  const hitUnit=G.units.find(u=>u.r===t.r&&u.c===t.c);
  const hitVillage=villageAt(t.r,t.c);
  tapStart={id:e.pointerId, r:t.r, c:t.c, x:e.clientX, y:e.clientY, t:performance.now(), hitUnit:!!hitUnit, hitVillage:!!hitVillage};
  if (!hitUnit && !hitVillage && view.s>1) panDrag={id:e.pointerId, lx:e.clientX, ly:e.clientY};
});
cv.addEventListener("pointermove", e=>{
  if (activePointers.has(e.pointerId)) activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if (pinch && activePointers.size===2){
    const pts=[...activePointers.values()];
    const d=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
    const r=cv.getBoundingClientRect();
    const mx=((pts[0].x+pts[1].x)/2-r.left)*cv.width/r.width;
    const my=((pts[0].y+pts[1].y)/2-r.top)*cv.height/r.height;
    applyZoom(pinch.s0*d/pinch.d0, mx, my);
    return;
  }
  if (panDrag && e.pointerId===panDrag.id){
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
  if (wasPinch){ tapStart=null; panDrag=null; return; }
  if (panDrag && e.pointerId===panDrag.id && Math.hypot(e.clientX-panDrag.lx,e.clientY-panDrag.ly)>2){ panDrag=null; tapStart=null; return; }
  panDrag=null;
  if (!tapStart || e.pointerId!==tapStart.id) return;
  const moved=Math.hypot(e.clientX-tapStart.x, e.clientY-tapStart.y);
  const dt=performance.now()-tapStart.t;
  const startTap=tapStart;
  tapStart=null;
  if (moved>14 || dt>600) return;
  handleTap(startTap.r, startTap.c);
}
cv.addEventListener("pointerup", endPointer);
cv.addEventListener("pointercancel", endPointer);
function tryMoveSelected(r,c){
  if (G.selKind!=="unit" || !G.selected) return false;
  const reach=reachable(G.selected);
  const k=r+","+c;
  if (!reach.has(k)) return false;
  const u=G.selected;
  u.r=r; u.c=c;
  u.mpLeft-=reach.get(k);
  revealAround(r,c,UNIT_DEFS[u.type].sight); recomputeVisible();
  discoverSitesAround(r,c,true);
  const hut=HUTS.find(h=>!h.loto&&h.r===r&&h.c===c);
  if (hut){
    hut.loto=true;
    const roll=Math.random();
    if (roll<0.35){ G.money+=60; toast("🛖 ¡Choza abandonada! Encuentras $60 en trueque."); }
    else if (roll<0.65){ G.sciPool+=18; toast("🛖 ¡Choza abandonada! Ganas 18🔬 de conocimiento local."); }
    else if (!G.gastro.has("chochoca")){ knownGastro("chochoca"); }
    else { G.units.push({type:"poblador", r, c, mpLeft:0}); toast("🛖 ¡Una familia se suma como poblador libre!"); }
    blip(988,0.15,"triangle",0.06);
    postMsg("hut-opened",{r,c});
  }
  if (u.type==="misionero"){
    const vil=villageAt(r,c);
    if (vil){ G.missionVisited=true;
      if (vil.iglesia && !vil.fiscal){
        vil.fiscal=true; G.sciPool+=12; addScore(10);
        toast(`🧭 El misionero reconoce a un <b>fiscal</b> para ${vil.name}: guiará la oración y cuidará la iglesia todo el año · +12🔬 +10 pts`);
      } else {
        G.sciPool+=8; addScore(10);
        toast(`⛪ La misión circular visita ${vil.name}${vil.fiscal?" y saluda a su fiscal":""} · +8🔬 +10 pts`);
      }
      refreshHUD();
    }
  }
  selectUnit(u,false);
  renderReachable();
  return true;
}
function handleTap(r,c){
  if (!G.started || G.wonOverlay) return;
  const u=unitAt(r,c), v=villageAt(r,c), site=siteAt(r,c);
  // El misionero puede entrar a una aldea para visitar su capilla y a su fiscal.
  if (v && G.selKind==="unit" && G.selected && G.selected.type==="misionero" && G.selected!==u && tryMoveSelected(r,c)) return;
  if (v && u){
    if (G.selected===u) selectVillage(v); else selectUnit(u,true);
    return;
  }
  if (v){ selectVillage(v); blip(700,0.08,"sine",0.04); return; }
  if (u){ selectUnit(u,true); return; }
  const co=corsairAt(r,c);
  if (co && !(G.selKind==="unit" && G.selected && (G.selected.type==="dalca"||G.selected.type==="misionero"))){ showCorsairInfo(co); return; }
  if (tryMoveSelected(r,c)) return;
  if (co){ showCorsairInfo(co); return; }
  if (site && G.explored.has(r+","+c)){ showSiteInfo(site); return; }
  if (G.selKind==="unit" && G.selected){
    toast("Esa casilla está fuera del alcance de esta unidad este turno. Las resaltadas brillan en dorado.");
    blip(200,0.08,"square",0.04);
  }
}
cv.addEventListener("wheel", e=>{
  e.preventDefault();
  const r=cv.getBoundingClientRect();
  const sx=(e.clientX-r.left)*cv.width/r.width, sy=(e.clientY-r.top)*cv.height/r.height;
  applyZoom(view.s*(e.deltaY<0?1.12:0.89), sx, sy);
},{passive:false});
document.getElementById("btnZoomIn").addEventListener("click",()=>applyZoom(view.s*1.3));
document.getElementById("btnZoomOut").addEventListener("click",()=>applyZoom(view.s/1.3));
document.getElementById("btnZoomReset").addEventListener("click",()=>fitView());

// ---------- Bucle (los turnos avanzan con el botón; el render es continuo) ----------
function step(){
  render();
  requestAnimationFrame(step);
}

// ---------- Controles ----------
function setFocus(f){
  G.focus=f;
  for (const [id,key] of [["focusFood","food"],["focusSci","sci"],["focusProd","prod"]]){
    document.getElementById(id).classList.toggle("sel", key===f);
  }
  if (G.selKind==="village" && G.selected) selectVillage(G.selected);
  blip(700,0.08,"sine",0.04);
}
document.getElementById("focusFood").addEventListener("click",()=>setFocus("food"));
document.getElementById("focusSci").addEventListener("click",()=>setFocus("sci"));
document.getElementById("focusProd").addEventListener("click",()=>setFocus("prod"));
document.getElementById("btnEndTurn").addEventListener("click",endTurn);
document.getElementById("btnEndTurnHud").addEventListener("click",endTurn);
document.getElementById("btnPlayStop").addEventListener("click",()=>speakStop(STOPS[G.currentStop]));
document.getElementById("btnPauseStop").addEventListener("click",pauseSpeech);
document.getElementById("btnStopStop").addEventListener("click",stopSpeech);
document.getElementById("btnSound").addEventListener("click",function(){
  G.sound=!G.sound;
  this.textContent=G.sound?"🔊":"🔇";
  if(!G.sound) stopSpeech();
});
document.getElementById("btnRestart").addEventListener("click",()=>location.reload());
window.addEventListener("keydown", e=>{
  const tag=(document.activeElement&&document.activeElement.tagName)||"";
  const onButton=tag==="BUTTON"||tag==="A"||tag==="INPUT";
  if (e.code==="Space" && !onButton){
    e.preventDefault();
    if (ttsPlaying) pauseSpeech(); else speakStop(STOPS[G.currentStop]);
  }
  if (e.code==="Enter" && !onButton) endTurn();
  if (e.code==="Equal"||e.code==="NumpadAdd") applyZoom(view.s*1.2);
  if (e.code==="Minus"||e.code==="NumpadSubtract") applyZoom(view.s/1.2);
});
document.getElementById("btnStart").addEventListener("click",()=>{
  G.started=true;
  primeSpeech();
  document.getElementById("ovStart").hidden=true;
  renderGuide();
  cv.focus({preventScroll:true});
  toast("🧑‍🌾 Toca al <b>Poblador</b> (ya está seleccionado) y funda tu primera aldea en tierra firme —ideal junto a un sitio ⛪ UNESCO o a la costa para el fogón.");
  blip(523,0.12,"triangle",0.05);
});
document.getElementById("btnKeepPlaying").addEventListener("click",()=>{
  document.getElementById("ovWin").hidden=true; G.wonOverlay=false;
});
document.getElementById("btnPlayAgain").addEventListener("click",()=>location.reload());
document.getElementById("btnKeepEnd").addEventListener("click",()=>{
  document.getElementById("ovEnd").hidden=true; G.wonOverlay=false;
});
document.getElementById("btnRestartEnd").addEventListener("click",()=>location.reload());

if (new URLSearchParams(location.search).get("embed")==="1") document.body.classList.add("embed");

// ---------- Arranque ----------
function nearestLand(r,c){
  for (let d=0;d<12;d++){
    for (let rr=r-d;rr<=r+d;rr++) for (let cc=c-d;cc<=c+d;cc++){
      if (Math.max(Math.abs(rr-r),Math.abs(cc-c))===d && isLand(rr,cc) && terrainAt(rr,cc)!=="water") return {r:rr,c:cc};
    }
  }
  return {r,c};
}
function nearestWater(r,c){
  for (let d=1;d<12;d++){
    for (let rr=r-d;rr<=r+d;rr++) for (let cc=c-d;cc<=c+d;cc++){
      if (Math.max(Math.abs(rr-r),Math.abs(cc-c))===d && terrainAt(rr,cc)==="water") return {r:rr,c:cc};
    }
  }
  return {r,c};
}
{
  const sPos=nearestLand(16,11); // Castro, en el fiordo: tu primera aldea puede ser UNESCO
  const wPos={r:16,c:24}; // Golfo de Ancud al oriente: mar abierto para la dalca inicial
  const settler={type:"poblador", r:sPos.r, c:sPos.c, mpLeft:unitMp({type:"poblador"})};
  const dalca={type:"dalca", r:wPos.r, c:wPos.c, mpLeft:unitMp({type:"dalca"})};
  G.units=[settler, dalca];
  G.selected=settler; G.selKind="unit";
  revealAround(settler.r,settler.c,2); revealAround(dalca.r,dalca.c,3);
  recomputeVisible();
  discoverSitesAround(settler.r,settler.c,false); discoverSitesAround(dalca.r,dalca.c,false);
}
renderStopsChips(); renderObjectives(); refreshHUD();
if (cv.clientWidth && cv.clientWidth<560) applyZoom(1.65);
setCurrentStop(0,false);
selectUnit(G.selected,false);
document.getElementById("btnPlayStop").classList.remove("pulse");
requestAnimationFrame(step);
