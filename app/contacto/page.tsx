'use client';

import { FadeIn } from '@/components/FadeIn';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contacto() {
  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <FadeIn>
            <div className="w-20 h-20 bg-red-50 text-[#7A1E2D] rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm rotate-3">
              <Mail className="w-10 h-10" />
            </div>
            <h2 className="text-[#1a202c] text-3xl md:text-5xl font-bold leading-tight mb-6 tracking-tight">
              ¿Listo para dar el siguiente paso?
            </h2>
            <p className="text-[#4a5568] mb-10 text-lg">
              Escríbenos para conocer más sobre cómo puedes integrarte a nuestras actividades, becas y comunidades.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <FadeIn delay={0.1}>
            <div className="bg-[#FAFAFA] p-8 rounded-3xl border border-gray-100 shadow-sm h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-[#1a202c] mb-6">Información de contacto</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                    <MapPin className="w-5 h-5 text-[#7A1E2D]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1a202c]">Sede Principal</h4>
                    <p className="text-[#4a5568]">Ciudad de México, México</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                    <Mail className="w-5 h-5 text-[#7A1E2D]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1a202c]">Correo Electrónico</h4>
                    <p className="text-[#4a5568]">contacto@oies.org</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                    <Phone className="w-5 h-5 text-[#7A1E2D]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1a202c]">Teléfono</h4>
                    <p className="text-[#4a5568]">+52 55 1234 5678</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <form className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-black/5 flex flex-col gap-5">
              <h3 className="text-2xl font-bold text-[#1a202c] mb-2">Envíanos un mensaje</h3>
              <div>
                <label className="block text-sm font-medium text-[#4a5568] mb-1">Nombre completo</label>
                <input type="text" className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7A1E2D] focus:ring-1 focus:ring-[#7A1E2D] transition-all" placeholder="Tu nombre" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#4a5568] mb-1">Correo electrónico</label>
                <input type="email" className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7A1E2D] focus:ring-1 focus:ring-[#7A1E2D] transition-all" placeholder="tucorreo@ejemplo.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#4a5568] mb-1">Mensaje</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7A1E2D] focus:ring-1 focus:ring-[#7A1E2D] transition-all resize-none" placeholder="¿En qué te podemos ayudar?"></textarea>
              </div>
              <button type="button" className="w-full bg-[#0F2A44] text-white font-semibold py-3.5 rounded-xl hover:bg-[#7A1E2D] transition-colors mt-2 shadow-md">
                Enviar mensaje
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
