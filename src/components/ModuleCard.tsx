'use client';

import Link from 'next/link';
import { CheckCircle, Circle } from 'lucide-react';
import ProgressBar from './ProgressBar';

interface ModuleCardProps {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  progress: number;
  completedSections: number;
  totalSections: number;
}

export default function ModuleCard({
  id,
  title,
  description,
  icon,
  color,
  progress,
  completedSections,
  totalSections,
}: ModuleCardProps) {
  const isCompleted = progress === 100;

  return (
    <Link href={`/moduli/${id}`}>
      <div className={`
        bg-white rounded-2xl p-6 shadow-sm border-2 transition-all duration-200
        hover:shadow-lg hover:scale-[1.02] hover:border-[#2D6A4F]
        ${isCompleted ? 'border-[#2D6A4F]/30 bg-[#F5F0E8]/50' : 'border-transparent'}
      `}>
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div 
            className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
            style={{ backgroundColor: `${color}20`, color: color }}
          >
            {icon}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-[#2C3E2E] text-lg mb-1">{title}</h3>
            <p className="text-[#52796F] text-sm line-clamp-2">{description}</p>
          </div>
          {isCompleted && (
            <CheckCircle className="w-6 h-6 text-[#2D6A4F] flex-shrink-0" />
          )}
        </div>

        {/* Progress */}
        <div className="mt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-[#52796F]">
              {completedSections}/{totalSections} sezioni
            </span>
            <span className="text-sm font-medium text-[#2D6A4F]">
              {progress}%
            </span>
          </div>
          <ProgressBar progress={progress} color={color} />
        </div>
      </div>
    </Link>
  );
}