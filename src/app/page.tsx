'use client';

import { useEffect, useState } from 'react';
import { modules, quizData } from '@/lib/content';
import { getModuleCompletionPercentage, getModuleProgress, getQuizResult } from '@/lib/storage';
import ModuleCard from '@/components/ModuleCard';
import QuizCard from '@/components/QuizCard';
import { Trophy, BookOpen, Brain } from 'lucide-react';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  const totalProgress = modules.reduce((acc, module) => {
    return acc + getModuleCompletionPercentage(module.id, module.sections.length);
  }, 0) / modules.length;

  const completedModules = modules.filter(
    m => getModuleCompletionPercentage(m.id, m.sections.length) === 100
  ).length;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1B4332] mb-2">
          Anatomia Veterinaria del Cavallo
        </h1>
        <p className="text-[#52796F]">
          Impara l'anatomia del cavallo basata sulla lezione della Professoressa Botti
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#2D6A4F]/10 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-[#2D6A4F]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#2C3E2E]">{Math.round(totalProgress)}%</p>
              <p className="text-sm text-[#52796F]">Progresso totale</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#8B7355]/10 rounded-xl flex items-center justify-center">
              <Trophy className="w-6 h-6 text-[#8B7355]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#2C3E2E]">{completedModules}/{modules.length}</p>
              <p className="text-sm text-[#52796F]">Moduli completati</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#52796F]/10 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-[#52796F]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#2C3E2E]">{quizData.length}</p>
              <p className="text-sm text-[#52796F]">Quiz disponibili</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modules Section */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-[#1B4332] mb-4">Moduli Didattici</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map(module => {
            const progress = getModuleProgress(module.id);
            return (
              <ModuleCard
                key={module.id}
                id={module.id}
                title={module.title}
                description={module.description}
                icon={module.icon}
                color={module.color}
                progress={getModuleCompletionPercentage(module.id, module.sections.length)}
                completedSections={progress.completed.length}
                totalSections={module.sections.length}
              />
            );
          })}
        </div>
      </section>

      {/* Quiz Section */}
      <section>
        <h2 className="text-xl font-semibold text-[#1B4332] mb-4">Quiz</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quizData.map(quiz => {
            const lastResult = getQuizResult(quiz.id);
            const module = modules.find(m => m.id === quiz.moduleId);
            return (
              <QuizCard
                key={quiz.id}
                id={quiz.id}
                title={quiz.title}
                moduleTitle={module?.title || ''}
                questionCount={quiz.questions.length}
                lastScore={lastResult?.score}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}