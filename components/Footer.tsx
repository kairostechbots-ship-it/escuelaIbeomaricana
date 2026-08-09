import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#0f172a] text-slate-300 py-16 px-4 sm:px-6 lg:px-8 border-t-[6px] border-[#7A1E2D]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0F2A44] to-[#7A1E2D] flex items-center justify-center rounded-xl shrink-0">
              <span className="text-white font-bold text-lg">O</span>
            </div>
            <span className="text-white font-bold tracking-tight">OIES</span>
          </div>
          <p className="text-sm font-medium opacity-80 text-center md:text-left max-w-sm">
            Empoderando a la nueva generación mediante formación y proyectos reales.
          </p>
          <div className="text-xs font-medium opacity-60 mt-2">
            © {new Date().getFullYear()} Organización Iberoamericana de Educación Superior.
          </div>
        </div>
        
        <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-4 text-sm font-semibold">
          <Link href="/quienes-somos" className="hover:text-white transition-colors">Transparencia</Link>
          <Link href="/quienes-somos" className="hover:text-white transition-colors">Aviso de Privacidad</Link>
          <Link href="/investigacion" className="hover:text-white transition-colors">Biblioteca</Link>
          <Link href="/contacto" className="hover:text-white transition-colors">Contacto</Link>
        </div>
      </div>
    </footer>
  );
}
