import { useEffect, useId, useRef, useState } from 'react';
import { Leaf, Play, Pause, RotateCcw, Volume2 } from 'lucide-react';
import { ForestMessages } from './ForestMessages';

export const ARBORETUM_STOP_ID = 'stop-rio-clarillo-arboretum';
export const RIO_CLARILLO_TOUR_ID = 'tour-parque-nacional-rio-clarillo';
const DURATION = 360;
const AUDIO_URL = '/audio/narraciones/meditacion-arboretum-6min.mp3';
const stages = [
  {
    "title": "Atención plena",
    "start": 0,
    "end": 95,
    "focus": "Respira y siente tu cuerpo en el bosque."
  },
  {
    "title": "Aceptación",
    "start": 95,
    "end": 155,
    "focus": "Observa lo que aparece sin tener que cambiarlo."
  },
  {
    "title": "Compasión",
    "start": 155,
    "end": 215,
    "focus": "Ofrece amabilidad a ti y a los demás."
  },
  {
    "title": "Gratitud",
    "start": 215,
    "end": 275,
    "focus": "Reconoce algo sencillo que el bosque te ofrece."
  },
  {
    "title": "Integración y regreso consciente",
    "start": 275,
    "end": 360,
    "focus": "Lleva contigo una intención de cuidado."
  }
] as const;
const prompts = [
  {
    "start": 3,
    "text": "Bienvenido al Arboretum de Río Clarillo. Busca un lugar estable y autorizado, sin bloquear el sendero. Siéntate o permanece de pie. Mantén los ojos abiertos o baja suavemente la mirada. No tienes que alcanzar nada. Solo estar aquí."
  },
  {
    "start": 48,
    "text": "Siente el apoyo de tus pies. Deja que la respiración siga su ritmo natural. Nota cómo se mueve tu abdomen y cómo descansa el aire en tu nariz. Escucha el bosque. Si te distraes, vuelve amablemente a respirar."
  },
  {
    "start": 98,
    "text": "Tal vez surja un pensamiento, una sensación agradable o una molestia. No necesitas esconderla ni resolverla. Reconoce lo que está presente, sin juzgar. Si te resulta incómodo, puedes abrir los ojos o detener la práctica. Regresa a este momento."
  },
  {
    "start": 158,
    "text": "Ofrécete un gesto de amabilidad. Puedes pensar: que esté en calma, que esté a salvo. Extiende ese deseo a quienes comparten este bosque. No necesitas sentir algo especial. Deja espacio para la ternura."
  },
  {
    "start": 218,
    "text": "Mira las hojas, la luz, o escucha el viento. Tal vez encuentres algo sencillo que puedas agradecer: la sombra de un árbol, tu respiración, este instante. Si no surge gratitud, está bien. Deja que el silencio te acompañe."
  },
  {
    "start": 278,
    "text": "Integra esta experiencia con una intención de cuidado. El bosque esclerófilo reúne vidas que se sostienen mutuamente. ¿Qué pequeño gesto puedes llevar contigo para protegerlo? Seguir el sendero, no dejar residuos, respetar la flora. Elige uno. Quédate un momento con esa intención."
  },
  {
    "start": 335,
    "text": "Siente nuevamente tus pies. Mueve despacio las manos y los hombros. Mira a tu alrededor. Cuando estés preparado, continúa tu camino sin prisa. Gracias por detenerte a escuchar. Conocer para proteger también comienza en nosotros."
  }
] as const;

const timeLabel = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

export function ArboretumMeditation() {
  const titleId = useId();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [message, setMessage] = useState('');
  const completed = elapsed >= DURATION - 0.1;
  const activeIndex = Math.max(0, stages.findIndex((step) => elapsed < step.end));
  const stage = completed ? stages[stages.length - 1] : stages[activeIndex];
  const shownIndex = completed ? stages.length - 1 : activeIndex;

  useEffect(() => {
    const player = audioRef.current;
    const onOtherAudio = (event: Event) => {
      if (event.target instanceof HTMLAudioElement && event.target !== player) player?.pause();
    };
    document.addEventListener('play', onOtherAudio, true);
    return () => {
      document.removeEventListener('play', onOtherAudio, true);
      player?.pause();
    };
  }, []);

  const toggle = () => {
    const player = audioRef.current;
    if (!player) return;
    if (!player.paused) { player.pause(); return; }
    if (player.ended || completed) player.currentTime = 0;
    setMessage('');
    document.querySelectorAll<HTMLAudioElement>('audio').forEach((other) => {
      if (other !== player) other.pause();
    });
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    player.playbackRate = 1;
    void player.play().catch(() => setMessage('No se pudo iniciar el audio. Puedes volver a intentarlo o seguir la guía en texto.'));
  };

  const restart = () => {
    const player = audioRef.current;
    if (!player) return;
    player.pause();
    player.currentTime = 0;
    setElapsed(0);
    setMessage('');
  };

  return (
    <section aria-labelledby={titleId} className="overflow-hidden rounded-3xl border border-[#c7d7c1] bg-[#f4f8ef] text-[#173728] shadow-sm">
      <div className="bg-gradient-to-br from-[#132f25] via-[#214d35] to-[#365945] p-5 text-[#f6f3e9] sm:p-7">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.17em] text-[#d0e4ba]"><Leaf className="h-4 w-4" aria-hidden="true" /> Baño de bosque · Sendero Arboretum</p>
        <h3 id={titleId} className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">Una pausa para estar presente</h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#e4eddf]">Meditación guiada de 6 minutos reales, con voz serena, silencios y suaves señales de handpan. Cinco fases para escuchar el bosque y volver al camino con una intención de cuidado.</p>
        <p className="mt-4 rounded-xl border border-white/15 bg-black/15 p-3 text-sm leading-relaxed">Detente en un lugar estable y autorizado, sin bloquear el sendero. Mantén los ojos abiertos si lo prefieres. Respira a tu ritmo; puedes pausar o terminar en cualquier momento.</p>
        <audio ref={audioRef} src={AUDIO_URL} preload="metadata" aria-label="Meditación guiada de Arboretum, seis minutos"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onTimeUpdate={(event) => setElapsed(Math.min(DURATION, event.currentTarget.currentTime))}
          onEnded={() => { setPlaying(false); setElapsed(DURATION); }}
          onError={() => { setPlaying(false); setMessage('No se pudo cargar la meditación. La guía en texto sigue disponible.'); }} />
        <div className="mt-5 rounded-2xl bg-[#0e251c]/75 p-4">
          <p className="text-xs font-semibold text-[#d0e4ba]" aria-live="polite">{completed ? 'Sesión completada' : `Fase ${shownIndex + 1} de ${stages.length} · ${stage.title}`}</p>
          <p className="mt-2 text-base font-semibold leading-snug">{completed ? 'Lleva tu intención de cuidado al resto del camino.' : stage.focus}</p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-label="Avance de la meditación" aria-valuemin={0} aria-valuemax={DURATION} aria-valuenow={Math.floor(elapsed)}>
            <div className="h-full rounded-full bg-[#cce3a7] transition-[width]" style={{ width: `${elapsed / DURATION * 100}%` }} />
          </div>
          <div className="mt-1 flex justify-between text-xs tabular-nums text-[#e4eddf]"><span>{timeLabel(elapsed)}</span><span>6:00</span></div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={toggle} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#d4e6ae] px-4 py-2.5 text-sm font-bold text-[#193929] hover:bg-[#e5f3cf] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{playing ? 'Pausar' : completed ? 'Repetir meditación' : elapsed > 0 ? 'Continuar' : 'Iniciar meditación'}
            </button>
            <button type="button" onClick={restart} disabled={!elapsed && !playing} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-40">
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reiniciar
            </button>
          </div>
          <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#d4e6d5]"><Volume2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" /> Las pausas son parte de la práctica; durante ellas escucha los sonidos reales del lugar. Mantén un volumen que te permita oír el entorno.</p>
          {message && <p role="status" className="mt-2 text-sm font-semibold text-[#ffe4ca]">{message}</p>}
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <h4 className="text-base font-bold">Tu recorrido de atención plena</h4>
        <ol className="mt-3 space-y-1">
          {stages.map((item, index) => (
            <li key={item.start} aria-current={shownIndex === index && !completed ? 'step' : undefined} className={`flex items-start gap-3 rounded-xl p-2.5 ${shownIndex === index && !completed ? 'bg-[#dfebd6] ring-1 ring-[#a9c5a0]' : ''}`}>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#254f38] text-xs font-bold text-white">{index + 1}</span>
              <div className="min-w-0 flex-1"><p className="font-semibold leading-snug">{item.title}</p><p className="text-xs leading-relaxed text-[#405d45]">{item.focus}</p></div>
              <span className="shrink-0 pt-1 text-xs tabular-nums font-semibold text-[#405d45]">{timeLabel(item.end - item.start)}</span>
            </li>
          ))}
        </ol>
        <details className="mt-4 rounded-xl border border-[#c7d7c1] bg-white/60 p-3">
          <summary className="cursor-pointer font-bold text-sm">Leer la guía y sus pausas</summary>
          <div className="mt-3 space-y-3 text-sm leading-relaxed">
            {prompts.map((prompt) => <p key={prompt.start}><strong>{timeLabel(prompt.start)}</strong> · {prompt.text}</p>)}
            <p className="font-semibold">6:00 · Cierre de la práctica. En los intervalos entre instrucciones, permanece en silencio.</p>
          </div>
        </details>
        <p className="mt-3 text-xs leading-relaxed text-[#405d45]">Práctica contemplativa voluntaria de bienestar, no un tratamiento clínico. Voz sintética original y señal sonora de handpan.</p>
      </div>
      <ForestMessages />
    </section>
  );
}
