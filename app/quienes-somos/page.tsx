'use client';

import { FadeIn } from '@/components/FadeIn';
import { Lightbulb, Users, Target, Award } from 'lucide-react';
import Image from 'next/image';

export default function QuienesSomos() {
  return (
    <div className="py-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <FadeIn>
              <h2 className="text-[#7A1E2D] font-semibold text-sm mb-4 flex items-center">
                <span className="w-6 h-1 bg-[#7A1E2D] rounded-full mr-3"></span>
                Quiénes Somos
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-[#1a202c] mb-6 leading-tight tracking-tight">
                Redefiniendo el impacto académico en tu comunidad
              </h3>
              <p className="text-[#4a5568] mb-6 leading-relaxed text-lg">
                Somos una organización iberoamericana de educación superior. Nuestro propósito es brindarte las herramientas y metodologías para que destaques en un entorno global competitivo.
              </p>
              <p className="text-[#718096] mb-10 leading-relaxed">
                Articulamos esfuerzos con universidades, empleadores y redes internacionales para garantizar que lo que aprendes tenga aplicación práctica y valor real.
              </p>
            </FadeIn>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: 'Innovación', desc: 'Aprende con metodologías ágiles y actuales.', icon: Lightbulb },
                { title: 'Colaboración', desc: 'Conecta con una red internacional.', icon: Users },
                { title: 'Impacto Social', desc: 'Transforma realidades en tu entorno.', icon: Target },
                { title: 'Excelencia', desc: 'Calidad académica garantizada.', icon: Award },
              ].map((value, i) => (
                <FadeIn key={i} delay={0.1 * i}>
                  <div className="bg-[#FAFAFA] p-5 rounded-2xl border border-gray-100 hover:border-[#7A1E2D] hover:shadow-md transition-all group cursor-default h-full">
                    <value.icon className="w-6 h-6 text-[#7A1E2D] mb-3 group-hover:scale-110 transition-transform" />
                    <div className="font-semibold text-[#1a202c] mb-1">{value.title}</div>
                    <p className="text-sm text-[#4a5568]">{value.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
          <div className="relative h-[550px] rounded-[2rem] overflow-hidden shadow-2xl border border-gray-100">
            <Image 
              src="https://picsum.photos/seed/youth/800/1000" 
              alt="Estudiantes colaborando" 
              fill 
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a202c]/90 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                <p className="font-medium text-[#1a202c] text-lg">&quot;La educación no solo transfiere conocimiento, te da el poder de diseñar el futuro.&quot;</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
