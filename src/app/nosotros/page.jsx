// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import Header from "@/components/header/page";
// import Footer from "@/components/footer/page";
// import { Heart, Target, Eye, Users, Calendar, ChevronRight } from "lucide-react";

// const Nosotros = () => {
//   const [visibleStats, setVisibleStats] = useState(false);
//   const [counts, setCounts] = useState({ years: 0, residents: 0, volunteers: 0 });

//   const timeline = useMemo(
//     () => [
//       {
//         year: "2006",
//         date: "3 de noviembre",
//         title: "Nace un sueño",
//         desc: "Se constituye legalmente la Fundación Hojas de Otoño con el propósito de brindar un hogar digno a personas mayores.",
//       },
//       {
//         year: "2008",
//         date: "7 de diciembre",
//         title: "Abrimos nuestras puertas",
//         desc: "Inauguramos nuestras instalaciones en Caramanta, Antioquia, recibiendo a nuestros primeros residentes.",
//       },
//       {
//         year: "2010",
//         date: "Crecimiento",
//         title: "Expandimos nuestra familia",
//         desc: "Ampliamos capacidad y servicios para atender a más personas mayores necesitadas.",
//       },
//       {
//         year: "2015",
//         date: "Consolidación",
//         title: "Referentes regionales",
//         desc: "Nos convertimos en un modelo de atención integral para adultos mayores en la región.",
//       },
//       {
//         year: "2020",
//         date: "Resiliencia",
//         title: "Superamos juntos",
//         desc: "Enfrentamos desafíos globales protegiendo a nuestros residentes con amor y dedicación.",
//       },
//       {
//         year: "2025",
//         date: "Presente",
//         title: "49 corazones",
//         desc: "Hoy somos hogar de 49 personas mayores que encuentran aquí amor, dignidad y familia.",
//       },
//     ],
//     []
//   );

//   const team = useMemo(
//     () => [
//       { name: "Equipo Médico", role: "Cuidado de salud 24/7" },
//       { name: "Cuidadores", role: "Atención personalizada" },
//       { name: "Voluntarios", role: "Amor y compañía" },
//       { name: "Administración", role: "Gestión transparente" },
//     ],
//     []
//   );

//   const values = useMemo(
//     () => [
//       { title: "Amor", desc: "El motor de todo lo que hacemos" },
//       { title: "Respeto", desc: "Por la dignidad de cada persona" },
//       { title: "Compromiso", desc: "Con el bienestar de nuestros mayores" },
//       { title: "Solidaridad", desc: "Unidos por una causa común" },
//       { title: "Transparencia", desc: "En cada acción y recurso" },
//       { title: "Fe", desc: "Guiados por el amor de Dios" },
//     ],
//     []
//   );

//   const gallery = useMemo(
//     () => [
//       { src: "/quienes somos/galeria/1.jpg", alt: "Momentos en la Fundación" },
//       { src: "/quienes somos/galeria/2.jpg", alt: "Acompañamiento y cuidado" },
//       { src: "/quienes somos/galeria/3.jpg", alt: "Risas compartidas" },
//       { src: "/quienes somos/galeria/4.jpg", alt: "Manos que cuidan" },
//       { src: "/quienes somos/galeria/5.jpg", alt: "Celebraciones" },
//       { src: "/quienes somos/galeria/6.jpg", alt: "Hogar y calidez" },
//     ],
//     []
//   );

//   const memories = useMemo(
//     () => [
//       { src: "/quienes somos/recuerdos/1.jpg", alt: "Recuerdo 1" },
//       { src: "/quienes somos/recuerdos/2.jpg", alt: "Recuerdo 2" },
//       { src: "/quienes somos/recuerdos/3.jpg", alt: "Recuerdo 3" },
//       { src: "/quienes somos/recuerdos/4.jpg", alt: "Recuerdo 4" },
//       { src: "/quienes somos/recuerdos/5.jpg", alt: "Recuerdo 5" },
//     ],
//     []
//   );

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => entry.isIntersecting && setVisibleStats(true),
//       { threshold: 0.35 }
//     );
//     const el = document.getElementById("stats-section");
//     if (el) observer.observe(el);
//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     if (!visibleStats) return;

//     const targets = { years: 19, residents: 49, volunteers: 100 };
//     const duration = 1200;
//     const steps = 45;
//     const interval = duration / steps;

//     let step = 0;
//     const timer = setInterval(() => {
//       step++;
//       const progress = step / steps;

//       setCounts({
//         years: Math.round(targets.years * progress),
//         residents: Math.round(targets.residents * progress),
//         volunteers: Math.round(targets.volunteers * progress),
//       });

//       if (step >= steps) clearInterval(timer);
//     }, interval);

//     return () => clearInterval(timer);
//   }, [visibleStats]);

//   return (
//     <>
//       <Header />

//       <div className="min-h-screen bg-white">
//         {/* HERO (nostalgia) */}
//         <section className="relative overflow-hidden">
//           <div className="absolute inset-0">
//             <Image
//               src="/quienes somos/Imagen de WhatsApp 2025-08-04 a las 12.08.46_4dadb49d.jpg"
//               alt="Fundación Hojas de Otoño"
//               fill
//               priority
//               className="object-cover"
//             />
//             {/* overlay nostálgico */}
//             <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-white/10" />
//             <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(138,234,229,0.18),transparent_55%)]" />
//           </div>

//           <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-24 md:pt-28 md:pb-28">
//             <div className="max-w-2xl">
//               <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-white/90 text-sm backdrop-blur">
//                 <span className="h-2 w-2 rounded-full bg-[#8AEAE5]" />
//                 Desde 2006 sirviendo con amor
//               </div>

//               <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight text-white">
//                 Nuestra Historia
//               </h1>

//               <p className="mt-5 text-base md:text-lg text-white/85 leading-relaxed">
//                 En cada pasillo, en cada abrazo y en cada comida compartida,
//                 guardamos recuerdos que se vuelven familia.
//               </p>

//               <p className="mt-3 text-base md:text-lg text-white/80 leading-relaxed">
//                 Más de 19 años brindando un hogar digno, cálido y amoroso
//                 a quienes más lo necesitan.
//               </p>

//               <div className="mt-8 flex flex-wrap gap-3">
//                 <Link
//                   href="/apoyar"
//                   className="inline-flex items-center justify-center rounded-full bg-white text-[#537473] px-6 py-3 font-semibold hover:bg-white/90 transition"
//                 >
//                   <Heart className="w-5 h-5 mr-2" />
//                   Únete a nosotros
//                 </Link>

//                 <a
//                   href="#historia"
//                   className="inline-flex items-center justify-center rounded-full border border-white/40 text-white px-6 py-3 font-semibold hover:bg-white/10 transition"
//                 >
//                   Conoce más
//                   <ChevronRight className="w-5 h-5 ml-2" />
//                 </a>
//               </div>
//             </div>

//             {/* mini collage en hero */}
//             <div className="mt-14 grid grid-cols-3 gap-3 max-w-xl">
//               {["/quienes somos/recuerdos/1.jpg", "/quienes somos/recuerdos/2.jpg", "/quienes somos/recuerdos/3.jpg"].map(
//                 (src, idx) => (
//                   <div
//                     key={idx}
//                     className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/20 bg-white/5"
//                   >
//                     <Image
//                       src={src}
//                       alt={`Recuerdo ${idx + 1}`}
//                       fill
//                       className="object-cover opacity-90"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
//                   </div>
//                 )
//               )}
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
//         </section>

//         {/* STATS (pocas, no “muchos números”) */}
//         <section id="stats-section" className="-mt-10 relative z-20">
//           <div className="max-w-6xl mx-auto px-4">
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//               {[
//                 { value: counts.years, label: "Años de servicio", suffix: "+", icon: Calendar },
//                 { value: counts.residents, label: "Residentes actuales", suffix: "", icon: Users },
//                 { value: counts.volunteers, label: "Voluntarios", suffix: "+", icon: Heart },
//               ].map((stat, i) => (
//                 <div
//                   key={i}
//                   className="rounded-2xl bg-white border border-black/5 shadow-sm p-5 md:p-6"
//                 >
//                   <div className="flex items-center justify-between">
//                     <stat.icon className="w-5 h-5 text-[#537473]" />
//                     <span className="text-xs text-[#6a8a89]">Hojas de Otoño</span>
//                   </div>
//                   <div className="mt-4 text-3xl md:text-4xl font-semibold text-[#537473]">
//                     {stat.value}
//                     {stat.suffix}
//                   </div>
//                   <div className="mt-1 text-sm text-[#6a8a89]">{stat.label}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* HISTORIA / TIMELINE */}
//         <section id="historia" className="py-20 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-5xl mx-auto">
//             <div className="max-w-2xl">
//               <p className="text-sm font-semibold text-[#537473]">Nuestra trayectoria</p>
//               <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
//                 Una historia de amor y servicio
//               </h2>
//               <p className="mt-4 text-[#6a8a89] leading-relaxed">
//                 Cada etapa nos dejó un recuerdo. Cada recuerdo, una razón para seguir.
//               </p>
//             </div>

//             <div className="mt-12 relative">
//               <div className="absolute left-3 top-0 bottom-0 w-px bg-black/10" />
//               <div className="space-y-8">
//                 {timeline.map((item, i) => (
//                   <div key={i} className="relative pl-10">
//                     <div className="absolute left-1 top-2 h-5 w-5 rounded-full bg-white border border-black/15 shadow-sm flex items-center justify-center">
//                       <div className="h-2.5 w-2.5 rounded-full bg-[#8AEAE5]" />
//                     </div>

//                     <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
//                       <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
//                         <span className="text-sm font-semibold text-[#537473]">{item.year}</span>
//                         <span className="text-xs text-[#6a8a89]">{item.date}</span>
//                       </div>

//                       <h3 className="mt-2 text-xl font-semibold text-[#1f2f2e]">{item.title}</h3>
//                       <p className="mt-2 text-[#6a8a89] leading-relaxed">{item.desc}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Franja nostálgica (álbum) */}
//             <div className="mt-14 rounded-3xl border border-black/5 bg-[#f7fbfb] p-6 md:p-8">
//               <div className="flex items-end justify-between gap-4 flex-wrap">
//                 <div>
//                   <p className="text-sm font-semibold text-[#537473]">Álbum de recuerdos</p>
//                   <h3 className="mt-2 text-2xl font-semibold text-[#1f2f2e]">
//                     Momentos que se quedan en el corazón
//                   </h3>
//                 </div>
//                 <span className="text-sm text-[#6a8a89]">
//                   Pequeñas escenas de un hogar verdadero
//                 </span>
//               </div>

//               <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
//                 {memories.slice(0, 4).map((m, idx) => (
//                   <div
//                     key={idx}
//                     className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-black/10 bg-white"
//                   >
//                     <Image src={m.src} alt={m.alt} fill className="object-cover" />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* TESTIMONIO (más sentido) */}
//         <section className="py-16 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-5xl mx-auto">
//             <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-gradient-to-br from-[#8AEAE5]/18 via-white to-white shadow-sm">
//               <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#537473]/10 blur-2xl" />
//               <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#8AEAE5]/20 blur-2xl" />

//               <div className="relative p-8 md:p-10">
//                 <div className="grid md:grid-cols-[170px_1fr] gap-6 md:gap-10 items-center">
//                   <div className="flex justify-center md:justify-start">
//                     <div className="relative h-36 w-36 md:h-44 md:w-44 rounded-3xl overflow-hidden border border-black/10 shadow-sm">
//                       <Image
//                         src="/quienes somos/BB (2).png"
//                         alt="Residente de Hojas de Otoño"
//                         fill
//                         className="object-cover brightness-[1.15] contrast-[1.08] saturate-[1.2]"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <p className="text-sm font-semibold text-[#537473]">Una voz que nos inspira</p>

//                     <h3 className="mt-2 text-2xl md:text-3xl font-semibold text-[#1f2f2e]">
//                       “Volví a sentir hogar”
//                     </h3>

//                     <blockquote className="mt-4 text-lg md:text-xl leading-relaxed text-[#1f2f2e]">
//                       “Aquí encontré más que un hogar, encontré una familia que me hace sentir
//                       amado y valorado cada día de mi vida.”
//                     </blockquote>

//                     <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-[#6a8a89]">
//                       <span className="inline-flex items-center rounded-full bg-white/70 px-3 py-1 border border-black/5">
//                         — Residente de Hojas de Otoño
//                       </span>
//                       <span className="inline-flex items-center rounded-full bg-white/70 px-3 py-1 border border-black/5">
//                         Caramanta, Antioquia
//                       </span>
//                     </div>

//                     <p className="mt-5 text-[#6a8a89] leading-relaxed">
//                       Cada donación, cada visita, cada oración… se convierte en compañía y dignidad.
//                       Lo que para nosotros es un día de servicio, para ellos es un día de paz.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="mt-8 flex flex-col sm:flex-row gap-3">
//                   <Link
//                     href="/apoyar"
//                     className="inline-flex items-center justify-center rounded-full bg-[#537473] text-white px-7 py-3 font-semibold hover:bg-[#3d5756] transition"
//                   >
//                     <Heart className="w-5 h-5 mr-2" />
//                     Quiero ayudar
//                   </Link>
//                   <Link
//                     href="/instalaciones"
//                     className="inline-flex items-center justify-center rounded-full border border-[#537473]/30 text-[#537473] px-7 py-3 font-semibold hover:bg-white transition"
//                   >
//                     Ver instalaciones <ChevronRight className="w-5 h-5 ml-2" />
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* MOMENTOS (galería) */}
//         <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#f7fbfb]">
//           <div className="max-w-6xl mx-auto">
//             <div className="max-w-2xl">
//               <p className="text-sm font-semibold text-[#537473]">Momentos</p>
//               <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
//                 La vida se construye en lo simple
//               </h2>
//               <p className="mt-4 text-[#6a8a89] leading-relaxed">
//                 Un café caliente, una conversación lenta, una risa inesperada.
//                 Así se siente un hogar.
//               </p>
//             </div>

//             <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               {gallery.map((g, idx) => (
//                 <div
//                   key={idx}
//                   className="group relative overflow-hidden rounded-3xl border border-black/10 bg-white aspect-[4/3]"
//                 >
//                   <Image
//                     src={g.src}
//                     alt={g.alt}
//                     fill
//                     className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent opacity-80" />
//                   <div className="absolute bottom-0 left-0 right-0 p-4">
//                     <p className="text-white/90 text-sm font-medium">{g.alt}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* “Cartas” / frases cortas (nostalgia) */}
//         <section className="py-18 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-6xl mx-auto">
//             <div className="grid md:grid-cols-3 gap-4">
//               {[
//                 {
//                   title: "Un hogar de verdad",
//                   text: "Aquí los días no se miden por el reloj… se miden por los abrazos y la tranquilidad.",
//                 },
//                 {
//                   title: "La dignidad primero",
//                   text: "Cuidar es escuchar. Acompañar es estar. Amar es permanecer, incluso en silencio.",
//                 },
//                 {
//                   title: "Recuerdos que sanan",
//                   text: "Cada historia merece un lugar seguro donde descansar… y volver a sonreír.",
//                 },
//               ].map((c, i) => (
//                 <div key={i} className="rounded-3xl border border-black/5 bg-white shadow-sm p-7">
//                   <p className="text-sm font-semibold text-[#537473]">{c.title}</p>
//                   <p className="mt-3 text-[#6a8a89] leading-relaxed">{c.text}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* MISIÓN / VISIÓN */}
//         <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#f7fbfb]">
//           <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
//             <div className="rounded-3xl bg-white border border-black/5 shadow-sm p-8">
//               <div className="inline-flex items-center gap-3">
//                 <div className="h-10 w-10 rounded-2xl bg-[#537473]/10 flex items-center justify-center">
//                   <Target className="w-5 h-5 text-[#537473]" />
//                 </div>
//                 <h3 className="text-xl font-semibold text-[#1f2f2e]">Nuestra Misión</h3>
//               </div>
//               <p className="mt-4 text-[#6a8a89] leading-relaxed">
//                 Brindar atención integral a personas mayores en situación de vulnerabilidad,
//                 ofreciendo un hogar donde encuentren{" "}
//                 <span className="font-semibold text-[#537473]">
//                   amor, respeto, cuidado médico y acompañamiento espiritual
//                 </span>
//                 , promoviendo su bienestar físico, emocional y social.
//               </p>
//             </div>

//             <div className="rounded-3xl bg-white border border-black/5 shadow-sm p-8">
//               <div className="inline-flex items-center gap-3">
//                 <div className="h-10 w-10 rounded-2xl bg-[#8AEAE5]/30 flex items-center justify-center">
//                   <Eye className="w-5 h-5 text-[#537473]" />
//                 </div>
//                 <h3 className="text-xl font-semibold text-[#1f2f2e]">Nuestra Visión</h3>
//               </div>
//               <p className="mt-4 text-[#6a8a89] leading-relaxed">
//                 Ser reconocidos como la institución líder en el cuidado de personas mayores
//                 en la región, siendo un{" "}
//                 <span className="font-semibold text-[#537473]">
//                   referente de amor, calidad y compromiso
//                 </span>
//                 , donde cada residente viva con dignidad sus años dorados.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* VALORES */}
//         <section className="py-20 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-6xl mx-auto">
//             <div className="max-w-2xl">
//               <p className="text-sm font-semibold text-[#537473]">Lo que nos define</p>
//               <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
//                 Nuestros valores
//               </h2>
//               <p className="mt-4 text-[#6a8a89] leading-relaxed">
//                 Los pilares que sostienen nuestro servir diario.
//               </p>
//             </div>

//             <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
//               {values.map((val, i) => (
//                 <div key={i} className="rounded-3xl border border-black/5 bg-white p-7 shadow-sm">
//                   <div className="flex items-start gap-4">
//                     <div className="mt-2 h-2.5 w-2.5 rounded-full bg-[#8AEAE5]" />
//                     <div>
//                       <h4 className="text-lg font-semibold text-[#1f2f2e]">{val.title}</h4>
//                       <p className="mt-2 text-[#6a8a89]">{val.desc}</p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* EQUIPO */}
//         <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#f7fbfb]">
//           <div className="max-w-6xl mx-auto">
//             <div className="max-w-2xl">
//               <p className="text-sm font-semibold text-[#537473]">Quiénes hacemos esto posible</p>
//               <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
//                 Nuestro equipo
//               </h2>
//               <p className="mt-4 text-[#6a8a89] leading-relaxed">
//                 Personas dedicadas que entregan su corazón cada día.
//               </p>
//             </div>

//             <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//               {team.map((member, i) => (
//                 <div key={i} className="rounded-3xl bg-white border border-black/5 shadow-sm p-6">
//                   <div className="h-10 w-10 rounded-2xl bg-[#8AEAE5]/20 flex items-center justify-center text-[#537473]">
//                     <Users className="w-5 h-5" />
//                   </div>
//                   <h4 className="mt-4 text-lg font-semibold text-[#1f2f2e]">{member.name}</h4>
//                   <p className="mt-1 text-sm text-[#6a8a89]">{member.role}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* CTA */}
//         <section className="py-20 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-6xl mx-auto">
//             <div className="rounded-3xl border border-black/5 bg-[#f7fbfb] p-10 md:p-12 text-center">
//               <h2 className="text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
//                 ¿Quieres ser parte de nuestra familia?
//               </h2>
//               <p className="mt-4 text-[#6a8a89] text-lg">
//                 Tu apoyo puede transformar la vida de una persona mayor.
//               </p>

//               <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
//                 <Link
//                   href="/apoyar"
//                   className="inline-flex items-center justify-center rounded-full bg-[#537473] text-white px-7 py-3 font-semibold hover:bg-[#3d5756] transition"
//                 >
//                   <Heart className="w-5 h-5 mr-2" />
//                   Conoce cómo ayudar
//                 </Link>

//                 <Link
//                   href="/instalaciones"
//                   className="inline-flex items-center justify-center rounded-full border border-[#537473]/30 text-[#537473] px-7 py-3 font-semibold hover:bg-white transition"
//                 >
//                   Ver instalaciones <ChevronRight className="w-5 h-5 ml-2" />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>

//       <Footer />
//     </>
//   );
// };

// export default Nosotros;

"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/header/page";
import Footer from "@/components/footer/page";
import { Heart, Target, Eye, Users, Calendar, ChevronRight } from "lucide-react";

const Nosotros = () => {
  const [visibleStats, setVisibleStats] = useState(false);
  const [counts, setCounts] = useState({
    years: 0,
    residents: 0,
    volunteers: 0,
  });

  // ✅ IMPORTANTE: Carpeta con espacio => usamos %20 en la ruta
  // Si renombraste como te sugerí:
  const img = useMemo(
    () => ({
      hero: "/quienes%20somos/hojas-1.jpg",
      hero2: "/quienes%20somos/hojas-2.jpg",
      hero3: "/quienes%20somos/hojas-3.jpg",
      residente: "/quienes%20somos/BB%20(2).png", // si tu archivo es BB (2).png
      // Las otras de tu captura:
      ii: "/quienes%20somos/II%20(2).png",
      hg: "/quienes%20somos/HG%20(1).png",
      ddd: "/quienes%20somos/DDD%20(1).png",
      a: "/quienes%20somos/a.png",
    }),
    []
  );

  const timeline = useMemo(
    () => [
      {
        year: "2006",
        date: "3 de noviembre",
        title: "Nace un sueño",
        desc: "Se constituye legalmente la Fundación Hojas de Otoño con el propósito de brindar un hogar digno a personas mayores.",
      },
      {
        year: "2008",
        date: "7 de diciembre",
        title: "Abrimos nuestras puertas",
        desc: "Inauguramos nuestras instalaciones en Caramanta, Antioquia, recibiendo a nuestros primeros residentes.",
      },
      {
        year: "2010",
        date: "Crecimiento",
        title: "Expandimos nuestra familia",
        desc: "Ampliamos capacidad y servicios para atender a más personas mayores necesitadas.",
      },
      {
        year: "2015",
        date: "Consolidación",
        title: "Referentes regionales",
        desc: "Nos convertimos en un modelo de atención integral para adultos mayores en la región.",
      },
      {
        year: "2020",
        date: "Resiliencia",
        title: "Superamos juntos",
        desc: "Enfrentamos desafíos globales protegiendo a nuestros residentes con amor y dedicación.",
      },
      {
        year: "2025",
        date: "Presente",
        title: "49 corazones",
        desc: "Hoy somos hogar de 49 personas mayores que encuentran aquí amor, dignidad y familia.",
      },
    ],
    []
  );

  const team = useMemo(
    () => [
      { name: "Equipo Médico", role: "Cuidado de salud 24/7" },
      { name: "Cuidadores", role: "Atención personalizada" },
      { name: "Voluntarios", role: "Amor y compañía" },
      { name: "Administración", role: "Gestión transparente" },
    ],
    []
  );

  const values = useMemo(
    () => [
      { title: "Amor", desc: "El motor de todo lo que hacemos" },
      { title: "Respeto", desc: "Por la dignidad de cada persona" },
      { title: "Compromiso", desc: "Con el bienestar de nuestros mayores" },
      { title: "Solidaridad", desc: "Unidos por una causa común" },
      { title: "Transparencia", desc: "En cada acción y recurso" },
      { title: "Fe", desc: "Guiados por el amor de Dios" },
    ],
    []
  );

  // Stats / animación
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisibleStats(true),
      { threshold: 0.35 }
    );
    const el = document.getElementById("stats-section");
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visibleStats) return;

    const targets = { years: 19, residents: 49, volunteers: 100 };
    const duration = 1200;
    const steps = 45;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts({
        years: Math.round(targets.years * progress),
        residents: Math.round(targets.residents * progress),
        volunteers: Math.round(targets.volunteers * progress),
      });
      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [visibleStats]);

  return (
    <>
      <Header />

      <div className="min-h-screen bg-white">
        {/* HERO (nostalgia, cálido) */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image src={img.hero} alt="Fundación Hojas de Otoño" fill priority className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-white/10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(138,234,229,0.18),transparent_40%),radial-gradient(circle_at_70%_40%,rgba(255,255,255,0.12),transparent_45%)]" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 md:pt-28 md:pb-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-white/90 text-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[#8AEAE5]" />
                Desde 2006 sirviendo con amor
              </div>

              <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight text-white">
                Nuestra Historia
              </h1>

              <p className="mt-5 text-base md:text-lg text-white/90 leading-relaxed">
                Hay historias que no se cuentan con fechas, sino con abrazos, miradas
                y esos silencios que dicen: “estás en casa”.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/apoyar"
                  className="inline-flex items-center justify-center rounded-full bg-white text-[#537473] px-6 py-3 font-semibold hover:bg-white/90 transition"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Únete a nosotros
                </Link>

                <a
                  href="#historia"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 text-white px-6 py-3 font-semibold hover:bg-white/10 transition"
                >
                  Conoce más <ChevronRight className="w-5 h-5 ml-2" />
                </a>
              </div>

              <p className="mt-8 text-sm text-white/75 leading-relaxed">
                En Hojas de Otoño, cada día busca devolver dignidad, compañía y calma.
                Aquí, los años pesan menos cuando hay amor alrededor.
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
        </section>

        {/* STATS (pocas, sin saturar) */}
        <section id="stats-section" className="-mt-10 relative z-20">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { value: counts.years, label: "Años acompañando vidas", suffix: "+", icon: Calendar },
                { value: counts.residents, label: "Personas que hoy llaman hogar", suffix: "", icon: Users },
                { value: counts.volunteers, label: "Manos que ayudan", suffix: "+", icon: Heart },
              ].map((stat, i) => (
                <div key={i} className="rounded-2xl bg-white border border-black/5 shadow-sm p-5 md:p-6">
                  <div className="flex items-center justify-between">
                    <stat.icon className="w-5 h-5 text-[#537473]" />
                    <span className="text-xs text-[#6a8a89]">Hojas de Otoño</span>
                  </div>
                  <div className="mt-4 text-3xl md:text-4xl font-semibold text-[#537473]">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="mt-1 text-sm text-[#6a8a89]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COLLAGE (más emoción y fotos) */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-[#537473]">Lo que se siente aquí</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                Un hogar hecho de pequeños momentos
              </h2>
              <p className="mt-4 text-[#6a8a89] leading-relaxed">
                Un café en la mañana, una conversación sin prisa, una canción antigua
                que trae recuerdos… Eso es Hojas de Otoño: un lugar donde el tiempo
                se vuelve más amable.
              </p>

              <div className="mt-6 space-y-3 text-[#1f2f2e]">
                <div className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[#8AEAE5]" />
                  <p className="text-sm md:text-base">Cuidamos el cuerpo, pero también el corazón.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[#8AEAE5]" />
                  <p className="text-sm md:text-base">Acompañamos la soledad con presencia y respeto.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[#8AEAE5]" />
                  <p className="text-sm md:text-base">Celebramos la vida… incluso en lo cotidiano.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-6 -left-6 h-20 w-20 rounded-3xl bg-[#8AEAE5]/25 blur-xl" />
              <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-3xl bg-[#537473]/15 blur-xl" />

              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 md:col-span-7 rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                  <Image src={img.hero2} alt="Momentos" width={1400} height={900} className="w-full h-72 md:h-80 object-cover" />
                </div>

                <div className="col-span-12 md:col-span-5 grid grid-rows-2 gap-4">
                  <div className="rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                    <Image src={img.hero3} alt="Actividades" width={1200} height={800} className="w-full h-36 md:h-38 object-cover" />
                  </div>
                  <div className="rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                    <Image src={img.hg} alt="Cuidado" width={1200} height={800} className="w-full h-36 md:h-38 object-cover" />
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4">
                <div className="rounded-2xl overflow-hidden border border-black/10 shadow-sm">
                  <Image src={img.ddd} alt="Recuerdo" width={800} height={800} className="w-full h-28 object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden border border-black/10 shadow-sm">
                  <Image src={img.ii} alt="Sonrisa" width={800} height={800} className="w-full h-28 object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden border border-black/10 shadow-sm">
                  <Image src={img.a} alt="Hogar" width={800} height={800} className="w-full h-28 object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section id="historia" className="py-18 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#537473]">Nuestra trayectoria</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                Una historia de amor y servicio
              </h2>
              <p className="mt-4 text-[#6a8a89] leading-relaxed">
                Cada año ha sido un capítulo escrito con cuidado, paciencia y una fe profunda
                en lo que significa acompañar.
              </p>
            </div>

            <div className="mt-12 relative">
              <div className="absolute left-3 top-0 bottom-0 w-px bg-black/10" />
              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <div key={i} className="relative pl-10">
                    <div className="absolute left-1 top-2 h-5 w-5 rounded-full bg-white border border-black/15 shadow-sm flex items-center justify-center">
                      <div className="h-2.5 w-2.5 rounded-full bg-[#8AEAE5]" />
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="text-sm font-semibold text-[#537473]">{item.year}</span>
                        <span className="text-xs text-[#6a8a89]">{item.date}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-semibold text-[#1f2f2e]">{item.title}</h3>
                      <p className="mt-2 text-[#6a8a89] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIO (con foto alegre) */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-gradient-to-br from-[#8AEAE5]/18 via-white to-white shadow-sm">
              <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#537473]/10 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#8AEAE5]/20 blur-2xl" />

              <div className="relative p-8 md:p-10">
                <div className="grid md:grid-cols-[170px_1fr] gap-6 md:gap-10 items-center">
                  <div className="flex justify-center md:justify-start">
                    <div className="relative h-40 w-40 md:h-44 md:w-44 rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                      <Image
                        src={img.residente}
                        alt="Residente de Hojas de Otoño"
                        fill
                        className="object-cover brightness-[1.12] contrast-[1.08] saturate-[1.18]"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#537473]">Una voz que nos inspira</p>
                    <h3 className="mt-2 text-2xl md:text-3xl font-semibold text-[#1f2f2e]">
                      “Aquí volví a sentir hogar”
                    </h3>

                    <blockquote className="mt-4 text-lg md:text-xl leading-relaxed text-[#1f2f2e]">
                      “Aquí encontré más que un hogar, encontré una familia que me hace sentir amado
                      y valorado cada día de mi vida.”
                    </blockquote>

                    <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-[#6a8a89]">
                      <span className="inline-flex items-center rounded-full bg-white/70 px-3 py-1 border border-black/5">
                        — Residente de Hojas de Otoño
                      </span>
                      <span className="inline-flex items-center rounded-full bg-white/70 px-3 py-1 border border-black/5">
                        Caramanta, Antioquia
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/apoyar"
                    className="inline-flex items-center justify-center rounded-full bg-[#537473] text-white px-7 py-3 font-semibold hover:bg-[#3d5756] transition"
                  >
                    <Heart className="w-5 h-5 mr-2" />
                    Quiero ayudar
                  </Link>
                  <Link
                    href="/instalaciones"
                    className="inline-flex items-center justify-center rounded-full border border-[#537473]/30 text-[#537473] px-7 py-3 font-semibold hover:bg-white transition"
                  >
                    Ver instalaciones <ChevronRight className="w-5 h-5 ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GALERÍA (solo tus fotos) */}
        <section className="py-18 px-4 sm:px-6 lg:px-8 bg-[#f7fbfb]">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#537473]">Recuerdos</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                Instantes que se quedan
              </h2>
              <p className="mt-4 text-[#6a8a89] leading-relaxed">
                Con pocas fotos también se puede contar mucho: lo importante es que se sienta real.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="col-span-2 rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                <Image src={img.hero} alt="Hojas de Otoño" width={1400} height={900} className="w-full h-52 md:h-64 object-cover" />
              </div>

              <div className="rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                <Image src={img.hero2} alt="Actividades" width={900} height={900} className="w-full h-52 md:h-64 object-cover" />
              </div>

              <div className="rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                <Image src={img.hero3} alt="Momentos" width={900} height={900} className="w-full h-52 md:h-64 object-cover" />
              </div>

              <div className="rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                <Image src={img.ddd} alt="Recuerdo" width={900} height={900} className="w-full h-44 md:h-52 object-cover" />
              </div>
              <div className="rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                <Image src={img.ii} alt="Sonrisa" width={900} height={900} className="w-full h-44 md:h-52 object-cover" />
              </div>
              <div className="col-span-2 rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                <Image src={img.hg} alt="Cuidado" width={1400} height={900} className="w-full h-44 md:h-52 object-cover" />
              </div>

              <div className="col-span-2 rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                <Image src={img.a} alt="Hogar" width={1400} height={900} className="w-full h-44 md:h-52 object-cover" />
              </div>
              <div className="col-span-2 rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                <Image src={img.residente} alt="Residente" width={1400} height={900} className="w-full h-44 md:h-52 object-cover brightness-[1.08] contrast-[1.06] saturate-[1.12]" />
              </div>
            </div>
          </div>
        </section>

        {/* MISIÓN / VISIÓN */}
        <section className="py-18 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-black/5 shadow-sm p-8">
              <div className="inline-flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-[#537473]/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#537473]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1f2f2e]">Nuestra Misión</h3>
              </div>
              <p className="mt-4 text-[#6a8a89] leading-relaxed">
                Brindar atención integral a personas mayores en situación de vulnerabilidad,
                ofreciendo un hogar donde encuentren{" "}
                <span className="font-semibold text-[#537473]">
                  amor, respeto, cuidado médico y acompañamiento espiritual
                </span>
                , promoviendo su bienestar físico, emocional y social.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-black/5 shadow-sm p-8">
              <div className="inline-flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-[#8AEAE5]/30 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-[#537473]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1f2f2e]">Nuestra Visión</h3>
              </div>
              <p className="mt-4 text-[#6a8a89] leading-relaxed">
                Ser reconocidos como la institución líder en el cuidado de personas mayores
                en la región, siendo un{" "}
                <span className="font-semibold text-[#537473]">
                  referente de amor, calidad y compromiso
                </span>
                , donde cada residente viva con dignidad sus años dorados.
              </p>
            </div>
          </div>
        </section>

        {/* VALORES */}
        <section className="py-18 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#537473]">Lo que nos define</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                Nuestros valores
              </h2>
              <p className="mt-4 text-[#6a8a89] leading-relaxed">
                Los pilares que sostienen nuestro servir diario.
              </p>
            </div>

            <div className="mt-10 grid md:grid-cols-2 gap-4">
              {values.map((val, i) => (
                <div key={i} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="mt-2 h-2.5 w-2.5 rounded-full bg-[#8AEAE5]" />
                    <div>
                      <h4 className="text-lg font-semibold text-[#1f2f2e]">{val.title}</h4>
                      <p className="mt-2 text-[#6a8a89]">{val.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EQUIPO */}
        <section className="py-18 px-4 sm:px-6 lg:px-8 bg-[#f7fbfb]">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#537473]">Quiénes hacemos esto posible</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                Nuestro equipo
              </h2>
              <p className="mt-4 text-[#6a8a89] leading-relaxed">
                Detrás de cada gesto de cuidado hay personas comprometidas con amor y respeto.
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {team.map((member, i) => (
                <div key={i} className="rounded-2xl bg-white border border-black/5 shadow-sm p-6">
                  <div className="h-10 w-10 rounded-xl bg-[#8AEAE5]/20 flex items-center justify-center text-[#537473]">
                    <Users className="w-5 h-5" />
                  </div>
                  <h4 className="mt-4 text-lg font-semibold text-[#1f2f2e]">{member.name}</h4>
                  <p className="mt-1 text-sm text-[#6a8a89]">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="rounded-3xl border border-black/5 bg-[#f7fbfb] p-10 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#1f2f2e]">
                ¿Quieres ser parte de nuestra familia?
              </h2>
              <p className="mt-4 text-[#6a8a89] text-lg">
                Tu apoyo puede transformar la vida de una persona mayor.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="/apoyar"
                  className="inline-flex items-center justify-center rounded-full bg-[#537473] text-white px-7 py-3 font-semibold hover:bg-[#3d5756] transition"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Conoce cómo ayudar
                </Link>

                <Link
                  href="/instalaciones"
                  className="inline-flex items-center justify-center rounded-full border border-[#537473]/30 text-[#537473] px-7 py-3 font-semibold hover:bg-white transition"
                >
                  Ver instalaciones <ChevronRight className="w-5 h-5 ml-2" />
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

export default Nosotros;
