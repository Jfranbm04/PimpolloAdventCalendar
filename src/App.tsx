import { useCallback, useState } from 'react';
import { APP_SECTIONS } from './config/sections';
import { ADVENT_DAYS } from './data/days';
import { GALLERY_ITEMS } from './data/gallery';
import { useAdventClock } from './hooks/useAdventClock';
import { useAmbientAudio } from './hooks/useAmbientAudio';
import { useAuth } from './hooks/useAuth';
import type { DayEntry, DayUnlockState, GiftRedeemStatus, SectionId } from './types/calendar';
import {
  clearOpenedDays,
  loadOpenedDays,
  loadRedeemedStatuses,
  saveOpenedDays,
  saveRedeemedStatuses,
} from './utils/storage';
import { LoginScreen } from './components/auth/LoginScreen';
import { AdventGrid } from './components/calendar/AdventGrid';
import { DayModal } from './components/calendar/DayModal';
import { PreviewDateBar } from './components/dev/PreviewDateBar';
import { GallerySection } from './components/gallery/GallerySection';
import { AppShell } from './components/layout/AppShell';

export function App() {
  const { isAuthenticated, login, logout } = useAuth();
  const { nowMadrid, simulatedIso, setSimulatedIso, isSimulated, canPreview } = useAdventClock();
  const ambient = useAmbientAudio();

  const [activeSection, setActiveSection] = useState<SectionId>('calendar');
  const [openedDays, setOpenedDays] = useState<number[]>(() => loadOpenedDays());
  const [redeemedStatuses, setRedeemedStatuses] = useState<Record<number, GiftRedeemStatus>>(() =>
    loadRedeemedStatuses(),
  );
  const [selectedDay, setSelectedDay] = useState<{
    entry: DayEntry;
    state: DayUnlockState;
  } | null>(null);

  const handleSelectDay = useCallback((entry: DayEntry, state: DayUnlockState) => {
    setSelectedDay({ entry, state });
    if (state !== 'locked') {
      setOpenedDays((prev) => {
        if (prev.includes(entry.day)) return prev;
        const next = [...prev, entry.day];
        saveOpenedDays(next);
        return next;
      });
    }
  }, []);

  const handleToggleRedeem = useCallback((day: number) => {
    setRedeemedStatuses((prev) => {
      const current = prev[day] ?? 'sin canjear';
      const next: Record<number, GiftRedeemStatus> = {
        ...prev,
        [day]: current === 'canjeado' ? 'sin canjear' : 'canjeado',
      };
      saveRedeemedStatuses(next);
      return next;
    });
  }, []);

  const handleResetOpenedDays = useCallback(() => {
    clearOpenedDays();
    setOpenedDays([]);
  }, []);

  if (!isAuthenticated) {
    return <LoginScreen onLogin={login} />;
  }

  const gallerySection = APP_SECTIONS.find((s) => s.id === 'gallery') ?? {
    id: 'gallery',
    label: 'Recuerdos',
    iconName: 'images' as const,
    unlockAt: null,
  };

  return (
    <>
      <AppShell
        sections={APP_SECTIONS}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        nowMadrid={nowMadrid}
        isAmbientPlaying={ambient.isPlaying}
        ambientHasError={ambient.hasError}
        onToggleAmbient={ambient.togglePlay}
        onLogout={() => {
          ambient.pauseForMedia();
          logout();
        }}
      >
        {activeSection === 'calendar' && (
          <AdventGrid
            days={ADVENT_DAYS}
            openedDays={openedDays}
            redeemedStatuses={redeemedStatuses}
            nowMadrid={nowMadrid}
            onSelectDay={handleSelectDay}
          />
        )}

        {activeSection === 'gallery' && (
          <GallerySection
            section={gallerySection}
            items={GALLERY_ITEMS}
            nowMadrid={nowMadrid}
            onMediaPlay={ambient.pauseForMedia}
          />
        )}
      </AppShell>

      <DayModal
        entry={selectedDay?.entry ?? null}
        unlockState={selectedDay?.state ?? null}
        isRedeemed={selectedDay ? redeemedStatuses[selectedDay.entry.day] === 'canjeado' : false}
        nowMadrid={nowMadrid}
        onClose={() => setSelectedDay(null)}
        onToggleRedeem={handleToggleRedeem}
        onMediaPlay={ambient.pauseForMedia}
      />

      {canPreview && (
        <PreviewDateBar
          nowMadrid={nowMadrid}
          isSimulated={isSimulated}
          simulatedIso={simulatedIso}
          onChangeSimulatedIso={setSimulatedIso}
          onResetOpenedDays={handleResetOpenedDays}
        />
      )}
    </>
  );
}

export default App;
