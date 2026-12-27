import data from './atacama-10-atractivos.json';
import type { TourStop } from '../types';

export const atacamaStops: TourStop[] = data.stops.map(s => ({
  ...s,
  atacamaLocation: s.location,
  category: s.category === 'archaeology' ? 'history' : s.category as TourStop['category'],
  triggerRadiusMeters: s.location.activationRadiusMeters,
  audio: { ...s.audio, type: 'ai_generated' as const },
  images: s.images.length ? s.images : [{
    id: 'lepaige-ilustracion', url: '/atacama-museo.svg',
    caption: 'Ilustración de cerámica · Museo Le Paige', isPrimary: true,
  }],
  ...(s.order === 10 && { game: {
    src: '/juego-atacama-geologia-arqueologia.html?embed=1',
    title: 'Dos huellas del tiempo', ctaLabel: 'Jugar al finalizar la ruta',
  }}),
}));
