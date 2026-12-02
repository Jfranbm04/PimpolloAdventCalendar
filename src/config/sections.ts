import { APP_CONFIG } from './appConfig';
import type { SectionDefinition } from '../types/calendar';

/**
 * Registro central de secciones del Navbar.
 * Para añadir una nueva sección en el futuro, basta con agregar una entrada aquí
 * y renderizarla en App.tsx.
 */
export const APP_SECTIONS: SectionDefinition[] = [
  {
    id: 'calendar',
    label: 'Calendario',
    iconName: 'calendar',
  },
  {
    id: 'gallery',
    label: 'Recuerdos',
    iconName: 'images',
    unlockAt: APP_CONFIG.galleryUnlockAt,
    lockedTitle: 'Cofre de recuerdos cerrado',
    lockedMessage:
      'Pimpollo está guardando nuestras fotos y momentos favoritos aquí. ¡Muy pronto descubrirás cuándo se abre!',
  },
];
