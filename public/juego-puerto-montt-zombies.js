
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
  boss:{name:"Ánima en pena", emoji:"🧌", hp:680, speed:17, dmg:24, reward:320, scale:1.72}
};
const STAGES=[
  {name:"Astillero de Melipulli", intro:"1853: la bahía fundacional. Zombis con ropa de obreros llegan por la playa.", sky:["#2c4a63","#7fb0c9"], far:"#3d5a6b", ground:"#4a463c", accent:"#c9a86a", prop:"⛵", sea:true, mix:{walker:8}},
  {name:"Monumento a la Colonización", intro:"El bronce despierta: leñadores veloces recuerdan a Pichi Juan y su hacha.", sky:["#3a3f52","#b08d57"], far:"#4c4438", ground:"#55504a", accent:"#d8b36a", prop:"🪓", sea:false, mix:{walker:9,runner:4}},
  {name:"Gobernación y sombras", intro:"Siluetas entre los aleros: algunos fantasmas se escurren entre los disparos.", sky:["#232733","#4b5563"], far:"#2e3542", ground:"#3f4448", accent:"#9db1c9", prop:"🏛️", sea:false, mix:{walker:10,runner:4,ghost:2}},
  {name:"Plaza aeterna transitus", intro:"Una plaza que siempre cambia: la horda entra remodelando desde ambos lados.", sky:["#35445e","#8aa3b8"], far:"#43536b", ground:"#46524a", accent:"#c9d6c0", prop:"⛲", sea:false, mix:{walker:11,runner:5,brute:1}},
  {name:"La Catedral y los exorcismos", intro:"¡Endemoniados! Si te muerden, tu puntería se nubla unos segundos.", sky:["#1e2438","#5b4a68"], far:"#33283f", ground:"#3d3a44", accent:"#e8d9a0", prop:"⛪", sea:false, mix:{walker:10,possessed:3,runner:4}},
  {name:"Los fantasmas de Casa Pauly", intro:"La novia fantasma cruza el salón al piano: fantasmas rápidos y escurridizos.", sky:["#241f2e","#6b5468"], far:"#3a2c3f", ground:"#3a3340", accent:"#d9b8d0", prop:"🎹", sea:false, mix:{walker:9,ghost:5,runner:4}},
  {name:"El muelle que mira al Sur", intro:"Desde el Seno de Reloncaví suben ahogados lentos y duros, como bosques sumergidos.", sky:["#274b63","#79a8c8"], far:"#3c647e", ground:"#4c4a3e", accent:"#9fd0e8", prop:"🌊", sea:true, mix:{walker:10,brute:3,runner:2}},
  {name:"Sentados frente al mar", intro:"Los pololos kitsch cobran vida: vienen en parejas pegajosas y correosas.", sky:["#3a5a74","#d9a05b"], far:"#5d4c3c", ground:"#55483a", accent:"#ffd9a0", prop:"🪑", sea:true, mix:{walker:13,runner:6}},
  {name:"Edificios fantasma", intro:"Entre ruinas de la antigua estación, topógrafos fantasma aparecen sin avisar.", sky:["#2e2a3a","#77617e"], far:"#453a52", ground:"#413c48", accent:"#c9b8e8", prop:"🎭", sea:false, mix:{walker:10,ghost:6,runner:5}},
  {name:"El nombre secreto: Cayenel", intro:"Calles que cambian de nombre: la horda sale por ambos lados de Antonio Varas.", sky:["#1f2733","#55606e"], far:"#2e3947", ground:"#39414b", accent:"#a8c0d8", prop:"🚏", sea:false, mix:{walker:12,runner:8,ghost:3}},
  {name:"La Intendencia y la morgue", intro:"Siluetas del exhospital: de noche, los brutos avanzan sin prisa y sin miedo. Una pausa de respeto: aquí se recuerda a los muertos de la ciudad.", sky:["#20242c","#4a5058"], far:"#2c313a", ground:"#3a3f47", accent:"#cfd8e0", prop:"🕯️", sea:false, mix:{walker:11,brute:4,possessed:3,ghost:3}},
  {name:"Pelluco: la luz violácea", intro:"31 de julio de 1965: la luz palpitante acelera a los zombis abducidos.", sky:["#171126","#4b2a63"], far:"#2c1c40", ground:"#332a38", accent:"#c99df0", prop:"🛸", sea:true, mix:{walker:12,runner:8,possessed:4,ghost:4}},
  {name:"La animita de Bellavista", intro:"Fructuoso Soto y las velas de las ánimas: la noche final, con el Ánima en pena.", sky:["#2a2118","#7a5a34"], far:"#453322", ground:"#4a3a26", accent:"#ffd97a", prop:"🕯️", sea:false, mix:{walker:14,runner:8,brute:4,ghost:4,possessed:4}, boss:true}
];
const WEAPONS={
  pistola:{name:"Pistola", emoji:"🔫", dmg:17, rate:3.2, mag:8, reload:0.9, spread:0.02, pellets:1, speed:620, price:0, desc:"Tu arma inicial. Equilibrada."},
  escopeta:{name:"Escopeta", emoji:"💥", dmg:12, rate:1.15, mag:5, reload:1.4, spread:0.17, pellets:5, speed:560, price:450, desc:"Cinco perdigones: devastadora de cerca."},
  rifle:{name:"Rifle automático", emoji:"🎯", dmg:11, rate:7, mag:24, reload:1.3, spread:0.05, pellets:1, speed:760, price:850, desc:"Ráfaga constante para las multitudes."},
  franco:{name:"Francotirador", emoji:"🔭", dmg:90, rate:0.9, mag:4, reload:1.8, spread:0.004, pellets:1, speed:1100, price:1300, desc:"Un tiro, una baja. Perfora hasta 2 zombis."}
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
  player:{x:190,y:GROUND_Y,vx:0,face:1,cool:0,reload:0,mag:8,meleeCd:0},
  weapon:"pistola", ownedWeapons:new Set(["pistola"]),
  zombies:[], bullets:[], particles:[], queue:[], spawnT:0,
  barricade:null, spikes:[], mines:[], turret:null,
  mouse:{x:700,y:GROUND_Y-60,down:false}, joy:{x:0,y:0}, firingTouch:false,
  stun:0, flash:0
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
  G.zombies=[]; G.bullets=[]; G.particles=[];
  G.spawnT=0.8;
  G.player.x=190; G.player.y=GROUND_Y; G.player.face=1; G.player.reload=0;
  G.player.mag=WEAPONS[G.weapon].mag;
  if (G.maxArmor>0) G.armor=G.maxArmor;
  G.stun=0;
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
    type, x: fromLeft? -30 : W+30, y:GROUND_Y,
    hp:def.hp*scaleHp, maxHp:def.hp*scaleHp,
    speed:def.speed*(0.9+Math.random()*0.25),
    dmg:def.dmg, reward:def.reward, scale:def.scale, emoji:def.emoji,
    atkCd:0, hitFlash:0, wobble:Math.random()*6.28, side:fromLeft?-1:1
  };
  G.zombies.push(z);
}
function stageCleared(){
  const bonus=150+G.stage*30;
  addCash(bonus);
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
  const sx=p.x+p.face*22, sy=p.y-52;
  const baseAng=Math.atan2(ay-sy,ax-sx);
  for(let i=0;i<w.pellets;i++){
    const ang=baseAng+(Math.random()-0.5)*2*w.spread;
    G.bullets.push({x:sx,y:sy,vx:Math.cos(ang)*w.speed,vy:Math.sin(ang)*w.speed,dmg:w.dmg,pierce:w.id==="franco"?2:0,life:1.4});
  }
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
  p.meleeCd=0.9;
  blip(240,0.09,"triangle",0.05);
  for (const z of G.zombies){
    const dx=z.x-p.x;
    if (Math.sign(dx)===p.face&&Math.abs(dx)<86&&Math.abs(z.y-p.y)<50){
      damageZombie(z,14,dx>0?1:-1);
    }
  }
}
function damageZombie(z,dmg,knockDir=0){
  z.hp-=dmg; z.hitFlash=0.12;
  if (knockDir) z.x+=knockDir*10;
  burst(z.x,z.y-40*z.scale,"#7da05a",4);
  if (z.hp<=0&&!z.dead){
    z.dead=true;
    G.kills++; addCash(z.reward); addScore(z.type==="boss"?200:10);
    burst(z.x,z.y-40*z.scale,"#a8d08a",10);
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
  if (G.hp<=0){ G.hp=0; gameOver(); }
  refreshHUD();
}
function update(dt){
  if (!G.started||G.paused) return;
  if (G.phase!=="wave"&&G.phase!=="endless") { updateParticles(dt); return; }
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
  if (p.cool>0)p.cool-=dt;
  if (p.meleeCd>0)p.meleeCd-=dt;
  if (p.reload>0){ p.reload-=dt; if(p.reload<=0){ p.mag=w.mag; refreshHUD(); } }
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
        if (b.pierce>0){ b.pierce--; } else { b.life=0; }
        break;
      }
    }
  }
  G.bullets=G.bullets.filter(b=>b.life>0&&b.x>-40&&b.x<W+40&&b.y>-40&&b.y<H+40);
  // pinchos y minas
  for (const z of G.zombies){
    if (z.dead) continue;
    for (const s of G.spikes){
      if (Math.abs(z.x-s.x)<s.w/2) damageZombie(z,16*dt,0);
    }
    for (const m of G.mines){
      if (!m.spent&&Math.hypot(z.x-m.x,z.y-GROUND_Y)<44){
        m.spent=true;
        burst(m.x,GROUND_Y-16,"#ffb84d",20); blip(90,0.3,"sawtooth",0.08);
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
  // zombis
  const bar=G.barricade;
  for (const z of G.zombies){
    if (z.dead) continue;
    z.wobble+=dt*4; z.hitFlash=Math.max(0,(z.hitFlash||0)-dt);
    const targetX=p.x;
    const toPlayer=targetX-z.x;
    const blockedByBar=bar&&bar.hp>0&&Math.sign(bar.x-z.x)===Math.sign(toPlayer)&&Math.abs(bar.x-z.x)<38;
    if (blockedByBar){
      bar.hp-=z.dmg*dt*1.6;
      if (bar.hp<=0){ bar.hp=0; G.barricade=null; toast("🪵 ¡La barricada cayó! Los zombis avanzan."); blip(120,0.25,"sawtooth",0.06); }
    } else if (Math.abs(toPlayer)<36*z.scale){
      z.atkCd-=dt;
      if (z.atkCd<=0){ zombieHitPlayer(z); z.atkCd=0.9; if(G.phase==="over") return; }
    } else {
      z.x+=Math.sign(toPlayer)*z.speed*dt;
    }
  }
  G.zombies=G.zombies.filter(z=>!z.dead);
  updateParticles(dt);
  if (G.flash>0)G.flash-=dt;
  // fin de oleada
  if (!G.queue.length&&!G.zombies.length&&G.phase==="wave") stageCleared();
  else if (!G.queue.length&&!G.zombies.length&&G.phase==="endless"){ G.queue=buildQueue(STAGES.length-1); G.wave++; toast(`🌙 Oleada infinita ${G.wave}`); }
  refreshHUD();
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
function drawBackground(){
  const st=STAGES[Math.min(G.stage,STAGES.length-1)];
  const grad=ctx.createLinearGradient(0,0,0,GROUND_Y);
  grad.addColorStop(0,st.sky[0]); grad.addColorStop(1,st.sky[1]);
  ctx.fillStyle=grad; ctx.fillRect(0,0,W,GROUND_Y);
  // luna / luz violácea de Pelluco / sol bajo
  ctx.save();
  if (G.stage===11){
    ctx.fillStyle="rgba(201,157,240,.9)"; ctx.beginPath(); ctx.arc(760,86,44,0,6.29); ctx.fill();
    ctx.fillStyle="rgba(201,157,240,.22)"; ctx.beginPath(); ctx.arc(760,86,86+10*Math.sin(Date.now()/400),0,6.29); ctx.fill();
  } else {
    ctx.fillStyle="rgba(255,244,200,.92)"; ctx.beginPath(); ctx.arc(812,74,34,0,6.29); ctx.fill();
  }
  ctx.restore();
  // volcán Osorno al fondo (hacia el oriente)
  ctx.fillStyle="rgba(40,52,66,.85)";
  ctx.beginPath(); ctx.moveTo(690,GROUND_Y-118); ctx.lineTo(770,GROUND_Y-238); ctx.lineTo(850,GROUND_Y-118); ctx.closePath(); ctx.fill();
  ctx.fillStyle="rgba(240,246,250,.9)";
  ctx.beginPath(); ctx.moveTo(752,GROUND_Y-205); ctx.lineTo(770,GROUND_Y-238); ctx.lineTo(788,GROUND_Y-205); ctx.lineTo(778,GROUND_Y-196); ctx.lineTo(770,GROUND_Y-204); ctx.lineTo(762,GROUND_Y-196); ctx.closePath(); ctx.fill();
  // mar / seno a la derecha en etapas costeras
  if (st.sea){
    ctx.fillStyle="#1d4e63"; ctx.fillRect(620,GROUND_Y-96,W-620,96);
    ctx.strokeStyle="rgba(190,230,250,.45)"; ctx.lineWidth=2;
    for(let i=0;i<5;i++){ const y=GROUND_Y-78+i*16; ctx.beginPath(); ctx.moveTo(632+((Date.now()/40+i*40)%30),y); ctx.lineTo(W-14,y); ctx.stroke(); }
  }
  // skyline de Puerto Montt según etapa
  const rng=seededRand(100+G.stage*17);
  ctx.fillStyle=st.far;
  let bx=-10;
  while(bx<W){
    const bw=44+rng()*70, bh=54+rng()*150;
    ctx.fillRect(bx,GROUND_Y-bh,bw,bh);
    if (rng()>0.6){ ctx.fillRect(bx+bw*0.3,GROUND_Y-bh-16,bw*0.4,16); }
    bx+=bw+4+rng()*18;
  }
  // lluvia sureña
  ctx.strokeStyle="rgba(190,215,245,.28)"; ctx.lineWidth=1.4;
  ctx.beginPath();
  const t=Date.now()/28;
  for(let i=0;i<70;i++){
    const x=(i*137+t*7)%W, y=(i*89+t*13)%GROUND_Y;
    ctx.moveTo(x,y); ctx.lineTo(x-4,y+13);
  }
  ctx.stroke();
  // suelo
  ctx.fillStyle=st.ground; ctx.fillRect(0,GROUND_Y,W,H-GROUND_Y);
  ctx.fillStyle="rgba(255,255,255,.08)"; ctx.fillRect(0,GROUND_Y,W,3);
  // props de la parada
  ctx.save();
  ctx.font="46px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillText(st.prop,884,150);
  ctx.font="bold 15px sans-serif"; ctx.fillStyle=st.accent;
  ctx.fillText(st.name.toUpperCase(),884,196);
  ctx.restore();
  if (G.stage===2||G.stage===9){ // niebla de sombras/Cayenel
    ctx.fillStyle="rgba(180,195,215,.14)"; ctx.fillRect(0,GROUND_Y-150,W,150);
  }
}
function drawEntities(){
  const st=STAGES[Math.min(G.stage,STAGES.length-1)];
  // pinchos
  for(const s of G.spikes){
    ctx.fillStyle="#8a8f96";
    for(let x=s.x-s.w/2;x<s.x+s.w/2;x+=14){ ctx.beginPath(); ctx.moveTo(x,GROUND_Y+16); ctx.lineTo(x+7,GROUND_Y-16); ctx.lineTo(x+14,GROUND_Y+16); ctx.fill(); }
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
    ctx.fillStyle="#8a6a45"; ctx.fillRect(-42,-44,84,12); ctx.fillRect(-42,-8,84,12);
    ctx.font="bold 11px sans-serif"; ctx.textAlign="center"; ctx.fillStyle="#ffe9a8";
    ctx.fillText(`🪵 ${Math.ceil(b.hp)}`,0,-58);
    ctx.restore();
  }
  // torreta
  if (G.turret){
    ctx.save(); ctx.translate(G.turret.x,GROUND_Y);
    ctx.font="34px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText("🔫",0,-52);
    ctx.font="bold 11px sans-serif"; ctx.fillStyle="#ffe9a8"; ctx.fillText("TORRETA",0,-82);
    ctx.restore();
  }
  // zombis
  for(const z of G.zombies){
    if (z.dead) continue;
    const bobY=Math.sin(z.wobble)*3;
    ctx.save(); ctx.translate(z.x,z.y-40*z.scale+bobY);
    if (z.type==="ghost") ctx.globalAlpha=0.78;
    if (z.hitFlash>0) ctx.filter="brightness(1.8) sepia(1) hue-rotate(-30deg)";
    ctx.font=`${44*z.scale}px serif`; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText(z.emoji,0,0);
    ctx.restore();
    ctx.filter="none";
    const bw=42*z.scale;
    ctx.fillStyle="rgba(0,0,0,.55)"; ctx.fillRect(z.x-bw/2,z.y-84*z.scale-bobY,bw,6);
    ctx.fillStyle=z.hp/z.maxHp>0.35?"#8fae5d":"#d94f3d";
    ctx.fillRect(z.x-bw/2,z.y-84*z.scale-bobY,bw*Math.max(0,z.hp/z.maxHp),6);
  }
  // jugador
  const p=G.player;
  ctx.save(); ctx.translate(p.x,p.y);
  if (G.flash>0){ ctx.fillStyle="rgba(217,79,61,.35)"; ctx.beginPath(); ctx.arc(0,-46,42,0,6.29); ctx.fill(); }
  ctx.font="46px serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillText(p.face>0?"🧍‍♂️":"🧍",0,-46);
  ctx.strokeStyle="#ffe9a8"; ctx.lineWidth=3;
  ctx.beginPath(); ctx.moveTo(p.face*10,-52); ctx.lineTo(p.face*38,-52); ctx.stroke();
  ctx.fillStyle="#0b0d12";
  ctx.beginPath(); ctx.arc(p.x,p.y+4,16,0,6.29); ctx.fill();
  ctx.fillStyle="#ffe9a8"; ctx.font="bold 12px sans-serif";
  ctx.fillText(WEAPONS[G.weapon].emoji.replace("🔫","").replace("💥","").replace("🎯","").replace("🔭","")||"•",0,-92);
  ctx.restore();
  // balas
  ctx.fillStyle="#ffd97a";
  for(const b of G.bullets){ ctx.beginPath(); ctx.arc(b.x,b.y,3.4,0,6.29); ctx.fill(); }
  // partículas
  for(const pt of G.particles){ ctx.globalAlpha=Math.max(0,pt.life*2); ctx.fillStyle=pt.color; ctx.beginPath(); ctx.arc(pt.x,pt.y,pt.r,0,6.29); ctx.fill(); }
  ctx.globalAlpha=1;
  // viñeta de aturdimiento
  if (G.stun>0){ ctx.fillStyle="rgba(120,80,200,.18)"; ctx.fillRect(0,0,W,H); }
}
function render(){
  ctx.clearRect(0,0,W,H);
  drawBackground();
  drawEntities();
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
    `❤️ ${Math.max(0,Math.ceil(G.hp))}/${G.maxHp} · 🛡️ ${Math.ceil(G.armor)} · 💲 $${G.cash}<br>`+
    `🔫 ${weaponDef().name} ${G.player.mag}/${weaponDef().mag}${G.player.reload>0?" · recargando…":""} · 💀 ${G.kills} bajas<br>`+
    `${bar} · ${G.spikes.length} pinchos · ${G.mines.length} minas${G.turret?" · torreta activa":""}`;
}
function renderObjectives(){
  const objs=[
    {done:G.kills>=1, txt:"🧟 Derriba tu primer zombi"},
    {done:G.stage>=1||G.phase==="shop", txt:"🌙 Supera el Astillero de Melipulli"},
    {done:G.ownedWeapons.size>=2, txt:"🔫 Compra otra arma en la tienda"},
    {done:!!G.barricade||G.stage>=3, txt:"🪵 Levanta una barricada"},
    {done:G.stage>=6, txt:"🎧 Llega a la Casa Pauly (etapa 6)"},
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
  if (G.player.mag<=0&&G.player.reload<=0) return {title:"↻ ¡Recarga ahora!", text:"Te quedaste sin balas. Aléjate de los zombis y pulsa RECARGAR (o R).", label:"↻ Recargar", act:()=>startReload()};
  if (G.hp<=35) return {title:"❤️ Vida baja", text:"Retrocede, patea para alejar a los zombis (Espacio) y compra un Botiquín en la tienda cuando amanezca.", label:"🦵 Patear", act:()=>doKick()};
  if (left>0) return {title:"🧟 Etapa "+(G.stage+1)+": "+st.name, text:"Quedan "+left+" zombi(s). Dispara al más cercano, no dejes que te rodeen y recarga en los huecos. "+st.intro, label:null, act:null};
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
  {id:"botiquin", kind:"heal", name:"🩹 Botiquín (+60 ❤️)", price:120, desc:"Cura ahora mismo."},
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
