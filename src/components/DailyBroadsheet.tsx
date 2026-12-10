import React, { useEffect, useState } from 'react';
import {
  Bell,
  BellRing,
  Bookmark,
  BookOpenCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Share2,
  Trash2,
} from 'lucide-react';
import { BiblicalPassage, PassageCategory } from '../data/passages';
import {
  configureDailyNotifications,
  DailyNotificationSettings,
  loadNotificationSettings,
  NotificationTopic,
  sendTestNotificationNow,
} from '../utils/dailyNotifications';
import { formatCitationText, getPlateForPassage } from '../utils/datePassage';
import { FontScale } from './UtilityBar';

interface DailyBroadsheetProps {
  passage: BiblicalPassage;
  dailyContradiction: BiblicalPassage;
  dailyMode: PassageCategory;
  editionLabel: string;
  formattedDate: string;
  isTodayEdition: boolean;
  isManualSelection: boolean;
  isSaved: boolean;
  isRead: boolean;
  userNote: string;
  fontScale: FontScale;
  onChangeDailyMode: (mode: PassageCategory) => void;
  onToggleSave: (id: string) => void;
  onToggleRead: (id: string) => void;
  onSaveNote: (id: string, note: string) => void;
  onReturnToToday: () => void;
  onPrevDay: () => void;
  onNextDay: () => void;
}

const QUOTE_SIZE_CLASS: Record<FontScale, string> = {
  normal: 'text-[1.22rem] sm:text-2xl leading-[1.62]',
  large: 'text-[1.38rem] sm:text-[1.65rem] leading-[1.62]',
  xlarge: 'text-[1.54rem] sm:text-[1.82rem] leading-[1.58]',
};

const BODY_SIZE_CLASS: Record<FontScale, string> = {
  normal: 'text-[16px] leading-[1.75]',
  large: 'text-[18px] leading-[1.78]',
  xlarge: 'text-[20px] leading-[1.8]',
};

export const DailyBroadsheet: React.FC<DailyBroadsheetProps> = ({
  passage,
  dailyContradiction,
  dailyMode,
  editionLabel,
  formattedDate,
  isTodayEdition,
  isManualSelection,
  isSaved,
  isRead,
  userNote,
  fontScale,
  onChangeDailyMode,
  onToggleSave,
  onToggleRead,
  onSaveNote,
  onReturnToToday,
  onPrevDay,
  onNextDay,
}) => {
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [draftNote, setDraftNote] = useState(userNote);
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);
  const [notifSettings, setNotifSettings] = useState<DailyNotificationSettings>(() =>
    loadNotificationSettings()
  );
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [notifFeedback, setNotifFeedback] = useState<string | null>(null);

  useEffect(() => {
    setDraftNote(userNote);
    setNoteSavedFeedback(false);
  }, [passage.id, userNote]);

  useEffect(() => {
    setImgFailed(false);
  }, [passage.id]);

  const plate = getPlateForPassage(passage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatCitationText(passage));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleShare = async () => {
    const text = formatCitationText(passage);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `Códice Crítico · ${passage.title}`,
          text,
        });
        return;
      } catch {
        // User cancelled or share unsupported; fall through to copy
      }
    }
    await handleCopy();
  };

  const handleSaveNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveNote(passage.id, draftNote.trim());
    setNoteSavedFeedback(true);
    window.setTimeout(() => setNoteSavedFeedback(false), 2000);
  };

  const handleClearNote = () => {
    setDraftNote('');
    onSaveNote(passage.id, '');
  };

  const isContradiction =
    passage.category === 'contradictorio' &&
    Boolean(passage.secondaryReference && passage.secondaryQuote);

  const isViewingDailyContradiction =
    !isManualSelection && dailyMode === 'contradictorio';

  const dailyModeTabs: { id: PassageCategory; label: string }[] = [
    { id: 'contradictorio', label: 'Contradicción del día' },
    { id: 'controvertido', label: 'Controvertido' },
    { id: 'erroneo', label: 'Error bíblico' },
  ];

  return (
    <section
      id="lectura-diaria"
      aria-labelledby="daily-passage-title"
      className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12 sm:pb-14 border-b border-stone-200 dark:border-stone-800"
    >
      {/* Daily Contradiction Home Dispatch Banner */}
      <div className="mb-8 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1A1918] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
            <span className="font-semibold text-[#1E3A8A] dark:text-[#93C5FD]">
              Mensaje diario
            </span>
            <span aria-hidden="true">·</span>
            <span>Contradicción del día</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{formattedDate}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowNotifPanel((prev) => !prev)}
              aria-expanded={showNotifPanel}
              className="min-h-[40px] inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[#1E3A8A]/30 dark:border-[#93C5FD]/30 bg-[#F9F8F6] dark:bg-[#111110] text-xs sm:text-sm font-medium text-[#1E3A8A] dark:text-[#93C5FD] hover:border-[#1E3A8A] dark:hover:border-[#93C5FD] transition-colors cursor-pointer"
            >
              {notifSettings.enabled ? (
                <BellRing className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Bell className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {notifSettings.enabled
                  ? `Alerta diaria: ${String(notifSettings.hour).padStart(2, '0')}:00`
                  : 'Activar alerta diaria'}
              </span>
            </button>
            {!isViewingDailyContradiction && (
              <button
                type="button"
                onClick={() => {
                  onChangeDailyMode('contradictorio');
                  onReturnToToday();
                }}
                className="text-xs font-semibold text-[#1E3A8A] dark:text-[#93C5FD] underline underline-offset-4 hover:opacity-80 cursor-pointer py-1"
              >
                Ver contradicción de hoy
              </button>
            )}
          </div>
        </div>

        <p className="font-serif text-xl sm:text-2xl font-semibold text-stone-900 dark:text-stone-100 leading-snug mb-1.5">
          {dailyContradiction.title}
        </p>
        <p className="text-sm sm:text-[15px] text-stone-700 dark:text-stone-300 leading-relaxed max-w-3xl">
          {dailyContradiction.dailyMessage ?? dailyContradiction.criticalSummary}
        </p>
        <p className="mt-2.5 font-mono tabular-nums text-xs text-stone-500 dark:text-stone-400">
          {dailyContradiction.reference} vs. {dailyContradiction.secondaryReference}
        </p>

        {showNotifPanel && (
          <div className="mt-4 pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-stone-700 dark:text-stone-300">
                <span>Contenido:</span>
                <select
                  value={notifSettings.topic}
                  onChange={async (e) => {
                    const updated: DailyNotificationSettings = {
                      ...notifSettings,
                      topic: e.target.value as NotificationTopic,
                    };
                    setNotifSettings(updated);
                    if (updated.enabled) {
                      const res = await configureDailyNotifications(updated);
                      setNotifFeedback(res.message);
                    }
                  }}
                  className="min-h-[40px] px-2.5 py-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F8F6] dark:bg-[#111110] text-stone-900 dark:text-stone-100"
                >
                  <option value="contradictorio">Contradicción del día</option>
                  <option value="erroneo">Error bíblico del día</option>
                  <option value="alternado">Alternado (contradicción y error)</option>
                </select>
              </label>

              <label className="flex items-center gap-2 text-stone-700 dark:text-stone-300">
                <span>Hora:</span>
                <select
                  value={notifSettings.hour}
                  onChange={async (e) => {
                    const updated: DailyNotificationSettings = {
                      ...notifSettings,
                      hour: Number(e.target.value),
                    };
                    setNotifSettings(updated);
                    if (updated.enabled) {
                      const res = await configureDailyNotifications(updated);
                      setNotifFeedback(res.message);
                    }
                  }}
                  className="min-h-[40px] px-2.5 py-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F8F6] dark:bg-[#111110] text-stone-900 dark:text-stone-100"
                >
                  <option value={7}>07:00</option>
                  <option value={8}>08:00</option>
                  <option value={9}>09:00</option>
                  <option value={12}>12:00</option>
                  <option value={19}>19:00</option>
                  <option value={21}>21:00</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={async () => {
                  const updated: DailyNotificationSettings = {
                    ...notifSettings,
                    enabled: !notifSettings.enabled,
                  };
                  setNotifSettings(updated);
                  const res = await configureDailyNotifications(updated);
                  setNotifFeedback(res.message);
                }}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-md font-medium transition-colors cursor-pointer ${
                  notifSettings.enabled
                    ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                    : 'bg-[#1E3A8A] text-white dark:bg-[#2563EB]'
                }`}
              >
                {notifSettings.enabled ? 'Desactivar alerta diaria' : 'Guardar y activar'}
              </button>

              <button
                type="button"
                onClick={async () => {
                  const res = await sendTestNotificationNow(notifSettings.topic);
                  setNotifFeedback(res.message);
                }}
                className="min-h-[40px] px-3.5 py-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F8F6] dark:bg-[#111110] text-stone-800 dark:text-stone-200 hover:border-stone-500 cursor-pointer"
              >
                Probar notificación ahora
              </button>
            </div>

            {notifFeedback && (
              <p className="text-xs text-[#1E3A8A] dark:text-[#93C5FD]">
                {notifFeedback}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Daily Edition Category Switcher */}
      <div className="mb-7 flex items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Selección diaria por categoría"
          className="flex items-center gap-1 p-1 bg-[#F2F0EC] dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 rounded-lg overflow-x-auto no-scrollbar max-w-full"
        >
          {dailyModeTabs.map((tab) => {
            const isSelected = !isManualSelection && dailyMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onChangeDailyMode(tab.id)}
                className={`min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-white dark:bg-[#292724] text-stone-900 dark:text-stone-100 shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Main Editorial Column */}
        <article className="lg:col-span-8 min-w-0">
          {/* Unboxed Metadata Line (Zero-Pill Rule) */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3.5">
            <span className="font-mono tabular-nums text-stone-700 dark:text-stone-300">
              {passage.folio}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#1E3A8A] dark:text-[#93C5FD]">
              {passage.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{passage.testament}</span>
            <span aria-hidden="true">·</span>
            <span>{editionLabel}</span>
            {!isTodayEdition && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onReturnToToday}
                  className="text-[#1E3A8A] dark:text-[#93C5FD] underline underline-offset-4 hover:opacity-80 cursor-pointer font-semibold"
                >
                  Volver a hoy
                </button>
              </>
            )}
          </div>

          <h1
            id="daily-passage-title"
            className="font-serif text-[1.85rem] sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] tracking-tight text-stone-900 dark:text-stone-100 mb-6 sm:mb-8"
          >
            {passage.title}
          </h1>

          {/* Biblical Quote Block — Mobile Stacked Cards for Contradictions */}
          {isContradiction ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-7 sm:mb-8">
              <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1A1918] p-5 sm:p-6">
                <p className="text-xs uppercase tracking-widest text-[#1E3A8A] dark:text-[#93C5FD] font-mono tabular-nums font-semibold mb-3">
                  Texto A · {passage.reference}
                </p>
                <blockquote
                  className={`font-serif italic text-stone-900 dark:text-stone-100 ${QUOTE_SIZE_CLASS[fontScale]}`}
                >
                  «{passage.quote}»
                </blockquote>
              </div>

              <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1A1918] p-5 sm:p-6">
                <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#FDBA74] font-mono tabular-nums font-semibold mb-3">
                  Texto B · {passage.secondaryReference}
                </p>
                <blockquote
                  className={`font-serif italic text-stone-900 dark:text-stone-100 ${QUOTE_SIZE_CLASS[fontScale]}`}
                >
                  «{passage.secondaryQuote}»
                </blockquote>
              </div>
            </div>
          ) : (
            <div className="border-y border-stone-300 dark:border-stone-700 py-6 sm:py-8 mb-7 sm:mb-8">
              <blockquote
                className={`font-serif italic text-stone-900 dark:text-stone-100 ${QUOTE_SIZE_CLASS[fontScale]}`}
              >
                «{passage.quote}»
              </blockquote>
              <p className="mt-4 text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 font-mono tabular-nums">
                Cita textual · {passage.reference} (Reina-Valera 1960)
              </p>
            </div>
          )}

          {/* Action Strip — 44px Touch Targets on Mobile */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 mb-9 sm:mb-10">
            <button
              type="button"
              onClick={() => onToggleSave(passage.id)}
              aria-pressed={isSaved}
              className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                isSaved
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] dark:bg-[#2563EB] dark:border-[#2563EB]'
                  : 'bg-white dark:bg-[#1A1918] text-stone-800 dark:text-stone-200 border-stone-300 dark:border-stone-700 hover:border-stone-500 dark:hover:border-stone-500'
              }`}
            >
              <Bookmark className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isSaved ? 'Guardado' : 'Guardar'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleRead(passage.id)}
              aria-pressed={isRead}
              className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                isRead
                  ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100'
                  : 'bg-white dark:bg-[#1A1918] text-stone-800 dark:text-stone-200 border-stone-300 dark:border-stone-700 hover:border-stone-500 dark:hover:border-stone-500'
              }`}
            >
              <BookOpenCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isRead ? 'Leído' : 'Marcar leído'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1A1918] text-stone-800 dark:text-stone-200 hover:border-stone-500 dark:hover:border-stone-500 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              {copied ? (
                <>
                  <Check
                    className="w-4 h-4 shrink-0 text-[#1E3A8A] dark:text-[#93C5FD]"
                    aria-hidden="true"
                  />
                  <span>Copiada</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Copiar cita</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1A1918] text-stone-800 dark:text-stone-200 hover:border-stone-500 dark:hover:border-stone-500 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Compartir</span>
            </button>
          </div>

          {/* Scholarly Essay & Exegesis */}
          <div
            className={`max-w-prose space-y-6 text-stone-800 dark:text-stone-200 ${BODY_SIZE_CLASS[fontScale]}`}
          >
            <div>
              <h2 className="font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100 mb-3">
                Análisis histórico-crítico
              </h2>
              <p className="drop-cap text-stone-800 dark:text-stone-200">
                {passage.criticalSummary} {passage.scholarlyAnalysis}
              </p>
            </div>

            <div className="pt-6 border-t border-stone-200 dark:border-stone-800">
              <h3 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100 mb-2">
                Contexto textual y recepción
              </h3>
              <p className="text-stone-700 dark:text-stone-300">
                {passage.historicalContext}
              </p>
            </div>
          </div>

          {/* End-of-Article Mobile Day Navigation */}
          <div className="mt-8 pt-6 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3 sm:hidden">
            <button
              type="button"
              onClick={onPrevDay}
              className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1A1918] text-sm font-medium text-stone-800 dark:text-stone-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Día anterior</span>
            </button>
            <button
              type="button"
              onClick={onNextDay}
              className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1A1918] text-sm font-medium text-stone-800 dark:text-stone-200 cursor-pointer"
            >
              <span>Siguiente día</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Margin Rail: Archival Plate & Accession Metadata Dossier */}
        <aside className="lg:col-span-4 space-y-6 sm:space-y-8 min-w-0">
          <figure>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl sm:rounded-md bg-stone-200 dark:bg-stone-800 border border-stone-200 dark:border-stone-800">
              {!imgFailed ? (
                <img
                  src={plate.src}
                  alt={plate.caption}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-stone-200 to-stone-300 dark:from-stone-800 dark:to-stone-900">
                  <FileText
                    className="w-8 h-8 text-stone-500 dark:text-stone-400 mb-2"
                    aria-hidden="true"
                  />
                  <span className="font-serif text-sm text-stone-700 dark:text-stone-300">
                    {passage.folio} · {passage.reference}
                  </span>
                </div>
              )}
            </div>
            <figcaption className="text-xs font-serif italic text-stone-500 dark:text-stone-400 mt-2.5">
              {plate.caption}
            </figcaption>
          </figure>

          {/* Accession Metadata Grid */}
          <div className="bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 rounded-xl sm:rounded-md p-5">
            <h2 className="text-xs uppercase tracking-widest font-semibold text-stone-500 dark:text-stone-400 mb-4">
              Ficha documental
            </h2>
            <dl className="divide-y divide-stone-200 dark:divide-stone-800 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-stone-500 dark:text-stone-400 shrink-0">Folio</dt>
                <dd className="font-mono tabular-nums text-stone-900 dark:text-stone-100 text-right">
                  {passage.folio}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-stone-500 dark:text-stone-400 shrink-0">Clasificación</dt>
                <dd className="font-medium text-[#1E3A8A] dark:text-[#93C5FD] text-right">
                  {passage.categoryLabel}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-stone-500 dark:text-stone-400 shrink-0">Libro</dt>
                <dd className="text-stone-900 dark:text-stone-100 text-right">
                  {passage.book}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-stone-500 dark:text-stone-400 shrink-0">Referencia</dt>
                <dd className="font-mono tabular-nums text-stone-900 dark:text-stone-100 text-right">
                  {passage.reference}
                </dd>
              </div>
              {passage.secondaryReference && (
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Texto paralelo</dt>
                  <dd className="font-mono tabular-nums text-stone-900 dark:text-stone-100 text-right">
                    {passage.secondaryReference}
                  </dd>
                </div>
              )}
              <div className="pt-3">
                <dt className="text-stone-500 dark:text-stone-400 mb-1">Nota filológica</dt>
                <dd className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                  {passage.translationNote}
                </dd>
              </div>
            </dl>
          </div>

          {/* Personal Reader Marginalia */}
          <form
            onSubmit={handleSaveNoteSubmit}
            className="bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 rounded-xl sm:rounded-md p-5"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <label
                htmlFor="reader-marginalia"
                className="text-xs uppercase tracking-widest font-semibold text-stone-500 dark:text-stone-400"
              >
                Anotación marginal
              </label>
              {noteSavedFeedback && (
                <span className="text-xs font-medium text-[#1E3A8A] dark:text-[#93C5FD]">
                  Nota guardada
                </span>
              )}
            </div>
            <textarea
              id="reader-marginalia"
              rows={3}
              value={draftNote}
              onChange={(e) => setDraftNote(e.target.value)}
              placeholder="Escribe aquí una observación crítica sobre este pasaje..."
              className="w-full rounded-md border border-stone-200 dark:border-stone-700 bg-[#F9F8F6] dark:bg-[#111110] px-3 py-2.5 text-base sm:text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:outline-2 focus:outline-[#1E3A8A] resize-y"
            />
            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="submit"
                className="min-h-[44px] sm:min-h-[36px] px-4 py-2 text-xs font-medium bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 rounded-md hover:opacity-90 transition-opacity cursor-pointer"
              >
                Guardar nota
              </button>
              {draftNote.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearNote}
                  className="min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-2 text-xs text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Borrar</span>
                </button>
              )}
            </div>
          </form>
        </aside>
      </div>
    </section>
  );
};
