"use client";

import React, { useState, useMemo } from "react";
import Header from "@/components/header/page";
import Footer from "@/components/footer/page";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  MessageCircle,
  Send,
  User,
  HelpCircle,
  ChevronRight,
  Heart,
} from "lucide-react";

const WHATSAPP_NUMBER = "573135881786";

// Coordenadas reales: 5°32'45.2"N 75°38'44.3"W
const LAT = 5.545889;
const LNG = -75.645639;

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const asuntoLabel = {
      donacion: "Donaciones y apoyo",
      voluntariado: "Voluntariado",
      apadrinamiento: "Plan Padrino",
      admision: "Proceso de admisión",
      visita: "Agendar visita",
      alianzas: "Convenios empresariales",
      otro: "Otro",
    }[formData.asunto] || formData.asunto;

    const texto =
      `Hola, soy *${formData.nombre}*.\n\n` +
      `📋 *Asunto:* ${asuntoLabel}\n` +
      `📧 *Correo:* ${formData.email}\n` +
      (formData.telefono ? `📞 *Teléfono:* ${formData.telefono}\n` : "") +
      `\n💬 *Mensaje:*\n${formData.mensaje}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const infoContacto = useMemo(
    () => [
      {
        icon: MapPin,
        titulo: "Dirección",
        lineas: ["Carrera 22 Ospina No.16-41", "Caramanta, Antioquia"],
      },
      {
        icon: Phone,
        titulo: "Teléfono",
        lineas: ["313 588 1786"],
        link: "tel:+573135881786",
      },
      {
        icon: Mail,
        titulo: "Correo",
        lineas: ["fundacionhojasdeotono@gmail.com"],
        link: "mailto:fundacionhojasdeotono@gmail.com",
      },
      {
        icon: Clock,
        titulo: "Horario",
        lineas: ["Lunes a Domingo", "8:00 AM – 5:00 PM"],
      },
    ],
    []
  );

  const motivos = useMemo(
    () => [
      { emoji: "💝", titulo: "Donaciones y Apoyo", desc: "Información sobre cómo ayudar" },
      { emoji: "👥", titulo: "Voluntariado", desc: "Únete a nuestro equipo" },
      { emoji: "🏥", titulo: "Admisiones", desc: "Proceso de ingreso" },
      { emoji: "👀", titulo: "Visitas", desc: "Agenda tu recorrido" },
      { emoji: "🤝", titulo: "Alianzas", desc: "Convenios empresariales" },
      { emoji: "❓", titulo: "Consultas", desc: "Cualquier pregunta" },
    ],
    []
  );

  return (
    <>
      <Header />

      <div className="min-h-screen bg-white">
        {/* ── HERO ── */}
        <section className="relative overflow-hidden" style={{ minHeight: "520px" }}>
          <img
            src="/apoyar/contactanos.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-white/10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(138,234,229,0.18),transparent_40%),radial-gradient(circle_at_70%_40%,rgba(255,255,255,0.12),transparent_45%)]" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 md:pt-28 md:pb-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-white/90 text-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[#8AEAE5]" />
                Estamos aquí para escucharte
              </div>

              <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight text-white">
                Contáctanos
              </h1>

              <p className="mt-5 text-base md:text-lg text-white/90 leading-relaxed">
                Ya sea que quieras ayudar, visitarnos o simplemente conocer más
                sobre nosotros, con gusto te atendemos.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#formulario"
                  className="inline-flex items-center justify-center rounded-full bg-white text-[#537473] px-6 py-3 font-semibold hover:bg-white/90 transition"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Enviar mensaje
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 text-white px-6 py-3 font-semibold hover:bg-white/10 transition"
                >
                  WhatsApp directo <ChevronRight className="w-5 h-5 ml-2" />
                </a>
              </div>

              <p className="mt-8 text-sm text-white/75 leading-relaxed">
                Respondemos todos los mensajes a la brevedad posible.
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
        </section>

        {/* ── CARDS DE INFO ── */}
        <section className="-mt-10 relative z-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {infoContacto.map((item, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white border border-black/5 shadow-sm p-5 md:p-6"
                >
                  <div className="h-10 w-10 rounded-xl bg-[#8AEAE5]/25 flex items-center justify-center mb-3">
                    <item.icon className="w-5 h-5 text-[#537473]" />
                  </div>
                  <p className="text-xs font-semibold text-[#537473] mb-1">{item.titulo}</p>
                  {item.link ? (
                    <a href={item.link} className="space-y-0.5">
                      {item.lineas.map((l, j) => (
                        <p key={j} className="text-sm text-[#6a8a89] hover:text-[#537473] transition">
                          {l}
                        </p>
                      ))}
                    </a>
                  ) : (
                    <div className="space-y-0.5">
                      {item.lineas.map((l, j) => (
                        <p key={j} className="text-sm text-[#6a8a89]">{l}</p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MOTIVOS ── */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#f7fbfb]">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#537473]">¿En qué podemos ayudarte?</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                Razones para escribirnos
              </h2>
              <p className="mt-4 text-[#6a8a89] leading-relaxed">
                Estas son algunas de las razones más frecuentes por las que nos contactan.
              </p>
            </div>

            <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {motivos.map((m, i) => (
                <div key={i} className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-2 h-2.5 w-2.5 rounded-full bg-[#8AEAE5] flex-shrink-0" />
                    <div>
                      <span className="text-2xl">{m.emoji}</span>
                      <h4 className="mt-2 text-base font-semibold text-[#1f2f2e]">{m.titulo}</h4>
                      <p className="mt-1 text-sm text-[#6a8a89]">{m.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FORMULARIO + MAPA ── */}
        <section id="formulario" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10">

            {/* Formulario */}
            <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-8">
              <p className="text-sm font-semibold text-[#537473]">Escríbenos</p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-[#1f2f2e]">
                Envíanos un mensaje
              </h2>
              <p className="mt-2 text-sm text-[#6a8a89]">
                Al hacer clic en enviar, se abrirá WhatsApp con tu mensaje listo para enviarnos.
              </p>

              <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#8AEAE5]/15 border border-[#8AEAE5]/30 px-4 py-3">
                <MessageCircle className="w-4 h-4 text-[#537473] flex-shrink-0" />
                <p className="text-xs text-[#537473] font-medium">
                  Se enviará a nuestro WhatsApp: +57 313 588 1786
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label htmlFor="nombre" className="flex items-center text-xs font-semibold text-[#537473] mb-1.5 gap-1.5">
                    <User className="w-3.5 h-3.5" /> Nombre Completo *
                  </label>
                  <input
                    type="text" id="nombre" name="nombre"
                    value={formData.nombre} onChange={handleChange} required
                    placeholder="Juan Pérez"
                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:border-[#537473] focus:ring-2 focus:ring-[#8AEAE5]/40 outline-none text-sm text-[#1f2f2e] transition"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="flex items-center text-xs font-semibold text-[#537473] mb-1.5 gap-1.5">
                      <Mail className="w-3.5 h-3.5" /> Correo *
                    </label>
                    <input
                      type="email" id="email" name="email"
                      value={formData.email} onChange={handleChange} required
                      placeholder="correo@ejemplo.com"
                      className="w-full px-4 py-3 rounded-xl border border-black/10 focus:border-[#537473] focus:ring-2 focus:ring-[#8AEAE5]/40 outline-none text-sm text-[#1f2f2e] transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="telefono" className="flex items-center text-xs font-semibold text-[#537473] mb-1.5 gap-1.5">
                      <Phone className="w-3.5 h-3.5" /> Teléfono
                    </label>
                    <input
                      type="tel" id="telefono" name="telefono"
                      value={formData.telefono} onChange={handleChange}
                      placeholder="321 123 4567"
                      className="w-full px-4 py-3 rounded-xl border border-black/10 focus:border-[#537473] focus:ring-2 focus:ring-[#8AEAE5]/40 outline-none text-sm text-[#1f2f2e] transition"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="asunto" className="flex items-center text-xs font-semibold text-[#537473] mb-1.5 gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" /> Asunto *
                  </label>
                  <select
                    id="asunto" name="asunto"
                    value={formData.asunto} onChange={handleChange} required
                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:border-[#537473] focus:ring-2 focus:ring-[#8AEAE5]/40 outline-none text-sm text-[#1f2f2e] transition bg-white"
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
                  <label htmlFor="mensaje" className="flex items-center text-xs font-semibold text-[#537473] mb-1.5 gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5" /> Mensaje *
                  </label>
                  <textarea
                    id="mensaje" name="mensaje"
                    value={formData.mensaje} onChange={handleChange} required
                    rows="4" placeholder="Cuéntanos cómo podemos ayudarte…"
                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:border-[#537473] focus:ring-2 focus:ring-[#8AEAE5]/40 outline-none text-sm text-[#1f2f2e] transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center rounded-full bg-[#537473] text-white px-7 py-3 font-semibold hover:bg-[#3d5756] transition gap-2"
                >
                  <Send className="w-4 h-4" />
                  Enviar por WhatsApp
                </button>
              </form>
            </div>

            {/* Columna derecha: mapa + redes */}
            <div className="space-y-6">

              {/* ── MAPA sin API key (igual que instalaciones) ── */}
              <div className="rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
                <div className="px-6 pt-6 pb-4">
                  <p className="text-sm font-semibold text-[#537473]">Nuestra ubicación</p>
                  <h3 className="mt-1 text-xl font-semibold text-[#1f2f2e]">
                    Caramanta, Antioquia
                  </h3>
                </div>

                {/* Misma URL que funciona en instalaciones/page.jsx */}
                <div style={{ minHeight: "300px" }}>
                  <iframe
                    src={`https://www.google.com/maps?q=${LAT},${LNG}&z=18&output=embed`}
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: "300px", display: "block" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación Fundación Hojas de Otoño"
                  />
                </div>

                <div className="px-6 py-4">
                  <p className="text-sm text-[#6a8a89] mb-2">
                    Carrera 22 Ospina No.16-41, Caramanta, Antioquia
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${LAT},${LNG}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-semibold text-[#537473] hover:text-[#3d5756] transition"
                  >
                    Abrir en Google Maps <ChevronRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>

              {/* Redes sociales */}
              <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
                <p className="text-sm font-semibold text-[#537473]">Síguenos</p>
                <h3 className="mt-1 text-xl font-semibold text-[#1f2f2e] mb-5">
                  Conéctate con nosotros
                </h3>

                <div className="flex gap-3">
                  <a
                    href="https://www.facebook.com/fundacionhojasdeotono"
                    target="_blank" rel="noopener noreferrer"
                    className="flex-1 inline-flex flex-col items-center justify-center gap-2 rounded-xl border border-black/5 bg-[#f7fbfb] py-4 hover:bg-[#8AEAE5]/15 transition"
                  >
                    <Facebook className="w-6 h-6 text-[#537473]" />
                    <span className="text-xs font-semibold text-[#537473]">Facebook</span>
                  </a>
                  <a
                    href="https://www.instagram.com/fundacionhojasdeotono/"
                    target="_blank" rel="noopener noreferrer"
                    className="flex-1 inline-flex flex-col items-center justify-center gap-2 rounded-xl border border-black/5 bg-[#f7fbfb] py-4 hover:bg-[#8AEAE5]/15 transition"
                  >
                    <Instagram className="w-6 h-6 text-[#537473]" />
                    <span className="text-xs font-semibold text-[#537473]">Instagram</span>
                  </a>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex-1 inline-flex flex-col items-center justify-center gap-2 rounded-xl border border-black/5 bg-[#f7fbfb] py-4 hover:bg-[#8AEAE5]/15 transition"
                  >
                    <MessageCircle className="w-6 h-6 text-[#537473]" />
                    <span className="text-xs font-semibold text-[#537473]">WhatsApp</span>
                  </a>
                </div>

                <p className="mt-4 text-xs text-[#6a8a89] leading-relaxed">
                  Síguenos para conocer más sobre nuestro día a día y las historias de nuestros residentes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA FINAL ── */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#f7fbfb]">
          <div className="max-w-5xl mx-auto">
            <div className="rounded-3xl border border-black/5 bg-white p-10 md:p-12 text-center shadow-sm">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                ¿Prefieres contacto directo?
              </h2>
              <p className="mt-4 text-[#6a8a89] text-lg leading-relaxed">
                Llámanos o escríbenos por WhatsApp. Estamos disponibles para
                atenderte de lunes a domingo.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="tel:+573135881786"
                  className="inline-flex items-center justify-center rounded-full bg-[#537473] text-white px-7 py-3 font-semibold hover:bg-[#3d5756] transition gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Llamar ahora
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#537473]/30 text-[#537473] px-7 py-3 font-semibold hover:bg-[#f7fbfb] transition gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default Contacto;