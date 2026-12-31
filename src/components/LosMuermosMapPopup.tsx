import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Layers, X } from 'lucide-react';

const MAP_URL = '/audioguias/los-muermos/mapa/index.html?embed=1';

/** Ventana exclusiva de la audioguía de Los Muermos. Usa recursos del mismo dominio. */
export function LosMuermosMapPopup({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const element = dialogRef.current;
    if (!element) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      if (element.open) element.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby="los-muermos-map-title"
      aria-modal="true"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
        }
      }}
      className="fixed inset-0 m-auto h-[98dvh] max-h-none w-[98vw] max-w-none overflow-hidden rounded-xl border border-[#2A4533] bg-[#F4F7EF] p-0 shadow-2xl backdrop:bg-[#0E2018]/85 sm:h-[94dvh] sm:max-w-[1500px] sm:rounded-2xl"
    >
      <div className="flex h-full min-h-0 flex-col">
        <header className="flex shrink-0 items-center justify-between gap-3 bg-[#14281C] px-3 py-3 text-white sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#E8A58B] text-[#14281C]"><Layers className="h-5 w-5" aria-hidden="true" /></span>
            <div>
              <h2 id="los-muermos-map-title" className="text-base font-bold leading-tight sm:text-lg">Mapa ilustrado de Los Muermos</h2>
              <p className="text-xs text-[#D4E3C9] sm:text-sm">Naturaleza · Tradiciones · Gastronomía</p>
            </div>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Cerrar mapa ilustrado" className="flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-3 font-bold hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
            <X className="h-5 w-5" aria-hidden="true" /><span className="hidden sm:inline">Cerrar</span>
          </button>
        </header>
        <iframe title="Mapa interactivo de Los Muermos y sus cuatro audioguías" src={MAP_URL} allow="autoplay" className="min-h-0 w-full flex-1 border-0 bg-[#F4F7EF]" />
      </div>
    </dialog>,
    document.body
  );
}

