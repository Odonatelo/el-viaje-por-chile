import type { TourStop } from '../types';

export const INAT_API = 'https://api.inaturalist.org/v1/observations';
export const INAT_SITE = 'https://www.inaturalist.org';
export const INAT_LIMIT = 24;
export const INAT_CACHE_MS = 10 * 60 * 1000;

const habitatTerms = /\b(?:avistamientos?|observacion(?:es)?|observar|flora|fauna|biodiversidad|aves?|insectos?|hongos?|plantas?|arbol(?:es)?|bosques?|dunas?|estuarios?|caletas?|costas?|coster[oa]s?|mirador(?:es)?|quebradas?|humedal(?:es)?)\b/;
const displayLicenses = new Set(['cc0', 'cc-by', 'cc-by-sa']);

export function isInatDefault(stop: Pick<TourStop, 'category' | 'title'> & Partial<TourStop> & { description?: string }) {
  if (typeof stop.biodiversityWidget?.enabledByDefault === 'boolean') {
    return stop.biodiversityWidget.enabledByDefault;
  }
  const category = stop.category?.toLowerCase();
  if (category === 'nature' || category === 'viewpoint') return true;
  const description = stop.description || [stop.subtitle, stop.narrativeText].filter(Boolean).join(' ');
  const text = `${stop.title} ${description}`.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  return habitatTerms.test(text);
}

export function validInatLocation(lat?: number, lng?: number) {
  return typeof lat === 'number' && Number.isFinite(lat) && Math.abs(lat) <= 90
    && typeof lng === 'number' && Number.isFinite(lng) && Math.abs(lng) <= 180;
}

export function inatQuery(lat: number, lng: number, radiusKm = 10, iconicTaxa = '', projectId = '') {
  const radius = Number.isFinite(radiusKm) ? Math.min(50, Math.max(1, radiusKm)) : 10;
  const params = new URLSearchParams({ lat: String(lat), lng: String(lng), radius: String(radius) });
  if (iconicTaxa.trim()) params.set('iconic_taxa', iconicTaxa.trim());
  if (/^[a-z0-9-]{1,100}$/i.test(projectId)) params.set('project_id', projectId);
  return params;
}

export function inatPhoto(photos: { url?: string; license_code?: string; attribution?: string }[] = []) {
  const photo = photos.find(({ url, license_code, attribution }) =>
    url && attribution && license_code && displayLicenses.has(license_code)
    && /^https:\/\/(?:[a-z0-9-]+\.)*(?:inaturalist\.org|amazonaws\.com)\//i.test(url));
  if (!photo) return undefined;
  return {
    ...photo,
    url: photo.url!.replace(/\/square(?=\.)/, '/medium'),
    largeUrl: photo.url!.replace(/\/square(?=\.)/, '/large'),
  };
}

type InatPhoto = NonNullable<ReturnType<typeof inatPhoto>>;
type Observation = {
  id: number;
  name: string;
  commonName?: string;
  date?: string;
  photo?: InatPhoto;
};
export type Observations = { total: number; observations: Observation[] };
type ObservationResponse = {
  total_results?: number;
  results: {
    id: number;
    observed_on?: string;
    taxon?: { name?: string; preferred_common_name?: string };
    photos?: Parameters<typeof inatPhoto>[0];
  }[];
};

export async function fetchObservations(query: string, signal: AbortSignal): Promise<Observations> {
  const res = await fetch(`${INAT_API}?${query}&per_page=${INAT_LIMIT}&order_by=observed_on&order=desc&locale=es`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const result: ObservationResponse = await res.json();
  const observations = result.results.slice(0, INAT_LIMIT).filter((item) => Number.isSafeInteger(item.id)).map((item) => ({
    id: item.id,
    name: item.taxon?.name || 'Identificación pendiente',
    commonName: item.taxon?.preferred_common_name,
    date: item.observed_on,
    photo: inatPhoto(item.photos),
  }));
  return { total: Number.isFinite(result.total_results) ? result.total_results! : observations.length, observations };
}
