'use client';

import { FadeIn } from '@/components/FadeIn';
import { 
  Globe, ArrowRight, PlayCircle, Calendar
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section id="inicio" className="relative pt-8 pb-24 lg:pt-16 lg:pb-32 overflow-hidden px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="relative bg-gradient-to-br from-[#0F2A44] via-[#112E4A] to-[#0F2A44] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
          {/* Background Elements */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <svg width="100%" height="100%" fill="none" viewBox="0 0 1024 768" preserveAspectRatio="none"><path d="M0 0l1024 768" stroke="white" strokeWidth="1"/><circle cx="800" cy="100" r="200" stroke="white" strokeWidth="1"/><path d="M200 400h400v200H200z" stroke="white" strokeWidth="1"/></svg>
          </div>

          <div className="relative z-10 p-10 md:p-20 h-full flex flex-col justify-center max-w-4xl">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-xs font-semibold mb-8 backdrop-blur-md border border-white/20 shadow-sm">
                <Globe className="w-4 h-4" />
                <span>Presencia activa en Iberoamérica</span>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <h1 className="text-white text-4xl md:text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-8 tracking-tight">
                Impulsamos la educación superior para tu futuro.
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <p className="text-gray-100 text-base md:text-lg mb-10 leading-relaxed opacity-95 max-w-2xl font-medium">
                Desarrollamos programas educativos de vanguardia, proyectos de investigación y experiencias prácticas en colaboración con las mejores universidades internacionales.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4">
              <Link href="/programas" className="inline-flex items-center justify-center gap-2 bg-white text-[#0F2A44] font-semibold px-8 py-4 rounded-full text-sm hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                Ver Programas
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/quienes-somos" className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-8 py-4 rounded-full text-sm hover:bg-white/10 transition-all backdrop-blur-sm">
                Sobre Nosotros
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* IMPACT STATS */}
      <section className="relative -mt-20 lg:-mt-28 z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <FadeIn>
          <div className="bg-white rounded-3xl shadow-xl shadow-black/5 border border-gray-100 p-8 md:p-10 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
            {[
              { label: 'Países con presencia', value: '22+' },
              { label: 'Universidades aliadas', value: '50+' },
              { label: 'Programas formativos', value: '120+' },
              { label: 'Proyectos en terreno', value: '80+' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center text-center px-4">
                <span className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-[#0F2A44] to-[#7A1E2D] bg-clip-text text-transparent mb-2">{stat.value}</span>
                <span className="text-sm text-[#4a5568] font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* TRANSMISSIONS & FORUMS */}
      <section id="transmisiones" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <FadeIn>
              <h2 className="text-red-500 font-semibold text-sm mb-4 flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-3"></span>
                Conecta en Vivo
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-[#1a202c] tracking-tight">Eventos y Masterclasses</h3>
            </FadeIn>
          </div>

          <FadeIn>
            <div className="bg-[#0F2A44] rounded-[2rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row relative">
              {/* Content side */}
              <div className="lg:w-1/2 p-10 md:p-14 flex flex-col justify-center text-white z-10">
                <span className="inline-block px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-md mb-6 w-max shadow-sm">
                  PRÓXIMAMENTE
                </span>
                <h4 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                  Creando tu marca personal en el entorno digital
                </h4>
                <p className="text-gray-200 mb-8 text-lg leading-relaxed">
                  Únete a creadores y profesionales para aprender estrategias clave que te ayudarán a destacar en redes y plataformas profesionales.
                </p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <button className="bg-[#7A1E2D] text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-[#5A1621] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto text-center">
                    Reservar mi lugar
                  </button>
                  <div className="flex items-center gap-2 text-sm font-medium text-gray-300 mt-2 sm:mt-0">
                    <Calendar className="w-5 h-5" />
                    14 de Noviembre, 16:00
                  </div>
                </div>
              </div>
              
              {/* Visual side */}
              <div className="lg:w-1/2 relative min-h-[350px] lg:min-h-full group overflow-hidden">
                <Image 
                  src="https://picsum.photos/seed/podcast/1000/800" 
                  alt="Masterclass en vivo" 
                  fill 
                  className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F2A44] to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 hover:scale-110 transition-all shadow-xl border border-white/30">
                    <PlayCircle className="w-10 h-10 text-white ml-1" />
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* NEWS */}
      <section id="noticias" className="py-24 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-12">
            <h2 className="text-[#7A1E2D] font-semibold text-sm mb-4 flex items-center">
              <span className="w-6 h-1 bg-[#7A1E2D] rounded-full mr-3"></span>
              Entérate
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#1a202c] tracking-tight">Últimas Noticias</h3>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Abrimos convocatoria para becas de liderazgo juvenil', 
                excerpt: 'Postúlate a nuestro nuevo programa diseñado para jóvenes agentes de cambio.',
                date: 'Hace 2 días',
                img: 'https://picsum.photos/seed/becas/400/300'
              },
              { 
                title: 'Consejos para prepararte antes de tu primer voluntariado', 
                excerpt: 'Todo lo que necesitas saber antes de sumarte a un proyecto en terreno.',
                date: 'Hace 1 semana',
                img: 'https://picsum.photos/seed/tips/400/300'
              },
              { 
                title: 'Resumen del festival de innovación tecnológica 2025', 
                excerpt: 'Revive los mejores momentos y las ideas ganadoras del fin de semana.',
                date: 'Hace 2 semanas',
                img: 'https://picsum.photos/seed/fest/400/300'
              },
            ].map((news, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer border border-gray-100 flex flex-col h-full hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={news.img} fill alt="News" className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <p className="text-sm text-[#7A1E2D] font-semibold mb-3">{news.date}</p>
                    <h4 className="text-xl font-bold text-[#1a202c] leading-tight mb-3 group-hover:text-[#7A1E2D] transition-colors">
                      {news.title}
                    </h4>
                    <p className="text-[#4a5568] mb-6 flex-grow">{news.excerpt}</p>
                    <span className="inline-flex items-center text-sm font-semibold text-[#1a202c] group-hover:text-[#7A1E2D] transition-colors">
                      Leer artículo <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
