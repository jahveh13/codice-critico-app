import {
  ARCHIVAL_PLATES,
  BiblicalPassage,
  PassageCategory,
  PASSAGES,
} from '../data/passages';

const MS_PER_DAY = 86_400_000;

export function getDateForOffset(dayOffset: number): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + dayOffset);
}

export function getUtcDayNumber(dayOffset: number): number {
  const target = getDateForOffset(dayOffset);
  return Math.floor(
    Date.UTC(target.getFullYear(), target.getMonth(), target.getDate()) / MS_PER_DAY
  );
}

export function getDailyPassageByCategory(
  dayOffset: number,
  category: PassageCategory
): BiblicalPassage {
  const pool = PASSAGES.filter((p) => p.category === category);
  const list = pool.length > 0 ? pool : PASSAGES;
  const utcDays = getUtcDayNumber(dayOffset);
  const idx = ((utcDays % list.length) + list.length) % list.length;
  return list[idx];
}

export function formatSpanishDate(date: Date): string {
  return new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function getPlateForPassage(passage: BiblicalPassage): {
  src: string;
  caption: string;
} {
  if (passage.plateImage && passage.plateCaption) {
    return { src: passage.plateImage, caption: passage.plateCaption };
  }

  switch (passage.category) {
    case 'contradictorio':
      return {
        src: ARCHIVAL_PLATES.palimpsest,
        caption: 'Lámina de archivo · Palimpsesto comparativo de tradiciones textuales.',
      };
    case 'erroneo':
      return {
        src: ARCHIVAL_PLATES.stele,
        caption: 'Lámina de archivo · Registro epigráfico e histórico del Cercano Oriente.',
      };
    case 'controvertido':
    default:
      return {
        src: ARCHIVAL_PLATES.codex,
        caption: 'Lámina de archivo · Manuscrito bíblico de estudio crítico.',
      };
  }
}

export function formatCitationText(passage: BiblicalPassage): string {
  if (passage.secondaryReference && passage.secondaryQuote) {
    return [
      `Códice Crítico · ${passage.title}`,
      ``,
      `[Texto A] ${passage.reference}:`,
      `«${passage.quote}»`,
      ``,
      `[Texto B] ${passage.secondaryReference}:`,
      `«${passage.secondaryQuote}»`,
      ``,
      passage.dailyMessage ?? passage.criticalSummary,
    ].join('\n');
  }

  return `Códice Crítico · ${passage.reference}\n«${passage.quote}»\n\n${passage.criticalSummary}`;
}
