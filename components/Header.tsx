'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Inicio', path: '/' },
    { name: 'Quiénes somos', path: '/quienes-somos' },
    { name: 'Programas', path: '/programas' },
    { name: 'Proyectos', path: '/proyectos' },
    { name: 'Investigación', path: '/investigacion' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0F2A44] to-[#7A1E2D] flex items-center justify-center rounded-xl shrink-0 shadow-sm">
              <span className="text-white font-bold text-xl">O</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[#0F2A44] font-bold text-lg tracking-tight">OIES</span>
              <span className="text-[#718096] text-xs font-medium">Educación Superior</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium text-[#4a5568]">
            {navItems.map((item) => (
              <Link key={item.name} href={item.path} className="hover:text-[#7A1E2D] transition-colors">
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <Link href="/contacto" className="text-sm font-medium text-[#4a5568] hover:text-[#7A1E2D] transition-colors">Contacto</Link>
            <Link href="/programas" className="bg-[#0F2A44] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#7A1E2D] transition-colors shadow-sm hover:shadow-md">
              Conoce los programas
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="lg:hidden bg-white border-b border-gray-100 px-4 py-6 space-y-5 shadow-lg"
        >
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.path} 
              className="block text-base font-medium text-[#4a5568] hover:text-[#7A1E2D] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/contacto" className="block text-base font-medium text-[#4a5568] hover:text-[#7A1E2D] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
            Contacto
          </Link>
          <Link href="/programas" className="block w-full text-center px-6 py-3 bg-[#0F2A44] text-white font-medium text-base rounded-full shadow-md mt-4" onClick={() => setIsMobileMenuOpen(false)}>
            Conoce los programas
          </Link>
        </motion.div>
      )}
    </header>
  );
}
