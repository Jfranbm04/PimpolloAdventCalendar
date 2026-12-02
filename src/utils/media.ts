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
