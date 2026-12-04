import { useEffect, useState } from 'react';

export interface CrosswordClue {
  answer: string;
  row: number;
  col: number;
  down: boolean;
  number: number;
  clue: string;
  hint: string;
  url: string;
  source: string;
}

function buildCells(clues: CrosswordClue[], rows: number, columns: number) {
  return Array.from({ length: rows * columns }, (_, index) => {
    const row = Math.floor(index / columns);
    const col = index % columns;
    return clues.flatMap((clue, wordIndex) => {
      const offset = clue.down ? row - clue.row : col - clue.col;
      const sameLine = clue.down ? col === clue.col : row === clue.row;
      return sameLine && offset >= 0 && offset < clue.answer.length ? [{ wordIndex, offset }] : [];
    });
  });
}

const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, '');

interface Props {
  id: string;
  title: string;
  clues: CrosswordClue[];
  language?: 'en' | 'es';
}

export function DestinationCrossword({ id, title, clues, language = 'es' }: Props) {
  const english = language === 'en';
  const rows = Math.max(...clues.map(({ row, down, answer }) => row + (down ? answer.length : 1)));
  const columns = Math.max(...clues.map(({ col, down, answer }) => col + (down ? 1 : answer.length)));
  const cells = buildCells(clues, rows, columns);

  useEffect(() => {
    if (window.location.hash === `#${id}`) {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    }
  }, [id]);

  const [words, setWords] = useState<string[]>(() => clues.map(() => ''));
  const [checked, setChecked] = useState(false);
  const correct = clues.map((clue, index) => words[index] === clue.answer);
  const score = correct.filter(Boolean).length;

  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-24 mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="rounded-3xl border border-[#E4D8BF] bg-[#FFFBF2] p-4 text-[#14281C] shadow-sm sm:p-7">
        <h2 id={`${id}-titulo`} className="font-['Cormorant_Garamond',Georgia,serif] text-3xl font-bold sm:text-4xl">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed">
          {english ? 'Enter one word per clue. Open a hint or check the relevant stop in another tab.' : 'Completa el crucigrama escribiendo una palabra por pista. Puedes usar la ayuda o consultar la audioguía en otra pestaña.'}
        </p>
        <div className="mt-6 grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] gap-6">
          <div className="self-start w-full max-w-[20rem] rounded-2xl bg-[#EFE7D5] p-2 sm:p-3">
            <div className="grid gap-px" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }} aria-hidden="true">
              {cells.map((positions, index) => {
                const letters = positions.map(({ wordIndex, offset }) => words[wordIndex][offset]).filter(Boolean);
                const first = positions.find(({ offset }) => offset === 0);
                const conflict = new Set(letters).size > 1;
                return (
                  <div
                    key={index}
                    className={`relative grid aspect-square place-items-center rounded-[3px] text-xs font-bold sm:text-sm ${positions.length ? conflict ? 'bg-red-100 text-red-900' : 'bg-[#FFFBF2] shadow-sm' : ''}`}
                  >
                    {first && <span className="absolute left-px top-0 text-[8px] leading-none text-[#753B28]">{clues[first.wordIndex].number}</span>}
                    {conflict ? '×' : letters[0]}
                  </div>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-[#3E5447]">{english ? 'An × marks a square where two letters disagree.' : 'Si dos letras se contradicen en una casilla, verás una ×.'}</p>
          </div>

          <form onSubmit={(event) => { event.preventDefault(); setChecked(true); }} className="min-w-0">
            <ol className="space-y-3">
              {clues.map((clue, index) => {
                const fieldId = `${id}-word-${index}`;
                return (
                  <li key={clue.answer} className="min-w-0 rounded-xl border border-[#E4D8BF] bg-white p-3 [overflow-wrap:anywhere]">
                    <label htmlFor={fieldId} className="block whitespace-normal text-sm font-semibold">
                      <span className="text-[#753B28]">{clue.number} {clue.down ? (english ? 'down' : 'vertical') : (english ? 'across' : 'horizontal')}.</span>{' '}
                      {clue.clue} <span className="text-xs font-normal">({clue.answer.length} {english ? 'letters' : 'letras'})</span>
                    </label>
                    <input
                      id={fieldId}
                      value={words[index]}
                      onChange={(event) => {
                        const word = normalize(event.target.value).slice(0, clue.answer.length);
                        setWords((current) => current.map((value, i) => i === index ? word : value));
                        setChecked(false);
                      }}
                      spellCheck={false}
                      autoComplete="off"
                      autoCapitalize="characters"
                      aria-describedby={checked ? `${fieldId}-resultado` : undefined}
                      className="mt-2 w-full max-w-52 rounded-lg border border-[#8A9A8F] px-3 py-2 font-mono text-base tracking-widest focus-visible:outline-2 focus-visible:outline-[#753B28]"
                    />
                    {checked && (
                      <p id={`${fieldId}-resultado`} className={`mt-1 text-sm font-semibold ${correct[index] ? 'text-emerald-800' : 'text-[#753B28]'}`}>
                        {correct[index] ? (english ? 'Correct' : 'Correcta') : words[index] ? (english ? 'Try again' : 'Inténtalo de nuevo') : (english ? 'Incomplete' : 'Por completar')}
                      </p>
                    )}
                    <div className="mt-2 flex flex-wrap items-start gap-x-4 gap-y-1 text-sm">
                      <details className="min-w-0 max-w-full">
                        <summary className="cursor-pointer font-semibold underline underline-offset-2">{english ? 'Show hint' : 'Ver ayuda'}</summary>
                        <p className="mt-1">{clue.hint}</p>
                      </details>
                      <a className="min-w-0 max-w-full whitespace-normal font-semibold underline underline-offset-2" href={clue.url} target="_blank" rel="noopener noreferrer">
                        {clue.source} <span aria-hidden="true">↗</span><span className="sr-only">{english ? ' (opens in a new tab)' : ' (abre en otra pestaña)'}</span>
                      </a>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="submit" className="rounded-xl bg-[#14281C] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#2E4E37]">{english ? 'Check answers' : 'Comprobar respuestas'}</button>
              <button type="button" onClick={() => { setWords(clues.map(() => '')); setChecked(false); }} className="rounded-xl border border-[#8A9A8F] px-4 py-2.5 text-sm font-semibold">{english ? 'Reset' : 'Reiniciar'}</button>
            </div>
            <p role="status" className="mt-2 text-sm font-semibold">
              {checked && (
                score === clues.length
                  ? (english ? `Crossword complete! ${score} of ${clues.length} correct.` : `¡Completaste el crucigrama! ${score} de ${clues.length} respuestas correctas.`)
                  : (english ? `${score} of ${clues.length} answers correct.` : `${score} de ${clues.length} respuestas correctas.`)
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
