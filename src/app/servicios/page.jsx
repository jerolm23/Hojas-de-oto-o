"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/header/page";
import Footer from "@/components/footer/page";
import {
  Stethoscope,
  Utensils,
  Activity,
  Smile,
  Users,
  Heart,
  Clock,
  Shield,
  Brain,
  Music,
  ChevronRight,
  Target,
} from "lucide-react";

const TEAL = "#537473";
const TEAL_LIGHT = "#8AEAE5";
const TEXT_DARK = "#1f2f2e";
const TEXT_MID = "#6a8a89";
const BG_SOFT = "#f7fbfb";

const serviciosPrincipales = [
  {
    icon: <Stethoscope className="w-5 h-5" />,
    title: "Atención médica integral",
    description: "Control médico permanente con profesionales especializados en geriatría",
    detalles: [
      "Consultas médicas regulares",
      "Administración de medicamentos",
      "Control de signos vitales",
      "Seguimiento de enfermedades crónicas",
      "Atención de emergencias 24/7",
    ],
  },
  {
    icon: <Utensils className="w-5 h-5" />,
    title: "Nutrición balanceada",
    description: "Alimentación nutritiva y personalizada según necesidades médicas",
    detalles: [
      "3 comidas diarias balanceadas",
      "Menús adaptados (diabéticos, hipertensos)",
      "Dietas especiales personalizadas",
      "Alimentación supervisada",
      "Hidratación controlada",
    ],
  },
  {
    icon: <Activity className="w-5 h-5" />,
    title: "Terapia física",
    description: "Programas de rehabilitación y mantenimiento físico",
    detalles: [
      "Fisioterapia personalizada",
      "Ejercicios de movilidad",
      "Prevención de caídas",
      "Fortalecimiento muscular",
      "Terapia ocupacional",
    ],
  },
  {
    icon: <Brain className="w-5 h-5" />,
    title: "Estimulación cognitiva",
    description: "Actividades para mantener la mente activa y saludable",
    detalles: [
      "Ejercicios de memoria",
      "Talleres de lectura",
      "Juegos de mesa educativos",
      "Actividades de concentración",
      "Prevención del deterioro cognitivo",
    ],
  },
  {
    icon: <Smile className="w-5 h-5" />,
    title: "Recreación y entretenimiento",
    description: "Actividades que llenan de alegría cada día",
    detalles: [
      "Celebraciones de cumpleaños",
      "Actividades culturales",
      "Manualidades y arte",
      "Cine y música",
      "Juegos grupales",
    ],
  },
  {
    icon: <Heart className="w-5 h-5" />,
    title: "Acompañamiento espiritual",
    description: "Cuidado del alma y fortalecimiento de la fe",
    detalles: [
      "Celebraciones religiosas",
      "Momentos de oración",
      "Acompañamiento pastoral",
      "Apoyo emocional",
      "Valores y reflexión",
    ],
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Cuidado personalizado",
    description: "Atención individual según las necesidades de cada residente",
    detalles: [
      "Personal capacitado 24/7",
      "Asistencia en actividades diarias",
      "Higiene personal asistida",
      "Cuidado de enfermería",
      "Apoyo en movilidad",
    ],
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Seguridad y confort",
    description: "Instalaciones seguras y ambiente familiar",
    detalles: [
      "Instalaciones adaptadas",
      "Habitaciones cómodas",
      "Áreas comunes acogedoras",
      "Protocolos de seguridad",
      "Ambiente limpio y saludable",
    ],
  },
  {
    icon: <Music className="w-5 h-5" />,
    title: "Musicoterapia",
    description: "Sanación a través de la música y el arte",
    detalles: [
      "Sesiones de canto grupal",
      "Música en vivo",
      "Danza y movimiento",
      "Expresión artística",
      "Terapia emocional",
    ],
  },
];

const beneficios = [
  {
    numero: "01",
    titulo: "Atención profesional",
    descripcion: "Personal altamente capacitado en el cuidado de personas mayores",
  },
  {
    numero: "02",
    titulo: "Instalaciones modernas",
    descripcion: "Espacios diseñados para la comodidad y seguridad de nuestros residentes",
  },
  {
    numero: "03",
    titulo: "Ambiente familiar",
    descripcion: "Un hogar donde cada persona es tratada con amor y respeto",
  },
  {
    numero: "04",
    titulo: "Atención 24/7",
    descripcion: "Cuidado permanente todos los días del año, sin excepciones",
  },
];

const horario = [
  { hora: "6:00 AM",  actividad: "Despertar y asistencia personal" },
  { hora: "7:00 AM",  actividad: "Desayuno nutritivo" },
  { hora: "9:00 AM",  actividad: "Actividades de estimulación cognitiva" },
  { hora: "11:00 AM", actividad: "Terapia física y recreación" },
  { hora: "12:00 PM", actividad: "Almuerzo familiar" },
  { hora: "2:00 PM",  actividad: "Tiempo de descanso" },
  { hora: "4:00 PM",  actividad: "Actividades recreativas y sociales" },
  { hora: "6:00 PM",  actividad: "Cena y momento espiritual" },
  { hora: "8:00 PM",  actividad: "Preparación para dormir" },
];

const compromiso = [
  {
    titulo: "Amor en cada acción",
    descripcion:
      "Tratamos a cada residente como si fuera parte de nuestra propia familia, con cercanía y calidez.",
  },
  {
    titulo: "Profesionalismo total",
    descripcion:
      "Personal capacitado y comprometido con el bienestar físico, emocional y espiritual de cada persona.",
  },
  {
    titulo: "Calidad de vida",
    descripcion:
      "Cada día es una oportunidad para sonreír, disfrutar y encontrar alegría en lo cotidiano.",
  },
];

export default function Servicios() {
  return (
    <>
      <Header />

      <div style={{ minHeight: "100vh", backgroundColor: "#ffffff" }}>

        {/* ── HERO ── */}
        <section style={{ position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0 }}>
            <Image
              src="/servicios/cuchubo.jpg"
              alt="Servicios Fundación Hojas de Otoño"
              fill
              priority
              style={{ objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.75), rgba(0,0,0,0.45), rgba(255,255,255,0.10))",
              }}
            />
          </div>

          <div
            style={{
              position: "relative",
              zIndex: 10,
              maxWidth: "80rem",
              margin: "0 auto",
              padding: "7rem 1.5rem 5rem",
            }}
          >
            <div style={{ maxWidth: "42rem" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  borderRadius: "9999px",
                  border: "1px solid rgba(255,255,255,0.25)",
                  backgroundColor: "rgba(255,255,255,0.10)",
                  padding: "0.5rem 1rem",
                  color: "rgba(255,255,255,0.90)",
                  fontSize: "0.875rem",
                  backdropFilter: "blur(4px)",
                }}
              >
                <span
                  style={{
                    width: "0.5rem",
                    height: "0.5rem",
                    borderRadius: "9999px",
                    backgroundColor: TEAL_LIGHT,
                    display: "inline-block",
                  }}
                />
                Cuidado integral desde 2006
              </div>

              <h1
                style={{
                  marginTop: "1.5rem",
                  fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  color: "#ffffff",
                  lineHeight: 1.15,
                }}
              >
                Nuestros servicios
              </h1>

              <p
                style={{
                  marginTop: "1.25rem",
                  fontSize: "1.125rem",
                  color: "rgba(255,255,255,0.90)",
                  lineHeight: 1.7,
                }}
              >
                Cuidado que va más allá de lo básico. Cada persona mayor recibe atención
                médica, amor, compañía y la oportunidad de vivir con dignidad y felicidad.
              </p>

              <div
                style={{
                  marginTop: "2rem",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                }}
              >
                <Link
                  href="/contacto"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "9999px",
                    backgroundColor: "#ffffff",
                    color: TEAL,
                    padding: "0.75rem 1.5rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    fontSize: "0.95rem",
                  }}
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Contáctanos
                </Link>

                <a
                  href="#servicios"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "9999px",
                    border: "1px solid rgba(255,255,255,0.40)",
                    color: "#ffffff",
                    padding: "0.75rem 1.5rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    fontSize: "0.95rem",
                  }}
                >
                  Ver servicios
                  <ChevronRight className="w-5 h-5 ml-2" />
                </a>
              </div>

              <p
                style={{
                  marginTop: "2rem",
                  fontSize: "0.875rem",
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.7,
                }}
              >
                En Hojas de Otoño, cada día está diseñado para que nuestros residentes
                se sientan seguros, acompañados y queridos.
              </p>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "4rem",
              background: "linear-gradient(to top, #ffffff, transparent)",
            }}
          />
        </section>

        {/* ── STATS ── */}
        <section style={{ marginTop: "-2.5rem", position: "relative", zIndex: 20 }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 1rem" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                gap: "1rem",
              }}
            >
              {[
                { value: "9",    label: "Servicios especializados" },
                { value: "24/7", label: "Atención permanente" },
                { value: "49",   label: "Residentes atendidos" },
                { value: "19+",  label: "Años de experiencia" },
              ].map((stat, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: "1rem",
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.05)",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                    padding: "1.25rem 1.5rem",
                  }}
                >
                  <div
                    style={{
                      fontSize: "2rem",
                      fontWeight: 600,
                      color: TEAL,
                      marginTop: "0.5rem",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: TEXT_MID, marginTop: "0.25rem" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SERVICIOS GRID ── */}
        <section
          id="servicios"
          style={{ padding: "5rem 1.5rem", marginTop: "2rem" }}
        >
          <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
            <div style={{ maxWidth: "42rem", marginBottom: "2.5rem" }}>
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: TEAL }}>
                Lo que ofrecemos
              </p>
              <h2
                style={{
                  marginTop: "0.5rem",
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 600,
                  color: TEXT_DARK,
                }}
              >
                Servicios completos
              </h2>
              <p style={{ marginTop: "1rem", color: TEXT_MID, lineHeight: 1.7 }}>
                Todo lo que nuestros residentes necesitan para vivir plenamente,
                en un solo lugar.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1rem",
              }}
            >
              {serviciosPrincipales.map((servicio, index) => (
                <div
                  key={index}
                  style={{
                    borderRadius: "1rem",
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.05)",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                    padding: "1.5rem",
                  }}
                >
                  <div
                    style={{
                      width: "2.5rem",
                      height: "2.5rem",
                      borderRadius: "0.75rem",
                      backgroundColor: "rgba(138,234,229,0.20)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: TEAL,
                      marginBottom: "1rem",
                    }}
                  >
                    {servicio.icon}
                  </div>

                  <h3
                    style={{
                      fontSize: "1.05rem",
                      fontWeight: 600,
                      color: TEXT_DARK,
                      marginBottom: "0.5rem",
                    }}
                  >
                    {servicio.title}
                  </h3>

                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: TEXT_MID,
                      marginBottom: "1rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {servicio.description}
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {servicio.detalles.map((detalle, i) => (
                      <div
                        key={i}
                        style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}
                      >
                        <span
                          style={{
                            marginTop: "0.45rem",
                            width: "0.375rem",
                            height: "0.375rem",
                            borderRadius: "9999px",
                            backgroundColor: TEAL_LIGHT,
                            flexShrink: 0,
                            display: "inline-block",
                          }}
                        />
                        <span style={{ fontSize: "0.8rem", color: TEXT_MID }}>
                          {detalle}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── POR QUÉ ELEGIRNOS ── */}
        <section style={{ padding: "5rem 1.5rem", backgroundColor: BG_SOFT }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
            <div style={{ maxWidth: "42rem", marginBottom: "2.5rem" }}>
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: TEAL }}>
                Nuestra diferencia
              </p>
              <h2
                style={{
                  marginTop: "0.5rem",
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 600,
                  color: TEXT_DARK,
                }}
              >
                Por qué elegirnos
              </h2>
              <p style={{ marginTop: "1rem", color: TEXT_MID, lineHeight: 1.7 }}>
                Los pilares que nos hacen el hogar ideal para tus seres queridos.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1rem",
              }}
            >
              {beneficios.map((beneficio, index) => (
                <div
                  key={index}
                  style={{
                    borderRadius: "1rem",
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.05)",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                    padding: "1.5rem",
                  }}
                >
                  <div
                    style={{
                      fontSize: "2.5rem",
                      fontWeight: 600,
                      color: "rgba(138,234,229,0.60)",
                      marginBottom: "1rem",
                    }}
                  >
                    {beneficio.numero}
                  </div>
                  <h3
                    style={{
                      fontSize: "1.05rem",
                      fontWeight: 600,
                      color: TEXT_DARK,
                      marginBottom: "0.5rem",
                    }}
                  >
                    {beneficio.titulo}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: TEXT_MID, lineHeight: 1.6 }}>
                    {beneficio.descripcion}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── UN DÍA EN HOJAS DE OTOÑO ── */}
        <section style={{ padding: "5rem 1.5rem" }}>
          <div
            style={{
              maxWidth: "72rem",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "3rem",
              alignItems: "start",
            }}
          >
            {/* Timeline */}
            <div>
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: TEAL }}>
                Rutina diaria
              </p>
              <h2
                style={{
                  marginTop: "0.5rem",
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 600,
                  color: TEXT_DARK,
                  marginBottom: "1rem",
                }}
              >
                Un día en Hojas de Otoño
              </h2>
              <p style={{ color: TEXT_MID, lineHeight: 1.7, marginBottom: "2rem" }}>
                Cada día está lleno de actividades diseñadas para mantener a nuestros
                residentes activos, felices y saludables.
              </p>

              <div style={{ position: "relative" }}>
                <div
                  style={{
                    position: "absolute",
                    left: "9px",
                    top: 0,
                    bottom: 0,
                    width: "1px",
                    backgroundColor: "rgba(0,0,0,0.10)",
                  }}
                />
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {horario.map((item, i) => (
                    <div key={i} style={{ position: "relative", paddingLeft: "2rem" }}>
                      <div
                        style={{
                          position: "absolute",
                          left: "3px",
                          top: "14px",
                          width: "13px",
                          height: "13px",
                          borderRadius: "9999px",
                          backgroundColor: "#ffffff",
                          border: "1px solid rgba(0,0,0,0.15)",
                          boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <div
                          style={{
                            width: "6px",
                            height: "6px",
                            borderRadius: "9999px",
                            backgroundColor: TEAL_LIGHT,
                          }}
                        />
                      </div>
                      <div
                        style={{
                          borderRadius: "0.75rem",
                          border: "1px solid rgba(0,0,0,0.05)",
                          backgroundColor: "#ffffff",
                          padding: "0.875rem 1rem",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.75rem",
                        }}
                      >
                        <Clock
                          style={{ width: "1rem", height: "1rem", color: TEAL, flexShrink: 0 }}
                        />
                        <span
                          style={{
                            fontSize: "0.8rem",
                            fontWeight: 600,
                            color: TEAL,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {item.hora}
                        </span>
                        <span style={{ fontSize: "0.8rem", color: TEXT_MID }}>
                          {item.actividad}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Imagen */}
            <div style={{ position: "relative", marginTop: "2rem" }}>
              <div
                style={{
                  borderRadius: "1.5rem",
                  overflow: "hidden",
                  border: "1px solid rgba(0,0,0,0.10)",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                }}
              >
                <Image
                  src="/servicios/cristian.jpg"
                  alt="Un día en Hojas de Otoño"
                  width={800}
                  height={1000}
                  style={{ width: "100%", height: "520px", objectFit: "cover" }}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: "-1.5rem",
                  right: 0,
                  backgroundColor: "#ffffff",
                  border: "1px solid rgba(0,0,0,0.05)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.10)",
                  borderRadius: "1rem",
                  padding: "1.25rem",
                  maxWidth: "18rem",
                }}
              >
                <p
                  style={{
                    fontWeight: 600,
                    color: TEXT_DARK,
                    fontSize: "0.875rem",
                    marginBottom: "0.25rem",
                  }}
                >
                  Cada momento importa
                </p>
                <p style={{ fontSize: "0.75rem", color: TEXT_MID, lineHeight: 1.6 }}>
                  Desde el despertar hasta el descanso, cuidamos cada detalle para
                  garantizar el bienestar de nuestros residentes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── COMPROMISO ── */}
        <section style={{ padding: "5rem 1.5rem", backgroundColor: BG_SOFT, marginTop: "2.5rem" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
            <div style={{ maxWidth: "42rem", marginBottom: "2.5rem" }}>
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: TEAL }}>
                Lo que nos mueve
              </p>
              <h2
                style={{
                  marginTop: "0.5rem",
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 600,
                  color: TEXT_DARK,
                }}
              >
                Nuestro compromiso
              </h2>
              <p style={{ marginTop: "1rem", color: TEXT_MID, lineHeight: 1.7 }}>
                Más que un hogar geriátrico, somos una familia que cuida con amor.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "1rem",
              }}
            >
              {compromiso.map((item, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: "1rem",
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.05)",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                    padding: "1.5rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                    <span
                      style={{
                        marginTop: "0.5rem",
                        width: "0.625rem",
                        height: "0.625rem",
                        borderRadius: "9999px",
                        backgroundColor: TEAL_LIGHT,
                        flexShrink: 0,
                        display: "inline-block",
                      }}
                    />
                    <div>
                      <h4
                        style={{
                          fontSize: "1.05rem",
                          fontWeight: 600,
                          color: TEXT_DARK,
                          marginBottom: "0.5rem",
                        }}
                      >
                        {item.titulo}
                      </h4>
                      <p style={{ fontSize: "0.875rem", color: TEXT_MID, lineHeight: 1.6 }}>
                        {item.descripcion}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ padding: "5rem 1.5rem" }}>
          <div style={{ maxWidth: "60rem", margin: "0 auto" }}>
            <div
              style={{
                borderRadius: "1.5rem",
                border: "1px solid rgba(0,0,0,0.05)",
                backgroundColor: BG_SOFT,
                padding: "3rem",
                textAlign: "center",
              }}
            >
              <h2
                style={{
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 600,
                  color: TEXT_DARK,
                }}
              >
                ¿Quieres conocer más?
              </h2>
              <p
                style={{
                  marginTop: "1rem",
                  color: TEXT_MID,
                  fontSize: "1.125rem",
                  lineHeight: 1.6,
                }}
              >
                Agenda una visita y descubre por qué somos el mejor hogar para tus seres queridos.
              </p>

              <div
                style={{
                  marginTop: "2rem",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  justifyContent: "center",
                }}
              >
                <Link
                  href="/instalaciones"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "9999px",
                    backgroundColor: TEAL,
                    color: "#ffffff",
                    padding: "0.75rem 1.75rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    fontSize: "0.95rem",
                  }}
                >
                  <Target className="w-5 h-5 mr-2" />
                  Ver instalaciones
                </Link>

                <Link
                  href="/contacto"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "9999px",
                    border: "1px solid rgba(83,116,115,0.40)",
                    color: TEAL,
                    padding: "0.75rem 1.75rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    fontSize: "0.95rem",
                  }}
                >
                  Contáctanos
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>

      <Footer />
    </>
  );
}