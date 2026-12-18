import { useEffect, useMemo, useState } from 'react';
import { ArchiveExplorer, ArchiveFilterTab, TestamentFilter } from './components/ArchiveExplorer';
import { BibleQuiz } from './components/BibleQuiz';
import { DailyBroadsheet } from './components/DailyBroadsheet';
import { Header, NavTarget } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OfflineIndicator } from './components/OfflineIndicator';
import { FontScale, UtilityBar } from './components/UtilityBar';
import { PassageCategory, PASSAGES } from './data/passages';
import {
  configureDailyNotifications,
  listenNotificationTap,
  loadNotificationSettings,
} from './utils/dailyNotifications';
import {
  formatSpanishDate,
  getDailyPassageByCategory,
  getDateForOffset,
} from './utils/datePassage';

const STORAGE_KEYS = {
  saved: 'codice_critico_saved_v1',
  read: 'codice_critico_read_v1',
  notes: 'codice_critico_notes_v1',
  theme: 'codice_critico_theme_v1',
  fontScale: 'codice_critico_font_scale_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const FONT_SCALE_ORDER: FontScale[] = ['normal', 'large', 'xlarge'];

export default function App() {
  const [dayOffset, setDayOffset] = useState(0);
  const [dailyMode, setDailyMode] = useState<PassageCategory>('contradictorio');
  const [manualPassageId, setManualPassageId] = useState<string | null>(null);
  const [activeNavSection, setActiveNavSection] = useState<NavTarget>('hoy');

  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.saved, [])
  );
  const [readIds, setReadIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.read, [])
  );
  const [notesById, setNotesById] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>(STORAGE_KEYS.notes, {})
  );
  const [fontScale, setFontScale] = useState<FontScale>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEYS.fontScale);
      if (stored === 'normal' || stored === 'large' || stored === 'xlarge') {
        return stored;
      }
    } catch {
      // ignore
    }
    return 'normal';
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEYS.theme);
      if (stored === 'dark') return true;
      if (stored === 'light') return false;
    } catch {
      // ignore storage errors
    }
    return false;
  });

  const [activeTab, setActiveTab] = useState<ArchiveFilterTab>('todos');
  const [testamentFilter, setTestamentFilter] = useState<TestamentFilter>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.fontScale, fontScale);
    } catch {
      // ignore
    }
  }, [fontScale]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.read, JSON.stringify(readIds));
    } catch {
      // ignore
    }
  }, [readIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notesById));
    } catch {
      // ignore
    }
  }, [notesById]);

  useEffect(() => {
    const settings = loadNotificationSettings();
    if (settings.enabled) {
      void configureDailyNotifications(settings);
    }

    let cleanup: (() => void) | undefined;
    void listenNotificationTap((passageId) => {
      setManualPassageId(passageId);
      setActiveNavSection('hoy');
      const el = document.getElementById('lectura-diaria');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }).then((fn) => {
      cleanup = fn;
    });

    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  const dailyContradiction = useMemo(
    () => getDailyPassageByCategory(dayOffset, 'contradictorio'),
    [dayOffset]
  );

  const activePassage = useMemo(() => {
    if (manualPassageId) {
      const found = PASSAGES.find((p) => p.id === manualPassageId);
      if (found) return found;
    }
    return getDailyPassageByCategory(dayOffset, dailyMode);
  }, [manualPassageId, dayOffset, dailyMode]);

  const editionDate = useMemo(() => getDateForOffset(dayOffset), [dayOffset]);
  const formattedDate = useMemo(() => formatSpanishDate(editionDate), [editionDate]);

  const editionLabel = useMemo(() => {
    if (manualPassageId) return 'Edición de archivo';
    if (dayOffset === 0) return 'Edición de hoy';
    if (dayOffset === -1) return 'Edición de ayer';
    if (dayOffset === 1) return 'Edición de mañana';
    return formattedDate;
  }, [manualPassageId, dayOffset, formattedDate]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (target: NavTarget) => {
    setActiveNavSection(target);
    switch (target) {
      case 'hoy':
        setManualPassageId(null);
        setDailyMode('contradictorio');
        setDayOffset(0);
        scrollToSection('lectura-diaria');
        break;
      case 'quiz':
        scrollToSection('quiz');
        break;
      case 'contradicciones':
        setActiveTab('contradictorio');
        scrollToSection('archivo');
        break;
      case 'archivo':
        setActiveTab('todos');
        scrollToSection('archivo');
        break;
      case 'guardados':
        setActiveTab('guardados');
        scrollToSection('archivo');
        break;
    }
  };

  const handleRandomPassage = () => {
    const candidates = PASSAGES.filter((p) => p.id !== activePassage.id);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] ?? PASSAGES[0];
    setManualPassageId(chosen.id);
    setActiveNavSection('hoy');
    scrollToSection('lectura-diaria');
  };

  const handleSelectPassageFromArchive = (id: string) => {
    setManualPassageId(id);
    setActiveNavSection('hoy');
    scrollToSection('lectura-diaria');
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleRead = (id: string) => {
    setReadIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveNote = (id: string, note: string) => {
    setNotesById((prev) => {
      const next = { ...prev };
      if (note.length === 0) {
        delete next[id];
      } else {
        next[id] = note;
      }
      return next;
    });
  };

  const handleCycleFontScale = () => {
    setFontScale((prev) => {
      const nextIdx = (FONT_SCALE_ORDER.indexOf(prev) + 1) % FONT_SCALE_ORDER.length;
      return FONT_SCALE_ORDER[nextIdx];
    });
  };

  const handleResetToday = () => {
    setManualPassageId(null);
    setDailyMode('contradictorio');
    setDayOffset(0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#141413] dark:bg-[#111110] dark:text-[#F4F3EF] pb-16 md:pb-0">
      <Header onNavigate={handleNavigate} onRandomPassage={handleRandomPassage} />

      <UtilityBar
        formattedDate={formattedDate}
        dayOffset={dayOffset}
        isManualSelection={manualPassageId !== null}
        readCount={readIds.length}
        totalCount={PASSAGES.length}
        isDark={isDark}
        fontScale={fontScale}
        onPrevDay={() => {
          setManualPassageId(null);
          setDayOffset((d) => d - 1);
        }}
        onNextDay={() => {
          setManualPassageId(null);
          setDayOffset((d) => d + 1);
        }}
        onResetToday={handleResetToday}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onCycleFontScale={handleCycleFontScale}
      />

      <main className="flex-1">
        <DailyBroadsheet
          passage={activePassage}
          dailyContradiction={dailyContradiction}
          dailyMode={dailyMode}
          editionLabel={editionLabel}
          formattedDate={formattedDate}
          isTodayEdition={dayOffset === 0 && manualPassageId === null}
          isManualSelection={manualPassageId !== null}
          isSaved={savedIds.includes(activePassage.id)}
          isRead={readIds.includes(activePassage.id)}
          userNote={notesById[activePassage.id] ?? ''}
          fontScale={fontScale}
          onChangeDailyMode={(mode) => {
            setManualPassageId(null);
            setDailyMode(mode);
          }}
          onToggleSave={handleToggleSave}
          onToggleRead={handleToggleRead}
          onSaveNote={handleSaveNote}
          onReturnToToday={handleResetToday}
          onPrevDay={() => {
            setManualPassageId(null);
            setDayOffset((d) => d - 1);
          }}
          onNextDay={() => {
            setManualPassageId(null);
            setDayOffset((d) => d + 1);
          }}
        />

        <BibleQuiz onOpenPassage={handleSelectPassageFromArchive} />

        <ArchiveExplorer
          passages={PASSAGES}
          activeTab={activeTab}
          testamentFilter={testamentFilter}
          searchQuery={searchQuery}
          selectedPassageId={activePassage.id}
          savedIds={savedIds}
          readIds={readIds}
          onChangeTab={setActiveTab}
          onChangeTestament={setTestamentFilter}
          onChangeSearch={setSearchQuery}
          onSelectPassage={handleSelectPassageFromArchive}
          onToggleSave={handleToggleSave}
        />
      </main>

      <footer className="border-t border-stone-200 dark:border-stone-800 bg-[#F2F0EC] dark:bg-[#171615] py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
          <p>
            Códice Crítico · Citas bíblicas según Reina-Valera 1960 con notas histórico-críticas.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('hoy')}
              className="hover:text-stone-900 dark:hover:text-stone-100 underline-offset-4 hover:underline cursor-pointer"
            >
              Pasaje de hoy
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('quiz')}
              className="hover:text-stone-900 dark:hover:text-stone-100 underline-offset-4 hover:underline cursor-pointer"
            >
              Quiz en contexto
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('contradicciones')}
              className="hover:text-stone-900 dark:hover:text-stone-100 underline-offset-4 hover:underline cursor-pointer"
            >
              Contradicciones
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('guardados')}
              className="hover:text-stone-900 dark:hover:text-stone-100 underline-offset-4 hover:underline cursor-pointer"
            >
              Guardados
            </button>
          </div>
        </div>
      </footer>

      <MobileBottomNav
        activeSection={activeNavSection}
        savedCount={savedIds.length}
        onNavigate={handleNavigate}
      />

      <OfflineIndicator />
    </div>
  );
}
