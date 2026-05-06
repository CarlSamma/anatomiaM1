'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getQuizById, modules } from '@/lib/content';
import { saveQuizResult } from '@/lib/storage';
import Breadcrumb from '@/components/Breadcrumb';
import { Check, X, Trophy, RotateCcw, ArrowLeft } from 'lucide-react';

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const quizId = params.id as string;
  const quiz = getQuizById(quizId);
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!quiz) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-[#1B4332]">Quiz non trovato</h1>
        <button 
          onClick={() => router.push('/quiz')}
          className="text-[#2D6A4F] hover:underline mt-4"
        >
          ← Torna ai quiz
        </button>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const totalQuestions = quiz.questions.length;
  const module = modules.find(m => m.id === quiz.moduleId);

  const handleSelectAnswer = (answer: string) => {
    if (showResult) return;
    setSelectedAnswer(answer);
    setShowResult(true);
    
    if (answer === question.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      // Quiz finished
      const finalScore = Math.round(((score + (selectedAnswer === question.correctAnswer ? 1 : 0)) / totalQuestions) * 100);
      saveQuizResult(quizId, {
        score: finalScore,
        date: new Date().toISOString()
      });
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const finalScore = Math.round((score / totalQuestions) * 100);
    return (
      <div className="p-8 max-w-2xl mx-auto">
        <Breadcrumb 
          items={[
            { label: 'Quiz', href: '/quiz' },
            { label: quiz.title }
          ]} 
        />

        <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
          <div className={`
            w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6
            ${finalScore >= 70 ? 'bg-green-100' : finalScore >= 50 ? 'bg-yellow-100' : 'bg-red-100'}
          `}>
            <Trophy className={`w-12 h-12 ${finalScore >= 70 ? 'text-green-600' : finalScore >= 50 ? 'text-yellow-600' : 'text-red-600'}`} />
          </div>
          
          <h2 className="text-3xl font-bold text-[#1B4332] mb-2">
            Quiz Completato!
          </h2>
          
          <p className="text-5xl font-bold text-[#2D6A4F] mb-4">
            {finalScore}%
          </p>
          
          <p className="text-[#52796F] mb-8">
            Hai risposto correttamente a {score} su {totalQuestions} domande
          </p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 px-6 py-3 bg-[#F5F0E8] text-[#2C3E2E] rounded-lg font-medium hover:bg-[#E5E0D8] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Riprova
            </button>
            <button
              onClick={() => router.push('/quiz')}
              className="flex items-center gap-2 px-6 py-3 bg-[#2D6A4F] text-white rounded-lg font-medium hover:bg-[#1B4332] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Altri Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <Breadcrumb 
        items={[
          { label: 'Quiz', href: '/quiz' },
          { label: quiz.title }
        ]} 
      />

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-[#52796F]">
            Domanda {currentQuestion + 1} di {totalQuestions}
          </span>
          <span className="text-sm font-medium text-[#2D6A4F]">
            Punteggio: {score}
          </span>
        </div>
        <div className="w-full bg-[#F5F0E8] rounded-full h-2">
          <div 
            className="h-full bg-[#2D6A4F] rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-[#2C3E2E] mb-6">
          {question.question}
        </h2>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === question.correctAnswer;
            const showCorrect = showResult && isCorrect;
            const showIncorrect = showResult && isSelected && !isCorrect;

            return (
              <button
                key={index}
                onClick={() => handleSelectAnswer(option)}
                disabled={showResult}
                className={`
                  w-full p-4 rounded-xl border-2 text-left font-medium transition-all
                  ${showCorrect 
                    ? 'border-green-500 bg-green-50 text-green-700' 
                    : showIncorrect 
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : isSelected 
                        ? 'border-[#2D6A4F] bg-[#2D6A4F]/10' 
                        : 'border-gray-200 hover:border-[#2D6A4F]/50'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <span className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                    ${showCorrect 
                      ? 'bg-green-500 text-white' 
                      : showIncorrect 
                        ? 'bg-red-500 text-white'
                        : 'bg-[#F5F0E8] text-[#52796F]'
                    }
                  `}>
                    {showCorrect ? <Check className="w-4 h-4" /> : showIncorrect ? <X className="w-4 h-4" /> : String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {showResult && question.explanation && (
          <div className="mt-6 p-4 bg-[#F5F0E8] rounded-xl">
            <p className="text-sm font-medium text-[#2D6A4F] mb-1">Spiegazione</p>
            <p className="text-sm text-[#52796F]">{question.explanation}</p>
          </div>
        )}

        {/* Next Button */}
        {showResult && (
          <button
            onClick={handleNext}
            className="mt-6 w-full p-4 bg-[#2D6A4F] text-white rounded-xl font-medium hover:bg-[#1B4332] transition-colors"
          >
            {currentQuestion < totalQuestions - 1 ? 'Prossima domanda →' : 'Vedi risultati'}
          </button>
        )}
      </div>

      {/* Back to Quiz */}
      <div className="mt-6">
        <button 
          onClick={() => router.push('/quiz')}
          className="flex items-center gap-2 text-[#52796F] hover:text-[#2D6A4F] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Torna ai quiz
        </button>
      </div>
    </div>
  );
}