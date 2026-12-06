export const APP_CONFIG = {
  appName: "Pimpollo's Advent Calendar",
  recipientName: 'Pollico',
  senderName: 'Juanfran',
  year: 2026,
  month: 12, // Diciembre
  totalDays: 24,
  timezone: 'Europe/Madrid',

  // Desbloqueo de la galería:
  // Se desbloquea el día 20 de diciembre a las 00:00 (coincidiendo con la casilla del día 20).
  galleryUnlockAt: '2026-12-20T00:00:00' as string | null,

  // Música ambiental (coloca tu archivo en public/media/ambient/ y actualiza la ruta)
  ambientAudioSrc: 'media/ambient/musica-fondo.mp3',
  ambientAudioTitle: 'Fin de fiestas - Maka',

  // Acceso sencillo para Pollico:
  // SHA-256 de la contraseña ('030426') para no mostrarla literalmente a simple vista en el código.
  passwordSha256: 'd2abf55f954baf4fee88fdef9252948236cebb3ea4a41f063902de18b17d3871',
  passwordHint: 'El día que nos conocimos',
} as const;
