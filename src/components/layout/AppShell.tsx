import type { ReactNode } from 'react';
import { LogOut, Volume2, VolumeX } from 'lucide-react';
import { APP_CONFIG } from '../../config/appConfig';
import type { SectionDefinition, SectionId } from '../../types/calendar';
import type { MadridDateParts } from '../../utils/time';
import { Navbar } from './Navbar';

interface AppShellProps {
  sections: SectionDefinition[];
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
  nowMadrid: MadridDateParts;
  isAmbientPlaying: boolean;
  ambientHasError: boolean;
  onToggleAmbient: () => void;
  onLogout: () => void;
  children: ReactNode;
}

export function AppShell({
  sections,
  activeSection,
  onSelectSection,
  nowMadrid,
  isAmbientPlaying,
  ambientHasError,
  onToggleAmbient,
  onLogout,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-dvh pb-24 md:pb-12">
      <header className="sticky top-0 z-20 border-b border-gold-400/15 bg-forest-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-wider text-gold-300/90 uppercase">
              Para {APP_CONFIG.recipientName}
            </p>
            <h1 className="font-display truncate text-lg font-semibold text-cream-50 sm:text-xl">
              {APP_CONFIG.appName}
            </h1>
          </div>

          <div className="hidden md:block">
            <Navbar
              sections={sections}
              activeSection={activeSection}
              onSelectSection={onSelectSection}
              nowMadrid={nowMadrid}
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleAmbient}
              title={
                ambientHasError
                  ? 'Añade tu música en public/media/ambient/navidad-suave.mp3'
                  : isAmbientPlaying
                    ? 'Silenciar música ambiental'
                    : 'Reproducir música ambiental'
              }
              aria-label={isAmbientPlaying ? 'Silenciar música' : 'Activar música'}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition ${
                isAmbientPlaying
                  ? 'border-gold-400/60 bg-gold-400/15 text-gold-300'
                  : 'border-cream-200/20 bg-forest-900/80 text-cream-200/85 hover:border-gold-400/40 hover:text-cream-50'
              }`}
            >
              {isAmbientPlaying ? (
                <Volume2 className="h-4 w-4 animate-pulse" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">
                {isAmbientPlaying ? 'Sonando' : 'Música'}
              </span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              title="Bloquear calendario"
              aria-label="Cerrar sesión"
              className="inline-flex cursor-pointer items-center justify-center rounded-full border border-cream-200/15 bg-forest-900/70 p-2 text-cream-200/75 transition hover:border-burgundy-500/50 hover:text-cream-50"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {ambientHasError && (
        <div className="mx-auto mt-3 max-w-5xl px-4 sm:px-6">
          <p className="rounded-xl border border-gold-400/30 bg-forest-900/90 px-3.5 py-2 text-xs text-cream-200/90">
            Falta el archivo de música ambiental en{' '}
            <code className="text-gold-300">public/{APP_CONFIG.ambientAudioSrc}</code>. Cuando lo subas, sonará aquí al pulsar el botón.
          </p>
        </div>
      )}

      <main className="mx-auto max-w-5xl px-4 pt-5 sm:px-6 sm:pt-8">{children}</main>

      <div className="md:hidden">
        <Navbar
          sections={sections}
          activeSection={activeSection}
          onSelectSection={onSelectSection}
          nowMadrid={nowMadrid}
        />
      </div>
    </div>
  );
}
