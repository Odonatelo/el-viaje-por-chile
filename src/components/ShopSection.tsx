import React, { useState } from 'react';
import {
  ShoppingBag,
  Map as MapIcon,
  ExternalLink,
  ShieldCheck,
  ShoppingCart,
  Store,
  Compass,
  BookOpen,
} from 'lucide-react';
import {
  shopProducts,
  tourmapProjects,
  SHOP_WEBSITE,
  SHOP_CATALOG_CHECKED,
  TOURMAPS_WEBSITE,
  TOURMAPS_STORE,
  ShopProduct,
  TourMapProject,
} from '../data/shopCatalog';

const PRODUCTS_PER_PAGE = 16;

// Los lanzamientos destacados en la portada actual de la tienda tienen prioridad
// en la vitrina de Explorar, sin alterar el orden de recomendaciones por ruta.
const featuredSlugs = [
  'guia-desplegable-valle-del-maipo-terroir-de-chile',
  'hojas-nativas-de-chile-guia-de-bolsillo-estilo-pantonera-el-viaje',
  'guia-de-campo-hongos-de-chile-volumen-iii',
  'gorro-jockey-con-fauna-chilena-colocolo-y-loica-quickdry-upf-50',
  'gorro-de-ala-ancha-con-fauna-chilena-talla-55-cm-personalizable',
  'panuelo-picaflor-de-arica-identidad-local-diseno-exclusivo-67-x-67-cm',
  'panuelo-loica-identidad-local-en-tela-argel-diseno-exclusivo-67-x-67-cm',
  'hojas-nativas-de-chile-desplegable-ilustrado-de-30-especies-primera-edicion',
];
const featuredRank = new Map(featuredSlugs.map((slug, index) => [slug, index]));
const rank = (product: ShopProduct) => featuredRank.get(product.url.split('/').pop() || '') ?? featuredSlugs.length;
const orderedShopProducts = [...shopProducts].sort((a, b) => rank(a) - rank(b));
const normalizeSearch = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es-CL');

export const ShopSection: React.FC = () => {
  const [tab, setTab] = useState<'products' | 'maps'>('products');
  const [productQuery, setProductQuery] = useState('');
  const [productLimit, setProductLimit] = useState(PRODUCTS_PER_PAGE);
  const words = normalizeSearch(productQuery).trim().split(/\s+/).filter(Boolean);
  const filteredProducts = orderedShopProducts.filter(product => {
    const searchText = normalizeSearch([product.name, product.brand, product.tag || '', ...product.zones].join(' '));
    return words.every(word => searchText.includes(word));
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
      <div className="bg-white rounded-3xl border border-[#E4D8BF] shadow-sm overflow-hidden">
        
        {/* Section Header */}
        <div className="bg-gradient-to-r from-[#14281C] via-[#223F2C] to-[#2E4E37] text-white px-4 sm:px-7 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#E8A58B] border border-[#B04E2A]/40 text-[11px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Publicidad Oficial · Imágenes con Autorización de Uso</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-['Cormorant_Garamond',Georgia,serif]">
              Tienda El Viaje &amp; Tourmaps® · Llévate el territorio contigo
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Guías de campo, mapas desplegables e ilustraciones interpretativas relacionadas con cada
              ruta de www.elviaje.cl. Despachos a todo Chile.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={SHOP_WEBSITE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold border border-white/20 transition-colors"
            >
              <Store className="w-3.5 h-3.5 text-[#E8A58B]" />
              <span>tiendaelviaje.cl</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={TOURMAPS_WEBSITE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold border border-white/20 transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-amber-300" />
              <span>tourmaps.cl</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 px-4 sm:px-7 pt-5 pb-2 border-b border-[#E4D8BF] bg-[#F6F1E5]/60">
          <button
            onClick={() => setTab('products')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'products'
                ? 'bg-[#B04E2A] text-white shadow-md shadow-[#B04E2A]/20'
                : 'bg-white text-slate-700 border border-[#E4D8BF] hover:bg-[#EEE6D3]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Productos Tienda El Viaje ({shopProducts.length})</span>
          </button>
          <button
            onClick={() => setTab('maps')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'maps'
                ? 'bg-[#2F5238] text-white shadow-md shadow-[#2F5238]/20'
                : 'bg-white text-slate-700 border border-[#E4D8BF] hover:bg-[#EEE6D3]'
            }`}
          >
            <MapIcon className="w-4 h-4" />
            <span>Mapas &amp; Imágenes Tourmaps ({tourmapProjects.length})</span>
          </button>
        </div>

        {/* Content */}
        {tab === 'products' ? (
          <div className="p-4 sm:p-6">
            <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="w-full sm:max-w-sm">
                <label htmlFor="shop-product-search" className="block text-xs font-bold text-[#2F5238] mb-1.5">Buscar en los productos de Tienda El Viaje</label>
                <input
                  id="shop-product-search"
                  type="search"
                  value={productQuery}
                  onChange={(event) => { setProductQuery(event.target.value); setProductLimit(PRODUCTS_PER_PAGE); }}
                  placeholder="Ej. hojas nativas, mapa, hongos..."
                  className="w-full rounded-xl border border-[#E4D8BF] bg-[#FFFCF6] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#B04E2A]/40"
                />
              </div>
              <p className="text-xs text-slate-600" aria-live="polite">
                {filteredProducts.length ? `Mostrando ${Math.min(productLimit, filteredProducts.length)} de ${filteredProducts.length} productos` : 'No hay productos para esta búsqueda'}
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredProducts.slice(0, productLimit).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div className="py-8 text-center text-sm text-slate-600">
                <p>Prueba con otro nombre, tema o zona de Chile.</p>
                <button type="button" onClick={() => { setProductQuery(''); setProductLimit(PRODUCTS_PER_PAGE); }} className="mt-3 text-[#B04E2A] font-bold underline">Ver todos los productos</button>
              </div>
            )}
            {productLimit < filteredProducts.length && (
              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={() => setProductLimit(limit => limit + PRODUCTS_PER_PAGE)}
                  className="rounded-xl border border-[#B04E2A] px-5 py-2.5 text-sm font-bold text-[#B04E2A] hover:bg-[#B04E2A]/10 transition-colors"
                >
                  Mostrar {Math.min(PRODUCTS_PER_PAGE, filteredProducts.length - productLimit)} productos más
                </button>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-[#E4D8BF] flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-[11px] text-slate-500">
                Precios en CLP consultados el {SHOP_CATALOG_CHECKED}. Valor final y disponibilidad en tiendaelviaje.cl. · Despachos a todo Chile.
              </p>
              <a
                href={SHOP_WEBSITE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#B04E2A] hover:bg-[#9A3F1E] text-white rounded-xl text-xs font-bold shadow-md shadow-[#B04E2A]/20 transition-all"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Ver tienda completa</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ) : (
          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tourmapProjects.map((project) => (
                <MapProjectCard key={project.id} project={project} />
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-[#E4D8BF] flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-[11px] text-slate-500 max-w-xl leading-relaxed">
                Tourmaps® Chile · Diseño y Marketing Turístico: mapas ilustrados que revelan la
                identidad, el patrimonio y las historias de cada lugar. «Conectamos personas con territorios».
              </p>
              <a
                href={TOURMAPS_STORE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#2F5238] hover:bg-[#24432C] text-white rounded-xl text-xs font-bold shadow-md shadow-[#2F5238]/20 transition-all"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Ir a tienda tourmapschile.com</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}

        {/* Authorization note */}
        <div className="px-4 sm:px-7 py-3 bg-[#F6F1E5] border-t border-[#E4D8BF] text-[11px] text-slate-500 flex flex-wrap items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#B04E2A]" />
          <span>
            Fotos y mapas publicados con autorización de uso de <strong>Tienda El Viaje</strong> © y{' '}
            <strong>Tourmaps® Chile</strong> para la promoción de www.elviaje.cl.
          </span>
        </div>
      </div>
    </section>
  );
};

const ProductCard: React.FC<{ product: ShopProduct }> = ({ product }) => (
  <a
    href={product.url}
    target="_blank"
    rel="noopener noreferrer"
    className="group bg-white rounded-2xl border border-[#E4D8BF] overflow-hidden hover:shadow-xl hover:border-[#B04E2A]/50 hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
  >
    <div className="relative h-40 sm:h-44 bg-[#F6F1E5] overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className="w-full h-full object-cover opacity-95 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
      />
      {product.tag && (
        <span className="absolute top-2 left-2 bg-[#14281C]/90 backdrop-blur-md text-[#E8A58B] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#B04E2A]/40">
          {product.tag}
        </span>
      )}
      <span className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#14281C]/80 to-transparent h-10" />
    </div>
    <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
      <div>
        {product.brand && (
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#B04E2A]">{product.brand}</p>
        )}
        <h4 className="font-bold text-sm text-[#14281C] leading-snug line-clamp-2 group-hover:text-[#B04E2A] transition-colors font-['Cormorant_Garamond',Georgia,serif]">
          {product.name}
        </h4>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col">
          {product.oldPrice && <span className="text-[10px] text-slate-500 line-through" aria-label={`Precio anterior ${product.oldPrice}`}>{product.oldPrice}</span>}
          <span className="text-sm font-extrabold text-[#2F5238]">{product.price}</span>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#B04E2A] bg-[#B04E2A]/10 px-2 py-1 rounded-lg">
          Ver en tienda
          <ExternalLink className="w-3 h-3" />
        </span>
      </div>
    </div>
  </a>
);

const MapProjectCard: React.FC<{ project: TourMapProject }> = ({ project }) => (
  <a
    href={project.url}
    target="_blank"
    rel="noopener noreferrer"
    className="group bg-[#14281C] rounded-2xl overflow-hidden border border-[#2A4533] hover:border-[#B04E2A]/60 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
  >
    <div className="relative h-44 overflow-hidden bg-slate-900">
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
      />
      {project.badge && (
        <span className="absolute top-2 left-2 bg-[#B04E2A]/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          {project.badge}
        </span>
      )}
      <span className="absolute top-2 right-2 bg-[#14281C]/90 backdrop-blur-md border border-white/10 text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full tracking-wide">
        TOURMAPS®
      </span>
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#14281C] to-transparent h-12" />
    </div>
    <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
      <div>
        <h4 className="font-bold text-sm text-white leading-snug font-['Cormorant_Garamond',Georgia,serif]">
          {project.title}
        </h4>
        <p className="text-[11px] text-slate-400 leading-snug mt-0.5">{project.subtitle}</p>
      </div>
      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#E8A58B] bg-[#B04E2A]/10 border border-[#B04E2A]/30 px-2 py-1 rounded-lg w-fit">
        <MapIcon className="w-3 h-3" />
        Ver proyecto
        <ExternalLink className="w-3 h-3" />
      </span>
    </div>
  </a>
);

// Mini strip de libros y mapas recomendados para el detalle de cada ruta
export const RelatedShopStrip: React.FC<{ tourId: string }> = ({ tourId }) => {
  const picks: ShopProduct[] = shopProducts
    .filter((p) => p.tourRefs.includes(tourId))
    .slice(0, 3);

  const hasAny = picks.length > 0;

  if (!hasAny) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
      <div className="bg-white rounded-3xl border border-[#E4D8BF] shadow-sm overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-[#E4D8BF] bg-[#F6F1E5]/70 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#B04E2A]" />
            <h3 className="font-bold text-sm text-[#14281C] font-['Cormorant_Garamond',Georgia,serif]">
              Para profundizar esta ruta
            </h3>
          </div>
          <a
            href={SHOP_WEBSITE}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#B04E2A] hover:text-[#9A3F1E] inline-flex items-center gap-1"
          >
            Ver todo en tiendaelviaje.cl
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="p-4 sm:p-6 flex gap-4 overflow-x-auto snap-x pb-2">
          {picks.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};