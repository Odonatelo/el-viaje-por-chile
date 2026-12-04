import { DestinationCrossword } from './DestinationCrossword';

const puzzles = {
  norte: [
    ['TURBERA', 0, 4, true, 'aucar', 'Humedal que guarda agua entre capas de materia vegetal.', 'Spanish for the wetland that holds water between layers of plant matter.'],
    ['PINGUINO', 1, 0, false, 'punihuil', 'Ave marina de Humboldt o de Magallanes.', 'Spanish for the seabird found at Puñihuil in Humboldt and Magellanic species.'],
    ['MAREA', 4, 1, false, 'ancud', 'Al bajar, deja al descubierto el alimento de las aves de Caulín.', 'Spanish for what goes out to expose the feeding flats at Caulín.'],
    ['AUCAR', 6, 4, false, 'aucar', 'Isla de Quemchi a la que se llega por una pasarela.', 'Island near Quemchi reached by a boardwalk.'],
  ],
  canales: [
    ['CANALES', 0, 3, true, 'dalcahue', 'Pasos de agua que conectan las orillas del archipiélago.', 'Spanish for the waterways connecting the shores of the archipelago.'],
    ['MADERA', 1, 2, false, 'achao', 'Material con que se construyó la iglesia de Achao.', 'Spanish for the material used to build the church in Achao.'],
    ['LEMUY', 4, 3, false, 'lemuy', 'Isla donde quedan Puqueldón, Ichuac y Detif.', 'Island where you will find Puqueldón, Ichuac and Detif.'],
    ['ISLA', 6, 2, false, 'achao', 'Tipo de lugar que es Quinchao, rodeado de agua.', 'Spanish for the kind of landform Quinchao is, surrounded by water.'],
  ],
  sur: [
    ['PACIFICO', 0, 4, true, 'cucao', 'Océano cuyo oleaje se oye en la costa de Cucao.', 'Name of the ocean you hear on the coast of Cucao, in Spanish.'],
    ['LAGO', 1, 3, false, 'chonchi', 'Tipo de cuerpo de agua que encuentras en Huillinco.', 'Spanish for the kind of body of water you find at Huillinco.'],
    ['MOLINO', 3, 1, false, 'chonchi', 'Instalación que forma parte de la memoria de Petanes Bajos.', 'Spanish for the building remembered in Petanes Bajos where grain was ground.'],
    ['CUCAO', 6, 4, false, 'cucao', 'Lugar donde puedes escuchar el bosque y el oleaje del Pacífico.', 'Place where you can listen to both the forest and the Pacific surf.'],
  ],
} as const;

export function ChiloeCrossword({ routeId, language = 'es' }: { routeId: string; language?: 'es' | 'en' }) {
  if (!Object.prototype.hasOwnProperty.call(puzzles, routeId)) return null;
  const english = language === 'en';
  const esUrl = '/tour/tour-chiloe-fogones-y-mareas';
  const clues = puzzles[routeId as keyof typeof puzzles].map(([answer, row, col, down, stop, es, en], index) => {
    const stopId = `stop-chiloe-vivo-${stop}`;
    return {
      answer, row, col, down, number: index + 1,
      clue: english ? en : es,
      hint: english ? `Starts with ${answer.slice(0, 2)}.` : `Empieza con ${answer.slice(0, 2)}.`,
      source: english ? 'Look it up in the stop' : 'Busca la respuesta en la parada',
      url: english ? `/en${esUrl}#${stopId}` : `${esUrl}/${stopId}`,
    };
  });
  return (
    <details className="rounded-3xl border border-[#E4D8BF] bg-[#FFFBF2] text-[#14281C]">
      <summary className="cursor-pointer rounded-3xl p-4 font-['Cormorant_Garamond',Georgia,serif] text-2xl font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B04E2A] sm:p-6 sm:text-3xl">
        {english ? 'How much did you learn on this route?' : '¿Cuánto aprendiste en este recorrido?'}
      </summary>
      <DestinationCrossword
        id={`${english ? 'crossword' : 'crucigrama'}-chiloe-${routeId}`}
        title={english ? 'Crossword' : 'Crucigrama'}
        language={language}
        clues={clues}
      />
    </details>
  );
}
