'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getModuleById } from '@/lib/content';
import { markSectionComplete, getModuleProgress, getModuleCompletionPercentage } from '@/lib/storage';
import Breadcrumb from '@/components/Breadcrumb';
import ProgressBar from '@/components/ProgressBar';
import { Check, ChevronRight, BookOpen, ArrowLeft } from 'lucide-react';

export default function ModulePage() {
  const params = useParams();
  const slug = params.slug as string;
  const module = getModuleById(slug);
  
  const [mounted, setMounted] = useState(false);
  const [completedSections, setCompletedSections] = useState<string[]>([]);

  useEffect(() => {
    setMounted(true);
    if (module) {
      const progress = getModuleProgress(module.id);
      setCompletedSections(progress.completed);
    }
  }, [module]);

  if (!module) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-[#1B4332]">Modulo non trovato</h1>
        <Link href="/moduli" className="text-[#2D6A4F] hover:underline mt-4 inline-block">
          ← Torna ai moduli
        </Link>
      </div>
    );
  }

  const handleMarkComplete = (sectionId: string) => {
    markSectionComplete(module.id, sectionId);
    setCompletedSections(prev => [...prev, sectionId]);
  };

  const progress = getModuleCompletionPercentage(module.id, module.sections.length);

  return (
    <div className="p-8">
      <Breadcrumb 
        items={[
          { label: 'Moduli', href: '/moduli' },
          { label: module.title }
        ]} 
      />

      {/* Module Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
        <div className="flex items-start gap-4 mb-6">
          <div 
            className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl"
            style={{ backgroundColor: `${module.color}20`, color: module.color }}
          >
            {module.icon}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-[#1B4332] mb-2">{module.title}</h1>
            <p className="text-[#52796F]">{module.description}</p>
          </div>
        </div>

        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-[#52796F]">
            {completedSections.length}/{module.sections.length} sezioni completate
          </span>
          <span className="text-sm font-medium text-[#2D6A4F]">{progress}%</span>
        </div>
        <ProgressBar progress={progress} color={module.color} size="lg" />
      </div>

      {/* Sections List */}
      <div className="space-y-4">
        {module.sections.map((section, index) => {
          const isCompleted = completedSections.includes(section.id);
          
          return (
            <div 
              key={section.id}
              className={`
                bg-white rounded-xl p-5 shadow-sm border-2 transition-all duration-200
                ${isCompleted ? 'border-[#2D6A4F]/30' : 'border-transparent hover:border-[#8B7355]/30'}
              `}
            >
              <div className="flex items-start gap-4">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: isCompleted ? '#2D6A4F' : '#F5F0E8' }}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <span className="text-sm font-medium text-[#52796F]">{index + 1}</span>
                  )}
                </div>

                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-[#2C3E2E] mb-3">
                    {section.title}
                  </h2>
                  
                  {/* Content */}
                  <div className="content text-[#52796F] mb-4">
                    {section.content.split('\n').map((line, i) => {
                      if (line.startsWith('**') && line.endsWith('**')) {
                        return <h3 key={i} className="text-base font-semibold text-[#2C3E2E] mt-4 mb-2">{line.replace(/\*\*/g, '')}</h3>;
                      }
                      if (line.startsWith('- ')) {
                        return <li key={i} className="ml-4">{line.substring(2)}</li>;
                      }
                      if (line.trim() === '') {
                        return <br key={i} />;
                      }
                      // Bold text
                      const parts = line.split(/(\*\*[^*]+\*\*)/g);
                      return (
                        <p key={i} className="mb-2">
                          {parts.map((part, j) => {
                            if (part.startsWith('**') && part.endsWith('**')) {
                              return <strong key={j}>{part.replace(/\*\*/g, '')}</strong>;
                            }
                            return part;
                          })}
                        </p>
                      );
                    })}
                  </div>

                  {/* Key Points */}
                  {section.keyPoints && section.keyPoints.length > 0 && (
                    <div className="bg-[#F5F0E8] rounded-lg p-4 mb-4">
                      <p className="text-xs font-medium text-[#2D6A4F] uppercase mb-2">Punti chiave</p>
                      <ul className="space-y-1">
                        {section.keyPoints.map((point, i) => (
                          <li key={i} className="text-sm text-[#52796F] flex items-start gap-2">
                            <ChevronRight className="w-4 h-4 text-[#2D6A4F] flex-shrink-0 mt-0.5" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Action Button */}
                  {!isCompleted && (
                    <button
                      onClick={() => handleMarkComplete(section.id)}
                      className="mt-4 flex items-center gap-2 px-4 py-2 bg-[#2D6A4F] text-white rounded-lg font-medium text-sm hover:bg-[#1B4332] transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      Segna come completata
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Back to Moduli */}
      <div className="mt-8">
        <Link 
          href="/moduli"
          className="flex items-center gap-2 text-[#52796F] hover:text-[#2D6A4F] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Torna ai moduli
        </Link>
      </div>
    </div>
  );
}