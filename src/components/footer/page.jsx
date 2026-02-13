import React from 'react';
import Link from 'next/link';
import { Heart, MapPin, Phone, Mail, Facebook, Instagram, MessageCircle, Clock, Users, Award } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const redes = [
    { icon: Facebook, href: 'https://www.facebook.com/fundacionhojasdeotono', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/fundacionhojasdeotono/', label: 'Instagram' },
    { icon: MessageCircle, href: 'https://wa.me/573226438588', label: 'WhatsApp' }
  ];

  return (
    <footer className="bg-gradient-to-b from-[#537473] to-[#3d5756] text-white">
      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Logo y descripción */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-3 mb-6">
              
              <div>
                <h3 className="text-xl font-bold text-white">Hojas de Otoño</h3>
                <p className="text-[#8AEAE5] text-sm">Fundación</p>
              </div>
            </Link>
            <p className="text-white/80 leading-relaxed mb-6">
              Un hogar para la vida, donde cada persona mayor encuentra calidez, respeto y amor.
            </p>
            <div className="flex space-x-3">
              {redes.map((red, i) => (
                <a
                  key={i}
                  href={red.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={red.label}
                  className="w-10 h-10 bg-[#8AEAE5]/20 hover:bg-[#8AEAE5] rounded-full flex items-center justify-center transition-all hover:scale-110"
                >
                  <red.icon className="w-5 h-5 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Horarios de Atención */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-[#8AEAE5] flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Horarios
            </h4>
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <p className="font-semibold text-white mb-2">Visitas</p>
                <p className="text-white/80 text-sm">Lunes a Domingo</p>
                <p className="text-white/80 text-sm">9:00 AM - 5:00 PM</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <p className="font-semibold text-white mb-2">Atención Telefónica</p>
                <p className="text-white/80 text-sm">Lunes a Viernes</p>
                <p className="text-white/80 text-sm">8:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-[#8AEAE5] flex items-center">
              <Mail className="w-5 h-5 mr-2" />
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#8AEAE5] mt-0.5 flex-shrink-0" />
                <span className="text-white/80">
                  Carrera 22 Ospina No.16-41<br />
                  Caramanta, Antioquia
                </span>
              </li>
              <li>
                <a href="tel:+573226438588" className="flex items-center space-x-3 text-white/80 hover:text-[#8AEAE5] transition-colors">
                  <Phone className="w-5 h-5 text-[#8AEAE5]" />
                  <span>322 643 8588</span>
                </a>
              </li>
              <li>
                <a href="tel:+573135881786" className="flex items-center space-x-3 text-white/80 hover:text-[#8AEAE5] transition-colors">
                  <Phone className="w-5 h-5 text-[#8AEAE5]" />
                  <span>313 588 1786</span>
                </a>
              </li>
              <li>
                <a href="mailto:fundacionhojasdeotono@gmail.com" className="flex items-start space-x-3 text-white/80 hover:text-[#8AEAE5] transition-colors">
                  <Mail className="w-5 h-5 text-[#8AEAE5] mt-0.5 flex-shrink-0" />
                  <span className="break-all text-sm">fundacionhojasdeotono@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Nuestra Misión */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-[#8AEAE5] flex items-center">
              <Heart className="w-5 h-5 mr-2" />
              Nuestra Misión
            </h4>
            <p className="text-white/80 mb-6 leading-relaxed text-sm">
              Brindar un hogar digno y amoroso para personas mayores, promoviendo su bienestar integral, respeto y calidad de vida.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm p-3 rounded-lg">
                <Users className="w-5 h-5 text-[#8AEAE5] flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold text-sm">49 Residentes</p>
                  <p className="text-white/70 text-xs">Capacidad actual</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm p-3 rounded-lg">
                <Award className="w-5 h-5 text-[#8AEAE5] flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold text-sm">Desde 2008</p>
                  <p className="text-white/70 text-xs">Años de servicio</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-[#8AEAE5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/60 text-sm text-center md:text-left">
              © {currentYear} Fundación Hojas de Otoño. Todos los derechos reservados.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <p className="text-white/60 text-sm flex items-center">
                Hecho con <Heart className="w-4 h-4 text-[#8AEAE5] mx-1" /> para nuestros mayores
              </p>
              <span className="hidden sm:inline text-white/40">|</span>
              <Link href="/nosotros" className="text-white/60 hover:text-[#8AEAE5] text-sm transition-colors">
                Sobre Nosotros
              </Link>
              <span className="hidden sm:inline text-white/40">|</span>
              <Link href="/contacto" className="text-white/60 hover:text-[#8AEAE5] text-sm transition-colors">
                Contacto
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;