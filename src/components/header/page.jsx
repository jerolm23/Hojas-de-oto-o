"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import LanguageButton from "@/components/integrations/GoogleTranslate/LanguageButton";

const Header = ({ transparent = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (transparent) {
        setScrolled(window.scrollY > 80);
      } else {
        setScrolled(true);
      }
    };
    
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [transparent]);

  const menuItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Nosotros', href: '/nosotros' },
    { label: 'Servicios', href: '/servicios' },
    { label: 'Instalaciones', href: '/instalaciones' },
    { label: 'Apoyar', href: '/apoyar' },
    { label: 'Contacto', href: '/contacto' }
  ];

  // Estilos dinámicos - transparente al inicio, sólido al hacer scroll con transición suave
  const headerBg = transparent && !scrolled 
    ? 'bg-gradient-to-b from-black/40 via-black/25 via-black/15 via-black/8 via-black/3 to-transparent backdrop-blur-[1px]' 
    : 'bg-gradient-to-r from-[#537473] to-[#3d5756] shadow-xl';
  
  const textColor = 'text-white';
  const hoverColor = 'hover:text-[#8AEAE5]';

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${headerBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">

          {/* LOGO con texto */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-12 h-12 md:w-14 md:h-14 transition-transform duration-300 group-hover:scale-110">
              <Image 
                src="/header/logo.png" 
                alt="Fundación Hojas de Otoño"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div>
              <h1 className={`text-lg md:text-xl font-bold transition-colors duration-500 ${textColor}`}>
                Hojas de Otoño
              </h1>
              <p className={`text-xs transition-colors duration-500 text-[#8AEAE5]`}>
                Fundación
              </p>
            </div>
          </Link>

          {/* MENÚ DESKTOP */}
          <nav className="hidden lg:flex space-x-8">
            {menuItems.map((item, i) => (
              <Link 
                key={i} 
                href={item.href} 
                className={`font-medium transition-colors relative group ${textColor} ${hoverColor}`}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#8AEAE5] transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* ACCIONES DESKTOP */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Botón de Idiomas con colores de la fundación */}
            <LanguageButton scrolled={scrolled} transparent={transparent} />

            {/* Botón Donar */}
            <Link 
              href="/apoyar" 
              className="px-6 py-2.5 rounded-full font-semibold transition-all transform hover:scale-105 bg-[#8AEAE5] text-[#537473] hover:bg-white hover:shadow-xl border-2 border-[#8AEAE5]"
            >
              Donar Ahora
            </Link>
          </div>

          {/* BOTÓN MENÚ MOBILE */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)} 
            className="lg:hidden p-2 rounded-lg transition-colors hover:bg-white/20 text-white"
            aria-label="Menú"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MENÚ MOBILE */}
      {menuOpen && (
        <div className="lg:hidden bg-[#537473] border-t border-[#8AEAE5]/30 shadow-xl">
          <nav className="flex flex-col px-4 py-4">
            {menuItems.map((item, i) => (
              <Link 
                key={i} 
                href={item.href} 
                className="text-white hover:text-[#8AEAE5] hover:bg-white/10 font-medium py-3 px-4 rounded-lg transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            
            {/* Traductor en móvil */}
            <div className="py-3 px-4">
              <LanguageButton scrolled={true} transparent={false} />
            </div>

            {/* Botón Donar móvil */}
            <div className="pt-4 mt-2 border-t border-[#8AEAE5]/30">
              <Link 
                href="/apoyar" 
                className="block bg-[#8AEAE5] text-[#537473] px-6 py-3 rounded-full font-semibold text-center hover:bg-white transition-all"
                onClick={() => setMenuOpen(false)}
              >
                Donar Ahora
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;