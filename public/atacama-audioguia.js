
const STOPS = {
  "_meta": {
    "tourId": "tour-san-pedro-atacama",
    "tourUrl": "https://www.interpretaciondelpatrimonio.cl/tour/tour-san-pedro-atacama",
    "title": "San Pedro de Atacama: 10 atractivos, dos huellas del tiempo",
    "interpretiveTheme": "El agua que se fue, la piedra que quedó y la gente que aprendió a leerla",
    "purpose": "Reemplaza/actualiza el arreglo stops del tour con 10 atractivos principales, coordenadas verificadas y clasificación patrimonial explícita en cuatro tipos.",
    "taxonomy": {
      "atractivo": "Hito paisajístico o mirador turístico: su valor principal es la experiencia del paisaje y la luz (puede apoyarse en un sustrato geológico).",
      "geologico": "Proceso natural de la Tierra: evaporitas, sal, viento, tectónica o vulcanismo (escala de millones de años).",
      "arqueologico": "Obra, resto o colección humana: arquitectura, fortalezas, aldeas, objetos (escala de siglos o miles de años).",
      "ambos": "Ambos (Cultural): el sustrato geológico y la huella humana son inseparables y se leen juntos en un mismo lugar."
    },
    "originReference": "Plaza de San Pedro de Atacama (-22.911057, -68.200139), iglesia: -22.910996, -68.200511 (OSM way/131492330). Distancias y rumbos son líneales (haversina), no distancias viales.",
    "coordSources": "OpenStreetMap / Nominatim y Overpass (dic. 2026); Municipalidad de San Pedro de Atacama, Manual para Guías Turísticos 2026 (Yerbas Buenas); bundle oficial main-gg3li5on.js (paradas 1–3).",
    "corrections": [
      "stop-spa-2: la coordenada publicada (-22.90861, -68.21806) cae junto a la Ruta 23-CH, a ~10 km del mirador real de Las Tres Marías (-22.919422, -68.319010).",
      "stop-spa-3: la coordenada publicada (-22.8975, -68.24444) no coincide con la Duna Mayor; el punto OSM «Duna Mayor I» es -22.948830, -68.298075.",
      "stop-spa-9: Valle del Arcoíris (-22.671856, -68.265222) y Petroglifos de Yerbas Buenas (-22.676655, -68.235773) están a 3,07 km de distancia; se entregan ambos puntos.",
      "stop-spa-10: la coordenada previa (-22.9120, -68.1890) era un punto urbano sin vista despejada; se entrega un mirador en el borde oriente del pueblo y, por separado, la cumbre del Licancabur."
    ],
    "imagePolicy": "Imágenes de Wikimedia Commons (verificar licencia y autor antes de uso comercial). Pendiente: fotografía propia del Museo R.P. Gustavo Le Paige.",
    "schemaNote": "Conservar 'documents': [] y 'socialLinks': {} en cada parada: la vista de detalle del sitio ejecuta i.documents.length sin protección.",
    "interactiveFile": "audioguia-atacama-10-atractivos.html"
  },
  "stops": [
    {
      "id": "stop-spa-1",
      "order": 1,
      "title": "Pueblo de San Pedro e Iglesia de San Pedro",
      "subtitle": "Adobe, algarrobo y cardón: la primera huella humana del oasis",
      "heritageType": "arqueologico",
      "heritageLabel": "Arqueológico",
      "secondaryLayer": "Capa natural: adobe, madera de algarrobo y cardón del oasis",
      "category": "church",
      "interpretiveAxis": "arqueologia / arquitectura historica",
      "timeScale": "Siglos (iglesia del siglo XVII; oasis habitado por milenios)",
      "location": {
        "lat": -22.910996,
        "lng": -68.200511,
        "address": "Plaza de San Pedro de Atacama, frente a la Iglesia de San Pedro, Antofagasta",
        "referencePoint": "Plaza de San Pedro (-22.911057, -68.200139)",
        "distanceFromPlazaKm": 0.0,
        "bearingFromPlazaDeg": 0,
        "howToGetThere": "Centro del pueblo; desde la terminal de buses o la Ruta 23-CH, caminar hacia la plaza principal.",
        "exactStandingPoint": "Frente a la fachada de la Iglesia de San Pedro, en el borde sur de la plaza, a 2408 msnm.",
        "activationRadiusMeters": 30,
        "coordSource": "OSM way/131492330 (Iglesia San Pedro); plaza OSM way/30660674"
      },
      "narrativeText": "Empezamos donde el desierto se vuelve pueblo. La Iglesia de San Pedro, Monumento Histórico Nacional del siglo XVII, está levantada con adobe encalado de muros gruesos, vigas de algarrobo y madera de cardón —un cactus— amarradas con cuero. Nada de eso es casual: en un lugar con lluvias escasas y amplitudes térmicas extremas, esos materiales locales resisten siglos de sequedad. Aquí se lee la primera regla de este tour: la naturaleza entrega el barro, la fibra y la madera; la cultura decide cómo ordenarlos en una plaza, una nave y un campanil. El oasis que rodea la iglesia también es obra de personas: acequias, huertos y casas que transformaron el agua subterránea en vida durante milenios.",
      "audio": {
        "type": "ai_generated",
        "durationSeconds": 140,
        "voiceName": "Zephyr",
        "transcript": "Respira el aire seco del desierto de Atacama. Estás a 2400 metros de altitud sobre el nivel del mar, en la plaza de San Pedro. Frente a ti, la iglesia del siglo XVII tiene muros de adobe encalado de más de un metro de espesor, vigas de algarrobo y madera de cardón, un cactus, amarradas con cuero. Fíjate en ese detalle: el barro, la fibra y la madera son del desierto; la decisión de levantar con ellos una nave y una plaza es humana. Esa es la primera huella de las dos que vamos a seguir durante este recorrido: la geología pone los materiales, la arqueología y la historia les dan forma."
      },
      "images": [
        { "id": "img-spa-iglesia", "url": "https://upload.wikimedia.org/wikipedia/commons/2/20/Iglesia_de_San_Pedro_de_Atacama_01.JPG", "caption": "Muros blancos de adobe y campanil de la Iglesia de San Pedro de Atacama", "isPrimary": true }
      ],
      "evidence": { "level": "A — Monumento Histórico Nacional", "sources": ["Consejo de Monumentos Nacionales — Iglesia de San Pedro de Atacama", "OSM way/131492330"] },
      "tips": "Hidratación y protección solar desde el primer minuto. Observa el espesor de los muros y las amarras de la techumbre antes de salir hacia el Valle de la Luna.",
      "trivia": "¿Sabías que la madera de cardón proviene de un cactus columnar? Su resistencia a la sequedad la convirtió en techumbre de iglesias y viviendas del oasis.",
      "interactive": {
        "prompt": "¿Cómo clasificas la Iglesia de San Pedro en este tour?",
        "options": ["Atractivo", "Geológico", "Arqueológico", "Ambos (Cultural)"],
        "correct": "arqueologico",
        "explanation": "Es patrimonio construido por personas (arqueológico / histórico), aunque sus materiales —adobe, algarrobo y cardón— vienen de la naturaleza."
      },
      "documents": [],
      "socialLinks": {},
      "estimatedStayMinutes": 20
    },
    {
      "id": "stop-spa-2",
      "order": 2,
      "title": "Las Tres Marías y la Cordillera de la Sal",
      "subtitle": "Tres columnas de halita esculpidas por el viento",
      "heritageType": "geologico",
      "heritageLabel": "Geológico",
      "secondaryLayer": "Capa cultural: la sal de esta cordillera fue recolectada y comerciada durante siglos",
      "category": "nature",
      "interpretiveAxis": "geologia",
      "timeScale": "Millones de años (Cenozoico) + erosión actual",
      "location": {
        "lat": -22.919422,
        "lng": -68.319010,
        "address": "Mirador Las Tres Marías, Ruta Valle de la Luna, San Pedro de Atacama",
        "referencePoint": "Plaza de San Pedro (-22.911057, -68.200139)",
        "distanceFromPlazaKm": 12.21,
        "bearingFromPlazaDeg": 265.6,
        "howToGetThere": "Desde San Pedro por Ruta 23-CH hacia Calama ~8 km, desvío a la Ruta B-355 al Valle de la Luna; continuar hasta el sector Las Tres Marías (mirador OSM).",
        "exactStandingPoint": "Mirador señalizado de Las Tres Marías, sobre el borde de la Cordillera de la Sal; no descender hacia las columnas.",
        "activationRadiusMeters": 50,
        "coordSource": "OSM node/2332422795 (viewpoint «Las tres Marías»). Corrige el punto publicado en el sitio (-22.90861, -68.21806)."
      },
      "narrativeText": "Las Tres Marías no son esculturas de piedra: son sal. La Cordillera de la Sal nació como el fondo de antiguas cuencas cerradas donde el agua se evaporó y dejó capas de halita y yeso; después, la tectónica levantó, dobló y fracturó esos estratos hasta ponerlos a la vista. El viento, ayudado por la poca humedad que disuelve la sal, recorta las tres siluetas que se recortan contra el cielo. Los tonos rojos y ocres no son pintura: son óxidos de hierro que tiñeron los sedimentos. Aunque los atacameños y luego los minerales extrajeron sal de estas tierras, lo que tienes delante es ante todo una forma de la Tierra, no una obra humana.",
      "audio": {
        "type": "ai_generated",
        "durationSeconds": 145,
        "voiceName": "Zephyr",
        "transcript": "Acércate al mirador y mira bien: esas tres figuras no son estatuas ni rocas comunes, son sal. Se llaman Las Tres Marías y pertenecen a la Cordillera de la Sal. Millones de años atrás, el agua de cuencas cerradas se evaporó y dejó depositos de halita y yeso. Luego la corteza terrestre los levantó y los quebró, y el viento —con ayuda de la escasa humedad que disuelve la sal— fue tallando estas columnas. Los colores rojizos vienen de óxidos de hierro. Nota el crujido bajo tus pasos: estás caminando sobre evaporitas antiguas. La sal fue también un bien intercambiado por siglos, pero las Tres Marías que ves son geología pura: el tiempo de la Tierra trabajando sin manos humanas."
      },
      "images": [
        { "id": "img-spa-tresmarias", "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Valle%20de%20la%20Luna%2002.JPG?width=1280", "caption": "Formaciones de sal de la Cordillera de la Sal en el sector de Las Tres Marías", "isPrimary": true }
      ],
      "evidence": { "level": "A — Geología de evaporitas (SERNAGEOMIN)", "sources": ["SERNAGEOMIN — Geología del Desierto de Atacama y Cordillera de la Sal", "OSM node/2332422795"] },
      "tips": "Camina solo por los senderos demarcados: la sal es blanda y una huella fuera de camino puede durar décadas.",
      "trivia": "¿Sabías que la sal de esta cordillera se explotó desde épocas prehispánicas y abasteció a los centros mineros del altiplano? Naturaleza y comercio se cruzaron aquí, pero las figuras son obra del viento.",
      "interactive": {
        "prompt": "Las Tres Marías son…",
        "options": ["Atractivo", "Geológico", "Arqueológico", "Ambos (Cultural)"],
        "correct": "geologico",
        "explanation": "Su forma es obra de la evaporación, la tectónica y la erosión eólica: Geológico, con una capa cultural posterior de extracción de sal."
      },
      "documents": [],
      "socialLinks": {},
      "estimatedStayMinutes": 20
    },
    {
      "id": "stop-spa-3",
      "order": 3,
      "title": "Duna Mayor y Mirador del Valle de la Luna",
      "subtitle": "El atardecer más famoso del desierto y la luz que cambia cada estrato",
      "heritageType": "atractivo",
      "heritageLabel": "Atractivo",
      "secondaryLayer": "Sustrato geológico: duna eólica y anfiteatros de sal del Santuario de la Naturaleza",
      "category": "viewpoint",
      "interpretiveAxis": "paisaje / atractivo turistico",
      "timeScale": "Miles de años de duna + luz de un instante",
      "location": {
        "lat": -22.948830,
        "lng": -68.298075,
        "address": "Duna Mayor I, Santuario de la Naturaleza Valle de la Luna y Sierra de Orbate",
        "referencePoint": "Plaza de San Pedro (-22.911057, -68.200139)",
        "distanceFromPlazaKm": 10.87,
        "bearingFromPlazaDeg": 247.3,
        "howToGetThere": "Ruta 23-CH → B-355 al Valle de la Luna; registrar ingreso en el control CONAF (-22.914080, -68.248620) y seguir el sendero señalizado hasta la Duna Mayor.",
        "exactStandingPoint": "Cumbre de la Duna Mayor (punto OSM «Duna Mayor I»), desde donde se abre la vista de 360°: al poniente el Valle de la Luna, al oriente Licancabur y Láscar.",
        "activationRadiusMeters": 60,
        "coordSource": "OSM node/2332422807 (viewpoint «Duna Mayor I»). Corrige el punto publicado en el sitio (-22.8975, -68.24444)."
      },
      "narrativeText": "Este es el gran mirador del recorrido y la razón por la que miles de personas llegan al Valle de la Luna al caer el sol. Subir la Duna Mayor —un arenal de granos finísimos modelado por el viento— regala una vuelta completa: al poniente, la cuenca con sus anfiteatros de sal; al oriente, la cadena de volcanes que cierra el altiplano. Cuando el sol baja, la luz rasante enciende de cobre y púrpura cada estrato y las sombras se estiran hasta que el desierto se funde con la primera estrella. Como atractivo paisajístico, su valor es la experiencia de ese instante; conviene recordar, sin embargo, que la duna y las paredes que miramos son geología, y que el cupo diario del Santuario existe para que esa belleza siga intacta.",
      "audio": {
        "type": "ai_generated",
        "durationSeconds": 160,
        "voiceName": "Kore",
        "transcript": "Siente el silencio del altiplano y el calor que se disipa. Espera el ocaso: aquí el cielo pasa del celeste al cobre y del cobre al negro en veinte minutos. Desde la cumbre de la Duna Mayor giras y entiendes el valle entero: al poniente, los anfiteatros y columnas de sal de la Cordillera de la Sal; al oriente, los volcanes Licancabur y Láscar custodiando el oasis. Esta parada es un atractivo, un mirador pensado para contemplar, y por eso la cuidamos: el sendero tiene cupo diario y la duna avanza centímetros cada año empujada por el viento. Quédate hasta que la última luz apague los estratos, y luego baja con cuidado."
      },
      "images": [
        { "id": "img-spa-duna", "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Duna%20Mayor%2C%20Valle%20de%20la%20Luna%2C%20San%20Pedro%20de%20Atacama%2C%20Chile%2C%202016-02-01%2C%20DD%20173-175%20HDR.JPG?width=1280", "caption": "Duna Mayor del Valle de la Luna al atardecer, con los volcanes al fondo", "isPrimary": true }
      ],
      "evidence": { "level": "A — Santuario de la Naturaleza Valle de la Luna y Sierra de Orbate (CONAF)", "sources": ["CONAF — Santuario de la Naturaleza Valle de la Luna", "OSM node/2332422807"] },
      "tips": "Llega dos horas antes del ocaso: el sendero se cierra al anochecer. Lleva agua, chaqueta y reserva tu cupo con antelación.",
      "trivia": "¿Sabías que el Valle de la Luna es Santuario de la Naturaleza? Su sendero de atardecer admite un cupo diario limitado precisamente para proteger un paisaje frágil.",
      "interactive": {
        "prompt": "¿Qué etiqueta principal corresponde a la Duna Mayor en este tour?",
        "options": ["Atractivo", "Geológico", "Arqueológico", "Ambos (Cultural)"],
        "correct": "atractivo",
        "explanation": "Es un hito paisajístico y mirador turístico (Atractivo), asentado sobre una duna y estratos salinos de origen geológico."
      },
      "documents": [],
      "socialLinks": {},
      "estimatedStayMinutes": 40
    },
    {
      "id": "stop-spa-4-quitor",
      "order": 4,
      "title": "Pukará de Quitor: piedra que ordenó el territorio",
      "subtitle": "Fortaleza atacameña del siglo XII y su lectura estratégica del oasis",
      "heritageType": "arqueologico",
      "heritageLabel": "Arqueológico",
      "secondaryLayer": "Sustrato geológico: ladera rocosa aprovechada como defensa natural",
      "category": "archaeology",
      "interpretiveAxis": "arqueologia",
      "timeScale": "Miles de años (≈ siglo XII d.C.) + capa histórica de 1880",
      "location": {
        "lat": -22.891173,
        "lng": -68.214854,
        "address": "Pukará de Quitor, Ascenso Pukará, Quitor, San Pedro de Atacama",
        "referencePoint": "Plaza de San Pedro (-22.911057, -68.200139)",
        "distanceFromPlazaKm": 2.68,
        "bearingFromPlazaDeg": 325.7,
        "howToGetThere": "Desde la plaza, tomar la Ruta 23-CH hacia el noroeste ~2 km y desviar por el camino a Quitor hasta el acceso señalizado «Ascenso Pukará».",
        "exactStandingPoint": "Inicio del sendero de ascenso al Pukará y, ya en la ladera, terraza superior de murallas con vista al oasis.",
        "activationRadiusMeters": 80,
        "coordSource": "OSM way/30061725 (Nominatim, «Pukará de Quitor»)"
      },
      "narrativeText": "El Pukará de Quitor es una fortaleza construida por la sociedad atacameña hacia el siglo XII sobre una ladera rocosa que domina el oasis y la quebrada. Sus murallas de piedra seca, sin mortero, se adaptan al relieve natural: no imponen una planta geométrica, sino que aprovechan cada saliente como defensa. Recorrer sus recintos y terrazas permite distinguir lo humano de lo natural: la roca es geología; el trazado de los muros, los accesos y los espacios de resguardo son arqueología. Aquí también se libró un combate de la Guerra del Pacífico en 1880, una capa histórica más sobre el mismo cerro.",
      "audio": {
        "type": "ai_generated",
        "durationSeconds": 72,
        "voiceName": "Zephyr",
        "transcript": "Estás frente al Pukará de Quitor, a pocos kilómetros del pueblo de San Pedro. Esta fortaleza no fue esculpida por el viento ni por el agua: fue levantada por manos atacameñas alrededor del siglo doce. Mira las murallas: son de piedra seca, apilada sin mortero, y siguen los contornos de la ladera. La gente que la construyó eligió este cerro porque desde aquí se controla el paso hacia el oasis y se observa la quebrada. Esa es la diferencia que vamos a practicar en este recorrido: el cerro y sus rocas son geología, resultado de millones de años; los muros, las terrazas y los caminos son arqueología, huella de una sociedad que vivió aquí hace apenas unos ochocientos años. Más tarde, en mil ochocientos ochenta, este mismo lugar fue escenario de un combate de la Guerra del Pacífico. Un mismo paisaje, varias capas de tiempo."
      },
      "images": [
        { "id": "img-spa-quitor", "url": "https://upload.wikimedia.org/wikipedia/commons/7/71/Pukara_de_Quitor.jpg", "caption": "Murallas de piedra seca del Pukará de Quitor sobre la ladera que domina el oasis", "isPrimary": true }
      ],
      "evidence": { "level": "A — Sitio arqueológico, Monumento Histórico Nacional", "sources": ["Consejo de Monumentos Nacionales — Pukará de Quitor", "Museo Arqueológico R.P. Gustavo Le Paige, UCN"] },
      "tips": "Sube por el sendero habilitado sin tocar ni desplazar piedras: cada muro es parte del sitio arqueológico. Lleva agua y protección solar.",
      "trivia": "¿Sabías que sus murallas no usan mortero? La estabilidad depende del ensamblaje de las piedras y de la lectura del terreno: ingeniería atacameña adaptada al desierto.",
      "interactive": {
        "prompt": "La ladera rocosa es geología… ¿y las murallas de piedra seca?",
        "options": ["Atractivo", "Geológico", "Arqueológico", "Ambos (Cultural)"],
        "correct": "arqueologico",
        "explanation": "El sitio se clasifica como Arqueológico: las murallas, terrazas y accesos son obra humana sobre una ladera natural."
      },
      "gameLink": "reto-quitor",
      "documents": [],
      "socialLinks": {},
      "estimatedStayMinutes": 30
    },
    {
      "id": "stop-spa-5-lepaige",
      "order": 5,
      "title": "Museo R.P. Gustavo Le Paige: la memoria del oasis",
      "subtitle": "Objetos, tejidos y cerámicas que dan nombre a la cultura atacameña",
      "heritageType": "arqueologico",
      "heritageLabel": "Arqueológico",
      "secondaryLayer": "Capa natural: barro, fibras, madera y piedra transformados por manos humanas",
      "category": "archaeology",
      "interpretiveAxis": "arqueologia",
      "timeScale": "Miles de años (Formativo, Media Luna, Tardío e Inca)",
      "location": {
        "lat": -22.905483,
        "lng": -68.196713,
        "address": "Museo Arqueológico R.P. Gustavo Le Paige, San Pedro de Atacama",
        "referencePoint": "Plaza de San Pedro (-22.911057, -68.200139)",
        "distanceFromPlazaKm": 0.71,
        "bearingFromPlazaDeg": 29.5,
        "howToGetThere": "Desde la plaza, caminar ~800 m al noreste por calle Tebenquinche / Padre Gustavo Le Paige.",
        "exactStandingPoint": "Acceso principal del museo (sala de cronología cultural antes de visitar Tulor y Quitor).",
        "activationRadiusMeters": 40,
        "coordSource": "OSM / Nominatim (Nominatim, «Museo Arqueológico Gustavo Le Paige»)"
      },
      "narrativeText": "Fundado en 1963 por el sacerdote y arqueólogo Gustavo Le Paige, este museo reúne el registro material de las sociedades que habitaron el oasis durante milenios. Tuneques de madera para moler, cerámicas pintadas, tejidos, instrumentos de metal y restos humanos cuentan una historia de sedentarismo, intercambio y rituales. Frente a la geología del desierto, aquí la evidencia es deliberadamente humana: un borde modelado, un pigmento aplicado, una fibra trenzada. El museo permite ordenar el tiempo arqueológico y entender que la cultura atacameña no es un episodio aislado, sino una secuencia larga de adaptaciones al ambiente extremo.",
      "audio": {
        "type": "ai_generated",
        "durationSeconds": 78,
        "voiceName": "Zephyr",
        "transcript": "En este museo la evidencia cambia de escala. Hasta ahora hemos mirado sal, viento y volcanes: procesos de la Tierra que tardaron millones de años. Aquí, en cambio, cada objeto fue hecho por alguien. El padre Gustavo Le Paige comenzó a reunir estas piezas en mil novecientos sesenta y tres, y junto a sus excavaciones en el oasis aparecieron tuneques de madera para moler granos, cerámicas decoradas, tejidos, herramientas y ofrendas. Mira con calma una cerámica: el barro es naturaleza, pero la forma, el cocimiento y el dibujo son decisión humana. Lo mismo ocurre con un tejido o con una herramienta de piedra tallada. Ese gesto —transformar un material del desierto en algo con sentido— es el corazón de la arqueología. Recorre las salas pensando en las personas que vivieron aquí mucho antes de que existiera el pueblo actual."
      },
      "images": [],
      "evidence": { "level": "A — Colección arqueológica documentada, administrada por la Universidad Católica del Norte", "sources": ["Museo Arqueológico R.P. Gustavo Le Paige, UCN", "Memoria Chilena — Cultura atacameña"] },
      "tips": "No uses flash en vitrinas ni toques las piezas. Pregunta por la sala de cronología cultural para ubicar Formativo, Media Luna y Tardío.",
      "trivia": "¿Sabías que el tuneque, una piedra de moler alargada, aparece una y otra vez en los sitios del oasis? Es una huella doméstica del maíz y la papa cultivados junto al agua.",
      "interactive": {
        "prompt": "Una cerámica pintada del museo: ¿qué huella representa?",
        "options": ["Atractivo", "Geológico", "Arqueológico", "Ambos (Cultural)"],
        "correct": "arqueologico",
        "explanation": "El barro es material natural, pero la forma, el cocimiento y el dibujo son decisión humana: Arqueológico."
      },
      "gameLink": "reto-tuneque",
      "documents": [],
      "socialLinks": {},
      "estimatedStayMinutes": 45
    },
    {
      "id": "stop-spa-6-tulor",
      "order": 6,
      "title": "Aldea de Tulor: la primera casa de adobe del oasis",
      "subtitle": "Recintos circulares semisubterráneos del período Formativo",
      "heritageType": "arqueologico",
      "heritageLabel": "Arqueológico",
      "secondaryLayer": "Sustrato geológico: arcilla y suelo aluvial del oasis mezclados con paja",
      "category": "archaeology",
      "interpretiveAxis": "arqueologia",
      "timeScale": "Miles de años (≈ 800 a.C. – 200 d.C.)",
      "location": {
        "lat": -22.968313,
        "lng": -68.242663,
        "address": "Aldea de Tulor, camino a Coyo, San Pedro de Atacama",
        "referencePoint": "Plaza de San Pedro (-22.911057, -68.200139)",
        "distanceFromPlazaKm": 7.71,
        "bearingFromPlazaDeg": 214.4,
        "howToGetThere": "Desde San Pedro, tomar el camino a Coyo (~8 km al suroeste); el sitio está señalizado junto a la vía.",
        "exactStandingPoint": "Pasarela elevada de observación sobre los recintos circulares excavados.",
        "activationRadiusMeters": 60,
        "coordSource": "OSM / Nominatim (Nominatim, «Aldea de Tulor» archaeological_site)"
      },
      "narrativeText": "A unos ocho kilómetros al sur de San Pedro, Tulor conserva los cimientos de una aldea habitada durante el período Formativo. Sus recintos circulares y ovalados, construidos con adobe y refuerzos de paja, están parcialmente excavados en el suelo: una respuesta inteligente a las amplitudes térmicas del desierto. Los muros bajos que hoy vemos son restos arquitectónicos, no formaciones naturales. La presencia de semillas, huesos de camélidos y herramientas permite reconstruir una vida basada en el cultivo del oasis, la crianza y el intercambio con el altiplano. Tulor muestra que la arqueología no busca tesoros, sino cotidianeidad: cómo se cocinaba, cómo se guardaba el agua y cómo se habitaba el desierto.",
      "audio": {
        "type": "ai_generated",
        "durationSeconds": 74,
        "voiceName": "Zephyr",
        "transcript": "Estás en la aldea de Tulor. Lo que ves no son montículos de tierra dejados por el viento: son las bases de casas que se construyeron hace más de dos mil años, durante el período Formativo. Fíjate en la planta de los recintos: son circulares u ovalados, con muros de adobe mezclado con paja, y están algo hundidos en el suelo. Eso no es un accidente: al estar semisubterráneos, el adobe conserva mejor el calor del día y se protege del frío de la noche y del viento. En las excavaciones aparecieron restos de maíz, papa, huesos de camélidos y herramientas de molienda. Esa combinación cuenta una historia de personas que aprendieron a vivir del agua del oasis y a comunicarse con el altiplano. Comparemos: el suelo y la arcilla son geología; la decisión de mezclarlos con paja y levantar con ellos una casa es arqueología."
      },
      "images": [
        { "id": "img-spa-tulor", "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Aldea_de_Tulor.jpg/1280px-Aldea_de_Tulor.jpg", "caption": "Recintos circulares de adobe de la aldea de Tulor", "isPrimary": true }
      ],
      "evidence": { "level": "A — Sitio arqueológico excavado y conservado (Monumento Histórico Nacional)", "sources": ["Consejo de Monumentos Nacionales — Aldea de Tulor", "Gustavo Le Paige, contribuciones a la arqueología del oasis de San Pedro de Atacama"] },
      "tips": "Recorre la pasarela elevada y no pises los muros de adobe: son material frágil. Contrasta la planta circular de Tulor con la planta rectangular de la iglesia del pueblo.",
      "trivia": "¿Sabías que el adobe de Tulor lleva paja o carrizo como refuerzo? Esa mezcla, igual que la de los muros de la iglesia de San Pedro, es una tecnología transmitida por siglos.",
      "interactive": {
        "prompt": "Los muros bajos de adobe de Tulor son…",
        "options": ["Atractivo", "Geológico", "Arqueológico", "Ambos (Cultural)"],
        "correct": "arqueologico",
        "explanation": "Son cimientos de casas hechas por personas hace más de 2000 años: Arqueológico (con arcilla natural como materia prima)."
      },
      "gameLink": "reto-adobe",
      "documents": [],
      "socialLinks": {},
      "estimatedStayMinutes": 30
    },
    {
      "id": "stop-spa-7-anfiteatro",
      "order": 7,
      "title": "Anfiteatro y cuevas de sal: el agua que se fue dejando sal",
      "subtitle": "Evaporitas, disolución y erosión eólica en la Cordillera de la Sal",
      "heritageType": "geologico",
      "heritageLabel": "Geológico",
      "secondaryLayer": "Sin muros construidos: cada forma responde a minerales, agua y aire",
      "category": "nature",
      "interpretiveAxis": "geologia",
      "timeScale": "Millones de años (Cenozoico) + erosión actual",
      "location": {
        "lat": -22.939826,
        "lng": -68.300006,
        "address": "Anfiteatro, Ruta Valle de la Luna, San Pedro de Atacama",
        "referencePoint": "Plaza de San Pedro (-22.911057, -68.200139)",
        "distanceFromPlazaKm": 10.72,
        "bearingFromPlazaDeg": 252.6,
        "howToGetThere": "Por Ruta 23-CH → B-355 al Valle de la Luna, tras el control CONAF; el Anfiteatro está a ~3 km de Las Tres Marías y ~1 km de la Duna Mayor por el sendero.",
        "exactStandingPoint": "Mirador del Anfiteatro, en el sendero habilitado frente a las paredes de sal con cuevas de disolución.",
        "activationRadiusMeters": 50,
        "coordSource": "OSM node/4508771711 (attraction «Anfiteatro»)"
      },
      "narrativeText": "El Anfiteatro y las cuevas de sal del Valle de la Luna son un laboratorio a cielo abierto de la Cordillera de la Sal. Sus capas de halita, yeso y sedimentos arcillosos se depositaron cuando el agua de antiguas cuencas cerradas se evaporó; luego la tectónica las elevó y las fracturó. El viento, sumado a la disolución de la sal por la humedad de la niebla y las lluvias ocasionales, esculpió paredes onduladas, nichos y cavidades. Aquí no hay muros construidos: cada forma es resultado de minerales, agua y aire. Por eso es un Santuario de la Naturaleza y el acceso se limita a senderos y cupos diarios.",
      "audio": {
        "type": "ai_generated",
        "durationSeconds": 70,
        "voiceName": "Kore",
        "transcript": "Mira las paredes del Anfiteatro: parece un edificio, pero nadie lo construyó. Estas capas blancas y rojizas son evaporitas —principalmente sal, o halita, y yeso— que se formaron cuando el agua de cuencas antiguas se evaporó, dejando atrás sus minerales disueltos. Millones de años después, el movimiento de la corteza elevó y dobló esos estratos hasta convertirlos en la Cordillera de la Sal. Hoy, el viento y la poca humedad siguen trabajando: la sal se disuelve en los nichos y el aire la talla en surcos y cuevas. Fíjate en la diferencia con el Pukará de Quitor o la aldea de Tulor: allí las formas responden a una intención humana; aquí, a la física del agua que se retira y del viento que nunca descansa. Por eso caminamos solo por el sendero demarcado."
      },
      "images": [
        { "id": "img-spa-anfiteatro", "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Valle_de_la_Luna_02.JPG/1280px-Valle_de_la_Luna_02.JPG", "caption": "Formaciones salinas y erosionadas del Valle de la Luna", "isPrimary": true }
      ],
      "evidence": { "level": "A — Geología de evaporitas, Santuario de la Naturaleza (CONAF)", "sources": ["SERNAGEOMIN — Geología del Desierto de Atacama", "CONAF — Santuario de la Naturaleza Valle de la Luna y Mundo Arcano"] },
      "tips": "Camina solo por el sendero señalizado y respeta el cupo diario: la sal es blanda y una huella fuera de camino puede durar décadas.",
      "trivia": "¿Sabías que las rayas rojas y ocres no son pintura? Son óxidos de hierro que tiñeron los sedimentos antes de que el agua se evaporara por completo.",
      "interactive": {
        "prompt": "Parece un anfiteatro construido, pero no hay un solo muro humano. Es…",
        "options": ["Atractivo", "Geológico", "Arqueológico", "Ambos (Cultural)"],
        "correct": "geologico",
        "explanation": "Paredes y cuevas nacen de evaporitas, disolución y erosión eólica: Geológico."
      },
      "gameLink": "reto-halita",
      "documents": [],
      "socialLinks": {},
      "estimatedStayMinutes": 25
    },
    {
      "id": "stop-spa-8-chaxa",
      "order": 8,
      "title": "Laguna Chaxa: salmuera, flamencos y la cuenca cerrada",
      "subtitle": "El Salar de Atacama como sistema hídrico, mineral y cultural",
      "heritageType": "ambos",
      "heritageLabel": "Ambos (Cultural)",
      "secondaryLayer": "Geología (cuenca endorreica y salmuera) + uso humano (sal, caravanas y litio hoy)",
      "category": "nature",
      "interpretiveAxis": "ambas (geologia + uso humano)",
      "timeScale": "Millones de años + siglos de uso atacameño",
      "location": {
        "lat": -23.327906,
        "lng": -68.166779,
        "address": "Laguna Chaxa, Reserva Nacional Los Flamencos, Salar de Atacama",
        "referencePoint": "Plaza de San Pedro (-22.911057, -68.200139)",
        "distanceFromPlazaKm": 46.48,
        "bearingFromPlazaDeg": 175.8,
        "howToGetThere": "Ruta 23-CH hacia Toconao (~35 km) y desvío por la Ruta B-355 hacia el Salar de Atacama hasta el acceso de Laguna Chaxa (~11 km más); total ~55 min.",
        "exactStandingPoint": "Mirador y senderos habilitados por CONAF sobre la laguna somera, sin ingresar a las colonias de flamencos.",
        "activationRadiusMeters": 90,
        "coordSource": "OSM / Nominatim (Nominatim, «Laguna Chaxa» water)"
      },
      "narrativeText": "La Laguna Chaxa es una de las aguas someras del Salar de Atacama, una cuenca endorreica: el agua que llega desde la cordillera no tiene salida al océano y se concentra por evaporación. Su salmuera contiene cloruros, sulfatos, potasio, boro y litio, y sostiene colonias de flamencos andinos, chilenos y de James. La sal también fue recurso cultural: las comunidades atacameñas la recolectaron y comercializaron durante siglos, y hoy su extracción para baterías abre un debate sobre agua, territorio y patrimonio. Chaxa permite unir las dos miradas del tour: el salar es geología y ecología, pero la forma en que la sociedad lo usa y lo defiende es historia viva.",
      "audio": {
        "type": "ai_generated",
        "durationSeconds": 80,
        "voiceName": "Kore",
        "transcript": "Bienvenido a la laguna Chaxa, en el Salar de Atacama. Aquí el agua no se va al mar: la cuenca está cerrada y todo lo que llega desde los ríos y volcanes de la cordillera termina concentrándose en esta planicie de sal. Al evaporarse, deja salmuera rica en cloruros, sulfatos, potasio, boro y litio. Esa química extraña y el agua somera permiten que tres especies de flamencos convivan aquí: el andino, el chileno y el de James. Observa el horizonte: la costra blanca es sal, y el color turquesa cambia con la luz y la profundidad. Ahora bien, esta sal no fue solo naturaleza: los pueblos atacameños la extrajeron y la intercambiaron durante siglos, y hoy la demanda de litio para baterías pone en tensión el cuidado del agua. Geología y cultura se encuentran en la misma laguna. Mantente en el mirador y en silencio para no espantar a las aves."
      },
      "images": [
        { "id": "img-spa-chaxa", "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/La_bella_Laguna_Chaxa.jpg/1280px-La_bella_Laguna_Chaxa.jpg", "caption": "Laguna Chaxa y flamencos en el Salar de Atacama", "isPrimary": true }
      ],
      "evidence": { "level": "A — Humedal de importancia internacional, Reserva Nacional Los Flamencos (CONAF)", "sources": ["CONAF — Reserva Nacional Los Flamencos y Laguna Chaxa", "SERNAGEOMIN — Recursos salinos del Salar de Atacama"] },
      "tips": "Permanece en los miradores y senderos habilitados; usa binoculares y evita acercarte a las colonias de flamencos.",
      "trivia": "¿Sabías que el salar es una de las reservas de litio más importantes del mundo? El mismo mineral que hoy se asocia a la transición energética lleva siglos siendo parte de la economía local de la sal.",
      "interactive": {
        "prompt": "En Chaxa conviven salmuera, flamencos y comercio de sal desde tiempos atacameños. Es…",
        "options": ["Atractivo", "Geológico", "Arqueológico", "Ambos (Cultural)"],
        "correct": "ambos",
        "explanation": "Ambos (Cultural): la cuenca y la sal son geología, y el uso, intercambio y defensa del agua son historia humana viva."
      },
      "gameLink": "reto-salar",
      "documents": [],
      "socialLinks": {},
      "estimatedStayMinutes": 40
    },
    {
      "id": "stop-spa-9-arcoiris",
      "order": 9,
      "title": "Valle del Arcoíris y Yerbas Buenas: la roca y el grabado",
      "subtitle": "Ignimbritas volcánicas como lienzo de los petroglifos atacameños",
      "heritageType": "ambos",
      "heritageLabel": "Ambos (Cultural)",
      "secondaryLayer": "Importante: son dos puntos a 3,07 km — mirador del Arcoíris y petroglifos de Yerbas Buenas",
      "category": "archaeology",
      "interpretiveAxis": "ambas (geologia + arqueologia rupestre)",
      "timeScale": "Millones de años (roca) + siglos/milenios (grabados)",
      "location": {
        "lat": -22.676655,
        "lng": -68.235773,
        "address": "Petroglifos de Yerbas Buenas, cuenca del Río Grande, San Pedro de Atacama",
        "secondaryPoint": { "name": "Mirador Valle del Arcoíris", "lat": -22.671856, "lng": -68.265222, "distanceFromPrimaryKm": 3.07 },
        "referencePoint": "Plaza de San Pedro (-22.911057, -68.200139)",
        "distanceFromPlazaKm": 26.32,
        "bearingFromPlazaDeg": 352.0,
        "howToGetThere": "Desde San Pedro por Ruta 23-CH hacia Calama ~42 km, desvío a la derecha por Ruta B-207 hacia Río Grande / Valle del Arcoíris ~25 km de ripio; primero se visita el Valle del Arcoíris y luego el acceso a Yerbas Buenas (~3 km más al oriente). ~1 h 15.",
        "exactStandingPoint": "Paneles de roca habilitados del sitio de Yerbas Buenas (administrado por la Comunidad de Río Grande; acceso con guía local y autorización vigente).",
        "activationRadiusMeters": 120,
        "coordSource": "Municipalidad de San Pedro de Atacama, Manual para Guías Turísticos 2026 (-22.6766546, -68.2357732); mirador Arcoíris OSM (-22.6718561, -68.2652223)."
      },
      "narrativeText": "Las paredes del Valle del Arcoíris son ignimbritas y tobas volcánicas depositadas por antiguas erupciones hace decenas de millones de años. Sus bandas de ocre, rojo, violeta y gris provienen de minerales y óxidos alterados por el tiempo: pura geología. En este mismo corredor, las sociedades atacameñas grabaron petroglifos —camélidos, figuras humanas, motivos geométricos— sobre la superficie de esas rocas, probablemente vinculados a rutas de caravanas y a prácticas rituales. El ejemplo es ideal para la distinción del tour: la pared coloreada es obra de volcanes y de la erosión; el surco tallado a mano es obra humana. Mirar un petroglifo es leer dos tiempos superpuestos en un mismo plano. Ojo con la ubicación: el Valle del Arcoíris y el conjunto rupestre de Yerbas Buenas están a poco más de 3 km de distancia, y se recorren en el mismo viaje.",
      "audio": {
        "type": "ai_generated",
        "durationSeconds": 76,
        "voiceName": "Zephyr",
        "transcript": "Este valle parece pintado, pero nadie aplicó esos colores. Las franjas ocre, rojas y violetas son capas de ceniza y roca volcánica —ignimbritas— depositadas por erupciones de hace millones de años, y luego modificadas por el agua y el viento. Esa es la primera lectura, geológica. Ahora acércate a los paneles de roca del sector de Yerbas Buenas, a pocos kilómetros de aquí: allí verás figuras de camélidos, personas y diseños geométricos grabados en la superficie. Esos surcos no los hizo el viento: fueron tallados por personas de la cultura atacameña, quizá vinculadas a las rutas que conectaban el oasis con el altiplano. En un mismo muro conviven dos escalas de tiempo: la roca, de millones de años, y el gesto humano, de siglos o milenios. Esa superposición es la mejor definición de lo que significa interpretar el patrimonio en el desierto."
      },
      "images": [
        { "id": "img-spa-arcoiris", "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Valle_del_Arcoiris.jpg/1280px-Valle_del_Arcoiris.jpg", "caption": "Estratos de ignimbrita coloreada del Valle del Arcoíris", "isPrimary": true }
      ],
      "evidence": { "level": "A — Geología de ignimbritas + sitio de arte rupestre atacameño", "sources": ["SERNAGEOMIN — Vulcanismo cenozoico del Altiplano", "Consejo de Monumentos Nacionales — Petroglifos de Yerbas Buenas", "Munispa — Manual para Guías Turísticos 2026"] },
      "tips": "No toques ni calques los grabados: el aceite de la piel daña la pátina. El acceso a Yerbas Buenas suele requerir guía local y está sujeto a conservación; consulta las condiciones vigentes con la Comunidad de Río Grande.",
      "trivia": "¿Sabías que los colores del valle cambian según la hora del día? La humedad y los óxidos de hierro y manganeso de la roca responden distinto al sol de la mañana y de la tarde.",
      "interactive": {
        "prompt": "Los estratos coloreados son geológicos… ¿y los camélidos grabados en la roca?",
        "options": ["Atractivo", "Geológico", "Arqueológico", "Ambos (Cultural)"],
        "correct": "ambos",
        "explanation": "Ambos (Cultural): la ignimbrita es geología de millones de años y el petroglifo es arqueología rupestre; se leen juntos en la misma roca."
      },
      "gameLink": "reto-petroglifo",
      "documents": [],
      "socialLinks": {},
      "estimatedStayMinutes": 40
    },
    {
      "id": "stop-spa-10-licancabur",
      "order": 10,
      "title": "Licancabur: volcán sagrado y calendario del altiplano",
      "subtitle": "Geología de un estratovolcán y arqueoastronomía atacameña",
      "heritageType": "ambos",
      "heritageLabel": "Ambos (Cultural)",
      "secondaryLayer": "Objeto observado a 31,8 km al ENE: cumbre del Licancabur (-22.833690, -67.882413, 5.916 msnm)",
      "category": "viewpoint",
      "interpretiveAxis": "ambas (geologia + arqueoastronomia)",
      "timeScale": "Millones de años (volcán) + milenios (observación cultural)",
      "location": {
        "lat": -22.913244,
        "lng": -68.180505,
        "address": "Borde oriente de San Pedro de Atacama (Ruta 27-CH, sector Villa El Alto Mirador), con vista despejada al Licancabur",
        "observedPeak": { "name": "Volcán Licancabur", "lat": -22.833690, "lng": -67.882413, "craterLagoon": [-22.833998, -67.883709], "altitudeMasl": 5916, "distanceKm": 31.80, "bearingDeg": 73.9 },
        "referencePoint": "Plaza de San Pedro (-22.911057, -68.200139)",
        "distanceFromPlazaKm": 2.03,
        "bearingFromPlazaDeg": 96.9,
        "howToGetThere": "Desde la plaza, avanzar ~2 km al oriente por Ruta 27-CH hasta el borde del pueblo; cualquier punto despejado del oasis ofrece la misma alineación, con rumbo ~74° ENE hacia la cumbre.",
        "exactStandingPoint": "Borde oriente de San Pedro con línea de visión despejada al cono; no ascender al volcán sin permiso y preparación de alta montaña.",
        "activationRadiusMeters": 80,
        "coordSource": "Mirador: tramo Ruta 27-CH (-22.9132439, -68.1805054, OSM). Cumbre: OSM node/96305003 (-22.8336902, -67.8824128); laguna cráter OSM way/373170498."
      },
      "narrativeText": "El Licancabur se levanta en la frontera Chile–Bolivia con 5.916 metros de altitud. Es un estratovolcán andesítico de cono simétrico, coronado por una laguna cráter: su forma es resultado de erupciones y de la geometría del magma, es decir, geología. Pero para las sociedades atacameñas este cerro fue también un hito sagrado y un punto de referencia para observar el horizonte: desde el oasis, el cono se alza a unos 74° al noreste y unos 6° sobre el horizonte, y en determinadas fechas el sol naciente se alinea con su perfil, ayudando a ordenar el calendario agrícola y ritual. Así, el mismo cono que estudió la geología fue leído durante siglos como un reloj de piedra. Cierra tu recorrido mirando el Licancabur y distinguiendo dos preguntas: ¿cómo se formó? y ¿qué significó para quienes lo habitaron?",
      "audio": {
        "type": "ai_generated",
        "durationSeconds": 74,
        "voiceName": "Zephyr",
        "transcript": "Levanta la vista hacia el oriente: ahí está el Licancabur. Su cono casi perfecto se formó por acumulación de lava y cenizas durante cientos de miles de años: es un estratovolcán andesítico, con una laguna en su cráter a casi seis mil metros de altura, en la frontera con Bolivia. Esa es la explicación geológica. Pero la cultura atacameña no miraba este cerro solo como una montaña: lo integró a su paisaje sagrado y a la observación del cielo. Desde el oasis, el sol naciente se alinea con el perfil del volcán en ciertas fechas del año, y esa referencia ayudaba a ordenar el calendario de siembra, de agua y de ceremonias. La montaña es la misma; las preguntas son dos. La geología pregunta por su origen material; la arqueoastronomía pregunta por el significado que le dieron las personas. Esa mirada doble es el mejor cierre para tu visita a San Pedro de Atacama."
      },
      "images": [
        { "id": "img-spa-licancabur", "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Licancabur.jpg/1280px-Licancabur.jpg", "caption": "Cono del volcán Licancabur visto desde el oasis de San Pedro de Atacama", "isPrimary": true }
      ],
      "evidence": { "level": "A — Estratovolcán (SERNAGEOMIN) + cerro calendario documentado por arqueoastronomía", "sources": ["SERNAGEOMIN — Volcán Licancabur", "Estudios de arqueoastronomía atacameña (cerros calendario del oasis de San Pedro)", "OSM node/96305003"] },
      "tips": "No intentes ascender sin permiso y preparación: es alta montaña y sitio de valor cultural. Obsérvalo desde el pueblo o miradores autorizados; al amanecer, la alineación con el sol es más fácil de notar.",
      "trivia": "¿Sabías que en la cima hay una laguna cráter a casi 5.900 msnm, uno de los lagos de mayor altitud del mundo, con evidencia de uso ritual?",
      "interactive": {
        "prompt": "El Licancabur es un volcán… y también un cerro calendario. Es…",
        "options": ["Atractivo", "Geológico", "Arqueológico", "Ambos (Cultural)"],
        "correct": "ambos",
        "explanation": "Ambos (Cultural): estratovolcán de millones de años y hito sagrado/calendario leído por la arqueoastronomía atacameña."
      },
      "gameLink": "reto-licancabur",
      "documents": [],
      "socialLinks": {},
      "estimatedStayMinutes": 20
    }
  ]
};
const PLAZA = [-22.911057, -68.200139];
const COLORS = {
  atractivo: '#c5851a', geologico: '#217283',
  arqueologico: '#9f4c29', ambos: '#6a569b'
};
const LABELS = {
  atractivo: 'Atractivo', geologico: 'Geológico',
  arqueologico: 'Arqueológico', ambos: 'Ambos (Cultural)'
};
const ICONS = { atractivo: '🏜️', geologico: '🌊', arqueologico: '🧱', ambos: '✦' };

const state = {
  filter: 'todos', selected: 1,
  heard: new Set(), correct: new Set(), answered: {},
  rate: 1, speakingId: null, view: { s: 1, tx: 0, ty: 0 }
};
const $ = s => document.querySelector(s);
const svgNS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, text) => {
  const n = document.createElementNS(svgNS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (text !== undefined) n.textContent = text;
  return n;
};


// La expedición conserva la guía original, su mapa, coordenadas, transcripciones y clasificación.
const MISSIONS = [{"title":"El secreto del oasis","place":"San Pedro e Iglesia","chapter":"El oasis que guarda memoria","token":"Adobe","icon":"▧","kind":"choice","prompt":"Imagina que tienes que construir una casa en el oasis. ¿Qué combinación de materiales revela la adaptación local al desierto?","opts":["Adobe, madera de algarrobo y cardón","Acero, vidrio y hormigón","Bloques de hielo y ramas de pino"],"answer":[0],"hint":"Observa los gruesos muros y la techumbre de la iglesia.","reward":"La arquitectura del oasis guarda conocimientos sobre el clima y los recursos locales. Has recuperado la huella del adobe."},{"title":"Esculpe con el tiempo","place":"Las Tres Marías","chapter":"El tiempo de la Tierra","token":"Cristal de sal","icon":"◇","kind":"order","prompt":"Reconstruye la historia de las formaciones salinas. Toca los tres procesos en el orden de una secuencia simplificada.","opts":["El viento y la erosión esculpen las figuras","El agua de la cuenca se evapora y quedan sales","Los movimientos de la Tierra elevan los estratos"],"answer":[1,2,0],"hint":"Primero queda la sal; después se eleva y la erosión modela la roca.","reward":"¡Millones de años condensados en tres acciones! La halita y el viento explican estas formas, no la talla humana."},{"title":"La luz del Valle de la Luna","place":"Duna Mayor","chapter":"El tiempo de la Tierra","token":"Rayo del ocaso","icon":"☀","kind":"light","prompt":"Mueve el sol hacia el horizonte. ¿Qué hace que el mismo paisaje parezca cambiar al atardecer?","opts":["La duna se convierte en otra roca","El ángulo de la luz crea colores cálidos y sombras largas","La sal desaparece por completo"],"answer":[1],"hint":"Compara la escena a plena luz y cuando el sol está bajo.","reward":"Una misma forma puede provocar emociones diferentes según la luz. Ahora puedes leer el paisaje con ojos de explorador."},{"title":"El guardián de piedra","place":"Pukará de Quitor","chapter":"El oasis que guarda memoria","token":"Piedra ensamblada","icon":"◆","kind":"choice","prompt":"Encuentras una piedra suelta junto a las murallas del Pukará. ¿Qué decisión protege mejor el legado atacameño?","opts":["Llevarla como recuerdo","Moverla para reconstruir el muro","Dejarla en su lugar y seguir el sendero autorizado"],"answer":[2],"hint":"La posición de cada piedra puede formar parte de la evidencia arqueológica.","reward":"El patrimonio no es un souvenir. Has protegido el contexto que permite interpretar la ingeniería de piedra seca."},{"title":"El mensaje de los objetos","place":"Museo Le Paige","chapter":"El oasis que guarda memoria","token":"Memoria del maíz","icon":"✺","kind":"multi","prompt":"Selecciona dos evidencias que ayudan a interpretar la vida cotidiana del oasis y la preparación de alimentos.","opts":["Un tuneque o piedra de moler","Una duna moldeada por el viento","Una vasija cerámica","Un cono volcánico"],"answer":[0,2],"hint":"Piensa en objetos fabricados y utilizados por personas.","reward":"Los objetos cotidianos son testigos del pasado; una piedra de moler y una vasija permiten hacer preguntas sobre la vida del oasis."},{"title":"La aldea bajo la arena","place":"Aldea de Tulor","chapter":"El oasis que guarda memoria","token":"Casa circular","icon":"◎","kind":"shape","prompt":"Observa las tres plantas arquitectónicas. ¿Qué forma caracteriza los recintos de adobe de Tulor?","opts":["Recintos rectangulares","Recintos circulares","Recintos triangulares"],"answer":[1],"hint":"La aldea se reconoce por sus muros curvos agrupados.","reward":"Los recintos circulares muestran que podemos interpretar una forma sin tocar los muros. Has descubierto una manera de habitar el oasis."},{"title":"Los colores ocultos de la roca","place":"Anfiteatro y cuevas de sal","chapter":"El tiempo de la Tierra","token":"Pigmento mineral","icon":"▰","kind":"choice","prompt":"Las bandas rojizas y ocres parecen pintadas. ¿Qué explica sus colores en el relato de la audioguía?","opts":["Óxidos de hierro en los sedimentos","Pintura de los visitantes","Musgo que crece en los estratos"],"answer":[0],"hint":"El color es una pista mineral, no una decoración.","reward":"La roca es un archivo de procesos naturales. Una banda de color puede contar parte de la historia del agua y los sedimentos."},{"title":"El refugio de los flamencos","place":"Laguna Chaxa","chapter":"Donde se encuentran las huellas","token":"Pluma del salar","icon":"✧","kind":"multi","prompt":"La salmuera, las aves y la historia del uso del agua se encuentran aquí. Elige dos acciones responsables para observar la laguna.","opts":["Acercarte a las aves para una foto","Observar desde los miradores señalizados","Llevarte cristales de sal","Usar binoculares sin alterar a los flamencos"],"answer":[1,3],"hint":"La mejor observación respeta la distancia y deja todo en su sitio.","reward":"La emoción de encontrar vida en el salar no exige acercarse a ella. Has sumado una huella de cuidado."},{"title":"La roca que aprendió a hablar","place":"Arcoíris y Yerbas Buenas","chapter":"Donde se encuentran las huellas","token":"Lienzo del tiempo","icon":"▱","kind":"order","prompt":"Ordena estas tres capas de tiempo, desde la más antigua hasta la experiencia actual.","opts":["Una persona observa los grabados sin tocarlos","Se forman las rocas volcánicas","Pueblos del territorio graban figuras en la roca"],"answer":[1,2,0],"hint":"La roca existía antes del arte rupestre; tú eres quien la interpreta hoy.","reward":"Una roca guarda varios tiempos: formación geológica, expresión humana y una visita que puede ayudar a conservarlos."},{"title":"El último horizonte","place":"Licancabur","chapter":"Donde se encuentran las huellas","token":"Horizonte sagrado","icon":"▲","kind":"multi","prompt":"Completa el misterio de las dos huellas. ¿Qué dos lecturas del Licancabur se complementan?","opts":["Un estratovolcán formado por procesos geológicos","Una construcción moderna sin memoria","Un cerro de significado cultural y referencia para el calendario atacameño","Una duna movida por el viento"],"answer":[0,2],"hint":"El mismo horizonte puede registrar la historia de la Tierra y la relación cultural de las comunidades con ella.","reward":"Lo has comprendido: el destino no es solo una postal. El paisaje guarda procesos naturales y memoria humana, y merece respeto."}];
const SAVE_KEY = 'el-viaje-atacama-expedicion-v1';
const loadGame = () => {
  try { const p=JSON.parse(localStorage.getItem(SAVE_KEY)||'{}');
    if(!p || typeof p!=='object') return {};
    return p; } catch { return {}; }
};
const saved=loadGame();
const game={
  earned:new Set((Array.isArray(saved.earned)?saved.earned:[]).filter(n=>Number.isInteger(n)&&n>=1&&n<=10)),
  selected:{}, hints:new Set(), failed:{}, active:false
};
const esc = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const saveGame=()=>{try{localStorage.setItem(SAVE_KEY,JSON.stringify({earned:[...game.earned],heard:[...state.heard],correct:[...state.correct],answered:state.answered,selected:state.selected}));}catch{}};
const validOrders=a=>(Array.isArray(a)?a:[]).filter(n=>Number.isInteger(n)&&n>=1&&n<=10);
state.heard=new Set(validOrders(saved.heard));
state.correct=new Set(validOrders(saved.correct));
if (saved.answered && typeof saved.answered==='object') for(const o of validOrders(Object.keys(saved.answered).map(Number))) if(['atractivo','geologico','arqueologico','ambos'].includes(saved.answered[o])) state.answered[o]=saved.answered[o];
if(Number.isInteger(saved.selected)&&saved.selected>=1&&saved.selected<=10)state.selected=saved.selected;
const urlEntry=new URLSearchParams(location.search).get('parada')||new URLSearchParams(location.search).get('stop');
if(urlEntry && Number.isInteger(Number(urlEntry))&&Number(urlEntry)>=1&&Number(urlEntry)<=10)state.selected=Number(urlEntry);
const nextMission=()=>MISSIONS.findIndex((m,i)=>!game.earned.has(i+1))+1 || 1;
function scrollMission(){document.querySelector('#mission')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}
function goMission(n){
  game.active=true;
  selectStop(n);
  scrollMission();
}
function rank(){const n=game.earned.size;return n===10?'Guardián del patrimonio':n>=7?'Intérprete del desierto':n>=4?'Lector de las dos huellas':n>=1?'Rastreador del oasis':'Explorador del oasis'}
function refreshGame(){
  $('#rankLabel').textContent=rank();
  $('#expScore').textContent=(game.earned.size*100).toLocaleString('es-CL');
  $('#expCount').textContent=game.earned.size+' / 10';
  $('#expBar').style.width=(game.earned.size*10)+'%';
  $('#expMeter').setAttribute('aria-valuenow',String(game.earned.size));
  $('#startExp').innerHTML=game.earned.size===10?'Volver a explorar <span aria-hidden="true">→</span>':game.earned.size>0?'Continuar expedición <span aria-hidden="true">→</span>':'Comenzar expedición <span aria-hidden="true">→</span>';
  $('#tokenTrack').innerHTML=MISSIONS.map((m,i)=>'<button type="button" class="track-token '+(game.earned.has(i+1)?'earned ':'')+(state.selected===i+1?'current':'')+'" data-mission="'+(i+1)+'" aria-label="Misión '+(i+1)+' · '+esc(m.title)+(game.earned.has(i+1)?', completada':'')+'" title="'+esc(m.title)+'"><span aria-hidden="true">'+(game.earned.has(i+1)?m.icon:'·')+'</span><small>'+String(i+1).padStart(2,'0')+'</small></button>').join('');
  $('#tokenTrack').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>goMission(Number(b.dataset.mission))));
  const unlock=$('#expUnlock');unlock.hidden=game.earned.size!==10;
  unlock.textContent=game.earned.size===10?'¡Misión cumplida! Has reunido los diez hallazgos: eres Guardián del patrimonio de Atacama. El desafío de audioguía y su certificado siguen disponibles abajo.':'';
  saveGame();
}
function showCollection(){
  $('#collectionGrid').innerHTML=MISSIONS.map((m,i)=>'<div class="collection-item '+(game.earned.has(i+1)?'earned':'')+'"><i aria-hidden="true">'+(game.earned.has(i+1)?m.icon:'?')+'</i><div><strong>'+esc(game.earned.has(i+1)?m.token:m.place)+'</strong><small>'+(game.earned.has(i+1)?'Hallazgo recuperado':'Misión por completar')+'</small></div></div>').join('');
  $('#collectionDialog').showModal();
}
function photoMarkup(st){
  const im=st.images?.find(x=>x.isPrimary)||st.images?.[0];
  if(!im)return '<div class="station-photo photo-fallback"><span>'+esc(st.subtitle)+'</span></div>';
  const url=im.url;
  // Fuente de imagen original de la audioguía; el enlace permite consultar autor y licencia.
  let page=url;
  if(url.includes('Special:FilePath/')) page=url.replace('Special:FilePath/','File:').split('?')[0];
  else if(url.includes('upload.wikimedia.org/wikipedia/commons/')) {const bits=url.split('/');const name=url.includes('/thumb/')?bits[bits.length-2]:bits[bits.length-1];page='https://commons.wikimedia.org/wiki/File:'+name;}
  return '<figure style="margin:0"><div class="station-photo"><img src="'+esc(url)+'" alt="'+esc(im.caption)+'" loading="eager" decoding="async"><span>'+esc(MISSIONS[st.order-1].chapter)+'</span><a href="'+esc(page)+'" target="_blank" rel="noopener">Foto · Wikimedia Commons</a></div><figcaption class="photo-credit">'+esc(im.caption)+'</figcaption></figure>';
}
function missionMarkup(st){
  const m=MISSIONS[st.order-1],done=game.earned.has(st.order);
  const light=m.kind==='light'?'<div class="light-demo"><div class="light-scene" id="lightScene" aria-hidden="true"><i class="light-sun"></i></div><label for="sunRange"><span>Mediodía</span><span>Atardecer</span></label><input id="sunRange" type="range" min="0" max="100" value="25" aria-label="Altura del sol: del mediodía al atardecer"><p>Simulación ilustrativa de luz y sombra, no posición solar real.</p></div>':'';
  return '<section id="mission" class="game-mission" aria-label="Desafío de la parada"><div class="mission-head"><div><span class="eyebrow">MISIÓN '+String(st.order).padStart(2,'0')+' / 10 · '+esc(m.chapter)+'</span><h3>'+esc(m.title)+'</h3></div><div class="mission-reward" aria-hidden="true">'+(done?m.icon:'?')+'</div></div><div class="mission-body"><p class="mission-prompt">'+esc(m.prompt)+'</p>'+light+'<div class="mission-order" id="missionOrder" '+(!['order','multi'].includes(m.kind)?'hidden':'')+'></div><div class="mission-options" id="missionOptions"></div><div class="mission-actions" id="missionActions"><button type="button" class="exp-small" id="showHint">Necesito una pista</button><button type="button" id="checkMission" class="exp-primary" '+(!['order','multi'].includes(m.kind)?'hidden':'')+'>Comprobar respuesta</button><button type="button" class="exp-small" id="clearMission" '+(m.kind!=='order'?'hidden':'')+'>Reordenar</button></div><p class="mission-hint" id="missionHint" hidden>'+esc(m.hint)+'</p><div class="mission-feedback" id="missionFeedback" role="status" aria-live="polite"></div><div class="mission-next" id="missionNext" hidden><button class="exp-primary" type="button" id="nextMission">Siguiente misión →</button><button class="exp-small" type="button" id="missionCollection">Mi colección</button></div><div class="progress-note">Cada hallazgo vale 100 puntos · Las pistas y los reintentos no descuentan puntos.</div></div></section>';
}
function bindMission(st){
  const m=MISSIONS[st.order-1], id=st.order, box=$('#missionOptions');
  if(!box)return;
  if(game.earned.has(id))game.selected[id]=[...m.answer];
  if(!Array.isArray(game.selected[id]))game.selected[id]=[];
  const multi=['order','multi'].includes(m.kind);
  function renderOptions(){
    const picked=game.selected[id];const done=game.earned.has(id);
    box.innerHTML='';
    m.opts.forEach((option,i)=>{
      const b=document.createElement('button');b.type='button';
      b.className='mission-option'+(picked.includes(i)?' chosen':'')+(done&&m.answer.includes(i)?' solved':'');
      b.disabled=done;
      b.setAttribute('aria-pressed',String(picked.includes(i)));
      const badge=m.kind==='order'&&picked.includes(i)?String(picked.indexOf(i)+1):done&&m.answer.includes(i)?'✓':String.fromCharCode(65+i);
      b.innerHTML='<span class="option-index" aria-hidden="true">'+badge+'</span>'+(m.kind==='shape'?'<i aria-hidden="true" class="shape '+['rect','circle','triangle'][i]+'"></i>':'')+'<span>'+esc(option)+'</span>';
      b.addEventListener('click',()=>{
        if(game.earned.has(id))return;
        const selected=game.selected[id];
        $('#missionFeedback').textContent='';$('#missionFeedback').classList.remove('win');
        if(multi){
          if(selected.includes(i))game.selected[id]=selected.filter(x=>x!==i);else game.selected[id]=[...selected,i];
          renderOptions();box.querySelectorAll('button')[i]?.focus();
        }else{
          game.selected[id]=[i];renderOptions();evaluate();if(!game.earned.has(id))box.querySelectorAll('button')[i]?.focus();
        }
      });
      box.appendChild(b);
    });
    if(multi){
      $('#missionOrder').textContent=m.kind==='order'?'Orden seleccionado: '+picked.length+' de '+m.answer.length:'Seleccionadas: '+picked.length+' de '+m.answer.length;
      $('#checkMission').disabled=picked.length!==m.answer.length||done;
    }
  }
  function showWin(){
    $('#missionFeedback').classList.add('win');
    $('#missionFeedback').innerHTML='<strong>¡Hallazgo recuperado! '+esc(m.icon)+' '+esc(m.token)+'</strong>'+esc(m.reward)+' <b>+100 puntos</b>';
    $('#missionNext').hidden=false;
    $('#nextMission').textContent=game.earned.size===10?'Ver colección completa →':'Siguiente misión →';
    $('#missionActions').hidden=true;
    $('#mission').querySelector('.mission-reward').textContent=m.icon;
    $('#missionOrder').hidden=true;
  }
  function evaluate(){
    const picked=game.selected[id];
    const ok=m.kind==='order'?picked.length===m.answer.length&&picked.every((x,i)=>x===m.answer[i]):picked.length===m.answer.length&&m.answer.every(x=>picked.includes(x));
    if(ok){
      const fresh=!game.earned.has(id);game.earned.add(id);
      renderOptions();showWin();refreshGame();renderList();drawMap();
      if(fresh)$('#missionFeedback').setAttribute('tabindex','-1');
    }else{
      game.failed[id]=(game.failed[id]||0)+1;
      $('#missionFeedback').classList.remove('win');
      $('#missionFeedback').textContent=multi?'Todavía no. Revisa la pista y prueba otra combinación.':'Todavía no. Observa la pista y vuelve a intentarlo; no pierdes puntos.';
      box.querySelectorAll('.chosen').forEach(b=>b.classList.add('failed'));
      if(game.failed[id]>=2){game.hints.add(id);$('#missionHint').hidden=false;}
    }
  }
  renderOptions();
  $('#showHint').addEventListener('click',()=>{game.hints.add(id);$('#missionHint').hidden=!$('#missionHint').hidden;$('#showHint').textContent=$('#missionHint').hidden?'Necesito una pista':'Ocultar pista';});
  if(game.hints.has(id)){$('#missionHint').hidden=false;$('#showHint').textContent='Ocultar pista';}
  $('#checkMission').addEventListener('click',evaluate);
  $('#clearMission').addEventListener('click',()=>{game.selected[id]=[];$('#missionFeedback').textContent='';renderOptions();});
  $('#nextMission').addEventListener('click',()=>{if(game.earned.size===10){showCollection();return;}for(let offset=1;offset<=10;offset++){let n=(id-1+offset)%10+1;if(!game.earned.has(n)){goMission(n);return;}}});
  $('#missionCollection').addEventListener('click',showCollection);
  if(game.earned.has(id))showWin();
  const sun=$('#sunRange');if(sun){const update=()=>{const n=Number(sun.value);const scene=$('#lightScene');scene.style.setProperty('--sun-y',(10+n*.38)+'%');scene.style.setProperty('--sun-x',(65+n*.29)+'%');scene.dataset.sunset=String(n>55);};sun.addEventListener('input',update);update();}
}

/* ===== PROYECCIÓN DEL MAPA ===== */
const BOUNDS = { lonMin: -68.36, lonMax: -67.85, latMin: -23.36, latMax: -22.63 };
const LAT0 = -22.95 * Math.PI / 180;
const K = 873; // px por grado de latitud
const projX = lon => 24 + (lon - BOUNDS.lonMin) * Math.cos(LAT0) * K;
const projY = lat => 24 + (BOUNDS.latMax - lat) * K;

function haversine(a, b) {
  const R = 6371, p1 = a[0] * Math.PI / 180, p2 = b[0] * Math.PI / 180;
  const dp = p2 - p1, dl = (b[1] - a[1]) * Math.PI / 180;
  const x = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
function bearing(a, b) {
  const p1 = a[0] * Math.PI / 180, p2 = b[0] * Math.PI / 180;
  const dl = (b[1] - a[1]) * Math.PI / 180;
  const y = Math.sin(dl) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}
const compass = d => ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'][Math.round(d / 45) % 8];
const fmtCoord = v => Number(v).toFixed(6);
const distText = km => km < 1 ? Math.round(km * 1000) + ' m' : km.toFixed(2).replace('.', ',') + ' km';

function drawMap() {
  const svg = $('#map');
  svg.innerHTML = '';
  const { s, tx, ty } = state.view;
  const layer = el('g', { transform: `translate(${tx},${ty}) scale(${s})` });
  svg.appendChild(layer);

  // Cuadrícula de coordenadas
  for (let lat = -23.3; lat <= -22.7; lat += 0.2) {
    const y = projY(lat);
    layer.appendChild(el('line', { x1: 10, y1: y, x2: 440, y2: y, stroke: '#e2d7c3', 'stroke-width': 0.7 / s }));
    layer.appendChild(el('text', { x: 12, y: y - 3, fill: '#a3927c', 'font-size': 9 / s }, lat.toFixed(1) + '°S'));
  }
  for (let lon = -68.3; lon <= -67.9; lon += 0.2) {
    const x = projX(lon);
    layer.appendChild(el('line', { x1: x, y1: 10, x2: x, y2: 675, stroke: '#e2d7c3', 'stroke-width': 0.7 / s }));
    layer.appendChild(el('text', { x: x + 3, y: 672, fill: '#a3927c', 'font-size': 9 / s }, lon.toFixed(1)));
  }

  // Línea de ruta temática (orden de paradas, punto sobre el terreno)
  const pts = STOPS.stops.map(st => [projX(st.location.lng), projY(st.location.lat)]);
  layer.appendChild(el('polyline', {
    points: pts.map(p => p.join(',')).join(' '), fill: 'none',
    stroke: '#c7a77d', 'stroke-width': 1.4 / s, 'stroke-dasharray': `${5 / s} ${4 / s}`, opacity: .85
  }));

  // Punto 9: enlace al mirador del Arcoíris (3,07 km)
  const s9 = STOPS.stops.find(st => st.order === 9);
  const a = [projX(s9.location.lng), projY(s9.location.lat)];
  const b = [projX(s9.location.secondaryPoint.lng), projY(s9.location.secondaryPoint.lat)];
  layer.appendChild(el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: COLORS.ambos, 'stroke-width': 1.2 / s, 'stroke-dasharray': `${3 / s} ${2 / s}` }));
  layer.appendChild(el('circle', { cx: b[0], cy: b[1], r: 4 / s, fill: '#fff', stroke: COLORS.ambos, 'stroke-width': 1.6 / s }));
  layer.appendChild(el('text', { x: b[0] - 6 / s, y: b[1] - 7 / s, fill: COLORS.ambos, 'font-size': 8.5 / s, 'text-anchor': 'end', 'font-weight': '700' }, 'Mirador Arcoíris'));

  // Punto 10: línea de visión hacia la cumbre del Licancabur
  const s10 = STOPS.stops.find(st => st.order === 10);
  const v1 = [projX(s10.location.lng), projY(s10.location.lat)];
  const v2 = [projX(s10.location.observedPeak.lng), projY(s10.location.observedPeak.lat)];
  layer.appendChild(el('line', { x1: v1[0], y1: v1[1], x2: v2[0], y2: v2[1], stroke: '#d07a3c', 'stroke-width': 1.3 / s, 'stroke-dasharray': `${4 / s} ${3 / s}` }));
  layer.appendChild(el('polygon', {
    points: `${v2[0]},${v2[1]} ${v2[0] - 9 / s},${v2[1] + 4 / s} ${v2[0] - 3 / s},${v2[1] + 10 / s}`,
    fill: '#d07a3c', transform: `rotate(15 ${v2[0]} ${v2[1]})`
  }));
  layer.appendChild(el('path', { d: `M ${v2[0] - 7 / s} ${v2[1] + 4 / s} l ${7 / s} ${-7 / s} l ${7 / s} ${7 / s}`, fill: 'none', stroke: '#a24e20', 'stroke-width': 1.8 / s }));
  layer.appendChild(el('text', { x: v2[0] - 4 / s, y: v2[1] - 10 / s, fill: '#a24e20', 'font-size': 9 / s, 'font-weight': '800' }, 'Licancabur 5.916 m'));
  layer.appendChild(el('text', { x: (v1[0] + v2[0]) / 2, y: (v1[1] + v2[1]) / 2 - 6 / s, fill: '#a24e20', 'font-size': 8 / s }, '31,8 km ENE'));

  // Plaza de San Pedro (origen)
  const px = projX(PLAZA[1]), py = projY(PLAZA[0]);
  layer.appendChild(el('circle', { cx: px, cy: py, r: 4 / s, fill: '#2b241d' }));
  layer.appendChild(el('text', { x: px + 7 / s, y: py + 3 / s, fill: '#2b241d', 'font-size': 9 / s, 'font-weight': '800' }, 'PLAZA · origen'));

  // Marcadores de las 10 paradas (tamaño compensado ante el zoom)
  for (const st of STOPS.stops) {
    if (state.filter !== 'todos' && st.heritageType !== state.filter) continue;
    const x = projX(st.location.lng), y = projY(st.location.lat);
    const col = COLORS[st.heritageType];
    const isSel = st.order === state.selected;
    const g = el('g', { style:'cursor:pointer', tabindex:0, role:'button', 'aria-label':st.order+'. '+st.title+(game.earned.has(st.order)?', misión completada':''), 'data-stop':st.order });
    if(game.earned.has(st.order)) g.appendChild(el('circle',{cx:x,cy:y,r:14/s,fill:'none',stroke:'#ab752c','stroke-width':2.5/s}));
    if (isSel) g.appendChild(el('circle', { cx: x, cy: y, r: 15 / s, fill: col, opacity: .22 }));
    g.appendChild(el('circle', { cx: x, cy: y, r: (isSel ? 11 : 9) / s, fill: col, stroke: '#fff', 'stroke-width': (isSel ? 2.6 : 2) / s }));
    g.appendChild(el('text', { x, y: y + 3.6 / s, fill: '#fff', 'font-size': (isSel ? 11 : 9.5) / s, 'font-weight': '800', 'text-anchor': 'middle' }, st.order));
    g.appendChild(el('title', {}, st.order + '. ' + st.title + ' — ' + LABELS[st.heritageType]));
    g.addEventListener('click', () => selectStop(st.order));
    g.addEventListener('keydown', e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectStop(st.order);}});
    layer.appendChild(g);
  }

  // Rosa de los vientos y escala (fijos, fuera de la capa transformada)
  svg.appendChild(el('circle', { cx: 425, cy: 34, r: 17, fill: 'rgba(255,253,246,.9)', stroke: '#d9c8ae' }));
  svg.appendChild(el('text', { x: 425, y: 25, fill: '#8a4b2a', 'font-size': 11, 'font-weight': '800', 'text-anchor': 'middle' }, 'N'));
  svg.appendChild(el('path', { d: 'M425 27 L421 42 L425 38 L429 42 Z', fill: '#8a4b2a' }));
  const kmPx = K / 111.32; // latitud: px por km, aproximado
  const scale5 = 5 * kmPx * s;
  const barG = el('g', { transform: `translate(22, 666)` });
  barG.appendChild(el('line', { x1: 0, y1: 0, x2: scale5, y2: 0, stroke: '#2b241d', 'stroke-width': 2 }));
  barG.appendChild(el('line', { x1: 0, y1: -4, x2: 0, y2: 4, stroke: '#2b241d', 'stroke-width': 2 }));
  barG.appendChild(el('line', { x1: scale5, y1: -4, x2: scale5, y2: 4, stroke: '#2b241d', 'stroke-width': 2 }));
  barG.appendChild(el('text', { x: scale5 / 2, y: -7, fill: '#2b241d', 'font-size': 9, 'font-weight': '700', 'text-anchor': 'middle' }, '5 km'));
  svg.appendChild(barG);
}

/* ===== LISTA ===== */
function renderList() {
  const list = $('#list');
  list.innerHTML = '';
  const items = STOPS.stops.filter(st => state.filter === 'todos' || st.heritageType === state.filter);
  $('#filterLabel').textContent = state.filter === 'todos' ? 'Mostrando los 10 atractivos' : LABELS[state.filter] + ' · ' + items.length + ' parada(s)';
  for (const st of items) {
    const div = document.createElement('div');
    div.className = 'stop-item' + (st.order === state.selected ? ' selected' : '');
    div.tabIndex=0;div.setAttribute('role','button');div.setAttribute('aria-pressed',String(st.order===state.selected));
    div.innerHTML = `<span class="num" style="background:${COLORS[st.heritageType]}">${st.order}</span>
      <span class="t">${st.title}</span>
      <span class="d">${st.location.distanceFromPlazaKm.toFixed(2).replace('.', ',')} km</span>
      <span class="check">${state.heard.has(st.order) ? '🎧' : ''}${state.correct.has(st.order) ? '✓' : ''}${game.earned.has(st.order) ? '<b class="game-check" title="Misión completada"> ✦</b>' : ''}</span>`;
    div.addEventListener('click', () => selectStop(st.order));
    div.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectStop(st.order);}});
    list.appendChild(div);
  }
}

/* ===== FICHA DE PARADA ===== */
function stopAudio() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  state.speakingId = null;
  updateAudioUI();
}
function updateAudioUI() {
  const btn = $('#playAudio');
  if (!btn) return;
  btn.textContent = state.speakingId === state.selected ? '⏸ Detener audio' : '▶ Escuchar relato';
  $('#audioStatus').textContent = state.speakingId === state.selected ? 'Reproduciendo voz sintética (es-CL)…' : 'Voz IA · transcripción disponible abajo';
}
function playAudio(st) {
  if (!('speechSynthesis' in window)) {
    $('#audioStatus').textContent = 'Tu navegador no soporta síntesis de voz: abre la transcripción abajo.';
    return;
  }
  if (state.speakingId === st.order) { stopAudio(); return; }
  stopAudio();
  const u = new SpeechSynthesisUtterance(st.audio.transcript);
  u.lang = 'es-CL'; u.rate = state.rate;
  const voices = window.speechSynthesis.getVoices();
  const v = voices.find(v => /es-CL/i.test(v.lang)) || voices.find(v => /^es/i.test(v.lang));
  if (v) u.voice = v;
  u.onend = () => { state.speakingId = null; updateAudioUI(); };
  u.onerror = () => { state.speakingId = null; updateAudioUI(); };
  state.speakingId = st.order;
  window.speechSynthesis.speak(u);
  updateAudioUI();
}

function renderDetail() {
  const st = STOPS.stops.find(s => s.order === state.selected);
  const loc = st.location;
  const col = COLORS[st.heritageType];
  const isCorrect = state.correct.has(st.order);
  const chosen = state.answered[st.order];
  const mapUrl = `https://www.openstreetmap.org/?mlat=${loc.lat}&mlon=${loc.lng}#map=17/${loc.lat}/${loc.lng}`;
  const gUrl = `https://www.google.com/maps/search/?api=1&query=${loc.lat},${loc.lng}`;
  const extraPeak = loc.observedPeak
    ? `<p class="dir"><b>Objeto observado:</b> cumbre del ${loc.observedPeak.name} (${fmtCoord(loc.observedPeak.lat)}, ${fmtCoord(loc.observedPeak.lng)}, ${loc.observedPeak.altitudeMasl} msnm), a ${distText(loc.observedPeak.distanceKm)} con rumbo ${loc.observedPeak.bearingDeg.toFixed(1).replace('.', ',')}° (${compass(loc.observedPeak.bearingDeg)}). Laguna cráter: ${fmtCoord(loc.observedPeak.craterLagoon[0])}, ${fmtCoord(loc.observedPeak.craterLagoon[1])}.</p>`
    : '';
  const extraSecondary = loc.secondaryPoint
    ? `<p class="dir"><b>Segundo punto del mismo atractivo:</b> ${loc.secondaryPoint.name} (${fmtCoord(loc.secondaryPoint.lat)}, ${fmtCoord(loc.secondaryPoint.lng)}), a ${distText(loc.secondaryPoint.distanceFromPrimaryKm)} del punto principal. No los confundas: los petroglifos están en Yerbas Buenas y los estratos de colores en el mirador del Arcoíris.</p>`
    : '';

  $('#detail').innerHTML = `
    ${photoMarkup(st)}
    <div class="card-top">
      <span class="big-num" style="background:${col}">${st.order}</span>
      <span class="badge ${st.heritageType}">${ICONS[st.heritageType]} ${LABELS[st.heritageType]}</span>
      ${state.heard.has(st.order) ? '<span class="pill" style="background:#e7f4e8;color:#245a2c;border:1px solid #cbe3ce">🎧 Escuchada</span>' : ''}
    </div>
    <h2>${st.title}</h2>
    <p class="subtitle">${st.subtitle}</p>
    <div class="secondary"><b>Capa complementaria:</b> ${st.secondaryLayer}</div>

    

    <div class="box">
      <h4>📖 Relato temático</h4>
      <p class="narrative">${st.narrativeText}</p>
      <div class="audio-bar" style="margin-top:12px">
        <button class="btn primary" id="playAudio" type="button">▶ Escuchar relato</button>
        <label style="font-size:12px;color:var(--muted)">Velocidad
          <select id="rate">
            <option value="0.9">0,9x</option><option value="1" selected>1x</option>
            <option value="1.15">1,15x</option><option value="1.3">1,3x</option>
          </select>
        </label>
        <span class="audio-status" id="audioStatus"></span>
      </div>
      <details><summary>Ver transcripción completa (${st.audio.durationSeconds} s · voz ${st.audio.voiceName})</summary><p>${st.audio.transcript}</p></details>
    </div>

    ${missionMarkup(st)}
    <div class="box quiz">
      <h4>✦ Mira y clasifica: ${st.interactive.prompt}</h4>
      <div class="opts" id="opts"></div>
      <div class="feedback ${chosen ? 'show ' + (isCorrect ? 'ok' : 'no') : ''}" id="feedback">${chosen ? (isCorrect ? '✅ ' : '✕ ') + st.interactive.explanation : ''}</div>
    </div>

    <details class="location-details"><summary>📍 Ubicación exacta, coordenadas y cómo llegar</summary>
    <div class="box">
      <h4>📍 Ubicación exacta y cómo llegar</h4>
      <div class="coord-grid">
        <div class="kv"><span>Latitud</span><b>${fmtCoord(loc.lat)} °S</b></div>
        <div class="kv"><span>Longitud</span><b>${fmtCoord(loc.lng)} °O</b></div>
        <div class="kv"><span>Desde la Plaza</span><b>${distText(loc.distanceFromPlazaKm)} · ${compass(loc.bearingFromPlazaDeg)} (${loc.bearingFromPlazaDeg.toFixed(1).replace('.', ',')}°)</b></div>
        <div class="kv"><span>Radio de activación</span><b>${loc.activationRadiusMeters} m</b></div>
      </div>
      <p class="dir"><b>Dirección:</b> ${loc.address}</p>
      <p class="dir"><b>Cómo llegar:</b> ${loc.howToGetThere}</p>
      <p class="dir"><b>Dónde pararse exactamente:</b> ${loc.exactStandingPoint}</p>
      ${extraSecondary}${extraPeak}
      <div class="btnrow">
        <button class="btn" id="copyCoord" type="button">📋 Copiar coordenadas</button>
        <a class="btn" href="${mapUrl}" target="_blank" rel="noopener">🗺️ Abrir en OpenStreetMap</a>
        <a class="btn" href="${gUrl}" target="_blank" rel="noopener">📱 Google Maps</a>
        <button class="btn" id="gpsOne" type="button">📡 ¿Estoy en el punto?</button>
      </div>
      <div class="gps-msg" id="gpsMsg"></div>
      <div class="src">Fuente del punto: ${loc.coordSource}</div>
    </div></details>
    <div class="extra">
      <div class="tip"><b>🧭 Pista de campo</b>${st.tips}</div>
      <div class="tip"><b>💡 ¿Sabías que…?</b>${st.trivia}</div>
    </div>
    <div class="btnrow" style="margin-top:12px">
      <button class="btn ${state.heard.has(st.order) ? '' : 'primary'}" id="markHeard" type="button">${state.heard.has(st.order) ? '✓ Parada escuchada' : '🎧 Marcar parada como escuchada'}</button>
      <button class="btn" id="nextStop" type="button">Siguiente parada ➡</button>
    </div>`;

  // Eventos
  $('#copyCoord').addEventListener('click', () => {
    const txt = `${fmtCoord(loc.lat)}, ${fmtCoord(loc.lng)}`;
    navigator.clipboard?.writeText(txt).then(() => {
      const b = $('#copyCoord'); b.textContent = '✓ Copiado: ' + txt;
      setTimeout(() => b.textContent = '📋 Copiar coordenadas', 1800);
    }).catch(() => alert('Coordenadas: ' + txt));
  });
  $('#playAudio').addEventListener('click', () => playAudio(st));
  $('#rate').addEventListener('change', e => { state.rate = Number(e.target.value); });
  $('#markHeard').addEventListener('click', () => { state.heard.add(st.order); updateProgress(); renderList(); renderDetail(); });
  $('#nextStop').addEventListener('click', () => selectStop(st.order === 10 ? 1 : st.order + 1));
  $('#gpsOne').addEventListener('click', () => checkGPS(st));

  const opts = $('#opts');
  ['atractivo', 'geologico', 'arqueologico', 'ambos'].forEach(key => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt' + (chosen === key ? (key === st.interactive.correct ? ' right' : ' wrong') : '');
    b.textContent = ICONS[key] + ' ' + LABELS[key];
    b.addEventListener('click', () => {
      state.answered[st.order] = key;
      if (key === st.interactive.correct) state.correct.add(st.order);
      else state.correct.delete(st.order);
      renderDetail(); renderList(); updateProgress();
    });
    opts.appendChild(b);
  });
  updateAudioUI();
  const photo=$('#detail img');
  if(photo){const fallback=()=>{photo.hidden=true;photo.closest('.station-photo')?.classList.add('photo-fallback');};photo.addEventListener('error',fallback);if(photo.complete&&!photo.naturalWidth)fallback();}
  $('#rate').value=String(state.rate);
  bindMission(st);
  refreshGame();
}

function selectStop(order) {
  stopAudio();
  state.selected = order;
  const st = STOPS.stops.find(s => s.order === order);
  if (state.filter !== 'todos' && st.heritageType !== state.filter) {
    state.filter = 'todos';
    document.querySelectorAll('.fbtn').forEach(b => b.classList.toggle('active', b.dataset.filter === 'todos'));
  }
  drawMap(); renderList(); renderDetail();
  if (window.innerWidth < 961) $('#detail').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ===== UBICACIÓN GPS ===== */
function checkGPS(st) {
  const msg = $('#gpsMsg');
  const show = txt => { if (msg) { msg.closest('details').open=true; msg.textContent = txt; msg.classList.add('show'); } else alert(txt); };
  if (!navigator.geolocation) { show('Tu dispositivo no ofrece geolocalización. Usa «Abrir en OpenStreetMap» para ubicarte.'); return; }
  show('Consultando tu posición…');
  navigator.geolocation.getCurrentPosition(pos => {
    const here = [pos.coords.latitude, pos.coords.longitude];
    const d = haversine(here, [st.location.lat, st.location.lng]);
    const b = bearing(here, [st.location.lat, st.location.lng]);
    const inside = d * 1000 <= st.location.activationRadiusMeters;
    const txt = inside
      ? `✅ Estás a ${Math.round(d * 1000)} m del punto exacto: dentro del radio de activación (${st.location.activationRadiusMeters} m). La audioguía de esta parada se dispararía aquí.`
      : `📍 Estás a ${distText(d)} del punto exacto, en dirección ${compass(b)} (${b.toFixed(0)}°). Acércate a menos de ${st.location.activationRadiusMeters} m para activar la parada.`;
    show(txt);
  }, () => show('No se pudo obtener tu posición (permiso denegado o sin señal). Puedes copiar las coordenadas y abrirlas en el mapa.'), { enableHighAccuracy: true, timeout: 10000 });
}

/* ===== PROGRESO ===== */
function updateProgress() {
  const heard = state.heard.size, cor = state.correct.size;
  const cats = new Set([...state.correct].map(o => STOPS.stops.find(s => s.order === o).heritageType)).size;
  $('#progMini').textContent = `${heard}/10 escuchadas · ${cor}/10 clasificadas`;
  $('#stHeard').textContent = `🎧 ${heard} / 10 relatos escuchados`;
  $('#stQuiz').textContent = `✦ ${cor} / 10 clasificaciones correctas`;
  $('#stCat').textContent = `🏷️ ${cats} / 4 categorías practicadas`;
  $('#barHeard').style.width = (heard * 10) + '%';
  $('#cert').classList.toggle('show', heard === 10 && cor === 10);
  if (heard === 10 && cor === 10) $('#barHeard').style.background = 'linear-gradient(90deg,#e7b45c,#8ed0a5,#f6d97a)';
  saveGame();
}

/* ===== CONTROLES GLOBALES ===== */
document.querySelectorAll('.fbtn').forEach(b => b.addEventListener('click', () => {
  state.filter = b.dataset.filter;
  document.querySelectorAll('.fbtn').forEach(x => x.classList.toggle('active', x === b));
  if (state.filter !== 'todos') {
    const first = STOPS.stops.find(s => s.heritageType === state.filter);
    state.selected = first.order; stopAudio();
  }
  drawMap(); renderList(); renderDetail();
}));
$('#zoomIn').addEventListener('click', () => { state.view.s = Math.min(3, state.view.s * 1.3); drawMap(); });
$('#zoomOut').addEventListener('click', () => { state.view.s = Math.max(1, state.view.s / 1.3); clampPan(); drawMap(); });
$('#zoomReset').addEventListener('click', () => { state.view = { s: 1, tx: 0, ty: 0 }; drawMap(); });
function clampPan() {
  const maxX = 460 * (state.view.s - 1), maxY = 690 * (state.view.s - 1);
  state.view.tx = Math.min(0, Math.max(-maxX, state.view.tx));
  state.view.ty = Math.min(0, Math.max(-maxY, state.view.ty));
}
$('#map').addEventListener('wheel', e => {
  e.preventDefault();
  const s = Math.min(3, Math.max(1, state.view.s * (e.deltaY < 0 ? 1.12 : 1 / 1.12)));
  state.view.tx -= (e.offsetX - state.view.tx) * (s / state.view.s - 1);
  state.view.ty -= (e.offsetY - state.view.ty) * (s / state.view.s - 1);
  state.view.s = s; clampPan(); drawMap();
}, { passive: false });
let drag = null;
$('#map').addEventListener('pointerdown', e => { if(e.target.closest('[data-stop]')||state.view.s<=1)return; drag = { x: e.clientX, y: e.clientY, tx: state.view.tx, ty: state.view.ty }; $('#map').setPointerCapture(e.pointerId); });
$('#map').addEventListener('pointermove', e => {
  if (!drag) return;
  const rect = $('#map').getBoundingClientRect();
  state.view.tx = drag.tx + (e.clientX - drag.x) * 460 / rect.width;
  state.view.ty = drag.ty + (e.clientY - drag.y) * 690 / rect.height;
  clampPan(); drawMap();
});
$('#map').addEventListener('pointerup', () => { drag = null; });
$('#map').addEventListener('pointercancel', () => { drag = null; });
$('#gpsAll').addEventListener('click', () => {
  selectStop(state.selected);
  const box = $('#detail');
  box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => $('#gpsOne')?.click(), 350);
});

$('#startExp').addEventListener('click',()=>goMission(nextMission()));
$('#openCollection').addEventListener('click',showCollection);
$('#closeCollection').addEventListener('click',()=>$('#collectionDialog').close());
$('#collectionContinue').addEventListener('click',()=>{$('#collectionDialog').close();goMission(nextMission());});
$('#resetExp').addEventListener('click',()=>{if(!confirm('¿Reiniciar solo las misiones y sus puntos? Los relatos escuchados y clasificaciones se conservarán.'))return;game.earned.clear();game.selected={};game.failed={};game.hints.clear();$('#collectionDialog').close();goMission(1);});
drawMap(); renderList(); renderDetail(); updateProgress();
