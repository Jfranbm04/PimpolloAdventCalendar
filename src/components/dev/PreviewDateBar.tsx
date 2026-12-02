import { useState } from 'react';
import { CalendarClock, RotateCcw, SlidersHorizontal, Trash2 } from 'lucide-react';
import { APP_CONFIG } from '../../config/appConfig';
import { formatMadridDateLabel, type MadridDateParts } from '../../utils/time';

interface PreviewDateBarProps {
  nowMadrid: MadridDateParts;
  isSimulated: boolean;
  simulatedIso: string | null;
  onChangeSimulatedIso: (iso: string | null) => void;
  onResetOpenedDays: () => void;
}

const QUICK_DATES = [
  { label: '1 dic', iso: `${APP_CONFIG.year}-12-01T10:00:00` },
  { label: '2 dic', iso: `${APP_CONFIG.year}-12-02T21:00:00` },
  { label: '12 dic', iso: `${APP_CONFIG.year}-12-12T12:00:00` },
  { label: '24 dic', iso: `${APP_CONFIG.year}-12-24T00:05:00` },
];

export function PreviewDateBar({
  nowMadrid,
  isSimulated,
  simulatedIso,
  onChangeSimulatedIso,
  onResetOpenedDays,
}: PreviewDateBarProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-3 bottom-20 z-40 md:bottom-4">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold-400/50 bg-forest-900/95 px-3 py-2 text-[11px] font-semibold text-gold-300 shadow-lg backdrop-blur-md transition hover:bg-forest-800"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>{isSimulated ? `Sim: ${formatMadridDateLabel(nowMadrid)}` : 'Preview fechas'}</span>
        </button>
      ) : (
        <div className="w-72 rounded-2xl border border-gold-400/45 bg-forest-900/95 p-3.5 text-cream-100 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300">
              <CalendarClock className="h-3.5 w-3.5" />
              Modo pruebas (España)
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="cursor-pointer text-xs font-semibold text-cream-200/70 hover:text-cream-50"
            >
              Cerrar
            </button>
          </div>

          <p className="mt-1.5 text-[11px] text-cream-200/80">
            Reloj activo: <strong className="text-cream-50">{formatMadridDateLabel(nowMadrid)}</strong>
          </p>

          <div className="mt-2.5 grid grid-cols-4 gap-1.5">
            {QUICK_DATES.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => onChangeSimulatedIso(preset.iso)}
                className={`cursor-pointer rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                  simulatedIso === preset.iso
                    ? 'bg-gold-400 text-forest-950'
                    : 'bg-forest-800 text-cream-100 hover:bg-forest-700'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <label className="mt-2.5 block text-[11px] text-cream-200/75">
            Fecha/hora exacta:
            <input
              type="datetime-local"
              value={simulatedIso ? simulatedIso.slice(0, 16) : ''}
              onChange={(e) => {
                const val = e.target.value;
                onChangeSimulatedIso(val ? `${val}:00` : null);
              }}
              className="mt-1 w-full rounded-lg border border-gold-400/30 bg-forest-950 px-2.5 py-1.5 text-xs text-cream-50 outline-none"
            />
          </label>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeSimulatedIso(null)}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-cream-200/20 bg-forest-950/80 px-2.5 py-1.5 text-[11px] font-semibold text-cream-100 hover:bg-forest-800"
            >
              <RotateCcw className="h-3 w-3" />
              Hora real
            </button>
            <button
              type="button"
              onClick={onResetOpenedDays}
              className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-lg border border-burgundy-500/40 bg-burgundy-700/40 px-2.5 py-1.5 text-[11px] font-semibold text-cream-50 hover:bg-burgundy-600/60"
            >
              <Trash2 className="h-3 w-3" />
              Reset días
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
