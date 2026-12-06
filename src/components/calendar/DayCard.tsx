import { Check, CheckCircle2, Gift, Lock, Sparkles, Clock, Ticket } from 'lucide-react';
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
  isRedeemed: boolean;
  isNextToUnlock: boolean;
  nowMadrid: MadridDateParts;
  onSelect: (entry: DayEntry, unlockState: DayUnlockState) => void;
}

export function DayCard({
  entry,
  unlockState,
  isOpened,
  isRedeemed,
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
      className={`paper-card group relative flex min-h-[144px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-4 text-left text-forest-950 transition active:scale-[0.98] ${
        isToday && !isOpened
          ? 'today-glow border-gold-400'
          : isRedeemed && !isPending
            ? 'border-emerald-600/45 opacity-90 hover:opacity-100'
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

        {isPending ? (
          <p className="mt-1 text-[11px] font-medium text-forest-700/80">
            Aún estoy envolviendo tu sorpresa
          </p>
        ) : (
          <div className="mt-2 flex items-center justify-between gap-1.5">
            {isRedeemed ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-600/35 bg-emerald-600/14 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                <CheckCircle2 className="h-3 w-3 shrink-0" />
                Canjeado
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-600/35 bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
                <Ticket className="h-3 w-3 shrink-0" />
                Sin canjear
              </span>
            )}
          </div>
        )}
      </div>
    </button>
  );
}
