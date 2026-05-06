// Tipi TypeScript per l'applicazione

export interface Module {
  id: string;
  title: string;
  description: string;
  sections: Section[];
  color: string;
  icon: string;
}

export interface Section {
  id: string;
  title: string;
  content: string;
  keyPoints?: string[];
}

export interface Quiz {
  id: string;
  moduleId: string;
  title: string;
  questions: Question[];
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'drag-drop';
  question: string;
  options: string[];
  correctAnswer: string | string[];
  explanation?: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
}

export interface UserProgress {
  modules: Record<string, ModuleProgress>;
  quiz: Record<string, QuizResult>;
  glossary: string[];
}

export interface ModuleProgress {
  completed: string[];
  current: string;
}

export interface QuizResult {
  score: number;
  date: string;
  answers?: Record<string, string>;
}

export type NavigationItem = {
  label: string;
  href: string;
  icon: string;
};