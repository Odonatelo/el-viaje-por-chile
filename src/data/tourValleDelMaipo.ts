import { Tour, TourRoute, TourStop } from '../types';
import { MAIPO_IMG } from './maipoMedia';
import maipoDurations from './maipoDurations.json';
import { tourMaipoAltoAndino } from './tourMaipoAltoAndino';
import { tourMaipoMedioHistorico } from './tourMaipoMedioHistorico';
import { tourMaipoCosta } from './tourMaipoCosta';
import { tourMaipoGrandesCasas } from './tourMaipoGrandesCasas';
import { tourMaipoBoutiqueAutor } from './tourMaipoBoutiqueAutor';

const routes: TourRoute[] = [
  {
    id: 'ruta-bienvenida',
    order: 0,
    title: 'Ruta de Bienvenida: La Cuenca del Maipo',
    subtitle: 'Portal, río, pie franco y mesa',
    description:
      'Antes de entrar a las viñas, la audioguía interpreta la cuenca completa: el umbral desde Santiago, el río Maipo como espina dorsal, el milagro del pie franco y la mesa y la vendimia que cierran el viaje.',
    coverImage: MAIPO_IMG.valleMaipo
  },
  {
    id: 'ruta-alto-maipo',
    order: 1,
    title: 'Ruta 1: Alto Maipo Andino',
    subtitle: '12 viñas del piedemonte andino',
    description:
      'Peñalolén, Puente Alto y Pirque: el Alto Maipo y su Cabernet Sauvignon de montaña. De Cousiño Macul y Concha y Toro a Don Melchor, Almaviva y Viñedo Chadwick.',
    coverImage: MAIPO_IMG.andes
  },
  {
    id: 'ruta-central-historico',
    order: 2,
    title: 'Ruta 2: Maipo Central Histórico',
    subtitle: '7 viñas del corazón cálido',
    description:
      "Buin, Paine y Talagante: el Central Maipo y su Carmenère aterciopelado, con las casas históricas de Santa Rita, Carmen, Undurraga y Tarapacá, y las microbodegas de Potrero Seco, Caviahue y Ricardo Lowick.",
    coverImage: MAIPO_IMG.maipoCarmenere
  },
  {
    id: 'ruta-pacific-costa',
    order: 3,
    title: 'Ruta 3: Pacific Maipo e Isla de Maipo',
    subtitle: '7 viñas de la brisa oceánica',
    description:
      "Isla de Maipo, Padre Hurtado y Melipilla: el Pacific Maipo y sus blancos de tensión salina. De la histórica De Martino y la orgánica TerraMater a la microbodega Teillery, Santa Ema, Rukumilla, Odfjell y Chocalán.",
    coverImage: MAIPO_IMG.islaDeMaipo
  },
  {
    id: 'ruta-grandes-casas',
    order: 4,
    title: "Ruta 4: grandes Casas y Patrimonio",
    subtitle: 'San Pedro, Santa Carolina, Cono Sur y Terranova/Escudo Rojo',
    description:
      'La columna vertebral exportadora del vino chileno: las casas fundacionales San Pedro (1865) y Santa Carolina (1875), la nueva generación de Cono Sur (1993) y el proyecto chileno del grupo Rothschild, Terranova Wines / Escudo Rojo.',
    coverImage: MAIPO_IMG.vinoBotella
  },
  {
    id: 'ruta-boutique-autor',
    order: 5,
    title: 'Ruta 5: Boutique, Biodinámica y de Autor',
    subtitle: '6 proyectos de escala humana',
    description:
      'La cara más humana y experimental del valle: Antiyal y la biodinámica pionera, Gandolini, Laurent, Monte María, Viñateros de Raíz y la cocina de La Cantina Fantástica.',
    coverImage: MAIPO_IMG.uvasCarmenere
  }
];

const bienvenidaStops: TourStop[] = [
  {
    id: 'stop-maipo-portal',
    order: 1,
    title: "El portal del valle: Santiago se abre a la cuenca",
    subtitle: "De la ciudad al piedemonte: el umbral de la cuna del vino",
    category: 'viewpoint',
    location: {
      lat: -33.6119,
      lng: -70.5756,
      address: 'Acceso al valle por Puente Alto, Región Metropolitana (coordenadas aproximadas)'
    },
    triggerRadiusMeters: 150,
    narrativeText:
      "En menos de una hora desde el centro de Santiago, la ciudad se desarma y aparece el valle. Ese es el primer privilegio del Maipo: la inmediatez. Aquí el explorador deja atrás el ruido financiero y entra a una cuenca encajonada entre la cordillera de los Andes y los cordones de la Cordillera de la Costa. Piensa el paisaje como una gran sala de maduración natural: el clima mediterráneo semiárido del valle, con apenas 313 a 350 milímetros de lluvia al año concentrados entre abril y septiembre, una media anual de 15 °C y veranos de 25 °C con máximas de 29 a 30 °C, ofrece las métricas que la vid necesita. Esta geografía no es un decorado: es el motor de todo lo que viene. Antes de bajar a las viñas, respira y ubícate: estás entrando al núcleo fundacional de la vitivinicultura de Sudamérica.",
    audio: {
      type: 'ai_generated',
      durationSeconds: 150,
      voiceName: 'Kore',
      transcript:
        "En menos de una hora desde el centro de Santiago, la ciudad se desarma y aparece el valle. Ese es el primer privilegio del Maipo: la inmediatez. Entramos a una cuenca encajonada entre la cordillera de los Andes y los cordones de la Cordillera de la Costa. El clima mediterráneo semiárido, con apenas trescientos a trescientos cincuenta milímetros de lluvia al año, una media de quince grados y veranos de veinticinco, ofrece las métricas que la vid necesita. Respira: estás entrando al núcleo fundacional de la vitivinicultura de Sudamérica."
    },
    images: [
      {
        id: 'img-maipo-portal-1',
        url: MAIPO_IMG.valleMaipo,
        caption: 'El valle del Maipo visto desde el umbral de la cuenca',
        isPrimary: true
      }
    ],
    socialLinks: {},
    documents: [],
    tips: 'Sal temprano desde Santiago: en hora punta el acceso por Puente Alto se congestiona y se pierde la mejor luz de la mañana, la preferida para fotografiar los viñedos.',
    trivia: '¿Sabías que el Maipo es la zona con más viñas abiertas al turismo de todo Chile? Solo en esta denominación de origen hay 36 viñas que reciben visitantes de forma formal, una densidad que no se repite en ningún otro valle del país. Eso significa que en pocos kilómetros puedes pasar de una bodega histórica a una boutique, catando vinos de un mismo territorio. Es como un museo al aire libre del vino chileno.',
    estimatedStayMinutes: 20
  },
  {
    id: 'stop-maipo-rio-espina',
    order: 2,
    title: 'El Río Maipo: la Espina Dorsal del Terroir',
    subtitle: 'Agua andina, canales ancestrales y el riego que ordena el valle',
    category: 'nature',
    location: {
      lat: -33.639,
      lng: -70.577,
      address: 'Ribera del río Maipo, sector Pirque (coordenadas aproximadas)'
    },
    triggerRadiusMeters: 140,
    narrativeText:
      'Todo el valle se explica por este río. El Maipo nace a 900 metros sobre el nivel del mar, en las laderas del volcán Maipú, y recorre 250 kilómetros hasta el océano Pacífico; su principal afluente, el río Mapocho, le entrega el agua que desciende de la cordillera frente a Santiago. Mira el cauce: es la columna vertebral que organiza los suelos, los pueblos y las viñas. Mucho antes de los châteaux bordeleses, los picunches cultivaban estas riberas y el Imperio Inca complicó su agricultura con un entramado de canales de riego que sentó las bases hidráulicas del territorio. Esa obra sobrevive: hoy riega los mismos cuadros que dan el Cabernet Sauvignon más reputado de Chile. Detente en la ribera y escucha: el sonido del agua andina es, literalmente, la materia prima del vino que vas a probar.',
    audio: {
      type: 'ai_generated',
      durationSeconds: 145,
      voiceName: 'Fenrir',
      transcript:
        'Todo el valle se explica por este río. El Maipo nace a novecientos metros sobre el nivel del mar, en las laderas del volcán Maipú, y recorre doscientos cincuenta kilómetros hasta el Pacífico; su afluente, el río Mapocho, le entrega el agua de la cordillera. Es la columna vertebral que organiza suelos, pueblos y viñas. Los picunches cultivaban estas riberas y los incas tejieron canales de riego que sentaron las bases hidráulicas del valle. El sonido del agua andina es, literalmente, la materia prima del vino que vas a probar.'
    },
    images: [
      {
        id: 'img-maipo-rio-1',
        url: MAIPO_IMG.rioMaipo,
        caption: 'El río Maipo, espina dorsal de la cuenca vitivinícola',
        isPrimary: true
      },
      {
        id: 'img-maipo-rio-2',
        url: MAIPO_IMG.rioMaipoDesembocadura,
        caption: 'La desembocadura del Maipo: el valle entrega sus aguas al océano',
        isPrimary: false
      }
    ],
    socialLinks: {},
    documents: [],
    tips: 'No te bañes: el Maipo es un río de régimen andino, frío y de caudal variable. Disfrútalo desde la ribera y respeta los senderos habilitados.',
    trivia: "¿Sabías que parte del riego del Maipo viene de canales heredados de tiempos prehispánicos? Aquellos surcos antiguos siguen llevando agua a los viñedos, ahora en convivencia con más de 10 000 hectáreas regadas con goteo de alta precisión. La técnica moderna existe para enfrentar una sequía que se ha vuelto larga y severa. Así, la memoria del agua y la tecnología del presente trabajan en el mismo campo.",
    estimatedStayMinutes: 25
  },
  {
    id: 'stop-maipo-pie-franco',
    order: 3,
    title: 'El Milagro del Pie Franco: la Vid que Nunca Conoció la Filoxera',
    subtitle: 'De la misa de 1555 a las uvas nobles de 1851 y un blindaje natural',
    category: 'history',
    location: {
      lat: -33.6455,
      lng: -70.585,
      address: 'Viñedo histórico del valle, sector Pirque–Puente Alto (coordenadas aproximadas)'
    },
    triggerRadiusMeters: 120,
    narrativeText:
      'Párate junto a una parra vieja y mira sus raíces: aquí está el tesoro del Maipo. La historia comienza en 1540, cuando llegaron las primeras vides de Vitis vinifera para abastecer el vino de misa; en 1555 se registró la primera acta oficial de producción vitivinícola de Chile. Durante los siglos XVII y XVIII, la Orden Jesuita establecida en Buin impulsó las bodegas hasta su expulsión en 1767. Pero la gran metamorfosis llegó en 1851, cuando Don Silvestre Ochagavía introdujo desde Francia las uvas nobles —Cabernet Sauvignon, Merlot, Carmenère, Pinot Noir, Sauvignon Blanc y Semillón— y transformó para siempre la vocación del valle. Y entonces ocurrió el milagro: a partir de 1860, la filoxera arrasó los viñedos de Europa. Chile, blindado por el desierto al norte, los glaciares al sur, los Andes al este y el Pacífico al oeste, quedó libre del insecto. Sus parras siguieron creciendo sobre sus propias raíces: cultivo «en pie franco». Ese privilegio biológico, único en el mundo del vino, es la razón por la que hoy puedes tocar una vid centenaria sin injerto.',
    audio: {
      type: 'ai_generated',
      durationSeconds: 175,
      voiceName: 'Puck',
      transcript:
        'Párate junto a una parra vieja y mira sus raíces: aquí está el tesoro del Maipo. En mil quinientos cuarenta llegaron las primeras vides para el vino de misa; en mil quinientos cincuenta y cinco se registró la primera acta vitivinícola de Chile. La gran metamorfosis llegó en mil ochocientos cincuenta y uno, cuando Silvestre Ochagavía introdujo desde Francia las uvas nobles. Y entonces ocurrió el milagro: a partir de mil ochocientos sesenta, la filoxera arrasó los viñedos de Europa, pero Chile, blindado por el desierto al norte, los glaciares al sur, los Andes y el Pacífico, quedó libre del insecto. Sus parras siguieron creciendo sobre sus propias raíces: cultivo en pie franco. Ese privilegio biológico es la razón por la que hoy puedes tocar una vid centenaria sin injerto.'
    },
    images: [
      {
        id: 'img-maipo-piefranco-1',
        url: MAIPO_IMG.maipoVinas,
        caption: 'Viñedo de parras en pie franco: vides sobre sus propias raíces',
        isPrimary: true
      },
      {
        id: 'img-maipo-piefranco-2',
        url: MAIPO_IMG.uvasCarmenere,
        caption: 'Racimos de Carmenère, la cepa redescubierta en el valle',
        isPrimary: false
      }
    ],
    socialLinks: {},
    documents: [],
    tips: 'Cuando visites una viña, pide expresamente ver sus «parras antiguas» o bloques «ungrafted»: suelen albergar las cepas históricas y son el mejor lugar para entender esta historia.',
    trivia: '¿Sabías que la cepa Carmenère, que se creía extinguida en el mundo, fue redescubierta en el Maipo? En 1994, el especialista francés Jean-Michel Boursiquot identificó estas parras, que habían viajado a Chile confundidas con otra variedad. La plaga que arrasó los viñedos europeos en el siglo XIX la había borrado del mapa, salvo aquí. Hoy el Carmenère es el gran emblema del vino chileno, y esta historia es su mejor prueba.',
    estimatedStayMinutes: 25
  },
  {
    id: 'stop-maipo-mesa-vendimia',
    game: {
      src: '/juegos/maipo/juego-vinedo-del-maipo.html',
      title: 'Crea tu viña del Maipo',
      subtitle: 'Del río a la copa · 2–3 minutos',
      description: 'Elige dónde plantar tu viña, decide cuándo vendimiar y descubre el perfil de tu vino. Al final podrás armar una ruta de visitas por el valle.',
      ctaLabel: 'Crear mi viña del Maipo',
    },
    order: 4,
    title: 'La Mesa y la Vendimia: el Cierre del Viaje',
    subtitle: 'Gastronomía, fiestas de la vendimia y el valle sostenible',
    category: 'gastronomy',
    location: {
      lat: -33.664,
      lng: -70.927,
      address: 'Talagante / Isla de Maipo, cierre del circuito (coordenadas aproximadas)'
    },
    triggerRadiusMeters: 160,
    narrativeText:
      "El recorrido se cierra a la mesa. El vino del Maipo no se entiende sin su cocina: asados campestres de tres tiempos, almuerzos maridados, micro-apicultores, talleres de chocolatería artesanal y las centenarias bodegas de chicha de uva de Isla de Maipo. Y una vez al año todo esto estalla en las Fiestas de la Vendimia, cuando el valle celebra la recolección de los racimos: en 2026 se esperan la Vendimia San Francisco de El Monte (7 y 8 de marzo), la Fiesta de la Vendimia Isla de Maipo (28 y 29 de marzo), la Fiesta del Vino de Pirque por sus 100 años (11 y 12 de abril) y la IV Vendimia del Valle del Maipo (17, 18 y 19 de abril), entre otras. Detrás de la fiesta hay un compromiso: el Sello Vendimia ordena la sostenibilidad en seis ámbitos, y la industria ha tecnificado más de 10 000 hectáreas con riego por goteo de alta precisión en el marco del Fondo de Agua Santiago-Maipo. Concha y Toro restaura con más de 7000 árboles nativos; Santa Rita certifica el 100 % de sus viñedos; De Martino cultiva en mínima intervención. Brinda por el valle: has recorrido su geografía y su historia en una copa.",
    audio: {
      type: 'ai_generated',
      durationSeconds: 180,
      voiceName: 'Kore',
      transcript:
        'El recorrido se cierra a la mesa. El vino del Maipo no se entiende sin su cocina: asados campestres, almuerzos maridados, chocolatería artesanal y las centenarias bodegas de chicha de uva de Isla de Maipo. Una vez al año todo estalla en las Fiestas de la Vendimia, cuando el valle celebra la recolección de los racimos. Y detrás de la fiesta hay un compromiso: el Sello Vendimia ordena la sostenibilidad, y más de diez mil hectáreas se han tecnificado con riego por goteo. Concha y Toro restaura con árboles nativos, Santa Rita certifica sus viñedos, De Martino cultiva con mínima intervención. Brinda por el valle: has recorrido su geografía y su historia en una copa.'
    },
    images: [
      {
        id: 'img-maipo-mesa-1',
        url: MAIPO_IMG.cata,
        caption: 'La cata y la mesa: el cierre gastronómico del valle del Maipo',
        isPrimary: true
      },
      {
        id: 'img-maipo-mesa-2',
        url: MAIPO_IMG.barricas,
        caption: 'Barricas de roble en una bodega del valle',
        isPrimary: false
      }
    ],
    socialLinks: {
      website: 'https://www.elviaje.cl'
    },
    documents: [],
    tips: 'Si viajas en marzo o abril, revisa las fechas de las vendimias: son la mejor puerta de entrada a la cultura del valle, pero conviene reservar con anticipación.',
    trivia: '¿Sabías que las Fiestas de la Vendimia del Maipo se ajustan a un manual de buenas prácticas? Para recibir el llamado Sello Vendimia, cada celebración debe cumplir con seis ámbitos obligatorios de calidad y seguridad. La idea es que la fiesta no solo sea alegre, sino también ordenada y respetuosa con el valle y su gente. Cuando participes en una, estarás dentro de una tradición cuidada con reglas claras.',
    estimatedStayMinutes: 40
  }
];

const altoIntro: TourStop = {
  id: 'stop-maipo-alto',
  order: 5,
  title: 'Alto Maipo: el Piedemonte Andino',
  subtitle: 'Suelos coluviales, amplitud térmica y la cuna del Cabernet Sauvignon',
  category: 'viewpoint',
  location: {
    lat: -33.6,
    lng: -70.58,
    address: 'Piedemonte andino, Puente Alto–Pirque (coordenadas aproximadas)'
  },
  triggerRadiusMeters: 160,
  narrativeText:
    "Sube la vista: el Alto Maipo, o Maipo Andes, se levanta entre los 400 y 800 metros de altitud, justo al pie de la montaña. Aquí ocurre un fenómeno clave: las brisas térmicas circulan entre el plano del valle y las laderas, refrescando la primavera y el verano y atemperando el invierno. Súmale baja humedad relativa y alta radiación solar, y tendrás una sanidad foliar excepcional, ideal incluso para el cultivo orgánico. Los suelos son de origen coluvial —depósitos angulares que la gravedad dejó al pie del monte— y aluvial, marcadamente rocosos y pobres en materia orgánica: el estrés hídrico perfecto para concentrar antocianos y taninos. El rey aquí es el Cabernet Sauvignon, que representa el 52 % de la superficie total del valle con más de 6400 hectáreas, y encuentra su feudo indiscutido en estas terrazas de Puente Alto y Pirque. En la copa, lo reconocerás por el cassis, el higo maduro, el grafito y ese característico matiz mentolado o de cedro fresco que solo da la montaña.",
  audio: {
    type: 'ai_generated',
    durationSeconds: 165,
    voiceName: 'Charon',
    transcript:
      "Sube la vista: el Alto Maipo se levanta entre los cuatrocientos y los ochocientos metros de altitud, al pie de la montaña. Las brisas térmicas circulan entre el valle y las laderas, refrescando el verano. Sus suelos coluviales, rocosos y pobres en materia orgánica, imponen el estrés hídrico perfecto para concentrar antocianos y taninos. Aquí reina el Cabernet Sauvignon, que ocupa el cincuenta y dos por ciento de la superficie del valle, con más de seis mil cuatrocientas hectáreas, y encuentra su feudo en Puente Alto y Pirque. En la copa, lo reconocerás por el cassis, el higo maduro, el grafito y ese matiz mentolado que solo da la montaña."
  },
  images: [
    {
      id: 'img-maipo-alto-1',
      url: MAIPO_IMG.andes,
      caption: "Viñedos del Alto Maipo al pie de la cordillera de los Andes",
      isPrimary: true
    }
  ],
  socialLinks: {},
  documents: [],
  tips: "En el Alto Maipo las noches son notablemente más frías que los días: lleva una capa de abrigo incluso en verano para los atardeceres con maridaje.",
  trivia: '¿Sabías que el aroma a pimienta negra de algunos Syrah del Maipo tiene una explicación natural? El responsable es un compuesto llamado rotundone, que se potencia gracias a las corrientes frías que bajan de la cordillera por las noches. Es decir, no es un sabor añadido: lo produce el propio clima del lugar. Por eso cada sorbo guarda una huella del paisaje donde nació la uva.',
  estimatedStayMinutes: 30
};

const centralIntro: TourStop = {
  id: 'stop-maipo-central',
  order: 18,
  title: 'Central Maipo: el Corazón Cálido del Carmenère',
  subtitle: 'Buin, Paine y Talagante: la depresión intermedia y sus suelos aluviales',
  category: 'history',
  location: {
    lat: -33.7329,
    lng: -70.7419,
    address: 'Sector Buin, Central Maipo (coordenadas aproximadas)'
  },
  triggerRadiusMeters: 160,
  narrativeText:
    'Baja del piedemonte y entra al Central Maipo, o Maipo Medio: la depresión intermedia, a unos 550 metros de altitud, donde viven Buin, Paine y Talagante. Este es el microclima más cálido y soleado de todo el valle, y aquí la protagonista absoluta es la Carmenère. Al ser una cepa de ciclo fenólico largo y maduración tardía, necesita el calor acumulado de la depresión para degradar sus metoxipirazinas y suavizar sus taninos. Cuando alcanza la madurez justa entrega vinos aterciopelados, con ciruela negra, chocolate amargo y especias dulces. Los suelos también cambian: son aluviales profundos, creados por el arrastre histórico de los ríos, y su formación estelar es la tercera y cuarta terraza aluvial de cantos rodados. Esa combinación es la responsable de la redondez y la elegancia tánica del Cabernet Sauvignon de la denominación, y del perfil carnoso, frutal y de taninos pulidos de sus tintos. Aquí el Burdeos se siente cómodo: también hay Merlot y Malbec.',
  audio: {
    type: 'ai_generated',
    durationSeconds: 165,
    voiceName: 'Kore',
    transcript:
      'Baja del piedemonte y entra al Central Maipo, la depresión intermedia, a unos quinientos cincuenta metros, donde viven Buin, Paine y Talagante. Es el microclima más cálido y soleado del valle, y aquí la protagonista absoluta es la Carmenère. Al ser una cepa de maduración tardía, necesita este calor para suavizar sus taninos. Cuando madura bien entrega vinos aterciopelados, con ciruela negra, chocolate amargo y especias dulces. Los suelos son aluviales profundos, con la tercera y cuarta terraza de cantos rodados que dan al Cabernet Sauvignon del valle su redondez y elegancia tánica.'
  },
  images: [
    {
      id: 'img-maipo-central-1',
      url: MAIPO_IMG.maipoCarmenere,
      caption: 'Viñas del Central Maipo: el corazón cálido del Carmenère',
      isPrimary: true
    },
    {
      id: 'img-maipo-central-2',
      url: MAIPO_IMG.carmenere,
      caption: 'La Carmenère, cepa emblema del Maipo Medio',
      isPrimary: false
    }
  ],
  socialLinks: {},
  documents: [],
  tips: 'Combina la visita a Buin o Paine con un almuerzo campestre: los Carmenère del Maipo Medio piden platos de sabor intenso, como asados de tres tiempos.',
  trivia: '¿Sabías que los suelos del Maipo guardan siglos de historia en sus piedras? Las terrazas de cantos rodados se formaron por el arrastre milenario de los ríos que bajaban de la montaña. Sobre esas capas bien drenadas crecen los grandes Cabernet del valle, que toman de allí su carácter. Es la geología, y no solo el clima, la que firma cada botella.',
  estimatedStayMinutes: 30
};

const pacificIntro: TourStop = {
  id: 'stop-maipo-pacific',
  order: 26,
  title: 'Pacific Maipo: la Brisa del Océano',
  subtitle: 'Isla de Maipo y Melipilla: frescura, salinidad y las cepas blancas',
  category: 'nature',
  location: {
    lat: -33.75,
    lng: -70.92,
    address: 'Isla de Maipo, Pacific Maipo (coordenadas aproximadas)'
  },
  triggerRadiusMeters: 160,
  narrativeText:
    'Hacia el oeste el valle se abre y llega la brisa. El Pacific Maipo, también llamado Maipo Costa o Maipo Bajo, ocupa las estribaciones de la Cordillera de la Costa y las localidades de Isla de Maipo y Melipilla. Recibe las brisas marinas y las neblinas matinales del Pacífico, lo que genera un régimen térmico más fresco y suelos sedimentario-aluviales con mayores contenidos de arena, limo y arcilla. Aquí cambia el color del vino: es el reino de los blancos. El Chardonnay, con alrededor de 950 hectáreas, logra un equilibrio notable entre piña fresca, cítricos y manzana verde, con una textura cremosa atravesada por acidez mineral. El Sauvignon Blanc muestra un perfil afilado, marcadamente cítrico, con pomelo blanco y un sutil pimentón verde. Y hay una joya histórica: el Semillón, que vive un renacimiento en Isla de Maipo con parras ancestrales en pie franco, dando blancos de acidez salina y una capacidad de guarda de décadas. Los tioles volátiles de los blancos costeros se preservan gracias a las frías neblinas matinales.',
  audio: {
    type: 'ai_generated',
    durationSeconds: 165,
    voiceName: 'Puck',
    transcript:
      'Hacia el oeste el valle se abre y llega la brisa. El Pacific Maipo ocupa las estribaciones de la Cordillera de la Costa, en Isla de Maipo y Melipilla. Recibe las brisas marinas y las neblinas matinales del Pacífico, lo que genera un régimen más fresco y suelos con más arena, limo y arcilla. Aquí cambia el color del vino: es el reino de los blancos. El Chardonnay logra piña fresca, cítricos y manzana verde; el Sauvignon Blanc es afilado y cítrico. Y hay una joya histórica: el Semillón, con parras ancestrales en pie franco que dan blancos de acidez salina y guarda de décadas.'
  },
  images: [
    {
      id: 'img-maipo-pacific-1',
      url: MAIPO_IMG.islaDeMaipo,
      caption: 'Isla de Maipo, puerta del Pacific Maipo y sus cepas blancas',
      isPrimary: true
    }
  ],
  socialLinks: {},
  documents: [],
  tips: 'Si tu ruta incluye el Pacific Maipo, reserva la cata de blancos para la mañana: las neblinas costeras y la luz fresca realzan su tensión cítrico-salina.',
  trivia: '¿Sabías que el Semillón, casi olvidado en el mundo, vive un renacimiento en Isla de Maipo? Estas parras ancestrales crecen en pie franco, es decir, sobre sus propias raíces y sin injerto. Por eso se las considera un fósil vivo del vino chileno, una joya que sobrevivió a las plagas que arrasaron los viñedos europeos. Catarlo es probar un capítulo poco conocido de nuestra historia vitivinícola.',
  estimatedStayMinutes: 30
};

const sequence = [
  { routeId: 'ruta-bienvenida', stops: bienvenidaStops },
  { routeId: 'ruta-alto-maipo', stops: [altoIntro, ...tourMaipoAltoAndino.stops] },
  { routeId: 'ruta-central-historico', stops: [centralIntro, ...tourMaipoMedioHistorico.stops] },
  { routeId: 'ruta-pacific-costa', stops: [pacificIntro, ...tourMaipoCosta.stops] },
  { routeId: 'ruta-grandes-casas', stops: tourMaipoGrandesCasas.stops },
  { routeId: 'ruta-boutique-autor', stops: tourMaipoBoutiqueAutor.stops }
];

let orderCounter = 0;
const biodiversityRadii: Record<string, number> = {
  'stop-maipo-portal': 12,
  'stop-maipo-rio-espina': 8,
  'stop-maipo-alto': 12,
  'stop-alto-quebrada-macul': 8,
  'stop-maipo-pacific': 8,
  'stop-costa-odfjell': 8,
  'stop-boutique-antiyal': 8,
};
const stops: TourStop[] = sequence.flatMap(({ routeId, stops: routeStops }) =>
  routeStops.map((stop) => ({
    ...stop,
    routeId,
    order: ++orderCounter,
    audio: {
      ...stop.audio,
      type: 'ai_generated' as const,
      voiceName: 'Catalina y Lorenzo (voces neuronales es-CL)',
      url: `/audio/maipo/${stop.id}.mp3`,
      durationSeconds: (maipoDurations as Record<string, number>)[stop.id],
    },
    ...(biodiversityRadii[stop.id] ? {
      biodiversityWidget: { enabledByDefault: true, radiusKm: biodiversityRadii[stop.id] },
    } : {}),
  }))
);

export const tourValleDelMaipo: Tour = {
  id: 'tour-valle-del-maipo',
  title: "Valle del Maipo: la cuna del vino chileno",
  tagline:
    "Audioguía oficial de El Viaje Por Chile • Una sola audioguía, seis rutas conectadas y las 36 viñas de la cuenca fundacional de la vitivinicultura sudamericana",
  description:
    "La audioguía del proyecto «El viaje del explorador por la cuna del vino chileno» reúne seis recorridos y 36 viñas abiertas al enoturismo en el valle del Maipo. Empieza por la ruta de bienvenida para descubrir cómo el río, las vides de pie franco y la vendimia han marcado la vida de la cuenca. Luego, elige entre el Alto Maipo andino, el Maipo central histórico, el sector de influencia costera y la isla de Maipo, las grandes casas del vino o las viñas de pequeña escala, biodinámicas y de autor. Cada viña tiene su propia parada de escucha.",
  theme:
    'El valle del Maipo es la cuna del vino chileno: una cuenca donde el agua andina, el suelo y una vid que nunca conoció la filoxera escribieron la identidad de todo un país, y una sola audioguía que la recorre en seis rutas.',
  tora: {
    tematica:
      'El valle se interpreta como una sola obra ordenada en seis rutas: el río Maipo estructura el terroir, la historia y las comunidades, de modo que cada copa y cada viña remite a un lugar y a un relato concreto.',
    organizada:
      'El relato avanza de lo general a lo particular: primero la Ruta de Bienvenida con la cuenca y el río, el milagro del pie franco y la mesa, y luego las cinco rutas de viñas —Andino, Central, Pacific, Grandes Casas y Boutique— cada una con su propio orden y su hilo temático.',
    relevante:
      'Vuelve tangible lo que el visitante bebe: cada aroma (cassis, menta, sal, ciruela) se ancla a un suelo, a un clima y a la historia de la viña que lo produce, y el vino deja de ser producto para volverse territorio.',
    amena:
      'Se apoya en relatos breves, en leyendas como la del Casillero del Diablo y en pistas sensoriales simples, para que mirar, oler y probar sea parte del paseo y no una clase.'
  },
  coverImage: MAIPO_IMG.valleMaipo,
  city: 'Valle del Maipo, Región Metropolitana',
  country: 'Chile',
  category: 'food',
  language: 'Español',
  durationMinutes: 2180,
  distanceKm: 455,
  difficulty: 'easy',
  rating: 4.9,
  reviewsCount: 58,
  featured: true,
  routes,
  published: true,
  createdAt: '2026-10-09T12:00:00Z',
  updatedAt: '2026-10-10T12:00:00Z',
  author: {
    name: 'Equipo El Viaje',
    avatar: '/entorno/Recurso-6.png',
    role: 'Plataforma Oficial de Interpretación del Patrimonio',
    bio: 'Audioguías y rutas autoguiadas diseñadas por El Viaje Por Chile: interpretamos cada lugar como una obra única y diseñamos la experiencia que cabe para quien la vive.',
    verified: true
  },
  socialLinks: {
    instagram: 'https://instagram.com/elviaje.cl',
    youtube: 'https://youtube.com/@elviajecl',
    website: 'https://www.elviaje.cl'
  },
  generalDocuments: [
    {
      id: 'doc-guia-definitiva-valle-del-maipo',
      name: 'Guía Definitiva del Valle del Maipo - El Viaje del Explorador por la Cuna del Vino Chileno.pdf',
      type: 'guide',
      url: '/pdf/guia-definitiva-valle-del-maipo.pdf',
      size: '237 KB',
      description: 'Guía oficial de la plataforma: terroir del Alto Maipo, Central y Pacific Maipo, la historia de la cuna del vino chileno y las 36 viñas abiertas al enoturismo.'
    }
  ],
  stops
};