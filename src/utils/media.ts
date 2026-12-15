/**
 * Resuelve rutas multimedia para que funcionen tanto en localhost ('/')
 * como en subrutas de GitHub Pages ('/PimpolloAdventCalendar/' o './').
 * Si recibe una URL externa (http/https), la devuelve intacta.
 */
export function resolveMediaUrl(path: string): string {
  const trimmed = path.trim();
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return trimmed;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = trimmed.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

const DRIVE_FILE_ID_REGEX =
  /^https?:\/\/drive\.google\.com\/(?:file\/d\/([a-zA-Z0-9_-]+)(?:\/[^?]*)?|open\?id=([a-zA-Z0-9_-]+))/i;

/**
 * Convierte enlaces compartidos de Google Drive (`/view`, `/open?id=...`)
 * a su URL `/preview` compatible con `<iframe>`.
 */
export function normalizeEmbedVideoUrl(url: string): string {
  const trimmed = url.trim();
  const match = trimmed.match(DRIVE_FILE_ID_REGEX);
  const fileId = match?.[1] ?? match?.[2];
  if (fileId) {
    return `https://drive.google.com/file/d/${fileId}/preview`;
  }
  return trimmed;
}

/**
 * Obtiene una URL pensada para abrir en una pestaña nueva
 * (convierte `/preview` de Google Drive a `/view?usp=sharing`).
 */
export function getExternalVideoUrl(url: string): { href: string; isGoogleDrive: boolean } {
  const trimmed = url.trim();
  const match = trimmed.match(DRIVE_FILE_ID_REGEX);
  const fileId = match?.[1] ?? match?.[2];
  if (fileId) {
    return {
      href: `https://drive.google.com/file/d/${fileId}/view?usp=sharing`,
      isGoogleDrive: true,
    };
  }
  return {
    href: trimmed,
    isGoogleDrive: false,
  };
}
