import React from 'react';

export type NavTarget = 'hoy' | 'quiz' | 'contradicciones' | 'archivo' | 'guardados';

interface HeaderProps {
  onNavigate: (target: NavTarget) => void;
  onRandomPassage: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, onRandomPassage }) => {
  return (
    <header className="border-b border-stone-200 dark:border-stone-800 bg-[#F9F8F6] dark:bg-[#111110]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('hoy')}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#93C5FD]"
        >
          Códice Crítico
        </button>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600 dark:text-stone-400"
        >
          <button
            type="button"
            onClick={() => onNavigate('hoy')}
            className="hover:text-stone-900 dark:hover:text-stone-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Hoy
          </button>
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="hover:text-stone-900 dark:hover:text-stone-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Quiz
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contradicciones')}
            className="hover:text-stone-900 dark:hover:text-stone-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Contradicciones
          </button>
          <button
            type="button"
            onClick={() => onNavigate('archivo')}
            className="hover:text-stone-900 dark:hover:text-stone-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Archivo
          </button>
          <button
            type="button"
            onClick={() => onNavigate('guardados')}
            className="hover:text-stone-900 dark:hover:text-stone-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Guardados
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onRandomPassage}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Cita aleatoria
          </button>
        </div>
      </div>
    </header>
  );
};
