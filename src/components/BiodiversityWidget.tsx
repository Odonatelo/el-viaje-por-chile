import { useEffect, useId, useRef, useState } from 'react';
import { INAT_CACHE_MS, INAT_SITE, fetchObservations, inatQuery, validInatLocation, type Observations } from '../utils/inaturalist';
import '../styles/inaturalist.css';


type Flag = { enabled: boolean; projectId?: string };
type Metric = 'inat_widget_impression' | 'inat_widget_open' | 'inat_observation_click' | 'inat_register_click';
type Props = {
  routeId: string;
  stopId: string;
  lat: number;
  lng: number;
  radiusKm?: number;
  iconicTaxa?: string;
};

const BUILD_ENABLED = import.meta.env.VITE_INAT_ENABLED !== 'false';
let configRequest: Promise<Flag> | undefined;

function loadFlag() {
  configRequest ??= fetch(`${import.meta.env.BASE_URL}config/inaturalist.json`, { cache: 'no-store' })
    .then(async (response) => {
      if (!response.ok) return { enabled: true };
      const body: Flag = await response.json();
      return { enabled: body.enabled !== false, projectId: typeof body.projectId === 'string' ? body.projectId : undefined };
    })
    .catch(() => ({ enabled: true }));
  return configRequest;
}

function emit(event: Metric, routeId: string, stopId: string, details: Record<string, string | number> = {}) {
  const data = { event, routeId, stopId, ...details };
  window.dispatchEvent(new CustomEvent(event, { detail: data }));
  (window as Window & { dataLayer?: unknown[] }).dataLayer?.push(data);
}

function readCache(key: string): Observations | undefined {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return;
    const cached = JSON.parse(raw) as { until: number; data: Observations };
    if (cached.until > Date.now() && Array.isArray(cached.data?.observations)) return cached.data;
    sessionStorage.removeItem(key);
  } catch {
    // El widget sigue funcionando en navegadores con almacenamiento restringido.
  }
}

function writeCache(key: string, data: Observations) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ until: Date.now() + INAT_CACHE_MS, data }));
  } catch {
    // La caché es opcional.
  }
}

const formatCount = new Intl.NumberFormat('es-CL');

export default function BiodiversityWidget({ routeId, stopId, lat, lng, radiusKm = 10, iconicTaxa = '' }: Props) {
  const id = useId();
  const [flag, setFlag] = useState<Flag | null>(null);
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<Observations | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const counted = useRef(false);
  const enabled = BUILD_ENABLED && flag?.enabled === true && validInatLocation(lat, lng);
  const query = inatQuery(lat, lng, radiusKm, iconicTaxa, flag?.projectId).toString();
  const exploreUrl = `${INAT_SITE}/observations?${query}`;
  const newUrl = `${INAT_SITE}/observations/new`;

  useEffect(() => {
    if (!BUILD_ENABLED || !validInatLocation(lat, lng)) return;
    let mounted = true;
    loadFlag().then((config) => { if (mounted) setFlag(config); });
    return () => { mounted = false; };
  }, [lat, lng]);

  useEffect(() => {
    if (!enabled || counted.current) return;
    counted.current = true;
    emit('inat_widget_impression', routeId, stopId);
  }, [enabled, routeId, stopId]);

  useEffect(() => {
    if (!enabled || !open) return;
    const key = `inat:v2:${query}`;
    setFailed(false);
    const cached = readCache(key);
    setData(cached ?? null);
    setLoading(!cached);
    if (cached) return;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort('timeout'), 8000);
    let current = true;
    fetchObservations(query, controller.signal)
      .then((observations) => {
        if (!current) return;
        writeCache(key, observations);
        setData(observations);
      })
      .catch(() => { if (current) setFailed(true); })
      .finally(() => {
        window.clearTimeout(timeout);
        if (current) setLoading(false);
      });
    return () => {
      current = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [enabled, open, query, retry]);

  if (!enabled) return null;

  return (
    <section className="inat-widget" aria-labelledby={`${id}-title`}>
      <header className="inat-head">
        <h3 id={`${id}-title`}>Biodiversidad observada</h3>
        <button type="button" className="inat-toggle" aria-expanded={open} aria-controls={`${id}-observations`}
          onClick={() => {
            if (!open) emit('inat_widget_open', routeId, stopId, { source: 'manual' });
            setOpen(!open);
          }}>
          {open ? 'Ocultar' : 'Ver biodiversidad de esta zona'}
        </button>
      </header>
      <div id={`${id}-observations`} hidden={!open} aria-busy={loading}>
        {loading && <p className="inat-status" role="status">Cargando observaciones cercanas…</p>}
        {failed && (
          <p className="inat-status" role="status">
            No se pudieron cargar las observaciones. <button className="inat-retry" type="button" onClick={() => setRetry(retry + 1)}>Reintentar</button>
          </p>
        )}
        {data && (
          <>
            <p className="inat-meta">{formatCount.format(data.total)} observaciones en la zona · {data.observations.length} en esta lista.</p>
            {data.observations.length === 0 && <p className="inat-status">Aún no hay observaciones con estos filtros.</p>}
            <ul className="inat-grid">
              {data.observations.map(({ id: observationId, name, commonName, date, photo }) => (
                <li key={observationId} className="inat-card">
                  <a href={`${INAT_SITE}/observations/${observationId}`} target="_blank" rel="noopener noreferrer"
                    onClick={() => emit('inat_observation_click', routeId, stopId, { observationId })}>
                    {photo && (
                      <img
                        src={photo.url}
                        srcSet={photo.largeUrl && photo.largeUrl !== photo.url ? `${photo.url} 1x, ${photo.largeUrl} 2x` : undefined}
                        alt=""
                        width="220"
                        height="144"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={(event) => {
                          const image = event.currentTarget;
                          if (image.srcset) image.removeAttribute('srcset');
                          else image.hidden = true;
                        }}
                      />
                    )}
                    <strong>{commonName || name}</strong>
                    {commonName && <i>{name}</i>}
                    {date && <time dateTime={date}>{date}</time>}
                  </a>
                  {photo && <small>{photo.attribution}</small>}
                </li>
              ))}
            </ul>
          </>
        )}
        <footer className="inat-links">
          <a href={exploreUrl} target="_blank" rel="noopener noreferrer">Abrir en iNaturalist</a>
          <a href={newUrl} target="_blank" rel="noopener noreferrer"
            onClick={() => emit('inat_register_click', routeId, stopId)}>Registrar una observación</a>
        </footer>
      </div>
    </section>
  );
}
