'use client';

import Link from 'next/link';
import { Brain, Trophy, Clock } from 'lucide-react';

interface QuizCardProps {
  id: string;
  title: string;
  moduleTitle: string;
  questionCount: number;
  lastScore?: number;
}

export default function QuizCard({
  id,
  title,
  moduleTitle,
  questionCount,
  lastScore,
}: QuizCardProps) {
  return (
    <Link href={`/quiz/${id}`}>
      <div className="
        bg-[#F5F0E8] rounded-xl p-5 border-2 border-transparent
        hover:border-[#8B7355] hover:shadow-md transition-all duration-200
      ">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#2D6A4F] rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-[#2C3E2E] mb-1">{title}</h3>
            <p className="text-[#52796F] text-sm mb-2">{moduleTitle}</p>
            <div className="flex items-center gap-4 text-xs text-[#52796F]">
              <span className="flex items-center gap-1">
                <Brain className="w-3 h-3" />
                {questionCount} domande
              </span>
              {lastScore !== undefined && (
                <span className="flex items-center gap-1 font-medium text-[#2D6A4F]">
                  <Trophy className="w-3 h-3" />
                  {lastScore}%
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}