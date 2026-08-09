'use client';

import { FadeIn } from '@/components/FadeIn';
import { BookMarked, ArrowUpRight } from 'lucide-react';

export default function Investigacion() {
  return (
    <div className="py-24 bg-[#FAFAFA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <FadeIn>
              <h2 className="text-[#7A1E2D] font-semibold text-sm mb-4 flex items-center">
                <span className="w-6 h-1 bg-[#7A1E2D] rounded-full mr-3"></span>
                Investigación Abierta
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-[#1a202c] mb-6 tracking-tight">Aprende con evidencia</h3>
              <p className="text-[#4a5568] mb-8 text-lg leading-relaxed">
                Accede a estudios, guías y recursos desarrollados por nuestros investigadores. Información útil para tus proyectos y desarrollo profesional.
              </p>
              <button className="inline-flex items-center justify-center gap-2 bg-[#0F2A44] text-white font-medium px-8 py-4 rounded-full text-sm hover:bg-[#7A1E2D] transition-colors shadow-md">
                Explorar biblioteca <BookMarked className="w-4 h-4 ml-1" />
              </button>
            </FadeIn>
          </div>
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl shadow-md border border-gray-100 overflow-hidden flex flex-col">
              {[
                { title: 'IA y el futuro del trabajo para jóvenes', type: 'Estudio de Tendencias', date: 'Octubre 2025' },
                { title: 'Habilidades blandas más demandadas por startups', type: 'Guía Práctica', date: 'Agosto 2025' },
                { title: 'Salud mental y balance en la educación remota', type: 'Reporte', date: 'Marzo 2025' },
                { title: 'El rol de los jóvenes en las ciudades sostenibles', type: 'Estudio de Casos', date: 'Febrero 2025' },
                { title: 'Panorama del emprendimiento universitario', type: 'Reporte Anual', date: 'Diciembre 2024' },
              ].map((item, i) => (
                <FadeIn key={i} delay={0.1 * i} className={`p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:bg-slate-50 transition-colors cursor-pointer ${i !== 0 ? 'border-t border-gray-100' : ''}`}>
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-semibold bg-red-50 text-[#7A1E2D] px-2.5 py-1 rounded-md">{item.type}</span>
                      <span className="text-sm text-[#718096]">{item.date}</span>
                    </div>
                    <h4 className="text-lg font-bold text-[#1a202c] hover:text-[#7A1E2D] transition-colors">
                      {item.title}
                    </h4>
                  </div>
                  <div className="shrink-0 w-12 h-12 rounded-full bg-[#FAFAFA] flex items-center justify-center text-[#4a5568] hover:bg-[#7A1E2D] hover:text-white transition-all self-start sm:self-center shadow-sm">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
