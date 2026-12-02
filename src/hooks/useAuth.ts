import { useCallback, useState } from 'react';
import { APP_CONFIG } from '../config/appConfig';
import { sha256Hex } from '../utils/hash';
import { loadAuthState, saveAuthState } from '../utils/storage';

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => loadAuthState());

  const login = useCallback(async (password: string): Promise<boolean> => {
    const clean = password.trim();
    if (!clean) return false;
    const digest = await sha256Hex(clean);
    const ok = digest === APP_CONFIG.passwordSha256;
    if (ok) {
      saveAuthState(true);
      setIsAuthenticated(true);
    }
    return ok;
  }, []);

  const logout = useCallback(() => {
    saveAuthState(false);
    setIsAuthenticated(false);
  }, []);

  return {
    isAuthenticated,
    login,
    logout,
  };
}
