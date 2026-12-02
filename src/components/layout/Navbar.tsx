import { CalendarDays, Gift, Heart, Images, Lock, Sparkles } from 'lucide-react';
import type { SectionDefinition, SectionId } from '../../types/calendar';
import type { MadridDateParts } from '../../utils/time';
import { isSectionUnlocked } from '../../utils/time';

interface NavbarProps {
  sections: SectionDefinition[];
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
  nowMadrid: MadridDateParts;
}

function SectionIcon({
  iconName,
  className,
}: {
  iconName: SectionDefinition['iconName'];
  className?: string;
}) {
  switch (iconName) {
    case 'calendar':
      return <CalendarDays className={className} />;
    case 'images':
      return <Images className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'gift':
      return <Gift className={className} />;
    case 'sparkles':
    default:
      return <Sparkles className={className} />;
  }
}

export function Navbar({
  sections,
  activeSection,
  onSelectSection,
  nowMadrid,
}: NavbarProps) {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-gold-400/20 bg-forest-950/92 px-3 pt-2 pb-[calc(0.55rem+env(safe-area-inset-bottom))] backdrop-blur-md md:static md:border-t-0 md:border-b md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none"
    >
      <div className="mx-auto flex max-w-md items-center justify-around gap-2 md:max-w-none md:justify-start">
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          const unlocked = isSectionUnlocked(section.unlockAt, nowMadrid);

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onSelectSection(section.id)}
              className={`group relative flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold transition md:flex-initial md:text-sm ${
                isActive
                  ? 'bg-cream-100 text-forest-950 shadow-md shadow-black/25'
                  : 'text-cream-200/80 hover:bg-forest-800/70 hover:text-cream-50'
              }`}
            >
              <SectionIcon iconName={section.iconName} className="h-4 w-4 shrink-0" />
              <span>{section.label}</span>
              {!unlocked && (
                <Lock
                  aria-label="Sección bloqueada"
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive ? 'text-burgundy-600' : 'text-gold-400'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
