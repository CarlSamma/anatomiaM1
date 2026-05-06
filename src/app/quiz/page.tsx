'use client';

import { quizData, modules } from '@/lib/content';
import { getQuizResult } from '@/lib/storage';
import QuizCard from '@/components/QuizCard';
import Breadcrumb from '@/components/Breadcrumb';

export default function QuizPage() {
  return (
    <div className="p-8">
      <Breadcrumb items={[{ label: 'Quiz' }]} />
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1B4332] mb-2">
          Quiz
        </h1>
        <p className="text-[#52796F]">
          Metti alla prova le tue conoscenze con i quiz interattivi
        </p>
      </div>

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
    </div>
  );
}