import React, { useEffect, useState } from 'react';
import { X, Gamepad2 } from 'lucide-react';

interface GamePopupProps {
  /** URL del juego a embeber (iframe) */
  src: string;
  /** Título visible del popup */
  title: string;
  /** Texto corto bajo el título (opcional) */
  subtitle?: string;
  /** true = mostrar el modal */
  isOpen: boolean;
  /** Cerrar el modal */
  onClose: () => void;
  /** Se invoca cuando el juego avisa que el visitante ganó/completó (postMessage) */
  onWin?: () => void;
}

/**
 * Botón + ventana pop-up con un iframe-juego dentro de la parada de la audioguía.
 * El juego (ej. /juego-felinos-de-chile.html) avisa al terminar vía postMessage:
 *   { type: 'felinos-chile-game', event: 'win' }
 *   { type: 'mago-botica-uach-game', event: 'win' } (Jardín Botánico UACh)
 *   { type: 'ramal-conecta-game', event: 'win' } (Ramal Talca–Constitución)
 *   { type: 'lento-fauna-game', event: 'win' } (PN Patagonia)
 *   { type: 'chiloe-civ-game', event: 'win' } (Chiloé Mágico)
 *   { type: 'puerto-montt-zombies-game', event: 'win' } (Puerto Montt Bizarro)
 * para marcar la parada como completada.
 */
export const GamePopup: React.FC<GamePopupProps> = ({
  src,
  title,
  subtitle,
  isOpen,
  onClose,
  onWin,
}) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (isOpen) setLoaded(true);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      const data = e.data as { type?: string; event?: string } | null;
      if (src === '/juegos/maipo/juego-vinedo-del-maipo.html' && data?.type === 'maipo-vinedo-game') {
        if (data.event === 'win') onWin?.();
        if (data.event === 'close') onClose();
        return;
      }
      if ((data?.type === 'felinos-chile-game' || data?.type === 'mago-botica-uach-game' || data?.type === 'ramal-conecta-game' || data?.type === 'lento-fauna-game' || data?.type === 'chiloe-civ-game' || data?.type === 'puerto-montt-zombies-game') && data.event === 'win') onWin?.();
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('message', onMessage);
    // Bloquear scroll del fondo mientras el modal está abierto
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('message', onMessage);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, onWin, src]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Fondo oscurecido */}
      <div
        className="absolute inset-0 bg-[#0E2018]/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Contenedor */}
      <div className="relative w-full max-w-5xl h-[94vh] bg-[#050510] rounded-3xl border border-[#2A4533] shadow-2xl overflow-hidden flex flex-col animate-[fadeIn_0.25s_ease-out]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#2A4533] bg-[#14281C] shrink-0">
          <div className="flex items-start gap-3 min-w-0">
            <span className="shrink-0 w-9 h-9 rounded-xl bg-[#B04E2A] text-white grid place-items-center">
              <Gamepad2 className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-white font-extrabold text-sm sm:text-lg leading-tight truncate">
                {title}
              </h3>
              {subtitle && (
                <p className="text-[#E8A58B] text-xs font-semibold mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar juego"
            className="shrink-0 w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white grid place-items-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Juego (iframe a pantalla casi completa) */}
        <div className="relative flex-1 min-h-0 bg-black">
          {loaded && (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={src}
              title={title}
              allow="autoplay"
              allowFullScreen
            />
          )}
        </div>
      </div>

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px);} to { opacity:1; transform: translateY(0);} }`}</style>
    </div>
  );
};
