import { DestinationCrossword } from './DestinationCrossword';

const tourPath = '/tour/tour-maullin-agua-memoria-sabor';
const clues = [
  { answer: 'EMPANADA', row: 0, col: 3, down: false, clue: 'Masa rellena de mariscos, típica de Maullín.', hint: 'Empieza con E. Puede servirse frita o al horno.', stop: 'stop-maullin-empanada-3', source: 'Parada 3 · Cocina local' },
  { answer: 'ESTUARIO', row: 0, col: 3, down: true, clue: 'Lugar donde el agua del río se mezcla con la del mar.', hint: 'Empieza con E y termina en O.', stop: 'stop-maullin-cierre-4', source: 'Parada 4 · Cierre' },
  { answer: 'HUALVE', row: 3, col: 2, down: false, clue: 'Nombre que recibe el bosque pantanoso del humedal.', hint: 'Empieza con HUA.', stop: 'stop-maullin-humedales-2', source: 'Parada 2 · Humedales' },
  { answer: 'MARISCOS', row: 5, col: 1, down: false, clue: 'Ingredientes del mar que dan nombre a la empanada local.', hint: 'Empieza con MAR.', stop: 'stop-maullin-empanada-3', source: 'Parada 3 · Cocina local' },
  { answer: 'RIO', row: 7, col: 1, down: false, clue: 'Curso de agua que dio origen al pueblo.', hint: 'Tiene tres letras. Puedes escribirlo con tilde.', stop: 'stop-maullin-pueblo-1', source: 'Parada 1 · El pueblo' },
];

export function MaullinCrossword() {
  return (
    <DestinationCrossword
      id="crucigrama-maullin"
      title="¿Cuánto conoces Maullín?"
      clues={clues.map((clue, index) => ({ ...clue, number: Math.max(1, index), url: `${tourPath}/${clue.stop}` }))}
    />
  );
}
