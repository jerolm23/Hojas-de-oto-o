"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/header/page";
import Footer from "@/components/footer/page";
import {
  Heart,
  DollarSign,
  Package,
  Users,
  Gift,
  Handshake,
  Sparkles,
  TrendingUp,
  Star,
  ChevronRight,
  Calendar,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const Apoyar = () => {
  const img = useMemo(
    () => ({
      hero: "/apoyar/lasdos.png",
    }),
    []
  );

  const formasApoyo = useMemo(
    () => [
      {
        icon: Heart,
        title: "Plan Padrino",
        descripcion: "Conviértete en el ángel guardián de una persona mayor",
        detalle:
          "Con tu aporte mensual garantizas alimentación, medicamentos y cuidados permanentes. Tu generosidad cambia vidas.",
        beneficios: [
          "Seguimiento personalizado de tu apadrinado",
          "Actualizaciones mensuales de su estado",
          "Posibilidad de visitarlo cuando quieras",
          "Certificado de donación mensual",
        ],
        monto: "Desde $50.000/mes",
        id: "plan-padrino",
      },
      {
        icon: DollarSign,
        title: "Donación Única",
        descripcion: "Cada aporte cuenta, sin importar el monto",
        detalle:
          "Tu donación puntual ayuda a cubrir gastos específicos como tratamientos médicos, mejoras en infraestructura o eventos especiales.",
        beneficios: [
          "Donación del monto que prefieras",
          "Certificado tributario",
          "Reporte del uso de tu donación",
          "Reconocimiento en redes sociales",
        ],
        monto: "El valor que desees",
        id: "donaciones",
      },
      {
        icon: Package,
        title: "Donación en Especie",
        descripcion: "Dona lo que más necesitamos",
        detalle:
          "Alimentos no perecederos, medicamentos, artículos de aseo, ropa, cobijas y elementos para el cuidado diario.",
        beneficios: [
          "Impacto directo e inmediato",
          "Lista actualizada de necesidades",
          "Recepción personalizada",
          "Certificado de donación",
        ],
        monto: "Mercados, medicinas, pañales",
        id: "donaciones",
      },
      {
        icon: Users,
        title: "Voluntariado",
        descripcion: "Comparte tu tiempo y talento con nosotros",
        detalle:
          "Tu compañía, conocimientos y cariño alegran los días de nuestros residentes. Actividades, talleres, conversaciones y más.",
        beneficios: [
          "Horarios flexibles",
          "Capacitación incluida",
          "Certificado de voluntariado",
          "Experiencia enriquecedora",
        ],
        monto: "Tu tiempo y cariño",
        id: "voluntariado",
      },
      {
        icon: Gift,
        title: "Campaña de Alimentos",
        descripcion: "Ayúdanos a llenar la despensa",
        detalle:
          "Productos de la canasta familiar que garantizan la alimentación nutritiva y balanceada de nuestros abuelos cada día.",
        beneficios: [
          "Lista específica de productos",
          "Entregas programadas",
          "Seguimiento del impacto",
          "Reconocimiento público",
        ],
        monto: "Arroz, aceite, panela, granos",
        id: "alimentos",
      },
      {
        icon: Handshake,
        title: "Convenios Empresariales",
        descripcion: "RSE que transforma vidas",
        detalle:
          "Tu empresa puede ser aliada estratégica mediante donaciones, patrocinios o programas de responsabilidad social corporativa.",
        beneficios: [
          "Logo en nuestras instalaciones",
          "Mención en redes sociales",
          "Certificación de RSE",
          "Reportes de impacto detallados",
        ],
        monto: "Planes personalizados",
        id: "empresas",
      },
    ],
    []
  );

  const necesidades = useMemo(
    () => [
      { item: "Pañales para adulto", urgencia: "Alta", emoji: "🩺" },
      { item: "Medicamentos de uso continuo", urgencia: "Alta", emoji: "💊" },
      { item: "Alimentos no perecederos", urgencia: "Media", emoji: "🥫" },
      { item: "Productos de aseo personal", urgencia: "Media", emoji: "🧴" },
      { item: "Cobijas y ropa abrigada", urgencia: "Media", emoji: "🧥" },
      { item: "Sillas de ruedas", urgencia: "Baja", emoji: "♿" },
    ],
    []
  );

  const impacto = useMemo(
    () => [
      {
        monto: "$50.000",
        logro: "Alimentación por 1 día",
        desc: "Para una persona mayor",
        icon: Sparkles,
      },
      {
        monto: "$150.000",
        logro: "Medicamentos mensuales",
        desc: "Tratamiento básico completo",
        icon: TrendingUp,
      },
      {
        monto: "$300.000",
        logro: "Sostenimiento completo",
        desc: "Apadrinamiento mensual",
        icon: Star,
      },
      {
        monto: "$500.000",
        logro: "Tratamiento especializado",
        desc: "Atención médica avanzada",
        icon: Heart,
      },
    ],
    []
  );

  const razones = useMemo(
    () => [
      {
        emoji: "❤️",
        title: "Amor Real",
        desc: "Cada donación es un acto de amor que cambia la vida de una persona mayor que más lo necesita.",
      },
      {
        emoji: "🤝",
        title: "Transparencia Total",
        desc: "Te informamos exactamente cómo se usan tus recursos y el impacto que generan.",
      },
      {
        emoji: "🌟",
        title: "Legado de Vida",
        desc: "Tu apoyo crea un legado de amor y dignidad para quienes más lo merecen.",
      },
    ],
    []
  );

  return (
    <>
      <Header />

      <div className="min-h-screen bg-white">
        {/* ── HERO ── */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={img.hero}
              alt="Cómo puedes ayudar – Fundación Hojas de Otoño"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-white/10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(138,234,229,0.18),transparent_40%),radial-gradient(circle_at_70%_40%,rgba(255,255,255,0.12),transparent_45%)]" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 md:pt-28 md:pb-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-white/90 text-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[#8AEAE5]" />
                Tu ayuda transforma vidas
              </div>

              <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight text-white">
                Cómo Puedes Ayudar
              </h1>

              <p className="mt-5 text-base md:text-lg text-white/90 leading-relaxed">
                Con muy poco, ayudas mucho. Tu solidaridad llena de esperanza
                el corazón de nuestros abuelos y transforma su realidad cada día.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#formas-apoyo"
                  className="inline-flex items-center justify-center rounded-full bg-white text-[#537473] px-6 py-3 font-semibold hover:bg-white/90 transition"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Ver opciones
                </a>
                <a
                  href="https://wa.me/573226438588"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 text-white px-6 py-3 font-semibold hover:bg-white/10 transition"
                >
                  Contactar ahora <ChevronRight className="w-5 h-5 ml-2" />
                </a>
              </div>

              <p className="mt-8 text-sm text-white/75 leading-relaxed">
                En Hojas de Otoño, cada aporte —grande o pequeño— devuelve
                dignidad y compañía a quienes más lo merecen.
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
        </section>

        {/* ── FORMAS DE APOYO ── */}
        <section id="formas-apoyo" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#537473]">Formas de vinculación</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                Elige cómo quieres ayudar
              </h2>
              <p className="mt-4 text-[#6a8a89] leading-relaxed">
                Todas las formas de apoyo son valiosas y necesarias. Elige la que
                más se ajuste a tus posibilidades.
              </p>
            </div>

            <div className="mt-12 space-y-6">
              {formasApoyo.map((forma, i) => (
                <div
                  key={i}
                  id={forma.id}
                  className="rounded-2xl border border-black/5 bg-white shadow-sm p-6 md:p-8"
                >
                  <div className="grid md:grid-cols-[1fr_220px] gap-8 items-start">
                    {/* Info */}
                    <div>
                      <div className="flex items-start gap-4 mb-4">
                        <div className="h-11 w-11 rounded-xl bg-[#8AEAE5]/25 flex items-center justify-center flex-shrink-0">
                          <forma.icon className="w-5 h-5 text-[#537473]" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-[#1f2f2e]">
                            {forma.title}
                          </h3>
                          <p className="mt-1 text-sm text-[#6a8a89]">
                            {forma.descripcion}
                          </p>
                        </div>
                      </div>

                      <p className="text-[#6a8a89] leading-relaxed mb-5">
                        {forma.detalle}
                      </p>

                      <div className="grid sm:grid-cols-2 gap-2">
                        {forma.beneficios.map((b, j) => (
                          <div key={j} className="flex items-start gap-3">
                            <span className="mt-2 h-2 w-2 rounded-full bg-[#8AEAE5] flex-shrink-0" />
                            <span className="text-sm text-[#6a8a89]">{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA lateral */}
                    <div className="rounded-2xl bg-[#f7fbfb] border border-black/5 p-6 flex flex-col items-center text-center gap-4">
                      <p className="text-xs font-semibold text-[#537473] uppercase tracking-wide">
                        Aporte sugerido
                      </p>
                      <p className="text-lg font-semibold text-[#1f2f2e] leading-snug">
                        {forma.monto}
                      </p>
                      <a
                        href="/contacto"
                        className="w-full inline-flex items-center justify-center rounded-full bg-[#537473] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#3d5756] transition"
                      >
                        Quiero ayudar
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── NECESIDADES ACTUALES ── */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#f7fbfb]">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#537473]">Lo que más necesitamos</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                Necesidades actuales
              </h2>
              <p className="mt-4 text-[#6a8a89] leading-relaxed">
                Estas son las prioridades del hogar en este momento. Tu aporte
                en especie tiene un impacto inmediato.
              </p>
            </div>

            <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {necesidades.map((n, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-black/5 bg-white shadow-sm p-6"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl">{n.emoji}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        n.urgencia === "Alta"
                          ? "bg-red-50 text-red-600"
                          : n.urgencia === "Media"
                          ? "bg-amber-50 text-amber-600"
                          : "bg-emerald-50 text-emerald-600"
                      }`}
                    >
                      Urgencia {n.urgencia}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#1f2f2e]">{n.item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EL IMPACTO DE TU AYUDA ── */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#537473]">Tu generosidad en números</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                El impacto de tu ayuda
              </h2>
              <p className="mt-4 text-[#6a8a89] leading-relaxed">
                Así transformas vidas concretas con tu aporte.
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {impacto.map((item, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-black/5 bg-white shadow-sm p-6 text-center"
                >
                  <div className="h-10 w-10 rounded-xl bg-[#8AEAE5]/25 flex items-center justify-center mx-auto">
                    <item.icon className="w-5 h-5 text-[#537473]" />
                  </div>
                  <div className="mt-4 text-2xl font-semibold text-[#537473]">
                    {item.monto}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#1f2f2e]">
                    {item.logro}
                  </div>
                  <p className="mt-1 text-xs text-[#6a8a89]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INFORMACIÓN BANCARIA ── */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#f7fbfb]">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#537473]">Datos para donar</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                Información para donaciones
              </h2>
              <p className="mt-4 text-[#6a8a89] leading-relaxed">
                Todas las donaciones tienen certificado tributario. Contáctanos
                una vez realices tu aporte para enviarte el certificado de inmediato.
              </p>
            </div>

            <div className="mt-10 grid md:grid-cols-3 gap-4">
              {/* Bancaria */}
              <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
                <div className="h-10 w-10 rounded-xl bg-[#537473]/10 flex items-center justify-center mb-4">
                  <DollarSign className="w-5 h-5 text-[#537473]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1f2f2e] mb-3">
                  Datos Bancarios
                </h3>
                <div className="space-y-2 text-sm text-[#6a8a89]">
                  <p>
                    <span className="font-semibold text-[#1f2f2e]">Razón Social:</span>{" "}
                    Fundación Hojas de Otoño
                  </p>
                  <p>
                    <span className="font-semibold text-[#1f2f2e]">NIT:</span> 900123055-8
                  </p>
                  <p>
                    <span className="font-semibold text-[#1f2f2e]">Banco:</span>{" "}
                    Pendiente por definir
                  </p>
                  <p>
                    <span className="font-semibold text-[#1f2f2e]">Tipo de cuenta:</span>{" "}
                    Pendiente por definir
                  </p>
                  <p>
                    <span className="font-semibold text-[#1f2f2e]">N° de cuenta:</span>{" "}
                    Pendiente por definir
                  </p>
                </div>
              </div>

              {/* Contacto */}
              <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
                <div className="h-10 w-10 rounded-xl bg-[#8AEAE5]/30 flex items-center justify-center mb-4">
                  <Phone className="w-5 h-5 text-[#537473]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1f2f2e] mb-3">
                  Contacto Directo
                </h3>
                <div className="space-y-3 text-sm text-[#6a8a89]">
                  <div className="flex items-start gap-2">
                    <Phone className="w-4 h-4 mt-0.5 text-[#537473] flex-shrink-0" />
                    <span>322 643 8588</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Mail className="w-4 h-4 mt-0.5 text-[#537473] flex-shrink-0" />
                    <span>fundacionhojasdeotono@gmail.com</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 text-[#537473] flex-shrink-0" />
                    <span>Carrera 22 Ospina No.16-41, Caramanta, Antioquia</span>
                  </div>
                </div>
              </div>

              {/* Certificado */}
              <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
                <div className="h-10 w-10 rounded-xl bg-[#8AEAE5]/30 flex items-center justify-center mb-4">
                  <Star className="w-5 h-5 text-[#537473]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1f2f2e] mb-3">
                  Certificado de Donación
                </h3>
                <p className="text-sm text-[#6a8a89] leading-relaxed">
                  Todas las donaciones tienen certificado tributario. Una vez
                  realices tu aporte, contáctanos y te lo enviamos de inmediato.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── POR QUÉ DONAR ── */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-semibold text-[#537473]">Razones que importan</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                ¿Por qué confiar en nosotros?
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {razones.map((r, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-black/5 bg-white shadow-sm p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-2 h-2.5 w-2.5 rounded-full bg-[#8AEAE5] flex-shrink-0" />
                    <div>
                      <span className="text-2xl">{r.emoji}</span>
                      <h4 className="mt-2 text-lg font-semibold text-[#1f2f2e]">
                        {r.title}
                      </h4>
                      <p className="mt-2 text-[#6a8a89] text-sm leading-relaxed">
                        {r.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA FINAL ── */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#f7fbfb]">
          <div className="max-w-5xl mx-auto">
            <div className="rounded-3xl border border-black/5 bg-white p-10 md:p-12 text-center shadow-sm">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                ¿Listo para cambiar vidas?
              </h2>
              <p className="mt-4 text-[#6a8a89] text-lg leading-relaxed">
                Hoy es el día perfecto para hacer la diferencia. Cada aporte,
                grande o pequeño, transforma realidades y llena de esperanza el
                corazón de nuestros abuelos.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="https://wa.me/573226438588"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#537473] text-white px-7 py-3 font-semibold hover:bg-[#3d5756] transition"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Donar por WhatsApp
                </a>
                <Link
                  href="/contacto"
                  className="inline-flex items-center justify-center rounded-full border border-[#537473]/30 text-[#537473] px-7 py-3 font-semibold hover:bg-[#f7fbfb] transition"
                >
                  Más información <ChevronRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default Apoyar;