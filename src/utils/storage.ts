import { APP_CONFIG } from '../config/appConfig';
import type { GiftRedeemStatus } from '../types/calendar';

const STORAGE_KEYS = {
  authenticated: 'pimpollo_advent_auth_v1',
  openedDays: 'pimpollo_advent_opened_days_v1',
  redeemedStatuses: 'pimpollo_advent_redeemed_status_v1',
} as const;

export function loadAuthState(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.authenticated) === 'true';
  } catch {
    return false;
  }
}

export function saveAuthState(isAuth: boolean): void {
  try {
    if (isAuth) {
      window.localStorage.setItem(STORAGE_KEYS.authenticated, 'true');
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.authenticated);
    }
  } catch {
    // Silencioso en modos privados sin almacenamiento
  }
}

export function loadOpenedDays(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.openedDays);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 24);
  } catch {
    return [];
  }
}

export function saveOpenedDays(days: number[]): void {
  try {
    const unique = Array.from(new Set(days)).sort((a, b) => a - b);
    window.localStorage.setItem(STORAGE_KEYS.openedDays, JSON.stringify(unique));
  } catch {
    // Silencioso
  }
}

export function clearOpenedDays(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.openedDays);
  } catch {
    // Silencioso
  }
}

function buildDefaultRedeemedStatuses(): Record<number, GiftRedeemStatus> {
  const initial: Record<number, GiftRedeemStatus> = {};
  for (let day = 1; day <= APP_CONFIG.totalDays; day += 1) {
    initial[day] = 'sin canjear';
  }
  return initial;
}

export function loadRedeemedStatuses(): Record<number, GiftRedeemStatus> {
  const defaults = buildDefaultRedeemedStatuses();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.redeemedStatuses);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEYS.redeemedStatuses, JSON.stringify(defaults));
      return defaults;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      window.localStorage.setItem(STORAGE_KEYS.redeemedStatuses, JSON.stringify(defaults));
      return defaults;
    }

    const record = parsed as Record<string, unknown>;
    let needsSync = false;
    for (let day = 1; day <= APP_CONFIG.totalDays; day += 1) {
      const val = record[String(day)];
      if (val === 'canjeado' || val === 'sin canjear') {
        defaults[day] = val;
      } else {
        needsSync = true;
      }
    }

    if (needsSync) {
      window.localStorage.setItem(STORAGE_KEYS.redeemedStatuses, JSON.stringify(defaults));
    }
    return defaults;
  } catch {
    return defaults;
  }
}

export function saveRedeemedStatuses(statuses: Record<number, GiftRedeemStatus>): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.redeemedStatuses, JSON.stringify(statuses));
  } catch {
    // Silencioso
  }
}
