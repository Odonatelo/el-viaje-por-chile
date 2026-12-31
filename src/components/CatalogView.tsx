import { GuideImage } from './GuideImage';
import React, { useState } from 'react';
import { enhanceImageUrl } from '../utils/imageQuality';
import { 
  Search, 
  MapPin, 
  Clock, 
  Navigation, 
  Star, 
  Plus, 
  Sparkles, 
  Compass, 
  Layers, 
  Headphones, 
  ArrowRight, 
  Edit, 
  Trash2, 
  RefreshCw,
  Feather,
  Radio,
  Download,
  QrCode
} from 'lucide-react';
import { Tour } from '../types';
import { ShopSection } from './ShopSection';

const FALLBACK_COVER = 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Palafitos_de_Castro%2C_Chilo%C3%A9.jpg/1280px-Palafitos_de_Castro%2C_Chilo%C3%A9.jpg';

const featuredGuides = [
  {
    id: 'tour-los-muermos-paraiso-perdido',
    label: 'Los Muermos',
    image: '/images/promociones/los-muermos-congrio.webp',
    imageAlt: 'Una cuchara levanta congrio humeante sobre una olla de greda',
    description: 'Del pueblo de Los Muermos a las pasarelas de Estaquilla, las dunas de Hua Huar y la cocina del Pacífico.',
    alternate: { url: '/en/tour/tour-los-muermos-paraiso-perdido', name: 'English audio guide' },
  },
  {
    id: 'tour-maullin-agua-memoria-sabor',
    label: 'Maullín',
    image: '/images/promociones/maullin-empanada.webp',
    imageAlt: 'Una espumadera levanta una empanada de mariscos recién frita',
    description: 'Recorre el pueblo, escucha la historia de sus humedales y descubre la tradición de la empanada de mariscos.',
    alternate: undefined,
  },
];

interface CatalogViewProps {
  tours: Tour[];
  onSelectTour: (tour: Tour) => void;
  onCreateNewTour: () => void;
  onEditTour: (tour: Tour) => void;
  onDeleteTour: (tourId: string) => void;
  onResetTours: () => void;
  onOpenAIGenerator: () => void;
  onOpenConsultingModal?: () => void;
  onOpenTourExport?: (tour: Tour) => void;
  onOpenQRCode?: (tour: Tour) => void;
  isOwner?: boolean;
  staticMode?: boolean;
  showFeaturedGuides?: boolean;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  tours,
  onSelectTour,
  onCreateNewTour,
  onEditTour,
  onDeleteTour,
  onResetTours,
  onOpenAIGenerator,
  onOpenConsultingModal,
  onOpenTourExport,
  onOpenQRCode,
  isOwner = false,
  staticMode = false,
  showFeaturedGuides = false,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Extract unique cities
  const uniqueCities = Array.from(new Set(tours.map(t => t.city))).filter(Boolean);

  const villaCity = 'Villa O’Higgins, Aysén';
  const includeVilla = staticMode && !tours.some(t => t.id === 'tour-villa-ohiggins');
  if (includeVilla && !uniqueCities.includes(villaCity)) uniqueCities.push(villaCity);
  const villaQuery = searchQuery.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
  const showVilla = includeVilla && (selectedCity === 'all' || selectedCity === villaCity)
    && ['all', 'nature', 'history'].includes(selectedCategory)
    && 'villaohigginsaysenpatagoniacarreteraaustralbosquememoriafronteraglaciarmoscoemprendimientos'.includes(villaQuery);

  // Filter tours
  const filteredTours = tours.filter(tour => {
    const matchesSearch = 
      tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (tour.tagline && tour.tagline.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCity = selectedCity === 'all' || tour.city.toLowerCase() === selectedCity.toLowerCase();
    const matchesCategory = selectedCategory === 'all' || tour.category === selectedCategory;

    return matchesSearch && matchesCity && matchesCategory;
  });

  const showHighlights = showFeaturedGuides && !searchQuery.trim() && selectedCity === 'all' && selectedCategory === 'all';

  const categories: { id: string; label: string; icon: string }[] = [
    { id: 'all', label: 'Todas las Rutas', icon: '🇨🇱' },
    { id: 'walking', label: 'Cerros & Miradores', icon: '🚶' },
    { id: 'history', label: 'Memoria & Patrimonio', icon: '📜' },
    { id: 'nature', label: 'Bosque & Cordillera', icon: '🏔️' },
    { id: 'monument', label: 'Monumentos de Chile', icon: '🏛️' },
    { id: 'museum', label: 'Museos & Cultura', icon: '🖼️' },
    { id: 'food', label: 'Sabores del Territorio', icon: '🍷' },
  ];

  return (
    <div className="min-h-screen bg-[#F6F1E5] text-slate-900 pb-20 font-sans">
      
      {/* Hero Section - El Viaje Por Chile & Tienda El Viaje Identity */}
      <section className="relative bg-gradient-to-br from-[#14281C] via-[#1D3626] to-[#2E4E37] text-white overflow-hidden py-14 sm:py-20 px-4 sm:px-6 shadow-md border-b border-[#2A4533]">
        {/* Naturalist drawing background */}
        <div className="absolute inset-0">
          <img
            src="/hero/hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#14281C]/95 via-[#1D3626]/85 to-[#2E4E37]/90"></div>
        </div>

        {/* Subtle Map Contour Grid overlay */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#B04E2A_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>
        
        <div className="relative max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B04E2A]/20 text-[#E8A58B] border border-[#B04E2A]/40 text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-sm">
            <Headphones className="w-3.5 h-3.5 text-[#D97A46] animate-pulse" />
            <span>Interpretación del Patrimonio Natural y Cultural • www.interpretaciondelpatrimonio.cl</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight font-['Cormorant_Garamond',Georgia,serif]">
            Recorre el territorio con <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E8A58B] via-[#D97A46] to-[#FBBF24]">El Viaje Por Chile</span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto font-normal leading-relaxed">
            {!showFeaturedGuides && 'Conocer para proteger. '}
            Junto con personas, comunidades y organizaciones, creamos audioguías y rutas para descubrir y cuidar el patrimonio natural y cultural de Chile. Explora juegos, pistas y experiencias interactivas. Usamos la inteligencia artificial con criterio, guiados por las voces, los saberes y la memoria de quienes habitan cada lugar.
          </p>
          {showFeaturedGuides && (
            <p className="text-base sm:text-xl font-extrabold text-[#F6C77B] tracking-wide leading-relaxed">
              Conocer para proteger.
            </p>
          )}

          {/* Quick Actions Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {!staticMode && (
            <button
              onClick={onCreateNewTour}
              className="flex items-center gap-2 px-6 py-3 bg-[#B04E2A] hover:bg-[#9A3F1E] text-white font-bold text-sm rounded-2xl shadow-lg shadow-[#B04E2A]/30 hover:scale-105 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Crear Ruta en Studio</span>
            </button>
            )}

            {!staticMode && (
            <button
              onClick={onOpenAIGenerator}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#D97706] to-[#B04E2A] hover:from-[#B45309] hover:to-[#9A3F1E] text-white font-bold text-sm rounded-2xl shadow-lg shadow-[#D97706]/30 hover:scale-105 active:scale-95 transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>Diseñar Ruta con IA</span>
            </button>
            )}

            {onOpenConsultingModal && (
              <button
                onClick={onOpenConsultingModal}
                className="flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-sm rounded-2xl border border-white/20 backdrop-blur-sm transition-all"
              >
                <Feather className="w-4 h-4 text-[#E8A58B]" />
                <span>Consultoría Patrimonial</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filter & Search Bar Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-7 relative z-20">
        <div className="bg-white rounded-3xl p-4 shadow-xl border border-[#E4D8BF] space-y-4">
          
          {/* Main Search Input */}
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="search"
              aria-label="Buscar rutas por nombre, destino o tema"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nombre, destino o tema"
              className="w-full pl-12 pr-4 py-3.5 bg-[#F6F1E5] border border-[#E4D8BF] rounded-2xl text-base font-semibold text-slate-900 placeholder:text-slate-600 focus:bg-white focus:ring-2 focus:ring-[#B04E2A] focus:outline-none transition-all shadow-inner"
            />
          </div>

          {/* City Chips & Categories */}
          <div className="grid min-w-0 gap-3 pt-1">
            
            {/* Category pills */}
            <div role="group" aria-label="Categorías de rutas" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex min-h-11 min-w-0 items-center gap-2 rounded-xl px-2.5 py-2 text-left text-sm font-bold leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B04E2A] sm:px-3.5 ${cat.id === 'all' ? 'col-span-2' : ''} ${
                    selectedCategory === cat.id
                      ? 'bg-[#B04E2A] text-white shadow-md shadow-[#B04E2A]/20'
                      : 'bg-[#EEE6D3] text-slate-700 hover:bg-[#E4D8BF]'
                  }`}
                >
                  <span aria-hidden="true" className="shrink-0">{cat.icon}</span>
                  <span className="min-w-0 [overflow-wrap:anywhere]">{cat.label}</span>
                </button>
              ))}
            </div>

            {/* City dropdown filter */}
            <div className="grid min-w-0 gap-1.5 sm:flex sm:items-center sm:gap-2">
              <label htmlFor="catalog-destination" className="flex items-center gap-1 text-sm font-bold text-slate-700">
                <MapPin aria-hidden="true" className="w-3.5 h-3.5 text-[#B04E2A]" />
                Destino
              </label>
              <select
                id="catalog-destination"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="min-h-11 w-full min-w-0 rounded-xl border border-[#E4D8BF] bg-[#EEE6D3] px-3 py-2 text-base font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#B04E2A] sm:w-auto sm:max-w-full"
              >
                <option value="all">Todo Chile ({tours.length + Number(includeVilla)} rutas)</option>
                {uniqueCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

          </div>

        </div>
      </section>

      {showHighlights && featuredGuides.map((guide) => {
        const featuredTour = tours.find((tour) => tour.published && tour.id === guide.id);
        if (!featuredTour) return null;

        const titleId = `featured-${guide.id}`;
        return (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6" key={guide.id} aria-labelledby={titleId}>
            <div className="grid overflow-hidden rounded-3xl bg-[#14281C] text-white shadow-lg md:grid-cols-2">
              <figure className="relative m-0 aspect-[2/1] overflow-hidden bg-[#284532] md:aspect-auto">
                <GuideImage
                  src={guide.image}
                  alt={guide.imageAlt}
                  detail
                  className="absolute inset-0 h-full w-full object-cover"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <figcaption className="absolute bottom-2 right-2 rounded-sm bg-black/50 px-1.5 py-0.5 text-[10px] font-normal text-white/90">Imagen mejorada con IA</figcaption>
              </figure>
              <div className="flex flex-col items-start justify-center gap-3 p-6 sm:p-8 lg:p-10">
                <p className="text-xs font-bold uppercase tracking-widest text-[#E8A58B]">Audioguía destacada · Región de Los Lagos</p>
                <h2 id={titleId} className="font-['Cormorant_Garamond',Georgia,serif] text-3xl font-bold leading-tight sm:text-4xl">
                  {featuredTour.title}
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-white/90">
                  {guide.description}
                </p>
                <p className="text-sm font-semibold text-white/90">
                  {featuredTour.stops.length} paradas · {featuredTour.durationMinutes} min · {featuredTour.distanceKm.toLocaleString('es-CL')} km
                </p>
                <button
                  type="button"
                  onClick={() => onSelectTour(featuredTour)}
                  className="mt-1 inline-flex items-center gap-2 rounded-xl bg-[#E8A58B] px-5 py-3 text-sm font-bold text-[#14281C] hover:bg-[#F1BAA5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                  Abrir audioguía de {guide.label}
                </button>
                {guide.alternate && (
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/90">
                    <li>
                      <a className="underline underline-offset-4 hover:text-[#E8A58B]" href={guide.alternate.url} lang="en" hrefLang="en">
                        {guide.alternate.name}
                      </a>
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* Main Tours Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        
        {/* Results Counter & Reset */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold text-[#14281C] font-['Cormorant_Garamond',Georgia,serif]">
              Rutas y Audioguías de Chile
            </h2>
            <span className="bg-[#B04E2A]/10 text-[#B04E2A] border border-[#B04E2A]/20 text-xs font-extrabold px-3 py-0.5 rounded-full">
              {filteredTours.length + Number(showVilla)} rutas en www.interpretaciondelpatrimonio.cl
            </span>
          </div>

          {!staticMode && (
          <button
            onClick={onResetTours}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#B04E2A] transition-colors"
            title="Recargar rutas oficiales de El Viaje Por Chile"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Restaurar Rutas Oficiales</span>
          </button>
          )}
        </div>

        {/* Empty state */}
        {filteredTours.length === 0 && !showVilla ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#E4D8BF] space-y-4 max-w-lg mx-auto shadow-sm">
            <Compass className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">No se encontraron rutas</h3>
            <p className="text-xs text-slate-600">
              Prueba cambiando los términos de búsqueda o genera un nuevo recorrido con el asistente de IA interpretativa.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCity('all');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 bg-[#14281C] hover:bg-[#1D3626] text-white text-xs font-bold rounded-xl transition-colors"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          /* Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {showVilla && (
              <a href="/audioguias/villa-ohiggins/" className="group flex flex-col rounded-3xl overflow-hidden bg-[#123B3C] text-white shadow-sm hover:shadow-xl focus-visible:ring-4 focus-visible:ring-amber-500">
                <div className="relative h-44 overflow-hidden">
                  <img src="/audioguias/villa-ohiggins/paisaje-16.jpg" alt="Villa O’Higgins al anochecer, con las luces del pueblo al pie de las montañas" className="w-full h-full object-cover" />
                  <span className="absolute bottom-0 right-0 bg-black/70 text-white text-[10px] px-2 py-1 rounded-tl-lg">betoscopio · Wikimedia Commons · CC BY-SA 2.0</span>
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <span className="text-xs uppercase tracking-widest font-bold text-[#FCD69A]">Aysén · Carretera Austral</span>
                  <h3 className="text-3xl font-serif my-3">Villa O’Higgins</h3>
                  <p className="text-sm leading-relaxed">Escucha la historia de la frontera, el bosque y los oficios que dan vida al final de la carretera.</p>
                  <p className="text-xs mt-4 mb-6">10 escuchas · 9 min de audio · 26 emprendimientos</p>
                  <span className="mt-auto text-center bg-[#FCD69A] text-[#123B3C] rounded-xl py-3 font-bold group-hover:bg-white">Abrir audioguía y mapa →</span>
                </div>
              </a>
            )}
            {filteredTours.map((tour) => {
              const promotion = showFeaturedGuides ? featuredGuides.find((guide) => guide.id === tour.id) : undefined;
              return (
                <div
                  key={tour.id}
                  className="group bg-white rounded-3xl overflow-hidden border border-[#E4D8BF] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  {/* Card Cover Image */}
                  <div 
                    className="relative h-52 w-full overflow-hidden bg-slate-900 cursor-pointer"
                    onClick={() => onSelectTour(tour)}
                  >
                    <GuideImage
                      src={promotion?.image ?? tour.coverImage}
                      alt={promotion?.imageAlt ?? tour.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = FALLBACK_COVER; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14281C]/90 via-transparent to-black/20" />
                    
                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="bg-white/95 backdrop-blur-md text-[#14281C] text-[11px] font-extrabold px-3 py-1 rounded-full shadow capitalize">
                          {tour.category === 'nature' ? 'Naturaleza' : tour.category === 'walking' ? 'Cerros & Miradores' : tour.category === 'history' ? 'Patrimonio' : tour.category}
                        </span>
                        {tour.cmsTourId && (
                          <span className="bg-[#14281C]/90 backdrop-blur-md text-[#E8A58B] text-[10px] font-mono font-bold px-2 py-1 rounded-full shadow border border-[#B04E2A]/50 flex items-center gap-1">
                            <Radio className="w-2.5 h-2.5 animate-pulse text-[#B04E2A]" />
                            <span>#{tour.cmsTourId}</span>
                          </span>
                        )}
                      </div>
                      
                      {tour.rating > 0 && <span className="bg-[#14281C]/90 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        {tour.rating.toFixed(1)}
                      </span>}
                    </div>

                    {/* Bottom overlay: City & Stops count */}
                    <div className="absolute bottom-3 left-3 right-3 text-white flex items-center justify-between text-xs">
                      <span className="font-bold flex items-center gap-1 drop-shadow">
                        <MapPin className="w-3.5 h-3.5 text-[#E8A58B]" />
                        {tour.city}, {tour.country}
                      </span>

                      <span className="bg-[#B04E2A] text-white font-bold px-2.5 py-0.5 rounded-full text-[11px] flex items-center gap-1 shadow">
                        <Layers className="w-3 h-3" />
                        {tour.stops.length} paradas
                      </span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 
                        onClick={() => onSelectTour(tour)}
                        className="font-bold text-base sm:text-lg text-[#14281C] group-hover:text-[#B04E2A] transition-colors line-clamp-2 cursor-pointer leading-snug font-['Cormorant_Garamond',Georgia,serif]"
                      >
                        {tour.title}
                      </h3>
                      {promotion && <p className="text-[10px] font-normal text-slate-600">Imagen mejorada con IA</p>}
                      
                      {tour.tagline && (
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {tour.tagline}
                        </p>
                      )}
                    </div>

                    {/* Metrics Bar */}
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-600 pt-2 border-t border-[#E4D8BF]">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#B04E2A]" />
                        {tour.durationMinutes} min
                      </span>
                      <span className="flex items-center gap-1">
                        <Navigation className="w-3.5 h-3.5 text-[#1D3626]" />
                        {tour.distanceKm > 0 ? `${tour.distanceKm} km` : 'Por tramos'}
                      </span>
                      <span className="text-slate-500 capitalize">
                        {tour.difficulty === 'easy' ? 'Fácil' : tour.difficulty === 'moderate' ? 'Moderada' : 'Exigente'}
                      </span>
                    </div>

                    {/* Author & Action buttons */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src={tour.author?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'}
                          alt={tour.author?.name}
                          className="w-7 h-7 rounded-full object-cover border border-[#CDBA95] flex-shrink-0"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                        <span className="text-xs font-bold text-slate-700 truncate">
                          {tour.author?.name || 'Tienda El Viaje'}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        {onOpenTourExport && (
                          <button
                            onClick={() => onOpenTourExport(tour)}
                            className="p-2 rounded-xl bg-white hover:bg-[#B04E2A]/10 text-slate-700 hover:text-[#B04E2A] border border-[#E4D8BF] transition-colors cursor-pointer"
                            title="Descargar Formatos de Ruta (GPX, KML, Itinerario PDF)"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {onOpenQRCode && (
                          <button
                            onClick={() => onOpenQRCode(tour)}
                            className="p-2 rounded-xl bg-white hover:bg-[#B04E2A]/10 text-slate-700 hover:text-[#B04E2A] border border-[#E4D8BF] transition-colors cursor-pointer"
                            title="Generar Código QR de la Ruta"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {!staticMode && (
                        <button
                          onClick={() => onEditTour(tour)}
                          className="p-2 rounded-xl bg-[#EEE6D3] hover:bg-[#E4D8BF] text-slate-700 transition-colors"
                          title="Editar en Studio"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        )}

                        {!staticMode && (
                        <button
                          onClick={() => onDeleteTour(tour.id)}
                          className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Eliminar tour"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        )}

                        <button
                          onClick={() => onSelectTour(tour)}
                          className="flex items-center gap-1 px-3.5 py-2 bg-[#B04E2A] hover:bg-[#9A3F1E] text-white rounded-xl text-xs font-bold shadow-md shadow-[#B04E2A]/20 transition-all"
                        >
                          <span>Explorar</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </section>

      {/* Tienda Oficial & Mapas Tourmaps - Publicidad con autorización de uso */}
      <ShopSection />

    </div>
  );
};
