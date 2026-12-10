import React from 'react';
import { ChevronLeft, ChevronRight, Moon, Sun, Type } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

export type FontScale = 'normal' | 'large' | 'xlarge';

interface UtilityBarProps {
  formattedDate: string;
  dayOffset: number;
  isManualSelection: boolean;
  readCount: number;
  totalCount: number;
  isDark: boolean;
  fontScale: FontScale;
  onPrevDay: () => void;
  onNextDay: () => void;
  onResetToday: () => void;
  onToggleTheme: () => void;
  onCycleFontScale: () => void;
}

const FONT_SCALE_LABELS: Record<FontScale, string> = {
  normal: 'Normal',
  large: 'Grande',
  xlarge: 'Amplio',
};

export const UtilityBar: React.FC<UtilityBarProps> = ({
  formattedDate,
  dayOffset,
  isManualSelection,
  readCount,
  totalCount,
  isDark,
  fontScale,
  onPrevDay,
  onNextDay,
  onResetToday,
  onToggleTheme,
  onCycleFontScale,
}) => {
  return (
    <div className="border-b border-stone-200 dark:border-stone-800 bg-[#F2F0EC] dark:bg-[#171615]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-stone-600 dark:text-stone-400">
        {/* Operational Unboxed Metadata */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="capitalize font-medium text-stone-800 dark:text-stone-200">
            {formattedDate}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            Leídos: {readCount}/{totalCount}
          </span>
          {isManualSelection && (
            <>
              <span aria-hidden="true">·</span>
              <span>Vista de archivo</span>
            </>
          )}
        </div>

        {/* Day Navigation, Font Size, Install & Theme Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center border border-stone-300 dark:border-stone-700 rounded-md bg-white dark:bg-[#1A1918]">
            <button
              type="button"
              onClick={onPrevDay}
              aria-label="Pasaje del día anterior"
              className="min-h-[40px] px-2.5 py-1.5 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 rounded-l-md transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Anterior</span>
            </button>
            <button
              type="button"
              onClick={onResetToday}
              disabled={dayOffset === 0 && !isManualSelection}
              className={`min-h-[40px] px-3 py-1.5 border-x border-stone-300 dark:border-stone-700 font-medium transition-colors whitespace-nowrap shrink-0 ${
                dayOffset === 0 && !isManualSelection
                  ? 'text-stone-400 dark:text-stone-500 cursor-default'
                  : 'text-[#1E3A8A] dark:text-[#93C5FD] hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer'
              }`}
            >
              Hoy
            </button>
            <button
              type="button"
              onClick={onNextDay}
              aria-label="Pasaje del día siguiente"
              className="min-h-[40px] px-2.5 py-1.5 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 rounded-r-md transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1"
            >
              <span className="hidden sm:inline">Siguiente</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onCycleFontScale}
            aria-label={`Tamaño de lectura: ${FONT_SCALE_LABELS[fontScale]}. Tocar para cambiar`}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1A1918] text-stone-700 dark:text-stone-200 hover:border-stone-500 dark:hover:border-stone-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Type className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Texto: {FONT_SCALE_LABELS[fontScale]}</span>
          </button>

          <PWAInstallButton />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1A1918] text-stone-700 dark:text-stone-200 hover:border-stone-500 dark:hover:border-stone-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Claro</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Oscuro</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
