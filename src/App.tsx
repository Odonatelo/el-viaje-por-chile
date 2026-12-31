import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Sparkles,
  Plus,
  Loader2,
  ExternalLink,
  Globe,
  BookOpen,
  Feather,
  Instagram,
  ShieldCheck,
  ShieldAlert,
  ClipboardCheck,
  Settings2,
  Compass,
  History,
  BadgeCheck,
  Landmark,
  Users,
  Target,
  FlaskConical,
  Frame,
  Eye,
} from 'lucide-react';
import { Tour, UserProfile, TourStop } from './types';
import { sampleTours as baseTours } from './data/sampleTours';
import narrationDurations from './data/staticNarration.json';
import { CatalogView } from './components/CatalogView';
import { HomeLanding } from './components/HomeLanding';
import { TourDetailView } from './components/TourDetailView';
import { TourStudioView } from './components/TourStudioView';
import { FactibilidadGuide } from './components/FactibilidadGuide';
import { MatrizRiesgoIPER } from './components/MatrizRiesgoIPER';
import { NormativasPage } from './components/NormativasPage';
import { TesteoPage } from './components/TesteoPage';
import { HistoriaInterpretacion } from './components/HistoriaInterpretacion';
import { FilosofiaPage } from './components/FilosofiaPage';
import { TematicaInterpretacion } from './components/TematicaInterpretacion';
import { MediosInterpretativos } from './components/MediosInterpretativos';
import { OrganizacionesPage } from './components/OrganizacionesPage';
import { HeritageConsultingModal } from './components/HeritageConsultingModal';
import { MembershipModal } from './components/MembershipModal';
import { GoogleAuthModal } from './components/GoogleAuthModal';
import { QRCodeModal } from './components/QRCodeModal';
import { AchpiInscriptionModal } from './components/AchpiInscriptionModal';
import { AchpiAdminModal } from './components/AchpiAdminModal';
import { AuthorizationModal } from './components/AuthorizationModal';
import { AdminPanel } from './components/AdminPanel';
import { MyToursView } from './components/MyToursView';
import { AnalisisUsuarioPage } from './components/AnalisisUsuarioPage';
import { DisenoExperienciasPage } from './components/DisenoExperienciasPage';

// Modo estático (GitHub Pages): el catálogo se sirve embebido y se desactivan
// las funciones que dependen del servidor (cuentas, pagos, Studio, IA).
const STATIC_MODE = import.meta.env.VITE_STATIC_MODE === 'true';
const narrationByStop: Record<string, number> = narrationDurations;
const sampleTours: Tour[] = STATIC_MODE ? baseTours.map((tour) => ({
  ...tour,
  stops: tour.stops.map((stop) => {
    const audio = stop.audio;
    const durationSeconds = narrationByStop[stop.id];
    if (!audio || audio.url || !durationSeconds) return stop;
    const pilot = stop.id === 'stop-muermos-4';
    const narrationRoot = `${import.meta.env.BASE_URL}audio/narraciones/`;
    return {
      ...stop,
      audio: {
        ...audio,
        url: `${narrationRoot}${stop.id}${pilot ? '-editorial' : ''}.mp3`,
        ...(pilot ? { soundscape: {
          url: `${narrationRoot}stop-muermos-4-ambiente.mp3`,
          creditUrl: 'https://freesound.org/people/RyanKingArt/sounds/843352/',
        } } : {}),
        durationSeconds,
        voiceName: 'Español latinoamericano',
      },
    };
  }),
})) : baseTours;

// Claves del menú que requieren backend y se ocultan en modo estático
const STATIC_HIDDEN_NAV = new Set([
  'membresia',
  'achpi',
  'achpi-admin',
  'admin',
  'studio',
  'ia',
  'myTours',
  'consulta',
]);

// GitHub Pages sirve el sitio bajo /el-viaje-por-chile/, así que la URL real
// incluye ese prefijo. El router interno trabaja siempre con rutas sin base.
const ROUTE_BASE = STATIC_MODE ? (import.meta.env.BASE_URL || '/').replace(/\/+$/, '') : '';

function currentRoutePath(): string {
  const p = window.location.pathname;
  if (ROUTE_BASE && p.startsWith(ROUTE_BASE)) {
    const rest = p.slice(ROUTE_BASE.length);
    return rest === '' ? '/' : rest;
  }
  return p;
}

function withBase(path: string): string {
  return STATIC_MODE ? ROUTE_BASE + path : path;
}

// Deep link de una audioguía: /tour/:id, /tour/:id/:stopId, o legacy
// /tours?tourId=...&stopId=... y /tours?stopId=... (QR/GPX generados antes)
function parseTourDeepLink(pathname: string, search: string): { tourId?: string; stopId?: string } | null {
  let match = pathname.match(/^\/tour\/([^/]+)(?:\/([^/]+))?\/?$/);
  if (!match) match = pathname.match(/^\/tours\/([^/]+)\/?$/);
  if (match) {
    return {
      tourId: decodeURIComponent(match[1]),
      stopId: match[2] ? decodeURIComponent(match[2]) : undefined,
    };
  }
  const params = new URLSearchParams(search);
  const tourId = params.get('tourId') || undefined;
  if (tourId) return { tourId, stopId: params.get('stopId') || undefined };
  const stopId = params.get('stopId');
  if (stopId) return { tourId: undefined, stopId };
  return null;
}

// Botonera del header: cada concepto navegable con su símbolo e ícono
type HeaderNavItem = {
  key: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  title?: string;
  active?: boolean;
  badge?: number;
  iconClass?: string;
  labelCls?: string;
  variant: 'nav' | 'member' | 'gradient' | 'plain';
  action?: () => void;
  href?: string;
};

export default function App() {
  const [tours, setTours] = useState<Tour[]>(sampleTours);
  const toursRef = useRef<Tour[]>(sampleTours);
  useEffect(() => {
    toursRef.current = tours;
  }, [tours]);
type ViewMode = 'home' | 'catalog' | 'detail' | 'studio' | 'myTours' | 'factibilidad' | 'matriz' | 'normativas' | 'testeo' | 'historia' | 'medios' | 'tematica' | 'organizaciones' | 'analisis' | 'diseno' | 'filosofia' | 'admin';
  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    currentRoutePath().startsWith('/factibilidad')
      ? 'factibilidad'
      : currentRoutePath() === '/matrizderiesgo' || currentRoutePath().startsWith('/matrizderiesgo/')
        ? 'matriz'
        : currentRoutePath().startsWith('/normativas')
          ? 'normativas'
          : currentRoutePath().startsWith('/testeo')
            ? 'testeo'
          : currentRoutePath().startsWith('/historia') || currentRoutePath().startsWith('/hitoria')
 ? 'historia'
            : currentRoutePath().startsWith('/medios')
              ? 'medios'
              : currentRoutePath().startsWith('/tematica')
                ? 'tematica'
                : currentRoutePath().startsWith('/organizaciones')
                  ? 'organizaciones'
                : currentRoutePath().startsWith('/analisis')
            ? 'analisis'
            : currentRoutePath().startsWith('/disenodeexperiencias')
              ? 'diseno'
              : currentRoutePath().startsWith('/filosofia')
                ? 'filosofia'
                : currentRoutePath().startsWith('/estudio')
                  ? 'studio'
                  : currentRoutePath().startsWith('/mis-rutas')
                    ? 'myTours'
                    : currentRoutePath() === '/admin'
          ? 'admin'
          : currentRoutePath() === '/explorar' || currentRoutePath() === '/coleccion'
            ? 'catalog'
            : parseTourDeepLink(currentRoutePath(), window.location.search)
              ? 'detail'
              : 'home',
  );
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [routeStopId, setRouteStopId] = useState<string | undefined>(
    () => parseTourDeepLink(currentRoutePath(), window.location.search)?.stopId,
  );
  const [editingTour, setEditingTour] = useState<Tour | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [apiError, setApiError] = useState<string | null>(null);

  // User Authentication & Profile (sesión real vía Google OAuth en el servidor)
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  // Owner check (exclusive monetization config & collections)
  const [isOwner, setIsOwner] = useState<boolean>(false);

  // "Ver como": el propietario puede simular la vista de un usuario normal.
  // Se cambia desde el panel de administración. No altera permisos reales del servidor.
  const [viewAs, setViewAs] = useState<'admin' | 'user'>('admin');
  const effectiveIsOwner = isOwner && viewAs === 'admin';

  // El catálogo público (y la portada) sólo muestran rutas publicadas.
  // Cada autor ve además sus propios borradores mientras está en sesión.
  const visibleTours = useMemo(() => {
    const email = (currentUser?.email || '').toLowerCase();
    return tours.filter(
      (t) => t.published !== false || effectiveIsOwner || (email && (t.authorEmail || '').toLowerCase() === email),
    );
  }, [tours, currentUser, effectiveIsOwner]);

  // Dev-only flag (lets you auto-login as owner locally; disabled in production)
  const [devMode, setDevMode] = useState<boolean>(false);

  // ACHPI — Asociación Chilena Para La Interpretación del Patrimonio
  const [achpiStatus, setAchpiStatus] = useState<'none' | 'pending' | 'approved'>('none');
  const [achpiCode, setAchpiCode] = useState<string>('');
  const [routeLimit, setRouteLimit] = useState<number>(1);
  const [routeUsage, setRouteUsage] = useState<number>(0);
  const [showAchpiModal, setShowAchpiModal] = useState<boolean>(false);
  const [showAchpiAdminModal, setShowAchpiAdminModal] = useState<boolean>(false);
  const [achpiPendingCount, setAchpiPendingCount] = useState<number>(0);

  // Carga el contador de solicitudes ACHPI pendientes para el propietario (badge del header)
  useEffect(() => {
    if (STATIC_MODE) {
      setAchpiPendingCount(0);
      return;
    }
    if (!isOwner) {
      setAchpiPendingCount(0);
      return;
    }
    fetch('/api/achpi/inscriptions')
      .then((r) => r.json())
      .then((d) => {
        if (d.success) {
          setAchpiPendingCount(
            Array.isArray(d.inscriptions) ? d.inscriptions.filter((i: any) => i.status === 'pending').length : 0,
          );
        }
      })
      .catch(() => setAchpiPendingCount(0));
  }, [isOwner, showAchpiAdminModal]);

  const refreshUser = async () => {
    if (STATIC_MODE) {
      setCurrentUser(null);
      setIsOwner(false);
      setIsMember(false);
      setMemberType('none');
      setAchpiStatus('none');
      setAchpiCode('');
      return;
    }
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (typeof data.devMode === 'boolean') setDevMode(data.devMode);
      if (data.success && data.user) {
        const u = data.user as UserProfile;
        setCurrentUser(u);
        setIsOwner(!!u.isOwner);
        setIsMember(u.memberType !== 'none');
        setMemberType(u.memberType);
        setAchpiStatus(u.achpiStatus || 'none');
        setAchpiCode(u.achpiCode || '');
        setRouteLimit(u.routeLimit ?? 1);
        setRouteUsage(u.routeUsage ?? 0);
      } else {
        setCurrentUser(null);
        setIsOwner(false);
        setIsMember(false);
        setMemberType('none');
        setAchpiStatus('none');
        setAchpiCode('');
        setRouteLimit(1);
        setRouteUsage(0);
      }
    } catch {
      setCurrentUser(null);
    }
  };

  useEffect(() => {
    refreshUser();
    const params = new URLSearchParams(window.location.search);
    if (params.get('auth_error')) {
      alert('No se pudo iniciar sesión con Google: ' + params.get('auth_error'));
      window.history.replaceState({}, '', withBase(currentRoutePath()));
    }
  }, []);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);

  // Global QR Code modal state
  const [globalQrTour, setGlobalQrTour] = useState<Tour | null>(null);
  const [globalQrStop, setGlobalQrStop] = useState<TourStop | null>(null);
  const [showGlobalQrModal, setShowGlobalQrModal] = useState<boolean>(false);

  // Entorno (black-framed image gallery)

  // Membership States
  const [isMember, setIsMember] = useState<boolean>(!STATIC_MODE);
  const [memberType, setMemberType] = useState<'none' | 'basic_free' | 'annual_paid' | 'consulting_free'>('none');
  const [showMembershipModal, setShowMembershipModal] = useState<boolean>(false);

  // Quick AI Modal
  const [showAiModal, setShowAiModal] = useState<boolean>(false);
  const [showConsultingModal, setShowConsultingModal] = useState<boolean>(false);
  const [aiTopic, setAiTopic] = useState('Interpretación de Cerros, Funiculares y Murales');
  const [aiCity, setAiCity] = useState('Valparaíso');
  const [aiStopsCount, setAiStopsCount] = useState(4);
  const [isGeneratingAiTour, setIsGeneratingAiTour] = useState(false);

  // ----------------------------------------------------
  // Load Tours from Server
  // ----------------------------------------------------
  const fetchTours = async () => {
    setIsLoading(true);
    setApiError(null);
    if (STATIC_MODE) {
      // Catálogo embebido: no hay servidor, todo se sirve desde el build.
      setTours(sampleTours);
      resolveTourDeepLink(sampleTours);
      setIsLoading(false);
      return;
    }
    try {
      const res = await fetch('/api/tours');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setTours(data.data);
          resolveTourDeepLink(data.data);
          setApiError(null);
        } else {
          // Fallback to sample tours
          setApiError('El servidor no devolvió rutas. Mostrando el catálogo de demostración local.');
          setTours(sampleTours);
          resolveTourDeepLink(sampleTours);
        }
      } else {
        setApiError('No se pudieron cargar las rutas desde el servidor. Mostrando el catálogo de demostración local.');
        setTours(sampleTours);
        resolveTourDeepLink(sampleTours);
      }
    } catch (err: any) {
      console.warn('Could not connect to /api/tours, using offline sample tours', err);
      setApiError('Sin conexión con el servidor. Mostrando el catálogo de demostración local.');
      setTours(sampleTours);
      resolveTourDeepLink(sampleTours);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTours();
  }, []);

  // Scroll to top al cambiar entre vistas (catálogo / detalle / studio / factibilidad)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [viewMode]);

  // Navegación con URL real (SPA): /factibilidad abre la Guía de Factibilidad
  const navigateTo = (mode: ViewMode, path: string) => {
    if (currentRoutePath() !== path) {
      window.history.pushState({}, '', withBase(path));
    }
    setViewMode(mode);
  };

  // Abre una audioguía empujando su deep link canónico (/tour/:id o /tour/:id/:stopId)
  const openTour = (tour: Tour, stopId?: string) => {
    const path = `/tour/${encodeURIComponent(tour.id)}` + (stopId ? `/${encodeURIComponent(stopId)}` : '');
    if (currentRoutePath() !== path) {
      window.history.pushState({}, '', withBase(path));
    }
    setSelectedTour(tour);
    setRouteStopId(stopId);
    setViewMode('detail');
  };

  // Resuelve un deep link (carga inicial o atrás/adelante) contra el pool de tours
  const resolveTourDeepLink = (pool: Tour[]) => {
    const dl = parseTourDeepLink(currentRoutePath(), window.location.search);
    if (!dl) return;
    let t: Tour | undefined;
    if (dl.tourId) {
      t = pool.find((x) => x.id === dl.tourId);
    } else if (dl.stopId) {
      t = pool.find((x) => x.stops.some((s) => s.id === dl.stopId));
    }
    if (!t) {
      const isLegacyTourUrl = currentRoutePath().startsWith('/tour/') || currentRoutePath().startsWith('/tours');
      if (isLegacyTourUrl) {
        window.history.replaceState({}, '', withBase('/explorar'));
        setViewMode('catalog');
      }
      return;
    }
    setSelectedTour(t);
    setRouteStopId(dl.stopId);
    setViewMode('detail');
  };

  // Sincroniza la vista cuando el usuario usa los botones atrás/adelante del navegador
  useEffect(() => {
    const onPopState = () => {
      const dl = parseTourDeepLink(currentRoutePath(), window.location.search);
      if (dl) {
        resolveTourDeepLink(toursRef.current);
        return;
      }
      setViewMode(
        currentRoutePath().startsWith('/factibilidad')
          ? 'factibilidad'
          : currentRoutePath() === '/matrizderiesgo' || currentRoutePath().startsWith('/matrizderiesgo/')
            ? 'matriz'
            : currentRoutePath().startsWith('/normativas')
              ? 'normativas'
              : currentRoutePath().startsWith('/testeo')
                ? 'testeo'
: currentRoutePath().startsWith('/historia') || currentRoutePath().startsWith('/hitoria')
              ? 'historia'
            : currentRoutePath().startsWith('/medios')
              ? 'medios'
            : currentRoutePath().startsWith('/tematica')
              ? 'tematica'
            : currentRoutePath().startsWith('/organizaciones')
              ? 'organizaciones'
              : currentRoutePath().startsWith('/analisis')
            ? 'analisis'
            : currentRoutePath().startsWith('/disenodeexperiencias')
              ? 'diseno'
              : currentRoutePath().startsWith('/filosofia')
                ? 'filosofia'
                : currentRoutePath().startsWith('/estudio')
                  ? 'studio'
                  : currentRoutePath().startsWith('/mis-rutas')
                    ? 'myTours'
                    : currentRoutePath() === '/admin'
              ? 'admin'
              : currentRoutePath() === '/explorar' || currentRoutePath() === '/coleccion'
                ? 'catalog'
                : 'home',
      );
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // ----------------------------------------------------
  // Save or Update Tour
  // ----------------------------------------------------
  const handleSaveTour = async (tour: Tour, opts?: { publish?: boolean }) => {
    try {
      const res = await fetch('/api/tours', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tour),
      });
      if (res.status === 401) {
        setShowAuthModal(true);
        alert('Inicia sesión con Google para publicar rutas.');
        return;
      }
      const data = await res.json();
      if (data.success) {
        // Update local state
        setTours(prev => {
          const index = prev.findIndex(t => t.id === tour.id);
          if (index >= 0) {
            const copy = [...prev];
            copy[index] = data.data;
            return copy;
          }
          return [data.data, ...prev];
        });
        if (opts?.publish === false) {
          // Borrador: volver al panel "Mis Rutas" en lugar de abrir la vista de turista.
          setEditingTour(null);
          navigateTo('myTours', '/mis-rutas');
        } else {
          openTour(data.data);
        }
      } else {
        alert(data.error || 'Error al guardar el tour');
        if (res.status === 403) {
          const msg = String(data.error || '');
          if (msg.toLowerCase().includes('restringido') || msg.toLowerCase().includes('autorizado')) {
            setShowAuthorizationModal(true);
          } else {
            setShowAchpiModal(true);
          }
        }
      }
    } catch (e: any) {
      console.error('Error saving tour:', e);
      // Fallback local update
      setTours(prev => {
        const index = prev.findIndex(t => t.id === tour.id);
        if (index >= 0) {
          const copy = [...prev];
          copy[index] = tour;
          return copy;
        }
        return [tour, ...prev];
      });
      openTour(tour);
    }
  };

  // ----------------------------------------------------
  // Delete Tour
  // ----------------------------------------------------
  const handleDeleteTour = async (tourId: string) => {
    if (!window.confirm('¿Seguro que deseas eliminar este tour?')) return;

    try {
      await fetch(`/api/tours/${tourId}`, { method: 'DELETE' });
    } catch (e) {
      console.warn('Delete api error:', e);
    }

    setTours(prev => prev.filter(t => t.id !== tourId));
    if (selectedTour?.id === tourId) {
      setSelectedTour(null);
      setViewMode('catalog');
    }
  };

  // ----------------------------------------------------
  // Duplicate Tour (creates a private draft copy)
  // ----------------------------------------------------
  const handleDuplicateTour = (tour: Tour) => {
    const copy: Tour = {
      ...JSON.parse(JSON.stringify(tour)),
      id: `tour-${Date.now()}`,
      title: `${tour.title} (copia)`,
      published: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setEditingTour(copy);
    navigateTo('studio', '/estudio');
  };

  // ----------------------------------------------------
  // Reset Tours to Sample Defaults
  // ----------------------------------------------------
  const handleResetTours = async () => {
    if (!window.confirm('¿Restaurar los tours a las rutas oficiales de muestra de El Viaje Por Chile?')) return;
    try {
      const res = await fetch('/api/tours/reset', { method: 'POST' });
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setTours(data.data);
      } else {
        setTours(sampleTours);
      }
    } catch {
      setTours(sampleTours);
    }
  };

  // ----------------------------------------------------
  // AI Tour Generation (Quick from Topbar / Catalog)
  // ----------------------------------------------------
  const handleQuickAiGenerate = async () => {
    if (!aiCity || !aiTopic) {
      alert('Por favor ingresa la ciudad y la temática patrimonial de la ruta');
      return;
    }

    setIsGeneratingAiTour(true);
    try {
      const response = await fetch('/api/gemini/generate-tour-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: `${aiTopic} - Enfoque en Interpretación del Patrimonio Natural y Cultural`,
          city: aiCity,
          stopsCount: aiStopsCount,
          language: 'Español',
        }),
      });

      if (response.status === 401) {
        setShowAuthModal(true);
        alert('Inicia sesión con Google para usar la generación con IA.');
        return;
      }

      if (response.status === 403) {
        setShowAuthorizationModal(true);
        setAccessRequest({ intent: 'ai' });
        alert('El Generador con IA está disponible solo para miembros autorizados.');
        return;
      }

      const data = await response.json();
      if (data.success && data.plan) {
        const plan = data.plan;
        const newGeneratedTour: Tour = {
          id: `tour-ai-${Date.now()}`,
          title: plan.title,
          tagline: plan.tagline,
          description: plan.description,
          coverImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Cuernos_del_Paine%2C_Parque_Nacional_Torres_del_Paine%2C_Chile1.jpg/1280px-Cuernos_del_Paine%2C_Parque_Nacional_Torres_del_Paine%2C_Chile1.jpg',
          city: plan.city,
          country: plan.country,
          category: plan.category || 'history',
          language: 'Español',
          durationMinutes: plan.durationMinutes || 60,
          distanceKm: plan.distanceKm || 2.0,
          difficulty: plan.difficulty || 'easy',
          rating: 5.0,
          reviewsCount: 1,
          published: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          author: {
            name: 'Interpretación con IA • Tienda El Viaje',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
            role: 'Asistente de Interpretación Patrimonial',
            bio: 'Recorridos guiados por el territorio chileno con enfoque en el espíritu del lugar y observación consciente.',
            verified: true,
          },
          socialLinks: {
            website: 'https://www.tiendaelviaje.cl',
          },
          generalDocuments: [],
          stops: plan.stops.map((s: any, idx: number) => ({
            id: `stop-ai-${Date.now()}-${idx}`,
            order: idx + 1,
            title: s.title,
            subtitle: s.subtitle,
            category: s.category || 'monument',
            location: {
              lat: s.lat || -33.0422 + idx * 0.003,
              lng: s.lng || -71.6269 + idx * 0.003,
              address: s.address || `${s.title}, ${plan.city}, Chile`,
            },
            triggerRadiusMeters: 35,
            narrativeText: s.narrativeText,
            audio: {
              type: 'ai_generated',
              transcript: s.narrativeText,
              durationSeconds: 110,
              voiceName: 'Kore',
            },
            images: [
              {
                id: `img-${idx}`,
                url: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Capillas_de_M%C3%A1rmol_adentro.JPG',
                caption: s.title,
                isPrimary: true,
              }
            ],
            trivia: s.trivia,
            tips: s.tips,
            documents: [],
            estimatedStayMinutes: s.estimatedStayMinutes || 15,
          })),
        };

        // Save and open in studio
        setTours(prev => [newGeneratedTour, ...prev]);
        setEditingTour(newGeneratedTour);
        setShowAiModal(false);
        navigateTo('studio', '/estudio');
      } else {
        alert(data.error || 'Error al generar tour');
      }
    } catch (e: any) {
      console.error('Error generating AI tour:', e);
      alert('Error de conexión');
    } finally {
      setIsGeneratingAiTour(false);
    }
  };

  // ----------------------------------------------------
  // Acceso al Studio y al Generador de Rutas (solo miembros autorizados)
  // ----------------------------------------------------
  const [showAuthorizationModal, setShowAuthorizationModal] = useState<boolean>(false);
  const [accessRequest, setAccessRequest] = useState<{ intent: 'studio' | 'ai' | 'edit'; tour?: Tour } | null>(null);

  const canUseStudio = isOwner || (!!currentUser && (isMember || achpiStatus === 'approved'));

  const requireAccess = (req: { intent: 'studio' | 'ai' | 'edit'; tour?: Tour }) => {
    if (!canUseStudio) {
      setAccessRequest(req);
      setShowAuthorizationModal(true);
      return false;
    }
    return true;
  };

  const handleOpenStudio = () => {
    if (!canUseStudio) {
      setAccessRequest({ intent: 'studio' });
      setShowAuthorizationModal(true);
      return;
    }
    // Límite gratuito de 1 ruta por cuenta (el propietario queda exento)
    if (!isOwner && currentUser) {
      const usage = routeUsage;
      const limit = routeLimit;
      if (usage >= limit) {
        setShowAchpiModal(true);
        return;
      }
    }
    setEditingTour(null);
    navigateTo('studio', '/estudio');
  };

  const handleOpenAiGenerator = () => {
    if (!canUseStudio) {
      setAccessRequest({ intent: 'ai' });
      setShowAuthorizationModal(true);
      return;
    }
    if (!isOwner && currentUser && routeUsage >= routeLimit) {
      setShowAchpiModal(true);
      return;
    }
    setShowAiModal(true);
  };

  const handleEditTour = (tour: Tour) => {
    if (!canUseStudio) {
      setAccessRequest({ intent: 'edit', tour });
      setShowAuthorizationModal(true);
      return;
    }
    setEditingTour(tour);
    navigateTo('studio', '/estudio');
  };

  const handleAccessGranted = () => {
    refreshUser();
    setShowAuthorizationModal(false);
    const req = accessRequest;
    setAccessRequest(null);
    // Re-ejecuta la acción que el usuario intentaba realizar
    setTimeout(() => {
      if (!req) return;
      if (req.intent === 'studio') {
        setEditingTour(null);
        navigateTo('studio', '/estudio');
      } else if (req.intent === 'ai') {
        setShowAiModal(true);
      } else if (req.intent === 'edit' && req.tour) {
        setEditingTour(req.tour);
        navigateTo('studio', '/estudio');
      }
    }, 120);
  };

  const renderCatalogView = () => (
    <CatalogView
      tours={visibleTours}
      showFeaturedGuides={currentRoutePath() === '/explorar'}
      onSelectTour={(tour) => {
        openTour(tour);
      }}
      onCreateNewTour={handleOpenStudio}
      onEditTour={handleEditTour}
      onDeleteTour={handleDeleteTour}
      onResetTours={handleResetTours}
      onOpenAIGenerator={handleOpenAiGenerator}
      onOpenConsultingModal={() => setShowConsultingModal(true)}
      staticMode={STATIC_MODE}
      onOpenQRCode={(tour) => {
        setGlobalQrTour(tour);
        setGlobalQrStop(null);
        setShowGlobalQrModal(true);
      }}
      isOwner={effectiveIsOwner}
    />
  );

  // ===== Botonera del header: símbolos + texto restringido por breakpoint =====
  const headerNavItemsAll: HeaderNavItem[] = [
    {
      key: 'catalog',
      label: 'Explorar Rutas',
      icon: Globe,
      title: 'Explora el catálogo de audioguías y rutas de Chile',
      active: viewMode === 'catalog',
      variant: 'nav',
      labelCls: 'hidden sm:inline',
      action: () => navigateTo('catalog', '/explorar'),
    },
    {
      key: 'factibilidad',
      label: 'Factibilidad',
      icon: ClipboardCheck,
      iconClass: 'text-[#E8A58B]',
      title: 'Guía de Factibilidad: diseña tu experiencia y prototípala con audioguías',
      active: viewMode === 'factibilidad',
      variant: 'nav',
      labelCls: 'hidden lg:inline',
      action: () => navigateTo('factibilidad', '/factibilidad'),
    },
    {
      key: 'matriz',
      label: 'Matriz de Riesgo',
      icon: ShieldAlert,
      iconClass: 'text-[#E8A58B]',
      title: 'Matriz de Riesgo IPER: identificación de peligros y evaluación de riesgos en terreno',
      active: viewMode === 'matriz',
      variant: 'nav',
      labelCls: 'hidden lg:inline',
      action: () => navigateTo('matriz', '/matrizderiesgo'),
    },
    {
      key: 'normativas',
      label: 'Normativas',
      icon: ShieldCheck,
      iconClass: 'text-[#E8A58B]',
      title: 'Normativas: biblioteca técnica de normas NCh, Sernatur y el ecosistema legal del turismo en Chile',
      active: viewMode === 'normativas',
      variant: 'nav',
      labelCls: 'hidden lg:inline',
      action: () => navigateTo('normativas', '/normativas'),
    },
    {
      key: 'testeo',
      label: 'Testeo',
      icon: FlaskConical,
      iconClass: 'text-[#E8A58B]',
      title: 'Testeo: herramientas de evaluación y medición de una experiencia turística',
      active: viewMode === 'testeo',
      variant: 'nav',
      labelCls: 'hidden lg:inline',
      action: () => navigateTo('testeo', '/testeo'),
    },
    {
      key: 'historia',
      label: 'Historia',
      icon: History,
      iconClass: 'text-[#E8A58B]',
      title: 'Historia de la interpretación del patrimonio: de John Muir y Enos Mills a Tilden y Cable & Beck',
      active: viewMode === 'historia',
      variant: 'nav',
      labelCls: 'hidden lg:inline',
      action: () => navigateTo('historia', '/historia'),
    },
    {
      key: 'filosofia',
      label: 'Filosofía',
      icon: Compass,
      iconClass: 'text-[#E8A58B]',
      title: 'De la interpretación del patrimonio al co-diseño de la experiencia: filosofía, pedagogía y restauración ecológica',
      active: viewMode === 'filosofia',
      variant: 'nav',
      labelCls: 'hidden lg:inline',
      action: () => navigateTo('filosofia', '/filosofia'),
    },
    {
      key: 'medios',
      label: 'Medios',
      icon: Frame,
      iconClass: 'text-[#E8A58B]',
      title: 'Medios interpretativos: paneles, desplegables, audioguías, guías y el mapa interpretativo de Tourmaps',
      active: viewMode === 'medios',
      variant: 'nav',
      labelCls: 'hidden lg:inline',
      action: () => navigateTo('medios', '/medios'),
    },
    {
      key: 'tematica',
      label: 'Temática',
      icon: BookOpen,
      iconClass: 'text-[#E8A58B]',
      title: 'Interpretación temática: la metodología de Sam Ham, los componentes del tema según Jorge Morales y el marco interpretativo de Mayorga y Kohl',
      active: viewMode === 'tematica',
      variant: 'nav',
      labelCls: 'hidden lg:inline',
      action: () => navigateTo('tematica', '/tematica'),
    },
    {
      key: 'organizaciones',
      label: 'Organizaciones',
      icon: Globe,
      iconClass: 'text-[#E8A58B]',
      title: 'La Interpretación del Patrimonio en el Mundo: NAI, AIP, Interpret Europe y el PUP Consortium',
      active: viewMode === 'organizaciones',
      variant: 'nav',
      labelCls: 'hidden lg:inline',
      action: () => navigateTo('organizaciones', '/organizaciones'),
    },
    {
      key: 'analisis',
      label: 'Análisis del Usuario',
      icon: Target,
      iconClass: 'text-[#E8A58B]',
      title: 'Análisis del usuario/destinatario: buyer personas, arquetipos y encuesta de satisfacción',
      active: viewMode === 'analisis',
      variant: 'nav',
      labelCls: 'hidden lg:inline',
      action: () => navigateTo('analisis', '/analisis'),
    },
    {
      key: 'diseno',
      label: 'Diseño de Experiencias',
      icon: FlaskConical,
      iconClass: 'text-[#E8A58B]',
      title: 'Diseño de experiencias: design thinking de Stanford, ecología material de Neri Oxman (MIT) y biomimetismo',
      active: viewMode === 'diseno',
      variant: 'nav',
      labelCls: 'hidden lg:inline',
      action: () => navigateTo('diseno', '/disenodeexperiencias'),
    },
    {
      key: 'membresia',
      label: '¡Hazte Miembro!',
      icon: BadgeCheck,
      iconClass: 'text-emerald-300',
      variant: 'member',
      title: 'Membresía plataforma o gratis por consultoría patrimonial: sube hasta 50 rutas',
      labelCls: 'hidden md:inline',
      action: () => setShowMembershipModal(true),
    },
    ...(!effectiveIsOwner
      ? [
          {
            key: 'achpi',
            label: 'ACHPI',
            icon: Landmark as React.ComponentType<{ className?: string }>,
            iconClass: 'text-[#E8A58B]',
            title: 'Solicita tu inscripción a la Asociación Chilena Para La Interpretación del Patrimonio (ACHPI)',
            variant: 'plain' as const,
            labelCls: 'hidden md:inline',
            action: () => setShowAchpiModal(true),
          },
        ]
      : []),
    {
      key: 'instagram',
      label: 'Síguenos en Instagram',
      icon: Instagram,
      iconClass: 'text-[#E1306C]',
      title: 'Instagram @tiendaelviaje',
      variant: 'plain',
      labelCls: 'hidden md:inline',
      href: 'https://www.instagram.com/tiendaelviaje/',
    },
    ...(effectiveIsOwner
      ? [
          {
            key: 'achpi-admin',
            label: 'ACHPI',
            icon: Users as React.ComponentType<{ className?: string }>,
            iconClass: 'text-[#E8A58B]',
            title: 'Panel ACHPI: revisa solicitudes de inscripción y entrega códigos de miembro',
            variant: 'member' as const,
            badge: achpiPendingCount > 0 ? achpiPendingCount : undefined,
            labelCls: 'hidden md:inline',
            action: () => setShowAchpiAdminModal(true),
          },
        ]
      : []),
    ...(effectiveIsOwner
      ? [
          {
            key: 'admin',
            label: 'Administración',
            icon: Settings2 as React.ComponentType<{ className?: string }>,
            iconClass: 'text-[#E8A58B]',
            title: 'Panel de administración: usuarios, miembros, inscripciones ACHPI y rutas',
            active: viewMode === 'admin',
            variant: 'nav' as const,
            labelCls: 'hidden lg:inline',
            action: () => navigateTo('admin', '/admin'),
          },
        ]
      : []),
    {
      key: 'consulta',
      label: 'Consulta a un Experto',
      icon: BookOpen,
      iconClass: 'text-[#E8A58B]',
      title: 'Consultoría especializada en interpretación del patrimonio',
      variant: 'plain',
      labelCls: 'hidden xl:inline',
      action: () => setShowConsultingModal(true),
    },
    ...(currentUser
      ? [
          {
            key: 'myTours',
            label: 'Mis Rutas',
            icon: Frame as React.ComponentType<{ className?: string }>,
            iconClass: 'text-[#E8A58B]',
            title: 'Administra tus audioguías: borradores, publicadas, editar, duplicar y eliminar',
            active: viewMode === 'myTours',
            variant: 'nav' as const,
            labelCls: 'hidden lg:inline',
            action: () => navigateTo('myTours', '/mis-rutas'),
          },
        ]
      : []),
    {
      key: 'studio',
      label: 'Studio',
      icon: Plus,
      variant: 'gradient',
      title: 'Ambiente de edición: Studio de Rutas',
      action: handleOpenStudio,
    },
    {
      key: 'ia',
      label: 'Generar con IA',
      icon: Sparkles,
      iconClass: 'text-amber-200',
      variant: 'gradient',
      title: 'Genera una audioguía con Inteligencia Artificial',
      labelCls: 'hidden md:inline',
      action: handleOpenAiGenerator,
    },
  ];

  // Menú raíz: solo Explorar Rutas, Filosofía, Diseño de Experiencias e Instagram
  const ROOT_MENU_KEYS = ['catalog', 'filosofia', 'diseno', 'instagram'];
  const pageNavKeys = viewMode === 'detail'
    ? ['catalog', 'filosofia', 'instagram']
    : viewMode === 'catalog'
      ? ['diseno', 'instagram']
      : viewMode === 'diseno'
        ? ROOT_MENU_KEYS
        : viewMode === 'home'
          ? ROOT_MENU_KEYS
          : undefined;
  const headerNavItems = pageNavKeys
    ? headerNavItemsAll.filter(({ key }) => pageNavKeys.includes(key)).map((item) => ({ ...item, labelCls: '' }))
    : headerNavItemsAll.filter(({ key }) => !STATIC_MODE || ROOT_MENU_KEYS.includes(key));

  const renderHeaderNavItem = (item: HeaderNavItem) => {
    const Icon = item.icon;
    const base =
      'relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex-shrink-0 ';
    if (item.href) {
      return (
        <a key={item.key} href={item.href} target="_blank" rel="noopener noreferrer"
          className={base + 'text-slate-300 hover:text-white hover:bg-[#223F2C]'}
          title={item.title} aria-label={item.label}>
          <Icon className={'w-4 h-4 ' + (item.iconClass ?? '')} />
          <span className={item.labelCls ?? ''}>{item.label}</span>
        </a>
      );
    }
    if (item.variant === 'member') {
      return (
        <button
          key={item.key}
          onClick={item.action}
          className={
            base +
            'bg-[#1D3626] hover:bg-[#2E4E37] text-[#E8A58B] border border-[#B04E2A]/40 shadow-sm'
          }
          title={item.title}
        >
          <Icon className={'w-4 h-4 ' + (item.iconClass ?? '')} />
          <span className={item.labelCls ?? ''}>{item.label}</span>
          {typeof item.badge === 'number' && item.badge > 0 && (
            <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B04E2A] text-white text-[10px] font-extrabold grid place-items-center border-2 border-[#14281C]">
              {item.badge}
            </span>
          )}
        </button>
      );
    }
    if (item.variant === 'gradient') {
      return (
        <button
          key={item.key}
          onClick={item.action}
          className={
            base +
            'bg-gradient-to-r from-[#B04E2A] to-[#D97706] hover:from-[#9A3F1E] hover:to-[#B45309] text-white shadow-md shadow-[#B04E2A]/30'
          }
          title={item.title}
        >
          <Icon className={'w-4 h-4 ' + (item.iconClass ?? '')} />
          <span>{item.label}</span>
        </button>
      );
    }
    return (
      <button
        key={item.key}
        onClick={item.action}
        className={
          base +
          (item.active
            ? 'bg-[#B04E2A] text-white shadow-md shadow-[#B04E2A]/30'
            : 'text-slate-300 hover:text-white hover:bg-[#223F2C]')
        }
        title={item.title}
      >
        <Icon className={'w-4 h-4 ' + (item.iconClass ?? '')} />
        <span className={item.labelCls ?? ''}>{item.label}</span>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#F6F1E5] text-slate-900 flex flex-col font-sans selection:bg-[#B04E2A] selection:text-white">
      
      {/* Top Banner: Domain & Heritage Consulting Bar */}
      <div className="bg-[#101F16] text-slate-300 text-xs px-4 sm:px-6 py-1.5 border-b border-[#223F2C] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-black p-1 flex items-center justify-center border border-white/10 shadow-sm">
            <img
              src="/entorno/Recurso-6.png"
              alt="El Viaje Por Chile"
              className="w-full h-full object-contain rounded-md"
            />
          </div>
          <span className="hidden sm:inline text-slate-400">
            Plataforma Oficial de El Viaje
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowConsultingModal(true)}
            className="flex items-center gap-1.5 text-xs font-bold text-[#E8A58B] hover:text-white transition-colors"
          >
            <Feather className="w-3.5 h-3.5" />
            <span>Consultoría en Interpretación</span>
          </button>
          <span className="text-slate-600">|</span>
          <a
            href="https://www.elviaje.cl"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-[#E8A58B] transition-colors"
          >
            <span>www.elviaje.cl</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Global Brand Navigation Bar - El Viaje Por Chile */}
      <header className="bg-[#14281C] text-white sticky top-0 z-40 border-b border-[#2A4533] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col lg:flex-row lg:flex-wrap lg:items-center lg:justify-between gap-2 lg:gap-4">
          
          {/* Logo & Platform Name — la portada pública es un documento independiente. */}
          <a
            href={withBase('/')}
            aria-label="Volver al inicio de Interpretación del Patrimonio"
            className="flex items-center gap-3 cursor-pointer group flex-shrink-0 no-underline"
          >
            <div className="w-12 h-12 rounded-2xl bg-black p-1 flex items-center justify-center shadow-lg shadow-black/40 group-hover:scale-105 transition-transform border border-white/10">
              <img
                src="/entorno/Recurso-6.png"
                alt="El Viaje Por Chile"
                className="w-full h-full object-contain rounded-[14px]"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-white font-['Cormorant_Garamond',Georgia,serif]">
                  El Viaje <span className="text-[#D97A46]">Por Chile</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#B04E2A]/20 text-[#E8A58B] border border-[#B04E2A]/40">
                  www.interpretaciondelpatrimonio.cl
                </span>
              </div>
              <p className="text-[10px] text-slate-300 font-medium hidden sm:block">
                Audioguías & Interpretación del Patrimonio Natural y Cultural
              </p>
            </div>
          </a>

          {/* Botonera con símbolos por concepto + cuenta */}
          <div className="flex items-center gap-2 flex-wrap justify-end shrink-0">
          <div className="flex flex-wrap items-center justify-end gap-1.5 max-w-4xl">{headerNavItems.map(renderHeaderNavItem)}</div>

          {/* Google Account Profile Button */}
          {!STATIC_MODE && !pageNavKeys && (
          <button
            onClick={() => setShowAuthModal(true)}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-[#1D3626] hover:bg-[#2E4E37] border border-[#40624A] transition-all ml-1 flex-shrink-0"
            title="Cuenta Google & Credenciales de Creador"
          >
            {currentUser ? (
              <>
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-6 h-6 rounded-full object-cover border border-[#B04E2A]"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left hidden lg:block">
                  <span className="text-[11px] font-bold text-white block leading-tight truncate max-w-[100px]">
                    {currentUser.name.split(' ')[0]}
                  </span>
                  <span className="text-[9px] text-[#E8A58B] font-semibold block leading-none">
                    {effectiveIsOwner ? 'Admin' : currentUser.role === 'admin' ? 'Admin (vista usuario)' : 'Creador'}
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#14281C] font-bold text-xs">
                  G
                </div>
                <span className="text-xs font-bold text-slate-200">Acceder</span>
              </>
            )}
          </button>
          )}
          </div>
        </div>
      </header>

      {/* Aviso de modo sin conexión / catálogo de demostración */}
      {apiError && (
        <div className="bg-amber-100 border-b border-amber-300 text-amber-900 text-xs px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <span className="font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            {apiError}
          </span>
          <button
            onClick={() => setApiError(null)}
            className="font-extrabold hover:bg-amber-200 rounded-lg px-2 py-1 transition-colors"
            aria-label="Cerrar aviso"
          >
            ✕
          </button>
        </div>
      )}

      {/* Banner de simulación: el propietario está viendo el sitio como usuario */}
      {isOwner && viewAs === 'user' && (
        <div className="bg-[#B04E2A] text-white text-xs px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 shadow-md">
          <span className="font-bold flex items-center gap-1.5">
            <Eye className="w-4 h-4" />
            Estás viendo el sitio como un USUARIO (simulación). Los controles de administración están ocultos.
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewAs('admin')}
              className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 font-bold transition-colors"
            >
              Volver a vista Administrador
            </button>
            <button
              onClick={() => navigateTo('admin', '/admin')}
              className="px-3 py-1.5 rounded-lg bg-white text-[#B04E2A] hover:bg-slate-100 font-bold transition-colors"
            >
              Ir al Panel
            </button>
          </div>
        </div>
      )}

      {/* Main Views Switcher */}
      <div className="flex-1">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
            <Loader2 className="w-10 h-10 text-[#B04E2A] animate-spin" />
            <p className="text-sm font-semibold text-slate-700">Cargando rutas de interpretación patrimonial de Chile...</p>
          </div>
        ) : viewMode === 'detail' && selectedTour ? (
          <TourDetailView
            tour={selectedTour}
            initialStopId={routeStopId}
            onBack={() => setViewMode('catalog')}
            onEditTour={STATIC_MODE ? undefined : handleEditTour}
            relatedTours={(selectedTour.relatedTourIds || [])
              .map((id) => visibleTours.find((t) => t.id === id))
              .filter((t): t is Tour => Boolean(t))}
            onOpenTour={(tourId) => {
              const t = tours.find((x) => x.id === tourId);
              if (t) openTour(t);
            }}
          />
        ) : viewMode === 'studio' ? (
          canUseStudio ? (
            <TourStudioView
              initialTour={editingTour}
              onSaveTour={handleSaveTour}
              onCancel={() => navigateTo('myTours', '/mis-rutas')}
              onPreviewTour={(tour) => {
                openTour(tour);
              }}
            />
          ) : (
            <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-5">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#B04E2A]/10 grid place-items-center">
                <Sparkles className="w-8 h-8 text-[#B04E2A]" />
              </div>
              <h2 className="text-2xl font-bold text-[#14281C]">Studio de Rutas</h2>
              <p className="text-sm text-slate-600">
                Inicia sesión con Google o canjea un código de autorización / inscríbete en ACHPI para crear y publicar
                tus audioguías.
              </p>
              <button
                onClick={() => setShowAuthModal(true)}
                className="px-5 py-2.5 bg-[#14281C] hover:bg-[#1D3626] text-white rounded-xl text-sm font-bold transition-all"
              >
                Iniciar sesión
              </button>
              <div>
                <button
                  onClick={() => navigateTo('catalog', '/explorar')}
                  className="text-sm font-semibold text-[#B04E2A] hover:text-[#9A3F1E]"
                >
                  ← Volver a Explorar Rutas
                </button>
              </div>
            </div>
          )
        ) : viewMode === 'myTours' ? (
          <MyToursView
            tours={tours}
            currentUser={currentUser}
            isOwner={isOwner}
            onBack={() => navigateTo('catalog', '/explorar')}
            onCreateNew={handleOpenStudio}
            onEdit={handleEditTour}
            onDuplicate={handleDuplicateTour}
            onDelete={handleDeleteTour}
            onOpen={(tour) => openTour(tour)}
          />
        ) : viewMode === 'factibilidad' ? (
          <FactibilidadGuide onBack={() => navigateTo('catalog', '/explorar')} />
        ) : viewMode === 'matriz' ? (
          <MatrizRiesgoIPER onBack={() => navigateTo('catalog', '/explorar')} />
        ) : viewMode === 'normativas' ? (
          <NormativasPage onBack={() => navigateTo('catalog', '/explorar')} />
        ) : viewMode === 'testeo' ? (
          <TesteoPage
            onBack={() => navigateTo('catalog', '/explorar')}
            onOpenTour={(tourId) => navigateTo('detail', '/tour/' + tourId)}
            onOpenMatriz={() => navigateTo('matriz', '/matrizderiesgo')}
            onOpenNormativas={() => navigateTo('normativas', '/normativas')}
          />
        ) : viewMode === 'historia' ? (
          <HistoriaInterpretacion onBack={() => navigateTo('catalog', '/explorar')} />
        ) : viewMode === 'filosofia' ? (
          <FilosofiaPage onBack={() => navigateTo('catalog', '/explorar')} />
        ) : viewMode === 'medios' ? (
          <MediosInterpretativos onBack={() => navigateTo('catalog', '/explorar')} />
        ) : viewMode === 'tematica' ? (
          <TematicaInterpretacion onBack={() => navigateTo('catalog', '/explorar')} />
        ) : viewMode === 'organizaciones' ? (
          <OrganizacionesPage onBack={() => navigateTo('catalog', '/explorar')} />
        ) : viewMode === 'analisis' ? (
          <AnalisisUsuarioPage onBack={() => navigateTo('catalog', '/explorar')} />
        ) : viewMode === 'diseno' ? (
          <DisenoExperienciasPage
            onBack={() => navigateTo('catalog', '/explorar')}
            onOpenTour={(tourId) => navigateTo('detail', '/tour/' + tourId)}
          />
        ) : viewMode === 'admin' ? (
          <AdminPanel
            currentUser={currentUser}
            isOwner={isOwner}
            viewAs={viewAs}
            onChangeViewAs={setViewAs}
            onBack={() => navigateTo('catalog', '/explorar')}
            onOpenAuthModal={() => setShowAuthModal(true)}
            onDeleteTour={handleDeleteTour}
            onDataChanged={() => {
              fetchTours();
              refreshUser();
            }}
          />
        ) : viewMode === 'home' ? (
          <HomeLanding
            tours={visibleTours}
            onSelectTour={(tour) => {
              openTour(tour);
            }}
            onExploreAll={() => navigateTo('catalog', '/explorar')}
            onOpenConsultingModal={() => setShowConsultingModal(true)}
            onOpenMembershipModal={() => setShowMembershipModal(true)}
            onOpenAchpiModal={() => setShowAchpiModal(true)}
            staticMode={STATIC_MODE}
          />
        ) : (
          renderCatalogView()
        )}
      </div>

      {/* Membership & Creator Pass Modal */}
      <MembershipModal
        isOpen={showMembershipModal}
        onClose={() => setShowMembershipModal(false)}
        isMember={isMember}
        memberType={memberType}
        onAuthRefreshed={() => refreshUser()}
        onOpenConsultingModal={() => {
          setShowMembershipModal(false);
          setShowConsultingModal(true);
        }}
      />

      {/* Heritage Consulting Modal */}
      <HeritageConsultingModal
        isOpen={showConsultingModal}
        onClose={() => setShowConsultingModal(false)}
        onOpenAiPlanner={() => setShowAiModal(true)}
      />

      {/* Quick AI Tour Generator Modal */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex justify-center p-4">
          <div className="relative bg-[#F6F1E5] text-slate-900 w-full max-w-lg rounded-3xl p-6 shadow-2xl my-auto space-y-4 border border-[#E4D8BF]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-[#B04E2A]/10 text-[#B04E2A]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#14281C]">Diseñador de Rutas con IA Interpretativa</h3>
                  <p className="text-xs text-slate-600">Crea un itinerario con el método de interpretación del patrimonio de Tienda El Viaje.</p>
                </div>
              </div>
              <button 
                onClick={() => setShowAiModal(false)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-800 block mb-1">Ciudad o Destino en Chile *</label>
                <input
                  type="text"
                  value={aiCity}
                  onChange={(e) => setAiCity(e.target.value)}
                  placeholder="Ej. Valparaíso, San Pedro de Atacama, Chiloé, Santiago, Pucón, Torres del Paine, La Serena..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#CDBA95] rounded-xl font-semibold focus:ring-2 focus:ring-[#B04E2A] focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Temática o Concepto Patrimonial *</label>
                <input
                  type="text"
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  placeholder="Ej. Memorias del Carbón en Lota, Arqueología Atacameña, Palmeras y Cerros Costeros..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#CDBA95] rounded-xl font-semibold focus:ring-2 focus:ring-[#B04E2A] focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Cantidad de Paradas Interpretativas</label>
                <select
                  value={aiStopsCount}
                  onChange={(e) => setAiStopsCount(parseInt(e.target.value) || 4)}
                  className="w-full px-3 py-2 bg-white border border-[#CDBA95] rounded-xl font-semibold"
                >
                  <option value={3}>3 Paradas (~45 min • Paseo Corto)</option>
                  <option value={4}>4 Paradas (~1.5 horas • Ruta Estándar)</option>
                  <option value={5}>5 Paradas (~2 horas • Inmersión Profunda)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E4D8BF]">
              <button
                onClick={() => setShowAiModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200"
              >
                Cancelar
              </button>
              <button
                onClick={handleQuickAiGenerate}
                disabled={isGeneratingAiTour}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#B04E2A] to-[#D97706] hover:from-[#9A3F1E] hover:to-[#B45309] text-white rounded-xl text-xs font-bold shadow-lg shadow-[#B04E2A]/30 disabled:opacity-50 transition-all"
              >
                {isGeneratingAiTour ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Redactando con Gemini AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Crear Ruta y Abrir en Studio</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ACHPI — Solicitud de inscripción */}
      <AchpiInscriptionModal
        isOpen={showAchpiModal}
        onClose={() => setShowAchpiModal(false)}
        onSubmitted={() => {
          refreshUser();
          setShowConsultingModal(false);
        }}
        currentUser={currentUser}
        achpiStatus={achpiStatus}
        routeLimit={routeLimit}
        routeUsage={routeUsage}
        isOwner={isOwner}
        onOpenMembership={() => setShowMembershipModal(true)}
      />

      {/* ACHPI — Panel del administrador */}
      <AchpiAdminModal
        isOpen={showAchpiAdminModal}
        onClose={() => setShowAchpiAdminModal(false)}
        onApproved={() => {
          refreshUser();
        }}
      />

      {/* Acceso restringido al Studio / Generador — modal de autorización */}
      <AuthorizationModal
        isOpen={showAuthorizationModal}
        onClose={() => {
          setShowAuthorizationModal(false);
          setAccessRequest(null);
        }}
        currentUser={currentUser}
        isOwner={isOwner}
        isMember={isMember}
        achpiStatus={achpiStatus}
        routeLimit={routeLimit}
        routeUsage={routeUsage}
        intent={accessRequest?.intent}
        tourTitle={accessRequest?.tour?.title}
        onOpenAuthModal={() => setShowAuthModal(true)}
        onOpenAchpiModal={() => setShowAchpiModal(true)}
        onOpenMembershipModal={() => setShowMembershipModal(true)}
        onOpenConsultingModal={() => setShowConsultingModal(true)}
        onAccessGranted={handleAccessGranted}
      />

      {/* Google Authentication & Creator Credentials Modal */}
      <GoogleAuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        currentUser={currentUser}
        devMode={devMode}
        onDevOwnerLogin={() => refreshUser()}
        onLogin={(user) => {
          setCurrentUser(user);
          refreshUser();
        }}
        onLogout={() => {
          setCurrentUser(null);
          setIsOwner(false);
          setIsMember(false);
          setMemberType('none');
        }}
      />

      {/* Global QR Code Modal */}
      {showGlobalQrModal && globalQrTour && (
        <QRCodeModal
          isOpen={showGlobalQrModal}
          onClose={() => {
            setShowGlobalQrModal(false);
            setGlobalQrTour(null);
            setGlobalQrStop(null);
          }}
          tour={globalQrTour}
          selectedStop={globalQrStop}
          onSelectStop={(stop) => setGlobalQrStop(stop)}
        />
      )}

      {/* Footer - Plataforma Interpretación del Patrimonio & Editorial El Viaje Por Chile (www.elviaje.cl) */}
      <footer className="bg-[#14281C] text-slate-400 text-xs py-10 border-t border-[#2A4533]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-6 pb-6 border-b border-[#2A4533]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#B04E2A] flex items-center justify-center text-white font-bold text-sm shadow-md">
                🇨🇱
              </div>
              <div>
                <span className="text-white font-extrabold text-sm block font-['Cormorant_Garamond',Georgia,serif]">
                  Interpretación del Patrimonio Natural y Cultural • <span className="text-[#E8A58B]">www.interpretaciondelpatrimonio.cl</span>
                </span>
                <span className="text-slate-400 text-xs">
                  Plataforma editorial del consultor de patrimonio <strong className="text-slate-300">El Viaje Por Chile (www.elviaje.cl)</strong>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <button
                onClick={() => setShowConsultingModal(true)}
                className="text-[#E8A58B] hover:text-white font-semibold flex items-center gap-1 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Consultoría para tu Viaje Personal</span>
              </button>
              <span className="text-slate-600">•</span>
              <button
                onClick={() => navigateTo('factibilidad', '/factibilidad')}
                className="text-slate-300 hover:text-white flex items-center gap-1 transition-colors"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>Guía de Factibilidad</span>
              </button>
              <span className="text-slate-600">•</span>
              <button
                onClick={() => navigateTo('filosofia', '/filosofia')}
                className="text-slate-300 hover:text-white flex items-center gap-1 transition-colors"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Filosofía</span>
              </button>
              <span className="text-slate-600">•</span>
              <a
                href="https://www.elviaje.cl"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white flex items-center gap-1 transition-colors"
              >
                <span>www.elviaje.cl</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-slate-400 text-[11px]">
            <p>
              © {new Date().getFullYear()} Interpretación del Patrimonio Natural y Cultural (<strong>www.interpretaciondelpatrimonio.cl</strong>), plataforma editorial de El Viaje Por Chile (<strong>www.elviaje.cl</strong>). Inspirado en los principios de interpretación de Freeman Tilden y la pasión por el territorio de Tienda El Viaje.
            </p>
            <div className="flex items-center gap-3">
              <span>Gemini AI (TTS & Narrativas)</span>
              <span>•</span>
              <span>OpenStreetMap & Leaflet</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

