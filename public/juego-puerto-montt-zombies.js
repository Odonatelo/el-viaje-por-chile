
"use strict";
/* PUERTO MONTT BIZARRO: ¡ESTÁN LLEGANDO! — oleadas, tienda y 13 etapas (una por parada). */

const TOUR_URL = "https://www.interpretaciondelpatrimonio.cl/tour/tour-puerto-montt-bizarro";
const STOPS = [
  { id:"stop-puertomontt-1", order:1, lat:-41.4747, lng:-72.9391, taxa:"", durationSeconds:210,
    title:"La fundación de Vicente Pérez Rosales", subtitle:"El Astillero de Melipulli, donde el 12 de febrero de 1853 renació una ciudad",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/502dc2df-2248-4ec7-83f7-11deddf3a47d_800x600.jpg", imgCaption:"El borde del Seno de Reloncaví, donde Pérez Rosales fundó la nueva ciudad",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/21b1a163-448d-4b42-9118-72f7a4a5dfd8.m4a",
    transcript:"Estás en el sitio donde se re-fundó Puerto Montt, el antiguo Astillero de Melipulli. Aquí, el 12 de febrero de 1853, Vicente Pérez Rosales dio cuenta de la ubicación de la nueva ciudad y del nombre de sus calles. Rosales, cronista y dibujante, ha sido vinculado por teorías dudosas a sociedades secretas e incluso a los Iluminati, aunque la evidencia falta. Lo real: perteneció al Clan de los Ochocientos y a la familia Larraín. Sus Recuerdos del Pasado fueron considerados por César Aira uno de los libros más bellos de nuestras literaturas. Antes de Rosales, esta tierra tuvo nombres prohibidos: Cayenel y Melipulli. La historia continúa en la calle Antonio Varas.",
    trivia:"¿Sabías que Puerto Montt se fundó en la playa de Melipulli? El 12 de febrero de 1853, Vicente Pérez Rosales fundó la ciudad, acompañado por José Ramírez, Buenaventura Martínez, el párroco Miguel Sevilla y el alemán Santiago Foltz.",
    tips:"Sitúa tu mirada en el borde costero: en 1853 la bahía llegaba casi hasta la Plaza de Armas." },
  { id:"stop-puertomontt-2", order:2, lat:-41.4733, lng:-72.941, taxa:"", durationSeconds:235,
    title:"Un Monumento a la Colonización: significados Ocultos", subtitle:"El bronce de los colonos alemanes y la misteriosa leyenda de Pichi Juan",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/36584e76-c841-428b-a585-241e0854fcaf_800x600.jpg", imgCaption:"El Monumento a la Colonización Alemana y la plaza que lo acoge",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/103094eb-1381-4a72-a719-8ba5bc3acbf4.m4a",
    transcript:"Este monumento tiene múltiples significados ocultos. Entre 1846 y 1880 más de cinco mil alemanes llegaron a la zona, transformando el paisaje natural: se taló el bosque nativo y la tierra se dedicó a la agricultura y la ganadería. Escondido en el bronce está Pichi Juan, el talador mapuche que guió a los colonos por la selva. Oreste Plath contó su leyenda: imprescindible para Pérez Rosales, a quien vendió la destrucción del bosque por treinta pesos. Las llamas devoraron leguas y el sol se oscureció un mes. Pichi Juan, el guía de los pioneros, terminó olvidado: no se sabe la fecha de su muerte. Hoy vive en el folklore de Puerto Montt.",
    trivia:"¿Sabías que la leyenda de Pichi Juan fue recogida por Oreste Plath? Fue el talador mapuche que guió a los colonos por estos bosques.",
    tips:"Detente frente al grupo de bronce y busca a Pichi Juan: lleva un hacha y acompaña a un pequeño perro." },
  { id:"stop-puertomontt-3", order:3, lat:-41.47184, lng:-72.94062, taxa:"", durationSeconds:195,
    title:"De la Gobernación a la Plaza: Refugios y sombras", subtitle:"La Gobernación, los aleros que dan refugio y la sombra de la memoria",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/1e3344f9-251d-4315-97f3-ad7c2f8e2b57_800x600.jpg", imgCaption:"La Gobernación Provincial y el ángulo de calle San Martín que mira a la plaza",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/ea9ca46f-88a3-47b9-94a9-a6c984cc0779.m4a",
    transcript:"Frente a ti, la Gobernación Provincial: entregada en 1950, uno de los primeros edificios en altura de la terraza fundacional, de estética moderna y austera. Desde este ángulo de calle San Martín se aprecia la Plaza de Armas, la primera plaza pública de Chile que tuvo jardín, según Vicente Pérez Rosales. En 1892 se construyó la Plaza Manuel José Irarrázabal con kiosko y glorieta. Pero este edificio también guarda sombra: durante la dictadura se detuvo y juzgó aquí a opositores, y por eso hoy es parte de la Ruta de la Memoria. Desde 2003 la plaza volvió a llamarse Buenaventura Martínez, en honor al capitán que fundó la ciudad.",
    trivia:"¿Sabías que esta plaza fue la primera de Chile en tener jardín? Así lo registró Vicente Pérez Rosales, testigo directo de su creación.",
    tips:"Es un edificio público: puedes asomarte a su planta baja para conocer el patrimonio institucional de la provincia." },
  { id:"stop-puertomontt-4", order:4, lat:-41.47179, lng:-72.93964, taxa:"Plantae", durationSeconds:205,
    title:"Una Plaza… aeterna transitus", subtitle:"La plaza que soñó Rosales y que ha cambiado con la ciudad",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/89f04678-f3e0-4520-b2ae-052018befe24_800x600.jpg", imgCaption:"La Plaza de Armas de Puerto Montt, el aeterna transitus de la ciudad",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/ff4a4dd8-a618-485e-8817-72e66c4eacf4.m4a",
    transcript:"Estás en la Plaza de Armas de Puerto Montt, un espacio en transición permanente según el propio Vicente Pérez Rosales. En su carta al Ministerio del Interior de 1853 propuso llamarla Plaza Martínez, honor al primer marino chileno en anclar en el puerto. Con el tiempo fue Manuel José Irarrázabal en 1892 y, para la mayoría, siempre Plaza de Armas. Esta es la plaza que más remodelaciones ha tenido en Chile desde la independencia: la han llamado hermosa, horrible, moderna, extraña, indescifrable y cambiante. La última remodelación responde al Plan Centro. Hoy, desde tu posición, puedes juzgar este aeterna transitus con tus propios ojos.",
    trivia:"¿Sabías que esta plaza es la que más remodelaciones ha sufrido en Chile? Desde la declaración de independencia ha cambiado una y otra vez.",
    tips:"Busca la glorieta que data de 2003: desde ese año la plaza recuperó oficialmente el nombre de Buenaventura Martínez." },
  { id:"stop-puertomontt-5", order:5, lat:-41.47062, lng:-72.93994, taxa:"", durationSeconds:220,
    title:"La Catedral y los Exorcismos", subtitle:"El templo de alerce, la visita papal y la «endemoniada puertomontina»",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/057233fa-c0a2-4167-b67d-62bb59733b9d_800x600.jpg", imgCaption:"La Catedral de Puerto Montt: frontis neoclásico y torre de tejuelas de cobre",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/f417ad7a-3fb6-4d0a-8fd9-93e24ebe80ea.m4a",
    transcript:"La primera piedra de la Catedral se puso en 1856 y prevalece como el único edificio de la época fundacional en pie hasta hoy. De arquitectura neoclásica, fue testigo de la visita del Papa Juan Pablo II en 1987 y de eventos más paranormales. Observa sus cuatro columnas dóricas que asemejan al Partenón y sus 12 columnas de alerce. Antes de ser catedral, en 1880 fue teatro y cuartel de tropas para la Guerra del Pacífico. En 2004 conmocionó a la ciudad el caso de la endemoniada puertomontina: el párroco Nelson González fue enviado a enfrentar una presunta posesión que llenó portadas y programas como El Día Menos Pensado de Carlos Pinto.",
    trivia:"¿Sabías que el caso de la endemoniada puertomontina llamó la atención de la televisión? Ocurrido en 2004, inspiró programas como El Día Menos Pensado, de Carlos Pinto.",
    tips:"Entra a la catedral y observa las 12 columnas de alerce: las maderas nativas sostienen todo el peso del edificio." },
  { id:"stop-puertomontt-6", order:6, lat:-41.47085, lng:-72.94084, taxa:"", durationSeconds:240,
    title:"Los Fantasmas de Casa Pauly", subtitle:"La mansión de 1903 que vio a Claudio Arrau y que hoy guarda misterios",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/54044219-9e53-4dbb-a3c9-774e695c35cf_800x600.jpg", imgCaption:"Casa Pauly: la mansión de 1903 convertida en centro cultural",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/0d6b2bb2-671f-48f7-bf38-12bb698e339f.m4a",
    transcript:"Estás frente a la Casa Pauly, construida en 1903 para Guillermo Pauly Gleisner y Teresa O'elckers. Era tan imponente que se veía desde el mar, y en 2009 fue declarada Monumento Nacional. Su salón de conciertos acogió hasta 100 invitados: allí tocó el pianista Claudio Arrau en 1921. En su segunda visita, el maestro supo de la muerte de Ostrudis Pauly, envenenada por mariscos el día de su boda, y tocó la Marcha Fúnebre de Chopin en su honor. Tras la restauración de 2024, hoy es un centro cultural público. Pero se afirma que en este lugar hay fantasmas y fenómenos inexplicables: decide tú si son sombras del pasado o algo más.",
    trivia:"¿Sabías que Claudio Arrau tocó en Casa Pauly? Interpretó la Marcha Fúnebre de Chopin en honor a Ostrudis, fallecida envenenada el día de su boda.",
    tips:"Hoy es un centro cultural de acceso público: revisa la programación de salas de exposiciones y de la sala de conciertos." },
  { id:"stop-puertomontt-7", order:7, lat:-41.4769, lng:-72.9371, taxa:"", durationSeconds:225,
    title:"El misterioso muelle que mira al Sur", subtitle:"Un muelle de madera para mirar el sur que pobló América",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/6cf0ca45-06ec-4144-84e2-90c8150ef02f_800x600.jpg", imgCaption:"El muelle de madera que mira al sur, hacia el Seno de Reloncaví",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/c907c37b-93f8-407e-9945-fd2bab03e8cd.m4a",
    transcript:"Desde este muelle puedes invertir el polo magnético: mirar al sur, hacia donde navegaron miles de embarcaciones. Hace 15.000 años esto era un paisaje de gigantescos bosques sumergidos. Y aquí cerca se juega uno de los grandes misterios del poblamiento americano: Monte Verde, con posible presencia humana de 14.500 años, tal vez navegantes del Pacífico. En Pichiquillaipe, en la Carretera Austral, los arqueólogos registraron conchales y corrales de pesca de miles de años, postulados a Monumento Histórico. Pescadores y habitantes del borde costero se preguntan al mirar el sur: ¿no vendré también de este mismo lugar?",
    trivia:"¿Sabías que el sitio de Monte Verde cambió lo que sabíamos del poblamiento de América? Está al sur de Puerto Montt y sugirió presencia humana de unos 14.500 años.",
    tips:"Recorre el paseo del muelle hacia el mar: en días despejados verás la isla Tenglo y, hacia el sur, el golfo de Reloncaví." },
  { id:"stop-puertomontt-8", order:8, lat:-41.47333, lng:-72.94182, taxa:"", durationSeconds:215,
    title:"Una escultura un tanto bizarra", subtitle:"«Sentados frente al mar», el ícono kitsch que sobrevivió al plebiscito",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/5146f7e4-8307-40e9-ad9b-d9b2a7a73216_800x600.jpg", imgCaption:"Los «pololos» de la costanera: el ícono fotografiado de Puerto Montt",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/c626b666-cdea-4f81-a3b1-10da4499343f.m4a",
    transcript:"La escultura Sentados frente al mar se ha convertido en el ícono kitsch de Puerto Montt. Su creador, Robinson Barría, lo admitió sin rodeos: no es linda y nunca lo fue. Estuvo a punto de ser demolida y ganó un plebiscito local: hoy la defienden quienes quisieron derribarla. Ha sido una de las más fotografiadas, incluso por Ewan McGregor. Fue vandalizada en 2011, encapuchada, y en 2019 con los rostros pintados de rojo. La inspiró la canción Puerto Montt de Los Iracundos, compuesta por Eduardo Franco, quien nunca visitó la ciudad y murió en 1989 sin conocerla. Otro hecho bizarro más para nuestra ruta.",
    trivia:"¿Sabías que la canción Puerto Montt se llamó primero Por tu amor? Su autor, Eduardo Franco, murió sin haber visitado nunca la ciudad.",
    tips:"Súmate a la foto clásica: es la escultura más fotografiada de la ciudad, incluso por celebridades internacionales." },
  { id:"stop-puertomontt-9", order:9, lat:-41.4709, lng:-72.93825, taxa:"", durationSeconds:250,
    title:"Casa de Arte Diego Rivera y los edificios fantasma", subtitle:"Diego Rivera, los Temporales Teatrales y las casonas fantasma del centro",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/8d1957c1-cf2f-4411-865a-6229cb5d8f6d_800x600.jpg", imgCaption:"La Casa del Arte Diego Rivera, el centro cultural regalo de México a Puerto Montt",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/29821c59-6242-46d9-8204-aaca9bfb2f0a.m4a",
    transcript:"La Casa del Arte Diego Rivera fue inaugurada en 1964, en agradecimiento al pueblo de México, reemplazando a la Casa de Botes destruida por el terremoto de 1960. Su arquitectura la encargó Sergio Soza. Pero qué había aquí antes: donde hoy está el Mall Paseo Costanera funcionó la estación de trenes más austral de Chile, construida en 1913 y sepultada por el terremoto. En antiguas casonas, como donde está la Caja de Compensación Los Héroes, se reunía el Club de la Patagonia, en una casa habitada por los fantasmas de Decher y Geise, los topógrafos alemanes que trazaron la ciudad. Los incendios y el progreso se han llevado muchas casas, pero la memoria de sus fantasmas sigue entre susurros.",
    trivia:"¿Sabías que donde hoy está el Mall Paseo Costanera funcionó una estación de trenes? Fue la más austral de Chile, construida en 1913 y activa hasta 1960.",
    tips:"Entra y pregunta por los Temporales Teatrales: es la fiesta de las artes escénicas más tradicional del sur de Chile." },
  { id:"stop-puertomontt-10", order:10, lat:-41.4716, lng:-72.939, taxa:"", durationSeconds:230,
    title:"El nombre secreto y profano de esta ciudad", subtitle:"Cayenel, Melipulli y el nombre que se quiso hacer olvidar",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/9661f130-c217-4865-bdd5-4dee79af6c41_800x600.jpg", imgCaption:"La calle Antonio Varas y el barrio que guardó el nombre prohibido de la ciudad",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/165e6503-6dfa-4183-80fa-413505a77341.m4a",
    transcript:"Estás en el barrio Cayenel, el antiguo nombre secreto de este sector de la calle Antonio Varas. Rosales llamó a Melipulli un pedazo de tierra impreciso y quiso hacer olvidar el nombre de Callenel: Llámese Callenel y no Melipulli, escribió en Recuerdos del Pasado. El 12 de febrero de 1853 fundó Puerto Montt en la bahía de las cuatro colinas, y meses después el gobierno lo confirmó como Astillero de Melipulli. Hasta 1930, este tramo de Antonio Varas se llamó Callenel, hogar de pobladores chilotes y de una leyenda: la de un lonko mapuche-huilliche que vivió aquí a fines del siglo XVI. El nombre prohibido, aun así, sigue vivo.",
    trivia:"¿Sabías que Cayenel proviene, según la leyenda, de un lonko mapuche-huilliche? Se dice que vivió en este sector a fines del siglo XVI.",
    tips:"Camina el tramo de Varas entre Chillán y la subida de Vicente Pérez Rosales: hasta 1930 esta zona se llamó Callenel." },
  { id:"stop-puertomontt-11", order:11, lat:-41.4722, lng:-72.9401, taxa:"", durationSeconds:240,
    title:"La Intendencia y la Morgue", subtitle:"El exhospital regional que guarda una morgue y altas jerarquías",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/8d9de1c8-8e03-4c9e-9ee8-3b0ed2acb095_800x600.jpg", imgCaption:"El edificio del Gobierno Regional, sede del ex Hospital Regional de 1938",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/ca07261d-b4ed-4827-a7ef-e1a25be3af0c.m4a",
    transcript:"Este edificio hoy alberga reparticiones públicas, pero aquí habitaron los muertos de una ciudad. En 1938 se inauguró el Hospital Regional, con capacidad para 200 camas: medicina en el primer piso, maternidad y niños en el segundo, cirugía en el tercero y la morgue en el subterráneo. Gravemente dañado por el terremoto de 1960, fue abandonado en febrero de 1972, y la morgue funcionó aquí hasta los años setenta. La Intendencia y el Gobierno Regional llegaron en los ochenta. Fueron años donde la muerte rondó la ciudad, desde el terremoto hasta la Matanza de Pampa Irigoin de 1969. Los fantasmas de este edificio, dicen, se pasean de lado a lado, deseando ser recordados. Hoy recordamos a todos los muertos que lo habitaron.",
    trivia:"¿Sabías que el hospital de 1938 tenía la morgue en el subterráneo? Fue abandonado en febrero de 1972 y después la Intendencia se instaló aquí en los años ochenta.",
    tips:"Es un edificio público: aprecia su arquitectura desde la vereda y solicita autorización para cualquier actividad especial." },
  { id:"stop-puertomontt-12", order:12, lat:-41.4874, lng:-72.8993, taxa:"", durationSeconds:205,
    title:"El «Caso Roswell» de Puerto Montt", subtitle:"El ovni de Pelluco: la gran luz violácea del 31 de julio de 1965",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/245d1def-2660-482f-a2ba-304f0cfc130e_800x600.jpg", imgCaption:"El balneario de Pelluco: el cielo del «Caso Roswell» de Puerto Montt",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/d240ca7d-9f6b-4b1c-bf3d-39fb9f3cdab5.m4a",
    transcript:"Estás en el camino a Pelluco, donde la Plaza de Armas es el kilómetro cero de la Carretera Austral. En la madrugada del 31 de julio de 1965, un estruendo sacudió el cielo de Puerto Montt. En el velatorio de Carolina Proeschle, los presentes vieron algo inexplicable: una gran luz violácea y palpitante sobre el balneario. El caso se conoció como el Roswell de Puerto Montt y llegó al programa OVNIS de TVN con el testimonio de un carabinero y un veterinario. Los ufólogos hablan de un encuentro del segundo tipo; los antropólogos, de otra forma de explicar lo natural. ¿Para qué un ovni succionaría tierra del lugar? El misterio sigue sin respuesta: decide tú qué viste esta noche en el cielo de Pelluco.",
    trivia:"¿Sabías que un caso de este sector llegó al programa OVNIS de TVN? Emitido entre 1999 y 2000, incluyó testimonios de un carabinero y de un veterinario.",
    tips:"Recorre el sendero peatonal que antiguamente unía la línea férrea: el borde costero a Pelluco es ideal para el atardecer." },
  { id:"stop-puertomontt-13", order:13, lat:-41.4738, lng:-72.918, taxa:"", durationSeconds:220,
    title:"Animita Fortuoso o Fructuoso Soto", subtitle:"La animita de Bellavista y el fervor popular de las ánimas",
    img:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/1f2f987d-acd0-41cd-8d22-1d5f65bc9726_800x600.jpg", imgCaption:"La animita de Bellavista: devoción popular y fe de las ánimas",
    audioUrl:"https://media.izi.travel/8644e3da-5d68-4ec5-b191-3b789bb05899/db657cb4-c733-49fa-8983-a07ba8933d80.m4a",
    transcript:"Estás frente a la animita de Fructuoso Soto, el joven agricultor de 19 años asesinado cerca de 1920 en el sector alto de Las Quemas. Enamorado y rechazado, fue tumbado del caballo, apaleado y acuchillado, y agonizó 48 horas. La versión la recogió Oreste Plath. Bastó que alguien le pidiera un favor al espíritu en pena para que su hogar se llenara de casitas, placas y velas: la devoción popular crece con cada milagro. Hoy existen al menos tres versiones de su leyenda, y la animita es un paisaje cultural-patrimonial digno de estudio, protagonista incluso de un radioteatro. Las ánimas mezclan la fe de los pueblos originarios con las creencias de colonos y visitantes: mira la casita y decide si pides un favor.",
    trivia:"¿Sabías que bastó pedir un favor al espíritu en pena? Desde entonces, su hogar se colmó de casitas, placas y velas.",
    tips:"Si vienes desde el terminal de buses, los colectivos Bellavista-Miraflores te dejan en el sector de la animita." }
];

// ---------- Etapas (una por parada) ----------
const ZTYPES={
  walker:{name:"Zombi", emoji:"🧟", hp:32, speed:24, dmg:7, reward:12, scale:1},
  runner:{name:"Corredor", emoji:"🧟‍♂️", hp:24, speed:58, dmg:6, reward:17, scale:.96},
  brute:{name:"Bruto", emoji:"🧟", hp:120, speed:15, dmg:15, reward:36, scale:1.28},
  ghost:{name:"Fantasma", emoji:"👻", hp:28, speed:36, dmg:7, reward:24, scale:1, alpha:.8},
  possessed:{name:"Endemoniado", emoji:"🧟", hp:52, speed:42, dmg:9, reward:30, scale:1.05},
  chancho:{name:"Chancho gigante", emoji:"🐗", hp:270, speed:30, dmg:18, reward:70, scale:1.75},
  salmon:{name:"Salmón mutante demogorgon", emoji:"🐟", hp:95, speed:46, dmg:12, reward:55, scale:1.4},
  jinete:{name:"Asesino a caballo", emoji:"🐎", hp:75, speed:88, dmg:13, reward:48, scale:1.45},
  mib:{name:"Hombre de Negro", emoji:"🕴️", hp:78, speed:126, dmg:0, reward:65, scale:1.05},
  demon:{name:"Demonio", emoji:"👹", hp:145, speed:48, dmg:16, reward:70, scale:1.35},
  bat:{name:"Murciélago", emoji:"🦇", hp:32, speed:98, dmg:6, reward:30, scale:1.1},
  mammoth:{name:"Mamut", emoji:"🦣", hp:340, speed:20, dmg:20, reward:80, scale:1.9},
  dino:{name:"Dinosaurio", emoji:"🦕", hp:190, speed:27, dmg:14, reward:60, scale:1.65},
  raptor:{name:"Rapaz prehistórico", emoji:"🦖", hp:85, speed:72, dmg:12, reward:50, scale:1.3},
  boss:{name:"Pulpo rojo de ojos gigantes", emoji:"🐙", hp:720, speed:17, dmg:24, reward:320, scale:1.85}
};
const STAGES=[
  {name:"Astillero de Melipulli", intro:"1853: la bahía fundacional. Zombis con ropa de obreros llegan por la playa.", sky:["#2c4a63","#7fb0c9"], far:"#3d5a6b", ground:"#4a463c", accent:"#c9a86a", prop:"⛵", sea:true, mix:{walker:8}},
  {name:"Monumento a la Colonización", intro:"El bronce despierta: leñadores veloces recuerdan a Pichi Juan y su hacha… y un chancho gigante revienta la cerca.", sky:["#3a3f52","#b08d57"], far:"#4c4438", ground:"#55504a", accent:"#d8b36a", prop:"🪓", sea:false, mix:{walker:9,runner:4,chancho:1}},
  {name:"Gobernación y sombras", intro:"Siluetas entre los aleros: algunos fantasmas se escurren entre los disparos.", sky:["#232733","#4b5563"], far:"#2e3542", ground:"#3f4448", accent:"#9db1c9", prop:"🏛️", sea:false, mix:{walker:10,runner:4,ghost:2}},
  {name:"Plaza aeterna transitus", intro:"Una plaza que siempre cambia: la horda entra remodelando desde ambos lados.", sky:["#35445e","#8aa3b8"], far:"#43536b", ground:"#46524a", accent:"#c9d6c0", prop:"⛲", sea:false, mix:{walker:11,runner:5,brute:1}},
  {name:"La Catedral y los exorcismos", intro:"¡Endemoniados! Si te muerden, tu puntería se nubla unos segundos.", sky:["#1e2438","#5b4a68"], far:"#33283f", ground:"#3d3a44", accent:"#e8d9a0", prop:"⛪", sea:false, mix:{walker:9,possessed:4,runner:4}},
  {name:"Los fantasmas de Casa Pauly", intro:"La novia fantasma cruza el salón al piano: fantasmas rápidos y escurridizos.", sky:["#241f2e","#6b5468"], far:"#3a2c3f", ground:"#3a3340", accent:"#d9b8d0", prop:"🎹", sea:false, mix:{walker:9,ghost:5,runner:4}},
  {name:"El muelle que mira al Sur", intro:"Desde el Seno de Reloncaví saltan salmones mutantes demogorgon, como bosques sumergidos que muerden.", sky:["#274b63","#79a8c8"], far:"#3c647e", ground:"#4c4a3e", accent:"#9fd0e8", prop:"🌊", sea:true, mix:{walker:9,salmon:4,brute:2,runner:1}},
  {name:"Sentados frente al mar", intro:"Los pololos kitsch cobran vida: vienen en parejas pegajosas y correosas.", sky:["#3a5a74","#d9a05b"], far:"#5d4c3c", ground:"#55483a", accent:"#ffd9a0", prop:"🪑", sea:true, mix:{walker:13,runner:6}},
  {name:"Edificios fantasma", intro:"Entre ruinas de la antigua estación, topógrafos fantasma aparecen sin avisar.", sky:["#2e2a3a","#77617e"], far:"#453a52", ground:"#413c48", accent:"#c9b8e8", prop:"🎭", sea:false, mix:{walker:10,ghost:6,runner:5}},
  {name:"El nombre secreto: Cayenel", intro:"Calles que cambian de nombre: la horda sale por ambos lados de Antonio Varas.", sky:["#1f2733","#55606e"], far:"#2e3947", ground:"#39414b", accent:"#a8c0d8", prop:"🚏", sea:false, mix:{walker:11,runner:8,ghost:3,mib:2}},
  {name:"La Intendencia y la morgue", intro:"Siluetas del exhospital: de noche, los brutos avanzan sin prisa y sin miedo. Una pausa de respeto: aquí se recuerda a los muertos de la ciudad.", sky:["#20242c","#4a5058"], far:"#2c313a", ground:"#3a3f47", accent:"#cfd8e0", prop:"🕯️", sea:false, mix:{walker:9,brute:3,chancho:1,possessed:4,ghost:3,mib:2}},
  {name:"Pelluco: la luz violácea", intro:"31 de julio de 1965: la luz palpitante acelera a los zombis abducidos.", sky:["#171126","#4b2a63"], far:"#2c1c40", ground:"#332a38", accent:"#c99df0", prop:"🛸", sea:true, mix:{walker:9,salmon:3,runner:7,possessed:4,ghost:4,mib:3}},
  {name:"La animita de Bellavista", intro:"Fructuoso Soto y las velas de las ánimas: pasa junto a la animita para ganar +1 vida… pero galopan los jinetes asesinos y, al final, emerge el pulpo rojo de ojos gigantes con gorro de viejo pascuero.", sky:["#2a2118","#7a5a34"], far:"#453322", ground:"#4a3a26", accent:"#ffd97a", prop:"🕯️", sea:false, mix:{walker:10,runner:7,brute:3,chancho:1,salmon:3,jinete:4,ghost:4,possessed:5,mib:2}, boss:true}
];
const WEAPONS={
  pistola:{name:"Pistola", emoji:"🔫", dmg:17, rate:3.2, mag:8, reload:0.9, spread:0.02, pellets:1, speed:620, price:0, desc:"Tu arma inicial. Equilibrada."},
  escopeta:{name:"Escopeta", emoji:"💥", dmg:12, rate:1.15, mag:5, reload:1.4, spread:0.17, pellets:5, speed:560, price:450, desc:"Cinco perdigones: devastadora de cerca."},
  rifle:{name:"Rifle automático", emoji:"🎯", dmg:11, rate:7, mag:24, reload:1.3, spread:0.05, pellets:1, speed:760, price:850, desc:"Ráfaga constante para las multitudes."},
  franco:{name:"Francotirador", emoji:"🔭", dmg:90, rate:0.9, mag:4, reload:1.8, spread:0.004, pellets:1, speed:1100, price:1300, desc:"Un tiro, una baja. Perfora hasta 2 zombis."},
  baston:{name:"Bastón de coligue", emoji:"🎋", dmg:13, rate:1.7, mag:10, reload:1.1, spread:0.01, pellets:1, speed:700, price:350, stun:1.1, desc:"Descarga verde que aturde 1 segundo. El clásico del detective."}
};

// ---------- Estado ----------
const cv=document.getElementById("game"), ctx=cv.getContext("2d");
const W=cv.width, H=cv.height, GROUND_Y=470;
const G={
  started:false, paused:false, phase:"menu", // menu | wave | shop | over | win | endless
  stage:0, endless:0,
  hp:100, maxHp:100, armor:0, maxArmor:0,
  cash:250, score:0, kills:0, heard:new Set(),
  currentStop:0, sound:true,
  player:{x:190,y:GROUND_Y,vx:0,face:1,cool:0,reload:0,mag:8,meleeCd:0,fireFlash:0,meleeAnim:0,walk:0},
  milcaos:3, milcaoShots:[],
  dimension:false, dimTimer:0, dimKills:0, dimensionDone:false, upsideDone:false, abducted:false, beamT:0, pendingDimension:false, pendingKind:"prehistoric", savedQueue:[], stageKills:0,
  ally:null, family:null, allyArrived:false, familyArrived:false, rapidCd:0, rapidUsed:0, ghostAllies:[], pickups:[],
  lives:3, sanctumDone:false, animitaDone:false, caletaMarks:[],
  weapon:"pistola", ownedWeapons:new Set(["pistola"]),
  zombies:[], bullets:[], enemyBullets:[], particles:[], queue:[], spawnT:0, mibSeen:false, mibKills:0,
  barricade:null, spikes:[], mines:[], turret:null,
  mouse:{x:700,y:GROUND_Y-60,down:false}, joy:{x:0,y:0}, firingTouch:false,
  stun:0, flash:0, shake:0
};
const keys=new Set();
function postMsg(event, extra={}){ try{ window.parent.postMessage({type:"puerto-montt-zombies-game", event, ...extra}, "*"); }catch(e){} }
function fmt(n){ return String(Math.round(n)); }
let toastT=null;
function toast(msg){
  const el=document.getElementById("toast");
  el.innerHTML=msg; el.classList.add("show");
  clearTimeout(toastT); toastT=setTimeout(()=>el.classList.remove("show"),3800);
}
let audioCtx=null;
function blip(f,dur=0.08,type="square",g=0.035){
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
function addScore(n){ G.score+=n; const el=document.getElementById("hudScore"); if(el) el.textContent=G.score; }
function addCash(n){ G.cash+=n; }

// ---------- Etapas y oleadas ----------
function buildQueue(stageIdx){
  const st=STAGES[stageIdx];
  const q=[];
  for (const [type,count] of Object.entries(st.mix)){
    for(let i=0;i<count;i++) q.push(type);
  }
  if (st.boss) q.push("boss");
  // mezclar conservando al boss al final
  const bossQ=q.filter(t=>t==="boss");
  const rest=q.filter(t=>t!=="boss");
  for(let i=rest.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const tmp=rest[i]; rest[i]=rest[j]; rest[j]=tmp; }
  return rest.concat(bossQ);
}
function startStage(idx){
  const st=STAGES[idx];
  G.stage=idx; G.phase="wave";
  G.queue=buildQueue(idx);
  G.zombies=[]; G.bullets=[]; G.enemyBullets=[]; G.particles=[]; G.milcaoShots=[]; G.pickups=[];
  G.sanctumDone=false; G.animitaDone=false; G.caletaMarks=[];
  G.ghostAllies=(idx===5||idx===8)?[{x:G.player.x-60,y:GROUND_Y-120,cd:1.2,ph:0},{x:G.player.x+80,y:GROUND_Y-150,cd:2.0,ph:2}]:[];
  G.dimension=false; G.dimTimer=0; G.dimKills=0; G.beamT=0; G.pendingDimension=false; G.stageKills=0;
  if (idx===11) G.abducted=false;
  G.spawnT=0.8;
  G.player.x=190; G.player.y=GROUND_Y; G.player.face=1; G.player.reload=0;
  G.player.mag=WEAPONS[G.weapon].mag;
  if (G.maxArmor>0) G.armor=G.maxArmor;
  G.stun=0;
  if (idx>=1&&!G.ally){
    G.ally={x:Math.max(50,G.player.x-78),y:GROUND_Y,cd:0.6,dogCd:1.0,swing:0,dogLunge:0,dogTargetX:0,energy:100};
    G.family={x:Math.max(50,G.player.x-150),y:GROUND_Y,cd:1.0,hits:0,swing:0,energy:100};
    setTimeout(()=>toast("🪓🐕🌾 <b>Pichi Juan, su perro y una familia de colonos alemanes</b> están cerca: llegarán corriendo a rescatarte cuando la horda te apriete."),600);
    postMsg("ally-joined",{ally:"Pichi Juan",dog:true,family:"colonos alemanes"});
  }
  if (G.ally){ G.ally.x=Math.max(50,Math.min(W-50,G.player.x-G.player.face*78)); G.ally.y=GROUND_Y; }
  if (G.family){ G.family.x=Math.max(46,Math.min(W-46,G.player.x-G.player.face*152)); G.family.y=GROUND_Y; }
  G.allyArrived=false; G.familyArrived=false;
  document.getElementById("ovStart").hidden=true;
  document.getElementById("ovClear").hidden=true;
  document.getElementById("ovOver").hidden=true;
  document.getElementById("ovWin").hidden=true;
  setCurrentStop(idx,false);
  toast(`🌙 <b>Etapa ${idx+1}: ${st.name}</b> — ${st.intro}`);
  postMsg("stage-start",{stage:idx+1,name:st.name});
  refreshHUD(); renderGuide();
}
function spawnZombie(type){
  const def=ZTYPES[type];
  const scaleHp=1+G.stage*0.07+(G.endless*0.15);
  const fromLeft = type==="ghost" ? Math.random()<0.5 : (G.stage>=3 && Math.random()<0.18);
  const z={
    type, x: fromLeft? -30 : W+30, y: type==="bat"? GROUND_Y-96 : GROUND_Y, baseY: type==="bat"? GROUND_Y-96 : GROUND_Y,
    hp:def.hp*scaleHp, maxHp:def.hp*scaleHp,
    speed:def.speed*(0.9+Math.random()*0.25),
    dmg:def.dmg, reward:def.reward, scale:def.scale, emoji:def.emoji,
    atkCd:0, hitFlash:0, wobble:Math.random()*6.28, side:fromLeft?-1:1,
    stunT:0, chargeT:1.8+Math.random()*1.6, leapT:0, leapCd:1.4+Math.random()*1.6, shootCd:1.1+Math.random()*1.1
  };
  G.zombies.push(z);
  if (type==="mib"&&!G.mibSeen){
    G.mibSeen=true;
    toast("🕶️ <b>¡Un Hombre de Negro!</b> No daña, pero si se te pega unos instantes te agarra y te abduce. Mantén la distancia o derríbalo con machete o milcao.");
    postMsg("man-in-black-sighted",{stage:G.stage+1});
  }
}
function stageCleared(){
  const bonus=150+G.stage*30;
  addCash(bonus);
  if (G.ally) G.ally.energy=Math.min(100,(G.ally.energy??100)+30);
  if (G.family) G.family.energy=Math.min(100,(G.family.energy??100)+30);
  G.hp=Math.min(G.maxHp,G.hp+20);
  if (G.maxArmor>0) G.armor=G.maxArmor;
  const st=STAGES[G.stage];
  if (G.stage>=STAGES.length-1 && !G.endless){
    G.phase="win";
    document.getElementById("winStats").innerHTML=
      `⭐ <b style="color:#ffe9a8">${G.score} pts</b> · 💀 ${G.kills} bajas · 💲 $${G.cash}<br>🌙 13/13 etapas · 🎧 ${G.heard.size}/13 paradas escuchadas`;
    document.getElementById("ovWin").hidden=false;
    postMsg("win",{score:G.score,kills:G.kills,cash:G.cash,stopsHeard:G.heard.size});
    blip(659,0.2,"triangle",0.06); setTimeout(()=>blip(880,0.25,"triangle",0.06),140);
  } else {
    G.phase="shop";
    document.getElementById("clearTitle").textContent=`¡${st.name} superada! 🌅`;
    document.getElementById("clearStats").innerHTML=
      `💀 ${G.kills} bajas en total · ⭐ <b style="color:#ffe9a8">${G.score} pts</b><br>Bono de amanecer: +$${bonus} y +20 ❤️. La tienda está abierta a la derecha.`;
    document.getElementById("ovClear").hidden=false;
    toast(`🌅 ¡Amaneció en ${st.name}! Compra en la tienda y sigue ➜`);
    postMsg("stage-cleared",{stage:G.stage+1,name:st.name,bonus});
  }
  refreshHUD(); renderGuide(); renderShop(); renderStatus();
}
function gameOver(){
  G.phase="over";
  document.getElementById("overStats").innerHTML=
    `🌙 Etapa ${G.stage+1} · ${STAGES[G.stage].name}<br>💀 ${G.kills} bajas · ⭐ ${G.score} pts · 💲 $${G.cash}`;
  document.getElementById("ovOver").hidden=false;
  blip(140,0.35,"sawtooth",0.06);
  refreshHUD(); renderGuide();
}

// ---------- Combate ----------
function weaponDef(){ return WEAPONS[G.weapon]; }
function nearestZombieToAim(){
  let best=null,bd=1e18;
  for(const z of G.zombies){
    const d=Math.hypot(z.x-G.player.x,z.y-(G.player.y-46));
    if(d<bd){bd=d;best=z;}
  }
  return best;
}
function tryShoot(){
  const p=G.player, w=weaponDef();
  if (G.phase!=="wave" && G.phase!=="endless") return;
  if (G.paused || p.reload>0 || p.cool>0) return;
  if (p.mag<=0){ startReload(); return; }
  p.mag--; p.cool=1/w.rate;
  let ax,ay;
  if (G.mouse.down){
    ax=G.mouse.x; ay=G.mouse.y-10;
  } else {
    const z=nearestZombieToAim();
    if (!z) return;
    ax=z.x; ay=z.y-44*z.scale;
  }
  p.face = ax>=p.x?1:-1;
  const sx=p.x+p.face*22, sy=p.y-46;
  const baseAng=Math.atan2(ay-sy,ax-sx);
  for(let i=0;i<w.pellets;i++){
    const ang=baseAng+(Math.random()-0.5)*2*w.spread;
    G.bullets.push({x:sx,y:sy,vx:Math.cos(ang)*w.speed,vy:Math.sin(ang)*w.speed,dmg:w.dmg,pierce:w.id==="franco"?2:0,life:1.4,stun:w.stun||0,color:w.id==="baston"?"#9fe870":"#ffd97a"});
  }
  p.fireFlash=0.07;
  blip(G.weapon==="escopeta"?180:G.weapon==="franco"?320:520,0.06,"square",0.03);
  if (p.mag<=0) startReload();
  refreshHUD();
}
function startReload(){
  const p=G.player,w=weaponDef();
  if (p.reload>0||p.mag>=w.mag) return;
  p.reload=w.reload;
  toast(`↻ Recargando ${w.name}…`);
}
function doKick(){
  const p=G.player;
  if (p.meleeCd>0||G.paused) return;
  p.meleeCd=0.55; p.meleeAnim=0.28;
  blip(660,0.07,"sawtooth",0.045);
  setTimeout(()=>blip(220,0.08,"triangle",0.04),40);
  for (const z of G.zombies){
    if (z.dead) continue;
    const dx=z.x-p.x;
    if (Math.sign(dx)===p.face&&Math.abs(dx)<112&&Math.abs(z.y-p.y)<64){
      damageZombie(z,36,dx>0?1:-1);
      burst(z.x,z.y-40*z.scale,"#d8e2ea",6);
    }
  }
}
function doMachete(){ doKick(); }
function throwMilcao(){
  const p=G.player;
  if (G.phase!=="wave"&&G.phase!=="endless") return;
  if (G.paused||G.beamT>0) return;
  if (G.milcaos<=0){ toast("🥔 ¡Sin milcaos! Compra más en la tienda entre oleadas."); blip(200,0.1,"square",0.04); return; }
  if (G.milcaoShots.length>=1) return;
  G.milcaos--;
  let tx;
  if (G.mouse.down) tx=G.mouse.x;
  else {
    const z=nearestZombieToAim();
    tx=z?z.x:p.x+p.face*270;
  }
  tx=Math.max(60,Math.min(W-60,tx));
  G.milcaoShots.push({x0:p.x+p.face*20,y0:p.y-58,x1:tx,y1:GROUND_Y-6,t:0,dur:0.65,rot:0});
  blip(520,0.08,"triangle",0.045);
  document.getElementById("btnMilcao").textContent="🥔 MILCAO ×"+G.milcaos;
  refreshHUD();
}
function explodeMilcaoAt(x,y){
  G.shake=Math.max(G.shake,0.28);
  burst(x,y,"#e8c88a",16); burst(x,y,"#8fae5d",8);
  blip(150,0.2,"sawtooth",0.07);
  for (const z of G.zombies){
    if (!z.dead&&Math.hypot(z.x-x,z.y-y)<105) damageZombie(z,95,Math.sign(z.x-x)||1);
  }
  toast("🥔💥 ¡Milcao detonado en la multitud!");
}
function damageZombie(z,dmg,knockDir=0){
  z.hp-=dmg; z.hitFlash=0.12;
  if (knockDir) z.x+=knockDir*10;
  burst(z.x,z.y-40*z.scale,"#7da05a",4);
  if (z.hp<=0&&!z.dead){
    z.dead=true;
    G.kills++; G.stageKills++; if (G.dimension) G.dimKills++;
    if (z.type==="mib") G.mibKills++;
    addCash(z.reward); addScore(z.type==="boss"?200:10);
    burst(z.x,z.y-40*z.scale,"#a8d08a",10);
    if (z.type==="boss") G.shake=0.45;
    const dropChance=z.type==="boss"?1:z.type==="salmon"?0.5:0.14;
    if (Math.random()<dropChance){
      G.pickups.push({x:Math.max(30,Math.min(W-30,z.x)),y:GROUND_Y,type:(Math.random()<0.55?"fish":"curanto"),t:13,ph:Math.random()*6});
    }
    blip(z.type==="boss"?90:150,0.14,"sawtooth",0.05);
    postMsg("kill",{type:z.type,reward:z.reward});
  }
}
function burst(x,y,color,n){
  for(let i=0;i<n;i++) G.particles.push({x,y,vx:(Math.random()-0.5)*160,vy:-Math.random()*140,life:0.5,color,r:2+Math.random()*3});
}
function zombieHitPlayer(z){
  let dmg=z.dmg;
  if (G.armor>0){ const absorbed=Math.min(G.armor,dmg); G.armor-=absorbed; dmg-=absorbed; }
  G.hp-=dmg; G.flash=0.18;
  if (z.type==="possessed"){ G.stun=Math.max(G.stun,1.2); toast("😵 ¡El endemoniado te nubla la puntería!"); }
  blip(110,0.12,"sawtooth",0.06);
  if (G.hp<=0){
    if (G.lives>1){
      G.lives--; G.hp=G.maxHp; G.armor=G.maxArmor; G.shake=0.4;
      for (const z2 of G.zombies) if(!z2.dead&&Math.abs(z2.x-G.player.x)<170) damageZombie(z2,30,Math.sign(z2.x-G.player.x)||1);
      toast(`🕵️💥 ¡El detective se levanta! Quedan ${G.lives} vida(s). La Catedral puede darte otra.`);
      blip(523,0.2,"triangle",0.06);
      refreshHUD(); renderGuide();
      return;
    }
    G.hp=0; gameOver();
  }
  refreshHUD();
}
function mibAbduct(z){
  if (G.pendingDimension||G.dimension||G.beamT>0) return;
  z.dead=true;
  G.pendingDimension=true; G.pendingKind="upside"; G.beamT=1.5;
  toast("🕶️🛸 <b>¡El Hombre de Negro te agarra y te abduce!</b> El rayo violeta te lleva al Upside Down de Puerto Montt…");
  postMsg("mib-abduction",{stage:G.stage+1});
  blip(440,0.4,"sine",0.05); setTimeout(()=>blip(990,0.4,"sine",0.05),160);
  refreshHUD(); renderGuide();
}
function beginAbduction(){
  if (G.abducted||G.dimension||G.pendingDimension) return;
  G.abducted=true; G.pendingDimension=true; G.pendingKind="prehistoric"; G.beamT=1.5;
  toast("🛸 <b>¡La luz violácea de Pelluco te abduce!</b> Un rayo extraterrestre te levanta del balneario…");
  postMsg("alien-abduction-start",{stage:G.stage+1,year:1965});
  blip(880,0.4,"sine",0.05); setTimeout(()=>blip(1320,0.4,"sine",0.05),180);
  refreshHUD(); renderGuide();
}
function activateDimension(){
  G.pendingDimension=false;
  const kind=G.pendingKind||"prehistoric";
  G.dimension=kind; G.dimTimer=30; G.dimKills=0;
  G.savedQueue=G.queue.slice();
  G.queue=kind==="upside"
    ? ["bat","demon","salmon","possessed","bat","demon","jinete","bat","salmon","demon"]
    : ["mammoth","dino","raptor","mammoth","dino","raptor","mammoth","dino","raptor","mammoth"];
  G.zombies=[]; G.bullets=[]; G.enemyBullets=[]; G.milcaoShots=[];
  G.player.x=W/2; G.player.face=1; G.shake=0.4;
  if (kind==="upside"){
    toast("👾 <b>Upside Down:</b> Puerto Montt invertido, lleno de demonios y murciélagos. Caza 10 criaturas o sobrevive 30 segundos para volver.");
    postMsg("upside-enter",{creatures:10,seconds:30});
  } else {
    toast("🦣 <b>Dimensión prehistórica:</b> mamuts y dinosaurios. Sobrevive y caza 10 criaturas para abrir el portal de regreso.");
    postMsg("dimension-enter",{creatures:10,seconds:30});
  }
  refreshHUD(); renderGuide();
}
function endAbduction(){
  if (!G.dimension) return;
  const wasUpside=G.dimension==="upside";
  if (wasUpside) G.upsideDone=true;
  G.dimension=false; G.dimensionDone=true;
  G.zombies=[]; G.bullets=[];
  G.queue=G.savedQueue.length?G.savedQueue:G.queue;
  G.savedQueue=[];
  G.player.x=190; G.player.face=1; G.shake=0.35;
  toast(wasUpside?"👾🌙 De vuelta de la Upside Down: la noche sigue donde quedó.":"🛸🌙 De vuelta en Pelluco: la noche zombie sigue donde quedó.");
  postMsg("dimension-exit",{kills:G.dimKills});
  refreshHUD(); renderGuide();
}
function update(dt){
  if (!G.started||G.paused) return;
  if (G.ally) G.ally.energy=Math.min(100,(G.ally.energy??100)+dt*(G.allyArrived?0.8:4));
  if (G.family) G.family.energy=Math.min(100,(G.family.energy??100)+dt*(G.familyArrived?0.8:4));
  if (G.phase!=="wave"&&G.phase!=="endless") { updateParticles(dt); return; }
  if (G.beamT>0){
    G.beamT-=dt; updateParticles(dt);
    if (G.beamT<=0) activateDimension();
    return;
  }
  const p=G.player,w=weaponDef();
  // movimiento
  let mx=0;
  if (keys.has("arrowleft")||keys.has("a")) mx-=1;
  if (keys.has("arrowright")||keys.has("d")) mx+=1;
  mx+=G.joy.x;
  const stunned=G.stun>0;
  if (stunned) G.stun-=dt;
  const speed=175*(stunned?0.45:1);
  p.x+=mx*speed*dt;
  p.x=Math.max(36,Math.min(W-36,p.x));
  if (mx!==0&&!G.mouse.down) p.face=mx>0?1:-1;
  p.walk=(p.walk||0)+Math.abs(Math.max(-1,Math.min(1,mx)))*dt*9;
  if (p.cool>0)p.cool-=dt;
  if (p.meleeCd>0)p.meleeCd-=dt;
  if (p.fireFlash>0)p.fireFlash-=dt;
  if (G.rapidCd>0)G.rapidCd-=dt;
  if (p.meleeAnim>0)p.meleeAnim-=dt;
  if (G.shake>0)G.shake-=dt;
  if (p.reload>0){ p.reload-=dt; if(p.reload<=0){ p.mag=w.mag; refreshHUD(); } }
  // mojones: la Catedral da una vida; la caleta del Muelle, milcaos
  if (G.stage===4&&!G.sanctumDone&&p.x>=600){
    G.sanctumDone=true; G.lives=Math.min(5,G.lives+1); G.hp=Math.min(G.maxHp,G.hp+25);
    toast("⛪🕵️ Pasaste por la Catedral: <b>¡+1 vida</b> y +25 de energía!");
    blip(880,0.18,"triangle",0.06);
    postMsg("cathedral-life",{lives:G.lives});
    refreshHUD();
  }
  if (G.stage===6){
    for (const mark of [330,620]){
      if (p.x>=mark&&!G.caletaMarks.includes(mark)){
        G.caletaMarks.push(mark); G.milcaos+=2;
        toast("⚓🎣 Pasaste por la caleta: <b>+2 milcaos</b> de los pescadores.");
        blip(700,0.12,"triangle",0.05);
        refreshHUD();
      }
    }
  }
  if (G.stage===12&&!G.animitaDone&&p.x>=620){
    G.animitaDone=true; G.lives=Math.min(6,G.lives+1); G.hp=Math.min(G.maxHp,G.hp+20);
    toast("🕯️🕵️ Pasaste por la <b>animita de Fructuoso Soto</b>: ¡+1 vida! Las velas te protegen… pero vienen los jinetes asesinos.");
    blip(660,0.18,"triangle",0.06);
    postMsg("animita-life",{lives:G.lives});
    refreshHUD();
  }
  // comida de energía: pescado y curanto
  for (const pk of G.pickups){
    pk.t-=dt;
    if (pk.t>0&&Math.abs(pk.x-p.x)<34){
      pk.t=0;
      if (pk.type==="fish"){ G.hp=Math.min(G.maxHp,G.hp+18); toast("🐟 Pescado fresco: +18 de energía."); }
      else { G.hp=Math.min(G.maxHp,G.hp+35); G.milcaos++; p.reload=0; p.mag=w.mag; p.meleeCd=0; toast("🥘 ¡Curanto! +35 energía, arma cargada y +1 milcao."); }
      blip(740,0.12,"triangle",0.05);
      refreshHUD();
    }
  }
  G.pickups=G.pickups.filter(pk=>pk.t>0);
  // disparo sostenido
  if ((G.mouse.down||G.firingTouch)&&p.cool<=0) tryShoot();
  // spawn
  if (G.queue.length){
    G.spawnT-=dt;
    const alive=G.zombies.filter(z=>!z.dead).length;
    if (G.spawnT<=0&&alive<28){
      spawnZombie(G.queue.shift());
      G.spawnT=Math.max(0.5,1.7-G.stage*0.07)+Math.random()*0.5;
    }
  }
  // balas
  for (const b of G.bullets){
    b.x+=b.vx*dt; b.y+=b.vy*dt; b.life-=dt;
    for (const z of G.zombies){
      if (z.dead) continue;
      const zy=z.y-42*z.scale;
      if (Math.hypot(b.x-z.x,b.y-zy)<30*z.scale){
        damageZombie(z,b.dmg,Math.sign(b.vx)||1);
        if (b.stun&&!z.dead) z.stunT=Math.max(z.stunT||0,b.stun);
        if (b.pierce>0){ b.pierce--; } else { b.life=0; }
        break;
      }
    }
  }
  G.bullets=G.bullets.filter(b=>b.life>0&&b.x>-40&&b.x<W+40&&b.y>-40&&b.y<H+40);
  // milcaos lanzados (trayectoria parabólica)
  for (const s of G.milcaoShots){
    s.t+=dt/s.dur; s.rot=(s.rot||0)+dt*11;
    const t=Math.min(1,s.t), u=1-t;
    const cx=(s.x0+s.x1)/2, cy=Math.min(s.y0,s.y1)-190;
    s.x=u*u*s.x0+2*u*t*cx+t*t*s.x1;
    s.y=u*u*s.y0+2*u*t*cy+t*t*s.y1;
  }
  const exploded=G.milcaoShots.filter(s=>s.t>=1);
  G.milcaoShots=G.milcaoShots.filter(s=>s.t<1);
  for(const s of exploded) explodeMilcaoAt(s.x1,s.y1);
  // pinchos y minas
  for (const z of G.zombies){
    if (z.dead) continue;
    for (const s of G.spikes){
      if (Math.abs(z.x-s.x)<s.w/2) damageZombie(z,16*dt,0);
    }
    for (const m of G.mines){
      if (!m.spent&&Math.hypot(z.x-m.x,z.y-GROUND_Y)<44){
        m.spent=true;
        burst(m.x,GROUND_Y-16,"#ffb84d",20); G.shake=0.35; blip(90,0.3,"sawtooth",0.08);
        for (const z2 of G.zombies) if(!z2.dead&&Math.hypot(z2.x-m.x,z2.y-GROUND_Y)<110) damageZombie(z2,120,Math.sign(z2.x-m.x)||1);
        toast("💥 ¡Mina detonada!");
      }
    }
  }
  G.mines=G.mines.filter(m=>!m.spent);
  G.zombies=G.zombies.filter(z=>!(z.dead&&z.hp<=-9999));
  // torreta
  if (G.turret){
    G.turret.cd-=dt;
    const z=nearestZombieToAim();
    if (z&&G.turret.cd<=0&&Math.abs(z.x-G.turret.x)<460){
      damageZombie(z,20,Math.sign(z.x-G.turret.x)||1);
      G.turret.cd=0.55;
      blip(700,0.04,"square",0.018);
    }
  }
  updateAllies(dt,p);
  // zombis
  const bar=G.barricade;
  for (const z of G.zombies){
    if (z.dead) continue;
    z.wobble+=dt*4; z.hitFlash=Math.max(0,(z.hitFlash||0)-dt);
    if (z.stunT>0){ z.stunT-=dt; if (z.type!=="mib") continue; }
    let spd=z.speed;
    if (z.type==="chancho"){ z.chargeT-=dt; if(z.chargeT<-1.1) z.chargeT=2.4+Math.random()*1.2; if(z.chargeT<0) spd*=2.05; }
    if (z.type==="salmon"||z.type==="raptor"||z.type==="jinete"||z.type==="demon"){ z.leapCd-=dt; if(z.leapCd<=0&&z.leapT<=0){ z.leapT=0.45; z.leapCd=2.2+Math.random()*1.4; } if(z.leapT>0) z.leapT-=dt; }
    if (z.type==="bat") z.y=(z.baseY||GROUND_Y-96)+Math.sin(z.wobble*2.2)*11;
    const targetX=p.x;
    const toPlayer=targetX-z.x;
    if (z.type==="mib"){
      if (Math.abs(toPlayer)<62){
        z.grabT=(z.grabT||0)+dt;
        if (z.grabT>=0.75) mibAbduct(z);
      } else {
        z.grabT=0;
        z.x+=Math.sign(toPlayer)*spd*dt;
      }
      continue;
    }
    let tgtX=p.x, tgtKind=null;
    if (G.ally&&G.allyArrived&&G.ally.energy>0&&Math.abs(z.x-G.ally.x)<Math.abs(z.x-p.x)){ tgtX=G.ally.x; tgtKind="pichi"; }
    if (G.family&&G.familyArrived&&G.family.energy>0&&Math.abs(z.x-G.family.x)<Math.abs(z.x-tgtX)){ tgtX=G.family.x; tgtKind="family"; }
    const toTgt=tgtX-z.x;
    const blockedByBar=z.type!=="jinete"&&z.type!=="bat"&&bar&&bar.hp>0&&Math.sign(bar.x-z.x)===Math.sign(toTgt)&&Math.abs(bar.x-z.x)<38;
    if (blockedByBar){
      bar.hp-=z.dmg*dt*1.6;
      if (bar.hp<=0){ bar.hp=0; G.barricade=null; toast("🪵 ¡La barricada cayó! Los zombis avanzan."); blip(120,0.25,"sawtooth",0.06); }
    } else if (Math.abs(toTgt)<36*z.scale){
      z.atkCd-=dt;
      if (z.atkCd<=0){
        if (tgtKind){ drainAllyEnergy(tgtKind,z.dmg*0.5); }
        else zombieHitPlayer(z);
        z.atkCd=0.9; if(G.phase==="over") return;
      }
    } else {
      z.x+=Math.sign(toTgt)*spd*dt*(z.leapT>0?1.9:1);
    }
  }
  G.zombies=G.zombies.filter(z=>!z.dead);
  updateParticles(dt);
  if (G.flash>0)G.flash-=dt;
  if (G.dimension){
    G.dimTimer-=dt;
    if (G.dimTimer<=0||G.dimKills>=10) endAbduction();
  } else if (G.stage===11&&!G.abducted&&G.stageKills>=8&&(G.queue.length+G.zombies.length)>4){
    beginAbduction();
  }
  // fin de oleada
  if (!G.queue.length&&!G.zombies.length&&G.phase==="wave") stageCleared();
  else if (!G.queue.length&&!G.zombies.length&&G.phase==="endless"){ G.queue=buildQueue(STAGES.length-1); G.wave++; toast(`🌙 Oleada infinita ${G.wave}`); }
  refreshHUD();
}
function nearestZombieNear(x,maxD){
  let best=null,bd=maxD;
  for(const z of G.zombies){
    if(z.dead) continue;
    const d=Math.abs(z.x-x);
    if(d<bd){bd=d;best=z;}
  }
  return best;
}
function drainAllyEnergy(kind,amount){
  const a=kind==="pichi"?G.ally:G.family;
  if (!a) return;
  a.energy=Math.max(0,Math.min(100,(a.energy??100)-amount));
  burst(a.x,GROUND_Y-52,kind==="pichi"?"#ffd97a":"#ffb84d",4);
  if (a.energy<=0){
    if (kind==="pichi"&&G.allyArrived){
      G.allyArrived=false;
      toast("🪓🐕💤 <b>Pichi Juan y su perro se retiran</b> a recuperar energías. Volverán cuando se repongan.");
      postMsg("ally-exhausted",{ally:"pichi"});
    } else if (kind==="family"&&G.familyArrived){
      G.familyArrived=false;
      toast("🌾💤 <b>La familia de colonos se retira</b> a recuperar energías. Volverá cuando se reponga.");
      postMsg("ally-exhausted",{ally:"family"});
    }
    blip(160,0.2,"sawtooth",0.05);
  }
  refreshHUD();
}
function allyRapidAttack(){
  if (G.rapidCd>0||G.paused) return;
  if (G.phase!=="wave"&&G.phase!=="endless") return;
  const usable=[];
  if (G.ally&&G.allyArrived&&G.ally.energy>0) usable.push("pichi");
  if (G.family&&G.familyArrived&&G.family.energy>0) usable.push("family");
  if (!usable.length){ toast("⚡ Tus aliados aún no llegan o están sin energía: aguanta y se recuperarán."); return; }
  G.rapidCd=6; G.rapidUsed++;
  G.shake=Math.max(G.shake,0.45); G.flash=0.22;
  let totalKills=0;
  for (const kind of usable){
    const isPichi=kind==="pichi";
    const center=isPichi?G.ally.x:G.family.x;
    const range=isPichi?380:300;
    const dmg=isPichi?130:85;
    if (isPichi){ G.ally.swing=0.35; G.ally.dogLunge=0.38; }
    else G.family.swing=0.35;
    for (const z of [...G.zombies]){
      if (!z.dead&&Math.abs(z.x-center)<=range){
        const before=z.dead;
        damageZombie(z,dmg,Math.sign(z.x-center)||1);
        if (!before&&z.dead) totalKills++;
        if (!z.dead&&!isPichi) z.stunT=Math.max(z.stunT||0,0.6);
      }
    }
    burst(center,GROUND_Y-52,isPichi?"#ffe9a8":"#ffd97a",18);
    drainAllyEnergy(kind,isPichi?40:35);
  }
  blip(880,0.16,"sawtooth",0.06); setTimeout(()=>blip(1320,0.18,"triangle",0.06),90);
  toast(`⚡ <b>¡Ataque rápido aliado!</b> ${totalKills} baja(s) en la barrida. La energía de tus aliados bajó: déjalos recuperarse.`);
  postMsg("ally-rapid-attack",{kills:totalKills,allies:usable});
  refreshHUD(); renderGuide();
}
function updateAllies(dt,p){
  const nearCount=(maxD)=>G.zombies.filter(z=>!z.dead&&Math.abs(z.x-p.x)<=maxD).length;
  const heavyNear=G.zombies.some(z=>!z.dead&&["brute","chancho","boss","salmon","jinete","demon","mib"].includes(z.type)&&Math.abs(z.x-p.x)<320);
  if (G.ally&&!G.allyArrived&&G.ally.energy>=35&&(p.hp<=45||nearCount(240)>=3||heavyNear)){
    G.allyArrived=true;
    G.ally.x=Math.max(40,Math.min(W-40,p.x-p.face*320));
    toast("🪓🐕 <b>¡Pichi Juan y su perro llegan a rescatarte!</b>");
    blip(520,0.14,"triangle",0.06);
    postMsg("ally-arrived",{ally:"Pichi Juan"});
  }
  if (G.family&&!G.familyArrived&&G.family.energy>=35&&(p.hp<=32||nearCount(220)>=4||G.zombies.some(z=>!z.dead&&(z.type==="boss"||z.type==="chancho")&&Math.abs(z.x-p.x)<280))){
    G.familyArrived=true;
    G.family.x=Math.max(40,Math.min(W-40,p.x-p.face*380));
    toast("🌾 <b>¡La familia de colonos corre a ayudarte!</b> Azada y horqueta en mano.");
    blip(660,0.14,"triangle",0.06);
    postMsg("family-arrived",{family:"colonos alemanes"});
  }
  if (G.ally&&G.allyArrived){
    const a=G.ally;
    const tx=Math.max(46,Math.min(W-46,p.x-p.face*78));
    a.x+=(tx-a.x)*Math.min(1,dt*4); a.y=GROUND_Y;
    a.swing=Math.max(0,(a.swing||0)-dt);
    a.dogLunge=Math.max(0,(a.dogLunge||0)-dt);
    a.cd-=dt;
    if (a.cd<=0){
      const z=nearestZombieNear(a.x,185);
      if (z){ damageZombie(z,22,Math.sign(z.x-a.x)||1); a.swing=0.3; burst(z.x,z.y-40,"#d8e2ea",5); a.cd=1.05; }
      else a.cd=0.25;
    }
    a.dogCd-=dt;
    if (a.dogCd<=0){
      const z=nearestZombieNear(a.x+p.face*30,155);
      if (z){ damageZombie(z,9,Math.sign(z.x-a.x)||1); if(!z.dead) z.stunT=Math.max(z.stunT||0,0.6); a.dogCd=1.5; a.dogLunge=0.38; a.dogTargetX=z.x; burst(z.x,z.y-24,"#ffd97a",4); }
      else a.dogCd=0.4;
    }
  }
  if (G.family&&G.familyArrived){
    const f=G.family;
    const tx=Math.max(52,Math.min(W-52,p.x-p.face*152));
    f.x+=(tx-f.x)*Math.min(1,dt*3.2); f.y=GROUND_Y;
    f.swing=Math.max(0,(f.swing||0)-dt);
    f.cd-=dt;
    if (f.cd<=0){
      const z=nearestZombieNear(f.x,195);
      if (z){
        damageZombie(z,17,Math.sign(z.x-f.x)||1);
        f.hits++; f.swing=0.32;
        if (f.hits%3===0&&!z.dead) z.stunT=Math.max(z.stunT||0,0.7);
        burst(z.x,z.y-40,"#d8e2ea",5);
        f.cd=1.3;
      } else f.cd=0.3;
    }
  }
  for (const ga of G.ghostAllies){
    const tx=p.x+(ga.ph<1?-70:86), ty=GROUND_Y-118+Math.sin(Date.now()/420+ga.ph*3)*10;
    ga.x+=(tx-ga.x)*Math.min(1,dt*2.4); ga.y+=(ty-ga.y)*Math.min(1,dt*2.4);
    ga.cd-=dt;
    if (ga.cd<=0){
      const z=nearestZombieNear(ga.x,330);
      if (z){
        damageZombie(z,17,Math.sign(z.x-ga.x)||1);
        if (!z.dead) z.stunT=Math.max(z.stunT||0,0.5);
        burst(z.x,z.y-44,"#bfe8ff",7);
        ga.cd=2.0;
      } else ga.cd=0.5;
    }
  }
}
function updateParticles(dt){
  for(const pt of G.particles){ pt.x+=pt.vx*dt; pt.y+=pt.vy*dt; pt.vy+=260*dt; pt.life-=dt; }
  G.particles=G.particles.filter(pt=>pt.life>0);
}

// ---------- Dibujo ----------
function seededRand(seed){
  let a=seed;
  return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
}
function drawLandmarks(st){
  const i=G.stage, base=GROUND_Y;
  ctx.save();
  ctx.fillStyle="rgba(16,20,28,.92)"; ctx.strokeStyle="rgba(16,20,28,.92)";
  ctx.textAlign="center"; ctx.textBaseline="middle";
  if (i===0){ // grúa del astillero + barco
    ctx.fillRect(158,base-196,14,196);
    ctx.save(); ctx.translate(165,base-192); ctx.rotate(-0.32); ctx.fillRect(0,-4,220,8); ctx.restore();
    ctx.strokeStyle="rgba(16,20,28,.9)"; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(368,base-258); ctx.lineTo(368,base-188); ctx.stroke();
    ctx.fillRect(354,base-190,28,11);
    ctx.beginPath(); ctx.moveTo(628,base-10); ctx.lineTo(668,base-32); ctx.lineTo(812,base-32); ctx.lineTo(852,base-10); ctx.closePath(); ctx.fill();
    ctx.fillRect(736,base-72,8,44);
    ctx.fillStyle="rgba(232,182,76,.85)";
    ctx.beginPath(); ctx.moveTo(746,base-70); ctx.lineTo(746,base-36); ctx.lineTo(782,base-36); ctx.closePath(); ctx.fill();
  } else if (i===1){ // monumento con figura y pedestal
    ctx.fillRect(492,base-64,76,64);
    ctx.beginPath(); ctx.arc(530,base-112,14,0,6.29); ctx.fill();
    ctx.fillRect(518,base-100,24,52);
    ctx.save(); ctx.translate(556,base-88); ctx.rotate(0.7); ctx.fillRect(-4,-6,44,8); ctx.restore();
    ctx.beginPath(); ctx.ellipse(578,base-14,16,9,0,0,6.29); ctx.fill();
  } else if (i===2){ // Gobernación: losa moderna
    ctx.fillRect(430,base-176,200,176);
    ctx.fillStyle="rgba(180,200,230,.30)";
    for(let r2=0;r2<5;r2++) for(let c2=0;c2<7;c2++) ctx.fillRect(446+c2*26,base-158+r2*30,16,18);
  } else if (i===3){ // glorieta de la plaza
    ctx.fillRect(452,base-34,216,12);
    for(const cx of [468,512,560,604]) ctx.fillRect(cx,base-92,12,60);
    ctx.beginPath(); ctx.arc(560,base-92,92,Math.PI,0); ctx.fill();
    ctx.fillRect(552,base-150,16,26);
  } else if (i===4){ // catedral: torre, aguja y columnas
    ctx.fillRect(470,base-150,190,150);
    ctx.fillRect(498,base-238,52,238);
    ctx.beginPath(); ctx.moveTo(492,base-238); ctx.lineTo(524,base-306); ctx.lineTo(556,base-238); ctx.closePath(); ctx.fill();
    ctx.fillRect(520,base-332,7,30); ctx.fillRect(508,base-322,31,7);
    ctx.fillStyle="rgba(255,230,170,.35)";
    for(const cx of [492,532,572,612]) ctx.fillRect(cx,base-118,14,118);
    ctx.fillRect(514,base-216,20,30);
  } else if (i===5){ // Casa Pauly
    ctx.fillRect(442,base-146,196,146);
    ctx.beginPath(); ctx.moveTo(428,base-146); ctx.lineTo(540,base-202); ctx.lineTo(652,base-146); ctx.closePath(); ctx.fill();
    ctx.fillRect(584,base-196,30,196);
    ctx.fillStyle="rgba(255,230,190,.28)";
    for(const [wx,wy] of [[466,-122],[506,-122],[546,-122],[466,-78],[506,-78],[546,-78],[596,-150],[596,-104]]) ctx.fillRect(wx,base+wy,20,28);
  } else if (i===6){ // muelle de madera en primer plano
    ctx.fillStyle="rgba(52,38,24,.96)";
    ctx.fillRect(0,GROUND_Y+20,380,16);
    for(let x=8;x<372;x+=34){ ctx.fillRect(x,GROUND_Y+36,10,34); ctx.fillStyle="rgba(120,92,58,.9)"; ctx.fillRect(x,GROUND_Y+20,3,16); ctx.fillStyle="rgba(52,38,24,.96)"; }
  } else if (i===7){ // pareja sentada frente al mar (siluetas)
    ctx.fillRect(470,base-38,140,12); ctx.fillRect(482,base-26,12,26); ctx.fillRect(586,base-26,12,26);
    ctx.beginPath(); ctx.arc(516,base-72,15,0,6.29); ctx.arc(566,base-72,15,0,6.29); ctx.fill();
    ctx.beginPath(); ctx.moveTo(498,base-58); ctx.lineTo(534,base-58); ctx.lineTo(540,base-26); ctx.lineTo(492,base-26); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(548,base-58); ctx.lineTo(584,base-58); ctx.lineTo(590,base-26); ctx.lineTo(542,base-26); ctx.closePath(); ctx.fill();
  } else if (i===8){ // Casa del Arte + arco de la antigua estación
    ctx.fillRect(470,base-132,150,132);
    ctx.fillStyle=st.accent; ctx.font="bold 12px sans-serif"; ctx.fillText("DIEGO RIVERA",545,base-112);
    ctx.fillStyle="rgba(16,20,28,.92)";
    ctx.beginPath(); ctx.arc(240,base,86,Math.PI,0); ctx.lineWidth=14; ctx.stroke();
    ctx.fillRect(148,base-8,16,8); ctx.fillRect(316,base-8,16,8);
  } else if (i===9){ // letrero Cayenel
    ctx.fillRect(556,base-176,10,176);
    ctx.fillStyle="rgba(232,182,76,.92)"; ctx.fillRect(478,base-196,176,42);
    ctx.fillStyle="#14281c"; ctx.font="bold 24px sans-serif"; ctx.fillText("CAYENEL",566,base-174);
  } else if (i===10){ // Intendencia: losa con cruz hospitalaria
    ctx.fillRect(440,base-168,200,168);
    ctx.fillStyle="rgba(255,120,110,.75)";
    ctx.fillRect(532,base-150,16,52); ctx.fillRect(514,base-132,52,16);
    ctx.fillStyle="rgba(190,210,240,.22)";
    for(let r2=0;r2<4;r2++) for(let c2=0;c2<6;c2++) ctx.fillRect(458+c2*30,base-92+r2*24,18,13);
  } else if (i===11){ // faro de Pelluco + ovni con haz
    ctx.beginPath(); ctx.moveTo(104,base); ctx.lineTo(120,base-150); ctx.lineTo(152,base-150); ctx.lineTo(168,base); ctx.closePath(); ctx.fill();
    ctx.fillStyle="rgba(255,240,200,.9)"; ctx.fillRect(114,base-138,44,14);
    ctx.fillStyle="rgba(16,20,28,.92)";
    ctx.save(); ctx.translate(760,86+Math.sin(Date.now()/700)*5);
    ctx.beginPath(); ctx.ellipse(0,0,66,20,0,0,6.29); ctx.fill();
    ctx.beginPath(); ctx.arc(0,-12,26,Math.PI,0); ctx.fill();
    ctx.fillStyle="rgba(201,157,240,.30)";
    ctx.beginPath(); ctx.moveTo(-34,12); ctx.lineTo(34,12); ctx.lineTo(86,base-80); ctx.lineTo(-86,base-80); ctx.closePath(); ctx.fill();
    ctx.restore();
  } else if (i===12){ // casita de la animita con velas
    ctx.fillRect(492,base-72,96,72);
    ctx.beginPath(); ctx.moveTo(480,base-72); ctx.lineTo(540,base-112); ctx.lineTo(600,base-72); ctx.closePath(); ctx.fill();
    ctx.fillRect(528,base-42,24,42);
    const tw=0.75+0.25*Math.sin(Date.now()/130);
    ctx.fillStyle=`rgba(255,190,80,${0.55*tw})`;
    for(const [cx,cy] of [[478,-8],[508,2],[540,-4],[572,3],[602,-6]]){ ctx.beginPath(); ctx.arc(cx,base+cy,7,0,6.29); ctx.fill(); }
  }
  ctx.restore();
}
function drawBackground(){
  const baseSt=STAGES[Math.min(G.stage,STAGES.length-1)];
  const st=G.dimension==="upside"
    ? {sky:["#160812","#57162b"],far:"#2a0f1c",ground:"#241016",accent:"#ff7a59",prop:"👾",sea:false,name:"Upside Down"}
    : G.dimension
      ? {sky:["#39543c","#a8c686"],far:"#2e4a34",ground:"#4a5a35",accent:"#ffe9a8",prop:"🦣",sea:false,name:"Dimensión prehistórica"}
      : baseSt;
  const grad=ctx.createLinearGradient(0,0,0,GROUND_Y);
  grad.addColorStop(0,st.sky[0]); grad.addColorStop(1,st.sky[1]);
  ctx.fillStyle=grad; ctx.fillRect(0,0,W,GROUND_Y);
  const now=Date.now();
  // estrellas
  const srng=seededRand(700+G.stage*31);
  ctx.fillStyle="rgba(255,255,255,.75)";
  for(let i=0;i<70;i++){ const sx=srng()*W, sy=srng()*250; ctx.globalAlpha=0.25+srng()*0.6; ctx.fillRect(sx,sy,2,2); }
  ctx.globalAlpha=1;
  // nubes sureñas en movimiento
  ctx.fillStyle="rgba(220,228,240,.16)";
  for(let i=0;i<6;i++){
    const cx=((i*230+now/55)%(W+340))-170, cy=44+i*34;
    ctx.beginPath(); ctx.ellipse(cx,cy,92,20,0,0,6.29); ctx.ellipse(cx+56,cy+6,64,15,0,0,6.29); ctx.fill();
  }
  // luna / luz violácea de Pelluco
  ctx.save();
  if (G.stage===11){
    ctx.fillStyle="rgba(201,157,240,.20)";
    ctx.beginPath(); ctx.arc(760,86,96+10*Math.sin(now/400),0,6.29); ctx.fill();
    ctx.fillStyle="rgba(201,157,240,.92)"; ctx.beginPath(); ctx.arc(760,86,42,0,6.29); ctx.fill();
  } else {
    const mg=ctx.createRadialGradient(812,74,6,812,74,86);
    mg.addColorStop(0,"rgba(255,244,200,.38)"); mg.addColorStop(1,"rgba(255,244,200,0)");
    ctx.fillStyle=mg; ctx.beginPath(); ctx.arc(812,74,86,0,6.29); ctx.fill();
    ctx.fillStyle="rgba(255,244,200,.95)"; ctx.beginPath(); ctx.arc(812,74,32,0,6.29); ctx.fill();
    ctx.fillStyle="rgba(210,200,170,.5)"; ctx.beginPath(); ctx.arc(800,66,7,0,6.29); ctx.arc(822,84,5,0,6.29); ctx.fill();
  }
  ctx.restore();
  // cordillera lejana
  const mrng=seededRand(55+G.stage);
  ctx.fillStyle="rgba(52,66,84,.55)";
  ctx.beginPath(); ctx.moveTo(0,GROUND_Y-96);
  for(let x=0;x<=W;x+=80){ ctx.lineTo(x+40,GROUND_Y-96-mrng()*64); ctx.lineTo(x+80,GROUND_Y-96); }
  ctx.lineTo(W,GROUND_Y); ctx.lineTo(0,GROUND_Y); ctx.closePath(); ctx.fill();
  // volcán Osorno sombreado, con nieve y humo
  ctx.save();
  ctx.fillStyle="rgba(46,62,80,.92)";
  ctx.beginPath(); ctx.moveTo(684,GROUND_Y-116); ctx.lineTo(770,GROUND_Y-240); ctx.lineTo(856,GROUND_Y-116); ctx.closePath(); ctx.fill();
  ctx.fillStyle="rgba(62,82,104,.9)";
  ctx.beginPath(); ctx.moveTo(770,GROUND_Y-240); ctx.lineTo(856,GROUND_Y-116); ctx.lineTo(784,GROUND_Y-116); ctx.closePath(); ctx.fill();
  ctx.fillStyle="rgba(243,248,252,.95)";
  ctx.beginPath(); ctx.moveTo(750,GROUND_Y-206); ctx.lineTo(770,GROUND_Y-240); ctx.lineTo(792,GROUND_Y-206); ctx.lineTo(780,GROUND_Y-196); ctx.lineTo(770,GROUND_Y-204); ctx.lineTo(760,GROUND_Y-196); ctx.closePath(); ctx.fill();
  ctx.fillStyle="rgba(230,238,244,.34)";
  for(let i=0;i<4;i++){
    const sy=GROUND_Y-248-i*16+Math.sin(now/500+i)*3, sx=772+i*9+Math.sin(now/600+i*2)*4;
    ctx.beginPath(); ctx.arc(sx,sy,9+i*5,0,6.29); ctx.fill();
  }
  ctx.restore();
  // mar / seno a la derecha en etapas costeras, con isla Tenglo
  if (st.sea){
    const sg=ctx.createLinearGradient(0,GROUND_Y-96,0,GROUND_Y);
    sg.addColorStop(0,"#2a6f8e"); sg.addColorStop(1,"#14384a");
    ctx.fillStyle=sg; ctx.fillRect(600,GROUND_Y-96,W-600,96);
    ctx.fillStyle="rgba(24,44,52,.9)";
    ctx.beginPath(); ctx.moveTo(848,GROUND_Y-96); ctx.quadraticCurveTo(908,GROUND_Y-142,960,GROUND_Y-96); ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(190,230,250,.5)"; ctx.lineWidth=2;
    for(let i=0;i<5;i++){
      const y=GROUND_Y-80+i*16, off=((now/36+i*47)%46);
      ctx.beginPath(); ctx.moveTo(612+off,y);
      for(let x=612+off;x<W-16;x+=38) ctx.lineTo(x+18,y-3);
      ctx.lineTo(W-12,y); ctx.stroke();
    }
    ctx.fillStyle="rgba(255,244,200,.20)";
    for(let i=0;i<4;i++) ctx.fillRect(660+((now/30+i*61)%220),GROUND_Y-88+i*19,26,3);
  }
  if (G.dimension==="upside"){
    // skyline invertido colgando del cielo + esporas
    const urng=seededRand(4242);
    ctx.fillStyle="rgba(24,8,18,.95)";
    let ux=-10;
    while(ux<W){
      const uw=44+urng()*70, uh=54+urng()*140;
      ctx.fillRect(ux,0,uw,uh);
      ctx.fillRect(ux+uw*0.3,uh,uw*0.4,14);
      ux+=uw+4+urng()*18;
    }
    ctx.fillStyle="rgba(255,110,70,.8)";
    const wrng2=seededRand(777);
    for(let i=0;i<70;i++){ const sx=wrng2()*W, sy=wrng2()*180; ctx.globalAlpha=0.3+wrng2()*0.6; ctx.fillRect(sx,sy,3,3); }
    ctx.globalAlpha=1;
    ctx.strokeStyle="rgba(255,122,89,.5)"; ctx.lineWidth=2;
    ctx.beginPath();
    for(let gx=30;gx<W;gx+=150){ ctx.moveTo(gx,GROUND_Y+22); ctx.lineTo(gx+36,GROUND_Y+34); ctx.lineTo(gx+58,GROUND_Y+28); }
    ctx.stroke();
  } else if (G.dimension){
    ctx.fillStyle="rgba(30,48,36,.85)";
    ctx.beginPath(); ctx.moveTo(60,GROUND_Y-40); ctx.lineTo(140,GROUND_Y-150); ctx.lineTo(220,GROUND_Y-40); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(700,GROUND_Y-40); ctx.lineTo(790,GROUND_Y-170); ctx.lineTo(880,GROUND_Y-40); ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(24,44,28,.9)"; ctx.lineWidth=5; ctx.lineCap="round";
    for(let fx=36;fx<W;fx+=112){
      const fh=86+((fx*7)%66);
      ctx.beginPath(); ctx.moveTo(fx,GROUND_Y); ctx.quadraticCurveTo(fx+16,GROUND_Y-fh*0.62,fx+44,GROUND_Y-fh); ctx.stroke();
      for(let l=0;l<5;l++){
        const ly=GROUND_Y-fh*(0.34+l*0.15);
        ctx.beginPath(); ctx.moveTo(fx+10+l*7,ly); ctx.quadraticCurveTo(fx+34,GROUND_Y-fh*0.5-l*8,fx+58,GROUND_Y-fh*0.62-l*6); ctx.stroke();
      }
    }
  } else {
  // skyline de Puerto Montt con ventanas encendidas
  const rng=seededRand(100+G.stage*17);
  let bx=-10;
  while(bx<W){
    const bw=44+rng()*70, bh=54+rng()*150;
    ctx.fillStyle=st.far; ctx.fillRect(bx,GROUND_Y-bh,bw,bh);
    if (rng()>0.6) ctx.fillRect(bx+bw*0.3,GROUND_Y-bh-16,bw*0.4,16);
    const wrng=seededRand(Math.round(bx*3+G.stage*91));
    ctx.fillStyle="rgba(255,214,140,.75)";
    for(let wy=GROUND_Y-bh+12;wy<GROUND_Y-14;wy+=20) for(let wx=bx+7;wx<bx+bw-10;wx+=17){
      if (wrng()>0.55) ctx.fillRect(wx,wy,8,10);
    }
    bx+=bw+4+rng()*18;
  }
  drawLandmarks(st);
  }
  // lluvia sureña con salpicaduras
  ctx.strokeStyle="rgba(190,215,245,.30)"; ctx.lineWidth=1.4;
  ctx.beginPath();
  const t=now/28;
  for(let i=0;i<80;i++){
    const x=(i*137+t*7)%W, y=(i*89+t*13)%GROUND_Y;
    ctx.moveTo(x,y); ctx.lineTo(x-4,y+13);
    if (y>GROUND_Y-26){ const gx=(i*173+t*9)%W; ctx.moveTo(gx-5,GROUND_Y+24); ctx.quadraticCurveTo(gx,GROUND_Y+18,gx+5,GROUND_Y+24); }
  }
  ctx.stroke();
  // suelo con gradiente, juntas de pavimento y charcos
  const gg=ctx.createLinearGradient(0,GROUND_Y,0,H);
  gg.addColorStop(0,st.ground); gg.addColorStop(1,"#17130e");
  ctx.fillStyle=gg; ctx.fillRect(0,GROUND_Y,W,H-GROUND_Y);
  ctx.fillStyle="rgba(255,255,255,.09)"; ctx.fillRect(0,GROUND_Y,W,3);
  ctx.strokeStyle="rgba(0,0,0,.28)"; ctx.lineWidth=2;
  ctx.beginPath();
  for(let x=20;x<W;x+=52){ ctx.moveTo(x,GROUND_Y+4); ctx.lineTo(x-10,H); }
  ctx.stroke();
  const prng=seededRand(900+G.stage*13);
  for(let i=0;i<9;i++){
    const px=prng()*W, py=GROUND_Y+18+prng()*42, pw=26+prng()*54;
    ctx.fillStyle="rgba(165,205,235,.16)";
    ctx.beginPath(); ctx.ellipse(px,py,pw,6,0,0,6.29); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.12)";
    ctx.beginPath(); ctx.ellipse(px-pw*0.25,py-1,pw*0.4,2,0,0,6.29); ctx.fill();
  }
  // letrero de la parada
  ctx.save();
  ctx.fillStyle="rgba(18,14,8,.78)";
  ctx.beginPath(); ctx.roundRect(712,104,236,116,12); ctx.fill();
  ctx.strokeStyle=st.accent; ctx.lineWidth=2; ctx.stroke();
  ctx.font="42px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillText(st.prop,830,146);
  ctx.font="bold 12px sans-serif"; ctx.fillStyle=st.accent;
  ctx.fillText(st.name.toUpperCase(),830,194);
  ctx.restore();
  if (G.stage===2||G.stage===9){
    const fg=ctx.createLinearGradient(0,GROUND_Y-170,0,GROUND_Y);
    fg.addColorStop(0,"rgba(180,195,215,0)"); fg.addColorStop(1,"rgba(180,195,215,.20)");
    ctx.fillStyle=fg; ctx.fillRect(0,GROUND_Y-170,W,170);
  }
}
function limbLine(x1,y1,x2,y2,w,color){
  ctx.strokeStyle=color; ctx.lineWidth=w; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
}
function drawLegs(hipY,phase,pants,shoe,drag=1){
  for(const side of [0,1]){
    const ph=phase+side*Math.PI;
    const thigh=Math.sin(ph)*0.52*drag;
    const knee=Math.max(0,Math.sin(ph+0.7))*0.55*drag;
    ctx.save(); ctx.translate(side?6:-6,hipY); ctx.rotate(thigh);
    limbLine(0,0,0,19,6.5,pants);
    ctx.translate(0,19); ctx.rotate(knee);
    limbLine(0,0,0,16,5.5,pants);
    ctx.fillStyle=shoe;
    ctx.beginPath(); ctx.ellipse(3,17,6.5,3.2,0,0,6.29); ctx.fill();
    ctx.restore();
  }
}
function drawDog(x,y,face,lungeP){
  const now=Date.now();
  const trot=Math.sin(now/85);
  ctx.save(); ctx.translate(x,y); ctx.scale(face*(1+(lungeP||0)*0.16),1);
  // patas al trote (pares diagonales)
  const legCols=["#17181d","#23242a"];
  for(const [lx,ph2] of [[13,trot],[-13,-trot],[7,-trot],[-7,trot]]){
    limbLine(lx,-13,lx+ph2*5,-2,4.4,legCols[0]);
  }
  // cuerpo y cola
  ctx.fillStyle="#17181d";
  ctx.beginPath(); ctx.ellipse(0,-20,22,11.5,0,0,6.29); ctx.fill();
  ctx.fillStyle="#23242a";
  ctx.beginPath(); ctx.ellipse(10,-22,13,9.5,0,0,6.29); ctx.fill();
  ctx.save(); ctx.translate(-20,-25); ctx.rotate(-0.55+Math.sin(now/95)*0.45);
  limbLine(0,0,-17,-7,4.4,"#17181d"); ctx.restore();
  // cabeza con hocico y oreja
  ctx.fillStyle="#17181d";
  ctx.beginPath(); ctx.arc(19,-28,10.5,0,6.29); ctx.fill();
  ctx.fillStyle="#23242a";
  ctx.beginPath(); ctx.ellipse(28,-25,8,5.5,0,0,6.29); ctx.fill();
  ctx.fillStyle="#000";
  ctx.beginPath(); ctx.arc(35,-27,2.6,0,6.29); ctx.fill();
  ctx.save(); ctx.translate(13,-33); ctx.rotate(0.45);
  ctx.fillStyle="#0c0c10";
  ctx.beginPath(); ctx.ellipse(0,5,5.5,10,0,0,6.29); ctx.fill();
  ctx.restore();
  ctx.fillStyle="#ffb84d";
  ctx.beginPath(); ctx.arc(21,-30,1.9,0,6.29); ctx.fill();
  if ((lungeP||0)>0.25){
    ctx.fillStyle="#5a1414";
    ctx.beginPath(); ctx.ellipse(30,-19,5,3,0,0,6.29); ctx.fill();
  }
  // pañuelo rojo al cuello, con nudo y punta al viento
  const flut=Math.sin(now/115)*2.4;
  ctx.fillStyle="#d94f3d";
  ctx.beginPath(); ctx.moveTo(7,-33); ctx.lineTo(24,-30); ctx.lineTo(14,-15); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(13,-17); ctx.lineTo(21,-9+flut); ctx.lineTo(8,-11); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(9,-32,3.6,0,6.29); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.85)";
  ctx.beginPath(); ctx.arc(14,-27,1.3,0,6.29); ctx.arc(17,-22,1.1,0,6.29); ctx.fill();
  ctx.restore();
}
function drawPichiJuan(x,y,face,swing,now){
  const ph=now/165+x*0.013;
  const bob=-Math.abs(Math.sin(ph))*2.5;
  ctx.save(); ctx.translate(x,y+bob); ctx.scale(face,1);
  drawLegs(-34,ph,"#4a3a28","#2a1e12");
  // pelo largo tras la espalda
  ctx.fillStyle="#17130f"; ctx.fillRect(-14,-88,7,38);
  // poncho a rayas con rombos
  ctx.fillStyle="#7a3b2e";
  ctx.beginPath(); ctx.moveTo(-16,-70); ctx.lineTo(16,-70); ctx.lineTo(23,-34); ctx.lineTo(-23,-34); ctx.closePath(); ctx.fill();
  ctx.fillStyle="rgba(217,201,168,.85)"; ctx.fillRect(-18,-60,36,5);
  ctx.fillStyle="#2e2a26"; ctx.fillRect(-20,-48,40,5);
  ctx.fillStyle="#b0413e"; ctx.fillRect(-21,-39,42,4);
  ctx.fillStyle="#e9e2d0";
  for(const dx of [-11,0,11]){ ctx.save(); ctx.translate(dx,-54); ctx.rotate(Math.PI/4); ctx.fillRect(-3,-3,6,6); ctx.restore(); }
  ctx.fillStyle="#a52a22"; ctx.fillRect(-16,-36,32,6);
  // cuello y camisa
  ctx.fillStyle="#d8cfc0";
  ctx.beginPath(); ctx.moveTo(-6,-70); ctx.lineTo(6,-70); ctx.lineTo(1,-56); ctx.closePath(); ctx.fill();
  // brazo trasero con contrapeso
  const armBack=Math.sin(ph)*7;
  limbLine(-11,-62,-19,-40+armBack,7,"#6a3327");
  ctx.fillStyle="#a96f43";
  ctx.beginPath(); ctx.arc(-19,-38+armBack,4,0,6.29); ctx.fill();
  // cabeza con trarilonko
  ctx.fillStyle="#a96f43";
  ctx.beginPath(); ctx.arc(3,-80,11,0,6.29); ctx.fill();
  ctx.fillStyle="#17130f";
  ctx.fillRect(-9,-92,23,9);
  ctx.fillRect(-9,-86,5,20); ctx.fillRect(11,-86,5,16);
  ctx.fillStyle="#b0413e"; ctx.fillRect(-9,-88,23,6);
  ctx.fillStyle="#fff";
  for(const dx of [-4,3,10]){ ctx.beginPath(); ctx.arc(dx,-85,1.2,0,6.29); ctx.fill(); }
  limbLine(-9,-86,-16,-68,3.4,"#b0413e");
  ctx.fillStyle="#17130f";
  ctx.beginPath(); ctx.arc(7,-80,1.5,0,6.29); ctx.fill();
  ctx.strokeStyle="#6e4a2c"; ctx.lineWidth=1.6;
  ctx.beginPath(); ctx.moveTo(10,-77); ctx.lineTo(7,-74); ctx.stroke();
  // brazo delantero e hacha en acción
  limbLine(11,-62,22,-52,7,"#6a3327");
  ctx.fillStyle="#a96f43";
  ctx.beginPath(); ctx.arc(23,-52,4.2,0,6.29); ctx.fill();
  const aa=swing>0?(-1.2+(0.3-swing)/0.3*2.1):-0.45;
  ctx.save(); ctx.translate(23,-52); ctx.rotate(aa);
  limbLine(0,10,0,-26,5,"#6b4e2e");
  ctx.fillStyle="#c8d2dc";
  ctx.beginPath(); ctx.arc(6,-24,12,-1.1,1.1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle="#7a8794"; ctx.lineWidth=1.3; ctx.stroke();
  ctx.restore();
  if (swing>0){
    ctx.strokeStyle=`rgba(220,232,242,${0.5*(swing/0.3)})`; ctx.lineWidth=4;
    ctx.beginPath(); ctx.arc(23,-52,42,-1.1,aa+0.4); ctx.stroke();
  }
  ctx.restore();
}
function drawColonistMan(x,y,face,swing,now){
  const ph=now/170+x*0.013;
  const bob=-Math.abs(Math.sin(ph))*2.5;
  ctx.save(); ctx.translate(x,y+bob); ctx.scale(face,1);
  drawLegs(-34,ph,"#453d33","#241a10");
  // chaleco del siglo XIX sobre camisa blanca
  ctx.fillStyle="#e6ddc8"; ctx.fillRect(-12,-68,24,34);
  ctx.fillStyle="#3d4a3a";
  ctx.fillRect(-13,-68,8.5,34); ctx.fillRect(4.5,-68,8.5,34);
  ctx.fillStyle="#2e2a24"; ctx.fillRect(-13,-40,26,5);
  ctx.fillStyle="#d8c9a0";
  for(const by of [-60,-52,-44]){ ctx.beginPath(); ctx.arc(0,by,1.7,0,6.29); ctx.fill(); }
  const armBack=Math.sin(ph+Math.PI)*7;
  limbLine(-11,-60,-18,-38+armBack,6.5,"#e6ddc8");
  ctx.fillStyle="#e8b98a";
  ctx.beginPath(); ctx.arc(-18,-36+armBack,3.8,0,6.29); ctx.fill();
  // cabeza con sombrero de fieltro
  ctx.beginPath(); ctx.arc(2,-79,10.5,0,6.29); ctx.fill();
  ctx.fillStyle="#2e2a24";
  ctx.beginPath(); ctx.ellipse(2,-87,19,5,0,0,6.29); ctx.fill();
  ctx.fillRect(-8,-99,20,13);
  ctx.fillStyle="#5a3a22"; ctx.fillRect(-8,-89,20,4.5);
  ctx.fillStyle="#2a2118";
  ctx.beginPath(); ctx.arc(6,-79,1.4,0,6.29); ctx.fill();
  // brazo delantero y azada
  limbLine(11,-60,22,-50,6.5,"#e6ddc8");
  ctx.fillStyle="#e8b98a";
  ctx.beginPath(); ctx.arc(23,-50,4,0,6.29); ctx.fill();
  const fa=swing>0?(-1.1+(0.32-swing)/0.32*1.9):-0.5;
  ctx.save(); ctx.translate(23,-50); ctx.rotate(fa);
  limbLine(0,0,30,16,4.6,"#7a5a33");
  ctx.fillStyle="#9aa2ac"; ctx.fillRect(26,12,16,6);
  ctx.restore();
  ctx.restore();
}
function drawColonistWoman(x,y,face,swing,now){
  const ph=now/175+x*0.017;
  const bob=-Math.abs(Math.sin(ph+0.6))*2;
  ctx.save(); ctx.translate(x,y+bob); ctx.scale(face,1);
  // zapatos que asoman bajo la falda
  ctx.fillStyle="#241a10";
  ctx.beginPath(); ctx.ellipse(-9+Math.sin(ph)*5,-2,6.5,3,0,0,6.29); ctx.fill();
  ctx.beginPath(); ctx.ellipse(9+Math.sin(ph+Math.PI)*5,-2,6.5,3,0,0,6.29); ctx.fill();
  // falda larga y delantal
  ctx.fillStyle="#4a5a74";
  ctx.beginPath(); ctx.moveTo(-12,-44); ctx.lineTo(12,-44); ctx.lineTo(21,0); ctx.lineTo(-21,0); ctx.closePath(); ctx.fill();
  ctx.fillStyle="#e9e2d0";
  ctx.beginPath(); ctx.moveTo(-11,-42); ctx.lineTo(11,-42); ctx.lineTo(15,-10); ctx.lineTo(-15,-10); ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(120,100,80,.6)"; ctx.lineWidth=1.6;
  ctx.beginPath(); ctx.rect(-8,-30,16,12); ctx.stroke();
  // blusa y chal
  ctx.fillStyle="#d8cfc0"; ctx.fillRect(-11,-68,22,26);
  ctx.fillStyle="#8a4a3a";
  ctx.beginPath(); ctx.moveTo(-13,-68); ctx.lineTo(13,-68); ctx.lineTo(4,-50); ctx.lineTo(-4,-50); ctx.closePath(); ctx.fill();
  const armBack=Math.sin(ph)*6;
  limbLine(-11,-60,-18,-38+armBack,6,"#d8cfc0");
  ctx.fillStyle="#e8b98a";
  ctx.beginPath(); ctx.arc(-18,-36+armBack,3.8,0,6.29); ctx.fill();
  // cabeza con pañuelo y moño
  ctx.beginPath(); ctx.arc(2,-79,10.5,0,6.29); ctx.fill();
  ctx.fillStyle="#6e4a2c";
  ctx.beginPath(); ctx.arc(-9,-84,5,0,6.29); ctx.fill();
  ctx.fillStyle="#a52a22";
  ctx.beginPath(); ctx.arc(2,-81,11.5,Math.PI,0); ctx.closePath(); ctx.fill();
  ctx.fillRect(-10,-83,23,5);
  ctx.beginPath(); ctx.arc(13,-80,3.4,0,6.29); ctx.fill();
  ctx.fillStyle="#fff";
  for(const dx of [-5,2,9]){ ctx.beginPath(); ctx.arc(dx,-87,1.2,0,6.29); ctx.fill(); }
  ctx.fillStyle="#2a2118";
  ctx.beginPath(); ctx.arc(6,-77,1.4,0,6.29); ctx.fill();
  // brazo delantero y horqueta
  limbLine(11,-60,22,-50,6,"#d8cfc0");
  ctx.fillStyle="#e8b98a";
  ctx.beginPath(); ctx.arc(23,-50,4,0,6.29); ctx.fill();
  const wa=swing>0?(-0.9+(0.32-swing)/0.32*1.7):-0.35;
  ctx.save(); ctx.translate(23,-50); ctx.rotate(wa);
  limbLine(0,0,32,-6,4.6,"#7a5a33");
  ctx.strokeStyle="#c8d2dc"; ctx.lineWidth=2.4;
  for(const dy of [-7,0,7]){ ctx.beginPath(); ctx.moveTo(32,-6+dy); ctx.lineTo(45,-8+dy); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
}
function drawAllies(){
  const now=Date.now();
  ctx.save(); ctx.textAlign="center"; ctx.textBaseline="middle";
  if (G.family&&G.familyArrived){
    const f=G.family, face=G.player.face;
    ctx.fillStyle="rgba(0,0,0,.4)";
    ctx.beginPath(); ctx.ellipse(f.x,GROUND_Y+15,24,6,0,0,6.29); ctx.fill();
    ctx.beginPath(); ctx.ellipse(f.x-face*46,GROUND_Y+15,22,6,0,0,6.29); ctx.fill();
    drawColonistMan(f.x,GROUND_Y,face,f.swing,now);
    drawColonistWoman(f.x-face*46,GROUND_Y,face,f.swing,now+420);
    ctx.font="bold 9px sans-serif"; ctx.textAlign="center"; ctx.fillStyle="rgba(255,233,168,.9)";
    ctx.fillText("COLONOS",f.x-face*22,GROUND_Y-104);
    ctx.fillStyle="rgba(0,0,0,.6)"; ctx.fillRect(f.x-face*22-28,GROUND_Y-118,56,7);
    ctx.fillStyle=(f.energy??100)>45?"#8fae5d":(f.energy??100)>20?"#e8b64c":"#d94f3d";
    ctx.fillRect(f.x-face*22-28,GROUND_Y-118,56*Math.max(0,Math.min(1,(f.energy??100)/100)),7);
  }
  if (G.ally&&G.allyArrived){
    const a=G.ally, face=G.player.face;
    ctx.fillStyle="rgba(0,0,0,.4)";
    ctx.beginPath(); ctx.ellipse(a.x,GROUND_Y+15,24,6,0,0,6.29); ctx.fill();
    drawPichiJuan(a.x,GROUND_Y,face,a.swing,now);
    // su perro negro con pañuelo rojo: trota y se lanza al morder
    const lungeP=(a.dogLunge||0)>0?Math.sin((1-a.dogLunge/0.38)*Math.PI):0;
    const baseDogX=a.x+face*42+Math.sin(now/260)*8;
    const dogX=(a.dogLunge||0)>0?baseDogX+((a.dogTargetX||baseDogX)-baseDogX)*0.72*lungeP:baseDogX;
    ctx.fillStyle="rgba(0,0,0,.35)";
    ctx.beginPath(); ctx.ellipse(dogX,GROUND_Y+12,19,5,0,0,6.29); ctx.fill();
    drawDog(dogX,GROUND_Y,face,lungeP);
    ctx.font="bold 9px sans-serif"; ctx.textAlign="center"; ctx.fillStyle="rgba(255,233,168,.9)";
    ctx.fillText("PICHI JUAN",a.x,GROUND_Y-104);
    ctx.fillStyle="rgba(0,0,0,.6)"; ctx.fillRect(a.x-28,GROUND_Y-118,56,7);
    ctx.fillStyle=(a.energy??100)>45?"#8fae5d":(a.energy??100)>20?"#e8b64c":"#d94f3d";
    ctx.fillRect(a.x-28,GROUND_Y-118,56*Math.max(0,Math.min(1,(a.energy??100)/100)),7);
  }
  for (const ga of G.ghostAllies){
    ctx.fillStyle="rgba(0,0,0,.3)";
    ctx.beginPath(); ctx.ellipse(ga.x,GROUND_Y+14,20,5,0,0,6.29); ctx.fill();
    ctx.fillStyle="rgba(150,220,255,.20)";
    ctx.beginPath(); ctx.arc(ga.x,ga.y,30+5*Math.sin(now/300+ga.ph*3),0,6.29); ctx.fill();
    ctx.globalAlpha=0.88;
    ctx.font="36px serif";
    ctx.fillText("👻",ga.x,ga.y);
    ctx.globalAlpha=1;
    ctx.font="bold 8px sans-serif"; ctx.fillStyle="rgba(191,232,255,.9)";
    ctx.fillText("ALIADO",ga.x,ga.y-30);
  }
  ctx.restore();
}
function drawHumanoidLocal(z){
  const face=z.x>G.player.x?-1:1;
  const isMib=z.type==="mib", isDemon=z.type==="demon", isPoss=z.type==="possessed";
  const skin=isDemon?"#b0533a":isMib?"#e8b98a":"#9db38a";
  const shirt=isMib?"#141519":isDemon?"#6e2418":isPoss?"#6a5578":z.type==="runner"?"#8a6a4a":z.type==="brute"?"#5c5548":"#6a7a5c";
  const pants=isMib?"#141519":isDemon?"#3a1710":"#3d4438";
  const ph=z.wobble*(z.type==="runner"?2.0:isDemon||z.type==="brute"?0.8:1.15);
  ctx.save(); ctx.scale(face*z.scale*0.62,z.scale*0.62);
  // piernas: una arrastra en zombis comunes y endemoniados
  for(const side of [0,1]){
    const dragAmp=(side===1&&(z.type==="walker"||isPoss))?0.35:1;
    const thigh=Math.sin(ph+side*Math.PI)*0.52*dragAmp;
    const knee=Math.max(0,Math.sin(ph+side*Math.PI+0.7))*0.55*dragAmp;
    ctx.save(); ctx.translate(side?6:-6,14); ctx.rotate(thigh);
    limbLine(0,0,0,19,7,pants);
    ctx.translate(0,19); ctx.rotate(knee);
    limbLine(0,0,0,17,6,pants);
    ctx.fillStyle="#14100c";
    ctx.beginPath(); ctx.ellipse(3,18,6.5,3.2,0,0,6.29); ctx.fill();
    ctx.restore();
  }
  // torso inclinado según el tipo
  const hunch=isMib?0.03:z.type==="runner"?0.30:isDemon?0.20:0.17;
  ctx.save(); ctx.translate(0,14); ctx.rotate(hunch);
  ctx.fillStyle=shirt;
  ctx.beginPath(); ctx.moveTo(-13,-34); ctx.lineTo(13,-34); ctx.lineTo(10,4); ctx.lineTo(-10,4); ctx.closePath(); ctx.fill();
  if (isMib){
    ctx.fillStyle="#e9e2d0";
    ctx.beginPath(); ctx.moveTo(-6,-34); ctx.lineTo(6,-34); ctx.lineTo(1,-14); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#141519"; ctx.fillRect(-1.6,-33,3.2,16);
  } else if (isDemon){
    ctx.strokeStyle="rgba(0,0,0,.35)"; ctx.lineWidth=2;
    ctx.beginPath(); ctx.arc(0,-22,9,0.15,Math.PI-0.15); ctx.stroke();
  } else {
    ctx.fillStyle="rgba(0,0,0,.22)";
    ctx.fillRect(-9,-20,7,9); ctx.fillRect(3,-12,6,7);
  }
  // brazos: alcance zombi, bombeo de corredor o paso de agente
  for(const side of [0,1]){
    const near=side===1;
    const shX=near?10:-10;
    let ang, bend;
    if (isMib){ ang=Math.sin(ph+side*Math.PI)*0.5; bend=0.35+Math.sin(ph+side*Math.PI+0.6)*0.2; }
    else if (z.type==="runner"){ ang=0.55+Math.sin(ph+side*Math.PI)*0.8; bend=-1.05; }
    else { ang=1.08+Math.sin(ph*0.9+side*1.7)*0.20; bend=0.28+Math.sin(ph*1.3+side)*0.16; }
    ctx.save(); ctx.translate(shX,-28); ctx.rotate(ang);
    limbLine(0,0,0,20,6.5,shirt);
    ctx.translate(0,20); ctx.rotate(bend);
    limbLine(0,0,0,18,5.5,skin);
    ctx.fillStyle=skin;
    ctx.beginPath(); ctx.arc(0,19,4,0,6.29); ctx.fill();
    if (!isMib){
      ctx.strokeStyle=skin; ctx.lineWidth=1.8;
      for(const fx of [-3,0,3]){ ctx.beginPath(); ctx.moveTo(fx,20); ctx.lineTo(fx*1.5,27); ctx.stroke(); }
    }
    ctx.restore();
  }
  // cabeza con inclinación propia
  const headTilt=isPoss?Math.sin(Date.now()/260)*0.55:z.type==="walker"?Math.sin(z.wobble*0.6)*0.2:isDemon?-0.08:0.02;
  ctx.save(); ctx.translate(4,-40); ctx.rotate(headTilt);
  ctx.fillStyle=skin;
  ctx.beginPath(); ctx.arc(0,-6,11,0,6.29); ctx.fill();
  if (isDemon){
    ctx.fillStyle="#e8d9b0";
    ctx.beginPath(); ctx.moveTo(-9,-13); ctx.lineTo(-13,-24); ctx.lineTo(-4,-15); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(9,-13); ctx.lineTo(13,-24); ctx.lineTo(4,-15); ctx.closePath(); ctx.fill();
  }
  if (isMib){
    ctx.fillStyle="#0a0a0c"; ctx.fillRect(-2,-10,17,6);
    ctx.fillStyle="#cfeaff";
    ctx.fillRect(1,-9,5,2); ctx.fillRect(9,-9,5,2);
  } else {
    ctx.fillStyle=isPoss?"#ff5a5a":"#e8e2d0";
    ctx.beginPath(); ctx.arc(4,-8,2.1,0,6.29); ctx.arc(10,-8,1.6,0,6.29); ctx.fill();
    ctx.fillStyle="#14100c";
    ctx.beginPath(); ctx.arc(5,-8,1,0,6.29); ctx.fill();
  }
  ctx.fillStyle="rgba(20,8,8,.85)";
  ctx.beginPath(); ctx.ellipse(6,1,4.5,isPoss||isDemon?3.2:2,0,0,6.29); ctx.fill();
  ctx.restore();
  ctx.restore();
  if (z.hitFlash>0){
    ctx.fillStyle="rgba(255,255,255,.35)";
    ctx.beginPath(); ctx.ellipse(0,-14*z.scale,24*z.scale,30*z.scale,0,0,6.29); ctx.fill();
  }
  ctx.restore();
}
function drawBatLocal(z){
  const flap=Math.sin(Date.now()/55+z.wobble)*0.55;
  ctx.save(); ctx.scale(z.scale,z.scale);
  for(const sd of [-1,1]){
    ctx.save(); ctx.translate(sd*4,-4); ctx.rotate(sd*flap);
    ctx.fillStyle="#2b2135";
    ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(sd*26,-12); ctx.lineTo(sd*30,2); ctx.lineTo(sd*16,4); ctx.lineTo(sd*20,12); ctx.lineTo(0,7); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle="#3a2c4a";
  ctx.beginPath(); ctx.ellipse(0,0,10,8,0,0,6.29); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-6,-6); ctx.lineTo(-8,-14); ctx.lineTo(-2,-9); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(6,-6); ctx.lineTo(8,-14); ctx.lineTo(2,-9); ctx.closePath(); ctx.fill();
  ctx.fillStyle="#ff5a5a";
  ctx.beginPath(); ctx.arc(-3.4,-1,1.7,0,6.29); ctx.arc(3.6,-1,1.7,0,6.29); ctx.fill();
  ctx.fillStyle="#fff";
  ctx.beginPath(); ctx.moveTo(-2,3); ctx.lineTo(0,7); ctx.lineTo(2,3); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function drawOctopusLocal(z){
  const now=Date.now();
  ctx.save(); ctx.scale(z.scale*0.82,z.scale*0.82);
  ctx.lineCap="round";
  // tentáculos ondulantes con ventosas
  for(let i=0;i<6;i++){
    const bx=-25+i*10;
    const wave=Math.sin(now/240+i*1.1)*7;
    ctx.strokeStyle="#c23b2e"; ctx.lineWidth=8;
    ctx.beginPath(); ctx.moveTo(bx,16);
    ctx.quadraticCurveTo(bx-6+wave,34,bx-12+wave*1.4,46+Math.sin(now/300+i)*4);
    ctx.stroke();
    ctx.fillStyle="rgba(255,220,200,.85)";
    for(let d=0;d<3;d++){ ctx.beginPath(); ctx.arc(bx-4+wave*(0.4+d*0.3),24+d*8,2.2,0,6.29); ctx.fill(); }
  }
  // cuerpo rojo brillante
  const og=ctx.createLinearGradient(0,-52,0,22);
  og.addColorStop(0,"#e85a44"); og.addColorStop(1,"#b02a20");
  ctx.fillStyle=og;
  ctx.beginPath(); ctx.ellipse(0,-14,34,34,0,0,6.29); ctx.fill();
  ctx.fillStyle="rgba(140,25,18,.45)";
  for(const [mx,my,mr] of [[-20,-30,6],[16,-38,5],[24,-12,4]]){ ctx.beginPath(); ctx.arc(mx,my,mr,0,6.29); ctx.fill(); }
  // ojos gigantes que miran al detective
  const lookX=Math.max(-4,Math.min(4,(G.player.x-z.x)/60));
  const lookY=Math.max(-2,Math.min(3,(G.player.y-60-z.y)/160));
  for(const ex of [-13,13]){
    ctx.fillStyle="#fff8e8";
    ctx.beginPath(); ctx.arc(ex,-20,12.5,0,6.29); ctx.fill();
    ctx.strokeStyle="#7a1a12"; ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle="#181008";
    ctx.beginPath(); ctx.arc(ex+lookX,-19+lookY,6,0,6.29); ctx.fill();
    ctx.fillStyle="#fff";
    ctx.beginPath(); ctx.arc(ex+lookX+2,-22+lookY,2.2,0,6.29); ctx.fill();
  }
  ctx.fillStyle="#5a1008";
  ctx.beginPath(); ctx.ellipse(0,-1,5.5,4,0,0,6.29); ctx.fill();
  // gorro de viejo pascuero ladeado, con pompón
  ctx.save(); ctx.translate(10,-44); ctx.rotate(0.38);
  ctx.fillStyle="#c62f24";
  ctx.beginPath(); ctx.moveTo(-24,4); ctx.quadraticCurveTo(-6,-30,26,-26); ctx.quadraticCurveTo(38,-22,30,2); ctx.closePath(); ctx.fill();
  ctx.fillStyle="#fff6ea";
  ctx.beginPath(); ctx.ellipse(2,4,27,7.5,0,0,6.29); ctx.fill();
  ctx.beginPath(); ctx.arc(31,-19,7.5,0,6.29); ctx.fill();
  ctx.restore();
  ctx.restore();
}
function drawEntities(){
  const st=STAGES[Math.min(G.stage,STAGES.length-1)];
  // pinchos
  for(const s of G.spikes){
    ctx.fillStyle="rgba(0,0,0,.35)";
    ctx.beginPath(); ctx.ellipse(s.x,GROUND_Y+18,s.w/2+6,7,0,0,6.29); ctx.fill();
    ctx.fillStyle="#9aa2ac";
    for(let x=s.x-s.w/2;x<s.x+s.w/2;x+=14){ ctx.beginPath(); ctx.moveTo(x,GROUND_Y+16); ctx.lineTo(x+7,GROUND_Y-16); ctx.lineTo(x+14,GROUND_Y+16); ctx.fill(); }
    ctx.fillStyle="rgba(255,255,255,.5)";
    for(let x=s.x-s.w/2+5;x<s.x+s.w/2;x+=14){ ctx.beginPath(); ctx.arc(x,GROUND_Y+2,2,0,6.29); ctx.fill(); }
  }
  // minas
  for(const m of G.mines){
    ctx.font="20px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText("💣",m.x,GROUND_Y+8);
  }
  // barricada
  if (G.barricade&&G.barricade.hp>0){
    const b=G.barricade;
    ctx.save(); ctx.translate(b.x,GROUND_Y);
    ctx.fillStyle="#6b4e2e";
    for(const [x,r] of [[-26,-0.09],[0,0.04],[26,0.08]]){ ctx.save(); ctx.translate(x,-26); ctx.rotate(r); ctx.fillRect(-13,-30,26,62); ctx.restore(); }
    ctx.fillStyle="rgba(0,0,0,.4)";
    ctx.beginPath(); ctx.ellipse(0,20,52,8,0,0,6.29); ctx.fill();
    ctx.fillStyle="#8a6a45"; ctx.fillRect(-42,-44,84,12); ctx.fillRect(-42,-8,84,12);
    ctx.fillStyle="#5a4126";
    for(const nx of [-30,-6,18]){ ctx.beginPath(); ctx.arc(nx,-38,3,0,6.29); ctx.arc(nx+12,-38,3,0,6.29); ctx.fill(); }
    ctx.fillStyle="rgba(0,0,0,.55)"; ctx.fillRect(-32,-66,64,7);
    ctx.fillStyle=b.hp>90?"#8fae5d":b.hp>45?"#e8b64c":"#d94f3d";
    ctx.fillRect(-32,-66,64*Math.max(0,Math.min(1,b.hp/260)),7);
    ctx.restore();
  }
  // torreta
  if (G.turret){
    ctx.save(); ctx.translate(G.turret.x,GROUND_Y);
    ctx.fillStyle="rgba(0,0,0,.4)"; ctx.beginPath(); ctx.ellipse(0,14,30,7,0,0,6.29); ctx.fill();
    ctx.fillStyle="#3a3f47"; ctx.fillRect(-16,-34,32,36);
    ctx.font="34px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText("🔫",0,-52);
    ctx.font="bold 11px sans-serif"; ctx.fillStyle="#ffe9a8"; ctx.fillText("TORRETA",0,-82);
    ctx.restore();
  }
  drawAllies();
  // zombis
  for(const z of G.zombies){
    if (z.dead) continue;
    const bobY=Math.sin(z.wobble)*3;
    const hop=(z.leapT>0)?Math.sin((0.45-Math.max(0,z.leapT))/0.45*Math.PI)*38:0;
    const tilt=Math.sin(z.wobble*0.7)*0.07;
    // sombra y aura según tipo
    ctx.fillStyle="rgba(0,0,0,.42)";
    ctx.beginPath(); ctx.ellipse(z.x,GROUND_Y+16,24*z.scale,7*z.scale,0,0,6.29); ctx.fill();
    if (z.type==="ghost"||z.type==="possessed"||z.type==="boss"||z.type==="demon"||z.type==="mib"){
      const pulse=1+0.12*Math.sin(Date.now()/180+z.wobble);
      ctx.fillStyle=z.type==="ghost"?"rgba(150,220,255,.16)":z.type==="possessed"?"rgba(190,90,255,.18)":z.type==="demon"?"rgba(255,60,60,.22)":z.type==="mib"?"rgba(120,90,200,.20)":"rgba(255,90,40,.22)";
      ctx.beginPath(); ctx.arc(z.x,z.y-42*z.scale+bobY,44*z.scale*pulse,0,6.29); ctx.fill();
    }
    ctx.save(); ctx.translate(z.x,z.y-33*z.scale+bobY-hop); ctx.rotate(tilt*(z.x>G.player.x?-1:1));
    if (z.type==="ghost") ctx.globalAlpha=0.78;
    if (z.hitFlash>0) ctx.filter="brightness(1.9) sepia(1) hue-rotate(-30deg)";
    if (z.type==="salmon"){
      ctx.fillStyle="rgba(190,90,255,.88)";
      for(let k=0;k<7;k++){
        const ang=k/7*Math.PI*2+Math.sin(Date.now()/300)*0.12;
        ctx.save(); ctx.translate(Math.cos(ang)*24*z.scale,Math.sin(ang)*24*z.scale-6*z.scale); ctx.rotate(ang);
        ctx.beginPath(); ctx.ellipse(0,0,13*z.scale,6*z.scale,0,0,6.29); ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle="#ff4d4d";
      ctx.beginPath(); ctx.arc(6*z.scale,-4*z.scale,3.4*z.scale,0,6.29); ctx.fill();
    }
    ctx.font=`${44*z.scale}px serif`; ctx.textAlign="center"; ctx.textBaseline="middle";
    if (["walker","runner","brute","possessed","mib","demon"].includes(z.type)) drawHumanoidLocal(z);
    else if (z.type==="boss") drawOctopusLocal(z);
    else if (z.type==="bat") drawBatLocal(z);
    else ctx.fillText(z.emoji,0,0);
    if (z.type==="jinete"){
      ctx.font=`${26*z.scale}px serif`;
      ctx.fillText("👻",-2*z.scale,-34*z.scale);
      ctx.fillStyle="rgba(220,225,235,.55)";
      for(let dI=0;dI<3;dI++){ ctx.beginPath(); ctx.arc((-26-dI*13)*z.scale,18*z.scale,3.4*z.scale,0,6.29); ctx.fill(); }
    }
    if (z.type==="possessed"){
      ctx.font=`${20*z.scale}px serif`;
      ctx.fillText("😈",0,-32*z.scale);
    }
    if (z.stunT>0){
      ctx.font=`${18*z.scale}px serif`;
      ctx.fillText("💫",10*z.scale,-34*z.scale);
    }
    if (z.type==="mib"&&(z.grabT||0)>0){
      ctx.strokeStyle="rgba(255,77,77,.9)"; ctx.lineWidth=2.4;
      ctx.beginPath(); ctx.arc(0,0,30*z.scale+4*Math.sin(Date.now()/90),0,6.29); ctx.stroke();
      ctx.font=`bold ${17*z.scale}px sans-serif`; ctx.fillStyle="#ff6b6b";
      ctx.fillText("¡!",0,-40*z.scale);
    }
    // el pulpo jefe usa su gorro de viejo pascuero (ver drawOctopusLocal)
    ctx.restore();
    ctx.filter="none"; ctx.globalAlpha=1;
    const bw=42*z.scale;
    ctx.fillStyle="rgba(0,0,0,.55)"; ctx.fillRect(z.x-bw/2,z.y-76*z.scale-bobY,bw,6);
    ctx.fillStyle=z.hp/z.maxHp>0.35?"#8fae5d":"#d94f3d";
    ctx.fillRect(z.x-bw/2,z.y-76*z.scale-bobY,bw*Math.max(0,z.hp/z.maxHp),6);
    if (z.type==="boss"){
      ctx.font="bold 11px sans-serif"; ctx.textAlign="center"; ctx.fillStyle="#ffb84d";
      ctx.fillText("PULPO ROJO",z.x,z.y-90*z.scale-bobY);
    }
  }
  // jugador
  const p=G.player;
  ctx.fillStyle="rgba(0,0,0,.45)";
  ctx.beginPath(); ctx.ellipse(p.x,p.y+16,26,8,0,0,6.29); ctx.fill();
  // línea de mira tenue al objetivo
  if ((G.mouse.down||G.firingTouch)&&G.phase==="wave"){
    const tgt=G.mouse.down?{x:G.mouse.x,y:G.mouse.y-10}:nearestZombieToAim();
    if (tgt){
      const tx=tgt.x, ty=tgt.type?tgt.y-44*(tgt.scale||1):tgt.y;
      ctx.save();
      ctx.strokeStyle="rgba(255,233,168,.28)"; ctx.lineWidth=1.6; ctx.setLineDash([7,7]);
      ctx.beginPath(); ctx.moveTo(p.x+p.face*24,p.y-46); ctx.lineTo(tx,ty); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle="rgba(255,233,168,.7)"; ctx.lineWidth=2;
      ctx.beginPath(); ctx.arc(tx,ty,12,0,6.29); ctx.stroke();
      ctx.restore();
    }
  }
  const recoil=p.fireFlash>0?-p.face*4:0;
  ctx.save(); ctx.translate(p.x+recoil,p.y); ctx.scale(p.face,1);
  if (G.flash>0){ ctx.fillStyle="rgba(217,79,61,.35)"; ctx.beginPath(); ctx.arc(0,-46,42,0,6.29); ctx.fill(); }
  const wk=Math.sin((p.walk||0)*2)*6;
  const coatSway=Math.sin(p.walk||0)*2.2;
  ctx.translate(0,-Math.abs(Math.sin(p.walk||0))*2);
  // piernas articuladas con rodilla
  drawLegs(-34,p.walk||0,"#23252c","#0d0d10");
  // gamulán negro largo abierto, con faldón al viento según el paso
  ctx.fillStyle="#141519";
  ctx.beginPath();
  ctx.moveTo(-13,-64); ctx.lineTo(13,-64); ctx.lineTo(19+coatSway,-4); ctx.lineTo(7+coatSway,-4); ctx.lineTo(2,-24); ctx.lineTo(-3,-4); ctx.lineTo(-19+coatSway,-4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(255,233,168,.35)"; ctx.lineWidth=1.6;
  ctx.beginPath(); ctx.moveTo(-13,-64); ctx.lineTo(-19,-4); ctx.stroke();
  ctx.fillStyle="#e9e2cf";
  ctx.beginPath(); ctx.moveTo(-6,-64); ctx.lineTo(6,-64); ctx.lineTo(1,-46); ctx.closePath(); ctx.fill();
  ctx.fillStyle="#a52a22";
  ctx.beginPath(); ctx.moveTo(-2.4,-62); ctx.lineTo(2.4,-62); ctx.lineTo(1.4,-46); ctx.lineTo(-1.4,-46); ctx.closePath(); ctx.fill();
  ctx.fillStyle="#2b2d33"; ctx.fillRect(-15,-38,30,6);
  ctx.fillStyle="#e8b64c";
  for(const by of [-52,-44,-30]){ ctx.beginPath(); ctx.arc(4,by,2,0,6.29); ctx.fill(); }
  // brazo trasero en contrapeso con la pierna contraria
  const backSwing=Math.sin((p.walk||0)+Math.PI)*8;
  ctx.strokeStyle="#141519"; ctx.lineWidth=7; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(-11,-56); ctx.lineTo(-16,-42); ctx.lineTo(-18+backSwing*0.4,-30+Math.abs(backSwing)*0.4); ctx.stroke();
  ctx.fillStyle="#e8b98a";
  ctx.beginPath(); ctx.arc(-18+backSwing*0.4,-29+Math.abs(backSwing)*0.4,3.8,0,6.29); ctx.fill();
  // cabeza, fedora y gafas
  ctx.fillStyle="#e8b98a";
  ctx.beginPath(); ctx.arc(2,-72,11,0,6.29); ctx.fill();
  ctx.fillStyle="#17181d";
  ctx.beginPath(); ctx.ellipse(2,-80,20,5,0,0,6.29); ctx.fill();
  ctx.fillRect(-9,-96,22,17);
  ctx.fillStyle="#6b4e2e"; ctx.fillRect(-9,-84,22,5);
  ctx.strokeStyle="#cfeaff"; ctx.lineWidth=2;
  ctx.beginPath(); ctx.arc(4,-72,4.6,0,6.29); ctx.stroke();
  ctx.beginPath(); ctx.arc(13,-72,4.6,0,6.29); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8.6,-72); ctx.lineTo(8.4,-72); ctx.stroke();
  ctx.fillStyle="#141519";
  ctx.beginPath(); ctx.arc(5,-72,1.4,0,6.29); ctx.arc(14,-72,1.4,0,6.29); ctx.fill();
  // brazo delantero y arma en mano
  ctx.strokeStyle="#141519"; ctx.lineWidth=7;
  ctx.beginPath(); ctx.moveTo(10,-56); ctx.lineTo(25,-46); ctx.stroke();
  ctx.fillStyle="#e8b98a";
  ctx.beginPath(); ctx.arc(26,-46,4.4,0,6.29); ctx.fill();
  if (G.weapon==="baston"){
    ctx.strokeStyle="#7a5a33"; ctx.lineWidth=5;
    ctx.beginPath(); ctx.moveTo(24,-44); ctx.lineTo(52,-60); ctx.stroke();
    ctx.fillStyle="#9fe870";
    ctx.beginPath(); ctx.arc(52,-60,5,0,6.29); ctx.fill();
    if (p.fireFlash>0){
      ctx.fillStyle="rgba(159,232,112,.5)";
      ctx.beginPath(); ctx.arc(52,-60,13,0,6.29); ctx.fill();
    }
  } else {
    ctx.fillStyle="#22242a";
    ctx.fillRect(24,-50,24,7);
    ctx.fillRect(46,-49,9,4);
    if (p.fireFlash>0){
      ctx.fillStyle="#ffd97a";
      ctx.save(); ctx.translate(58,-46); ctx.rotate(Math.random()*0.6);
      ctx.beginPath();
      for(let i=0;i<8;i++){ const a=i*Math.PI/4, r=i%2?6:15; ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r); }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle="#fff3c4";
      ctx.beginPath(); ctx.arc(5,0,6,0,6.29); ctx.fill();
      ctx.restore();
    }
  }
  // machete: arco de tajo al atacar
  if (p.meleeAnim>0){
    const prog=1-p.meleeAnim/0.28;
    const ang=-1.05+prog*1.95;
    ctx.strokeStyle=`rgba(220,232,242,${0.55*(1-prog)})`; ctx.lineWidth=5;
    ctx.beginPath(); ctx.arc(16,-52,52,-0.9,ang); ctx.stroke();
    ctx.save(); ctx.translate(20,-52); ctx.rotate(ang);
    ctx.fillStyle="#cfd8e0";
    ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(34,-5); ctx.lineTo(39,1); ctx.lineTo(4,6); ctx.closePath(); ctx.fill();
    ctx.strokeStyle="#7a8794"; ctx.lineWidth=1.4; ctx.stroke();
    ctx.fillStyle="#4a3419"; ctx.fillRect(-8,-3,9,6);
    ctx.restore();
  }
  ctx.restore();
  // balas trazadoras
  ctx.lineCap="round";
  for(const b of G.bullets){
    ctx.strokeStyle="rgba(255,190,80,.85)"; ctx.lineWidth=3.4;
    ctx.beginPath(); ctx.moveTo(b.x-b.vx*0.028,b.y-b.vy*0.028); ctx.lineTo(b.x,b.y); ctx.stroke();
    ctx.fillStyle="#ffe9a8";
    ctx.beginPath(); ctx.arc(b.x,b.y,3.2,0,6.29); ctx.fill();
  }
  // milcaos en vuelo
  for(const s of G.milcaoShots){
    ctx.fillStyle="rgba(0,0,0,.35)";
    ctx.beginPath(); ctx.ellipse(s.x,GROUND_Y+16,13,4.5,0,0,6.29); ctx.fill();
    ctx.save(); ctx.translate(s.x,s.y); ctx.rotate(s.rot||0);
    ctx.font="30px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText("🥔",0,0);
    ctx.restore();
  }
  // comida de energía en el suelo
  for(const pk of G.pickups){
    const bobY=Math.sin(Date.now()/240+(pk.ph||0))*4;
    const glow=pk.type==="fish"?"rgba(150,220,255,.30)":"rgba(255,190,80,.34)";
    ctx.fillStyle=glow;
    ctx.beginPath(); ctx.arc(pk.x,GROUND_Y-16+bobY,24,0,6.29); ctx.fill();
    ctx.fillStyle="rgba(0,0,0,.35)";
    ctx.beginPath(); ctx.ellipse(pk.x,GROUND_Y+14,18,5,0,0,6.29); ctx.fill();
    ctx.font="30px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText(pk.type==="fish"?"🐟":"🥘",pk.x,GROUND_Y-16+bobY);
  }
  // partículas
  for(const pt of G.particles){ ctx.globalAlpha=Math.max(0,pt.life*2); ctx.fillStyle=pt.color; ctx.beginPath(); ctx.arc(pt.x,pt.y,pt.r,0,6.29); ctx.fill(); }
  ctx.globalAlpha=1;
  // viñeta de aturdimiento
  if (G.stun>0){ ctx.fillStyle="rgba(120,80,200,.18)"; ctx.fillRect(0,0,W,H); }
}
function render(){
  ctx.clearRect(0,0,W,H);
  ctx.save();
  if (G.shake>0){
    const s=G.shake*14;
    ctx.translate((Math.random()-0.5)*s,(Math.random()-0.5)*s);
  }
  drawBackground();
  drawEntities();
  if (G.beamT>0){
    const px=G.player.x, pulse=0.30+0.12*Math.sin(Date.now()/90);
    const bg=ctx.createLinearGradient(0,0,0,GROUND_Y);
    bg.addColorStop(0,`rgba(201,157,240,${pulse+0.25})`); bg.addColorStop(1,`rgba(201,157,240,${pulse})`);
    ctx.fillStyle=bg;
    ctx.beginPath(); ctx.moveTo(px-86,0); ctx.lineTo(px+86,0); ctx.lineTo(px+36,GROUND_Y); ctx.lineTo(px-36,GROUND_Y); ctx.closePath(); ctx.fill();
    ctx.font="52px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText("🛸",px,36);
  }
  ctx.restore();
  // viñeta cinematográfica + pulso de peligro con poca vida
  const vg=ctx.createRadialGradient(W/2,H/2,H*0.42,W/2,H/2,H*0.95);
  vg.addColorStop(0,"rgba(0,0,0,0)"); vg.addColorStop(1,"rgba(0,0,0,.42)");
  ctx.fillStyle=vg; ctx.fillRect(0,0,W,H);
  if (G.hp<=35&&G.phase==="wave"){
    const a=0.10+0.08*Math.sin(Date.now()/240);
    const rg=ctx.createRadialGradient(W/2,H/2,H*0.35,W/2,H/2,H*0.9);
    rg.addColorStop(0,"rgba(217,79,61,0)"); rg.addColorStop(1,`rgba(217,79,61,${a})`);
    ctx.fillStyle=rg; ctx.fillRect(0,0,W,H);
  }
  if (G.phase==="shop"){
    ctx.fillStyle="rgba(8,10,14,.35)"; ctx.fillRect(0,0,W,H);
    ctx.fillStyle="#ffe9a8"; ctx.font="bold 26px sans-serif"; ctx.textAlign="center";
    ctx.fillText("☀️ ENTRE OLEADAS · TIENDA ABIERTA",W/2,86);
    ctx.font="16px sans-serif"; ctx.fillStyle="#e8e2d0";
    ctx.fillText("Compra a la derecha y pulsa Siguiente etapa",W/2,114);
  }
}

// ---------- HUD / guía / tienda ----------
function refreshHUD(){
  document.getElementById("hudStage").textContent=(Math.min(G.stage+1,13))+"/13"+(G.endless?" ∞":"");
  document.getElementById("hudLeft").textContent=G.zombies.filter(z=>!z.dead).length+G.queue.length;
  document.getElementById("hudCash").textContent=G.cash;
  document.getElementById("hudHp").textContent=Math.max(0,Math.ceil(G.hp));
  document.getElementById("hudArmor").textContent=Math.ceil(G.armor);
  document.getElementById("hudLives").textContent=G.lives;
  document.getElementById("btnMilcao").textContent="🥔 MILCAO ×"+G.milcaos;
  const rb=document.getElementById("btnRapid");
  if(rb){
    const canRapid=G.rapidCd<=0&&((G.ally&&G.allyArrived&&G.ally.energy>0)||(G.family&&G.familyArrived&&G.family.energy>0));
    rb.disabled=!canRapid;
    rb.textContent=G.rapidCd>0?("⚡ EN "+Math.ceil(G.rapidCd)+"s"):"⚡ ATAQUE RÁPIDO";
  }
  const w=weaponDef();
  document.getElementById("hudWeapon").textContent=`${w.name} ${G.player.reload>0?"…":G.player.mag+"/"+w.mag}`;
  document.getElementById("hudScore").textContent=G.score;
  document.getElementById("shopCash").textContent="💲 "+G.cash;
  renderStatus(); renderObjectives();
}
function renderStatus(){
  const el=document.getElementById("statusInfo"); if(!el) return;
  const st=STAGES[Math.min(G.stage,STAGES.length-1)];
  const bar=G.barricade?`🪵 Barricada en x=${Math.round(G.barricade.x)} · ${Math.ceil(G.barricade.hp)} HP`:"sin barricada";
  el.innerHTML=
    `🌙 <b>Etapa ${G.stage+1}: ${st.name}</b><br>`+
    `❤️ ${Math.max(0,Math.ceil(G.hp))}/${G.maxHp} · 🕵️ ${G.lives} vidas · 🛡️ ${Math.ceil(G.armor)} · 💲 $${G.cash}<br>`+
    `🔫 ${weaponDef().name} ${G.player.mag}/${weaponDef().mag}${G.player.reload>0?" · recargando…":""} · 🥔 ${G.milcaos} milcaos · 💀 ${G.kills} bajas<br>`+
    `${bar} · ${G.spikes.length} pinchos · ${G.mines.length} minas${G.turret?" · torreta activa":""}<br>`+
    `🪓 ${G.ally?((G.allyArrived?"Pichi Juan + 🐕 en combate":"Pichi Juan en reserva")+" ⚡"+Math.ceil(G.ally.energy??100)):"sin aliado guía"} · 🌾 ${G.family?((G.familyArrived?"familia colona en combate":"colonos en reserva")+" ⚡"+Math.ceil(G.family.energy??100)):"sin colonos"}${G.ghostAllies.length?" · 👻 fantasmas aliados":""}${G.dimension==="upside"?" · 👾 UPSIDE DOWN":G.dimension?" · 🦣 DIMENSIÓN":""}`;
}
function renderObjectives(){
  const objs=[
    {done:G.kills>=1, txt:"🧟 Derriba tu primer zombi"},
    {done:G.stage>=1||G.phase==="shop", txt:"🌙 Supera el Astillero de Melipulli"},
    {done:G.ownedWeapons.size>=2, txt:"🔫 Compra otra arma en la tienda"},
    {done:!!G.barricade||G.stage>=3, txt:"🪵 Levanta una barricada"},
    {done:!!G.ally, txt:"🪓 Pichi Juan y su perro pelean contigo"},
    {done:!!G.family, txt:"🌾 La familia de colonos alemanes te ayuda"},
    {done:G.sanctumDone, txt:"⛪ Pasa por la Catedral: +1 vida"},
    {done:G.stage>=6, txt:"🎧 Llega a la Casa Pauly (etapa 6)"},
    {done:G.rapidUsed>=1, txt:"⚡ Usa un ataque rápido aliado (gasta energía)"},
    {done:G.dimensionDone, txt:"🛸 Sobrevive a la dimensión de mamuts y dinosaurios"},
    {done:G.upsideDone, txt:"👾 Escapa del Upside Down de demonios y murciélagos"},
    {done:G.mibKills>=1, txt:"🕶️ Derriba un Hombre de Negro antes de que te abduzca"},
    {done:G.animitaDone, txt:"🕯️ Pasa por la animita de Fructuoso: +1 vida"},
    {done:G.stage>=12||G.phase==="win", txt:"🏆 Resiste hasta la animita de Bellavista"},
    {done:G.heard.size>=13, txt:"🎧 Escucha las 13 paradas ("+G.heard.size+"/13)"}
  ];
  const wrap=document.getElementById("objectives"); wrap.innerHTML="";
  for(const o of objs){
    const d=document.createElement("div");
    d.style.cssText="font-size:13px;line-height:1.5;padding:3px 0;color:"+(o.done?"#9db98a":"#e3dcc8");
    if(o.done) d.style.textDecoration="line-through";
    d.innerHTML=`<span style="color:${o.done?"#8fae5d":"#e8b64c"};font-weight:800;display:inline-block;width:20px">${o.done?"☑":"☐"}</span>${o.txt}`;
    wrap.appendChild(d);
  }
}
function guideInfo(){
  const st=STAGES[Math.min(G.stage,STAGES.length-1)];
  const left=G.zombies.filter(z=>!z.dead).length+G.queue.length;
  if (!G.started) return {title:"▶ Pulsa JUGAR", text:"Defiende el Astillero de Melipulli: muévete y dispara a los zombis que vienen por la playa.", label:"▶ Jugar ahora", act:()=>document.getElementById("btnStart").click()};
  if (G.phase==="over") return {title:"↺ Reintenta la etapa", text:"No pierdes tu dinero ni tus armas. Pulsa Reintentar y esta vez deja una barricada entre tú y la horda.", label:"Reintentar", act:()=>document.getElementById("btnRetry").click()};
  if (G.phase==="shop") return {title:"🛒 Tienda abierta · Etapa "+(G.stage+1)+" superada", text:"Gasta en armas Y defensa: una barricada compra segundos de fuego. Luego pulsa Siguiente etapa.", label:"Siguiente etapa ➜", act:()=>nextStage()};
  if (G.phase==="win") return {title:"🏆 ¡Puerto Montt amanece!", text:"Pasaste las 13 historias bizarras. Sigue en modo infinito o escucha las paradas que faltan.", label:"🎧 Escuchar parada", act:()=>speakStop(STOPS[G.currentStop])};
  if (G.beamT>0) return {title:"🛸 ¡Abducción en curso!", text:"El rayo violeta te levanta… aguanta, detective.", label:null, act:null};
  if (G.dimension==="upside") return {title:"👾 Upside Down · "+Math.ceil(G.dimTimer)+"s · "+G.dimKills+"/10", text:"Demonios y murciélagos te atacan: acaba con 10 criaturas o sobrevive hasta que el portal se abra. Los murciélagos vuelan sobre la barricada.", label:"🥔 Lanzar milcao", act:()=>throwMilcao()};
  if (G.dimension) return {title:"🦣 Dimensión prehistórica · "+Math.ceil(G.dimTimer)+"s · "+G.dimKills+"/10", text:"Mamuts y dinosaurios: caza 10 criaturas o sobrevive hasta que el portal se abra.", label:"🔪 Machete", act:()=>doKick()};
  if (G.zombies.some(z=>z.type==="mib"&&Math.abs(z.x-G.player.x)<130)) return {title:"🕶️ ¡Hombre de Negro pegado a ti!", text:"No daña, pero si te agarra unos instantes te abduce al Upside Down. Aléjate, usa el machete o lánzale un milcao.", label:"🔪 Machete", act:()=>doKick()};
  if (G.rapidCd<=0&&((G.ally&&G.allyArrived&&G.ally.energy>0)||(G.family&&G.familyArrived&&G.family.energy>0))&&G.zombies.filter(z=>!z.dead&&Math.abs(z.x-G.player.x)<330).length>=4) return {title:"⚡ ¡Ataque rápido disponible!", text:"La multitud está junta: el ataque rápido aliado barre zombis al instante, pero gasta energía de tus aliados (se agota y se retiran a recuperarse).", label:"⚡ Ataque rápido", act:()=>allyRapidAttack()};
  if (G.player.mag<=0&&G.player.reload<=0) return {title:"↻ ¡Recarga ahora!", text:"Te quedaste sin balas. Aléjate de los zombis y pulsa RECARGAR (o R).", label:"↻ Recargar", act:()=>startReload()};
  if (G.hp<=35) return {title:"❤️ Vida baja", text:"Retrocede, usa el machete para abrirte paso (Espacio), recoge pescado o curanto y compra un Botiquín en la tienda.", label:"🔪 Machete", act:()=>doKick()};
  if (left>0) return {title:"🧟 Etapa "+(G.stage+1)+": "+st.name, text:"Quedan "+left+" zombi(s). Dispara al más cercano, machete de cerca y recarga en los huecos."+(G.milcaos>0?" Lanza un milcao (F) a la multitud.":"")+((G.ally&&!G.allyArrived)?" Pichi Juan, su perro negro y los colonos llegarán corriendo cuando más los necesites.":"")+" "+st.intro, label:G.milcaos>0?"🥔 Lanzar milcao":null, act:G.milcaos>0?()=>throwMilcao():null};
  return {title:"🌙 Etapa "+(G.stage+1)+": "+st.name, text:st.intro, label:null, act:null};
}
function renderGuide(){
  const t=document.getElementById("guideTitle"), x=document.getElementById("guideText"), b=document.getElementById("btnGuideAction");
  if(!t||!x||!b) return;
  const g=guideInfo();
  t.textContent=g.title; x.textContent=g.text;
  b.hidden=!g.label; b.textContent=g.label||""; b.onclick=g.act?()=>g.act():null;
}
const SHOP=[
  {id:"escopeta", kind:"weapon", name:"💥 Escopeta", price:450, desc:"5 perdigones. Ideal de cerca."},
  {id:"rifle", kind:"weapon", name:"🎯 Rifle automático", price:850, desc:"Ráfaga para multitudes."},
  {id:"franco", kind:"weapon", name:"🔭 Francotirador", price:1300, desc:"90 de daño. Perfora 2 zombis."},
  {id:"baston", kind:"weapon", name:"🎋 Bastón de coligue", price:350, desc:"Descarga verde que aturde 1 segundo al zombi."},
  {id:"botiquin", kind:"heal", name:"🩹 Botiquín (+60 ❤️)", price:120, desc:"Cura ahora mismo."},
  {id:"milcaos", kind:"milcao", name:"🥔 Pack de milcaos ×3", price:60, desc:"Munición explosiva de papa para la multitud."},
  {id:"chaleco", kind:"armor", name:"🦺 Chaleco reforzado", price:300, desc:"50 de armadura cada noche."},
  {id:"barricada", kind:"barricade", name:"🪵 Colocar barricada", price:250, desc:"Se planta frente a ti y detiene zombis."},
  {id:"reparar", kind:"repair", name:"🔨 Reparar barricada", price:80, desc:"Deja la barricada como nueva."},
  {id:"pinchos", kind:"spikes", name:"📌 Zona de pinchos", price:350, desc:"Daña a quien pise la franja."},
  {id:"mina", kind:"mine", name:"💣 Mina explosiva", price:280, desc:"Estalla al primer zombi cercano."},
  {id:"torreta", kind:"turret", name:"🔫 Torreta automática", price:1200, desc:"Dispara sola al zombi más cercano."}
];
function buyItem(item){
  if (G.cash<item.price){ toast("💲 No te alcanza: sigue bajando zombis para ganar dinero."); blip(200,0.1,"square",0.04); return; }
  if (item.kind==="weapon"&&G.ownedWeapons.has(item.id)){ G.weapon=item.id; G.player.mag=WEAPONS[item.id].mag; G.player.reload=0; toast(`🔁 ${WEAPONS[item.id].name} en mano.`); refreshHUD(); renderShop(); return; }
  if (item.kind==="repair"&&!G.barricade){ toast("🪵 No hay barricada que reparar."); return; }
  if (item.kind==="turret"&&G.turret){ toast("🔫 Ya tienes una torreta activa."); return; }
  G.cash-=item.price;
  const p=G.player;
  if (item.kind==="weapon"){ G.ownedWeapons.add(item.id); G.weapon=item.id; p.mag=WEAPONS[item.id].mag; toast(`🛒 ¡${WEAPONS[item.id].name} comprada! Pulsa 🔁 ARMA para cambiar.`); }
  else if (item.kind==="heal"){ G.hp=Math.min(G.maxHp,G.hp+60); toast("🩹 +60 de vida."); }
  else if (item.kind==="milcao"){ G.milcaos+=3; toast("🥔 ¡+3 milcaos! Lánzalos con el botón MILCAO o la tecla F."); }
  else if (item.kind==="armor"){ G.maxArmor=50; G.armor+=50; toast("🦺 Chaleco equipado: 50 de armadura cada noche."); }
  else if (item.kind==="barricade"){ G.barricade={x:Math.max(60,Math.min(W-60,p.x+p.face*95)),hp:260}; toast("🪵 ¡Barricada plantada! Los zombis se detendrán a romperla."); }
  else if (item.kind==="repair"){ G.barricade.hp=260; toast("🔨 Barricada nueva."); }
  else if (item.kind==="spikes"){
    if (G.spikes.length>=3){ G.cash+=item.price; toast("📌 Máximo 3 zonas de pinchos."); return; }
    G.spikes.push({x:Math.max(80,Math.min(W-80,p.x+p.face*150)),w:130}); toast("📌 Pinchos colocados frente a ti.");
  }
  else if (item.kind==="mine"){ G.mines.push({x:Math.max(60,Math.min(W-60,p.x+p.face*130)),spent:false}); toast("💣 Mina colocada. No pises… bueno, tú no eres zombi."); }
  else if (item.kind==="turret"){ G.turret={x:Math.max(70,Math.min(W-70,p.x+p.face*60)),cd:0}; toast("🔫 ¡Torreta activa! Dispara sola."); }
  blip(880,0.12,"triangle",0.05);
  refreshHUD(); renderShop(); renderGuide();
}
function renderShop(){
  const wrap=document.getElementById("shopList"); if(!wrap) return;
  wrap.innerHTML="";
  for(const item of SHOP){
    const b=document.createElement("button");
    b.className="abtn"+(item.kind==="weapon"&&G.weapon===item.id?" primary":"");
    const owned=item.kind==="weapon"&&G.ownedWeapons.has(item.id);
    b.disabled=G.cash<item.price&&(item.kind!=="weapon"||!owned);
    b.innerHTML=`${item.name} · $${item.price}<span style="display:block;font-size:10.5px;color:#b9c4d4">${owned?"En tu arsenal: pulsa para equiparla. ":item.desc}</span>`;
    b.onclick=()=>buyItem(item);
    wrap.appendChild(b);
  }
  const nb=document.createElement("button");
  nb.className="abtn primary";
  nb.textContent=G.phase==="shop"?`➜ Siguiente etapa: ${STAGES[Math.min(G.stage+1,12)].name}`:"➜ La tienda sigue abierta entre oleadas";
  nb.disabled=G.phase!=="shop";
  nb.onclick=()=>nextStage();
  wrap.appendChild(nb);
}
function nextStage(){
  if (G.phase!=="shop") return;
  if (G.stage>=STAGES.length-1){ G.phase="win"; document.getElementById("ovWin").hidden=false; return; }
  startStage(G.stage+1);
}

// ---------- Audioguía ----------
function setCurrentStop(idx, announce=true){
  const s=STOPS[idx]; if(!s) return;
  const changed=G.currentStop!==idx;
  if (changed&&ttsPlaying) stopSpeech();
  G.currentStop=idx;
  const glyphs=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫","⑬"];
  document.getElementById("stopTitle").textContent=`${glyphs[idx]||(idx+1)} ${s.title}`;
  document.getElementById("stopSub").textContent=s.subtitle+" · "+Math.round(s.durationSeconds/60*10)/10+" min de audio";
  document.getElementById("stopTranscript").textContent=s.transcript;
  document.getElementById("stopTrivia").textContent="💡 "+s.trivia;
  document.getElementById("stopTips").textContent="🥾 "+s.tips;
  const img=document.getElementById("stopImg");
  img.src=s.img; img.alt=s.imgCaption; img.style.display="block";
  img.onerror=()=>{img.style.display="none";};
  document.getElementById("stopBioLink").href=`https://www.inaturalist.org/observations?lat=${s.lat}&lng=${s.lng}&radius=2${s.taxa?`&iconic_taxa=${s.taxa}`:""}`;
  document.getElementById("stopExternalWrap").style.display="none";
  document.getElementById("audioMeta").textContent=`Audio original de la parada · ${s.durationSeconds}s`;
  document.getElementById("btnPlayStop").classList.add("pulse");
  renderStopsChips();
  if (changed&&announce) postMsg("audioguide-stop-enter",{stopId:s.id,order:s.order});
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
stopAudioEl.addEventListener("ended",()=>{ if(currentAudioStop&&audioMode==="mp3") finishUtterance(currentAudioStop,true); });
stopAudioEl.addEventListener("error",()=>{ if(currentAudioStop&&audioMode==="mp3"){ const s=currentAudioStop; audioMode=null; speakStopWithTts(s); } });
function primeSpeech(){
  if (ttsPrimed||!("speechSynthesis" in window)) return;
  try{ const pu=new SpeechSynthesisUtterance(" "); pu.volume=0; pu.rate=2; speechSynthesis.speak(pu); ttsPrimed=true; }catch(e){}
}
function showSpeechFallback(){
  const w=document.getElementById("stopExternalWrap");
  if(w) w.style.display="block";
  toast("🔇 No se pudo reproducir el audio aquí. Ábrelo en la audioguía original 👇");
}
function speakStopWithTts(stop){
  if(!("speechSynthesis" in window)){ toast("Este navegador no tiene síntesis de voz; lee el guión en el panel."); showSpeechFallback(); return; }
  primeSpeech();
  try{ stopAudioEl.pause(); }catch(e){}
  audioMode="tts"; currentAudioStop=stop;
  if (speechSynthesis.speaking||speechSynthesis.pending) speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(stop.transcript);
  u.lang="es-CL";
  const v=pickVoice(); if(v)u.voice=v;
  u.rate=1.02; u.pitch=1.0;
  currentUtter=u; ttsPlaying=true; ttsPaused=false;
  let uStarted=false;
  const t0=Date.now(), prog=document.getElementById("audioProg");
  clearInterval(ttsTimer);
  ttsTimer=setInterval(()=>{ if(ttsPaused)return; prog.style.width=Math.min(100,(Date.now()-t0)/1000/stop.durationSeconds*100)+"%"; },250);
  u.onstart=()=>{uStarted=true;};
  u.onend=()=>{ if(currentUtter===u) finishUtterance(stop,true); };
  u.onerror=(e)=>{ if(currentUtter!==u)return; finishUtterance(stop,false); if(!e||!e.error||(e.error!=="interrupted"&&e.error!=="canceled")) showSpeechFallback(); };
  speechSynthesis.speak(u);
  setAudioUI("playing");
  document.getElementById("audioMeta").textContent=`Voz del dispositivo (respaldo) · ${stop.durationSeconds}s`;
  blip(660,0.1);
  setTimeout(()=>{ if(currentUtter!==u||!ttsPlaying||uStarted)return; if(!speechSynthesis.speaking&&!speechSynthesis.pending){ stopSpeech(); showSpeechFallback(); } },2500);
}
function speakStop(stop){ playStopMp3(stop,stop.audioUrl); }
function playStopMp3(stop,src){
  stopSpeech();
  audioMode="mp3"; currentAudioStop=stop; ttsPlaying=true; ttsPaused=false;
  stopAudioEl.src=src; stopAudioEl.playbackRate=1;
  try{ stopAudioEl.currentTime=0; }catch(e){}
  const prog=document.getElementById("audioProg");
  clearInterval(ttsTimer);
  ttsTimer=setInterval(()=>{
    if(ttsPaused)return;
    const d=stopAudioEl.duration||stop.durationSeconds;
    if(d&&isFinite(d)) prog.style.width=Math.min(100,stopAudioEl.currentTime/d*100)+"%";
  },250);
  setAudioUI("playing");
  document.getElementById("audioMeta").textContent=`Audio original de la parada · ${stop.durationSeconds}s`;
  blip(660,0.1);
  const p=stopAudioEl.play();
  if(p&&p.catch) p.catch(()=>{ if(currentAudioStop===stop&&audioMode==="mp3"){ audioMode=null; speakStopWithTts(stop); } });
}
function finishUtterance(stop,completed){
  clearInterval(ttsTimer); ttsPlaying=false; ttsPaused=false; audioMode=null; currentAudioStop=null;
  document.getElementById("audioProg").style.width=completed?"100%":"0%";
  setAudioUI("idle");
  if(completed&&!G.heard.has(stop.order)){
    G.heard.add(stop.order); addScore(30);
    toast(`🎧 Parada ${stop.order} escuchada · +30 pts`);
    postMsg("audioguide-stop-heard",{stopId:stop.id,order:stop.order,score:G.score});
    renderStopsChips(); refreshHUD();
  }
}
function pauseSpeech(){
  if(!ttsPlaying) return;
  if(audioMode==="mp3"){
    if(stopAudioEl.paused){
      const p=stopAudioEl.play(); if(p&&p.catch)p.catch(()=>{ if(currentAudioStop)speakStopWithTts(currentAudioStop); });
      ttsPaused=false; document.getElementById("btnPauseStop").textContent="⏸ Pausa";
    } else { stopAudioEl.pause(); ttsPaused=true; document.getElementById("btnPauseStop").textContent="▶ Sigue"; }
    return;
  }
  if(ttsPaused){ speechSynthesis.resume(); ttsPaused=false; document.getElementById("btnPauseStop").textContent="⏸ Pausa"; }
  else { speechSynthesis.pause(); ttsPaused=true; document.getElementById("btnPauseStop").textContent="▶ Sigue"; }
}
function stopSpeech(){
  try{ stopAudioEl.pause(); stopAudioEl.currentTime=0; }catch(e){}
  audioMode=null; currentAudioStop=null;
  if(window.speechSynthesis) speechSynthesis.cancel();
  clearInterval(ttsTimer); ttsPlaying=false; ttsPaused=false;
  document.getElementById("audioProg").style.width="0%";
  setAudioUI("idle");
}
function setAudioUI(state){
  document.getElementById("btnPauseStop").disabled=state!=="playing";
  document.getElementById("btnStopStop").disabled=state!=="playing";
  const play=document.getElementById("btnPlayStop");
  play.textContent=state==="playing"?"▶ Escuchar de nuevo":"▶ Escuchar parada";
  if(state==="idle") document.getElementById("btnPauseStop").textContent="⏸ Pausa";
  if(state==="playing") play.classList.remove("pulse");
}

// ---------- Entrada ----------
function clientToWorld(e){
  const r=cv.getBoundingClientRect();
  return { x:(e.clientX-r.left)*W/r.width, y:(e.clientY-r.top)*H/r.height };
}
cv.addEventListener("pointermove",e=>{
  const w=clientToWorld(e); G.mouse.x=w.x; G.mouse.y=w.y;
});
cv.addEventListener("pointerdown",e=>{
  if(e.pointerType==="mouse"&&e.button!==0) return;
  primeSpeech();
  const w=clientToWorld(e); G.mouse.x=w.x; G.mouse.y=w.y; G.mouse.down=true;
  try{ cv.setPointerCapture(e.pointerId); }catch(err){}
});
cv.addEventListener("pointerup",()=>{ G.mouse.down=false; });
cv.addEventListener("pointercancel",()=>{ G.mouse.down=false; });
window.addEventListener("keydown",e=>{
  const tag=(document.activeElement&&document.activeElement.tagName)||"";
  const onButton=tag==="BUTTON"||tag==="A"||tag==="INPUT";
  const k=e.key.toLowerCase();
  if(["arrowleft","arrowright","arrowup","arrowdown"," "].includes(k)&&!onButton) e.preventDefault();
  keys.add(k);
  if(k==="r") startReload();
  if(k==="f") throwMilcao();
  if(k==="q") allyRapidAttack();
  if(k===" "&&!onButton){ if(ttsPlaying) pauseSpeech(); else if(G.started) doKick(); }
  if(k==="p"||k==="escape") togglePause();
});
window.addEventListener("keyup",e=>{ keys.delete(e.key.toLowerCase()); });
// joystick táctil
const joyPad=document.getElementById("joyPad"), joyKnob=document.getElementById("joyKnob");
let joyId=null;
function joyUpdate(e){
  const r=joyPad.getBoundingClientRect();
  const cx=r.left+r.width/2, cy=r.top+r.height/2;
  let dx=e.clientX-cx, dy=e.clientY-cy;
  const max=r.width/2-26;
  const len=Math.hypot(dx,dy)||1;
  if(len>max){ dx*=max/len; dy*=max/len; }
  joyKnob.style.transform=`translate(${dx}px,${dy}px)`;
  G.joy.x=dx/max; G.joy.y=dy/max;
  if(Math.abs(G.joy.x)<0.18) G.joy.x=0;
}
joyPad.addEventListener("pointerdown",e=>{ joyId=e.pointerId; joyPad.setPointerCapture(e.pointerId); joyUpdate(e); primeSpeech(); });
joyPad.addEventListener("pointermove",e=>{ if(e.pointerId===joyId) joyUpdate(e); });
function joyEnd(e){
  if(e.pointerId!==joyId) return;
  joyId=null; G.joy.x=0; G.joy.y=0; joyKnob.style.transform="translate(0px,0px)";
}
joyPad.addEventListener("pointerup",joyEnd);
joyPad.addEventListener("pointercancel",joyEnd);
function holdButton(id,down,up){
  const el=document.getElementById(id);
  el.addEventListener("pointerdown",e=>{ e.preventDefault(); primeSpeech(); down(); });
  el.addEventListener("pointerup",e=>{ e.preventDefault(); if(up)up(); });
  el.addEventListener("pointerleave",()=>{ if(up)up(); });
  el.addEventListener("pointercancel",()=>{ if(up)up(); });
}
holdButton("btnFire",()=>{ G.firingTouch=true; tryShoot(); },()=>{ G.firingTouch=false; });
document.getElementById("btnMelee").addEventListener("click",()=>doKick());
document.getElementById("btnMilcao").addEventListener("click",()=>throwMilcao());
document.getElementById("btnRapid").addEventListener("click",()=>allyRapidAttack());
document.getElementById("btnReload").addEventListener("click",()=>startReload());
document.getElementById("btnWeapon").addEventListener("click",swapWeapon);
function swapWeapon(){
  const owned=[...G.ownedWeapons];
  if(owned.length<2){ toast("🔫 Compra otra arma en la tienda entre oleadas."); return; }
  const i=owned.indexOf(G.weapon);
  G.weapon=owned[(i+1)%owned.length];
  G.player.mag=WEAPONS[G.weapon].mag; G.player.reload=0;
  toast(`🔁 ${WEAPONS[G.weapon].name} en mano.`);
  refreshHUD();
}
function togglePause(){
  if(!G.started) return;
  G.paused=!G.paused;
  document.getElementById("btnPause").textContent=G.paused?"▶":"⏸";
  toast(G.paused?"⏸ Pausa":"▶ ¡A seguir!");
}
document.getElementById("btnPause").addEventListener("click",togglePause);
document.getElementById("btnSound").addEventListener("click",function(){ G.sound=!G.sound; this.textContent=G.sound?"🔊":"🔇"; if(!G.sound)stopSpeech(); });
document.getElementById("btnRestart").addEventListener("click",()=>location.reload());
document.getElementById("btnPlayStop").addEventListener("click",()=>speakStop(STOPS[G.currentStop]));
document.getElementById("btnPauseStop").addEventListener("click",pauseSpeech);
document.getElementById("btnStopStop").addEventListener("click",stopSpeech);
document.getElementById("btnNextStage").addEventListener("click",nextStage);
document.getElementById("btnRetry").addEventListener("click",()=>{ G.hp=G.maxHp; if(G.maxArmor>0)G.armor=G.maxArmor; startStage(G.stage); });
document.getElementById("btnRestartOver").addEventListener("click",()=>location.reload());
document.getElementById("btnPlayAgain").addEventListener("click",()=>location.reload());
document.getElementById("btnKeepPlaying").addEventListener("click",()=>{
  document.getElementById("ovWin").hidden=true;
  G.endless=1; G.wave=1; G.phase="endless";
  G.queue=buildQueue(STAGES.length-1); G.zombies=[]; G.bullets=[]; G.spawnT=1;
  G.hp=G.maxHp; if(G.maxArmor>0)G.armor=G.maxArmor;
  toast("♾️ Modo infinito: la animita amanece una y otra vez…");
  refreshHUD(); renderGuide();
});
document.getElementById("btnStart").addEventListener("click",()=>{
  G.started=true;
  primeSpeech();
  try{ audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)(); if(audioCtx.state==="suspended")audioCtx.resume(); }catch(e){}
  startStage(0);
  cv.focus({preventScroll:true});
});
if (new URLSearchParams(location.search).get("embed")==="1") document.body.classList.add("embed");

// ---------- Bucle y arranque ----------
function step(ts){
  const dt=Math.min(0.033,1/60);
  update(dt);
  render();
  requestAnimationFrame(step);
}
renderStopsChips();
renderObjectives();
renderShop();
refreshHUD();
setCurrentStop(0,false);
document.getElementById("btnPlayStop").classList.remove("pulse");
requestAnimationFrame(step);
