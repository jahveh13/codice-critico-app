import React from 'react';
import { Bookmark, BookOpen, HelpCircle, Library, Scale } from 'lucide-react';
import { NavTarget } from './Header';

interface MobileBottomNavProps {
  activeSection: NavTarget;
  savedCount: number;
  onNavigate: (target: NavTarget) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeSection,
  savedCount,
  onNavigate,
}) => {
  const items: {
    id: NavTarget;
    label: string;
    icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  }[] = [
    { id: 'hoy', label: 'Hoy', icon: BookOpen },
    { id: 'quiz', label: 'Quiz', icon: HelpCircle },
    { id: 'contradicciones', label: 'Comparar', icon: Scale },
    { id: 'archivo', label: 'Archivo', icon: Library },
    {
      id: 'guardados',
      label: savedCount > 0 ? `Guard. (${savedCount})` : 'Guardados',
      icon: Bookmark,
    },
  ];

  return (
    <nav
      aria-label="Navegación móvil inferior"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-stone-200 dark:border-stone-800 bg-[#F9F8F6]/95 dark:bg-[#111110]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 px-1 transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#1E3A8A] dark:text-[#93C5FD] font-semibold'
                  : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" aria-hidden={true} />
              <span className="text-[10px] leading-none truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
