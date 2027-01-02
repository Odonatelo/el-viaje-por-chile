import { useEffect, useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Heart, Send } from 'lucide-react';

const endpoint = '/api/guide-feedback?tour=stop-rio-clarillo-arboretum-huellas';
const themes = ['Esperanza', 'Amor', 'Compasión', 'Gratitud'] as const;
type Message = { id: string; rating: number; comment: string; created_at: string };

export function ForestMessages() {
  const titleId = useId();
  const [theme, setTheme] = useState(1);
  const [text, setText] = useState('');
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [reported, setReported] = useState<string[]>([]);
  const [reporting, setReporting] = useState<string | null>(null);
  const pending = useRef<{ id: string; text: string; theme: number } | null>(null);
  const reportIds = useRef(new Map<string, string>());

  async function load(signal?: AbortSignal) {
    try {
      const response = await fetch(endpoint, { signal, cache: 'no-store' });
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (!Array.isArray(data.reviews)) throw new Error();
      if (!signal?.aborted) { setMessages(data.reviews); setUnavailable(false); }
    } catch { if (!signal?.aborted) setUnavailable(true); }
  }

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, []);

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const comment = text.trim();
    const website = String(new FormData(event.currentTarget).get('website') || '');
    if (comment.length < 10) { setStatus('Escribe al menos 10 caracteres.'); return; }
    if (!pending.current || pending.current.text !== comment || pending.current.theme !== theme) {
      pending.current = { id: crypto.randomUUID(), text: comment, theme };
    }
    setBusy(true); setStatus('');
    try {
      const response = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: pending.current.id, rating: theme, clarity: null, learning: null, navigation: null, comment, website }),
      });
      if (!response.ok) {
        setStatus(response.status === 429 ? 'Alcanzaste el límite diario de publicaciones. Gracias por compartir.' :
          response.status === 400 ? 'Revisa tu mensaje: debe ser breve, respetuoso y sin enlaces, datos de contacto ni números de teléfono.' :
          'No se pudo publicar en este momento. Tu texto se conserva aquí para volver a intentarlo.');
        return;
      }
      pending.current = null;
      setText('');
      setStatus('Gracias por dejar una huella de esperanza. Tu mensaje está publicado.');
      void load();
    } catch { setStatus('No hay conexión. Tu texto se conserva aquí para volver a intentarlo.'); }
    finally { setBusy(false); }
  }

  async function report(id: string) {
    if (!reportIds.current.has(id)) reportIds.current.set(id, crypto.randomUUID());
    setReporting(id); setStatus('');
    try {
      const response = await fetch(endpoint + '&action=report', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: reportIds.current.get(id), comment: id, rating: null, clarity: null, learning: null, navigation: null, website: '' }),
      });
      if (!response.ok) { setStatus(response.status === 429 ? 'Alcanzaste el límite diario de reportes.' : 'No fue posible enviar el reporte.'); return; }
      setReported((prev) => [...prev, id]);
      setStatus('Gracias por ayudarnos a cuidar este espacio. Tu reporte quedó registrado.');
      void load();
    } catch { setStatus('No hay conexión. Puedes intentar reportar más tarde.'); }
    finally { setReporting(null); }
  }

  return (
    <section aria-labelledby={titleId} className="border-t border-[#c7d7c1] bg-white/80 p-5 sm:p-6">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#58734e]"><Heart className="h-4 w-4" aria-hidden="true" /> Muro del bosque</p>
      <h4 id={titleId} className="mt-2 font-serif text-3xl leading-tight text-[#193929]">Deja una huella de esperanza</h4>
      <p className="mt-2 text-sm leading-relaxed text-[#405d45]">Antes de continuar, regala unas palabras al próximo visitante. Comparte un mensaje de esperanza, amor, compasión o gratitud. Lo que escribas podrá acompañar a personas que recorran este sendero después de ti.</p>
      <form className="mt-4 space-y-3" onSubmit={publish}>
        <fieldset>
          <legend className="mb-2 text-sm font-bold">¿Qué quieres compartir?</legend>
          <div className="flex flex-wrap gap-2">
            {themes.map((label, index) => (
              <label key={label} className={`cursor-pointer rounded-full border px-3 py-2 text-sm font-semibold ${theme === index + 1 ? 'border-[#315b3a] bg-[#dce9d1] text-[#1f442e]' : 'border-[#d3dece] bg-white text-[#3a5540]'}`}>
                <input type="radio" name="forest-theme" value={index+1} checked={theme === index+1} onChange={() => setTheme(index+1)} className="mr-1.5 accent-[#315b3a]" />{label}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block text-sm font-bold" htmlFor={titleId + '-message'}>Tu mensaje para alguien más</label>
        <textarea id={titleId + '-message'} rows={3} minLength={10} maxLength={240} required value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Que encuentres calma, incluso en los días difíciles…" className="w-full resize-y rounded-xl border border-[#b8cbb1] bg-white p-3 text-base font-normal text-[#193929] focus:border-[#315b3a] focus:outline-none focus:ring-2 focus:ring-[#aacba2]" />
        <input name="website" type="text" hidden autoComplete="off" />
        <div className="flex justify-between gap-3 text-xs text-[#405d45]"><span>Tu mensaje será público y anónimo. No incluyas nombres, datos personales, teléfonos ni enlaces.</span><span className="shrink-0 tabular-nums">{text.length}/240</span></div>
        <button type="submit" disabled={busy || text.trim().length < 10} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#254f38] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#183c2a] disabled:opacity-50">
          <Send className="h-4 w-4" aria-hidden="true" />{busy ? 'Publicando…' : 'Compartir mi mensaje'}
        </button>
      </form>
      <p className="mt-3 text-sm font-semibold text-[#315b3a]" role="status">{status}</p>
      <div className="mt-5 border-t border-[#d9e4d3] pt-4">
        <h5 className="font-serif text-2xl text-[#193929]">Palabras que otros dejan en el camino</h5>
        {unavailable ? <p className="mt-2 text-sm text-[#405d45]">El muro no está disponible en este momento. <button type="button" className="underline font-semibold" onClick={() => void load()}>Volver a cargar</button></p> :
          messages === null ? <p className="mt-2 text-sm text-[#405d45]">Cargando mensajes…</p> :
          messages.length === 0 ? <p className="mt-2 text-sm text-[#405d45]">Todavía no hay mensajes. Puedes dejar las primeras palabras de esperanza.</p> :
          <ul className="mt-3 space-y-2">
            {messages.map((message) => <li key={message.id} className="rounded-2xl border border-[#d6e1cf] bg-[#f4f8ef] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#58734e]">{themes[message.rating - 1] || 'Mensaje de un visitante'}</p>
              <p className="mt-2 break-words whitespace-pre-wrap text-[#193929] text-base leading-relaxed">«{message.comment}»</p>
              <div className="mt-3 flex items-center justify-between gap-2 text-xs text-[#58734e]"><span>Visitante del bosque · anónimo</span>
                <button type="button" disabled={reported.includes(message.id) || reporting !== null} onClick={() => void report(message.id)} className="underline hover:text-[#193929] disabled:no-underline disabled:opacity-60">{reported.includes(message.id) ? 'Reportado' : 'Reportar'}</button>
              </div>
            </li>)}
          </ul>}
      </div>
    </section>
  );
}
