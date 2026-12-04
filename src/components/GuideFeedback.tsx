import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';

const spanish = {
  heading: 'Reseñas, comentarios y encuesta',
  intro: 'Puedes dejar una valoración, escribir un comentario o responder la encuesta. Las estrellas y los comentarios se muestran públicamente. Las respuestas a la encuesta se guardan para mejorar la audioguía.',
  rating: 'Valoración general (opcional)', comment: 'Comentario público (opcional)', pending: 'Cargando reseñas…',
  survey: 'Encuesta Likert (opcional)', scale: '1 = totalmente en desacuerdo · 5 = totalmente de acuerdo',
  prompts: ['La narración fue clara.', 'Aprendí algo nuevo sobre el destino.', 'Fue fácil seguir el recorrido.'],
  choose: 'Sin responder', submit: 'Enviar opinión', sending: 'Enviando…', saved: 'Gracias. Tu opinión quedó registrada.',
  empty: 'Elige una valoración, escribe un comentario o completa la encuesta.',
  incomplete: 'Responde las tres preguntas de la encuesta para enviarla.',
  unavailable: 'El servicio de opiniones no está disponible en este momento. Inténtalo más tarde.',
  limit: 'Llegaste al límite de envíos de hoy. Puedes volver a intentarlo mañana.',
  list: 'Opiniones recientes', none: 'Aún no hay opiniones publicadas.',
  stars: 'de 5 estrellas',
};
const english = {
  heading: 'Reviews, comments and survey',
  intro: 'You can leave a rating, write a comment or complete the survey. Ratings and comments are public. Survey answers are stored to help improve the audio guide.',
  rating: 'Overall rating (optional)', comment: 'Public comment (optional)', pending: 'Loading reviews…',
  survey: 'Likert survey (optional)', scale: '1 = strongly disagree · 5 = strongly agree',
  prompts: ['The narration was clear.', 'I learned something new about the destination.', 'The route was easy to follow.'],
  choose: 'No answer', submit: 'Send feedback', sending: 'Sending…', saved: 'Thank you. Your feedback has been saved.',
  empty: 'Choose a rating, write a comment or complete the survey.',
  incomplete: 'Answer all three survey questions to submit the survey.',
  unavailable: 'The feedback service is temporarily unavailable. Please try again later.',
  limit: 'You have reached today’s submission limit. Please try again tomorrow.',
  list: 'Recent reviews', none: 'There are no published reviews yet.',
  stars: 'out of 5 stars',
};

const signals = ['clarity', 'learning', 'navigation'];
const scores = [1, 2, 3, 4, 5];
const field = 'w-full max-w-lg rounded-lg border border-[#A3AD9E] bg-white px-3 py-2 text-base';
interface Review { id: string; rating: number | null; comment: string; created_at: string }

export function GuideFeedback({ tourId, language = 'es' }: { tourId: string; language?: 'es' | 'en' }) {
  const copy = language === 'en' ? english : spanish;
  const endpoint = '/api/guide-feedback?tour=' + encodeURIComponent(tourId);
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);
  const pending = useRef<{ id: string; fingerprint: string } | null>(null);
  const dateFormat = new Intl.DateTimeFormat(language === 'en' ? 'en' : 'es-CL', { dateStyle: 'medium', timeZone: 'America/Santiago' });

  async function load(signal?: AbortSignal) {
    try {
      const response = await fetch(endpoint, { signal });
      if (!response.ok) throw new Error();
      const data = await response.json();
      setReviews(data.reviews);
      setUnavailable(false);
    } catch {
      if (!signal?.aborted) setUnavailable(true);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    if (window.location.hash === '#opiniones') document.getElementById('opiniones')?.scrollIntoView({ block: 'start' });
    return () => controller.abort();
  }, [endpoint]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const score = (key: string) => Number(values.get(key)) || null;
    const survey = signals.map(score);
    const comment = String(values.get('comment')).trim();
    const payload = { rating: score('rating'), clarity: survey[0], learning: survey[1], navigation: survey[2], comment, website: values.get('website') };
    if (survey.some(Boolean) && !survey.every(Boolean)) { setStatus(copy.incomplete); return; }
    if (!payload.rating && !comment && !survey.every(Boolean)) { setStatus(copy.empty); return; }

    const fingerprint = JSON.stringify(payload);
    if (pending.current?.fingerprint !== fingerprint) pending.current = { id: crypto.randomUUID(), fingerprint };
    setSaving(true);
    setStatus('');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, id: pending.current.id }),
      });
      if (!response.ok) { setStatus(response.status === 429 ? copy.limit : copy.unavailable); return; }
      pending.current = null;
      form.reset();
      setStatus(copy.saved);
      void load();
    } catch {
      setStatus(copy.unavailable);
    } finally {
      setSaving(false);
    }
  }

  const options = <><option value="">{copy.choose}</option>{scores.map((n) => <option key={n} value={n}>{n}</option>)}</>;

  return (
    <section id="opiniones" aria-labelledby="guide-feedback-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-8 sm:px-6">
      <div className="rounded-3xl border border-[#E4D8BF] bg-[#FFFBF2] p-5 text-[#14281C] sm:p-8">
        <h2 id="guide-feedback-title" className="text-3xl font-bold">{copy.heading}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed">{copy.intro}</p>
        {unavailable && <p role="status" className="mt-3 text-sm font-semibold">{copy.unavailable}</p>}
        <div className="mt-5 grid gap-7 lg:grid-cols-2">
          <form onSubmit={send} className="space-y-3">
            <label className="block space-y-1 text-sm font-semibold"><span className="block">{copy.rating}</span>
              <select name="rating" className={field}>{options}</select>
            </label>
            <label className="block space-y-1 text-sm font-semibold"><span className="block">{copy.comment}</span>
              <textarea name="comment" maxLength={600} rows={3} className={field} />
            </label>
            <input name="website" type="text" hidden autoComplete="off" />
            <fieldset className="space-y-2 rounded-xl border border-[#E4D8BF] p-3">
              <legend className="px-1 font-bold">{copy.survey}</legend>
              <p className="text-xs">{copy.scale}</p>
              {signals.map((key, index) => (
                <label key={key} className="flex items-center justify-between gap-3 text-sm">
                  <span>{copy.prompts[index]}</span>
                  <select name={key} className="w-36 shrink-0 rounded-lg border border-[#A3AD9E] bg-white px-2 py-2 text-base">{options}</select>
                </label>
              ))}
            </fieldset>
            <button type="submit" disabled={saving} className="rounded-xl bg-[#14281C] px-4 py-2.5 font-bold text-white disabled:opacity-60">
              {saving ? copy.sending : copy.submit}
            </button>
            <p role="status" className="text-sm font-semibold">{status}</p>
          </form>
          <div>
            <h3 className="text-xl font-bold">{copy.list}</h3>
            {!unavailable && !reviews && <p className="mt-2 text-sm">{copy.pending}</p>}
            {reviews?.length === 0 && <p className="mt-2 text-sm">{copy.none}</p>}
            <ul className="mt-2 space-y-2" aria-live="polite">
              {reviews?.map((review) => (
                <li key={review.id} className="rounded-xl border border-[#E4D8BF] bg-white p-3">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    {review.rating && <strong>{review.rating} {copy.stars}</strong>}
                    <time dateTime={review.created_at.replace(' ', 'T') + 'Z'}>{dateFormat.format(new Date(review.created_at.replace(' ', 'T') + 'Z'))}</time>
                  </div>
                  {review.comment && <p className="mt-1 whitespace-pre-wrap break-words text-sm">{review.comment}</p>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
