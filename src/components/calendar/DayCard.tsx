import { Check, Gift, Lock, Sparkles, Clock } from 'lucide-react';
import type { DayEntry, DayUnlockState } from '../../types/calendar';
import {
  formatCountdown,
  getDayOpenParts,
  getMsUntilTarget,
  type MadridDateParts,
} from '../../utils/time';

interface DayCardProps {
  entry: DayEntry;
  unlockState: DayUnlockState;
  isOpened: boolean;
  isNextToUnlock: boolean;
  nowMadrid: MadridDateParts;
  onSelect: (entry: DayEntry, unlockState: DayUnlockState) => void;
}

export function DayCard({
  entry,
  unlockState,
  isOpened,
  isNextToUnlock,
  nowMadrid,
  onSelect,
}: DayCardProps) {
  const isLocked = unlockState === 'locked';
  const isToday = unlockState === 'available_today';
  const isPending = entry.status === 'pending';

  const msLeft = isLocked
    ? getMsUntilTarget(getDayOpenParts(entry.day), nowMadrid)
    : 0;

  if (isLocked) {
    return (
      <button
        type="button"
        onClick={() => onSelect(entry, unlockState)}
        className="group relative flex min-h-[132px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-gold-400/18 bg-forest-900/75 p-4 text-left transition active:scale-[0.98] hover:border-gold-400/35 hover:bg-forest-800/80"
      >
        <div className="flex items-start justify-between">
          <span className="font-display text-3xl font-semibold text-cream-200/45">
            {entry.day}
          </span>
          <span className="rounded-full bg-forest-950/75 p-2 text-gold-400/75">
            <Lock className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="mt-3">
          {isNextToUnlock ? (
            <div className="inline-flex items-center gap-1 rounded-full bg-gold-400/15 px-2.5 py-1 text-[11px] font-semibold text-gold-300">
              <Clock className="h-3 w-3 shrink-0" />
              <span>{formatCountdown(msLeft)}</span>
            </div>
          ) : (
            <span className="text-xs font-medium text-cream-200/55">
              Abre el {entry.day} dic
            </span>
          )}
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(entry, unlockState)}
      className={`paper-card group relative flex min-h-[132px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-4 text-left text-forest-950 transition active:scale-[0.98] ${
        isToday && !isOpened
          ? 'today-glow border-gold-400'
          : isOpened
            ? 'border-gold-400/45 opacity-95 hover:opacity-100'
            : 'border-gold-400/60 shadow-lg hover:-translate-y-0.5'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-display text-3xl font-semibold text-forest-950">
          {entry.day}
        </span>

        {isOpened ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-forest-700/12 px-2.5 py-1 text-[11px] font-semibold text-forest-800">
            <Check className="h-3 w-3" />
            Abierto
          </span>
        ) : isToday ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-burgundy-600 px-2.5 py-1 text-[11px] font-semibold text-cream-50 shadow-sm">
            <Sparkles className="h-3 w-3" />
            ¡Hoy!
          </span>
        ) : (
          <span className="rounded-full bg-burgundy-600/12 p-2 text-burgundy-700">
            <Gift className="h-3.5 w-3.5" />
          </span>
        )}
      </div>

      <div className="mt-3">
        <p className="line-clamp-2 text-xs leading-snug font-semibold text-forest-900">
          {isPending ? 'En preparación...' : entry.title}
        </p>
        <p className="mt-1 text-[11px] font-medium text-forest-700/80">
          {isPending
            ? 'Pimpollo lo está envolviendo'
            : isOpened
              ? 'Toca para volver a ver'
              : 'Toca para abrir'}
        </p>
      </div>
    </button>
  );
}
