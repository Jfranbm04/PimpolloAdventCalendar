import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Maximize2,
  Minimize2,
  Monitor,
  Music,
  Play,
  Smartphone,
  Ticket,
} from 'lucide-react';
import type { ContentBlock } from '../../types/calendar';
import {
  getExternalVideoUrl,
  normalizeEmbedVideoUrl,
  resolveMediaUrl,
} from '../../utils/media';

interface EmbedVideoCardProps {
  src: string;
  title?: string;
  caption?: string;
  onMediaPlay?: () => void;
}

function EmbedVideoCard({ src, title, caption, onMediaPlay }: EmbedVideoCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPortrait, setIsPortrait] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const embedSrc = normalizeEmbedVideoUrl(src);
  const { href: externalHref, isGoogleDrive } = getExternalVideoUrl(src);
  const canFullscreen =
    typeof document !== 'undefined' && Boolean(document.fullscreenEnabled);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const handleToggleFullscreen = async () => {
    const container = containerRef.current;
    if (!container) return;
    try {
      if (document.fullscreenElement === container) {
        await document.exitFullscreen();
      } else if (typeof container.requestFullscreen === 'function') {
        await container.requestFullscreen();
      }
    } catch {
      // Si el navegador bloquea fullscreen programático, el usuario conserva el botón externo.
    }
  };

  return (
    <figure className="overflow-hidden rounded-2xl border border-gold-400/40 bg-forest-950 shadow-sm">
      <div
        ref={containerRef}
        className={`relative bg-forest-950 ${
          isFullscreen
            ? 'h-screen w-screen'
            : isPortrait
              ? 'mx-auto aspect-[9/16] min-h-[340px] max-h-[68dvh] w-full max-w-[360px]'
              : 'aspect-video min-h-[240px] max-h-[65dvh] w-full sm:min-h-[320px]'
        }`}
      >
        <iframe
          src={embedSrc}
          title={title ?? 'Vídeo sorpresa'}
          className="h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen; web-share"
          allowFullScreen
        />
      </div>

      <div className="border-t border-gold-400/25 bg-cream-50 px-3 py-2.5 sm:px-4">
        {caption && (
          <figcaption className="mb-2 text-xs font-medium text-forest-800">
            {caption}
          </figcaption>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPortrait((prev) => !prev)}
              aria-pressed={isPortrait}
              aria-label={
                isPortrait
                  ? 'Cambiar reproductor a formato horizontal'
                  : 'Cambiar reproductor a formato vertical'
              }
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-forest-900/15 bg-white px-3 py-1.5 text-xs font-semibold text-forest-900 transition hover:bg-forest-900/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-600"
            >
              {isPortrait ? (
                <>
                  <Monitor className="h-3.5 w-3.5 shrink-0 text-burgundy-700" />
                  <span>Horizontal</span>
                </>
              ) : (
                <>
                  <Smartphone className="h-3.5 w-3.5 shrink-0 text-burgundy-700" />
                  <span>Vertical</span>
                </>
              )}
            </button>

            {canFullscreen && (
              <button
                type="button"
                onClick={handleToggleFullscreen}
                aria-label={
                  isFullscreen ? 'Salir de pantalla completa' : 'Ver vídeo en pantalla completa'
                }
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-forest-900/15 bg-white px-3 py-1.5 text-xs font-semibold text-forest-900 transition hover:bg-forest-900/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-600"
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5 shrink-0 text-burgundy-700" />
                    <span>Salir</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5 shrink-0 text-burgundy-700" />
                    <span>Pantalla completa</span>
                  </>
                )}
              </button>
            )}
          </div>

          <a
            href={externalHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onMediaPlay}
            aria-label={
              isGoogleDrive
                ? 'Abrir vídeo en Google Drive en una pestaña nueva'
                : 'Abrir vídeo en una pestaña nueva'
            }
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-burgundy-600/10 px-3 py-1.5 text-xs font-semibold text-burgundy-700 transition hover:bg-burgundy-600/18 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-600"
          >
            <span>{isGoogleDrive ? 'Abrir en Drive' : 'Abrir vídeo'}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </figure>
  );
}

interface MediaRendererProps {
  blocks: ContentBlock[];
  isRedeemed?: boolean;
  onMediaPlay?: () => void;
}

export function MediaRenderer({ blocks, isRedeemed = false, onMediaPlay }: MediaRendererProps) {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'text':
            return (
              <p
                key={index}
                className={
                  block.highlight
                    ? 'rounded-2xl border border-gold-400/45 bg-gold-300/20 px-4 py-3.5 text-sm leading-relaxed font-medium text-forest-950 sm:text-base'
                    : 'text-sm leading-relaxed text-forest-900/90 sm:text-base'
                }
              >
                {block.content}
              </p>
            );

          case 'image':
            return (
              <figure
                key={index}
                className="overflow-hidden rounded-2xl border border-gold-400/40 bg-white/75 shadow-sm"
              >
                <img
                  src={resolveMediaUrl(block.src)}
                  alt={block.alt}
                  loading="lazy"
                  className="max-h-96 w-full object-cover"
                />
                {block.caption && (
                  <figcaption className="px-4 py-2.5 text-center text-xs font-medium text-forest-800/85">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case 'audio':
            return (
              <div
                key={index}
                className="rounded-2xl border border-forest-700/15 bg-forest-900/5 p-4"
              >
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-burgundy-700">
                  <Music className="h-4 w-4" />
                  <span>{block.title ?? 'Nota de audio'}</span>
                </div>
                <audio
                  controls
                  preload="metadata"
                  src={resolveMediaUrl(block.src)}
                  onPlay={onMediaPlay}
                  className="w-full"
                />
                {block.caption && (
                  <p className="mt-2 text-xs text-forest-800/80">{block.caption}</p>
                )}
              </div>
            );

          case 'video': {
            const kind = block.kind ?? 'local';
            if (kind === 'embed') {
              return (
                <EmbedVideoCard
                  key={index}
                  src={block.src}
                  title={block.title}
                  caption={block.caption}
                  onMediaPlay={onMediaPlay}
                />
              );
            }

            if (kind === 'external') {
              const { href, isGoogleDrive } = getExternalVideoUrl(block.src);
              return (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onMediaPlay}
                  className="group flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold-400/50 bg-gradient-to-r from-burgundy-700 via-burgundy-600 to-burgundy-700 px-4 py-3.5 text-cream-50 shadow-md transition duration-200 hover:-translate-y-0.5 hover:from-burgundy-800 hover:via-burgundy-700 hover:to-burgundy-800 hover:shadow-lg active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 sm:px-5 sm:py-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-300/40 bg-gold-300/20 text-gold-300 shadow-inner transition group-hover:scale-105 group-hover:bg-gold-300/30">
                      <Play className="h-5 w-5 fill-current pl-0.5" />
                    </span>
                    <div className="min-w-0">
                      <span className="font-display block text-base font-semibold leading-snug text-cream-50 sm:text-lg">
                        {block.title ?? 'Ver vídeo sorpresa'}
                      </span>
                      <span className="mt-0.5 block text-xs text-cream-200/85">
                        {block.caption ??
                          (isGoogleDrive
                            ? 'Pulsa para ver el vídeo en Google Drive'
                            : 'Pulsa para abrir el vídeo en una pestaña nueva')}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold-300/35 bg-cream-50/12 px-3 py-1.5 text-xs font-semibold text-gold-300 transition group-hover:bg-cream-50/20">
                    <span>{isGoogleDrive ? 'Abrir en Drive' : 'Abrir vídeo'}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </span>
                </a>
              );
            }

            return (
              <figure
                key={index}
                className="overflow-hidden rounded-2xl border border-gold-400/40 bg-forest-950 shadow-sm"
              >
                <video
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={block.title ?? 'Vídeo sorpresa'}
                  poster={block.poster ? resolveMediaUrl(block.poster) : undefined}
                  src={resolveMediaUrl(block.src)}
                  onPlay={onMediaPlay}
                  className="max-h-[68dvh] w-full"
                />
                {block.caption && (
                  <figcaption className="bg-cream-50 px-4 py-2.5 text-center text-xs font-medium text-forest-800">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          }

          case 'coupon':
            return (
              <div
                key={index}
                className={`relative overflow-hidden rounded-2xl border-2 border-dashed p-4 shadow-sm transition ${
                  isRedeemed
                    ? 'border-emerald-600/45 bg-emerald-50/70 opacity-85'
                    : 'border-burgundy-600/45 bg-gradient-to-br from-cream-50 to-cream-200/80'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`rounded-xl p-2.5 text-cream-50 shadow-sm ${
                      isRedeemed ? 'bg-emerald-700' : 'bg-burgundy-600'
                    }`}
                  >
                    {isRedeemed ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <Ticket className="h-5 w-5" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4
                        className={`font-display text-base font-semibold ${
                          isRedeemed ? 'text-emerald-900' : 'text-burgundy-700'
                        }`}
                      >
                        {block.title}
                      </h4>
                      {isRedeemed && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-600/35 bg-emerald-600/15 px-2 py-0.5 text-[10px] font-bold tracking-wide text-emerald-800 uppercase">
                          Canjeado
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-forest-900/85 sm:text-sm">
                      {block.description}
                    </p>
                    {block.code && (
                      <span className="mt-2.5 inline-block rounded-lg border border-gold-500/40 bg-gold-300/25 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-forest-900">
                        {block.code}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
        }
      })}
    </div>
  );
}
