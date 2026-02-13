"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/header/page';
import Footer from '@/components/footer/page';
import { Heart, Home, Utensils, Stethoscope, TreePine, Users, Wifi, Shield, Sun, Moon, ChevronRight, ChevronLeft, X, MapPin, Phone, Clock } from 'lucide-react';

const Instalaciones = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeArea, setActiveArea] = useState(0);

  const areas = [
    {
      id: 'habitaciones',
      title: 'Habitaciones',
      subtitle: 'Espacios de descanso y confort',
      description: 'Habitaciones amplias, ventiladas y llenas de luz natural. Cada espacio está diseñado pensando en la comodidad y seguridad de nuestros residentes, con camas especializadas, mobiliario ergonómico y detalles que hacen de cada habitación un verdadero hogar.',
      features: ['Camas hospitalarias ajustables', 'Ventilación natural', 'Baños adaptados', 'Iluminación cálida', 'Timbre de emergencia', 'Armario personal'],
      icon: Home,
      color: 'from-amber-500 to-orange-600',
      images: [
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
        'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80'
      ]
    },
    {
      id: 'comedor',
      title: 'Comedor y Cocina',
      subtitle: 'Nutrición con amor',
      description: 'Nuestro comedor es un espacio de encuentro y alegría donde compartimos tres comidas diarias balanceadas. La cocina cuenta con todas las normas de higiene y seguridad, preparando alimentos nutritivos adaptados a las necesidades de cada residente.',
      features: ['Menús nutricionales', 'Dietas especiales', 'Ambiente familiar', 'Cocina industrial', 'Horarios flexibles', 'Supervisión nutricional'],
      icon: Utensils,
      color: 'from-emerald-500 to-teal-600',
      images: [
        'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&q=80',
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80'
      ]
    },
    {
      id: 'enfermeria',
      title: 'Enfermería',
      subtitle: 'Cuidado profesional 24/7',
      description: 'Contamos con una enfermería equipada y personal de salud disponible las 24 horas. Realizamos seguimiento médico constante, administración de medicamentos y atención de emergencias con todo el amor y profesionalismo que nuestros mayores merecen.',
      features: ['Atención 24 horas', 'Equipos médicos', 'Control de medicamentos', 'Historia clínica digital', 'Convenios de salud', 'Emergencias'],
      icon: Stethoscope,
      color: 'from-blue-500 to-indigo-600',
      images: [
        'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
        'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=80'
      ]
    },
    {
      id: 'zonas-verdes',
      title: 'Zonas Verdes',
      subtitle: 'Conexión con la naturaleza',
      description: 'Amplios jardines y zonas al aire libre donde nuestros residentes pueden disfrutar del sol, pasear, meditar o simplemente respirar aire puro. La naturaleza es parte fundamental de nuestro enfoque de bienestar integral.',
      features: ['Jardines cuidados', 'Senderos accesibles', 'Áreas de sombra', 'Huerta comunitaria', 'Espacios de meditación', 'Bancas de descanso'],
      icon: TreePine,
      color: 'from-green-500 to-emerald-600',
      images: [
        'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
      ]
    },
    {
      id: 'salon-social',
      title: 'Salón Social',
      subtitle: 'Encuentro y recreación',
      description: 'Un espacio amplio y acogedor para actividades grupales, celebraciones, terapias recreativas y momentos de convivencia. Aquí se fortalecen los lazos de amistad y se celebra la vida cada día.',
      features: ['Televisión', 'Juegos de mesa', 'Actividades grupales', 'Celebraciones', 'Terapia ocupacional', 'Visitas familiares'],
      icon: Users,
      color: 'from-purple-500 to-violet-600',
      images: [
        'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&q=80',
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80'
      ]
    },
    {
      id: 'capilla',
      title: 'Capilla',
      subtitle: 'Paz espiritual',
      description: 'Un espacio sagrado para la oración, reflexión y conexión espiritual. Celebramos misas regulares y ofrecemos acompañamiento espiritual para nutrir el alma de nuestros residentes.',
      features: ['Misas semanales', 'Oración diaria', 'Acompañamiento espiritual', 'Ambiente de paz', 'Celebraciones religiosas', 'Meditación'],
      icon: Heart,
      color: 'from-rose-500 to-pink-600',
      images: [
        'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=800&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80'
      ]
    }
  ];

  const amenities = [
    { icon: Wifi, title: 'WiFi', desc: 'Conectividad para videollamadas' },
    { icon: Shield, title: 'Seguridad', desc: 'Vigilancia 24/7' },
    { icon: Sun, title: 'Luz Natural', desc: 'Espacios iluminados' },
    { icon: Moon, title: 'Atención Nocturna', desc: 'Cuidado permanente' }
  ];

  const gallery = [
    'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80',
    'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&q=80',
    'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=600&q=80',
    'https://images.unsplash.com/photo-1516733968668-dbdce39c4651?w=600&q=80',
    'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=600&q=80',
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80'
  ];

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1920&q=80" alt="Instalaciones Hero" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-amber-900/80 via-amber-800/60 to-transparent" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
            <div className="max-w-2xl">
              <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
                <MapPin className="w-4 h-4 inline mr-2" />
                Caramanta, Antioquia
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Nuestras <span className="text-amber-300">Instalaciones</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Un hogar diseñado con amor, donde cada espacio está pensado para el bienestar, confort y felicidad de nuestros residentes.
              </p>
              <a href="#areas" className="inline-flex items-center bg-white text-amber-700 px-8 py-4 rounded-full font-semibold hover:bg-amber-50 transition-all transform hover:scale-105 shadow-xl">
                Explorar espacios <ChevronRight className="w-5 h-5 ml-2" />
              </a>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-amber-50 to-transparent" />
        </section>

        {/* Amenities Quick View */}
        <section className="py-12 -mt-16 relative z-20">
          <div className="max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {amenities.map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-xl text-center transform hover:-translate-y-2 transition-all">
                  <item.icon className="w-10 h-10 text-amber-500 mx-auto mb-3" />
                  <h4 className="font-bold text-gray-800 mb-1">{item.title}</h4>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Areas Section */}
        <section id="areas" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-amber-600 font-semibold text-lg">Espacios diseñados con amor</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-4">Nuestras Áreas</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">Cada rincón de nuestra fundación está pensado para brindar comodidad, seguridad y felicidad</p>
            </div>

            {/* Area Tabs */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {areas.map((area, i) => (
                <button
                  key={area.id}
                  onClick={() => setActiveArea(i)}
                  className={`flex items-center px-6 py-3 rounded-full font-medium transition-all ${
                    activeArea === i
                      ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-amber-50 shadow'
                  }`}
                >
                  <area.icon className="w-5 h-5 mr-2" />
                  {area.title}
                </button>
              ))}
            </div>

            {/* Active Area Detail */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="relative h-80 lg:h-auto">
                  <img src={areas[activeArea].images[0]} alt={areas[activeArea].title} className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${areas[activeArea].color} opacity-20`} />
                  <div className={`absolute top-6 left-6 inline-flex p-4 rounded-2xl bg-gradient-to-br ${areas[activeArea].color} text-white shadow-lg`}>
                    {React.createElement(areas[activeArea].icon, { className: "w-8 h-8" })}
                  </div>
                </div>
                <div className="p-10 lg:p-12">
                  <span className="text-amber-600 font-medium">{areas[activeArea].subtitle}</span>
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-6">{areas[activeArea].title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">{areas[activeArea].description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    {areas[activeArea].features.map((feature, i) => (
                      <div key={i} className="flex items-center">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${areas[activeArea].color} mr-3`} />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Area Navigation */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={() => setActiveArea((prev) => (prev - 1 + areas.length) % areas.length)}
                className="p-4 bg-white rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-x-1"
              >
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
              <button
                onClick={() => setActiveArea((prev) => (prev + 1) % areas.length)}
                className="p-4 bg-white rounded-full shadow-lg hover:shadow-xl transition-all hover:translate-x-1"
              >
                <ChevronRight className="w-6 h-6 text-gray-600" />
              </button>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-100 to-orange-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-amber-600 font-semibold text-lg">Momentos especiales</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-4">Galería</h2>
              <p className="text-xl text-gray-600">Imágenes que reflejan el amor y la vida en nuestro hogar</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {gallery.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedImage(img)}
                  className={`relative overflow-hidden rounded-2xl cursor-pointer transform hover:scale-105 transition-all shadow-lg ${
                    i === 0 ? 'md:col-span-2 md:row-span-2' : ''
                  }`}
                >
                  <img src={img} alt={`Galería ${i + 1}`} className={`w-full object-cover ${i === 0 ? 'h-full min-h-64' : 'h-48 md:h-56'}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-6">
                    <span className="text-white font-medium">Ver imagen</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Image Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
            <button className="absolute top-6 right-6 text-white hover:text-amber-400 transition-colors">
              <X className="w-8 h-8" />
            </button>
            <img src={selectedImage} alt="Imagen ampliada" className="max-w-full max-h-[90vh] rounded-lg shadow-2xl" />
          </div>
        )}

        {/* Info Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-amber-600 font-semibold text-lg">¿Por qué elegirnos?</span>
                <h2 className="text-4xl font-bold text-gray-800 mt-2 mb-6">Un hogar con todo lo que necesitan</h2>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  Nuestras instalaciones en Caramanta, Antioquia, están diseñadas siguiendo los más altos estándares de calidad y seguridad para el cuidado de personas mayores. Cada detalle ha sido pensado con amor para crear un ambiente donde nuestros residentes se sientan en casa.
                </p>
                <div className="space-y-4">
                  {[
                    { icon: Shield, text: 'Instalaciones seguras y accesibles' },
                    { icon: Heart, text: 'Ambiente cálido y familiar' },
                    { icon: Stethoscope, text: 'Atención médica permanente' },
                    { icon: Users, text: 'Personal capacitado y amoroso' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-4">
                      <div className="p-3 bg-amber-100 rounded-xl">
                        <item.icon className="w-6 h-6 text-amber-600" />
                      </div>
                      <span className="text-gray-700 font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80" alt="Nuestro hogar" className="rounded-3xl shadow-2xl" />
                <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-amber-500 to-orange-600 text-white p-8 rounded-2xl shadow-xl">
                  <div className="text-4xl font-bold mb-1">49</div>
                  <div className="text-white/90">Residentes<br />capacidad 2025</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="p-10 md:p-12">
                  <span className="text-amber-600 font-semibold">Encuéntranos</span>
                  <h3 className="text-3xl font-bold text-gray-800 mt-2 mb-6">Nuestra Ubicación</h3>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-amber-100 rounded-xl">
                        <MapPin className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">Dirección</h4>
                        <p className="text-gray-600">Caramanta, Antioquia, Colombia</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-amber-100 rounded-xl">
                        <Phone className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">Teléfono</h4>
                        <p className="text-gray-600">Contáctanos para más información</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-amber-100 rounded-xl">
                        <Clock className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">Horario de visitas</h4>
                        <p className="text-gray-600">Todos los días de 8:00 AM a 5:00 PM</p>
                      </div>
                    </div>
                  </div>
                  <Link href="/apoyar" className="inline-flex items-center mt-8 bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:from-amber-600 hover:to-orange-700 transition-all transform hover:scale-105 shadow-lg">
                    <Heart className="w-5 h-5 mr-2" /> Visítanos
                  </Link>
                </div>
                <div className="h-64 md:h-auto bg-gray-200">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15867.542742853125!2d-75.64166!3d5.54944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4418c26a8f0001%3A0x1234567890abcdef!2sCaramanta%2C%20Antioquia!5e0!3m2!1ses!2sco!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '300px' }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Ubicación"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-600 to-orange-600">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">¿Te gustaría conocernos?</h2>
            <p className="text-xl text-white/90 mb-10">Agenda una visita y conoce de cerca el amor con el que cuidamos a nuestros mayores</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/apoyar" className="inline-flex items-center justify-center bg-white text-amber-700 px-10 py-5 rounded-full font-semibold text-lg hover:bg-amber-50 transition-all transform hover:scale-105 shadow-xl">
                <Heart className="w-6 h-6 mr-3" /> Quiero Ayudar
              </Link>
              <Link href="/nosotros" className="inline-flex items-center justify-center border-2 border-white text-white px-10 py-5 rounded-full font-semibold text-lg hover:bg-white hover:text-amber-700 transition-all">
                Conoce Nuestra Historia
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Instalaciones;