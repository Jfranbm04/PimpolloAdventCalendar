import { CheckCircle2, ExternalLink, Music, Ticket } from 'lucide-react';
import type { ContentBlock } from '../../types/calendar';
import { resolveMediaUrl } from '../../utils/media';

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
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-gold-400/40 bg-forest-950 shadow-sm"
                >
                  <div className="aspect-video w-full">
                    <iframe
                      src={block.src}
                      title={block.title ?? 'Vídeo sorpresa'}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  {block.caption && (
                    <p className="bg-cream-50 px-4 py-2.5 text-xs font-medium text-forest-800">
                      {block.caption}
                    </p>
                  )}
                </div>
              );
            }

            if (kind === 'external') {
              return (
                <a
                  key={index}
                  href={block.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onMediaPlay}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-burgundy-600/25 bg-burgundy-600/10 px-4 py-3.5 text-sm font-semibold text-burgundy-700 transition hover:bg-burgundy-600/15"
                >
                  <span>{block.title ?? 'Ver vídeo sorpresa'}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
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
                  poster={block.poster ? resolveMediaUrl(block.poster) : undefined}
                  src={resolveMediaUrl(block.src)}
                  onPlay={onMediaPlay}
                  className="max-h-96 w-full"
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
