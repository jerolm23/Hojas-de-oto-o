"use client";

import React, { useState } from 'react';
import Header from '@/components/header/page';
import Footer from '@/components/footer/page';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle, Send, User, Calendar, HelpCircle } from 'lucide-react';

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: ''
  });

  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
    setTimeout(() => {
      setEnviado(false);
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        asunto: '',
        mensaje: ''
      });
    }, 3000);
  };

  const infoContacto = [
    {
      icon: <MapPin className="w-8 h-8" />,
      titulo: "Dirección",
      info: ["Carrera 22 Ospina No.16-41", "Caramanta, Antioquia", "Colombia"],
      color: "from-amber-500 to-orange-600"
    },
    {
      icon: <Phone className="w-8 h-8" />,
      titulo: "Teléfono",
      info: ["322 643 8588", "Línea directa"],
      link: "tel:+573226438588",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: <Mail className="w-8 h-8" />,
      titulo: "Email",
      info: ["fundacionhojasdeotono@gmail.com"],
      link: "mailto:fundacionhojasdeotono@gmail.com",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      titulo: "Horario de Atención",
      info: ["Lunes a Domingo", "8:00 AM - 5:00 PM"],
      color: "from-purple-500 to-pink-600"
    }
  ];

  const motivosContacto = [
    {
      icono: "💝",
      titulo: "Donaciones y Apoyo",
      descripcion: "Información sobre cómo ayudar"
    },
    {
      icono: "👥",
      titulo: "Voluntariado",
      descripcion: "Únete a nuestro equipo"
    },
    {
      icono: "🏥",
      titulo: "Admisiones",
      descripcion: "Proceso de ingreso"
    },
    {
      icono: "👀",
      titulo: "Visitas",
      descripcion: "Agenda tu recorrido"
    },
    {
      icono: "🤝",
      titulo: "Alianzas",
      descripcion: "Convenios empresariales"
    },
    {
      icono: "❓",
      titulo: "Consultas",
      descripcion: "Cualquier pregunta"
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
              Contáctanos
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Estamos aquí para escucharte. Ya sea que quieras ayudar, visitarnos o simplemente conocer más sobre nosotros, ¡hablemos!
            </p>
          </div>
        </section>

        {/* Información de Contacto - Cards */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 -mt-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {infoContacto.map((info, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 overflow-hidden"
                >
                  <div className={`bg-gradient-to-br ${info.color} p-6 text-center`}>
                    <div className="inline-flex p-3 rounded-xl bg-white/20 text-white mb-3">
                      {info.icon}
                    </div>
                    <h3 className="font-bold text-white text-lg">
                      {info.titulo}
                    </h3>
                  </div>
                  <div className="p-6 text-center">
                    {info.link ? (
                      <a href={info.link} className="space-y-1 hover:text-amber-600 transition-colors">
                        {info.info.map((linea, i) => (
                          <p key={i} className="text-gray-700 font-medium">{linea}</p>
                        ))}
                      </a>
                    ) : (
                      <div className="space-y-1">
                        {info.info.map((linea, i) => (
                          <p key={i} className="text-gray-700">{linea}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Motivos de Contacto */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-amber-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                ¿En Qué Podemos Ayudarte?
              </h2>
              <p className="text-xl text-gray-600">
                Estas son algunas razones por las que nos contactan
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {motivosContacto.map((motivo, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all text-center"
                >
                  <div className="text-5xl mb-3">{motivo.icono}</div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {motivo.titulo}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {motivo.descripcion}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Formulario y Mapa */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Formulario Mejorado */}
              <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
                <div className="mb-8">
                  <h2 className="text-4xl font-bold text-gray-800 mb-3">
                    Envíanos un Mensaje
                  </h2>
                  <p className="text-gray-600">
                    Completa el formulario y te responderemos lo antes posible
                  </p>
                </div>

                {enviado && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 flex items-center">
                    <span className="mr-3">✅</span>
                    <span>¡Mensaje enviado! Te contactaremos pronto.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="nombre" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <User className="w-4 h-4 mr-2 text-amber-600" />
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none"
                      placeholder="Juan Pérez"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                        <Mail className="w-4 h-4 mr-2 text-amber-600" />
                        Correo Electrónico *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none"
                        placeholder="correo@ejemplo.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="telefono" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                        <Phone className="w-4 h-4 mr-2 text-amber-600" />
                        Teléfono
                      </label>
                      <input
                        type="tel"
                        id="telefono"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none"
                        placeholder="321 123 4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="asunto" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <HelpCircle className="w-4 h-4 mr-2 text-amber-600" />
                      Asunto *
                    </label>
                    <select
                      id="asunto"
                      name="asunto"
                      value={formData.asunto}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none"
                    >
                      <option value="">Selecciona un asunto</option>
                      <option value="donacion">Donaciones y apoyo</option>
                      <option value="voluntariado">Voluntariado</option>
                      <option value="apadrinamiento">Plan Padrino</option>
                      <option value="admision">Proceso de admisión</option>
                      <option value="visita">Agendar visita</option>
                      <option value="alianzas">Convenios empresariales</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="mensaje" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <MessageCircle className="w-4 h-4 mr-2 text-amber-600" />
                      Mensaje *
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all resize-none outline-none"
                      placeholder="Cuéntanos cómo podemos ayudarte..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Enviar Mensaje
                  </button>
                </form>
              </div>

              {/* Columna Derecha - Mapa y Redes */}
              <div className="space-y-8">
                {/* Mapa */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                  <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-6 text-white">
                    <h3 className="text-2xl font-bold flex items-center">
                      <MapPin className="w-6 h-6 mr-3" />
                      Nuestra Ubicación
                    </h3>
                  </div>
                  <div className="h-[400px] bg-gray-200">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d-75.6472!3d5.5333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzInMDAuMCJOIDc1wrAzOCc1MC4wIlc!5e0!3m2!1ses!2sco!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Ubicación Fundación Hojas de Otoño"
                    ></iframe>
                  </div>
                  <div className="p-6 text-center">
                    <p className="text-gray-700 mb-4">
                      Carrera 22 Ospina No.16-41, Caramanta, Antioquia
                    </p>
                    <a 
                      href="https://maps.google.com/?q=5.5333,-75.6472"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-amber-600 font-semibold hover:text-amber-700"
                    >
                      Abrir en Google Maps →
                    </a>
                  </div>
                </div>

                {/* Redes Sociales */}
                <div className="bg-white rounded-3xl shadow-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                    Conéctate con Nosotros
                  </h3>
                  <div className="flex justify-center gap-4 mb-6">
                    <a
                      href="https://www.facebook.com/fundacionhojasdeotono"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center hover:shadow-xl transition-all transform hover:scale-110"
                    >
                      <Facebook className="w-8 h-8 text-white" />
                    </a>
                    <a
                      href="https://www.instagram.com/fundacionhojasdeotono/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center hover:shadow-xl transition-all transform hover:scale-110"
                    >
                      <Instagram className="w-8 h-8 text-white" />
                    </a>
                    <a
                      href="https://wa.me/573226438588"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-700 rounded-2xl flex items-center justify-center hover:shadow-xl transition-all transform hover:scale-110"
                    >
                      <MessageCircle className="w-8 h-8 text-white" />
                    </a>
                  </div>
                  <p className="text-center text-gray-600 text-sm">
                    Síguenos para conocer más sobre nuestro día a día y las historias de nuestros residentes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-600 to-orange-600">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              ¿Prefieres Contacto Directo?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Llámanos o escríbenos por WhatsApp. Estamos disponibles para atenderte de inmediato
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+573226438588"
                className="bg-white text-amber-700 px-10 py-5 rounded-full font-bold text-lg hover:bg-amber-50 transition-all transform hover:scale-105 shadow-2xl flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Llamar Ahora
              </a>
              <a
                href="https://wa.me/573226438588"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-amber-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Contacto;