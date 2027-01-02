import { GuideImage } from './GuideImage';
import React, { useEffect, useState } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Clock, 
  Sparkles, 
  FileText, 
  ExternalLink, 
  Youtube, 
  Instagram, 
  Globe, 
  Download, 
  Lightbulb, 
  Info,
  Navigation,
  Compass,
  LayoutList,
  Star,
  Gamepad2
} from 'lucide-react';
import { TourStop, Tour } from '../types';
import { AudioGuidePlayer } from './AudioGuidePlayer';
import { ArboretumMeditation, ARBORETUM_STOP_ID, RIO_CLARILLO_TOUR_ID } from './ArboretumMeditation';
import { NarrativeText } from './NarrativeText';
import { CHILOE_FOGONES_ID, chiloePartners, partnerMapUrl } from '../data/chiloePartners';
import BiodiversityWidget from './BiodiversityWidget';
import { GamePopup } from './GamePopup';
import { getYouTubeEmbedUrl } from '../utils/audioUtils';
import { enhanceImageUrl } from '../utils/imageQuality';

const FALLBACK_IMAGE = 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Ventisquero_Colgante_Parque_Nacional_Queulat.jpg/1280px-Ventisquero_Colgante_Parque_Nacional_Queulat.jpg';

const chiloeTripadvisorReviews: Partial<Record<string, { name: string; url: string }[]>> = {
  'stop-chiloe-vivo-ancud': [
    {
      name: 'Fuerte San Antonio',
      url: 'https://www.tripadvisor.cl/Attraction_Review-g317803-d7018908-Reviews-Fuerte_San_Antonio-Ancud_Isla_Chiloe_Los_Lagos_Region.html',
    },
  ],
  'stop-chiloe-vivo-punihuil': [
    {
      name: 'Islotes de Puñihuil',
      url: 'https://www.tripadvisor.com/Attraction_Review-g303671-d2329218-Reviews-Islotes_de_Punihuil-Isla_Chiloe_Los_Lagos_Region.html',
    },
  ],
  'stop-chiloe-vivo-aucar': [
    {
      name: 'Isla Aucar',
      url: 'https://www.tripadvisor.cl/Attraction_Review-g6620899-d7147222-Reviews-Isla_Aucar-Quemchi_Isla_Chiloe_Los_Lagos_Region.html',
    },
  ],
  'stop-chiloe-vivo-dalcahue': [
    {
      name: 'Feria Artesanal de Dalcahue',
      url: 'https://www.tripadvisor.com/Attraction_Review-g3468256-d8041933-Reviews-Feria_Artesanal_Dalcahue-Dalcahue_Isla_Chiloe_Los_Lagos_Region.html',
    },
    {
      name: 'Cocinerías de Dalcahue',
      url: 'https://www.tripadvisor.com/Restaurant_Review-g3468256-d6537042-Reviews-Cocinerias_De_Dalcahue-Dalcahue_Isla_Chiloe_Los_Lagos_Region.html',
    },
  ],
  'stop-chiloe-vivo-castro': [
    {
      name: 'Mercado Municipal Lillo',
      url: 'https://www.tripadvisor.cl/Attraction_Review-g317804-d9975350-Reviews-or10-Mercado_Municipal_Lillo-Castro_Isla_Chiloe_Los_Lagos_Region.html',
    },
  ],
  'stop-chiloe-vivo-achao': [
    {
      name: 'Mirador Alto La Paloma',
      url: 'https://www.tripadvisor.cl/Attraction_Review-g2695202-d7815214-Reviews-Mirador_Alto_La_Paloma-Achao_Isla_Quinchao_Los_Rios_Region.html',
    },
    {
      name: 'Iglesia de Santa María de Loreto',
      url: 'https://www.tripadvisor.cl/Attraction_Review-g2695202-d13558204-Reviews-Iglesia_de_Santa_Maria_de_Loreto-Achao_Isla_Quinchao_Los_Rios_Region.html',
    },
  ],
  'stop-chiloe-vivo-lemuy': [
    {
      name: 'Mirador La Voladora',
      url: 'https://www.tripadvisor.cl/Attraction_Review-g12830827-d19564716-Reviews-Mirador_La_Voladora-Puqueldon_Isla_Lemuy_Los_Lagos_Region.html',
    },
  ],
  'stop-chiloe-vivo-chonchi': [
    {
      name: 'Museo de las Tradiciones Chonchinas',
      url: 'https://www.tripadvisor.co/Attraction_Review-g1440265-d4872512-Reviews-Museo_de_las_Tradiciones_Chonchinas-Chonchi_Isla_Chiloe_Los_Lagos_Region.html',
    },
  ],
  'stop-chiloe-vivo-cucao': [
    {
      name: 'Parque Nacional Chiloé',
      url: 'https://www.tripadvisor.cl/Attraction_Review-g303671-d315645-Reviews-or10-Parque_Nacional_Chiloe-Isla_Chiloe_Los_Lagos_Region.html',
    },
  ],
  'stop-chiloe-vivo-quellon': [
    {
      name: 'Hito Cero',
      url: 'https://www.tripadvisor.cl/Attraction_Review-g1833165-d8761075-Reviews-Hito_Cero-Quellon_Isla_Chiloe_Los_Lagos_Region.html',
    },
  ],
};

interface StopDetailModalProps {
  stop: TourStop;
  tour: Tour;
  onClose: () => void;
  onBackToMenu?: () => void;
  onSelectNextStop?: () => void;
  onSelectPrevStop?: () => void;
  hasNextStop?: boolean;
  hasPrevStop?: boolean;
}

export const StopDetailModal: React.FC<StopDetailModalProps> = ({
  stop,
  tour,
  onClose,
  onBackToMenu,
  onSelectNextStop,
  onSelectPrevStop,
  hasNextStop = false,
  hasPrevStop = false,
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [gameOpen, setGameOpen] = useState(false);
  const [gameDone, setGameDone] = useState(false);
  const [igReelCode, setIgReelCode] = useState<string | null>(null);
  useEffect(() => {
    setSelectedImageIndex(0);
    setGameOpen(false);
    setGameDone(false);
    setIgReelCode(null);
  }, [stop.id]);

  const tripadvisorReviews = tour.id === CHILOE_FOGONES_ID ? chiloeTripadvisorReviews[stop.id] : undefined;

  const images = stop.images || [];
  const primaryImage = images[selectedImageIndex] || images[0] || {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Ventisquero_Colgante_Parque_Nacional_Queulat.jpg/1280px-Ventisquero_Colgante_Parque_Nacional_Queulat.jpg',
    caption: stop.title,
  };

  const youtubeEmbedUrl = getYouTubeEmbedUrl(stop.youtubeUrl);

  const openInGoogleMaps = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${stop.location.lat},${stop.location.lng}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex justify-center p-2 sm:p-4 md:p-6 animate-fadeIn">
      <div 
        className="relative bg-white text-slate-900 w-full max-w-4xl rounded-3xl shadow-2xl border border-[#E4D8BF] overflow-hidden my-auto max-h-[92vh] flex flex-col font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header Bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between px-5 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#E4D8BF]">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#B04E2A] text-white font-bold text-xs shadow">
              {stop.order}
            </span>
            <div className="truncate">
              <span className="text-xs font-semibold text-[#B04E2A] uppercase tracking-wider block">
                Parada {stop.order} de {tour.stops.length} • {tour.city}
              </span>
              <h2 className="text-base sm:text-lg font-bold text-[#14281C] truncate leading-tight font-['Cormorant_Garamond',Georgia,serif]">
                {stop.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick nav stops */}
            <div className="hidden sm:flex items-center gap-1 border-r border-[#E4D8BF] pr-2 mr-1">
              <button
                onClick={onSelectPrevStop}
                disabled={!hasPrevStop}
                className="p-1.5 rounded-lg text-slate-600 hover:bg-[#F6F1E5] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                title="Parada anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={onSelectNextStop}
                disabled={!hasNextStop}
                className="p-1.5 rounded-lg text-slate-600 hover:bg-[#F6F1E5] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                title="Siguiente parada"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={onBackToMenu}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-slate-600 hover:bg-[#F6F1E5] transition-colors text-xs font-bold"
              title="Volver al menú principal de la audioguía"
            >
              <LayoutList className="w-4 h-4" />
              <span className="hidden sm:inline">Menú</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-[#F6F1E5] transition-colors"
              title="Cerrar ventana"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-6 bg-white">
          
          {/* Main Visual Gallery & Hero Banner */}
          <div className="space-y-2">
            <div className="relative h-64 sm:h-80 md:h-96 w-full rounded-2xl overflow-hidden shadow-md bg-slate-900 group">
              <GuideImage
                detail
                src={primaryImage.url}
                alt={primaryImage.caption || stop.title}
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 bg-slate-900"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = FALLBACK_IMAGE; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14281C]/85 via-transparent to-black/20" />
              
              {/* Category and Stay Time badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                <span className="bg-white/90 backdrop-blur-md text-[#14281C] text-xs font-bold px-3 py-1 rounded-full shadow capitalize">
                  {stop.heritageLabel || stop.category || 'Atractivo'}
                </span>
                <span className="bg-[#14281C]/80 backdrop-blur-md text-white text-xs font-medium px-3 py-1 rounded-full shadow flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#E8A58B]" />
                  {stop.estimatedStayMinutes || 15} min de visita
                </span>
              </div>

              {/* Caption & Location at bottom */}
              <div className="absolute bottom-3 left-3 right-3 text-white">
                {stop.subtitle && (
                  <p className="text-sm sm:text-base font-medium text-[#E8A58B] drop-shadow mb-1">
                    {stop.subtitle}
                  </p>
                )}
                {primaryImage.caption && (
                  <p className="text-xs text-slate-200/90 italic drop-shadow">
                    📷 {primaryImage.caption}
                  </p>
                )}
              </div>
            </div>

            {stop.atacamaLocation && (
              <section className="space-y-2 rounded-xl bg-amber-50 p-4 text-sm text-stone-800">
                <h3 className="font-bold">Ubicación exacta</h3>
                <p>{stop.location.lat}, {stop.location.lng} · A {stop.atacamaLocation.distanceFromPlazaKm} km de la plaza · Rumbo {stop.atacamaLocation.bearingFromPlazaDeg}° · Radio GPS {stop.triggerRadiusMeters} m</p>
                <p><b>Cómo llegar</b> · {stop.atacamaLocation.howToGetThere}</p>
                <p><b>Dónde situarte</b> · {stop.atacamaLocation.exactStandingPoint}</p>
                <a className="underline" target="_blank" rel="noopener" href={`https://www.openstreetmap.org/?mlat=${stop.location.lat}&mlon=${stop.location.lng}#map=17/${stop.location.lat}/${stop.location.lng}`}>OpenStreetMap</a>
                {' · '}
                <a className="underline" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${stop.location.lat},${stop.location.lng}`}>Google Maps</a>
              </section>
            )}
            {/* Thumbnail selector if multiple images */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={img.id || idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                      selectedImageIndex === idx
                        ? 'border-[#B04E2A] scale-105 shadow-md'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <GuideImage src={img.url} alt={img.caption} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* AUDIO GUIDE PLAYER BAR */}
          <div className="bg-[#F6F1E5] p-4 sm:p-5 rounded-2xl border border-[#E4D8BF] space-y-2 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#14281C] uppercase tracking-wider flex items-center gap-1.5 font-['Cormorant_Garamond',Georgia,serif]">
                <Sparkles className="w-4 h-4 text-[#B04E2A]" />
                Audioguía Oficial del Atractivo
              </span>
              <span className="text-xs font-semibold text-[#B04E2A]">
                {stop.audio?.type === 'ai_generated' ? 'Voz IA (' + (stop.audio.voiceName || 'Kore') + ')' : 'Audio Local'}
              </span>
            </div>

            <AudioGuidePlayer
              audio={stop.audio}
              fallbackText={stop.narrativeText}
              stopTitle={stop.title}
              tourTitle={tour.title}
            />
          </div>

          {tour.id === RIO_CLARILLO_TOUR_ID && stop.id === ARBORETUM_STOP_ID && <ArboretumMeditation />}

          {/* Juego interactivo (iframe en pop-up): a la vista apenas se abre la parada */}
          {stop.game && (
            <div className="bg-[#14281C] rounded-2xl p-5 shadow-md">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 font-['Cormorant_Garamond',Georgia,serif]">
                <Gamepad2 className="w-4 h-4 text-[#FFB000]" />
                Juega y aprende en esta parada
              </h3>
              {stop.game.description && (
                <p className="mt-2 text-sm text-[#E8E3D3] leading-relaxed">{stop.game.description}</p>
              )}
              {gameDone && (
                <p className="mt-3 block rounded-xl bg-[#14532d] text-[#dcfce7] px-3 py-2 text-xs font-bold leading-relaxed">
                  🎉 ¡Parada completada! Completaste el juego de esta parada. Sigue la audioguía ▶
                </p>
              )}
              <button
                onClick={() => setGameOpen(true)}
                className="mt-4 inline-flex items-center gap-2 bg-[#FFB000] hover:bg-[#ffc233] text-[#14281C] font-bold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <Gamepad2 className="w-5 h-5" />
                {stop.game.ctaLabel || 'Jugar'}
              </button>
              <p className="mt-2 text-[11px] text-white/60">2–3 minutos · Flechas del teclado o desliza el dedo en el celular</p>
            </div>
          )}

          <div key={stop.id}>
            <BiodiversityWidget
              routeId={tour.id}
              stopId={stop.id}
              lat={stop.location.lat}
              lng={stop.location.lng}
              radiusKm={stop.biodiversityWidget?.radiusKm}
              iconicTaxa={stop.biodiversityWidget?.iconicTaxa}
            />
          </div>

          {/* Narrative Text Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#14281C] uppercase tracking-wider flex items-center gap-2 font-['Cormorant_Garamond',Georgia,serif]">
              <Info className="w-4 h-4 text-[#B04E2A]" />
              Historia y guion del recorrido
            </h3>
            <div className="bg-white p-5 rounded-2xl border border-[#E4D8BF] text-slate-800 text-sm sm:text-base leading-relaxed whitespace-pre-line shadow-sm">
              <NarrativeText text={stop.narrativeText} highlights={stop.audio?.transcriptHighlights} />
            </div>
            {tripadvisorReviews && (
              <ul aria-label="Reseñas en Tripadvisor" className="flex flex-wrap gap-2">
                {tripadvisorReviews.map(({ name, url }) => (
                  <li key={url}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#E4D8BF] bg-[#FFF8EB] px-3 py-2 text-sm font-semibold text-[#14281C] hover:underline focus-visible:ring-2 focus-visible:ring-[#B04E2A]"
                    >
                      <Star aria-hidden="true" className="h-4 w-4 shrink-0 fill-amber-400 text-amber-700" />
                      {name} · Reseñas en Tripadvisor
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {tour.id === CHILOE_FOGONES_ID && (
              <section aria-labelledby="chiloe-stop-partners" className="rounded-2xl border border-[#E4D8BF] bg-[#FFF8EB] p-5 text-sm text-slate-800">
                <h4 id="chiloe-stop-partners" className="font-bold text-[#14281C]">Emprendimientos del recorrido</h4>
                <p className="mt-1">Estas son opciones de visita en los sectores vinculados con esta parada. Confirma la disponibilidad antes de desplazarte.</p>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {chiloePartners.filter((place) => place.stop === stop.id).map((place) => {
                    const mapUrl = partnerMapUrl(place);
                    return (
                      <li key={place.id}>
                        <strong>{place.name}</strong> · {place.sector === place.commune ? place.sector : `${place.sector}, ${place.commune}`}
                        {mapUrl && <a className="ml-2 underline" href={mapUrl} target="_blank" rel="noopener noreferrer">Ver ubicación</a>}
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </div>

          {/* YouTube Video Section */}
          {youtubeEmbedUrl && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#14281C] uppercase tracking-wider flex items-center gap-2 font-['Cormorant_Garamond',Georgia,serif]">
                <Youtube className="w-4 h-4 text-red-600" />
                Video y Contenido Multimedia
              </h3>
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#E4D8BF] shadow-md">
                <iframe
                  src={youtubeEmbedUrl}
                  title={`Video ${stop.title}`}
                  className="absolute inset-0 w-full h-full"
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
              </div>
            </div>
          )}

          {/* Instagram: reels embebidos solo con embed oficial de Instagram, con crédito visible */}
          {stop.instagramReels && stop.instagramReels.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#14281C] uppercase tracking-wider flex items-center gap-2 font-['Cormorant_Garamond',Georgia,serif]">
                <Instagram className="w-4 h-4 text-[#C13584]" />
                Video en Instagram · Leyendas de Chiloé
              </h3>
              <div className="bg-[#FFF8EB] p-4 rounded-2xl border border-[#E4D8BF] text-xs sm:text-sm text-slate-700 space-y-2">
                <p>
                  <strong>Créditos:</strong> videos de{' '}
                  <a href="https://www.instagram.com/archivoaustral/" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-[#C13584]">
                    @archivoaustral
                  </a>{' '}
                  en Instagram, incrustados con el embed oficial (sin descargar ni re-subir).
                  Son dramatizaciones de ficción basadas en folclore (contenido IA), no evidencia: la tradición oral documentada se cita en el guion de la parada.
                </p>
                <div className="flex flex-wrap gap-2">
                  {stop.instagramReels.map((reel) => (
                    <span key={reel.code} className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => setIgReelCode(reel.code)}
                        className="inline-flex items-center gap-1.5 bg-[#14281C] text-white font-bold text-xs px-3 py-2 rounded-xl hover:bg-[#2F5238] transition-colors"
                      >
                        <Instagram className="w-3.5 h-3.5" />
                        {reel.label || 'Ver reel'}
                      </button>
                      <a
                        href={`https://www.instagram.com/archivoaustral/reel/${reel.code}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 bg-white border border-[#E4D8BF] text-[#14281C] font-semibold text-xs px-3 py-2 rounded-xl hover:underline"
                      >
                        Ver en Instagram <ExternalLink className="w-3 h-3" />
                      </a>
                    </span>
                  ))}
                </div>
                {stop.instagramReels.map((reel) => reel.caption ? (
                  <p key={`cap-${reel.code}`} className="italic text-slate-600">
                    @{reel.creditAccount || 'archivoaustral'}: «{reel.caption}»
                  </p>
                ) : null)}
                {igReelCode && (
                  <div className="relative w-full rounded-2xl overflow-hidden border border-[#E4D8BF] shadow-md bg-black" style={{ minHeight: '520px' }}>
                    <iframe
                      key={igReelCode}
                      src={`https://www.instagram.com/reel/${igReelCode}/embed`}
                      title={`Reel de Instagram de @archivoaustral — ${stop.title}`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                      className="w-full border-0"
                      style={{ minHeight: '520px' }}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Juego interactivo: movido arriba, tras el reproductor de audio */}

          {/* Tips & Trivia Cards */}
          {(stop.tips || stop.trivia) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stop.tips && (
                <div className="bg-[#F6F1E5] border border-[#E4D8BF] rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#B04E2A] font-bold text-xs uppercase font-['Cormorant_Garamond',Georgia,serif]">
                    <Lightbulb className="w-4 h-4" />
                    <span>Consejo de Visita</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {stop.tips}
                  </p>
                </div>
              )}

              {stop.trivia && (
                <div className="bg-[#F6F1E5] border border-[#E4D8BF] rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#2F5238] font-bold text-xs uppercase font-['Cormorant_Garamond',Georgia,serif]">
                    <Sparkles className="w-4 h-4" />
                    <span>¿Sabías qué?</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {stop.trivia}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Documents & PDF Files */}
          {stop.documents && stop.documents.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#14281C] uppercase tracking-wider flex items-center gap-2 font-['Cormorant_Garamond',Georgia,serif]">
                <FileText className="w-4 h-4 text-[#B04E2A]" />
                Guías y Archivos Adjuntos ({stop.documents.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {stop.documents.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#F6F1E5] hover:bg-[#EEE6D3] border border-[#E4D8BF] transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-[#B04E2A]/10 text-[#B04E2A] flex items-center justify-center font-bold text-xs flex-shrink-0">
                        {doc.url.toLowerCase().includes('.pdf') ? 'PDF' : 'WEB'}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate group-hover:text-[#B04E2A]">
                          {doc.name}
                        </p>
                        {doc.size && <span className="text-[10px] text-slate-500">{doc.size}</span>}
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-slate-400 group-hover:text-[#B04E2A] flex-shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* External Social Links & Navigation Action */}
          <div className="pt-4 border-t border-[#E4D8BF] flex flex-wrap items-center justify-between gap-3">
            
            {/* Social icons */}
            <div className="flex items-center gap-2">
              {stop.socialLinks?.website && (
                <a
                  href={stop.socialLinks.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F6F1E5] hover:bg-[#EEE6D3] text-xs font-semibold text-slate-700 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5 text-blue-600" />
                  <span>Sitio Web</span>
                </a>
              )}
              {stop.socialLinks?.instagram && (
                <a
                  href={stop.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-50 hover:bg-pink-100 text-xs font-semibold text-pink-700 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-pink-600" />
                  <span>Instagram</span>
                </a>
              )}
            </div>

            {/* Google Maps Route Button */}
            <button
              onClick={openInGoogleMaps}
              className="flex items-center gap-2 px-4 py-2 bg-[#14281C] hover:bg-[#1D3626] text-white rounded-xl text-xs font-bold transition-all shadow"
            >
              <Navigation className="w-3.5 h-3.5 text-[#E8A58B]" />
              <span>Cómo Llegar con Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </button>

          </div>

        </div>

        {/* Modal Bottom Footer Navigation */}
        <div className="sticky bottom-0 z-30 flex items-center justify-between px-5 py-3 bg-[#F6F1E5] border-t border-[#E4D8BF]">
          <button
            onClick={onSelectPrevStop}
            disabled={!hasPrevStop}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-white disabled:opacity-30 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Parada Anterior</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block text-xs font-bold text-[#14281C]">
              {stop.order} de {tour.stops.length}
            </span>
            {onBackToMenu && (
              <button
                onClick={onBackToMenu}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#14281C] hover:bg-[#2F5238] text-white transition-colors shadow-sm"
                title="Ver la propuesta completa de esta audioguía"
              >
                <LayoutList className="w-3.5 h-3.5 text-[#E8A58B]" />
                <span>Ver propuesta completa</span>
              </button>
            )}
          </div>

          <button
            onClick={onSelectNextStop}
            disabled={!hasNextStop}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#B04E2A] hover:bg-[#9A3F1E] text-white disabled:opacity-30 transition-colors shadow-sm"
          >
            <span>Siguiente Parada</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {stop.game && (
          <GamePopup
            src={stop.game.src}
            title={stop.game.title}
            subtitle={stop.game.subtitle}
            isOpen={gameOpen}
            onClose={() => setGameOpen(false)}
            onWin={() => setGameDone(true)}
          />
        )}

      </div>
    </div>
  );
};
