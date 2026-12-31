import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { TourStop } from '../types';
import type { NearbyAttraction } from '../data/nearbyAttraction';
import { TRIPADVISOR_CHECKED, type TripadvisorAttraction } from '../data/llanquihueTripadvisor';
import { CHILOE_FOGONES_ID, chiloeRouteNames, partnerMapUrl, type ChiloePartner } from '../data/chiloePartners';

interface TourMapProps {
  stops: TourStop[];
  activeStopId?: string;
  onSelectStop?: (stop: TourStop) => void;
  isEditable?: boolean;
  onAddStopLocation?: (location: { lat: number; lng: number }) => void;
  onUpdateStopLocation?: (stopId: string, location: { lat: number; lng: number }) => void;
  center?: [number, number];
  zoom?: number;
  userLocation?: { lat: number; lng: number } | null;
  className?: string;
  showRadius?: boolean;
  nearbyAttractions?: NearbyAttraction[];
  communityPlaces?: ChiloePartner[];
  tripadvisorPlaces?: TripadvisorAttraction[];
}

export const TourMap: React.FC<TourMapProps> = ({
  stops,
  activeStopId,
  onSelectStop,
  isEditable = false,
  onAddStopLocation,
  onUpdateStopLocation,
  center,
  zoom = 15,
  userLocation,
  className = 'h-96 w-full',
  showRadius = true,
  nearbyAttractions,
  communityPlaces,
  tripadvisorPlaces,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [id: string]: L.Marker }>({});
  const circlesRef = useRef<{ [id: string]: L.Circle }>({});
  const userMarkerRef = useRef<L.Marker | null>(null);
  const [showAttractions, setShowAttractions] = useState(false);
  const attractionMarkers = useRef(new Map<string, L.Marker>());
  const communityMarkers = useRef(new Map<number, L.Marker>());
  const [showTripadvisor, setShowTripadvisor] = useState(!!tripadvisorPlaces?.length);
  const tripadvisorMarkers = useRef(new Map<string, L.Marker>());
  useEffect(() => setShowTripadvisor(!!tripadvisorPlaces?.length), [tripadvisorPlaces]);


  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const defaultCenter = center || (stops.length > 0 ? [stops[0].location.lat, stops[0].location.lng] : [40.4168, -3.7038]);
      
      const map = L.map(mapContainerRef.current, {
        center: defaultCenter,
        zoom: zoom,
        zoomControl: false,
      });

      // Add OpenStreetMap standard tiles (no API key required)
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      // Add zoom control in bottom right
      L.control.zoom({ position: 'bottomright' }).addTo(map);

      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    // Handle map click in edit mode
    const handleMapClick = (e: L.LeafletMouseEvent) => {
      if (isEditable && onAddStopLocation) {
        onAddStopLocation({ lat: e.latlng.lat, lng: e.latlng.lng });
      }
    };

    map.on('click', handleMapClick);

    // Invalidate size on container resize
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    if (mapContainerRef.current) {
      resizeObserver.observe(mapContainerRef.current);
    }

    return () => {
      map.off('click', handleMapClick);
      resizeObserver.disconnect();
    };
  }, [isEditable, onAddStopLocation]);

  // Update center if explicitly passed and no user interaction
  useEffect(() => {
    if (mapInstanceRef.current && center) {
      mapInstanceRef.current.setView(center, zoom, { animate: true });
    }
  }, [center, zoom]);

  // Render & Update Markers and Polyline
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clean old markers & circles
    Object.values(markersRef.current).forEach((m: L.Marker) => m?.remove());
    Object.values(circlesRef.current).forEach((c: L.Circle) => c?.remove());
    markersRef.current = {};
    circlesRef.current = {};

    const latLngs: L.LatLngExpression[] = [];

    // Create markers for each stop
    stops.forEach((stop, index) => {
      const isSelected = stop.id === activeStopId;
      const orderNumber = stop.order || index + 1;

      // Custom HTML Pin icon
      const pinHtml = `
        <div class="group relative flex items-center justify-center cursor-pointer transition-transform duration-200 ${isSelected ? 'scale-125 z-50' : 'hover:scale-110 z-10'}">
          <div class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-xl transition-all ${
            isSelected 
              ? 'bg-rose-600 text-white ring-4 ring-rose-300 ring-opacity-70 animate-bounce-short' 
              : 'bg-indigo-700 text-white hover:bg-rose-500 border-2 border-white'
          }">
            <span>${orderNumber}</span>
          </div>
          <div class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45"></div>
          ${isSelected ? '<div class="absolute -inset-2 rounded-full border-2 border-rose-500 animate-ping opacity-40"></div>' : ''}
        </div>
      `;

      const customIcon = L.divIcon({
        html: pinHtml,
        className: 'custom-tour-pin',
        iconSize: [40, 40],
        iconAnchor: [20, 38],
        popupAnchor: [0, -36],
      });

      const marker = L.marker([stop.location.lat, stop.location.lng], {
        icon: customIcon,
        draggable: isEditable,
      }).addTo(map);

      // Popup with mini preview
      const popupContent = `
        <div class="p-1 max-w-[200px]">
          <div class="font-bold text-sm text-slate-900 leading-tight">${orderNumber}. ${stop.title}</div>
          ${stop.subtitle ? `<div class="text-xs text-slate-500 mt-0.5">${stop.subtitle}</div>` : ''}
          <div class="text-xs text-rose-600 font-semibold mt-1 flex items-center gap-1">
            <span>⏱️ ${stop.estimatedStayMinutes || 15} min</span>
            ${stop.audio ? '<span>• 🎧 Audio</span>' : ''}
          </div>
        </div>
      `;
      marker.bindPopup(popupContent);

      marker.on('click', () => {
        if (onSelectStop) {
          onSelectStop(stop);
        }
      });

      if (isEditable && onUpdateStopLocation) {
        marker.on('dragend', (e) => {
          const newPos = (e.target as L.Marker).getLatLng();
          onUpdateStopLocation(stop.id, { lat: newPos.lat, lng: newPos.lng });
        });
      }

      markersRef.current[stop.id] = marker;
      latLngs.push([stop.location.lat, stop.location.lng]);

      // Radius trigger circle
      if (showRadius && stop.triggerRadiusMeters) {
        const circle = L.circle([stop.location.lat, stop.location.lng], {
          radius: stop.triggerRadiusMeters,
          color: isSelected ? '#e11d48' : '#6366f1',
          fillColor: isSelected ? '#fb7185' : '#818cf8',
          fillOpacity: isSelected ? 0.25 : 0.1,
          weight: isSelected ? 2 : 1,
          dashArray: '4, 4',
        }).addTo(map);
        circlesRef.current[stop.id] = circle;
      }
    });

    // Auto-fit bounds if first load or multiple stops
    if (stops.length > 0 && !center) {
      const bounds = L.latLngBounds(latLngs);
      for (const place of communityPlaces ?? []) {
        if (place.position) bounds.extend([place.position[0], place.position[1]]);
      }
      if (showTripadvisor) for (const place of tripadvisorPlaces ?? []) bounds.extend([place.lat, place.lng]);
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 16 });
    }
  }, [stops, activeStopId, isEditable, showRadius, onSelectStop, onUpdateStopLocation, center, communityPlaces, tripadvisorPlaces, showTripadvisor]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !communityPlaces?.length) return;
    const layer = L.layerGroup().addTo(map);
    const markers = new Map<number, L.Marker>();
    const icon = L.divIcon({
      className: 'chiloe-community-marker',
      html: '<span aria-hidden="true" class="grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-[#A54C18] text-[10px] text-white shadow">◆</span>',
      iconSize: [20, 20],
      popupAnchor: [0, -11],
    });
    for (const place of communityPlaces) {
      if (!place.position) continue;
      const popup = document.createElement('div');
      const name = document.createElement('strong');
      name.textContent = place.name;
      const locality = document.createElement('div');
      locality.textContent = place.sector === place.commune ? place.sector : place.sector + ', ' + place.commune;
      const contact = document.createElement('div');
      contact.className = 'my-1';
      if (place.contact) {
        const name = document.createElement('div');
        name.textContent = 'Contacto: ' + place.contact;
        contact.append(name);
      }
      if (place.phone) {
        const phone = document.createElement('div');
        phone.textContent = 'Teléfono: ' + place.phone;
        contact.append(phone);
      }
      const stopLink = document.createElement('a');
      stopLink.href = '/tour/' + CHILOE_FOGONES_ID + '/' + place.stop;
      stopLink.textContent = 'Ver parada asociada';
      const directions = document.createElement('a');
      directions.className = 'block';
      directions.href = partnerMapUrl(place)!;
      directions.textContent = 'Abrir ubicación en Google Maps';
      directions.target = '_blank';
      directions.rel = 'noopener noreferrer';
      popup.append(name, locality, contact, stopLink, directions);
      const marker = L.marker([place.position[0], place.position[1]], {
        icon, title: place.name, alt: place.name, zIndexOffset: -100,
      }).bindPopup(popup).addTo(layer);
      markers.set(place.id, marker);
    }
    communityMarkers.current = markers;
    return () => {
      layer.remove();
      communityMarkers.current = new Map();
    };
  }, [communityPlaces]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!showAttractions || !nearbyAttractions?.length || !map) return;

    const icon = L.divIcon({
      html: '<span aria-hidden="true" class="grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-[#086B72] text-sm font-bold text-white shadow-md">◆</span>',
      className: 'nearby-attraction-marker',
      iconSize: [24, 24],
      popupAnchor: [0, -14],
    });
    const markers = new Map<string, L.Marker>();
    const layer = L.layerGroup().addTo(map);
    for (const place of nearbyAttractions) {
      const popup = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = place.name;
      const category = document.createElement('div');
      category.textContent = place.category;
      category.className = 'text-xs text-slate-600';
      const link = document.createElement('a');
      link.href = 'https://www.openstreetmap.org/' + place.id;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Ver en OpenStreetMap';
      popup.append(title, category, link);
      const marker = L.marker([place.lat, place.lng], {
        icon, title: place.name, alt: place.name, zIndexOffset: -100,
      }).bindPopup(popup).addTo(layer);
      markers.set(place.id, marker);
    }
    attractionMarkers.current = markers;
    return () => {
      layer.remove();
      attractionMarkers.current = new Map();
    };
  }, [nearbyAttractions, showAttractions]);

  // Independent editorial attraction layer, enabled only when a tour supplies the data.
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !showTripadvisor || !tripadvisorPlaces?.length) return;
    const layer = L.layerGroup().addTo(map);
    const markers = new Map<string, L.Marker>();
    const icon = L.divIcon({
      html: '<span aria-hidden="true" class="grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-[#11734B] text-base font-bold text-white shadow-md">★</span>',
      className: 'tripadvisor-attraction-marker',
      iconSize: [28, 28],
      iconAnchor: [-20, 14],
      popupAnchor: [34, -15],
    });
    const ratingFormat = new Intl.NumberFormat('es-CL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const countFormat = new Intl.NumberFormat('es-CL');
    for (const place of tripadvisorPlaces) {
      const popup = document.createElement('div');
      popup.className = 'space-y-2 text-sm leading-snug text-slate-800';
      const title = document.createElement('strong');
      title.className = 'block text-base text-[#153B32]';
      title.textContent = place.name;
      const context = document.createElement('div');
      context.className = 'text-xs text-slate-600';
      context.textContent = place.locality + ' · ' + place.category;
      const rating = document.createElement('div');
      rating.className = 'rounded-lg bg-[#EAF4ED] px-2 py-2 font-bold text-[#126541]';
      rating.textContent = '★ ' + ratingFormat.format(place.rating) + '/5 · ' + countFormat.format(place.reviewCount) + ' opiniones en Tripadvisor';
      const label = document.createElement('div');
      label.className = 'text-xs font-bold uppercase tracking-wide text-[#126541]';
      label.textContent = 'Reseña de 5/5 más reciente destacada en la ficha';
      const byline = document.createElement('div');
      byline.className = 'text-xs text-slate-600';
      byline.textContent = '★★★★★ · ' + place.reviewer + ' · Visita: ' + place.visitDate;
      const review = document.createElement('div');
      review.textContent = 'Resumen: ' + place.summary;
      const source = document.createElement('div');
      source.className = 'text-xs text-slate-600';
      source.textContent = 'Consulta: ' + TRIPADVISOR_CHECKED + '. Selección editorial, no actualizada en tiempo real.';
      const link = document.createElement('a');
      link.className = 'block font-bold underline underline-offset-2';
      link.href = place.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Leer opiniones en Tripadvisor ↗';
      popup.append(title, context, rating, label, byline, review, source, link);
      const marker = L.marker([place.lat, place.lng], {
        icon, title: place.name + ' · Tripadvisor', alt: place.name + ' · Tripadvisor', zIndexOffset: 10,
      }).bindPopup(popup, { maxWidth: 290, minWidth: 220, maxHeight: 310, autoPanPaddingTopLeft: [12, 95] }).addTo(layer);
      markers.set(place.id, marker);
    }
    tripadvisorMarkers.current = markers;
    return () => {
      layer.remove();
      tripadvisorMarkers.current = new Map();
    };
  }, [tripadvisorPlaces, showTripadvisor]);

  // User location marker (GPS or Walk Simulation)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (userMarkerRef.current) {
      userMarkerRef.current.remove();
      userMarkerRef.current = null;
    }

    if (userLocation) {
      const userHtml = `
        <div class="relative flex items-center justify-center">
          <div class="w-5 h-5 bg-blue-600 border-2 border-white rounded-full shadow-lg z-20"></div>
          <div class="absolute w-10 h-10 bg-blue-500 rounded-full animate-ping opacity-50 z-10"></div>
        </div>
      `;
      const userIcon = L.divIcon({
        html: userHtml,
        className: 'user-gps-marker',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      userMarkerRef.current = L.marker([userLocation.lat, userLocation.lng], {
        icon: userIcon,
        zIndexOffset: 1000,
      }).addTo(map);
    }
  }, [userLocation]);

  return (
    <div className="relative isolate z-0 w-full h-full rounded-2xl overflow-hidden shadow-inner border border-slate-200 bg-slate-100">
      <div ref={mapContainerRef} className={className} id="tour-interactive-map" />
      {!!tripadvisorPlaces?.length && (
        <div className="absolute left-3 top-3 z-[500] max-w-[calc(100%-2rem)] rounded-xl border border-slate-200 bg-white p-2 text-xs text-slate-900 shadow">
          <button
            type="button"
            aria-pressed={showTripadvisor}
            onClick={() => setShowTripadvisor((visible) => !visible)}
            className="flex min-h-9 items-center gap-2 rounded-lg px-2 font-bold hover:bg-[#EAF4ED] focus-visible:outline-2 focus-visible:outline-[#11734B]"
          >
            <span aria-hidden="true" className="text-[#11734B]">★</span>
            Atractivos Tripadvisor
            <span className="font-normal text-slate-600">{showTripadvisor ? 'Ocultar' : 'Mostrar'}</span>
          </button>
          {showTripadvisor && (
            <div className="grid gap-1 px-1 pb-1">
              <select
                aria-label="Elegir atractivo de Tripadvisor"
                value=""
                onChange={(event) => {
                  const marker = tripadvisorMarkers.current.get(event.target.value);
                  const map = mapInstanceRef.current;
                  if (marker && map) {
                    map.setView(marker.getLatLng(), Math.max(map.getZoom(), 14), { animate: false });
                    marker.openPopup();
                  }
                }}
                className="w-full min-w-0 max-w-64 rounded border border-slate-400 bg-white px-2 py-2 text-sm"
              >
                <option value="">Ver {tripadvisorPlaces.length} atractivos</option>
                {tripadvisorPlaces.map((place) => <option key={place.id} value={place.id}>{place.name}</option>)}
              </select>
            </div>
          )}
        </div>
      )}
      {!!communityPlaces?.length && (
        <label className="absolute left-3 top-3 z-[500] grid max-w-[calc(100%-2rem)] gap-1 rounded-xl border border-slate-200 bg-white p-2 text-xs font-bold text-slate-900 shadow">
          <span><span aria-hidden="true" className="text-[#A54C18]">◆</span> Emprendimientos locales</span>
          <select
            value=""
            onChange={(event) => {
              const marker = communityMarkers.current.get(Number(event.target.value));
              if (marker) {
                mapInstanceRef.current?.setView(marker.getLatLng(), 13);
                marker.openPopup();
              }
            }}
              className="w-full min-w-0 max-w-64 rounded border border-slate-400 bg-white px-2 py-2 text-sm"
          >
            <option value="">Elegir ubicación</option>
              {Object.entries(chiloeRouteNames).map(([route, label]) => (
                <optgroup key={route} label={label}>
                  {communityPlaces.filter((place) => place.route === route && place.position).map((place) => (
                    <option key={place.id} value={place.id}>{place.name} · {place.sector}</option>
                  ))}
                </optgroup>
            ))}
          </select>
        </label>
      )}
      {!!nearbyAttractions?.length && (
        <div className="absolute top-3 left-3 z-[500] max-w-[calc(100%-2rem)] rounded-xl border border-slate-200 bg-white p-2 text-xs text-slate-900 shadow">
          <button
            type="button"
            aria-pressed={showAttractions}
            onClick={() => {
              setShowAttractions(!showAttractions);
              const map = mapInstanceRef.current;
              if (!showAttractions && map) {
                const bounds = L.latLngBounds(stops.map(({ location }) => L.latLng(location.lat, location.lng)));
                for (const place of nearbyAttractions) bounds.extend([place.lat, place.lng]);
                map.fitBounds(bounds, { padding: [40, 40], maxZoom: 16 });
              }
            }}
            className="flex min-h-10 items-center gap-2 rounded-lg px-2 font-bold hover:bg-[#E4F1F1] focus-visible:outline-2 focus-visible:outline-[#086B72]"
          >
            <span aria-hidden="true" className="text-[#086B72]">◆</span>
            Atractivos cercanos
          </button>
          {showAttractions && (
            <div className="mt-1 flex flex-col items-start gap-1 px-2 pb-1">
              <select
                aria-label="Elegir atractivo cercano"
                value=""
                onChange={(event) => attractionMarkers.current.get(event.target.value)?.openPopup()}
                className="max-w-full rounded border border-slate-400 bg-white px-2 py-2 text-base"
              >
                <option value="">Ver {nearbyAttractions.length} atractivos</option>
                {nearbyAttractions.map((place) => <option key={place.id} value={place.id}>{place.name}</option>)}
              </select>
              <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">
                © Colaboradores de OpenStreetMap
              </a>
            </div>
          )}
        </div>
      )}
      {isEditable && (
        <div className="absolute top-3 left-3 z-[400] bg-slate-900/85 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-lg shadow flex items-center gap-2 border border-slate-700">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Modo Edición: Haz clic en el mapa para añadir parada o arrastra pines para mover</span>
        </div>
      )}
    </div>
  );
};
