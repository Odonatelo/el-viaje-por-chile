import { GuideFeedback } from './GuideFeedback';
import nearbyAttractions from '../data/nearbyAttractions.json';
import type { NearbyAttraction } from '../data/nearbyAttraction';
import { LLANQUIHUE_TRIPADVISOR } from '../data/llanquihueTripadvisor';
import { LosMuermosCrossword } from './LosMuermosCrossword';
import { LosMuermosMapPopup } from './LosMuermosMapPopup';
import { MaullinCrossword } from './MaullinCrossword';
import { ChiloeCrossword } from './ChiloeCrossword';
import { GuideImage } from './GuideImage';
import React, { useState, useEffect, useRef } from 'react';
import { enhanceImageUrl } from '../utils/imageQuality';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Navigation, 
  Star, 
  Share2, 
  Download, 
  Play, 
  Heart, 
  Sparkles, 
  Globe, 
  Instagram, 
  Youtube, 
  FileText, 
  Compass, 
  Layers,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Mountain,
  Radio,
  QrCode,
  ExternalLink,
  BookOpen,
  LayoutList,
  X,
  Route
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Tour, TourStop } from '../types';
import L from 'leaflet';
import { TourMap } from './TourMap';
import { GamePopup } from './GamePopup';
import { Grape } from 'lucide-react';
import { chiloePartners } from '../data/chiloePartners';
import { StopDetailModal } from './StopDetailModal';
import { AudioGuidePlayer } from './AudioGuidePlayer';
import { ArboretumMeditation, ARBORETUM_STOP_ID, RIO_CLARILLO_TOUR_ID } from './ArboretumMeditation';
import { TourExportModal } from './TourExportModal';
import { QRCodeModal } from './QRCodeModal';
import { RelatedShopStrip } from './ShopSection';

function MobileMapPreview({ stops }: { stops: TourStop[] }) {
  const container = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const points: L.LatLngTuple[] = stops
      .filter(({ location }) => Number.isFinite(location?.lat) && Number.isFinite(location?.lng))
      .map(({ location }) => [location.lat, location.lng]);
    if (!points.length) return;

    const bounds = L.latLngBounds(points);
    let map: L.Map | undefined;
    const observer = new ResizeObserver(() => {
      if (!el.clientWidth || !el.clientHeight) return;
      if (!map) {
        map = L.map(el, {
          zoomControl: false, attributionControl: false, keyboard: false,
          dragging: false, scrollWheelZoom: false, touchZoom: false,
          doubleClickZoom: false, boxZoom: false, zoomSnap: 0.1,
        });
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
        for (const point of points) {
          L.circleMarker(point, {
            radius: 4, color: '#fff', weight: 1.5, fillColor: '#842442',
            fillOpacity: 1, interactive: false,
          }).addTo(map);
        }
      }
      map.invalidateSize({ pan: false });
      map.fitBounds(bounds, {
        paddingTopLeft: [14, 14], paddingBottomRight: [14, 29], maxZoom: 18, animate: false,
      });
    });
    observer.observe(el);
    return () => { observer.disconnect(); map?.remove(); };
  }, [stops]);

  return (
    <span aria-hidden="true" className="relative isolate block w-full aspect-[700/406] pointer-events-none">
      <span ref={container} className="absolute inset-0 block z-0" />
      <span className="absolute bottom-0 right-0 bg-white/90 px-1 text-[10px] text-slate-800">© OpenStreetMap contributors</span>
    </span>
  );
}

interface TourDetailViewProps {
  tour: Tour;
  onBack: () => void;
  onEditTour?: (tour: Tour) => void;
  initialStopId?: string;
  relatedTours?: Tour[];
  onOpenTour?: (tourId: string) => void;
}

export const TourDetailView: React.FC<TourDetailViewProps> = ({
  tour,
  onBack,
  onEditTour,
  initialStopId,
  relatedTours,
  onOpenTour,
}) => {
  const featuredAudio = tour.id === 'tour-los-muermos-paraiso-perdido';
  const isChiloeFogones = tour.id === 'tour-chiloe-fogones-y-mareas';
  const isValleMaipo = tour.id === 'tour-valle-del-maipo';
  const isLagoLlanquihue = tour.id === 'tour-lago-llanquihue';
  const isMim = tour.id === 'tour-museo-interactivo-mirador';
  const puertoMonttGame = tour.id === 'tour-puerto-montt-bizarro'
    ? tour.stops.find(stop => stop.game?.src.startsWith('/juego-puerto-montt-zombies'))?.game
    : undefined;
  const featuredGame = isMim ? {
    title: 'Fungi Explorador',
    subtitle: 'Sala Fungi · Museo Interactivo Mirador',
    src: '/juegos/mim/juego-hongos-fungi.html?embed=1',
  } : isLagoLlanquihue ? {
    title: 'El conejo del Cerro Philippi',
    subtitle: 'Puerto Varas · Naturaleza, historia y siete pistas',
    src: '/juegos/llanquihue/cerro-philippi.html?embed=1',
  } : isValleMaipo ? tour.stops.find(s => s.id === 'stop-maipo-mesa-vendimia')?.game : undefined;
  const [featuredGameOpen, setFeaturedGameOpen] = useState(false);
  const [philippiHistory, setPhilippiHistory] = useState(false);
  const isMaullin = tour.id === 'tour-maullin-agua-memoria-sabor';
  const offersFeedback = isMaullin || featuredAudio;
  const attractions = (nearbyAttractions as Record<string, NearbyAttraction[]>)[tour.id];
  const [activeStop, setActiveStop] = useState<TourStop | null>(null);
  const [selectedStopModal, setSelectedStopModal] = useState<TourStop | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrStop, setQrStop] = useState<TourStop | null>(null);
  const [showMapModal, setShowMapModal] = useState(false);
  const [showIllustratedMap, setShowIllustratedMap] = useState(false);
  const openIllustratedMap = () => {
    document.querySelectorAll<HTMLAudioElement>('audio').forEach((player) => player.pause());
    setShowIllustratedMap(true);
  };
  const stopsListRef = useRef<HTMLDivElement | null>(null);

  // Cierra el episodio y regresa al menú de la audioguía (itinerario completo)
  const handleBackToTourMenu = () => {
    setSelectedStopModal(null);
    setQrStop(null);
    setShowQrModal(false);
    setTimeout(() => {
      stopsListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  // Guided Walk Simulation / GPS state
  const [isWalkMode, setIsWalkMode] = useState(false);
  const [currentWalkStopIndex, setCurrentWalkStopIndex] = useState(0);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [walkProgress, setWalkProgress] = useState<number[]>([]); // indexes visited
  const [tourCompleted, setTourCompleted] = useState(false);

  // Initialize selected stop (deep link /tour/:id/:stopId abre esa parada directo)
  const deepLinkAppliedRef = useRef<string | null>(null);
  useEffect(() => {
    if (!tour.stops || tour.stops.length === 0) return;
    const linkKey = `${tour.id}:${initialStopId}`;
    if (initialStopId && deepLinkAppliedRef.current !== linkKey) {
      const fromLink = tour.stops.find((s) => s.id === initialStopId);
      if (fromLink) {
        deepLinkAppliedRef.current = linkKey;
        setActiveStop(fromLink);
        setSelectedStopModal(fromLink);
        return;
      }
    }
    if (deepLinkAppliedRef.current !== tour.id) {
      deepLinkAppliedRef.current = tour.id;
      setActiveStop(tour.stops[0]);
    }
  }, [tour, initialStopId]);

  // Lock body scroll while the interactive map popup is open (mobile)
  useEffect(() => {
    document.body.style.overflow = showMapModal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showMapModal]);

  // Handle Walking Simulation
  const handleStartWalkMode = () => {
    setIsWalkMode(true);
    setCurrentWalkStopIndex(0);
    setWalkProgress([0]);
    setTourCompleted(false);
    if (tour.stops.length > 0) {
      const first = tour.stops[0];
      setUserLocation({ lat: first.location.lat, lng: first.location.lng });
      setActiveStop(first);
      setSelectedStopModal(first);
    }
  };

  const handleNextWalkStop = () => {
    const nextIdx = currentWalkStopIndex + 1;
    if (nextIdx < tour.stops.length) {
      setCurrentWalkStopIndex(nextIdx);
      const nextStop = tour.stops[nextIdx];
      setUserLocation({ lat: nextStop.location.lat, lng: nextStop.location.lng });
      setActiveStop(nextStop);
      setSelectedStopModal(nextStop);
      setWalkProgress(prev => [...prev, nextIdx]);
    } else {
      // Tour Completed! Trigger celebratory confetti
      setWalkProgress(Array.from({ length: tour.stops.length }, (_, i) => i));
      setTourCompleted(true);
      confetti({
        particleCount: 120,
        spread: 75,
        origin: { y: 0.6 }
      });
    }
  };

  const getShareUrl = () => {
    const base = (typeof window !== 'undefined' && window.location.origin) || 'https://www.interpretaciondelpatrimonio.cl';
    const stop = selectedStopModal || activeStop;
    return stop
      ? `${base}/tour/${encodeURIComponent(tour.id)}/${encodeURIComponent(stop.id)}`
      : `${base}/tour/${encodeURIComponent(tour.id)}`;
  };

  const handleShare = async () => {
    const url = getShareUrl();
    const text = `${tour.title} — Audioguía interpretativa de ${tour.city}, Chile`;
    if (navigator.share) {
      try {
        await navigator.share({ title: tour.title, text, url });
        return;
      } catch {
        // usuario cerró el diálogo nativo
      }
    }
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleWhatsAppShare = () => {
    const url = getShareUrl();
    const text = encodeURIComponent(
      `🎧 ${tour.title} — Audioguía interpretativa de ${tour.city}, Chile\n${url}`,
    );
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const currentStopIndex = tour.stops.findIndex(s => s.id === selectedStopModal?.id);
  const hasNextStop = currentStopIndex !== -1 && currentStopIndex < tour.stops.length - 1;
  const hasPrevStop = currentStopIndex > 0;

  const renderStopCard = (stop: TourStop, idx: number) => {
    const isActive = stop.id === activeStop?.id;
    const isVisited = walkProgress.includes(idx);
    const thumb = enhanceImageUrl(stop.images[0]?.url || 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Palafitos_de_Castro%2C_Chilo%C3%A9.jpg/1280px-Palafitos_de_Castro%2C_Chilo%C3%A9.jpg');

    return (
      <div
        key={stop.id}
        onClick={() => {
          setActiveStop(stop);
          setSelectedStopModal(stop);
        }}
        className={`flex items-center gap-3.5 p-3 rounded-2xl border cursor-pointer transition-all ${
          isActive
            ? 'bg-[#F1EAD9] border-[#B04E2A] shadow-md ring-2 ring-[#B04E2A]/30'
            : 'bg-white border-[#E4D8BF] hover:border-slate-400 hover:bg-[#F6F1E5]'
        }`}
      >
        <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-slate-900 shadow-inner">
          <GuideImage src={thumb} alt={stop.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" decoding="async" />
          <span className={`absolute top-1 left-1 w-5 h-5 rounded-full text-white font-bold text-[10px] flex items-center justify-center shadow ${
            isVisited ? 'bg-[#2F5238]' : 'bg-[#B04E2A]'
          }`}>
            {isVisited ? '✓' : stop.order}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <h4 className="font-bold text-[#14281C] text-sm truncate leading-tight font-['Cormorant_Garamond',Georgia,serif]">
            {stop.title}
          </h4>
          {stop.subtitle && (
            <p className="text-xs text-slate-600 truncate mt-0.5">{stop.subtitle}</p>
          )}
          <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
            <span className="capitalize font-semibold text-[#14281C]">{stop.heritageLabel ?? stop.category}</span>
            <span>• ⏱️ {stop.estimatedStayMinutes || 15}m</span>
            {stop.audio && <span className="text-[#B04E2A] font-semibold">🎧 Audioguía</span>}
          </div>
          {tour.id === RIO_CLARILLO_TOUR_ID && stop.id === ARBORETUM_STOP_ID && (
            <p className="mt-1 text-xs font-bold text-[#315b3a]">Meditación guiada · 6 min · Muro del bosque</p>
          )}
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setQrStop(stop);
              setShowQrModal(true);
            }}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-[#B04E2A]/10 text-slate-500 hover:text-[#B04E2A] transition-colors"
            title={`Generar Código QR para ${stop.title}`}
          >
            <QrCode className="w-4 h-4" />
          </button>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F6F1E5] text-slate-900 pb-20 font-sans">
      
      {/* Top Sticky Navigation */}
      <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E4D8BF] px-4 sm:px-6 py-3 flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-[#EEE6D3] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#B04E2A]" />
          <span>Explorar Rutas de Chile</span>
        </button>

        <div className="flex items-center gap-2">
          {onEditTour && (
            <button
              onClick={() => onEditTour(tour)}
              className="px-3.5 py-1.5 rounded-xl bg-[#EEE6D3] hover:bg-[#E4D8BF] text-slate-800 text-xs font-bold transition-colors"
            >
              Editar en Studio
            </button>
          )}

          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`p-2 rounded-xl border transition-colors ${
              isFavorite ? 'bg-[#B04E2A]/10 text-[#B04E2A] border-[#B04E2A]/30' : 'bg-white text-slate-600 border-[#E4D8BF] hover:bg-[#F6F1E5]'
            }`}
            title="Guardar en favoritos"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={handleShare}
            className="p-2 rounded-xl bg-white text-slate-600 border border-[#E4D8BF] hover:bg-[#F6F1E5] transition-colors relative"
            title="Compartir ruta"
          >
            <Share2 className="w-4 h-4" />
            {copiedLink && (
              <span className="absolute -bottom-8 right-0 bg-[#14281C] text-white text-[10px] px-2 py-1 rounded shadow whitespace-nowrap">
                ¡Enlace copiado!
              </span>
            )}
          </button>

          <button
            onClick={() => {
              setQrStop(null);
              setShowQrModal(true);
            }}
            className="p-2 rounded-xl bg-white text-slate-600 border border-[#E4D8BF] hover:bg-[#F6F1E5] transition-colors"
            title="Compartir el código QR de la audioguía"
            aria-label="Compartir el código QR de la audioguía"
          >
            <QrCode className="w-4 h-4" />
          </button>

          <button
            onClick={handleWhatsAppShare}
            className="p-2 rounded-xl bg-[#25D366] text-white hover:bg-[#1ebe5b] transition-colors"
            title="Compartir por WhatsApp"
            aria-label="Compartir por WhatsApp"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.83 14.12c-.25.7-1.45 1.33-2.02 1.38-.52.05-1.17.07-1.89-.12-.43-.13-.99-.32-1.71-.63-3.01-1.3-4.98-4.33-5.13-4.53-.15-.2-1.22-1.63-1.22-3.11s.77-2.2 1.05-2.5c.27-.3.6-.37.8-.37s.44.01.63.01c.2 0 .47-.08.74.56.28.66.95 2.28 1.03 2.45.08.17.13.37.03.59-.1.23-.15.37-.3.57-.15.2-.31.44-.44.59-.15.15-.3.31-.13.61.17.3.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.45.29.15.46.13.63-.08.17-.2.73-.85.92-1.15.2-.3.39-.25.66-.15.27.1 1.73.82 2.02.97.3.15.49.22.57.35.07.13.07.75-.17 1.45z" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero Header Banner */}
      <div className="relative bg-[#14281C] text-white">
        <div className="absolute inset-0 overflow-hidden">
          <GuideImage
            detail
            src={tour.coverImage}
            alt={tour.title}
            className="w-full h-full object-cover opacity-40 scale-105 filter blur-[1px]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14281C] via-[#14281C]/80 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#B04E2A] text-white text-xs font-bold uppercase tracking-wider shadow">
              {tour.category === 'nature' ? 'Naturaleza' : tour.category === 'walking' ? 'Paseo a Pie' : tour.category === 'history' ? 'Patrimonio' : tour.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#E8A58B]" />
              {tour.city}, {tour.country}
            </span>
            {!isChiloeFogones && (
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                {offersFeedback ? <a href="#opiniones" className="underline underline-offset-4">Dejar una opinión</a> : `${tour.rating.toFixed(1)} (${tour.reviewsCount} reseñas)`}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight max-w-4xl font-['Cormorant_Garamond',Georgia,serif]">
            {tour.title}
          </h1>

          {isChiloeFogones && (
            <a className="inline-flex w-fit items-center rounded-xl bg-[#E8A58B] px-4 py-2 text-sm font-bold text-[#14281C] hover:bg-[#F1BAA5]" href="/en/tour/tour-chiloe-fogones-y-mareas" lang="en" hrefLang="en">
              English audio guide
            </a>
          )}

          {tour.theme && (
            <p className="max-w-3xl border-l-4 border-[#E8A58B] pl-4 text-base font-medium leading-relaxed text-white/95 sm:text-lg">
              {tour.theme}
            </p>
          )}

          {tour.tagline && (
            <p className="text-sm sm:text-base text-[#E8A58B] font-medium max-w-3xl">
              {tour.tagline}
            </p>
          )}

          {/* Quick Metrics Bar & Start Button */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#2A4533]">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#E8A58B]" />
                <span>{tour.durationMinutes} min {isChiloeFogones ? 'en paradas' : 'de recorrido'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-amber-400" />
                <span>{tour.distanceKm > 0 ? `${tour.distanceKm} km` : 'Distancia según el tramo'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>{tour.stops.length} paradas con audioguía{tour.routes && tour.routes.length ? ` · ${tour.routes.length} rutas` : ''}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {(featuredAudio || isChiloeFogones) && (
                <a
                  href="#escuchar-audioguia"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#E8A58B] px-5 py-3 text-sm font-bold text-[#14281C] hover:bg-[#F1BAA5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Play aria-hidden="true" className="h-4 w-4 fill-current" />
                  Escuchar audioguía
                </a>
              )}
              {featuredAudio && (
                <a
                  href="/en/tour/tour-los-muermos-paraiso-perdido"
                  lang="en"
                  hrefLang="en"
                  className="inline-flex items-center rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  English audio guide
                </a>
              )}
              {(isMaullin || featuredAudio) && (
                <a href={isMaullin ? '#crucigrama-maullin' : '#crucigrama-los-muermos'} className="inline-flex items-center rounded-2xl bg-[#E8A58B] px-5 py-3 text-sm font-bold text-[#14281C] hover:bg-[#F1BAA5]">
                  Jugar al crucigrama
                </a>
              )}
              <button
                onClick={() => setShowExportModal(true)}
                className="flex items-center gap-2 px-4 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-2xl font-bold text-xs shadow-lg transition-all backdrop-blur-md cursor-pointer"
                title="Descargar Formatos de Ruta: GPX, KML, Itinerario PDF"
              >
                <Download className="w-4 h-4 text-[#E8A58B]" />
                <span>Descargar Formatos de Ruta</span>
              </button>

              <button
                onClick={handleStartWalkMode}
                className="flex items-center gap-2.5 px-6 py-3 bg-[#B04E2A] hover:bg-[#9A3F1E] text-white rounded-2xl font-bold text-sm shadow-xl shadow-[#B04E2A]/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <Navigation className="w-4 h-4 fill-current" />
                <span>Iniciar Recorrido Autoguiado</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Walk Mode Active Banner */}
      {isWalkMode && (
        <div className="bg-[#2F5238] text-white px-4 sm:px-6 py-3 shadow-md sticky top-14 z-20 border-b border-emerald-800">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-300 animate-ping"></span>
              <span className="font-bold">
                Modo Exploración Activo: Parada {currentWalkStopIndex + 1} de {tour.stops.length} ({tour.stops[currentWalkStopIndex]?.title})
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleNextWalkStop}
                className="px-3.5 py-1.5 bg-white text-[#2F5238] rounded-xl font-bold hover:bg-emerald-50 transition-colors shadow-sm"
              >
                Avanzar a Siguiente Parada ➔
              </button>
              <button
                onClick={() => setIsWalkMode(false)}
                className="px-2.5 py-1.5 bg-emerald-900 hover:bg-emerald-950 rounded-xl text-white font-semibold transition-colors"
              >
                Salir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tour Completed Banner */}
      {tourCompleted && (
        <div className="bg-emerald-600 text-white px-4 sm:px-6 py-3 shadow-md border-b border-emerald-700">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <span className="font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-100" />
              ¡Felicitaciones! Completaste las {tour.stops.length} paradas de {tour.title} en {tour.city}, Chile.
            </span>
            <button
              onClick={() => setTourCompleted(false)}
              className="px-3 py-1.5 bg-white text-emerald-700 rounded-xl font-bold hover:bg-emerald-50 transition-colors shadow-sm"
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      {/* Puerto Montt Bizarro: acceso destacado al juego de la parada 14. */}
      {puertoMonttGame && (
        <section id="juego-puerto-montt-bizarro" aria-labelledby="titulo-juego-puerto-montt"
          className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 sm:pt-9 scroll-mt-28">
          <div className="overflow-hidden rounded-3xl border border-[#A9894D] bg-gradient-to-br from-[#111C2A] via-[#1C2D3B] to-[#181915] text-white shadow-lg lg:grid lg:grid-cols-[1.15fr_1fr]">
            <button type="button" aria-haspopup="dialog" aria-label="Jugar Puerto Montt Bizarro — abrir juego desde la imagen"
              onClick={() => setFeaturedGameOpen(true)}
              className="group relative block w-full overflow-hidden bg-[#182C3E] text-left focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#FFD47A]">
              <img src="/images/puerto-montt-bizarro-juego.jpg" width="776" height="437"
                alt="Fotograma real del juego: el detective de Puerto Montt se enfrenta a una oleada de zombis en el Astillero de Melipulli, bajo la lluvia y la luna"
                decoding="async" loading="eager"
                className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.025] lg:h-full lg:object-cover" />
              <span className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-4 pb-3 pt-10 text-xs font-semibold text-white">
                Escena real del juego · Astillero de Melipulli
              </span>
              <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#FFD47A]/80 bg-[#10202B]/80 text-[#FFD47A] shadow-lg backdrop-blur-sm transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                <Play className="ml-1 h-7 w-7 fill-current" />
              </span>
            </button>
            <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:p-10">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#FFD47A]">
                <Sparkles className="h-4 w-4" aria-hidden="true" /> Juego interactivo de la audioguía
              </p>
              <h2 id="titulo-juego-puerto-montt" className="font-serif text-3xl font-extrabold leading-[1.1] sm:text-4xl">
                Puerto Montt Bizarro:
                <span className="mt-1 block text-[#FFD47A]">¡Están llegando!</span>
              </h2>
              <p className="text-sm leading-relaxed text-[#E9E9E1] sm:text-base">
                Conviértete en el detective del gamulán negro. Sobrevive 13 noches, descubre los misterios de la ciudad y escucha las historias originales de la ruta mientras recorres Melipulli, la Catedral, Casa Pauly, Pelluco y Bellavista.
              </p>
              <p className="flex flex-wrap gap-x-4 gap-y-1 border-t border-white/15 pt-3 text-xs font-semibold text-[#F1DBA8]">
                <span>13 etapas</span><span>Audios de la ruta</span><span>Móvil y computador</span>
              </p>
              <button type="button" aria-haspopup="dialog" onClick={() => setFeaturedGameOpen(true)}
                className="flex w-full items-center justify-center gap-2 self-start rounded-xl bg-[#FFD47A] px-6 py-3.5 text-sm font-extrabold text-[#14281C] shadow-md transition-colors hover:bg-[#FFE3A8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD47A] sm:w-auto">
                <Play className="h-5 w-5 fill-current" aria-hidden="true" /> Jugar ahora
              </button>
            </div>
          </div>
          <GamePopup src={puertoMonttGame.src} title={puertoMonttGame.title} subtitle={puertoMonttGame.subtitle}
            isOpen={featuredGameOpen} onClose={() => setFeaturedGameOpen(false)} />
        </section>
      )}

      {/* Main Split Layout: Map & Stops List */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: INTERACTIVE MAP & AUDIO PREVIEW (7 cols) */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          
          {featuredGame && (
            <>
              <section id={isLagoLlanquihue ? "juego-cerro-philippi" : undefined} className="scroll-mt-28 rounded-3xl bg-[#14281C] p-5 sm:p-7 text-white shadow-sm">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFD47A]">
                  {isMim ? 'Juego interactivo · Sala Fungi' : isLagoLlanquihue ? (<><Sparkles className="h-5 w-5" aria-hidden="true" /> Juego interactivo · Aventura del patrimonio</>) : (<><Grape className="h-5 w-5" aria-hidden="true" /> Juego interactivo · 2–3 minutos</>)}
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight">{featuredGame.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#F6F1E5]">{isMim ? 'Atrapa las esporas en el orden indicado y resuelve las pistas para completar tu guía de ocho hongos.' : isLagoLlanquihue ? 'Ayuda al conejo de Pascua a recoger huevos, proteger el bosque y resolver las pistas de flora, fauna e historia que te entregarán los hermanos Philippi.' : 'Elige tu cepa, decide cuándo vendimiar y descubre qué vino creaste y qué viñas visitar.'}</p>
                {isLagoLlanquihue && (
                  <button type="button" aria-haspopup="dialog" aria-label="Abrir el juego del Cerro Philippi"
                    onClick={() => { setPhilippiHistory(false); setFeaturedGameOpen(true); }}
                    className="mt-4 block w-full overflow-hidden rounded-2xl border border-[#557653] bg-[#17392A] transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD47A]">
                    <img src="/juegos/llanquihue/cerro-philippi-portada.jpg"
                      width="1363" height="525"
                      loading="lazy" decoding="async"
                      alt="Escena del juego: el conejo de Pascua recoge huevos en el bosque del Cerro Philippi junto a Bernardo Philippi y un zorro"
                      className="block h-auto w-full" />
                  </button>
                )}
                <button type="button" aria-haspopup="dialog" onClick={() => { setPhilippiHistory(false); setFeaturedGameOpen(true); }}
                  className="mt-4 flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#FFD47A] px-6 py-3 font-bold text-[#14281C] hover:bg-[#FFE3A8]">
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" /> Jugar ahora
                </button>
                {isLagoLlanquihue && (
                  <button type="button" aria-haspopup="dialog" onClick={() => { setPhilippiHistory(true); setFeaturedGameOpen(true); }}
                    className="mt-3 flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#FFD47A]/60 px-5 py-3 text-sm font-bold text-[#FFD47A] hover:bg-white/10">
                    <Navigation className="h-4 w-4" aria-hidden="true" /> Ver cómo navegaban los puertos del lago
                  </button>
                )}
              </section>
              <GamePopup src={isLagoLlanquihue && philippiHistory ? featuredGame.src + '&historia=1' : featuredGame.src} title={featuredGame.title} subtitle={featuredGame.subtitle}
                isOpen={featuredGameOpen} onClose={() => setFeaturedGameOpen(false)} />
            </>
          )}
          <div id="mapa-recorrido" className="scroll-mt-28 bg-white rounded-3xl p-4 shadow-sm border border-[#E4D8BF] space-y-3">
            <div className="flex items-center justify-between px-2">
              <span className="text-xs font-bold text-[#14281C] uppercase tracking-wider flex items-center gap-1.5 font-['Cormorant_Garamond',Georgia,serif]">
                <MapPin className="w-4 h-4 text-[#B04E2A]" />
                Mapa de Ruta y Atractivos
              </span>
              <span className="text-xs text-slate-500">
                {isLagoLlanquihue ? 'Los números abren la audioguía y las estrellas, las reseñas de Tripadvisor.' : isChiloeFogones ? 'Los números marcan las paradas de escucha y los rombos, los emprendimientos locales.' : 'Haz clic en los puntos para reproducir la audioguía'}
              </span>
            </div>

            {featuredAudio && (
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={openIllustratedMap}
                className="flex w-full items-center gap-3 rounded-2xl border border-[#BCD0B5] bg-[#EAF1E6] px-4 py-4 text-left text-[#14281C] hover:bg-[#DDEAD7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F3E]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#234F3E] text-white">
                  <Layers className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">Ver mapa ilustrado interactivo</span>
                  <span className="block text-sm text-[#365443]">Tourmaps · Explora las localidades y escucha las cuatro paradas.</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>
            )}

            <div className="hidden md:block h-[420px] w-full rounded-2xl overflow-hidden border border-[#E4D8BF]">
              <TourMap
                stops={tour.stops}
                nearbyAttractions={attractions}
                communityPlaces={isChiloeFogones ? chiloePartners : undefined}
                tripadvisorPlaces={isLagoLlanquihue ? LLANQUIHUE_TRIPADVISOR : undefined}
                activeStopId={activeStop?.id}
                onSelectStop={(stop) => {
                  setActiveStop(stop);
                  setSelectedStopModal(stop);
                }}
                userLocation={userLocation}
                className="h-[420px] w-full"
              />
            </div>

            {/* Mobile: compact trigger that opens the map in a closable full-screen popup */}
            <button
              type="button"
              onClick={() => setShowMapModal(true)}
              className="md:hidden block w-full rounded-2xl overflow-hidden border border-[#E4D8BF] bg-[#153B32] text-white"
            >
              {isValleMaipo ? (
                <img src="/mapa-valle-maipo.png" alt="Paradas del Valle del Maipo en OpenStreetMap" width="700" height="406" className="block w-full h-auto" />
              ) : (
                <MobileMapPreview stops={tour.stops} />
              )}
              <span className="flex items-center justify-center gap-2 py-3 text-sm font-bold">
                <MapPin className="w-5 h-5" /> Ver Mapa Interactivo
              </span>
            </button>

            {tour.wikilocRoutes && tour.wikilocRoutes.length > 0 && (
              <div className="flex flex-col gap-2">
                {tour.wikilocRoutes.map((route) => (
                  <a
                    key={route.url}
                    href={route.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-[#B04E2A]/30 bg-[#F6F1E5] hover:bg-[#E4D8BF] transition-colors group"
                  >
                    <ExternalLink className="w-4 h-4 text-[#B04E2A] flex-shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">Ruta real sugerida en Wikiloc</span>
                      <span className="block text-xs font-bold text-[#14281C] truncate group-hover:text-[#B04E2A]">{route.name}</span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>

          {isLagoLlanquihue && (
            <aside id="carnaval-del-sur" aria-label="Publicidad: Carnaval del Sur" className="scroll-mt-28 overflow-hidden rounded-3xl border border-[#E4D8BF] bg-white shadow-sm">
              <a href="https://carnavaldelsur.cl/" target="_blank" rel="noopener noreferrer sponsored"
                className="group block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#234F3E]">
                <div className="px-5 pt-4 text-[10px] font-bold uppercase tracking-wider text-[#6B6258]">Iniciativa cultural · Publicidad</div>
                <img src="https://carnavaldelsur.cl/wp-content/uploads/2021/06/5.jpeg"
                  alt="Gráfica oficial de Agrupación Carnaval del Sur con ilustraciones de flora y fauna"
                  width="1800" height="703" loading="lazy" referrerPolicy="no-referrer" className="block h-auto w-full object-contain" />
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-5 pt-3">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#14281C]">Arte, naturaleza y patrimonio del sur</h2>
                    <p className="mt-1 text-sm text-[#364739]">Descubre los festivales y programas culturales de Carnaval del Sur.</p>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-xl bg-[#234F3E] px-4 py-3 text-sm font-bold text-white group-hover:bg-[#153B32]">
                    Conocer Carnaval del Sur <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </aside>
          )}

          {isValleMaipo && (
            <aside aria-labelledby="guia-maipo" className="rounded-3xl border border-[#E4D8BF] bg-[#FFF9ED] p-5 shadow-sm">
              <a href="https://www.tiendaelviaje.cl/guia-desplegable-valle-del-maipo-terroir-de-chile"
                target="_blank" rel="noopener noreferrer sponsored"
                className="group flex flex-col items-center gap-4 rounded-xl sm:flex-row sm:gap-6 focus-visible:outline-2 focus-visible:outline-offset-4">
                <img src="https://cdnx.jumpseller.com/el-viaje/image/86676890/thumb/960/960?1798316377"
                  alt="Guía desplegable Valle del Maipo — Terroir de Chile" loading="lazy"
                  width="320" height="320" className="w-44 sm:w-2/5 shrink-0 aspect-square rounded-2xl object-contain" />
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-[#84344B]">Tienda El Viaje · Guía desplegable</p>
                  <h2 id="guia-maipo" className="mt-2 font-serif text-3xl leading-tight text-[#14281C]">¿Qué viña visitarás primero?</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#364739]">
                    Elige entre <strong>25 viñas abiertas al público</strong> y sus experiencias enológicas.
                    Con el mapa de <em>Valle del Maipo — Terroir de Chile</em>, arma tu ruta por Maipo Costa, Medio y Alto.
                    Compara cepas y descubre qué platos acompañan mejor a cada vino.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#732940] px-4 py-3 text-sm font-bold text-white group-hover:bg-[#542033]">
                    Ver guía y precio <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </aside>
          )}

          {/* Quick Active Stop Player Card */}
          {activeStop && (!featuredAudio || !selectedStopModal) && (
            <div
              id={featuredAudio || isChiloeFogones ? 'escuchar-audioguia' : undefined}
              tabIndex={featuredAudio ? -1 : undefined}
              className={`bg-white rounded-3xl p-5 shadow-sm border border-[#E4D8BF] space-y-3 ${featuredAudio ? 'order-first scroll-mt-24' : ''}`}
            >
              {featuredAudio && (
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-[#14281C]">Escucha las paradas de Los Muermos</h2>
                  <label className="block text-sm font-semibold text-[#14281C]">
                    Elige una parada
                    <select
                      value={activeStop.id}
                      onChange={(event) => {
                        const stop = tour.stops.find((item) => item.id === event.target.value);
                        if (stop) setActiveStop(stop);
                      }}
                      className="mt-1 block w-full rounded-xl border border-[#BCA98E] bg-white px-3 py-2 text-[#14281C]"
                    >
                      {tour.stops.map((stop) => (
                        <option key={stop.id} value={stop.id}>{stop.order}. {stop.title}</option>
                      ))}
                    </select>
                  </label>
                </div>
              )}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#B04E2A] text-white font-bold text-xs flex items-center justify-center shadow">
                    {activeStop.order}
                  </span>
                  <div>
                    <h3 className="font-bold text-[#14281C] text-sm sm:text-base font-['Cormorant_Garamond',Georgia,serif]">
                      {activeStop.title}
                    </h3>
                    {activeStop.subtitle && (
                      <p className="text-xs text-slate-600">{activeStop.subtitle}</p>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedStopModal(activeStop)}
                  className="px-3 py-1.5 rounded-xl bg-[#B04E2A]/10 hover:bg-[#B04E2A]/20 text-[#B04E2A] text-xs font-bold transition-colors"
                >
                  Ver Ficha Detallada
                </button>
              </div>

              {tour.id === 'tour-san-pedro-atacama' && (
                <a className="block rounded-xl bg-[#843d25] px-4 py-3 text-center font-bold text-white" href="/audioguia-atacama-10-atractivos.html" target="_blank" rel="noopener">
                  Explorar las 10 paradas con GPS, retos y bitácora ↗
                </a>
              )}
              <AudioGuidePlayer
                audio={activeStop.audio}
                fallbackText={activeStop.narrativeText}
                stopTitle={activeStop.title}
                tourTitle={tour.title}
                showPlaybackLabel={featuredAudio}
              />
              {tour.id === RIO_CLARILLO_TOUR_ID && activeStop.id === ARBORETUM_STOP_ID && !selectedStopModal && <ArboretumMeditation />}
            </div>
          )}

          {/* Author Profile & Guide Info */}
          {tour.author && (
            <div className={`bg-white rounded-3xl p-5 shadow-sm border border-[#E4D8BF] flex gap-4 ${isChiloeFogones ? 'flex-col items-start sm:flex-row sm:items-center' : 'items-center'}`}>
              <GuideImage
                src={tour.author.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'}
                alt={tour.author.name}
                className={isChiloeFogones ? 'w-44 h-auto max-w-full object-contain flex-shrink-0' : 'w-14 h-14 rounded-2xl object-cover border-2 border-[#B04E2A]/40 flex-shrink-0'}
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-[#14281C] text-sm truncate">{tour.author.name}</h4>
                  {tour.author.verified && <ShieldCheck className="w-4 h-4 text-[#B04E2A] flex-shrink-0" />}
                </div>
                <p className="text-xs text-[#B04E2A] font-semibold">{tour.author.role || 'Guía Oficial de Rutas'}</p>
                {tour.author.bio && <p className={`text-xs text-slate-600 mt-0.5 ${isChiloeFogones ? 'leading-relaxed' : 'line-clamp-2'}`}>{tour.author.bio}</p>}
                {isChiloeFogones && <a href="https://tourmaps.cl/nosotros/" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-semibold text-[#B04E2A] underline underline-offset-2">Conoce la misión de Tourmaps</a>}
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: STOPS LIST & DOWNLOADS (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Stops List */}
          <div
            ref={stopsListRef}
            className="bg-white rounded-3xl p-5 shadow-sm border border-[#E4D8BF] space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#14281C] uppercase tracking-wider font-['Cormorant_Garamond',Georgia,serif]">
                {tour.routes && tour.routes.length ? `Itinerario (${tour.stops.length} Paradas · ${tour.routes.length} Rutas)` : `Itinerario (${tour.stops.length} Paradas)`}
              </h2>
              <span className="text-xs font-semibold text-[#B04E2A]">
                {tour.durationMinutes} min aprox.
              </span>
            </div>

            <div className="space-y-5">
              {(tour.routes && tour.routes.length > 0
                ? tour.routes
                : [{ id: '__flat', title: '', subtitle: '', description: '', order: 0 }]
              ).map((route) => {
                const routeStops = route.id === '__flat'
                  ? tour.stops
                  : tour.stops.filter((s) => s.routeId === route.id);
                if (routeStops.length === 0) return null;
                return (
                  <div key={route.id} className="space-y-3">
                    {route.id !== '__flat' && (
                      <div className="rounded-2xl border border-[#2A4533] bg-[#14281C] text-white p-4 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full bg-[#B04E2A] text-white text-[10px] font-bold uppercase tracking-wider">
                            {route.order === 0 ? 'Bienvenida' : `Ruta ${route.order}`}
                          </span>
                          <span className="text-[10px] font-semibold text-white/60">
                            {routeStops.length} paradas con audioguía
                          </span>
                        </div>
                        <h3 className="font-extrabold text-white text-sm font-['Cormorant_Garamond',Georgia,serif]">
                          {route.title}
                        </h3>
                        {route.subtitle && (
                          <p className="text-[11px] text-white/70">{route.subtitle}</p>
                        )}
                        {route.description && (
                          <p className="text-[11px] text-white/50 leading-relaxed">{route.description}</p>
                        )}
                      </div>
                    )}
                    {routeStops.map((stop) => renderStopCard(stop, tour.stops.findIndex((s) => s.id === stop.id)))}
                    {isChiloeFogones && <ChiloeCrossword routeId={route.id} />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tour Description */}
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#E4D8BF] space-y-3">
            <h3 className="text-xs font-bold text-[#14281C] uppercase tracking-wider font-['Cormorant_Garamond',Georgia,serif]">
              Acerca de esta Ruta
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {tour.description}
            </p>
          </div>

          {/* Criterio TORA del guion interpretativo */}
          {false && tour.tora && (
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#E4D8BF] space-y-3">
              <h3 className="text-xs font-bold text-[#14281C] uppercase tracking-wider font-['Cormorant_Garamond',Georgia,serif]">
                Criterio TORA del guion interpretativo
              </h3>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Cada parada se redacta según el modelo de Sam Ham (Temática · Organizada · Relevante · Amena), el mismo criterio con que la plataforma evalúa un tema interpretativo.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { key: 'Temática', letter: 'T', color: '#B04E2A', text: tour.tora.tematica },
                  { key: 'Organizada', letter: 'O', color: '#2F5238', text: tour.tora.organizada },
                  { key: 'Relevante', letter: 'R', color: '#8A6A2F', text: tour.tora.relevante },
                  { key: 'Amena', letter: 'A', color: '#3D6B8C', text: tour.tora.amena },
                ].map((t) => (
                  <div key={t.key} className="rounded-2xl bg-[#F6F1E5] border border-[#E4D8BF] p-3 flex gap-3">
                    <span
                      className="w-7 h-7 rounded-lg text-white font-extrabold text-sm flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: t.color }}
                    >
                      {t.letter}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#14281C] uppercase tracking-wide">{t.key}</p>
                      <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">{t.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Publicidad Tienda El Viaje: producto destacado (reemplaza la sección de documentos) */}
          {tour.featuredProduct && (
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#E4D8BF] space-y-3">
              <h3 className="text-xs font-bold text-[#14281C] uppercase tracking-wider flex items-center gap-1.5 font-['Cormorant_Garamond',Georgia,serif]">
                <BookOpen className="w-4 h-4 text-[#B04E2A]" />
                Guía de campo destacada · Tienda El Viaje
              </h3>
              <a
                href={tour.featuredProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col sm:flex-row gap-4 p-3 rounded-xl bg-[#F6F1E5] hover:bg-[#EEE6D3] border border-[#E4D8BF] transition-colors group"
              >
                <div className="shrink-0 mx-auto sm:mx-0 w-36 sm:w-32 aspect-[4/5] rounded-lg overflow-hidden bg-white border border-[#E4D8BF]">
                  <img src={tour.featuredProduct.image} alt={tour.featuredProduct.name} className="w-full h-full object-contain" loading="lazy" />
                </div>
                <div className="min-w-0 flex flex-col">
                  <p className="text-sm font-bold text-slate-900 group-hover:text-[#B04E2A]">{tour.featuredProduct.name}</p>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1">{tour.featuredProduct.description}</p>
                  <span className="mt-auto pt-3 inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-lg bg-[#B04E2A] text-white text-xs font-bold">
                    Ver en Tienda El Viaje{tour.featuredProduct.price ? ` · ${tour.featuredProduct.price}` : ''}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            </div>
          )}

          {/* Downloadable Documents */}
          {!tour.featuredProduct && tour.generalDocuments && tour.generalDocuments.length > 0 && (
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#E4D8BF] space-y-3">
              <h3 className="text-xs font-bold text-[#14281C] uppercase tracking-wider flex items-center gap-1.5 font-['Cormorant_Garamond',Georgia,serif]">
                <FileText className="w-4 h-4 text-[#B04E2A]" />
                {isMaullin ? 'Recursos de los humedales' : isChiloeFogones ? 'Directorio del recorrido' : 'Mapas y Guías de Campo Tienda El Viaje'} ({tour.generalDocuments.length})
              </h3>
              <div className="space-y-2">
                {tour.generalDocuments.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-[#F6F1E5] hover:bg-[#EEE6D3] border border-[#E4D8BF] transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-[#B04E2A]/10 text-[#B04E2A] flex items-center justify-center font-bold text-xs">
                        {doc.url.startsWith('/audioguias/') ? 'Web' : 'PDF'}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate group-hover:text-[#B04E2A]">
                          {doc.name}
                        </p>
                        {doc.size && <span className="text-[10px] text-slate-500">{doc.size}</span>}
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-slate-400 group-hover:text-[#B04E2A]" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Social Links */}
          {tour.socialLinks && Object.values(tour.socialLinks).some(v => Boolean(v)) && (
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#E4D8BF] space-y-3">
              <h3 className="text-xs font-bold text-[#14281C] uppercase tracking-wider font-['Cormorant_Garamond',Georgia,serif]">
                Enlaces y Redes Oficiales
              </h3>
              <div className="flex flex-wrap gap-2">
                {tour.socialLinks.website && (
                  <a
                    href={tour.socialLinks.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EEE6D3] hover:bg-[#E4D8BF] text-slate-800 text-xs font-semibold"
                  >
                    <Globe className="w-3.5 h-3.5 text-blue-600" />
                    <span>Sitio Web</span>
                  </a>
                )}
                {tour.socialLinks.instagram && (
                  <a
                    href={tour.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-700 text-xs font-semibold"
                  >
                    <Instagram className="w-3.5 h-3.5 text-pink-600" />
                    <span>Instagram</span>
                  </a>
                )}
                {tour.socialLinks.youtube && (
                  <a
                    href={tour.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold"
                  >
                    <Youtube className="w-3.5 h-3.5 text-red-600" />
                    <span>YouTube</span>
                  </a>
                )}
              </div>
            </div>
          )}

        </div>

      </main>

      {isMaullin && <MaullinCrossword />}
      {featuredAudio && <LosMuermosCrossword />}
      {offersFeedback && <div key={tour.id}><GuideFeedback tourId={tour.id} /></div>}

      {/* Related Tours · Rutas conectadas de la colección */}
      {relatedTours && relatedTours.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="rounded-3xl bg-[#14281C] p-5 sm:p-7 shadow-lg border border-[#2A4533] space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm sm:text-base font-extrabold text-white uppercase tracking-wider flex items-center gap-2 font-['Cormorant_Garamond',Georgia,serif]">
                <Route className="w-4 h-4 text-[#E8A58B]" />
                Rutas conectadas de la Colección Valle del Maipo
              </h2>
              <span className="hidden sm:block text-[11px] text-white/60 font-semibold">
                {relatedTours.length} audioguías más para completar la colección
              </span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed max-w-3xl">
              Esta audioguía forma parte de una colección de 6 recorridos interpretativos del valle del Maipo. Enlaza con la audioguía central y las demás rutas para armar tu propia travesía por la cuna del vino chileno.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedTours.map((rt) => (
                <button
                  key={rt.id}
                  onClick={() => onOpenTour && onOpenTour(rt.id)}
                  className="group flex items-center gap-3.5 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#E8A58B]/50 transition-all text-left cursor-pointer"
                >
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-slate-900 shadow-inner">
                    <GuideImage src={rt.coverImage} alt={rt.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" loading="lazy" decoding="async" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-white text-xs leading-snug line-clamp-2 font-['Cormorant_Garamond',Georgia,serif] group-hover:text-[#E8A58B] transition-colors">
                      {rt.title}
                    </h3>
                    <p className="text-[10px] text-white/60 mt-1">
                      {rt.stops.length} paradas · {rt.durationMinutes} min
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-[#E8A58B] flex-shrink-0 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Store Items - Publicidad directa relacionada con esta ruta */}
      <RelatedShopStrip tourId={tour.id} />

      {/* Stop Detail Full Modal */}
      {selectedStopModal && (
        <StopDetailModal
          stop={selectedStopModal}
          tour={tour}
          onClose={handleBackToTourMenu}
          onBackToMenu={handleBackToTourMenu}
          onSelectNextStop={() => {
            if (hasNextStop) {
              const nextStop = tour.stops[currentStopIndex + 1];
              setSelectedStopModal(nextStop);
              setActiveStop(nextStop);
            }
          }}
          onSelectPrevStop={() => {
            if (hasPrevStop) {
              const prevStop = tour.stops[currentStopIndex - 1];
              setSelectedStopModal(prevStop);
              setActiveStop(prevStop);
            }
          }}
          hasNextStop={hasNextStop}
          hasPrevStop={hasPrevStop}
        />
      )}

      {/* QR Code Generator & Signage Modal */}
      {showQrModal && (
        <QRCodeModal
          isOpen={showQrModal}
          onClose={() => setShowQrModal(false)}
          tour={tour}
          selectedStop={qrStop}
          onSelectStop={setQrStop}
        />
      )}

      {/* Tour Export & Route Formats Modal (GPX, KML, Itinerary PDF) */}
      {showExportModal && (
        <TourExportModal
          isOpen={showExportModal}
          onClose={() => setShowExportModal(false)}
          tour={tour}
        />
      )}

      {featuredAudio && showIllustratedMap && (
        <LosMuermosMapPopup onClose={() => setShowIllustratedMap(false)} />
      )}

      {/* Interactive Map Full-Screen Popup (mobile) */}
      {showMapModal && (
        <div className="fixed inset-0 z-[100] bg-[#14281C]/95 backdrop-blur-sm flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 text-white border-b border-white/10 flex-shrink-0">
            <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#E8A58B]" />
              Mapa de {tour.title}
            </span>
            <button
              onClick={() => setShowMapModal(false)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
              Cerrar
            </button>
          </div>
          {tour.wikilocRoutes && tour.wikilocRoutes.length > 0 && (
            <div className="flex flex-col gap-0">
              {tour.wikilocRoutes.map((route) => (
                <a
                  key={route.url}
                  href={route.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-3 bg-[#14281C] text-white border-t border-white/10 flex-shrink-0 group"
                >
                  <ExternalLink className="w-4 h-4 text-[#E8A58B] flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-white/60">Ruta real sugerida en Wikiloc</span>
                    <span className="block text-xs font-bold truncate group-hover:text-[#E8A58B]">{route.name}</span>
                  </div>
                </a>
              ))}
            </div>
          )}
          <div className="flex-1 h-full">
            <TourMap
              stops={tour.stops}
              nearbyAttractions={attractions}
              communityPlaces={isChiloeFogones ? chiloePartners : undefined}
              tripadvisorPlaces={isLagoLlanquihue ? LLANQUIHUE_TRIPADVISOR : undefined}
              activeStopId={activeStop?.id}
              onSelectStop={(stop) => {
                setActiveStop(stop);
                setSelectedStopModal(stop);
                setShowMapModal(false);
              }}
              userLocation={userLocation}
              className="h-full w-full"
            />
          </div>
        </div>
      )}

    </div>
  );
};
