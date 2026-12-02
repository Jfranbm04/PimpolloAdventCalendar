import { APP_CONFIG } from '../config/appConfig';
import type { DayUnlockState } from '../types/calendar';

export interface MadridDateParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

const madridFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: APP_CONFIG.timezone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

/**
 * Extrae año/mes/día/hora/minuto/segundo en hora fija de España (Europe/Madrid).
 */
export function getMadridDateParts(date: Date): MadridDateParts {
  const parts = madridFormatter.formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes): number => {
    const found = parts.find((p) => p.type === type)?.value ?? '0';
    return Number.parseInt(found, 10);
  };

  const rawHour = read('hour');
  return {
    year: read('year'),
    month: read('month'),
    day: read('day'),
    hour: rawHour === 24 ? 0 : rawHour,
    minute: read('minute'),
    second: read('second'),
  };
}

/**
 * Convierte partes de fecha en horario de Madrid a un valor numérico comparable
 * (milisegundos virtuales en reloj Madrid, ideal para comparar y calcular cuentas atrás sin líos de DST).
 */
export function madridPartsToComparableMs(parts: MadridDateParts): number {
  return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
}

/**
 * Parsea un string ISO local de Madrid ('2026-12-24T00:00:00') a MadridDateParts.
 */
export function parseMadridIsoString(isoLocal: string): MadridDateParts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(isoLocal.trim());
  if (!match) return null;
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    hour: Number(match[4] ?? 0),
    minute: Number(match[5] ?? 0),
    second: Number(match[6] ?? 0),
  };
}

export function getDayOpenParts(day: number): MadridDateParts {
  return {
    year: APP_CONFIG.year,
    month: APP_CONFIG.month,
    day,
    hour: 0,
    minute: 0,
    second: 0,
  };
}

/**
 * Determina el estado de un día (1..24) comparando la fecha/hora actual en España
 * frente a las 00:00:00 de ese día de diciembre.
 */
export function getDayUnlockState(day: number, nowMadrid: MadridDateParts): DayUnlockState {
  const openMs = madridPartsToComparableMs(getDayOpenParts(day));
  const nowMs = madridPartsToComparableMs(nowMadrid);

  if (nowMs < openMs) {
    return 'locked';
  }

  if (
    nowMadrid.year === APP_CONFIG.year &&
    nowMadrid.month === APP_CONFIG.month &&
    nowMadrid.day === day
  ) {
    return 'available_today';
  }

  return 'unlocked_past';
}

export function isSectionUnlocked(
  unlockAt: string | null | undefined,
  nowMadrid: MadridDateParts,
): boolean {
  if (unlockAt === undefined) return true;
  if (unlockAt === null) return false;
  const target = parseMadridIsoString(unlockAt);
  if (!target) return false;
  return madridPartsToComparableMs(nowMadrid) >= madridPartsToComparableMs(target);
}

export function getMsUntilTarget(
  target: MadridDateParts,
  nowMadrid: MadridDateParts,
): number {
  return Math.max(0, madridPartsToComparableMs(target) - madridPartsToComparableMs(nowMadrid));
}

export function formatCountdown(ms: number): string {
  if (ms <= 0) return '¡Disponible ya!';
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) {
    return `${days}d ${hours}h ${String(minutes).padStart(2, '0')}m`;
  }
  return `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
}

export function formatMadridDateLabel(parts: MadridDateParts): string {
  const months = [
    'ene', 'feb', 'mar', 'abr', 'may', 'jun',
    'jul', 'ago', 'sep', 'oct', 'nov', 'dic',
  ];
  const m = months[Math.max(0, Math.min(11, parts.month - 1))];
  return `${parts.day} ${m} · ${String(parts.hour).padStart(2, '0')}:${String(parts.minute).padStart(2, '0')}`;
}
