// Utilità per la gestione del LocalStorage

import { UserProgress, ModuleProgress, QuizResult } from './types';

const STORAGE_KEY = 'anatomia-vet-progress';

const defaultProgress: UserProgress = {
  modules: {},
  quiz: {},
  glossary: [],
};

export function getProgress(): UserProgress {
  if (typeof window === 'undefined') return defaultProgress;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultProgress;
    return JSON.parse(stored);
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save progress:', e);
  }
}

export function getModuleProgress(moduleId: string): ModuleProgress {
  const progress = getProgress();
  return progress.modules[moduleId] || { completed: [], current: '' };
}

export function markSectionComplete(moduleId: string, sectionId: string): void {
  const progress = getProgress();
  if (!progress.modules[moduleId]) {
    progress.modules[moduleId] = { completed: [], current: '' };
  }
  if (!progress.modules[moduleId].completed.includes(sectionId)) {
    progress.modules[moduleId].completed.push(sectionId);
  }
  progress.modules[moduleId].current = sectionId;
  saveProgress(progress);
}

export function saveQuizResult(quizId: string, result: QuizResult): void {
  const progress = getProgress();
  progress.quiz[quizId] = result;
  saveProgress(progress);
}

export function getQuizResult(quizId: string): QuizResult | null {
  const progress = getProgress();
  return progress.quiz[quizId] || null;
}

export function toggleGlossaryLearned(term: string): void {
  const progress = getProgress();
  const index = progress.glossary.indexOf(term);
  if (index === -1) {
    progress.glossary.push(term);
  } else {
    progress.glossary.splice(index, 1);
  }
  saveProgress(progress);
}

export function isGlossaryLearned(term: string): boolean {
  const progress = getProgress();
  return progress.glossary.includes(term);
}

export function getModuleCompletionPercentage(moduleId: string, totalSections: number): number {
  const progress = getModuleProgress(moduleId);
  if (totalSections === 0) return 0;
  return Math.round((progress.completed.length / totalSections) * 100);
}

export function clearAllProgress(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}