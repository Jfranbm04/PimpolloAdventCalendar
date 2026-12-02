import { useState } from 'react';
import { Clock, ExternalLink, Heart, Lock, Sparkles, X } from 'lucide-react';
import type { GalleryItem, SectionDefinition } from '../../types/calendar';
import { resolveMediaUrl } from '../../utils/media';
import {
  formatCountdown,
  formatMadridDateLabel,
  getMsUntilTarget,
  isSectionUnlocked,
  parseMadridIsoString,
  type MadridDateParts,
} from '../../utils/time';
import { LockedChestSvg } from '../illustrations/ChristmasMotifs';

interface GallerySectionProps {
  section: SectionDefinition;
  items: GalleryItem[];
  nowMadrid: MadridDateParts;
  onMediaPlay?: () => void;
}

export function GallerySection({
  section,
  items,
  nowMadrid,
  onMediaPlay,
}: GallerySectionProps) {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const unlocked = isSectionUnlocked(section.unlockAt, nowMadrid);
  const targetParts = section.unlockAt ? parseMadridIsoString(section.unlockAt) : null;

  if (!unlocked) {
    const msLeft = targetParts ? getMsUntilTarget(targetParts, nowMadrid) : 0;

    return (
      <section aria-label="Galería bloqueada" className="py-4">
        <div className="paper-card mx-auto max-w-xl rounded-3xl border border-gold-400/50 p-7 text-center text-forest-950 shadow-2xl sm:p-10">
          <LockedChestSvg className="float-slow mx-auto h-24 w-28" />

          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-burgundy-600/12 px-3 py-1 text-xs font-semibold text-burgundy-700">
            <Lock className="h-3.5 w-3.5" />
            Sección bloqueada
          </div>

          <h2 className="font-display mt-3 text-2xl font-semibold text-forest-950 sm:text-3xl">
            {section.lockedTitle ?? 'Cofre de recuerdos cerrado'}
          </h2>

          <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-forest-800/85">
            {section.lockedMessage}
          </p>

          {targetParts ? (
            <div className="mt-6 inline-flex flex-col items-center gap-1 rounded-2xl border border-gold-400/45 bg-gold-300/20 px-5 py-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-800">
                <Clock className="h-3.5 w-3.5 text-burgundy-700" />
                Se desbloquea el {formatMadridDateLabel(targetParts)}
              </span>
              <span className="font-display text-xl font-semibold text-burgundy-700">
                {formatCountdown(msLeft)}
              </span>
            </div>
          ) : (
            <div className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-gold-400/45 bg-gold-300/20 px-4 py-2.5 text-xs font-semibold text-forest-900">
              <Sparkles className="h-4 w-4 text-burgundy-700" />
              Fecha de apertura sorpresa (próximamente)
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Galería de recuerdos">
      <div className="mb-6 rounded-3xl border border-gold-400/25 bg-forest-900/75 p-5 shadow-xl sm:p-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold-300 uppercase">
          <Heart className="h-3.5 w-3.5" />
          Nuestro rincón especial
        </div>
        <h2 className="font-display mt-1.5 text-2xl font-semibold text-cream-50 sm:text-3xl">
          Galería de recuerdos
        </h2>
        <p className="mt-1 text-xs text-cream-200/80 sm:text-sm">
          Momentos, fotos y pequeños tesoros guardados para Pollico.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="paper-card rounded-3xl border border-gold-400/45 p-8 text-center text-forest-950">
          <p className="font-display text-xl font-semibold">
            ¡El cofre ya está abierto!
          </p>
          <p className="mt-2 text-sm text-forest-800/85">
            Añade tus fotos y vídeos en <code className="rounded bg-forest-900/10 px-1.5 py-0.5 text-xs">src/data/gallery.ts</code> para verlos aquí.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="paper-card overflow-hidden rounded-3xl border border-gold-400/45 text-forest-950 shadow-lg"
            >
              {item.type === 'image' ? (
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="block w-full cursor-pointer overflow-hidden"
                >
                  <img
                    src={resolveMediaUrl(item.src)}
                    alt={item.title}
                    loading="lazy"
                    className="h-56 w-full object-cover transition duration-300 hover:scale-105"
                  />
                </button>
              ) : item.kind === 'external' ? (
                <a
                  href={item.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onMediaPlay}
                  className="flex h-56 items-center justify-center gap-2 bg-forest-900 text-sm font-semibold text-gold-300"
                >
                  <span>Abrir vídeo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={item.poster ? resolveMediaUrl(item.poster) : undefined}
                  src={resolveMediaUrl(item.src)}
                  onPlay={onMediaPlay}
                  className="h-56 w-full bg-forest-950 object-cover"
                />
              )}

              <div className="p-4">
                {item.dateLabel && (
                  <span className="text-[11px] font-semibold tracking-wide text-burgundy-700 uppercase">
                    {item.dateLabel}
                  </span>
                )}
                <h3 className="font-display mt-0.5 text-lg font-semibold text-forest-950">
                  {item.title}
                </h3>
                {item.caption && (
                  <p className="mt-1 text-xs leading-relaxed text-forest-800/85">
                    {item.caption}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedItem && selectedItem.type === 'image' && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="paper-card relative max-h-[90dvh] w-full max-w-2xl overflow-hidden rounded-3xl border border-gold-400/50 text-forest-950"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Cerrar foto"
              className="absolute top-3 right-3 z-10 cursor-pointer rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={resolveMediaUrl(selectedItem.src)}
              alt={selectedItem.title}
              className="max-h-[70dvh] w-full bg-forest-950 object-contain"
            />
            <div className="p-4">
              <h4 className="font-display text-lg font-semibold">{selectedItem.title}</h4>
              {selectedItem.caption && (
                <p className="mt-1 text-xs text-forest-800/85">{selectedItem.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
