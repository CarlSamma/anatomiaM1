'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Check, BookOpen } from 'lucide-react';

interface GlossaryTermProps {
  term: string;
  definition: string;
  category: string;
  isLearned: boolean;
  onToggle: () => void;
}

export default function GlossaryTerm({
  term,
  definition,
  category,
  isLearned,
  onToggle,
}: GlossaryTermProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`
      bg-white rounded-xl border-2 transition-all duration-200
      ${isLearned ? 'border-[#2D6A4F]/30' : 'border-transparent'}
      ${expanded ? 'shadow-md' : 'hover:border-[#8B7355]/30'}
    `}>
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 flex items-center gap-3 text-left"
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-[#52796F] bg-[#F5F0E8] px-2 py-0.5 rounded">
              {category}
            </span>
            {isLearned && (
              <span className="flex items-center gap-1 text-xs font-medium text-[#2D6A4F]">
                <Check className="w-3 h-3" />
                Appreso
              </span>
            )}
          </div>
          <h3 className="font-semibold text-[#2C3E2E]">{term}</h3>
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-[#52796F]" />
        ) : (
          <ChevronDown className="w-5 h-5 text-[#52796F]" />
        )}
      </button>

      {/* Expanded Content */}
      {expanded && (
        <div className="px-4 pb-4 border-t border-[#F5F0E8]">
          <p className="text-[#52796F] mt-3 leading-relaxed">{definition}</p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className={`
              mt-4 flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
              transition-all duration-200
              ${isLearned 
                ? 'bg-[#F5F0E8] text-[#52796F] hover:bg-[#2D6A4F]/10' 
                : 'bg-[#2D6A4F] text-white hover:bg-[#1B4332]'
              }
            `}
          >
            {isLearned ? (
              <>
                <BookOpen className="w-4 h-4" />
                Segna come da imparare
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                Segna come appreso
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}