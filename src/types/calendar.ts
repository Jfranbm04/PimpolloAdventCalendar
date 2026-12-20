export type SectionId = 'calendar' | 'gallery' | string;

export type ContentBlock =
  | {
      type: 'text';
      content: string;
      highlight?: boolean;
    }
  | {
      type: 'image';
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: 'audio';
      src: string;
      title?: string;
      caption?: string;
    }
  | {
      type: 'video';
      /** Ruta local en public/media/... o URL externa (mp4 / YouTube / Vimeo) */
      src: string;
      /** 'local' para <video>, 'embed' para iframe (YouTube/Vimeo), 'external' para enlace externo */
      kind?: 'local' | 'embed' | 'external';
      title?: string;
      caption?: string;
      poster?: string;
    }
  | {
      type: 'coupon';
      title: string;
      description: string;
      code?: string;
    };

export interface DayEntry {
  /** Día del 1 al 24 de diciembre */
  day: number;
  /** Título de la sorpresa */
  title: string;
  /** Subtítulo o frase corta de la tarjeta */
  teaser?: string;
  /** 'ready' cuando el regalo está listo; 'pending' mientras lo preparas */
  status: 'ready' | 'pending';
  /** Mensaje personalizado cuando status === 'pending' */
  pendingNote?: string;
  /** Etiqueta de tipo de detalle (Carta, Foto, Audio, Plan, etc.) */
  badge?: string;
  /** Bloques multimedia combinables */
  blocks: ContentBlock[];
}

export type DayUnlockState = 'locked' | 'available_today' | 'unlocked_past';

export type GiftRedeemStatus = 'canjeado' | 'sin canjear';

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  title: string;
  dateLabel?: string;
  caption?: string;
  poster?: string;
  kind?: 'local' | 'embed' | 'external';
  /** Dimensiones naturales (respetando orientación EXIF) para el mosaico */
  width?: number;
  height?: number;
}

export interface SectionDefinition {
  id: SectionId;
  label: string;
  iconName: 'calendar' | 'images' | 'sparkles' | 'heart' | 'gift';
  /** Fecha/hora ISO en Europe/Madrid (ej. '2026-12-24T00:00:00'), null si sigue bloqueada sin fecha, o undefined si siempre abierta */
  unlockAt?: string | null;
  lockedTitle?: string;
  lockedMessage?: string;
}
