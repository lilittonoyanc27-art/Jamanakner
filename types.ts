export enum MoodCategory {
  Indicativo = "Indicativo",
  Subjuntivo = "Subjuntivo",
  Imperativo = "Imperativo",
  Condicional = "Condicional",
  FormasNoPersonales = "Formas no personales"
}

export interface ConjugationTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface Example {
  es: string;
  hy: string;
}

export interface Lesson {
  id: number;
  category: MoodCategory;
  titleEs: string;
  titleHy: string;
  explanationHy: string;
  structureEs?: string;
  conjugationTables?: ConjugationTable[];
  examples: Example[];
  clues?: string[];
}

export interface QuizQuestion {
  id: string;
  lessonId: number;
  type: 'translate-es-hy' | 'translate-hy-es' | 'identify-tense' | 'choose-conjugation';
  instruction: string;
  questionText: string;
  correctAnswer: string;
  options: string[];
  explanation: string;
}
