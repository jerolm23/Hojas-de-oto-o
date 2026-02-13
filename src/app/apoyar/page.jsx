import React from 'react';
import Header from '@/components/header/page';
import Footer from '@/components/footer/page';
import { Heart, Gift, Users, DollarSign, Package, HandHeart, Handshake, Sparkles, TrendingUp, Star } from 'lucide-react';

const Apoyar = () => {
  const formasApoyo = [
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Plan Padrino",
      descripcion: "Conviértete en el ángel guardian de una persona mayor",
      detalle: "Con tu aporte mensual garantizas alimentación, medicamentos y cuidados permanentes. Tu generosidad cambia vidas.",
      beneficios: [
        "Seguimiento personalizado de tu apadrinado",
        "Actualizaciones mensuales de su estado",
        "Posibilidad de visitarlo cuando quieras",
        "Certificado de donación mensual"
      ],
      monto: "Desde $50.000/mes",
      color: "from-rose-500 to-pink-600",
      id: "plan-padrino"
    },
    {
      icon: <DollarSign className="w-12 h-12" />,
      title: "Donación Única",
      descripcion: "Cada aporte cuenta, sin importar el monto",
      detalle: "Tu donación puntual ayuda a cubrir gastos específicos como tratamientos médicos, mejoras en infraestructura o eventos especiales.",
      beneficios: [
        "Donación del monto que prefieras",
        "Certificado tributario",
        "Reporte del uso de tu donación",
        "Reconocimiento en redes sociales"
      ],
      monto: "El valor que desees",
      color: "from-emerald-500 to-teal-600",
      id: "donaciones"
    },
    {
      icon: <Package className="w-12 h-12" />,
      title: "Donación en Especie",
      descripcion: "Dona lo que más necesitamos",
      detalle: "Alimentos no perecederos, medicamentos, artículos de aseo, ropa, cobijas y elementos para el cuidado diario.",
      beneficios: [
        "Impacto directo e inmediato",
        "Lista actualizada de necesidades",
        "Recepción personalizada",
        "Certificado de donación"
      ],
      monto: "Mercados, medicinas, pañales",
      color: "from-amber-500 to-orange-600",
      id: "donaciones"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Voluntariado",
      descripcion: "Comparte tu tiempo y talento con nosotros",
      detalle: "Tu compañía, conocimientos y cariño alegran los días de nuestros residentes. Actividades, talleres, conversaciones y más.",
      beneficios: [
        "Horarios flexibles",
        "Capacitación incluida",
        "Certificado de voluntariado",
        "Experiencia enriquecedora"
      ],
      monto: "Tu tiempo y cariño",
      color: "from-blue-500 to-indigo-600",
      id: "voluntariado"
    },
    {
      icon: <Gift className="w-12 h-12" />,
      title: "Campaña de Alimentos",
      descripcion: "Ayúdanos a llenar la despensa",
      detalle: "Productos de la canasta familiar que garantizan la alimentación nutritiva y balanceada de nuestros abuelos cada día.",
      beneficios: [
        "Lista específica de productos",
        "Entregas programadas",
        "Seguimiento del impacto",
        "Reconocimiento público"
      ],
      monto: "Arroz, aceite, panela, granos",
      color: "from-purple-500 to-pink-600",
      id: "alimentos"
    },
    {
      icon: <Handshake className="w-12 h-12" />,
      title: "Convenios Empresariales",
      descripcion: "RSE que transforma vidas",
      detalle: "Tu empresa puede ser aliada estratégica mediante donaciones, patrocinios o programas de responsabilidad social corporativa.",
      beneficios: [
        "Logo en nuestras instalaciones",
        "Mención en redes sociales",
        "Certificación de RSE",
        "Reportes de impacto detallados"
      ],
      monto: "Planes personalizados",
      color: "from-indigo-500 to-purple-600",
      id: "donaciones"
    }
  ];

  const necesidadesActuales = [
    { item: "Pañales para adulto", urgencia: "Alta", icon: "🩺" },
    { item: "Medicamentos de uso continuo", urgencia: "Alta", icon: "💊" },
    { item: "Alimentos no perecederos", urgencia: "Media", icon: "🥫" },
    { item: "Productos de aseo personal", urgencia: "Media", icon: "🧴" },
    { item: "Cobijas y ropa abrigada", urgencia: "Media", icon: "🧥" },
    { item: "Sillas de ruedas", urgencia: "Baja", icon: "♿" }
  ];

  const impacto = [
    {
      monto: "$50.000",
      logro: "Alimentación por 1 día",
      descripcion: "Para una persona mayor",
      icon: <Sparkles className="w-8 h-8" />
    },
    {
      monto: "$150.000",
      logro: "Medicamentos mensuales",
      descripcion: "Tratamiento básico completo",
      icon: <TrendingUp className="w-8 h-8" />
    },
    {
      monto: "$300.000",
      logro: "Sostenimiento completo",
      descripcion: "Apadrinamiento mensual",
      icon: <Star className="w-8 h-8" />
    },
    {
      monto: "$500.000",
      logro: "Tratamiento especializado",
      descripcion: "Atención médica avanzada",
      icon: <Heart className="w-8 h-8" />
    }
  ];

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
        {/* Hero Impactante */}
        <section className="relative h-[70vh] min-h-[600px]">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1920&q=80"
              alt="Ayudar"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/50" />
          </div>
          
          <div className="relative h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                  Cómo Puedes Ayudar
                </h1>
                <p className="text-2xl md:text-3xl text-white/90 mb-8 leading-relaxed">
                  Con muy poco, ayudas mucho. Tu solidaridad transforma vidas y llena de esperanza el corazón de nuestros abuelos.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="#formas-apoyo" className="bg-white text-amber-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-amber-50 transition-all transform hover:scale-105 shadow-2xl">
                    Ver Opciones
                  </a>
                  <a href="https://wa.me/573226438588" target="_blank" rel="noopener noreferrer" className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-amber-700 transition-all transform hover:scale-105">
                    Contactar Ahora
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Formas de Apoyo Detalladas */}
        <section id="formas-apoyo" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                Formas de Vinculación
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Elige la manera que más se ajuste a tus posibilidades. Todas son valiosas y necesarias.
              </p>
            </div>

            <div className="space-y-8">
              {formasApoyo.map((forma, index) => (
                <div
                  key={index}
                  id={forma.id}
                  className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                  <div className="grid md:grid-cols-3 gap-8">
                    {/* Lado Izquierdo - Info Principal */}
                    <div className="md:col-span-2 p-8 md:p-12">
                      <div className="flex items-start gap-6 mb-6">
                        <div className={`flex-shrink-0 p-4 rounded-2xl bg-gradient-to-br ${forma.color} text-white transform group-hover:scale-110 transition-transform`}>
                          {forma.icon}
                        </div>
                        <div>
                          <h3 className="text-3xl font-bold text-gray-800 mb-2">
                            {forma.title}
                          </h3>
                          <p className="text-lg text-gray-600">
                            {forma.descripcion}
                          </p>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-6 leading-relaxed">
                        {forma.detalle}
                      </p>

                      <div className="grid sm:grid-cols-2 gap-3">
                        {forma.beneficios.map((beneficio, i) => (
                          <div key={i} className="flex items-start space-x-2">
                            <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${forma.color} mt-2 flex-shrink-0`} />
                            <span className="text-sm text-gray-600">{beneficio}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Lado Derecho - CTA */}
                    <div className={`bg-gradient-to-br ${forma.color} p-8 md:p-12 flex flex-col justify-center text-white`}>
                      <div className="text-center">
                        <p className="text-sm uppercase tracking-wider mb-2 opacity-90">
                          Aporte Sugerido
                        </p>
                        <p className="text-3xl font-bold mb-6">
                          {forma.monto}
                        </p>
                        <a 
                          href="/contacto"
                          className="block w-full bg-white text-gray-800 px-6 py-4 rounded-full font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl"
                        >
                          Quiero Ayudar
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Necesidades Actuales */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-rose-50 to-pink-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Necesidades Actuales
              </h2>
              <p className="text-xl text-gray-600">
                Esto es lo que más necesitamos en este momento
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {necesidadesActuales.map((necesidad, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl">{necesidad.icon}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      necesidad.urgencia === 'Alta' ? 'bg-red-100 text-red-700' :
                      necesidad.urgencia === 'Media' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      Urgencia {necesidad.urgencia}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">
                    {necesidad.item}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Información Bancaria Destacada */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-amber-600 to-orange-600 rounded-3xl shadow-2xl overflow-hidden">
              <div className="p-8 md:p-12">
                <h2 className="text-4xl font-bold text-white mb-8 text-center">
                  Información para Donaciones
                </h2>
                
                <div className="space-y-6">
                  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border-2 border-white/20">
                    <h3 className="font-bold text-white mb-4 text-xl flex items-center">
                      <span className="mr-3">🏦</span> Datos Bancarios
                    </h3>
                    <div className="space-y-2 text-white/90">
                      <p><strong>Razón Social:</strong> Fundación Hojas de Otoño</p>
                      <p><strong>NIT:</strong> 900123055-8</p>
                      <p><strong>Banco:</strong> [Pendiente por definir]</p>
                      <p><strong>Tipo de cuenta:</strong> [Pendiente por definir]</p>
                      <p><strong>Número de cuenta:</strong> [Pendiente por definir]</p>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border-2 border-white/20">
                    <h3 className="font-bold text-white mb-4 text-xl flex items-center">
                      <span className="mr-3">📱</span> Contacto Directo
                    </h3>
                    <div className="space-y-2 text-white/90">
                      <p><strong>WhatsApp:</strong> 322 643 8588</p>
                      <p><strong>Email:</strong> fundacionhojasdeotono@gmail.com</p>
                      <p><strong>Dirección:</strong> Carrera 22 Ospina No.16-41, Caramanta</p>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border-2 border-white/20">
                    <h3 className="font-bold text-white mb-4 text-xl flex items-center">
                      <span className="mr-3">📋</span> Certificado de Donación
                    </h3>
                    <p className="text-white/90">
                      Todas las donaciones tienen certificado tributario. Una vez realices tu aporte, contáctanos para enviarte tu certificado de inmediato.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* El Impacto de tu Ayuda */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                El Impacto de tu Ayuda
              </h2>
              <p className="text-xl text-gray-600">
                Así transformas vidas con tu generosidad
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {impacto.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all text-center transform hover:-translate-y-2"
                >
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white mb-4">
                    {item.icon}
                  </div>
                  <div className="text-4xl font-bold text-amber-600 mb-2">
                    {item.monto}
                  </div>
                  <div className="text-gray-800 font-bold mb-2">
                    {item.logro}
                  </div>
                  <p className="text-sm text-gray-600">
                    {item.descripcion}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonios / Por qué donar */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-100 to-orange-100">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="text-6xl mb-4">❤️</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  Amor Real
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Cada donación es un acto de amor que cambia la vida de una persona mayor que más lo necesita
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="text-6xl mb-4">🤝</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  Transparencia Total
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Te informamos exactamente cómo se usan tus recursos y el impacto que generan
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="text-6xl mb-4">🌟</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  Legado de Vida
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Tu apoyo crea un legado de amor y dignidad para quienes más lo merecen
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final Poderoso */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              ¿Listo para Cambiar Vidas?
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Hoy es el día perfecto para comenzar a hacer la diferencia. Cada aporte, grande o pequeño, transforma realidades y llena de esperanza el corazón de nuestros abuelos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://wa.me/573226438588" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-10 py-5 rounded-full font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105"
              >
                Donar por WhatsApp
              </a>
              <a 
                href="/contacto" 
                className="border-2 border-amber-600 text-amber-700 px-10 py-5 rounded-full font-bold text-lg hover:bg-amber-600 hover:text-white transition-all transform hover:scale-105"
              >
                Más Información
              </a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Apoyar;