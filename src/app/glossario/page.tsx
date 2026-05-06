'use client';

import { useEffect, useState } from 'react';
import { glossaryTerms, getGlossaryByCategory } from '@/lib/content';
import { toggleGlossaryLearned, isGlossaryLearned, getProgress } from '@/lib/storage';
import GlossaryTermComponent from '@/components/GlossaryTerm';
import Breadcrumb from '@/components/Breadcrumb';
import { Search } from 'lucide-react';

export default function GlossarioPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tutti');
  const [mounted, setMounted] = useState(false);
  const [learnedTerms, setLearnedTerms] = useState<string[]>([]);

  useEffect(() => {
    setMounted(true);
    const progress = getProgress();
    setLearnedTerms(progress.glossary);
  }, []);

  const categories = ['Tutti', ...Object.keys(getGlossaryByCategory()).sort()];
  
  const filteredTerms = glossaryTerms.filter(term => {
    const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          term.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tutti' || term.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleToggle = (term: string) => {
    toggleGlossaryLearned(term);
    setLearnedTerms(prev => 
      prev.includes(term) ? prev.filter(t => t !== term) : [...prev, term]
    );
  };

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

  return (
    <div className="p-8">
      <Breadcrumb items={[{ label: 'Glossario' }]} />

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1B4332] mb-2">
          Glossario Anatomico
        </h1>
        <p className="text-[#52796F]">
          Termini e definizioni dell'anatomia del cavallo
        </p>
      </div>

      {/* Stats */}
      <div className="bg-white rounded-xl p-4 shadow-sm mb-6 flex items-center justify-between">
        <span className="text-[#52796F]">
          <span className="font-semibold text-[#2D6A4F]">{learnedTerms.length}</span> termini appresi su {glossaryTerms.length}
        </span>
        <div className="w-32 h-2 bg-[#F5F0E8] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#2D6A4F] rounded-full"
            style={{ width: `${(learnedTerms.length / glossaryTerms.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#52796F]" />
          <input
            type="text"
            placeholder="Cerca un termine..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D6A4F] focus:outline-none transition-colors"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D6A4F] focus:outline-none bg-white"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Terms List */}
      <div className="space-y-3">
        {filteredTerms.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-[#52796F]">Nessun termine trovato</p>
          </div>
        ) : (
          filteredTerms.map((term) => (
            <GlossaryTermComponent
              key={term.term}
              term={term.term}
              definition={term.definition}
              category={term.category}
              isLearned={learnedTerms.includes(term.term)}
              onToggle={() => handleToggle(term.term)}
            />
          ))
        )}
      </div>
    </div>
  );
}