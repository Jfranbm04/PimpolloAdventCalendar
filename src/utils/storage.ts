const STORAGE_KEYS = {
  authenticated: 'pimpollo_advent_auth_v1',
  openedDays: 'pimpollo_advent_opened_days_v1',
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
