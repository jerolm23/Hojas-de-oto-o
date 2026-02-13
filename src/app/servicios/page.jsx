import React from 'react';
import Header from '@/components/header/page';
import Footer from '@/components/footer/page';
import { Stethoscope, Utensils, Activity, Smile, Users, Heart, Clock, Shield, Brain, Music } from 'lucide-react';

const Servicios = () => {
  const serviciosPrincipales = [
    {
      icon: <Stethoscope className="w-12 h-12" />,
      title: "Atención Médica Integral",
      description: "Control médico permanente con profesionales especializados en geriatría",
      detalles: [
        "Consultas médicas regulares",
        "Administración de medicamentos",
        "Control de signos vitales",
        "Seguimiento de enfermedades crónicas",
        "Atención de emergencias 24/7"
      ],
      color: "from-red-500 to-pink-600"
    },
    {
      icon: <Utensils className="w-12 h-12" />,
      title: "Nutrición Balanceada",
      description: "Alimentación nutritiva y personalizada según necesidades médicas",
      detalles: [
        "3 comidas diarias balanceadas",
        "Menús adaptados (diabéticos, hipertensos)",
        "Dietas especiales personalizadas",
        "Alimentación supervisada",
        "Hidratación controlada"
      ],
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: <Activity className="w-12 h-12" />,
      title: "Terapia Física",
      description: "Programas de rehabilitación y mantenimiento físico",
      detalles: [
        "Fisioterapia personalizada",
        "Ejercicios de movilidad",
        "Prevención de caídas",
        "Fortalecimiento muscular",
        "Terapia ocupacional"
      ],
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: "Estimulación Cognitiva",
      description: "Actividades para mantener la mente activa y saludable",
      detalles: [
        "Ejercicios de memoria",
        "Talleres de lectura",
        "Juegos de mesa educativos",
        "Actividades de concentración",
        "Prevención del deterioro cognitivo"
      ],
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: <Smile className="w-12 h-12" />,
      title: "Recreación y Entretenimiento",
      description: "Actividades que llenan de alegría cada día",
      detalles: [
        "Celebraciones de cumpleaños",
        "Actividades culturales",
        "Manualidades y arte",
        "Cine y música",
        "Juegos grupales"
      ],
      color: "from-amber-500 to-orange-600"
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Acompañamiento Espiritual",
      description: "Cuidado del alma y fortalecimiento de la fe",
      detalles: [
        "Celebraciones religiosas",
        "Momentos de oración",
        "Acompañamiento pastoral",
        "Apoyo emocional",
        "Valores y reflexión"
      ],
      color: "from-rose-500 to-red-600"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Cuidado Personalizado",
      description: "Atención individual según las necesidades de cada residente",
      detalles: [
        "Personal capacitado 24/7",
        "Asistencia en actividades diarias",
        "Higiene personal asistida",
        "Cuidado de enfermería",
        "Apoyo en movilidad"
      ],
      color: "from-indigo-500 to-blue-600"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Seguridad y Confort",
      description: "Instalaciones seguras y ambiente familiar",
      detalles: [
        "Instalaciones adaptadas",
        "Habitaciones cómodas",
        "Áreas comunes acogedoras",
        "Protocolos de seguridad",
        "Ambiente limpio y saludable"
      ],
      color: "from-teal-500 to-cyan-600"
    },
    {
      icon: <Music className="w-12 h-12" />,
      title: "Musicoterapia",
      description: "Sanación a través de la música y el arte",
      detalles: [
        "Sesiones de canto grupal",
        "Música en vivo",
        "Danza y movimiento",
        "Expresión artística",
        "Terapia emocional"
      ],
      color: "from-pink-500 to-rose-600"
    }
  ];

  const beneficios = [
    {
      numero: "01",
      titulo: "Atención Profesional",
      descripcion: "Personal altamente capacitado en el cuidado de personas mayores"
    },
    {
      numero: "02",
      titulo: "Instalaciones Modernas",
      descripcion: "Espacios diseñados para la comodidad y seguridad de nuestros residentes"
    },
    {
      numero: "03",
      titulo: "Ambiente Familiar",
      descripcion: "Un hogar donde cada persona es tratada con amor y respeto"
    },
    {
      numero: "04",
      titulo: "Atención 24/7",
      descripcion: "Cuidado permanente todos los días del año, sin excepciones"
    }
  ];

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-600 to-orange-600">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Nuestros Servicios
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Cuidado integral que va más allá de lo básico. Aquí cada persona mayor recibe atención médica, amor, compañía y la oportunidad de vivir con dignidad y felicidad
            </p>
          </div>
        </section>

        {/* Servicios Principales Grid */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                Servicios Completos
              </h2>
              <p className="text-xl text-gray-600">
                Todo lo que necesitan para vivir plenamente
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {serviciosPrincipales.map((servicio, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${servicio.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                  
                  <div className="p-8">
                    <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${servicio.color} text-white mb-6 transform group-hover:scale-110 transition-transform`}>
                      {servicio.icon}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      {servicio.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {servicio.description}
                    </p>

                    <ul className="space-y-2">
                      {servicio.detalles.map((detalle, i) => (
                        <li key={i} className="flex items-start space-x-2 text-sm text-gray-600">
                          <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${servicio.color} mt-1.5 flex-shrink-0`} />
                          <span>{detalle}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Beneficios Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-amber-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                ¿Por Qué Elegirnos?
              </h2>
              <p className="text-xl text-gray-600">
                Lo que nos hace diferentes
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {beneficios.map((beneficio, index) => (
                <div
                  key={index}
                  className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
                >
                  <div className="text-6xl font-bold text-amber-600/20 mb-4">
                    {beneficio.numero}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {beneficio.titulo}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {beneficio.descripcion}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Horarios y Actividades */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 mb-6">
                  Un Día en Hojas de Otoño
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Cada día está lleno de actividades diseñadas para mantener a nuestros residentes activos, felices y saludables.
                </p>

                <div className="space-y-4">
                  {[
                    { hora: "6:00 AM", actividad: "Despertar y asistencia personal" },
                    { hora: "7:00 AM", actividad: "Desayuno nutritivo" },
                    { hora: "9:00 AM", actividad: "Actividades de estimulación cognitiva" },
                    { hora: "11:00 AM", actividad: "Terapia física y recreación" },
                    { hora: "12:00 PM", actividad: "Almuerzo familiar" },
                    { hora: "2:00 PM", actividad: "Tiempo de descanso" },
                    { hora: "4:00 PM", actividad: "Actividades recreativas y sociales" },
                    { hora: "6:00 PM", actividad: "Cena y momento espiritual" },
                    { hora: "8:00 PM", actividad: "Preparación para dormir" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow hover:shadow-md transition-all">
                      <div className="flex-shrink-0">
                        <Clock className="w-6 h-6 text-amber-600" />
                      </div>
                      <div className="flex-1">
                        <span className="font-bold text-amber-600">{item.hora}</span>
                        <span className="text-gray-600 ml-3">{item.actividad}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80" 
                  alt="Actividades diarias" 
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-amber-600 to-orange-600 text-white p-8 rounded-xl shadow-2xl max-w-xs">
                  <p className="font-bold text-lg mb-2">
                    Cada momento importa
                  </p>
                  <p className="text-sm text-white/90">
                    Desde el despertar hasta el descanso, cuidamos cada detalle para garantizar el bienestar de nuestros residentes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonios Visual */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-100 to-orange-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Nuestro Compromiso
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Más que un hogar geriátrico, somos una familia que cuida con amor
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="text-5xl mb-4">❤️</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Amor en cada acción
                </h3>
                <p className="text-gray-600">
                  Tratamos a cada residente como si fuera parte de nuestra propia familia
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="text-5xl mb-4">🏥</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Profesionalismo total
                </h3>
                <p className="text-gray-600">
                  Personal capacitado y comprometido con el bienestar de cada persona
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="text-5xl mb-4">🌟</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Calidad de vida
                </h3>
                <p className="text-gray-600">
                  Cada día es una oportunidad para sonreír y disfrutar
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              ¿Quieres conocer más?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Agenda una visita y descubre por qué somos el mejor hogar para tus seres queridos
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/instalaciones" className="bg-white text-amber-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-amber-50 transition-all transform hover:scale-105 shadow-xl">
                Ver Instalaciones
              </a>
              <a href="/contacto" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-amber-700 transition-all transform hover:scale-105">
                Contáctanos
              </a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Servicios;