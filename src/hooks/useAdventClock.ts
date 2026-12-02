import { useEffect, useMemo, useState } from 'react';
import {
  getMadridDateParts,
  parseMadridIsoString,
  type MadridDateParts,
} from '../utils/time';

function readInitialSimDate(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const sim = params.get('simDate');
  if (sim && parseMadridIsoString(sim)) {
    return sim;
  }
  return null;
}

function isPreviewModeEnabled(): boolean {
  if (import.meta.env.DEV) return true;
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('preview') === '1' || params.has('simDate');
}

export function useAdventClock() {
  const [realNow, setRealNow] = useState<Date>(() => new Date());
  const [simulatedIso, setSimulatedIso] = useState<string | null>(() => readInitialSimDate());
  const canPreview = useMemo(() => isPreviewModeEnabled(), []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRealNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const nowMadrid: MadridDateParts = useMemo(() => {
    if (simulatedIso) {
      const parsed = parseMadridIsoString(simulatedIso);
      if (parsed) return parsed;
    }
    return getMadridDateParts(realNow);
  }, [realNow, simulatedIso]);

  return {
    nowMadrid,
    simulatedIso,
    setSimulatedIso,
    isSimulated: simulatedIso !== null,
    canPreview,
  };
}
