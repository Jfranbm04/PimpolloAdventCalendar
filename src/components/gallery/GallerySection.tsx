import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Heart,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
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

interface MosaicLayoutParams {
  targetHeight: number;
  gap: number;
}

interface MosaicRow {
  items: Array<{ item: GalleryItem; index: number; ratio: number }>;
  height: number;
  shouldCapWidth: boolean;
}

function getLayoutParams(containerWidth: number): MosaicLayoutParams {
  if (containerWidth < 460) {
    return { targetHeight: 165, gap: 8 };
  }
  if (containerWidth < 680) {
    return { targetHeight: 205, gap: 10 };
  }
  return { targetHeight: 245, gap: 12 };
}

function getItemRatio(item: GalleryItem, measuredRatios: Record<string, number>): number {
  if (measuredRatios[item.id]) return measuredRatios[item.id];
  if (item.width && item.height && item.height > 0) return item.width / item.height;
  return item.type === 'video' ? 16 / 9 : 4 / 3;
}

/**
 * Reparte los elementos en filas equilibradas usando programación dinámica
 * para que todas las fotos respeten su proporción original y las filas
 * queden alineadas de borde a borde (también la última fila).
 */
function buildJustifiedRows(
  items: GalleryItem[],
  containerWidth: number,
  measuredRatios: Record<string, number>,
): { rows: MosaicRow[]; gap: number } {
  const { targetHeight, gap } = getLayoutParams(containerWidth);
  const n = items.length;
  if (n === 0 || containerWidth <= 0) {
    return { rows: [], gap };
  }

  const ratios = items.map((item) => getItemRatio(item, measuredRatios));
  const dp = new Array<number>(n + 1).fill(Number.POSITIVE_INFINITY);
  const nextBreak = new Array<number>(n).fill(n);
  dp[n] = 0;

  for (let i = n - 1; i >= 0; i -= 1) {
    let ratioSum = 0;
    for (let j = i; j < n; j += 1) {
      ratioSum += ratios[j];
      const availableWidth = containerWidth - gap * (j - i);
      if (availableWidth <= 0) break;

      const rowHeight = availableWidth / ratioSum;
      let cost = ((rowHeight - targetHeight) / targetHeight) ** 2;

      if (rowHeight > targetHeight * 1.65) cost += 5;
      if (rowHeight < targetHeight * 0.5) cost += 5;

      const totalCost = cost + dp[j + 1];
      if (totalCost < dp[i]) {
        dp[i] = totalCost;
        nextBreak[i] = j + 1;
      }
    }
  }

  const rows: MosaicRow[] = [];
  let i = 0;
  while (i < n) {
    const j = nextBreak[i];
    const rowItems = [];
    let ratioSum = 0;
    for (let k = i; k < j; k += 1) {
      rowItems.push({ item: items[k], index: k, ratio: ratios[k] });
      ratioSum += ratios[k];
    }

    const availableWidth = containerWidth - gap * (rowItems.length - 1);
    const naturalHeight = availableWidth / ratioSum;
    const isLastRow = j === n;
    const shouldCapWidth = isLastRow && naturalHeight > targetHeight * 1.45;
    const height = shouldCapWidth ? targetHeight * 1.15 : naturalHeight;

    rows.push({ items: rowItems, height, shouldCapWidth });
    i = j;
  }

  return { rows, gap };
}

export function GallerySection({
  section,
  items,
  nowMadrid,
  onMediaPlay,
}: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(920);
  const [measuredRatios, setMeasuredRatios] = useState<Record<string, number>>({});
  const mosaicRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const unlocked = isSectionUnlocked(section.unlockAt, nowMadrid);
  const targetParts = section.unlockAt ? parseMadridIsoString(section.unlockAt) : null;

  const imageIndexes = useMemo(
    () => items.reduce<number[]>((acc, item, idx) => (item.type === 'image' ? [...acc, idx] : acc), []),
    [items],
  );

  useEffect(() => {
    const el = mosaicRef.current;
    if (!el) return;

    const updateWidth = () => {
      const nextWidth = Math.floor(el.getBoundingClientRect().width);
      if (nextWidth > 0) {
        setContainerWidth((prev) => (Math.abs(prev - nextWidth) >= 2 ? nextWidth : prev));
      }
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [unlocked, items.length]);

  const navigateLightbox = useCallback(
    (direction: -1 | 1) => {
      if (selectedIndex === null || imageIndexes.length <= 1) return;
      const currentPos = imageIndexes.indexOf(selectedIndex);
      if (currentPos === -1) return;
      const nextPos = (currentPos + direction + imageIndexes.length) % imageIndexes.length;
      setSelectedIndex(imageIndexes[nextPos]);
    },
    [selectedIndex, imageIndexes],
  );

  useEffect(() => {
    if (selectedIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        navigateLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, navigateLightbox]);

  const handleImageLoad = useCallback(
    (item: GalleryItem, e: React.SyntheticEvent<HTMLImageElement>) => {
      if (item.width && item.height) return;
      const img = e.currentTarget;
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        const ratio = img.naturalWidth / img.naturalHeight;
        setMeasuredRatios((prev) =>
          prev[item.id] && Math.abs(prev[item.id] - ratio) < 0.01
            ? prev
            : { ...prev, [item.id]: ratio },
        );
      }
    },
    [],
  );

  const { rows, gap } = useMemo(
    () => buildJustifiedRows(items, containerWidth, measuredRatios),
    [items, containerWidth, measuredRatios],
  );

  const selectedItem = selectedIndex !== null ? items[selectedIndex] : null;
  const selectedPhotoNumber =
    selectedIndex !== null ? imageIndexes.indexOf(selectedIndex) + 1 : 0;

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
      <div className="mb-5 rounded-3xl border border-gold-400/25 bg-forest-900/75 p-5 shadow-xl sm:mb-6 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold-300 uppercase">
              <Heart className="h-3.5 w-3.5" />
              Nuestro rincón especial
            </div>
            <h2 className="font-display mt-1.5 text-2xl font-semibold text-cream-50 sm:text-3xl">
              Galería de recuerdos
            </h2>
            <p className="mt-1 text-xs text-cream-200/80 sm:text-sm">
              Momentos, fotos y pequeños tesoros guardados en orden para Pollico.
            </p>
          </div>
          {imageIndexes.length > 0 && (
            <span className="rounded-full border border-gold-400/30 bg-gold-400/10 px-3 py-1 text-xs font-semibold text-gold-300">
              {imageIndexes.length} fotos
            </span>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="paper-card rounded-3xl border border-gold-400/45 p-8 text-center text-forest-950">
          <p className="font-display text-xl font-semibold">
            ¡El cofre ya está abierto!
          </p>
          <p className="mt-2 text-sm text-forest-800/85">
            Añade tus fotos y vídeos en{' '}
            <code className="rounded bg-forest-900/10 px-1.5 py-0.5 text-xs">
              src/data/gallery.ts
            </code>{' '}
            para verlos aquí.
          </p>
        </div>
      ) : (
        <div className="rounded-3xl border border-gold-400/25 bg-forest-900/55 p-2.5 shadow-2xl sm:p-4">
          <div ref={mosaicRef} className="flex w-full flex-col" style={{ gap: `${gap}px` }}>
            {rows.map((row, rowIndex) => (
              <div
                key={`row-${rowIndex}`}
                className="flex w-full items-stretch"
                style={{ gap: `${gap}px` }}
              >
                {row.items.map(({ item, index, ratio }) => {
                  const tileStyle = row.shouldCapWidth
                    ? {
                        width: `${Math.round(row.height * ratio)}px`,
                        maxWidth: '100%',
                        aspectRatio: `${ratio}`,
                      }
                    : {
                        flexGrow: ratio,
                        flexShrink: 1,
                        flexBasis: 0,
                        minWidth: 0,
                        aspectRatio: `${ratio}`,
                      };

                  if (item.type === 'image') {
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedIndex(index)}
                        aria-label={item.title ? `Ver ${item.title}` : 'Ver foto'}
                        style={tileStyle}
                        className="group relative cursor-pointer overflow-hidden rounded-xl border border-gold-300/15 bg-forest-950/80 shadow-md transition duration-300 hover:z-10 hover:border-gold-300/55 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:outline-none sm:rounded-2xl"
                      >
                        <img
                          src={resolveMediaUrl(item.src)}
                          alt={item.title || 'Recuerdo'}
                          loading="lazy"
                          decoding="async"
                          onLoad={(e) => handleImageLoad(item, e)}
                          className="absolute inset-0 h-full w-full object-contain transition duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        {item.title && (
                          <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-2.5 pt-6 pb-2 text-left text-[11px] font-medium text-cream-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                            {item.title}
                          </span>
                        )}
                      </button>
                    );
                  }

                  if (item.kind === 'external') {
                    return (
                      <a
                        key={item.id}
                        href={item.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onMediaPlay}
                        style={tileStyle}
                        className="flex flex-col items-center justify-center gap-2 rounded-xl border border-gold-300/20 bg-forest-950/90 px-3 text-center text-xs font-semibold text-gold-300 transition hover:border-gold-300/50 sm:rounded-2xl"
                      >
                        <ExternalLink className="h-5 w-5" />
                        <span>{item.title}</span>
                      </a>
                    );
                  }

                  return (
                    <div
                      key={item.id}
                      style={tileStyle}
                      className="overflow-hidden rounded-xl border border-gold-300/20 bg-forest-950 sm:rounded-2xl"
                    >
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={item.poster ? resolveMediaUrl(item.poster) : undefined}
                        src={resolveMediaUrl(item.src)}
                        onPlay={onMediaPlay}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedItem && selectedItem.type === 'image' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedIndex(null)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX;
            if (endX === undefined) return;
            const deltaX = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(deltaX) > 48) {
              navigateLightbox(deltaX < 0 ? 1 : -1);
            }
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-3 backdrop-blur-md sm:p-6"
        >
          <div className="absolute top-3 right-3 left-3 z-20 flex items-center justify-between sm:top-5 sm:right-6 sm:left-6">
            <div className="flex items-center gap-2 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-medium text-cream-100 backdrop-blur-sm">
              <span>
                {selectedPhotoNumber} / {imageIndexes.length}
              </span>
              {selectedItem.title && (
                <>
                  <span className="text-gold-300/60">•</span>
                  <span className="text-gold-300">{selectedItem.title}</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Cerrar foto"
              className="cursor-pointer rounded-full border border-white/15 bg-black/60 p-2 text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {imageIndexes.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateLightbox(-1);
                }}
                aria-label="Foto anterior"
                className="absolute top-1/2 left-2 z-20 -translate-y-1/2 cursor-pointer rounded-full border border-white/15 bg-black/55 p-2 text-white backdrop-blur-sm transition hover:bg-white/15 sm:left-5 sm:p-3"
              >
                <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateLightbox(1);
                }}
                aria-label="Siguiente foto"
                className="absolute top-1/2 right-2 z-20 -translate-y-1/2 cursor-pointer rounded-full border border-white/15 bg-black/55 p-2 text-white backdrop-blur-sm transition hover:bg-white/15 sm:right-5 sm:p-3"
              >
                <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
            </>
          )}

          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[84dvh] max-w-[92vw] flex-col items-center justify-center sm:max-w-[85vw]"
          >
            <img
              src={resolveMediaUrl(selectedItem.src)}
              alt={selectedItem.title}
              className="max-h-[80dvh] max-w-full rounded-xl object-contain shadow-2xl sm:rounded-2xl"
            />
            {selectedItem.caption && (
              <figcaption className="mt-3 max-w-xl text-center text-xs leading-relaxed text-cream-100/90 sm:text-sm">
                {selectedItem.caption}
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </section>
  );
}
