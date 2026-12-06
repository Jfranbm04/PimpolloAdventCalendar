import { useMemo } from 'react';
import { CheckCircle2, Sparkles, Ticket } from 'lucide-react';
import { APP_CONFIG } from '../../config/appConfig';
import type { DayEntry, DayUnlockState, GiftRedeemStatus } from '../../types/calendar';
import {
  formatCountdown,
  getDayOpenParts,
  getDayUnlockState,
  getMsUntilTarget,
  type MadridDateParts,
} from '../../utils/time';
import { StarBurstSvg } from '../illustrations/ChristmasMotifs';
import { DayCard } from './DayCard';

interface AdventGridProps {
  days: DayEntry[];
  openedDays: number[];
  redeemedStatuses: Record<number, GiftRedeemStatus>;
  nowMadrid: MadridDateParts;
  onSelectDay: (entry: DayEntry, unlockState: DayUnlockState) => void;
}

export function AdventGrid({
  days,
  openedDays,
  redeemedStatuses,
  nowMadrid,
  onSelectDay,
}: AdventGridProps) {
  const states = useMemo(
    () => days.map((d) => ({ entry: d, state: getDayUnlockState(d.day, nowMadrid) })),
    [days, nowMadrid],
  );

  const unlockedCount = states.filter((s) => s.state !== 'locked').length;
  const readyUnlockedDays = states.filter(
    (s) => s.state !== 'locked' && s.entry.status === 'ready',
  );
  const redeemedCount = readyUnlockedDays.filter(
    (s) => redeemedStatuses[s.entry.day] === 'canjeado',
  ).length;
  const pendingRedeemCount = readyUnlockedDays.length - redeemedCount;
  const nextLocked = states.find((s) => s.state === 'locked');
  const nextMs = nextLocked
    ? getMsUntilTarget(getDayOpenParts(nextLocked.entry.day), nowMadrid)
    : 0;

  return (
    <section aria-label="Calendario de adviento">
      <div className="mb-6 overflow-hidden rounded-3xl border border-gold-400/25 bg-forest-900/75 p-5 shadow-xl sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold-300 uppercase">
              <StarBurstSvg className="h-4 w-4" />
              <span>Diciembre {APP_CONFIG.year}</span>
            </div>
            <h2 className="font-display mt-1.5 text-2xl font-semibold text-cream-50 sm:text-3xl">
              24 días contigo, {APP_CONFIG.recipientName}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-cream-200/80 sm:text-sm">
              Cada casilla se abre a las 00:00. Tienes {unlockedCount} de 24 disponibles
              {openedDays.length > 0 ? ` y ya has abierto ${openedDays.length}` : ''}.
            </p>
            {readyUnlockedDays.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {redeemedCount} {redeemedCount === 1 ? 'canjeado' : 'canjeados'}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-gold-400/15 px-3 py-1 text-xs font-semibold text-gold-300">
                  <Ticket className="h-3.5 w-3.5" />
                  {pendingRedeemCount} sin canjear
                </span>
              </div>
            )}
          </div>

          {nextLocked ? (
            <div className="shrink-0 rounded-2xl border border-gold-400/30 bg-forest-950/75 px-4 py-3 text-left sm:text-right">
              <p className="text-[11px] font-semibold tracking-wide text-gold-300/90 uppercase">
                Próxima sorpresa (Día {nextLocked.entry.day})
              </p>
              <p className="font-display mt-0.5 text-lg font-semibold text-cream-50">
                {formatCountdown(nextMs)}
              </p>
            </div>
          ) : (
            <div className="inline-flex shrink-0 items-center gap-2 rounded-2xl border border-gold-400/40 bg-gold-400/15 px-4 py-3 text-xs font-semibold text-gold-300">
              <Sparkles className="h-4 w-4" />
              ¡Todos los días desbloqueados!
            </div>
          )}
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-forest-950/90">
          <div
            className="h-full rounded-full bg-gradient-to-r from-burgundy-500 via-gold-400 to-gold-300 transition-all duration-500"
            style={{ width: `${Math.round((unlockedCount / 24) * 100)}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {states.map(({ entry, state }) => (
          <DayCard
            key={entry.day}
            entry={entry}
            unlockState={state}
            isOpened={openedDays.includes(entry.day)}
            isRedeemed={redeemedStatuses[entry.day] === 'canjeado'}
            isNextToUnlock={nextLocked?.entry.day === entry.day}
            nowMadrid={nowMadrid}
            onSelect={onSelectDay}
          />
        ))}
      </div>
    </section>
  );
}
