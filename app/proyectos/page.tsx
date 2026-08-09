'use client';

import { FadeIn } from '@/components/FadeIn';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Proyectos() {
  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <FadeIn className="max-w-2xl">
            <h2 className="text-[#7A1E2D] font-semibold text-sm mb-4 flex items-center">
              <span className="w-6 h-1 bg-[#7A1E2D] rounded-full mr-3"></span>
              Impacto Real
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#1a202c] mb-4 tracking-tight">Proyectos en Acción</h3>
            <p className="text-[#4a5568] text-lg">
              Involúcrate en iniciativas que resuelven problemas reales en diferentes comunidades de Iberoamérica.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <Link href="#" className="inline-flex items-center justify-center gap-2 bg-white border border-gray-200 text-[#1a202c] font-medium px-6 py-3 rounded-full text-sm hover:bg-gray-50 transition-colors shadow-sm">
              Ver galería de proyectos <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              title: 'Laboratorio de Innovación Urbana', 
              category: 'Sostenibilidad', 
              location: 'Guatemala',
              img: 'https://picsum.photos/seed/innovation/600/400' 
            },
            { 
              title: 'Red de Emprendedores Jóvenes', 
              category: 'Desarrollo', 
              location: 'Colombia',
              img: 'https://picsum.photos/seed/youth_col/600/400' 
            },
            { 
              title: 'Bootcamp de Tecnología Cívica', 
              category: 'Tecnología', 
              location: 'Internacional',
              img: 'https://picsum.photos/seed/tech/600/400' 
            },
            { 
              title: 'Escuela de Liderazgo Comunitario', 
              category: 'Educación', 
              location: 'México',
              img: 'https://picsum.photos/seed/mexico/600/400' 
            },
            { 
              title: 'Iniciativa Océanos Limpios', 
              category: 'Medio Ambiente', 
              location: 'Costa Rica',
              img: 'https://picsum.photos/seed/costarica/600/400' 
            },
            { 
              title: 'Hackathon por la Salud Pública', 
              category: 'Salud Digital', 
              location: 'Argentina',
              img: 'https://picsum.photos/seed/argentina/600/400' 
            },
          ].map((proj, i) => (
            <FadeIn key={i} delay={0.1 * i}>
              <div className="bg-white rounded-[2rem] shadow-md border border-gray-100 overflow-hidden flex flex-col h-full group cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="relative h-56 overflow-hidden">
                  <Image 
                    src={proj.img} 
                    alt={proj.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-[#0F2A44] px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                      {proj.location}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs font-bold text-[#7A1E2D] uppercase tracking-wider mb-2">{proj.category}</span>
                  <h4 className="text-xl font-bold text-[#1a202c] mb-4 leading-snug group-hover:text-[#7A1E2D] transition-colors">
                    {proj.title}
                  </h4>
                  <div className="mt-auto flex items-center text-sm font-semibold text-[#718096] group-hover:text-[#1a202c] transition-colors">
                    Descubrir más <ArrowUpRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
