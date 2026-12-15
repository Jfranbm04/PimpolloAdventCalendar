import { useEffect } from 'react';
import { CheckCircle2, Clock, Gift, Lock, Ticket, X } from 'lucide-react';
import type { DayEntry, DayUnlockState } from '../../types/calendar';
import {
  formatCountdown,
  getDayOpenParts,
  getMsUntilTarget,
  type MadridDateParts,
} from '../../utils/time';
import { HollyBranchSvg, WaxSealSvg } from '../illustrations/ChristmasMotifs';
import { MediaRenderer } from '../media/MediaRenderer';

interface DayModalProps {
  entry: DayEntry | null;
  unlockState: DayUnlockState | null;
  isRedeemed: boolean;
  nowMadrid: MadridDateParts;
  onClose: () => void;
  onToggleRedeem: (day: number) => void;
  onMediaPlay?: () => void;
}

export function DayModal({
  entry,
  unlockState,
  isRedeemed,
  nowMadrid,
  onClose,
  onToggleRedeem,
  onMediaPlay,
}: DayModalProps) {
  useEffect(() => {
    if (!entry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [entry, onClose]);

  if (!entry || !unlockState) return null;

  const isLocked = unlockState === 'locked';
  const hasVideoBlock =
    !isLocked &&
    entry.status === 'ready' &&
    entry.blocks.some((block) => block.type === 'video' && block.kind !== 'external');
  const msLeft = isLocked
    ? getMsUntilTarget(getDayOpenParts(entry.day), nowMadrid)
    : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="day-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`paper-card relative max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl border border-gold-400/50 p-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-forest-950 shadow-2xl sm:max-h-[90dvh] sm:rounded-3xl sm:p-7 ${
          hasVideoBlock ? 'sm:max-w-2xl' : 'max-w-lg'
        }`}
      >
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-forest-900/20 sm:hidden" />

        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-burgundy-600 font-display text-xl font-semibold text-cream-50 shadow-md">
              {entry.day}
            </div>
            <div>
              <span className="text-[11px] font-semibold tracking-wider text-burgundy-700 uppercase">
                {isLocked ? 'Todavía cerrado' : entry.badge ?? `${entry.day} de diciembre`}
              </span>
              <h3 id="day-modal-title" className="font-display text-xl font-semibold text-forest-950 sm:text-2xl">
                {isLocked ? `Día ${entry.day} de diciembre` : entry.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="cursor-pointer rounded-full bg-forest-900/8 p-2 text-forest-800 transition hover:bg-forest-900/15"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <HollyBranchSvg className="my-3 h-8 w-24 opacity-80" />

        {isLocked ? (
          <div className="rounded-2xl border border-gold-400/40 bg-white/70 p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest-900 text-gold-300">
              <Lock className="h-5 w-5" />
            </div>
            <p className="mt-3 text-sm font-medium text-forest-900">
              ¡Paciencia, Pollico! Esta casilla se abre el{' '}
              <span className="font-semibold text-burgundy-700">
                {entry.day} de diciembre a las 00:00
              </span>{' '}
              (hora de España).
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold-300/35 px-4 py-1.5 text-xs font-semibold text-forest-950">
              <Clock className="h-3.5 w-3.5 text-burgundy-700" />
              <span>Falta: {formatCountdown(msLeft)}</span>
            </div>
          </div>
        ) : entry.status === 'pending' ? (
          <div className="rounded-2xl border border-dashed border-gold-500/60 bg-white/70 p-6 text-center">
            <WaxSealSvg className="mx-auto h-14 w-14" />
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-burgundy-600/10 px-3 py-1 text-xs font-semibold text-burgundy-700">
              <Gift className="h-3.5 w-3.5" />
              Regalo en preparación
            </div>
            <p className="mt-3 text-sm leading-relaxed text-forest-900">
              {entry.pendingNote ??
                'Pimpollo todavía está envolviendo esta sorpresa. ¡Vuelve un poquito más tarde!'}
            </p>
          </div>
        ) : (
          <div className="mt-2 space-y-5">
            <MediaRenderer
              blocks={entry.blocks}
              isRedeemed={isRedeemed}
              onMediaPlay={onMediaPlay}
            />

            <div
              className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                isRedeemed
                  ? 'border-emerald-600/35 bg-emerald-50/80'
                  : 'border-gold-500/45 bg-gold-300/18'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <div
                  className={`mt-0.5 rounded-full p-1.5 ${
                    isRedeemed
                      ? 'bg-emerald-600/15 text-emerald-800'
                      : 'bg-amber-500/20 text-amber-900'
                  }`}
                >
                  {isRedeemed ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Ticket className="h-4 w-4" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wide uppercase text-forest-950">
                    {isRedeemed ? 'Estado: Canjeado' : 'Estado: Sin canjear'}
                  </p>
                  <p className="text-xs text-forest-800/85">
                    {isRedeemed
                      ? 'Ya habéis disfrutado o utilizado este regalo.'
                      : 'Pendiente de utilizar o disfrutar estas Navidades.'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleRedeem(entry.day)}
                className={`shrink-0 cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  isRedeemed
                    ? 'border border-emerald-700/30 bg-white/80 text-emerald-900 hover:bg-white'
                    : 'bg-burgundy-600 text-cream-50 shadow-sm hover:bg-burgundy-700'
                }`}
              >
                {isRedeemed ? 'Marcar sin canjear' : 'Marcar como canjeado'}
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full cursor-pointer rounded-2xl border border-forest-900/15 bg-forest-900/6 py-3 text-sm font-semibold text-forest-900 transition hover:bg-forest-900/12"
        >
          Volver al calendario
        </button>
      </div>
    </div>
  );
}
