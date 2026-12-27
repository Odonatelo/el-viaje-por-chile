export type TourCategory = 
  | 'monument' 
  | 'history' 
  | 'nature' 
  | 'museum' 
  | 'food' 
  | 'art' 
  | 'walking'
  | 'secrets';

export type StopCategory = 
  | 'monument'
  | 'museum'
  | 'church'
  | 'plaza'
  | 'viewpoint'
  | 'nature'
  | 'gastronomy'
  | 'history'
  | 'art'
  | 'secret';

export interface SocialLinks {
  instagram?: string;
  youtube?: string;
  facebook?: string;
  twitter?: string;
  tiktok?: string;
  website?: string;
  spotify?: string;
}

export interface TourDocument {
  id: string;
  name: string;
  type: 'pdf' | 'brochure' | 'guide' | 'doc' | 'archive' | 'sheet';
  url: string;
  size?: string;
  description?: string;
}

export interface StopImage {
  id: string;
  url: string;
  caption?: string;
  author?: string;
  isPrimary?: boolean;
}

export interface StopAudio {
  type: 'ai_generated' | 'uploaded_mp3' | 'recorded' | 'external_url';
  url?: string;
  durationSeconds?: number;
  voiceName?: string;
  aiPromptUsed?: string;
  soundscape?: { url: string; creditUrl: string };
  transcript?: string;
  transcriptHighlights?: string[];
  fileSize?: string;
}

export interface StopBiodiversityOptions {
  enabledByDefault?: boolean;
  radiusKm?: number;
  iconicTaxa?: string;
}

export interface StopGame {
  /** URL del juego (idealmente relativa al dominio, ej. '/juego-felinos-de-chile.html?embed=1') */
  src: string;
  /** Título del popup del juego */
  title: string;
  /** Texto del botón que abre el juego */
  ctaLabel?: string;
  /** Bajada breve sobre el juego */
  description?: string;
  /** Subtítulo visible en el popup del juego */
  subtitle?: string;
}

export interface StopInstagramReel {
  /** Código del reel en Instagram (ej. 'Dg3FK9VJbxP'). Se incrusta solo con el embed oficial. */
  code: string;
  /** Título visible del video en la audioguía */
  label?: string;
  /** Caption breve del reel, para mostrar el crédito junto al embed */
  caption?: string;
  /** Cuenta autora (crédito visible). Por defecto: @archivoaustral */
  creditAccount?: string;
}

export interface TourStop {
  heritageLabel?: string;
  atacamaLocation?: (typeof import('./data/atacama-10-atractivos.json'))['stops'][number]['location'];
  biodiversityWidget?: StopBiodiversityOptions;
  /** Reels de Instagram embebidos con embed oficial (sin descarga ni re-subida). Mostrar crédito siempre. */
  instagramReels?: StopInstagramReel[];
  id: string;
  order: number;
  title: string;
  subtitle?: string;
  category: StopCategory;
  location: {
    lat: number;
    lng: number;
    address?: string;
  };
  triggerRadiusMeters: number;
  narrativeText: string;
  audio?: StopAudio;
  images: StopImage[];
  youtubeUrl?: string;
  game?: StopGame;
  socialLinks?: SocialLinks;
  documents: TourDocument[];
  tips?: string;
  trivia?: string;
  estimatedStayMinutes: number;
  routeId?: string;
}

export interface TourAuthor {
  name: string;
  avatar?: string;
  role?: string;
  bio?: string;
  verified?: boolean;
  email?: string;
}

export interface ToraCriterion {
  tematica: string;
  organizada: string;
  relevante: string;
  amena: string;
}

export interface TourRoute {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  order?: number;
  coverImage?: string;
}

export interface TourFeaturedProduct {
  name: string;
  description: string;
  price?: string;
  url: string;
  image: string;
}

export interface Tour {
  id: string;
  title: string;
  tagline: string;
  description: string;
  theme?: string;
  tora?: ToraCriterion;
  coverImage: string;
  city: string;
  country: string;
  category: TourCategory;
  language: string;
  durationMinutes: number;
  distanceKm: number;
  difficulty: 'easy' | 'moderate' | 'challenging';
  author: TourAuthor;
  authorEmail?: string;
  socialLinks: SocialLinks;
  generalDocuments: TourDocument[];
  featuredProduct?: TourFeaturedProduct;
  stops: TourStop[];
  routes?: TourRoute[];
  wikilocRoutes?: Array<{ name: string; url: string }>;
  createdAt: string;
  updatedAt: string;
  published: boolean;
  rating: number;
  reviewsCount: number;
  featured?: boolean;
  relatedTourIds?: string[];
}

export interface AIScriptRequest {
  poiTitle: string;
  cityName: string;
  category?: string;
  tone?: 'historical' | 'dynamic' | 'mysterious' | 'family' | 'poetic' | 'insider';
  language?: string;
  length?: 'short' | 'standard' | 'deep';
  additionalNotes?: string;
}

export interface AIScriptResponse {
  narrativeText: string;
  subtitle: string;
  trivia: string;
  tips: string;
  estimatedStayMinutes: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  googleId?: string;
  role: 'creator' | 'admin' | 'explorer';
  isMember: boolean;
  memberType: 'none' | 'basic_free' | 'annual_paid' | 'consulting_free';
  membershipExpiresAt?: string;
  toursCount?: number;
  bio?: string;
  isOwner?: boolean;
  achpiStatus?: 'none' | 'pending' | 'approved';
  achpiCode?: string;
  routeLimit?: number;
  routeUsage?: number;
  authMethod?: 'google' | 'local' | 'both';
  hasLocalKey?: boolean;
  suspended?: boolean;
}

export interface AdminUser {
  email: string;
  name?: string | null;
  memberType: 'none' | 'basic_free' | 'annual_paid' | 'consulting_free';
  membershipExpiresAt?: string | null;
  achpiStatus: 'none' | 'pending' | 'approved';
  achpiCode?: string | null;
  authMethod?: string | null;
  hasLocalKey?: boolean;
  routeLimit: number;
  routeUsage: number;
  suspended?: boolean;
}

export interface AdminStats {
  totalUsers: number;
  totalTours: number;
  pendingAchpi: number;
  totalStops: number;
  planCounts: { free_basic: number; achpi: number; platform: number; none: number };
  ownerEmail: string;
}

export interface AdminTourRow {
  id: string;
  title: string;
  city: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  authorEmail?: string | null;
  authorName?: string | null;
  stops: number;
}

export interface AchpiInscription {
  id: string;
  name: string;
  email: string;
  region: string;
  experience: string;
  courseWithElViaje?: string;
  motivation: string;
  status: 'pending' | 'approved' | 'rejected';
  memberCode?: string;
  createdAt: string;
  reviewedAt?: string;
}

export interface AdminNotification {
  id: string;
  recipient: string;
  subject: string;
  body: string;
  createdAt: string;
}
