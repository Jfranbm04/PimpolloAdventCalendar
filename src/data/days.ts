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
        src: 'media/days/Audio_dia5.mp3',
        title: 'Escúchame un segundo',
      },
    ],
  },
  6: {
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
  9: {
    title: 'Nuestra banda sonora',
    teaser: 'Para ir llenándola juntos',
    badge: 'Música',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          'Hoy no te regalo una canción suelta, sino un sitio solo nuestro donde ir guardando todas las que nos representen.',
      },
      {
        type: 'text',
        content:
          'La idea es crear una playlist compartida desde cero e ir metiendo canciones los dos: las que nos recuerden al otro, las que vayamos descubriendo o las que nos gusten en común.',
      },
      {
        type: 'coupon',
        title: 'Vale por: Playlist colaborativa',
        description:
          'Abrimos la playlist juntos hoy y la vamos rellenando sin límite.',
      },
    ],
  },
  10: {
    title: 'Hoy mandas tú',
    teaser: 'Comodín absoluto para elegir',
    badge: 'Vale libre',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          'Cero objeciones por mi parte: hoy tienes un comodín total para decidir qué hacemos.',
      },
      {
        type: 'coupon',
        title: 'Vale por: El plan que tú quieras',
        description:
          'Elige el plan que más te apetezca hacer estas Navidades y yo digo que sí a todo.',
      },
    ],
  },
  11: {
    title: 'Mesa para dos',
    badge: 'Plan',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          'Para celebrar el fin de semana como se merece, te invito a cenar juntos y pegarnos el la noche juntos.',
      },
      {
        type: 'coupon',
        title: 'Vale por: Cena especial',
        description: "Unas hamburguesitas o qué?",
      },
    ],
  },
  12: {
    title: 'Un lugar al que siempre has querido ir.',
    teaser: 'Un plan de día completo',
    badge: 'Planazo',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          'Prepara ropa cómoda y un bocadillo porque nos vamos a pasar el día al Parque de las Ciencias.',
      },
      {
        type: 'coupon',
        title: 'Vale por: Visita completa al Parque de las Ciencias',
        description:
          'Exposiciones, BioDomo, Planetario y todo lo que nos dé tiempo a ver.',
      },
    ],
  },
  13: {
    title: 'Operación sofá y manta',
    teaser: 'Plan calentito de invierno',
    badge: 'Plan casero',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          'Cuando el frío apriete, no hay mejor plan que encerrarnos en modo oso con una manta.',
      },
      {
        type: 'coupon',
        title: 'Vale por: Noche de peli y manta',
        description:
          'Sofá, manta, palomitas y peli elegida por ti.',
      },
    ],
  },
  14: {
    title: 'Sesión de spa casero',
    teaser: 'Para recargar pilas de verdad',
    badge: 'Mimos',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          'Porque te mereces parar el mundo un rato y dejarte cuidar sin hacer absolutamente nada.',
      },
      {
        type: 'coupon',
        title: 'Vale por: Masaje + mimos sin prisas',
        description:
          'Incluye masaje relajante todo el tiempo que quieras y ración extra de abrazos y mimos. Válido cuando necesites desconectar.',
      },
    ],
  },
  15: {
    title: 'Tarde de pique sano',
    badge: 'Planazo',
    status: 'ready',
    blocks: [
      {
        type: 'coupon',
        title: 'Vale por: Día de juegos de mesa',
        description:
          'Una tarde entera jugando a juegos de mesa juntos, con amigos y sin pantallas.',
      },
    ],
  },
  16: {
    title: 'Dale al play Pollico',
    teaser: 'Un vídeo guardado para ti',
    badge: 'Vídeo',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          'Quería dejarte este vídeo para que puedas verlo siempre que te apetezca sonreír un poco.',
      },
      {
        type: 'video',
        kind: 'external',
        src: 'https://drive.google.com/file/d/11ETA2FsGstbxjvifGaomjxRPojurC9qK/view?usp=sharing',
        title: 'Ver vídeo sorpresa',
      },
    ],
  },
  17: {
    title: 'La última pista',
    teaser: 'Mira el final de tu playlist',
    badge: 'Música',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          '¿Te acuerdas de la playlist que te dediqué? Hoy he añadido una última canción solo para ti.',
      }
    ],
  },
  18: {
    title: 'Para que mi ropa siga oliendo a mi',
    teaser: 'Un detalle que se queda contigo',
    badge: 'Regalo',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          'Dicen que los olores guardan recuerdos mejor que las fotos. Hoy te doy un poco de mi perfume para que no olvides como huelo.',
      },
      {
        type: 'text',
        content:
          'No te acostumbres eh?',
      },
    ],
  },
  19: {
    title: 'Escapada navideña a Rute',
    teaser: 'Museos, fábricas y mucha fructosa',
    badge: 'Escapada',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          'Prepara el abrigo: nos vamos a pasar el día juntos a Rute para recorrer todos sus museos y fábricas.',
      },
      {
        type: 'coupon',
        title: 'Vale por: Día completo en Rute',
        description:
          'Belén de chocolate, museos del turrón, mantecados, anís y paseo por el pueblo sin prisas. Canjeable el día de estas Navidades que mejor nos venga.',
      },
    ],
  },
  20: {
    title: '¡Has desbloqueado la galería!',
    teaser: 'Nuestro cofre de recuerdos ya está abierto',
    badge: 'Recuerdos',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          '🎉 ¡HAS DESBLOQUEADO LA GALERÍA DE IMÁGENES! Desde hoy mismo tienes abierta la pestaña «Recuerdos» en el menú superior.',
      },
      {
        type: 'text',
        content:
          'He ido guardando ahí fotos y momentos especiales de los dos para que puedas volver a verlos siempre que quieras.',
      },
    ],
  },
  21: {
    title: '¡Sonríe, Pollico!',
    teaser: 'Más recuerdos para la galería',
    badge: 'Recuerdos',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          'Ahora que ya tenemos abierta la galería de recuerdos, toca llenarla todavía más con fotos nuevas de estas Navidades.',
      },
      {
        type: 'coupon',
        title: 'Vale por: Sesión de fotos navideña',
        description:
          'Nos ponemos guapos  y nos hacemos una buena sesión de fotos juntos para guardar el recuerdo.',
      },
    ],
  },
  22: {
    title: 'El Gordo de diciembre',
    teaser: 'Sorteo especial de Navidad',
    badge: 'Lotería & Vale',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          'Hoy es 22 de diciembre y toda España está pendiente del sorteo… aunque a mí el Gordo de verdad ya me tocó el 3 de abril contigo.',
      },
      {
        type: 'coupon',
        title: 'Vale por: Desayuno sorpresa',
        description:
          'Como premio seguro sin necesidad de décimo: un desayuno especial para empezar de 10 el día.',
      },
    ],
  },
  23: {
    title: 'Un regalito de Navidad',
    badge: 'Regalo',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          'Mañana ya es Nochebuena y yo le he escrito tu carta a Papa Noel.',
      },
      {
        type: 'text',
        content:
          'Ver a verme estos días que tengo algo para ti...',
      },
    ],
  },
  24: {
    title: 'La última nota de este adviento',
    teaser: 'Hecha con mis manos para ti',
    badge: 'Nochebuena',
    status: 'ready',
    blocks: [
      {
        type: 'text',
        highlight: true,
        content:
          '24 días después cerramos este calendario, pero lo bonito sigue cada día contigo. Hoy te regalo una canción a la guitarra pensada solo para ti.',
      },
      {
        type: 'text',
        content:
          'Sea escuchándola grabada o tocándotela en directo mirándote a los ojos, cada acorde va por ti. ¡Feliz Nochebuena, princesa! 💕',
      },
      // Si decides subirla como audio o vídeo local, descomenta el bloque que prefieras:
      // {
      //   type: 'audio',
      //   src: 'media/days/dia-24-guitarra.mp3',
      //   title: 'Tu canción a la guitarra',
      // },
      // {
      //   type: 'video',
      //   kind: 'local',
      //   src: 'media/days/dia-24-guitarra.mp4',
      //   title: 'Tu canción a la guitarra',
      // },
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
