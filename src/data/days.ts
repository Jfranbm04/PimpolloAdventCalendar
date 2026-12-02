import type { DayEntry } from '../types/calendar';

/**
 * Edita aquí el contenido de cada día (del 1 al 24).
 * Cualquier día que no esté definido aquí (o que tenga status: 'pending')
 * aparecerá automáticamente como "en preparación" sin romper el calendario.
 *
 * Tipos de bloques disponibles en `blocks`:
 * - { type: 'text', content: '...', highlight?: true }
 * - { type: 'image', src: 'media/days/dia-01-foto.jpg', alt: '...', caption?: '...' }
 * - { type: 'audio', src: 'media/days/dia-02-nota.mp3', title?: '...', caption?: '...' }
 * - { type: 'video', src: 'media/days/dia-05-video.mp4', kind: 'local', caption?: '...' }
 * - { type: 'video', src: 'https://www.youtube.com/embed/VIDEO_ID', kind: 'embed', title?: '...' }
 * - { type: 'video', src: 'https://enlace-externo...', kind: 'external', title?: '...' }
 * - { type: 'coupon', title: 'Vale por...', description: '...', code?: 'POLLICO-01' }
 */
const DAY_CONTENT: Partial<Record<number, Omit<DayEntry, 'day'>>> = {
  1: {
    title: 'Empieza nuestra cuenta atrás',
    teaser: 'Primer sobre del calendario',
    badge: 'Bienvenida',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          '¡Feliz 1 de diciembre, Pollico! He preparado este pequeño rincón solo para ti, para que cada día de diciembre empiece con una sonrisa (o una pequeña tontería mía).',
      },
      {
        type: 'text',
        content:
          'Iré llenando cada casilla poco a poco como buen elfo improvisador que soy. Así que guarda este enlace en la pantalla de inicio del móvil y vuelve cada día a las 00:00.',
      },
      {
        type: 'coupon',
        title: 'Vale inaugural: Abrazo sin prisa',
        description:
          'Canjeable hoy mismo, mañana o en cualquier momento en el que necesites recargar pilas.',
        code: 'POLLICO-DIA01',
      },
    ],
  },
  2: {
    title: 'Pequeña dosis de complicidad',
    teaser: 'Segundo detalle navideño',
    badge: 'Detalle',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        content:
          'Día 2 confirmado: oficialmente ya eres la persona favorita de Pimpollo un año más (aunque la competencia estaba bastante amañada a tu favor).',
      },
      {
        type: 'text',
        highlight: true,
        content:
          'Nota del editor: aquí puedes añadir una foto vuestra en public/media/days/dia-02.jpg o una nota de voz cuando quieras.',
      },
    ],
  },
  3: {
    title: 'Café y paseo',
    teaser: 'Una pista para este finde',
    badge: 'Plan juntos',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        content: '¡Buenos días, Pollico! Hoy toca empezar el día con calma.',
      },
      {
        type: 'image',
        src: 'media/days/dia-03-foto.jpg', // El archivo real va en public/media/days/dia-03-foto.jpg
        alt: 'Nosotros tomando café',
        caption: 'De mis mañanas favoritas contigo.',
      },
      {
        type: 'audio',
        src: 'media/days/dia-03-nota.mp3',
        title: 'Escúchame un segundo',
      },
    ],
  },
};

const PENDING_TEASERS = [
  'Pimpollo sigue envolviendo este detalle…',
  'Sorpresa en el taller de los elfos',
  'Casi listo, ¡falta el lazo!',
  'Guardando algo bonito para Pollico',
];

export const ADVENT_DAYS: DayEntry[] = Array.from({ length: 24 }, (_, index) => {
  const day = index + 1;
  const custom = DAY_CONTENT[day];
  if (custom) {
    return { day, ...custom };
  }

  return {
    day,
    title: `Sorpresa del día ${day}`,
    teaser: PENDING_TEASERS[index % PENDING_TEASERS.length],
    badge: 'En preparación',
    status: 'pending',
    pendingNote:
      'Pimpollo todavía está dando los últimos retoques a este día para que te guste mucho. ¡Vuelve en un ratito, Pollico!',
    blocks: [],
  };
});
