'use client';

import { FadeIn } from '@/components/FadeIn';
import { Target, BookOpen, Microchip, Building2, ChevronRight } from 'lucide-react';

export default function Programas() {
  return (
    <div className="py-24 bg-[#FAFAFA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-[#7A1E2D] font-semibold text-sm mb-4 flex items-center justify-center">
              <span className="w-6 h-1 bg-[#7A1E2D] rounded-full mr-3"></span>
              Tu camino de aprendizaje
              <span className="w-6 h-1 bg-[#7A1E2D] rounded-full ml-3"></span>
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#1a202c] mb-6 tracking-tight">
              Programas Académicos
            </h3>
            <p className="text-[#4a5568] text-lg">
              Elige la modalidad que mejor se adapte a tus objetivos. Diseñados para potenciar tus habilidades y abrirte nuevas puertas.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Talleres Prácticos', desc: 'Aprende habilidades específicas en sesiones intensivas y dinámicas.', icon: Target },
            { title: 'Diplomados', desc: 'Especialízate con programas estructurados para destacar en tu área.', icon: BookOpen },
            { title: 'Microcredenciales', desc: 'Valida tus competencias rápidamente y mejora tu perfil profesional.', icon: Microchip },
            { title: 'Escuelas', desc: 'Fórmate como líder con ecosistemas integrales de aprendizaje.', icon: Building2 },
          ].map((prog, i) => (
            <FadeIn key={i} delay={0.1 * i} className="h-full">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col cursor-pointer h-full">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#7A1E2D] transition-colors">
                  <prog.icon className="w-6 h-6 text-[#7A1E2D] group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-[#1a202c] mb-3">{prog.title}</h4>
                <p className="text-sm text-[#4a5568] flex-grow mb-6 leading-relaxed">{prog.desc}</p>
                <div className="inline-flex items-center text-sm font-semibold text-[#7A1E2D] group-hover:text-[#0F2A44] transition-colors mt-auto">
                  Saber más <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
