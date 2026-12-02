import type { GalleryItem } from '../types/calendar';

/**
 * Añade aquí las fotos y vídeos para la sección de Recuerdos (Galería).
 * Coloca los archivos locales dentro de `public/media/gallery/` usando
 * nombres en minúsculas, sin espacios ni tildes (ej: `viaje-otono-01.jpg`).
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  // Ejemplo de foto local:
  // {
  //   id: 'recuerdo-1',
  //   type: 'image',
  //   src: 'media/gallery/recuerdo-01.jpg',
  //   title: 'Nuestra primera escapada',
  //   dateLabel: 'Primavera',
  //   caption: 'Todavía me río pensando en este día.',
  // },
  // Ejemplo de vídeo externo si pesa mucho para GitHub:
  // {
  //   id: 'recuerdo-video-1',
  //   type: 'video',
  //   kind: 'external',
  //   src: 'https://...',
  //   title: 'Resumen de momentos',
  //   dateLabel: 'Este año',
  // },
];
