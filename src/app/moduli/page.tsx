'use client';

import { modules } from '@/lib/content';
import { getModuleCompletionPercentage, getModuleProgress } from '@/lib/storage';
import ModuleCard from '@/components/ModuleCard';
import Breadcrumb from '@/components/Breadcrumb';

export default function ModuliPage() {
  return (
    <div className="p-8">
      <Breadcrumb items={[{ label: 'Moduli' }]} />
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1B4332] mb-2">
          Moduli Didattici
        </h1>
        <p className="text-[#52796F]">
          Esplora tutti i moduli per imparare l'anatomia del cavallo
        </p>
      </div>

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
    </div>
  );
}