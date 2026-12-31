// Selección editorial manual para el circuito Llanquihue. Los resúmenes son paráfrasis.
// Se consultó la primera opinión destacada de 5 burbujas de cada ficha de Tripadvisor.
// La fecha de visita es la que figura en esa selección, no la fecha de publicación.
export interface TripadvisorAttraction {
  id: string;
  name: string;
  locality: string;
  category: string;
  lat: number;
  lng: number;
  rating: number;
  reviewCount: number;
  reviewRating: 5;
  visitDate: string;
  reviewer: string;
  summary: string;
  url: string;
  coordinateSource: string;
}
export const TRIPADVISOR_CHECKED = '31 de diciembre de 2026';
export const LLANQUIHUE_TRIPADVISOR: TripadvisorAttraction[] = [
  {
    "id": "lago-llanquihue",
    "name": "Lago Llanquihue",
    "locality": "Puerto Varas · punto de referencia en la costanera",
    "category": "Paisaje lacustre",
    "lat": -41.31716,
    "lng": -72.98161,
    "rating": 4.7,
    "reviewCount": 3396,
    "reviewRating": 5,
    "visitDate": "octubre de 2026",
    "reviewer": "Gareth C",
    "summary": "Disfrutó de una vista excepcional del Osorno nevado bajo un cielo despejado y del paseo a orillas del lago.",
    "url": "https://www.tripadvisor.cl/Attraction_Review-g294299-d314447-Reviews-Lago_Llanquihue-Puerto_Varas_Los_Lagos_Region.html",
    "coordinateSource": "Coordenadas de la parada 1 de la audioguía"
  },
  {
    "id": "museo-pablo-fierro",
    "name": "Museo Pablo Fierro",
    "locality": "Puerto Varas",
    "category": "Arte y patrimonio",
    "lat": -41.32273,
    "lng": -72.97537,
    "rating": 4.3,
    "reviewCount": 792,
    "reviewRating": 5,
    "visitDate": "julio de 2026",
    "reviewer": "Albany____",
    "summary": "Recomienda la experiencia artística y destaca el sistema de aporte voluntario y el registro de visitantes.",
    "url": "https://www.tripadvisor.cl/Attraction_Review-g294299-d3265901-Reviews-Museo_Pablo_Fierro-Puerto_Varas_Los_Lagos_Region.html",
    "coordinateSource": "https://mapcarta.com/W320690319"
  },
  {
    "id": "iglesia-puerto-varas",
    "name": "Iglesia Sagrado Corazón de Jesús",
    "locality": "Puerto Varas",
    "category": "Monumento histórico",
    "lat": -41.320557,
    "lng": -72.986115,
    "rating": 4.2,
    "reviewCount": 448,
    "reviewRating": 5,
    "visitDate": "enero de 2023",
    "reviewer": "pablucho35",
    "summary": "Elogia el interior conservado, las vistas y la acogida durante la misa; observó que el exterior requería mantenimiento.",
    "url": "https://www.tripadvisor.cl/Attraction_Review-g294299-d3482428-Reviews-Iglesia_Sagrado_Corazon_de_Jesus-Puerto_Varas_Los_Lagos_Region.html",
    "coordinateSource": "https://mapcarta.com/W96310746"
  },
  {
    "id": "playa-los-cisnes",
    "name": "Playa Los Cisnes",
    "locality": "Llanquihue · sector de la costanera (ubicación referencial)",
    "category": "Playa y paseo",
    "lat": -41.25732,
    "lng": -73.00314,
    "rating": 4.2,
    "reviewCount": 13,
    "reviewRating": 5,
    "visitDate": "febrero de 2023",
    "reviewer": "Viviana M",
    "summary": "Valoró el descanso en la playa, el agua tranquila y la posibilidad de pasear entre puestos de artesanía y comida.",
    "url": "https://www.tripadvisor.cl/Attraction_Review-g7614096-d12377701-Reviews-Playa_Los_Cisnes-Llanquihue_Los_Lagos_Region.html",
    "coordinateSource": "https://mapcarta.com/W1483591581"
  },
  {
    "id": "museo-colonial",
    "name": "Museo Colonial Alemán",
    "locality": "Frutillar Bajo",
    "category": "Museo de historia",
    "lat": -41.13241,
    "lng": -73.03025,
    "rating": 4.4,
    "reviewCount": 615,
    "reviewRating": 5,
    "visitDate": "julio de 2026",
    "reviewer": "Albany____",
    "summary": "Encontró el museo atractivo y entretenido.",
    "url": "https://www.tripadvisor.cl/Attraction_Review-g294293-d1978369-Reviews-Museo_Colonial_Aleman-Frutillar_Los_Lagos_Region.html",
    "coordinateSource": "https://mapcarta.com/W139980279"
  },
  {
    "id": "muelle-frutillar",
    "name": "Muelle Frutillar",
    "locality": "Frutillar Bajo",
    "category": "Mirador lacustre",
    "lat": -41.13587,
    "lng": -73.02632,
    "rating": 4.5,
    "reviewCount": 823,
    "reviewRating": 5,
    "visitDate": "agosto de 2026",
    "reviewer": "Inlovewiththeworld",
    "summary": "Describe una mañana lluviosa muy apacible, ideal para contemplar el entorno sin apuro.",
    "url": "https://www.tripadvisor.cl/Attraction_Review-g294293-d7262604-Reviews-Muelle_Frutillar-Frutillar_Los_Lagos_Region.html",
    "coordinateSource": "https://mapcarta.com/es/N983656427"
  },
  {
    "id": "teatro-del-lago",
    "name": "Teatro del Lago",
    "locality": "Frutillar Bajo",
    "category": "Artes escénicas",
    "lat": -41.13944,
    "lng": -73.02533,
    "rating": 4.6,
    "reviewCount": 957,
    "reviewRating": 5,
    "visitDate": "octubre de 2026",
    "reviewer": "Marcelo S",
    "summary": "Recomienda la visita guiada por la arquitectura contemporánea, su buen estado y la experiencia de la guía.",
    "url": "https://www.tripadvisor.cl/Attraction_Review-g294293-d2443653-Reviews-Teatro_del_Lago-Frutillar_Los_Lagos_Region.html",
    "coordinateSource": "https://mapcarta.com/W105822496"
  },
  {
    "id": "salto-cascadas",
    "name": "Salto Las Cascadas",
    "locality": "Puerto Octay · Las Cascadas",
    "category": "Senderismo y cascada",
    "lat": -41.072994,
    "lng": -72.595956,
    "rating": 4.6,
    "reviewCount": 33,
    "reviewRating": 5,
    "visitDate": "febrero de 2026",
    "reviewer": "antonieta o",
    "summary": "Disfrutó del sendero familiar y aconseja calzado adecuado; señala que no resulta apropiado para coches de bebé.",
    "url": "https://www.tripadvisor.cl/Attraction_Review-g294295-d23874313-Reviews-Salto_Las_Cascadas-Puerto_Octay_Los_Lagos_Region.html",
    "coordinateSource": "https://rutas.bienes.cl/wp-content/uploads/2023/07/Topoguia_Parque_Vicente_Perez_.pdf#page=54"
  },
  {
    "id": "laguna-verde",
    "name": "Laguna Verde",
    "locality": "Ensenada",
    "category": "Laguna y senderos",
    "lat": -41.20254,
    "lng": -72.53972,
    "rating": 4.1,
    "reviewCount": 483,
    "reviewRating": 5,
    "visitDate": "febrero de 2024",
    "reviewer": "Nico Calde",
    "summary": "Destaca lo sencillo del recorrido y las vistas hacia el lago Llanquihue desde el mirador.",
    "url": "https://www.tripadvisor.cl/Attraction_Review-g294299-d7262904-Reviews-Laguna_Verde-Puerto_Varas_Los_Lagos_Region.html",
    "coordinateSource": "https://mapcarta.com/es/W176418251"
  },
  {
    "id": "volcan-osorno",
    "name": "Volcán Osorno",
    "locality": "Ensenada · punto de acceso al centro de montaña, no la cumbre",
    "category": "Paisaje volcánico",
    "lat": -41.12776,
    "lng": -72.53001,
    "rating": 4.7,
    "reviewCount": 1985,
    "reviewRating": 5,
    "visitDate": "agosto de 2026",
    "reviewer": "Inlovewiththeworld",
    "summary": "Aunque la lluvia impidió su visita prevista, pudo contemplar el volcán desde lejos con buen tiempo y quedó impresionado por el paisaje.",
    "url": "https://www.tripadvisor.cl/Attraction_Review-g294298-d314622-Reviews-Volcan_Osorno-Puerto_Montt_Los_Lagos_Region.html",
    "coordinateSource": "https://mapcarta.com/es/N886368782"
  },
  {
    "id": "saltos-petrohue",
    "name": "Saltos del Petrohué",
    "locality": "Parque Nacional Vicente Pérez Rosales",
    "category": "Cascadas y paisaje volcánico",
    "lat": -41.173136,
    "lng": -72.447375,
    "rating": 4.6,
    "reviewCount": 4804,
    "reviewRating": 5,
    "visitDate": "septiembre de 2026",
    "reviewer": "Carolina C",
    "summary": "Consideró la visita una experiencia extraordinaria que recordará.",
    "url": "https://www.tripadvisor.cl/Attraction_Review-g294299-d3432724-Reviews-Saltos_del_Petrohue-Puerto_Varas_Los_Lagos_Region.html",
    "coordinateSource": "https://rutas.bienes.cl/wp-content/uploads/2023/07/Topoguia_Parque_Vicente_Perez_.pdf#page=66"
  },
  {
    "id": "lago-todos-santos",
    "name": "Lago Todos Los Santos",
    "locality": "Petrohué · punto de acceso junto al muelle",
    "category": "Paisaje lacustre",
    "lat": -41.13874,
    "lng": -72.40094,
    "rating": 4.7,
    "reviewCount": 2785,
    "reviewRating": 5,
    "visitDate": "noviembre de 2025",
    "reviewer": "Considered",
    "summary": "Recomienda la visita por los reflejos de las montañas y volcanes en el lago de aguas azules.",
    "url": "https://www.tripadvisor.cl/Attraction_Review-g294299-d314658-Reviews-Lago_Todos_Los_Santos-Puerto_Varas_Los_Lagos_Region.html",
    "coordinateSource": "https://mapcarta.com/es/N7505285886"
  }
];
