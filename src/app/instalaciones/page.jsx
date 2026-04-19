"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/header/page";
import Footer from "@/components/footer/page";
import {
  Heart,
  Home,
  Utensils,
  Stethoscope,
  TreePine,
  Users,
  Wifi,
  Shield,
  Sun,
  Moon,
  ChevronRight,
  ChevronLeft,
  X,
  MapPin,
  Phone,
  Clock,
} from "lucide-react";

const TEAL = "#537473";
const TEAL_LIGHT = "#8AEAE5";
const TEXT_DARK = "#1f2f2e";
const TEXT_MID = "#6a8a89";
const BG_SOFT = "#f7fbfb";

const areas = [
  {
    id: "habitaciones",
    title: "Habitaciones",
    subtitle: "Espacios de descanso y confort",
    description:
      "Habitaciones amplias, ventiladas y llenas de luz natural. Cada espacio está diseñado pensando en la comodidad y seguridad de nuestros residentes, con camas especializadas, mobiliario ergonómico y detalles que hacen de cada habitación un verdadero hogar.",
    features: [
      "Camas hospitalarias ajustables",
      "Ventilación natural",
      "Baños adaptados",
      "Iluminación cálida",
      "Timbre de emergencia",
      "Armario personal",
    ],
    icon: Home,
    image: "/instalaciones/habitacion.jpg",
  },
  {
    id: "comedor",
    title: "Comedor y cocina",
    subtitle: "Nutrición con amor",
    description:
      "Nuestro comedor es un espacio de encuentro y alegría donde compartimos tres comidas diarias balanceadas. La cocina cuenta con todas las normas de higiene y seguridad, preparando alimentos nutritivos adaptados a las necesidades de cada residente.",
    features: [
      "Menús nutricionales",
      "Dietas especiales",
      "Ambiente familiar",
      "Cocina industrial",
      "Horarios flexibles",
      "Supervisión nutricional",
    ],
    icon: Utensils,
    image: "/instalaciones/comedor.jpg",
  },
  {
    id: "enfermeria",
    title: "Enfermería",
    subtitle: "Cuidado profesional 24/7",
    description:
      "Contamos con una enfermería equipada y personal de salud disponible las 24 horas. Realizamos seguimiento médico constante, administración de medicamentos y atención de emergencias con todo el amor y profesionalismo que nuestros mayores merecen.",
    features: [
      "Atención 24 horas",
      "Equipos médicos",
      "Control de medicamentos",
      "Historia clínica digital",
      "Convenios de salud",
      "Emergencias",
    ],
    icon: Stethoscope,
    image: "/instalaciones/enfermeria.png",
  },
  {
    id: "zonas-verdes",
    title: "Zonas verdes",
    subtitle: "Conexión con la naturaleza",
    description:
      "Amplios jardines y zonas al aire libre donde nuestros residentes pueden disfrutar del sol, pasear, meditar o simplemente respirar aire puro. La naturaleza es parte fundamental de nuestro enfoque de bienestar integral.",
    features: [
      "Jardines cuidados",
      "Senderos accesibles",
      "Áreas de sombra",
      "Huerta comunitaria",
      "Espacios de meditación",
      "Bancas de descanso",
    ],
    icon: TreePine,
    image: "/instalaciones/verdes.jpg",
  },
  {
    id: "salon-social",
    title: "Salón social",
    subtitle: "Encuentro y recreación",
    description:
      "Un espacio amplio y acogedor para actividades grupales, celebraciones, terapias recreativas y momentos de convivencia. Aquí se fortalecen los lazos de amistad y se celebra la vida cada día.",
    features: [
      "Televisión",
      "Juegos de mesa",
      "Actividades grupales",
      "Celebraciones",
      "Terapia ocupacional",
      "Visitas familiares",
    ],
    icon: Users,
    image: "/instalaciones/salonsocial.jpg",
  },
  {
    id: "capilla",
    title: "Capilla",
    subtitle: "Paz espiritual",
    description:
      "Un espacio sagrado para la oración, reflexión y conexión espiritual. Celebramos misas regulares y ofrecemos acompañamiento espiritual para nutrir el alma de nuestros residentes.",
    features: [
      "Misas semanales",
      "Oración diaria",
      "Acompañamiento espiritual",
      "Ambiente de paz",
      "Celebraciones religiosas",
      "Meditación",
    ],
    icon: Heart,
    image: "/instalaciones/capilla.png",
  },
];

const amenities = [
  { icon: Wifi,   title: "WiFi",              desc: "Conectividad para videollamadas" },
  { icon: Shield, title: "Seguridad",         desc: "Vigilancia 24/7" },
  { icon: Sun,    title: "Luz natural",       desc: "Espacios iluminados" },
  { icon: Moon,   title: "Atención nocturna", desc: "Cuidado permanente" },
];

const gallery = [
  "/instalaciones/galeria1.png",
  "/instalaciones/galeria2.png",
  "/instalaciones/galeria3.png",
  "/instalaciones/galeria4.png",
  "/instalaciones/galeria5.png",
  "/instalaciones/galeria6.png",
];

export default function Instalaciones() {
  const [activeArea, setActiveArea]       = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);
  const [paused, setPaused]               = useState(false);
  const pauseTimer                        = useRef(null);

  const next = useCallback(() => setActiveArea((p) => (p + 1) % areas.length), []);
  const prev = useCallback(() => setActiveArea((p) => (p - 1 + areas.length) % areas.length), []);

  const handleManual = useCallback(
    (fn) => {
      fn();
      setPaused(true);
      if (pauseTimer.current) clearTimeout(pauseTimer.current);
      pauseTimer.current = setTimeout(() => setPaused(false), 3000);
    },
    []
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 2000);
    return () => clearInterval(id);
  }, [paused, next]);

  useEffect(() => () => { if (pauseTimer.current) clearTimeout(pauseTimer.current); }, []);

  return (
    <>
      <Header />

      <div style={{ minHeight: "100vh", backgroundColor: "#ffffff" }}>

        {/* ── HERO ── */}
        <section style={{ position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0 }}>
            <Image
              src="/instalaciones/principal.jpg"
              alt="Instalaciones Fundación Hojas de Otoño"
              fill
              priority
              quality={100}
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center center" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.70), rgba(0,0,0,0.40), rgba(255,255,255,0.05))",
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
                  marginBottom: "1.25rem",
                }}
              >
                <MapPin style={{ width: "1rem", height: "1rem", marginRight: "0.25rem" }} />
                Caramanta, Antioquia
              </div>

              <h1
                style={{
                  fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  color: "#ffffff",
                  lineHeight: 1.15,
                  marginBottom: "1.25rem",
                }}
              >
                Nuestras instalaciones
              </h1>

              <p
                style={{
                  fontSize: "1.125rem",
                  color: "rgba(255,255,255,0.90)",
                  lineHeight: 1.7,
                  marginBottom: "2rem",
                }}
              >
                Un hogar diseñado con amor, donde cada espacio está pensado para el
                bienestar, confort y felicidad de nuestros residentes.
              </p>

              <a
                href="#areas"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  borderRadius: "9999px",
                  backgroundColor: "#ffffff",
                  color: TEAL,
                  padding: "0.75rem 1.75rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  fontSize: "0.95rem",
                }}
              >
                Explorar espacios
                <ChevronRight style={{ width: "1.1rem", height: "1.1rem", marginLeft: "0.4rem" }} />
              </a>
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

        {/* ── AMENITIES ── */}
        <section style={{ marginTop: "-2.5rem", position: "relative", zIndex: 20, padding: "0 1rem" }}>
          <div style={{ maxWidth: "64rem", margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                gap: "1rem",
              }}
            >
              {amenities.map((item, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: "1rem",
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.05)",
                    boxShadow: "0 1px 6px rgba(0,0,0,0.08)",
                    padding: "1.25rem",
                    textAlign: "center",
                  }}
                >
                  <item.icon
                    style={{
                      width: "1.75rem",
                      height: "1.75rem",
                      color: TEAL,
                      margin: "0 auto 0.6rem",
                    }}
                  />
                  <h4
                    style={{
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      color: TEXT_DARK,
                      marginBottom: "0.2rem",
                    }}
                  >
                    {item.title}
                  </h4>
                  <p style={{ fontSize: "0.75rem", color: TEXT_MID }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AREAS SLIDER ── */}
        <section id="areas" style={{ padding: "5rem 1.5rem" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto" }}>

            <div style={{ maxWidth: "42rem", marginBottom: "2.5rem" }}>
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: TEAL }}>
                Espacios diseñados con amor
              </p>
              <h2
                style={{
                  marginTop: "0.5rem",
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 600,
                  color: TEXT_DARK,
                }}
              >
                Nuestras áreas
              </h2>
              <p style={{ marginTop: "1rem", color: TEXT_MID, lineHeight: 1.7 }}>
                Cada rincón está pensado para brindar comodidad, seguridad y felicidad.
              </p>
            </div>

            {/* Tabs */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginBottom: "2rem",
              }}
            >
              {areas.map((area, i) => {
                const active = activeArea === i;
                return (
                  <button
                    key={area.id}
                    onClick={() => handleManual(() => setActiveArea(i))}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      padding: "0.5rem 1.1rem",
                      borderRadius: "9999px",
                      border: active ? "none" : "1px solid rgba(0,0,0,0.08)",
                      backgroundColor: active ? TEAL : "#ffffff",
                      color: active ? "#ffffff" : TEXT_MID,
                      fontWeight: 500,
                      fontSize: "0.85rem",
                      cursor: "pointer",
                      boxShadow: active
                        ? "0 2px 8px rgba(83,116,115,0.35)"
                        : "0 1px 3px rgba(0,0,0,0.06)",
                      transition: "all 0.2s",
                    }}
                  >
                    <area.icon style={{ width: "0.9rem", height: "0.9rem" }} />
                    {area.title}
                  </button>
                );
              })}
            </div>

            {/* Active area card */}
            <div
              style={{
                borderRadius: "1.25rem",
                overflow: "hidden",
                border: "1px solid rgba(0,0,0,0.05)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", minHeight: "320px" }}>
                <Image
                  src={areas[activeArea].image}
                  alt={areas[activeArea].title}
                  fill
                  quality={90}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
                {/* Icon badge */}
                <div
                  style={{
                    position: "absolute",
                    top: "1.25rem",
                    left: "1.25rem",
                    width: "2.75rem",
                    height: "2.75rem",
                    borderRadius: "0.75rem",
                    backgroundColor: "rgba(255,255,255,0.90)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                  }}
                >
                  {React.createElement(areas[activeArea].icon, {
                    style: { width: "1.25rem", height: "1.25rem", color: TEAL },
                  })}
                </div>
              </div>

              {/* Content */}
              <div
                style={{
                  padding: "2.5rem",
                  backgroundColor: "#ffffff",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <p style={{ fontSize: "0.8rem", fontWeight: 600, color: TEAL }}>
                  {areas[activeArea].subtitle}
                </p>
                <h3
                  style={{
                    marginTop: "0.4rem",
                    fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)",
                    fontWeight: 600,
                    color: TEXT_DARK,
                    marginBottom: "1rem",
                  }}
                >
                  {areas[activeArea].title}
                </h3>
                <p
                  style={{
                    color: TEXT_MID,
                    lineHeight: 1.7,
                    fontSize: "0.95rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  {areas[activeArea].description}
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "0.6rem",
                  }}
                >
                  {areas[activeArea].features.map((feature, i) => (
                    <div
                      key={i}
                      style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}
                    >
                      <span
                        style={{
                          width: "0.375rem",
                          height: "0.375rem",
                          borderRadius: "9999px",
                          backgroundColor: TEAL_LIGHT,
                          flexShrink: 0,
                          display: "inline-block",
                        }}
                      />
                      <span style={{ fontSize: "0.82rem", color: TEXT_MID }}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Prev / Next + dots */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
                marginTop: "1.5rem",
              }}
            >
              <button
                onClick={() => handleManual(prev)}
                style={{
                  width: "2.5rem",
                  height: "2.5rem",
                  borderRadius: "9999px",
                  border: "1px solid rgba(0,0,0,0.08)",
                  backgroundColor: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                }}
              >
                <ChevronLeft style={{ width: "1.1rem", height: "1.1rem", color: TEXT_MID }} />
              </button>

              <div style={{ display: "flex", gap: "0.4rem" }}>
                {areas.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handleManual(() => setActiveArea(i))}
                    style={{
                      width: activeArea === i ? "1.5rem" : "0.5rem",
                      height: "0.5rem",
                      borderRadius: "9999px",
                      backgroundColor: activeArea === i ? TEAL : "rgba(83,116,115,0.25)",
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.3s",
                      padding: 0,
                    }}
                  />
                ))}
              </div>

              <button
                onClick={() => handleManual(next)}
                style={{
                  width: "2.5rem",
                  height: "2.5rem",
                  borderRadius: "9999px",
                  border: "1px solid rgba(0,0,0,0.08)",
                  backgroundColor: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                }}
              >
                <ChevronRight style={{ width: "1.1rem", height: "1.1rem", color: TEXT_MID }} />
              </button>
            </div>
          </div>
        </section>

        {/* ── GALERÍA ── */}
        <section style={{ padding: "5rem 1.5rem", backgroundColor: BG_SOFT }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
            <div style={{ maxWidth: "42rem", marginBottom: "2.5rem" }}>
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: TEAL }}>
                Momentos especiales
              </p>
              <h2
                style={{
                  marginTop: "0.5rem",
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 600,
                  color: TEXT_DARK,
                }}
              >
                Galería
              </h2>
              <p style={{ marginTop: "1rem", color: TEXT_MID, lineHeight: 1.7 }}>
                Imágenes que reflejan el amor y la vida en nuestro hogar.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gridAutoRows: "200px",
                gap: "0.75rem",
              }}
            >
              {gallery.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedImage(img)}
                  style={{
                    position: "relative",
                    borderRadius: "0.875rem",
                    overflow: "hidden",
                    cursor: "pointer",
                    border: "1px solid rgba(0,0,0,0.06)",
                    gridColumn: i === 0 ? "span 2" : "span 1",
                    gridRow: i === 0 ? "span 2" : "span 1",
                  }}
                >
                  <Image
                    src={img}
                    alt={"Galería " + (i + 1)}
                    fill
                    quality={85}
                    sizes="(max-width: 600px) 100vw, 33vw"
                    style={{ objectFit: "cover", transition: "transform 0.3s" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(0,0,0,0.45), transparent)",
                      opacity: 0,
                      transition: "opacity 0.3s",
                      display: "flex",
                      alignItems: "flex-end",
                      padding: "1rem",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "0")}
                  >
                    <span style={{ color: "#ffffff", fontSize: "0.8rem", fontWeight: 500 }}>
                      Ver imagen
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MODAL ── */}
        {selectedImage && (
          <div
            onClick={() => setSelectedImage(null)}
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.90)",
              zIndex: 50,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1rem",
            }}
          >
            <button
              onClick={() => setSelectedImage(null)}
              style={{
                position: "absolute",
                top: "1.5rem",
                right: "1.5rem",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#ffffff",
              }}
            >
              <X style={{ width: "2rem", height: "2rem" }} />
            </button>
            <img
              src={selectedImage}
              alt="Imagen ampliada"
              style={{
                maxWidth: "100%",
                maxHeight: "90vh",
                borderRadius: "0.75rem",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
            />
          </div>
        )}

        {/* ── INFO ── */}
        <section style={{ padding: "5rem 1.5rem" }}>
          <div
            style={{
              maxWidth: "72rem",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "3rem",
              alignItems: "center",
            }}
          >
            <div>
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: TEAL }}>
                Por qué elegirnos
              </p>
              <h2
                style={{
                  marginTop: "0.5rem",
                  fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                  fontWeight: 600,
                  color: TEXT_DARK,
                  marginBottom: "1rem",
                }}
              >
                Un hogar con todo lo que necesitan
              </h2>
              <p style={{ color: TEXT_MID, lineHeight: 1.7, marginBottom: "2rem" }}>
                Nuestras instalaciones en Caramanta, Antioquia, están diseñadas con los
                más altos estándares de calidad y seguridad. Cada detalle ha sido pensado
                con amor para crear un ambiente donde nuestros residentes se sientan en casa.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                {[
                  { icon: Shield,      text: "Instalaciones seguras y accesibles" },
                  { icon: Heart,       text: "Ambiente cálido y familiar" },
                  { icon: Stethoscope, text: "Atención médica permanente" },
                  { icon: Users,       text: "Personal capacitado y amoroso" },
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}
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
                        flexShrink: 0,
                      }}
                    >
                      <item.icon style={{ width: "1.1rem", height: "1.1rem", color: TEAL }} />
                    </div>
                    <span style={{ fontSize: "0.9rem", color: TEXT_DARK, fontWeight: 500 }}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Imagen + badge */}
            <div style={{ position: "relative" }}>
              <div
                style={{
                  borderRadius: "1.5rem",
                  overflow: "hidden",
                  border: "1px solid rgba(0,0,0,0.08)",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                }}
              >
                <Image
                  src="/instalaciones/ultimaimagen.jpg"
                  alt="Nuestro hogar"
                  width={800}
                  height={600}
                  quality={90}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ width: "100%", height: "420px", objectFit: "cover" }}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: "-1.5rem",
                  left: "-1rem",
                  backgroundColor: TEAL,
                  color: "#ffffff",
                  borderRadius: "1rem",
                  padding: "1.25rem 1.5rem",
                  boxShadow: "0 4px 16px rgba(83,116,115,0.35)",
                }}
              >
                <div style={{ fontSize: "2rem", fontWeight: 600, lineHeight: 1 }}>49</div>
                <div style={{ fontSize: "0.8rem", opacity: 0.9, marginTop: "0.25rem" }}>
                  Residentes
                  <br />
                  capacidad 2025
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── UBICACIÓN ── */}
        <section style={{ padding: "5rem 1.5rem", backgroundColor: BG_SOFT }}>
          <div style={{ maxWidth: "60rem", margin: "0 auto" }}>
            <div
              style={{
                borderRadius: "1.25rem",
                overflow: "hidden",
                border: "1px solid rgba(0,0,0,0.05)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              }}
            >
              {/* Info */}
              <div style={{ padding: "2.5rem", backgroundColor: "#ffffff" }}>
                <p style={{ fontSize: "0.8rem", fontWeight: 600, color: TEAL }}>
                  Encuéntranos
                </p>
                <h3
                  style={{
                    marginTop: "0.5rem",
                    fontSize: "1.75rem",
                    fontWeight: 600,
                    color: TEXT_DARK,
                    marginBottom: "1.75rem",
                  }}
                >
                  Nuestra ubicación
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  {[
                    {
                      icon: MapPin,
                      title: "Dirección",
                      desc: "Caramanta, Antioquia, Colombia",
                    },
                    {
                      icon: Phone,
                      title: "Teléfono",
                      desc: "Contáctanos para más información",
                    },
                    {
                      icon: Clock,
                      title: "Horario de visitas",
                      desc: "Todos los días de 8:00 AM a 5:00 PM",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      style={{ display: "flex", alignItems: "flex-start", gap: "0.875rem" }}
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
                          flexShrink: 0,
                        }}
                      >
                        <item.icon style={{ width: "1.1rem", height: "1.1rem", color: TEAL }} />
                      </div>
                      <div>
                        <h4
                          style={{
                            fontWeight: 600,
                            fontSize: "0.875rem",
                            color: TEXT_DARK,
                            marginBottom: "0.2rem",
                          }}
                        >
                          {item.title}
                        </h4>
                        <p style={{ fontSize: "0.82rem", color: TEXT_MID }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  href="/contacto"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    marginTop: "2rem",
                    borderRadius: "9999px",
                    backgroundColor: TEAL,
                    color: "#ffffff",
                    padding: "0.75rem 1.75rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    fontSize: "0.9rem",
                  }}
                >
                  <Heart style={{ width: "1rem", height: "1rem", marginRight: "0.5rem" }} />
                  Visítanos
                </Link>
              </div>

              {/* Mapa */}
              {/* Mapa */}
<div style={{ minHeight: "300px" }}>
  <iframe
    src="https://www.google.com/maps?q=5.5459,-75.64565&z=18&output=embed"
    width="100%"
    height="100%"
    style={{ border: 0, minHeight: "300px", display: "block" }}
    allowFullScreen
    loading="lazy"
    title="Ubicación Fundación Hojas de Otoño"
  />
</div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ padding: "5rem 1.5rem" }}>
          <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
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
                ¿Te gustaría conocernos?
              </h2>
              <p
                style={{
                  marginTop: "1rem",
                  color: TEXT_MID,
                  fontSize: "1.05rem",
                  lineHeight: 1.6,
                }}
              >
                Agenda una visita y conoce de cerca el amor con el que cuidamos
                a nuestros mayores.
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
                  href="/apoyar"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    borderRadius: "9999px",
                    backgroundColor: TEAL,
                    color: "#ffffff",
                    padding: "0.75rem 1.75rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    fontSize: "0.95rem",
                  }}
                >
                  <Heart style={{ width: "1rem", height: "1rem", marginRight: "0.5rem" }} />
                  Quiero ayudar
                </Link>

                <Link
                  href="/nosotros"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    borderRadius: "9999px",
                    border: "1px solid rgba(83,116,115,0.40)",
                    color: TEAL,
                    padding: "0.75rem 1.75rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    fontSize: "0.95rem",
                  }}
                >
                  Conoce nuestra historia
                  <ChevronRight style={{ width: "1rem", height: "1rem", marginLeft: "0.4rem" }} />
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