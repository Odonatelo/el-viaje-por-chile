import { DestinationCrossword } from './DestinationCrossword';

const slug = 'tour-los-muermos-paraiso-perdido';
const clues = [
  {
    answer: 'ALERCE', row: 0, col: 3, down: false, number: 1, stop: 1,
    es: { clue: 'Árbol gigante cuya madera transportaba el ferrocarril.', hint: 'Comienza con ALE.', source: 'Parada 1 · Comuna de Los Muermos' },
    en: { clue: 'Giant tree whose timber was carried by the railway. Use its local name.', hint: 'It starts with ALE.', source: 'Stop 1 · The town of Los Muermos' },
  },
  {
    answer: 'ESTAQUILLA', row: 0, col: 5, down: true, number: 2, stop: 2,
    es: { clue: 'Caleta con pasarelas de madera y tradición pesquera.', hint: 'Comienza con ESTA.', source: 'Parada 2 · La costa' },
    en: { clue: 'Fishing cove with wooden walkways above the Pacific cliffs.', hint: 'It starts with ESTA.', source: 'Stop 2 · The coast' },
  },
  {
    answer: 'DUNAS', row: 3, col: 2, down: false, number: 3, stop: 3,
    es: { clue: 'Montículos de arena que el viento moldea en Hua Huar.', hint: 'La palabra aparece en el título de la parada.', source: 'Parada 3 · Hua Huar' },
    en: { clue: 'Hills of sand sculpted by the wind at Hua Huar. Write the Spanish word.', hint: 'The Spanish word starts with DUN and ends with AS.', source: 'Stop 3 · Hua Huar' },
  },
  {
    answer: 'CONGRIO', row: 6, col: 0, down: false, number: 4, stop: 4,
    es: { clue: 'Pescado que se sirve frito o en caldo en la parada gastronómica.', hint: 'Comienza con CON.', source: 'Parada 4 · Gastronomía Muermina' },
    en: { clue: 'Local cusk-eel served fried or in broth. Use its local name.', hint: 'It starts with CON.', source: 'Stop 4 · A taste of Los Muermos' },
  },
  {
    answer: 'HUAHUAR', row: 9, col: 3, down: false, number: 5, stop: 3,
    es: { clue: 'Nombre del sector de la costa donde se encuentran el río y el mar.', hint: 'Son dos palabras. Puedes escribirlas juntas.', source: 'Parada 3 · Río y mar' },
    en: { clue: 'Name of the coastal area where the river meets the sea.', hint: 'It is a two-word place name. You can type it with or without a space.', source: 'Stop 3 · The river mouth' },
  },
];

export function LosMuermosCrossword({ language = 'es' }: { language?: 'en' | 'es' }) {
  const english = language === 'en';
  return (
    <DestinationCrossword
      id={english ? 'crossword-los-muermos' : 'crucigrama-los-muermos'}
      title={english ? 'How well do you know Los Muermos?' : '¿Cuánto conoces Los Muermos?'}
      language={language}
      clues={clues.map(({ es, en, stop, ...layout }) => ({
        ...layout,
        ...(english ? en : es),
        url: english ? `/en/tour/${slug}#stop-${stop}` : `/tour/${slug}/stop-muermos-${stop}`,
      }))}
    />
  );
}
