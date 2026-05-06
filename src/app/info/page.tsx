'use client';

import Breadcrumb from '@/components/Breadcrumb';
import { GraduationCap, BookOpen, Heart, Award } from 'lucide-react';

export default function InfoPage() {
  return (
    <div className="p-8">
      <Breadcrumb items={[{ label: 'Info' }]} />

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1B4332] mb-2">
          Informazioni
        </h1>
        <p className="text-[#52796F]">
          Dettagli sull'applicazione e sulla lezione originale
        </p>
      </div>

      {/* About Section */}
      <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 bg-[#2D6A4F] rounded-xl flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#1B4332] mb-2">
              Basato sulla lezione della Professoressa Botti
            </h2>
            <p className="text-[#52796F] mb-4">
              Questa applicazione è stata sviluppata come strumento didattico complementare 
              alla lezione di Anatomia Veterinaria tenuta dalla Professoressa Maddalena Botti 
              dell'Università degli Studi di Parma.
            </p>
            <p className="text-sm text-[#52796F]">
              La trascrizione della lezione è stata elaborata per creare contenuti 
              interattivi che facilitano l'apprendimento dell'anatomia del cavallo.
            </p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-[#2D6A4F]/10 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-[#2D6A4F]" />
            </div>
            <h3 className="font-semibold text-[#2C3E2E]">4 Moduli Didattici</h3>
          </div>
          <p className="text-sm text-[#52796F]">
            Contenuti strutturati sull'apparato locomotore, sistema cardiovascolare, 
            sistema nervoso e organi di senso.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-[#8B7355]/10 rounded-xl flex items-center justify-center">
              <Heart className="w-6 h-6 text-[#8B7355]" />
            </div>
            <h3 className="font-semibold text-[#2C3E2E]">Quiz Interattivi</h3>
          </div>
          <p className="text-sm text-[#52796F]">
            Metti alla prova le tue conoscenze con quiz a risposta multipla 
            e feedback immediato.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-[#52796F]/10 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-[#52796F]" />
            </div>
            <h3 className="font-semibold text-[#2C3E2E]">Glossario</h3>
          </div>
          <p className="text-sm text-[#52796F]">
            Oltre 40 termini anatomici con definizioni e categorie per 
            un facile riferimento.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-[#1B4332]/10 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-[#1B4332]" />
            </div>
            <h3 className="font-semibold text-[#2C3E2E]">Progresso Salvato</h3>
          </div>
          <p className="text-sm text-[#52796F]">
            Il tuo avanzamento viene salvato automaticamente nel browser 
            senza necessità di account.
          </p>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="bg-[#F5F0E8] rounded-xl p-6">
        <h3 className="font-semibold text-[#2C3E2E] mb-3">Dettagli Tecnici</h3>
        <ul className="space-y-2 text-sm text-[#52796F]">
          <li>• <strong>Tipo:</strong> PWA (Progressive Web App)</li>
          <li>• <strong>Framework:</strong> Next.js con React</li>
          <li>• <strong>Styling:</strong> Tailwind CSS</li>
          <li>• <strong>Storage:</strong> LocalStorage browser (nessun server)</li>
          <li>• <strong>Offline:</strong> Supporto completo per accesso senza connessione</li>
          <li>• <strong>Gratuito:</strong> Nessun account o pagamento richiesto</li>
        </ul>
      </div>

      {/* Version */}
      <div className="mt-8 text-center text-sm text-[#52796F]">
        <p>Anatomia Vet Cavallo v1.0</p>
        <p className="mt-1">Sviluppato per scopi educativi</p>
      </div>
    </div>
  );
}