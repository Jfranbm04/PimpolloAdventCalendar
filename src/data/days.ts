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
          '¡Feliz 1 de diciembre princesa! He preparado este calendario de adviento solo para tí, para que cada día de diciembre empieces con una sonrisa. Disfruta tu regalo navideño guapa.',
      },
      {
        type: 'text',
        content:
          'Irás abriendo cada casilla día a día como buena petardilla impaciente que eres (💕). Así que guarda este enlace y vuelve cada día a las 00:00.',
      },
      {
        type: 'coupon',
        title: 'Vale inaugural: Abrazo infinito',
        description:
          'Canjeable hoy mismo, mañana o en cualquier momento en el que necesites recargar pilas.',
      },
    ],
  },
  2: {
    title: 'Plan navideño',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        content:
          'Como segundo día de diciembre quiero empezar la Navidad contigo con el plan mas charca de la historia.',
      },
      {
        type: 'coupon',
        title: 'Vale por: Escapada navideña en el centro',
        description:
          'Nos vamos a ver las luces, comprar algo y cenar por ahí.',
      },

    ],
  },
  3: {
    title: '8 meses contigo',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content: 'Es 3 de diciembre, y para celebrar que hace 8 meses nos conocimos, ésta vez no será una visita a tu ventana...',
      },
      // {
      //   type: 'audio',
      //   src: 'media/days/dia-03-nota.mp3',
      //   title: 'Escúchame un segundo',
      // },
      // {
      //   type: 'image',
      //   src: 'media/days/dia-03-foto.jpg', // El archivo real va en public/media/days/dia-03-foto.jpg
      //   alt: 'Nosotros tomando café',
      //   caption: 'De mis mañanas favoritas contigo.',
      // },
    ],
  },
  4: {
    title: 'Un día único',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content: 'La madrugada del 3 al 4 es especial, espero que estés preparada para recibir lo siguiente 🐧  ',
      },
    ],
  },
  5: {
    title: 'Rehén temporal',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content: 'Durante toda la Navidad puedes quedarte la primera sudadera que me quitaste. 😌 ',
      },
      {
        type: 'text',
        content: 'Después de repetírmelo hasta la saciedad, me ha quedado claro que te queda a tí mejor que a mí.',
      },

    ],
  },
  6: {
    title: 'Un audio que expresa muchas cosas',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content: 'Como siempre me dices que te gusta escucharme, te dejo un audio donde te cuento algo que te interesa...',
      },

      {
        type: 'audio',
        src: 'media/days/dia-03-nota.mp3',
        title: 'Escúchame un segundo',
      },
    ],
  },
  7: {
    title: 'Una obligación titánica',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content: 'Inauguro este día como el día oficial para empezar ataque a los titanes, no hay marcha atrás...',
      },
      {
        type: 'image',
        src: 'media/days/dia-07-foto.jpg', // El archivo real va en public/media/days/dia-03-foto.jpg
        alt: 'Ataque a los titanes',
        caption: 'Debes visitar el distrito Shiganshina. 😎',
      },
    ],
  },
  8: {
    title: 'Revisa tu buzón',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content: 'Confirmado: oficialmente has conseguido ser mi persona favorita este año (aunque la competencia estaba bastante amañada a tu favor).',
      },
      {
        type: 'text',
        content:
          'Es por ello que te mereces una carta este día tan especial. 💌',
      },
    ],
  },
};








const PENDING_TEASERS = [
  'Juanfran sigue envolviendo este detalle…',
  'Sorpresa en el taller de los pingüinos',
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
      'Juanfran todavía está dando los últimos retoques a este día para que te guste mucho. ¡Vuelve en un ratito, Pollico!',
    blocks: [],
  };
});
