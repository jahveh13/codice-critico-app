import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  QUIZ_TOPIC_LABELS,
  QuizQuestion,
  QuizTopic,
} from '../data/quizzes';

export type QuizFilterTopic = 'todos' | QuizTopic | 'fallos';
type QuizLengthOption = 5 | 10 | 24;

interface QuizStats {
  quizzesCompleted: number;
  bestPercentage: number;
  masteredIds: string[];
  missedIds: string[];
}

interface BibleQuizProps {
  onOpenPassage: (passageId: string) => void;
}

const QUIZ_STORAGE_KEY = 'codice_critico_quiz_v1';

const DEFAULT_STATS: QuizStats = {
  quizzesCompleted: 0,
  bestPercentage: 0,
  masteredIds: [],
  missedIds: [],
};

function loadQuizStats(): QuizStats {
  try {
    const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw) as Partial<QuizStats>;
    return {
      quizzesCompleted:
        typeof parsed.quizzesCompleted === 'number' ? parsed.quizzesCompleted : 0,
      bestPercentage:
        typeof parsed.bestPercentage === 'number' ? parsed.bestPercentage : 0,
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      missedIds: Array.isArray(parsed.missedIds) ? parsed.missedIds : [],
    };
  } catch {
    return DEFAULT_STATS;
  }
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const BibleQuiz: React.FC<BibleQuizProps> = ({ onOpenPassage }) => {
  const [stats, setStats] = useState<QuizStats>(() => loadQuizStats());
  const [selectedTopic, setSelectedTopic] = useState<QuizFilterTopic>('todos');
  const [selectedLength, setSelectedLength] = useState<QuizLengthOption>(5);

  const [deck, setDeck] = useState<QuizQuestion[]>(() =>
    shuffleArray(QUIZ_QUESTIONS).slice(0, 5)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [roundScore, setRoundScore] = useState(0);
  const [roundMissed, setRoundMissed] = useState<QuizQuestion[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // ignore storage errors
    }
  }, [stats]);

  const availablePool = useMemo(() => {
    if (selectedTopic === 'fallos') {
      const missed = QUIZ_QUESTIONS.filter((q) => stats.missedIds.includes(q.id));
      return missed.length > 0 ? missed : QUIZ_QUESTIONS;
    }
    if (selectedTopic === 'todos') {
      return QUIZ_QUESTIONS;
    }
    return QUIZ_QUESTIONS.filter((q) => q.topic === selectedTopic);
  }, [selectedTopic, stats.missedIds]);

  const startNewQuiz = (
    topicOverride?: QuizFilterTopic,
    lengthOverride?: QuizLengthOption
  ) => {
    const activeTopic = topicOverride ?? selectedTopic;
    const activeLength = lengthOverride ?? selectedLength;

    let pool: QuizQuestion[];
    if (activeTopic === 'fallos') {
      const missed = QUIZ_QUESTIONS.filter((q) => stats.missedIds.includes(q.id));
      pool = missed.length > 0 ? missed : QUIZ_QUESTIONS;
    } else if (activeTopic === 'todos') {
      pool = QUIZ_QUESTIONS;
    } else {
      pool = QUIZ_QUESTIONS.filter((q) => q.topic === activeTopic);
    }

    const nextDeck = shuffleArray(pool).slice(0, Math.min(activeLength, pool.length));
    setDeck(nextDeck);
    setCurrentIndex(0);
    setSelectedOption(null);
    setRoundScore(0);
    setRoundMissed([]);
    setIsFinished(false);
  };

  const currentQuestion = deck[currentIndex] ?? deck[0];

  const handleChooseOption = (optionIndex: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optionIndex);

    const isCorrect = optionIndex === currentQuestion.correctIndex;
    if (isCorrect) {
      setRoundScore((prev) => prev + 1);
      setStats((prev) => ({
        ...prev,
        masteredIds: prev.masteredIds.includes(currentQuestion.id)
          ? prev.masteredIds
          : [...prev.masteredIds, currentQuestion.id],
        missedIds: prev.missedIds.filter((id) => id !== currentQuestion.id),
      }));
    } else {
      setRoundMissed((prev) => [...prev, currentQuestion]);
      setStats((prev) => ({
        ...prev,
        missedIds: prev.missedIds.includes(currentQuestion.id)
          ? prev.missedIds
          : [...prev.missedIds, currentQuestion.id],
      }));
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < deck.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      return;
    }

    const pct = Math.round((roundScore / deck.length) * 100);
    setStats((prev) => ({
      ...prev,
      quizzesCompleted: prev.quizzesCompleted + 1,
      bestPercentage: Math.max(prev.bestPercentage, pct),
    }));
    setIsFinished(true);
  };

  const topicTabs: { id: QuizFilterTopic; label: string }[] = [
    { id: 'todos', label: QUIZ_TOPIC_LABELS.todos },
    { id: 'mitos', label: QUIZ_TOPIC_LABELS.mitos },
    { id: 'contexto', label: QUIZ_TOPIC_LABELS.contexto },
    { id: 'contradicciones', label: QUIZ_TOPIC_LABELS.contradicciones },
    { id: 'historia', label: QUIZ_TOPIC_LABELS.historia },
    ...(stats.missedIds.length > 0
      ? [{ id: 'fallos' as const, label: `Repasar fallos (${stats.missedIds.length})` }]
      : []),
  ];

  const lengthOptions: { value: QuizLengthOption; label: string }[] = [
    { value: 5, label: '5 preguntas' },
    { value: 10, label: '10 preguntas' },
    { value: 24, label: `Todas (${availablePool.length})` },
  ];

  const progressPercentage =
    deck.length > 0
      ? Math.round(
          ((isFinished ? deck.length : currentIndex + (selectedOption !== null ? 1 : 0)) /
            deck.length) *
            100
        )
      : 0;

  const finalPercentage =
    deck.length > 0 ? Math.round((roundScore / deck.length) * 100) : 0;

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-heading"
      className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-14 border-b border-stone-200 dark:border-stone-800"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-2">
            Aprendizaje en contexto
          </p>
          <h2
            id="quiz-heading"
            className="font-serif text-3xl font-semibold text-stone-900 dark:text-stone-100 text-balance"
          >
            Quiz: lo que dice la Biblia realmente
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] text-stone-600 dark:text-stone-400 max-w-2xl">
            Contrasta lo que suele repetirse en los sermones frente a lo que está escrito en su contexto histórico, literario e idiomático.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-stone-600 dark:text-stone-400 font-mono tabular-nums">
          <span>Dominadas: {stats.masteredIds.length}/{QUIZ_QUESTIONS.length}</span>
          <span aria-hidden="true">·</span>
          <span>Quiz hechos: {stats.quizzesCompleted}</span>
          {stats.quizzesCompleted > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>Mejor marca: {stats.bestPercentage}%</span>
            </>
          )}
        </div>
      </div>

      {/* Generator Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-7 mb-7 border-b border-stone-200 dark:border-stone-800">
        <div
          role="tablist"
          aria-label="Tema del quiz"
          className="flex items-center gap-1 p-1 bg-[#F2F0EC] dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 rounded-lg overflow-x-auto no-scrollbar sm:flex-wrap"
        >
          {topicTabs.map((tab) => {
            const isActive = selectedTopic === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedTopic(tab.id);
                  startNewQuiz(tab.id, selectedLength);
                }}
                className={`min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-[#292724] text-stone-900 dark:text-stone-100 shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Cantidad de preguntas"
            value={selectedLength}
            onChange={(e) => {
              const nextLen = Number(e.target.value) as QuizLengthOption;
              setSelectedLength(nextLen);
              startNewQuiz(selectedTopic, nextLen);
            }}
            className="min-h-[44px] sm:min-h-[40px] px-3 py-2 text-base sm:text-sm rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1A1918] text-stone-800 dark:text-stone-200 focus:outline-2 focus:outline-[#1E3A8A]"
          >
            {lengthOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => startNewQuiz()}
            className="min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md bg-[#1E3A8A] hover:bg-[#172554] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Generar nuevo quiz</span>
          </button>
        </div>
      </div>

      {/* Main Quiz Stage */}
      {isFinished ? (
        <div className="rounded-xl sm:rounded-md border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1A1918] p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3">
            <span className="font-semibold text-[#1E3A8A] dark:text-[#93C5FD]">
              Resultado del quiz
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {roundScore} de {deck.length} aciertos ({finalPercentage}%)
            </span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100 mb-3">
            {finalPercentage >= 80
              ? 'Lectura contextual sólida'
              : finalPercentage >= 50
                ? 'Buen avance entre mito y contexto'
                : 'Buen punto de partida para contrastar textos'}
          </h3>

          <p className="text-[15px] sm:text-base text-stone-700 dark:text-stone-300 max-w-2xl leading-relaxed mb-6">
            {finalPercentage >= 80
              ? 'Distingues con claridad entre las interpretaciones repetidas en los púlpitos y lo que dicen los versículos en su contexto original.'
              : 'Cada fallo queda guardado para que puedas repasar exactamente qué pasajes contradicen la enseñanza tradicional.'}
          </p>

          {roundMissed.length > 0 && (
            <div className="pt-6 border-t border-stone-200 dark:border-stone-800 mb-6">
              <p className="text-xs uppercase tracking-widest font-semibold text-stone-500 dark:text-stone-400 mb-4">
                Puntos clave para recordar de esta ronda
              </p>
              <div className="divide-y divide-stone-200 dark:divide-stone-800">
                {roundMissed.map((item) => (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                    <p className="font-mono tabular-nums text-xs text-[#1E3A8A] dark:text-[#93C5FD] mb-1">
                      {item.reference}
                    </p>
                    <p className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100 mb-1">
                      {item.options[item.correctIndex]}
                    </p>
                    <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                      {item.contextExplanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => startNewQuiz()}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#1E3A8A] hover:bg-[#172554] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Generar otro quiz</span>
            </button>

            {stats.missedIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedTopic('fallos');
                  startNewQuiz('fallos', selectedLength);
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F8F6] dark:bg-[#111110] text-stone-800 dark:text-stone-200 hover:border-stone-500 cursor-pointer"
              >
                <span>Repasar mis fallos ({stats.missedIds.length})</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        currentQuestion && (
          <div className="rounded-xl sm:rounded-md border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1A1918] p-5 sm:p-8">
            {/* Unboxed Question Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                <span className="font-mono tabular-nums font-semibold text-stone-800 dark:text-stone-200">
                  Pregunta {currentIndex + 1} de {deck.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#1E3A8A] dark:text-[#93C5FD]">
                  {currentQuestion.topicLabel}
                </span>
              </div>

              <span className="font-mono tabular-nums text-xs text-stone-600 dark:text-stone-400">
                Aciertos: {roundScore}/{deck.length}
              </span>
            </div>

            {/* Clean Progress Track */}
            <div
              className="w-full h-1.5 bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden mb-6"
              aria-hidden="true"
            >
              <div
                className="h-full bg-[#1E3A8A] dark:bg-[#2563EB] transition-[width] duration-200"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            {/* Common Church Teaching Contrast (Surface contrast, no inner border / no left bar) */}
            <div className="rounded-lg bg-[#F2F0EC] dark:bg-[#22201E] px-4 py-3.5 mb-5">
              <p className="text-xs uppercase tracking-widest font-semibold text-stone-500 dark:text-stone-400 mb-1">
                Lo que suele enseñarse
              </p>
              <p className="text-sm sm:text-[15px] text-stone-700 dark:text-stone-300 leading-relaxed">
                {currentQuestion.commonTeaching}
              </p>
            </div>

            {/* Question */}
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-stone-900 dark:text-stone-100 leading-snug mb-6 text-balance">
              {currentQuestion.question}
            </h3>

            {/* 4 Touch-Friendly Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentQuestion.options.map((optionText, idx) => {
                const hasAnswered = selectedOption !== null;
                const isChosen = selectedOption === idx;
                const isCorrectOption = idx === currentQuestion.correctIndex;

                let stateClasses =
                  'border-stone-300 dark:border-stone-700 bg-[#F9F8F6] dark:bg-[#111110] text-stone-900 dark:text-stone-100 hover:border-[#1E3A8A] dark:hover:border-[#93C5FD]';

                if (hasAnswered) {
                  if (isCorrectOption) {
                    stateClasses =
                      'border-[#15803D] dark:border-[#4ADE80] bg-[#15803D]/10 dark:bg-[#4ADE80]/10 text-stone-900 dark:text-stone-100';
                  } else if (isChosen && !isCorrectOption) {
                    stateClasses =
                      'border-[#B91C1C] dark:border-[#F87171] bg-[#B91C1C]/10 dark:bg-[#F87171]/10 text-stone-900 dark:text-stone-100';
                  } else {
                    stateClasses =
                      'border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1A1918] text-stone-500 dark:text-stone-400 opacity-75';
                  }
                }

                return (
                  <button
                    key={optionText}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleChooseOption(idx)}
                    className={`min-h-[54px] w-full text-left px-4 py-3 rounded-lg border transition-colors duration-150 flex items-start gap-3 ${
                      hasAnswered ? 'cursor-default' : 'cursor-pointer'
                    } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${stateClasses}`}
                  >
                    <span className="font-mono tabular-nums text-xs font-semibold pt-0.5 text-stone-500 dark:text-stone-400 shrink-0">
                      {OPTION_LETTERS[idx]}.
                    </span>
                    <span className="text-sm sm:text-[15px] leading-snug flex-1">
                      {optionText}
                    </span>
                    {hasAnswered && isCorrectOption && (
                      <CheckCircle2
                        className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    {hasAnswered && isChosen && !isCorrectOption && (
                      <XCircle
                        className="w-4 h-4 text-[#B91C1C] dark:text-[#F87171] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Contextual Verification Reveal */}
            {selectedOption !== null && (
              <div className="mt-6 pt-6 border-t border-stone-200 dark:border-stone-800 space-y-4">
                <div className="flex items-center gap-2">
                  {selectedOption === currentQuestion.correctIndex ? (
                    <>
                      <CheckCircle2
                        className="w-5 h-5 text-[#15803D] dark:text-[#4ADE80] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-[#15803D] dark:text-[#4ADE80]">
                        Correcto · Lo que dice el texto en su contexto
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle
                        className="w-5 h-5 text-[#B91C1C] dark:text-[#F87171] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-[#B91C1C] dark:text-[#F87171]">
                        Incorrecto · Revisa lo que dice la cita real
                      </span>
                    </>
                  )}
                </div>

                <div className="border-y border-stone-200 dark:border-stone-800 py-4">
                  <p className="font-serif italic text-lg sm:text-xl text-stone-900 dark:text-stone-100 leading-relaxed">
                    «{currentQuestion.verseQuote}»
                  </p>
                  <p className="mt-2 font-mono tabular-nums text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                    {currentQuestion.reference}
                  </p>
                </div>

                <p className="text-[15px] sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed max-w-prose">
                  {currentQuestion.contextExplanation}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  {currentQuestion.relatedPassageId ? (
                    <button
                      type="button"
                      onClick={() => onOpenPassage(currentQuestion.relatedPassageId!)}
                      className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F8F6] dark:bg-[#111110] text-stone-800 dark:text-stone-200 hover:border-stone-500 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Leer ficha completa en archivo</span>
                    </button>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-md bg-[#1E3A8A] hover:bg-[#172554] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white transition-colors cursor-pointer ml-auto"
                  >
                    <span>
                      {currentIndex + 1 < deck.length
                        ? 'Siguiente pregunta'
                        : 'Ver resultado final'}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )
      )}
    </section>
  );
};
