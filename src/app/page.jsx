// "use client";

// import React, { useState, useEffect } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import Header from '@/components/header/page';
// import Footer from '@/components/footer/page';
// import { Heart, Users, Gift, Home, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

// const FundacionHome = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   const slides = [
//     {
//       title: "El amor es la respuesta para sus vidas",
//       subtitle: "Un hogar digno donde cada persona mayor encuentra calidez, respeto y compañía",
//       cta: "Conoce nuestra historia",
//       link: "/nosotros",
//       image: "/home/30.png",
//       position: "object-center"
//     },
//     {
//       title: "Nuestras Instalaciones",
//       subtitle: "Espacios diseñados con amor para el confort y bienestar de nuestros residentes",
//       cta: "Ver instalaciones",
//       link: "/instalaciones",
//       image: "/home/31.png",
//       position: "object-center"
//     },
//     {
//       title: "Formas de Vinculación",
//       subtitle: "Tu apoyo puede transformar vidas. Descubre cómo ser parte de esta familia",
//       cta: "Únete a nosotros",
//       link: "/apoyar",
//       image: "/home/32.png",
//       position: "object-[center_30%]"
//     }
//   ];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 7000);
//     return () => clearInterval(timer);
//   }, []);

//   const vinculacionCards = [
//     {
//       icon: <Heart className="w-12 h-12" />,
//       title: "Plan Padrino",
//       description: "Apadrina una persona mayor y cambia su vida con tu apoyo mensual de amor y solidaridad",
//       link: "/apoyar#plan-padrino",
//       color: "from-rose-500 to-pink-600"
//     },
//     {
//       icon: <Gift className="w-12 h-12" />,
//       title: "Donaciones",
//       description: "Donaciones en dinero o especie que transforman realidades y dan esperanza",
//       link: "/apoyar#donaciones",
//       color: "from-[#537473] to-[#3d5756]"
//     },
//     {
//       icon: <Users className="w-12 h-12" />,
//       title: "Voluntariado",
//       description: "Comparte tu tiempo y talento con nuestros residentes, ellos tienen mucho que enseñarte",
//       link: "/apoyar#voluntariado",
//       color: "from-emerald-500 to-teal-600"
//     },
//     {
//       icon: <Home className="w-12 h-12" />,
//       title: "Campaña Alimentos",
//       description: "Ayuda con alimentos de la canasta familiar para el bienestar de nuestros mayores",
//       link: "/apoyar#alimentos",
//       color: "from-[#8AEAE5] to-[#5cd4ce]"
//     }
//   ];

//   const servicios = [
//     { 
//       title: "Alojamiento Digno", 
//       desc: "Habitaciones cómodas y seguras",
//       icon: "🏠"
//     },
//     { 
//       title: "Atención Médica", 
//       desc: "Cuidado permanente de enfermería",
//       icon: "⚕️"
//     },
//     { 
//       title: "Alimentación", 
//       desc: "4 minutas supervisadas por nutricionista",
//       icon: "🍽️"
//     },
//     { 
//       title: "Actividades", 
//       desc: "Recreación y sano esparcimiento",
//       icon: "🎨"
//     },
//     { 
//       title: "Apoyo Espiritual", 
//       desc: "Capilla y acompañamiento religioso",
//       icon: "⛪"
//     },
//     { 
//       title: "Cuidado Paliativo", 
//       desc: "Atención en momentos finales",
//       icon: "💝"
//     }
//   ];

//   const aliados = [
//     { name: "Fundación Saciar", url: "https://saciar.org.co/" },
//     { name: "Fundarias", url: "https://fundarias.com/" },
//     { name: "Tanques y Camiones", url: "https://tanquesycamiones.com/" }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
//       <Header transparent={true} />

//       {/* Hero Slider */}
//       <section className="relative h-screen overflow-hidden">
//         {slides.map((slide, index) => (
//           <div
//             key={index}
//             className={`absolute inset-0 transition-all duration-[2000ms] ease-in-out ${
//               index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
//             }`}
//           >
//             <div className="absolute inset-0 bg-gradient-to-br from-[#537473]/70 via-[#537473]/40 to-transparent z-10" />
            
//             <Image 
//               src={slide.image} 
//               alt={slide.title}
//               fill
//               className={`object-cover ${slide.position}`}
//               priority={index === 0}
//               quality={90}
//               sizes="100vw"
//             />
            
//             <div className="absolute inset-0 z-20 flex items-center">
//               <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
//                 <div className={`max-w-2xl transition-all duration-1000 delay-300 ${
//                   index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
//                 }`}>
//                   <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
//                     {slide.title}
//                   </h2>
                  
//                   <p className="text-lg md:text-xl text-white/95 mb-8 leading-relaxed drop-shadow-xl">
//                     {slide.subtitle}
//                   </p>
                  
//                   <div className="flex flex-col sm:flex-row gap-4 min-h-[72px]">
//                     <Link 
//                       href={slide.link} 
//                       className="inline-flex items-center justify-center bg-white/95 backdrop-blur-sm text-[#537473] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#8AEAE5] hover:text-white transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl"
//                     >
//                       {slide.cta}
//                       <ArrowRight className="w-5 h-5 ml-2" />
//                     </Link>
                    
//                     <Link 
//                       href="/apoyar" 
//                       className="inline-flex items-center justify-center bg-[#8AEAE5]/90 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#8AEAE5] transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl"
//                     >
//                       <Heart className="w-5 h-5 mr-2" />
//                       Apóyanos
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}

//         {/* Indicadores del Slider */}
//         <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
//           {slides.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentSlide(index)}
//               className={`transition-all duration-500 rounded-full ${
//                 index === currentSlide 
//                   ? 'bg-[#8AEAE5] w-10 h-2.5 shadow-lg' 
//                   : 'bg-white/60 hover:bg-white/90 w-2.5 h-2.5'
//               }`}
//               aria-label={`Ir a slide ${index + 1}`}
//             />
//           ))}
//         </div>
//       </section>

//       {/* Formas de Vinculación */}
//       <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#f0f9ff] relative overflow-hidden">
//         <div className="absolute top-0 left-0 w-64 h-64 bg-[#8AEAE5]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
//         <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#537473]/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        
//         <div className="max-w-7xl mx-auto relative z-10">
//           <div className="text-center mb-16">
//             <div className="inline-flex items-center justify-center mb-6">
//               <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#8AEAE5]" />
//               <span className="px-4 text-[#8AEAE5] font-bold text-lg tracking-wide uppercase">
//                 Únete a nuestra causa
//               </span>
//               <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#8AEAE5]" />
//             </div>
            
//             <h2 className="text-5xl md:text-6xl font-bold mb-6">
//               <span className="bg-gradient-to-r from-[#537473] via-[#3d5756] to-[#537473] bg-clip-text text-transparent">
//                 ¡Ayúdanos a Ayudar!
//               </span>
//             </h2>
            
//             <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-4">
//               Tu generosidad transforma vidas y devuelve sonrisas
//             </p>
            
//             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//               Con muy poco de tu parte, haces mucho por ellos. Descubre cómo ser parte de esta hermosa familia
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {vinculacionCards.map((card, index) => (
//               <div
//                 key={index}
//                 className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-3"
//               >
//                 <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
//                 <div className="p-8">
//                   <div className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${card.color} text-white mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
//                     {card.icon}
//                   </div>
                  
//                   <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-[#537473] transition-colors">
//                     {card.title}
//                   </h3>
                  
//                   <p className="text-gray-600 mb-6 leading-relaxed">
//                     {card.description}
//                   </p>
                  
//                   <Link
//                     href={card.link}
//                     className="inline-flex items-center text-[#537473] font-semibold hover:text-[#8AEAE5] transition-colors group"
//                   >
//                     Más información
//                     <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" />
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Galería de Momentos Felices */}
//       <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 via-orange-50/30 to-amber-100/50">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16">
//             <span className="text-[#8AEAE5] font-semibold text-lg mb-2 block">
//               Momentos que nos inspiran
//             </span>
//             <h2 className="text-4xl md:text-5xl font-bold text-[#537473] mb-6">
//               La Alegría de Nuestros Residentes
//             </h2>
//             <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
//               Cada sonrisa cuenta una historia, cada abrazo es un motivo para seguir adelante
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {/* Imagen 1 - Actividades Recreativas */}
//             <div className="relative h-80 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
//               <div className="absolute inset-0 bg-gradient-to-t from-[#537473]/80 to-transparent z-10" />
//               <Image 
//                 src="/home/recreativas.png"
//                 alt="Actividades recreativas en la fundación"
//                 fill
//                 className="object-cover group-hover:scale-110 transition-transform duration-500"
//                 sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
//               />
//               <div className="absolute bottom-6 left-6 right-6 z-20 text-white">
//                 <p className="font-bold text-xl">Actividades Recreativas</p>
//                 <p className="text-sm opacity-90">Compartiendo momentos especiales</p>
//               </div>
//             </div>

//             {/* Imagen 2 - Celebraciones Especiales */}
//             <div className="relative h-80 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
//               <div className="absolute inset-0 bg-gradient-to-t from-[#537473]/80 to-transparent z-10" />
//               <Image 
//                 src="/home/celebraciones-especiales.png"
//                 alt="Celebraciones en familia"
//                 fill
//                 className="object-cover group-hover:scale-110 transition-transform duration-500"
//                 sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
//               />
//               <div className="absolute bottom-6 left-6 right-6 z-20 text-white">
//                 <p className="font-bold text-xl">Celebraciones Especiales</p>
//                 <p className="text-sm opacity-90">Unidos como una gran familia</p>
//               </div>
//             </div>

//             {/* Imagen 3 - Atención Personalizada */}
//             <div className="relative h-80 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
//               <div className="absolute inset-0 bg-gradient-to-t from-[#537473]/80 to-transparent z-10" />
//               <Image 
//                 src="/home/atencion.png"
//                 alt="Atención y cuidado personalizado"
//                 fill
//                 className="object-cover group-hover:scale-110 transition-transform duration-500"
//                 sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
//               />
//               <div className="absolute bottom-6 left-6 right-6 z-20 text-white">
//                 <p className="font-bold text-xl">Atención Personalizada</p>
//                 <p className="text-sm opacity-90">Con amor y dedicación</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Servicios que Ofrecemos */}
//       <section className="py-24 bg-gradient-to-br from-[#537473] to-[#3d5756] text-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl md:text-5xl font-bold mb-6">
//               Servicios que Ofrecemos
//             </h2>
//             <p className="text-xl text-white/90 max-w-3xl mx-auto">
//               Creamos un entorno seguro, cómodo y alegre, promoviendo calidad de vida y bienestar integral
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {servicios.map((servicio, index) => (
//               <div
//                 key={index}
//                 className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/20"
//               >
//                 <div className="text-4xl mb-4">{servicio.icon}</div>
//                 <h3 className="text-xl font-bold mb-2">{servicio.title}</h3>
//                 <p className="text-white/80">{servicio.desc}</p>
//               </div>
//             ))}
//           </div>

//           <div className="text-center mt-12">
//             <Link 
//               href="/servicios" 
//               className="inline-flex items-center bg-[#8AEAE5] text-[#537473] px-8 py-4 rounded-full font-semibold text-lg hover:bg-white transition-all transform hover:scale-105 shadow-xl"
//             >
//               Ver todos los servicios
//               <ArrowRight className="w-5 h-5 ml-2" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Trayectoria */}
//       <section className="py-24 bg-gradient-to-br from-[#8AEAE5]/20 to-[#537473]/10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl md:text-5xl font-bold text-[#537473] mb-4">
//               Nuestra Trayectoria
//             </h2>
//             <p className="text-xl text-gray-600">
//               Años de servicio y dedicación al cuidado de nuestras personas mayores
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8 text-center">
//             <div className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
//               <div className="text-6xl font-bold text-[#537473] mb-3">2006</div>
//               <div className="text-xl font-semibold text-gray-700 mb-2">Fecha de Constitución</div>
//               <div className="text-gray-500">3 de noviembre</div>
//               <div className="mt-4 h-1 w-20 bg-[#8AEAE5] mx-auto rounded-full"></div>
//             </div>
            
//             <div className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
//               <div className="text-6xl font-bold text-[#537473] mb-3">2008</div>
//               <div className="text-xl font-semibold text-gray-700 mb-2">Inauguración</div>
//               <div className="text-gray-500">7 de diciembre</div>
//               <div className="mt-4 h-1 w-20 bg-[#8AEAE5] mx-auto rounded-full"></div>
//             </div>
            
//             <div className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
//               <div className="text-6xl font-bold text-[#537473] mb-3">49</div>
//               <div className="text-xl font-semibold text-gray-700 mb-2">Personas Mayores</div>
//               <div className="text-gray-500">Capacidad actual 2025</div>
//               <div className="mt-4 h-1 w-20 bg-[#8AEAE5] mx-auto rounded-full"></div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* El Yarumo */}
//       <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid md:grid-cols-2 gap-16 items-center">
//             <div className="order-2 md:order-1">
//               <span className="text-[#8AEAE5] font-semibold text-lg mb-4 block">
//                 Nuestra Filosofía
//               </span>
//               <h2 className="text-4xl md:text-5xl font-bold text-[#537473] mb-6">
//                 ¿Por qué un Yarumo?
//               </h2>
//               <p className="text-lg text-gray-600 mb-8 leading-relaxed">
//                 El yarumo es la manifestación de nuestra imagen corporativa porque representa la fortaleza, sabiduría y generosidad de nuestras personas mayores.
//               </p>
//               <div className="space-y-6">
//                 <div className="flex items-start space-x-4 bg-[#8AEAE5]/10 p-4 rounded-xl">
//                   <div className="w-3 h-3 bg-[#537473] rounded-full mt-2 flex-shrink-0" />
//                   <div>
//                     <p className="font-bold text-[#537473] mb-1">Fuerza en la madurez</p>
//                     <p className="text-gray-600">Como el yarumo, nuestros mayores son robustos y resilientes</p>
//                   </div>
//                 </div>
//                 <div className="flex items-start space-x-4 bg-[#8AEAE5]/10 p-4 rounded-xl">
//                   <div className="w-3 h-3 bg-[#537473] rounded-full mt-2 flex-shrink-0" />
//                   <div>
//                     <p className="font-bold text-[#537473] mb-1">Sabiduría en cada hoja</p>
//                     <p className="text-gray-600">Cada experiencia es un tesoro de conocimiento</p>
//                   </div>
//                 </div>
//                 <div className="flex items-start space-x-4 bg-[#8AEAE5]/10 p-4 rounded-xl">
//                   <div className="w-3 h-3 bg-[#537473] rounded-full mt-2 flex-shrink-0" />
//                   <div>
//                     <p className="font-bold text-[#537473] mb-1">Generosidad con la vida</p>
//                     <p className="text-gray-600">Protegen y nutren a quienes los rodean</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             <div className="relative order-1 md:order-2">
//               <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4]">
//                 <Image 
//                   src="/home/yarumo.png"
//                   alt="Yarumo - Símbolo de la fundación"
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 50vw"
//                 />
//               </div>
//               <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#537473] to-[#3d5756] text-white p-6 rounded-2xl shadow-2xl max-w-sm hidden md:block">
//                 <p className="italic leading-relaxed">
//                   "Valorar su resiliencia y su importancia como pilares de vida"
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Aliados */}
//       <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-bold text-[#537473] mb-3">
//               Nuestros Aliados
//             </h2>
//             <p className="text-gray-600 text-lg">Ellos acompañan nuestro servir con amor y compromiso</p>
//           </div>
          
//           <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
//             {aliados.map((aliado, i) => (
//               <a
//                 key={i}
//                 href={aliado.url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="bg-white px-8 py-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 border-2 border-transparent hover:border-[#8AEAE5]"
//               >
//                 <span className="text-lg font-bold text-[#537473]">{aliado.name}</span>
//               </a>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Final */}
//       <section className="py-24 bg-gradient-to-br from-[#537473] via-[#3d5756] to-[#537473] text-white relative overflow-hidden">
//         <div className="absolute top-0 left-0 w-96 h-96 bg-[#8AEAE5]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
//         <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8AEAE5]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
//           <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse" />
//           <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-white/5 rounded-full blur-2xl animate-pulse" />
//         </div>
        
//         <div className="max-w-6xl mx-auto px-4 relative z-10">
//           <div className="text-center mb-12">
//             <Heart className="w-24 h-24 mx-auto mb-8 text-[#8AEAE5] animate-pulse drop-shadow-2xl" />
//             <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight drop-shadow-xl">
//               ¡Tu Apoyo lo Cambia Todo!
//             </h2>
//           </div>
          
//           {/* Grid de impacto */}
//           <div className="grid md:grid-cols-3 gap-8 mb-12">
//             <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center border-2 border-white/20 hover:bg-white/15 hover:border-[#8AEAE5]/50 transition-all transform hover:scale-105">
//               <div className="text-5xl font-bold mb-2 text-[#8AEAE5]">49</div>
//               <p className="text-lg font-semibold mb-2">Vidas Transformadas</p>
//               <p className="text-sm opacity-90">Residentes que dependen de tu generosidad</p>
//             </div>
            
//             <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center border-2 border-white/20 hover:bg-white/15 hover:border-[#8AEAE5]/50 transition-all transform hover:scale-105">
//               <div className="text-5xl font-bold mb-2 text-[#8AEAE5]">24/7</div>
//               <p className="text-lg font-semibold mb-2">Cuidado Continuo</p>
//               <p className="text-sm opacity-90">Atención permanente con amor y profesionalismo</p>
//             </div>
            
//             <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center border-2 border-white/20 hover:bg-white/15 hover:border-[#8AEAE5]/50 transition-all transform hover:scale-105">
//               <div className="text-5xl font-bold mb-2 text-[#8AEAE5]">17+</div>
//               <p className="text-lg font-semibold mb-2">Años de Servicio</p>
//               <p className="text-sm opacity-90">Experiencia brindando amor y dignidad</p>
//             </div>
//           </div>

//           <div className="text-center mb-12">
//             <p className="text-2xl md:text-3xl mb-6 font-bold">
//               Fundación Hojas de Otoño
//             </p>
//             <p className="text-xl mb-4 leading-relaxed max-w-3xl mx-auto opacity-95">
//               Un hogar que transforma vidas gracias a tu generosidad. Cada contribución, sin importar su tamaño, hace una diferencia inmensa
//             </p>
//           </div>
          
//           <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
//             <Link 
//               href="/apoyar" 
//               className="group inline-flex items-center justify-center bg-[#8AEAE5] text-[#537473] px-14 py-6 rounded-full font-bold text-xl hover:bg-white transition-all transform hover:scale-110 shadow-2xl hover:shadow-[#8AEAE5]/50"
//             >
//               <Heart className="w-7 h-7 mr-3 group-hover:scale-125 transition-transform" />
//               Quiero Ayudar Ahora
//             </Link>
//             <Link 
//               href="/nosotros" 
//               className="group inline-flex items-center justify-center border-3 border-white/80 text-white px-14 py-6 rounded-full font-bold text-xl hover:bg-white hover:text-[#537473] transition-all transform hover:scale-110 backdrop-blur-lg bg-white/5"
//             >
//               Conoce Nuestra Historia
//               <ArrowRight className="w-7 h-7 ml-3 group-hover:translate-x-2 transition-transform" />
//             </Link>
//           </div>

//           {/* Testimonio visual */}
//           <div className="max-w-3xl mx-auto">
//             <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border-2 border-white/20">
//               <p className="text-2xl italic mb-4 leading-relaxed">
//                 "Cada día es una oportunidad para devolver sonrisas y dignidad a quienes dedicaron su vida a construir nuestra sociedad"
//               </p>
//               <p className="text-lg font-semibold text-[#8AEAE5]">— El equipo de Hojas de Otoño</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default FundacionHome;

"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/header/page';
import Footer from '@/components/footer/page';
import { Heart, Users, Gift, Home, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

const FundacionHome = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "El amor es la respuesta para sus vidas",
      subtitle: "Un hogar digno donde cada persona mayor encuentra calidez, respeto y compañía",
      cta: "Conoce nuestra historia",
      link: "/nosotros",
      image: "/home/30.png",
      position: "object-center"
    },
    {
      title: "Nuestras Instalaciones",
      subtitle: "Espacios diseñados con amor para el confort y bienestar de nuestros residentes",
      cta: "Ver instalaciones",
      link: "/instalaciones",
      image: "/home/31.png",
      position: "object-center"
    },
    {
      title: "Formas de Vinculación",
      subtitle: "Tu apoyo puede transformar vidas. Descubre cómo ser parte de esta familia",
      cta: "Únete a nosotros",
      link: "/apoyar",
      image: "/home/32.png",
      position: "object-[center_30%]"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const vinculacionCards = [
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Plan Padrino",
      description: "Apadrina una persona mayor y cambia su vida con tu apoyo mensual de amor y solidaridad",
      link: "/apoyar#plan-padrino",
      color: "from-rose-500 to-pink-600"
    },
    {
      icon: <Gift className="w-12 h-12" />,
      title: "Donaciones",
      description: "Donaciones en dinero o especie que transforman realidades y dan esperanza",
      link: "/apoyar#donaciones",
      color: "from-[#537473] to-[#3d5756]"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Voluntariado",
      description: "Comparte tu tiempo y talento con nuestros residentes, ellos tienen mucho que enseñarte",
      link: "/apoyar#voluntariado",
      color: "from-emerald-500 to-teal-600"
    },
    {
      icon: <Home className="w-12 h-12" />,
      title: "Campaña Alimentos",
      description: "Ayuda con alimentos de la canasta familiar para el bienestar de nuestros mayores",
      link: "/apoyar#alimentos",
      color: "from-[#8AEAE5] to-[#5cd4ce]"
    }
  ];

  const servicios = [
    { 
      title: "Alojamiento Digno", 
      desc: "Habitaciones cómodas y seguras",
      icon: "🏠"
    },
    { 
      title: "Atención Médica", 
      desc: "Cuidado permanente de enfermería",
      icon: "⚕️"
    },
    { 
      title: "Alimentación", 
      desc: "4 minutas supervisadas por nutricionista",
      icon: "🍽️"
    },
    { 
      title: "Actividades", 
      desc: "Recreación y sano esparcimiento",
      icon: "🎨"
    },
    { 
      title: "Apoyo Espiritual", 
      desc: "Capilla y acompañamiento religioso",
      icon: "⛪"
    },
    { 
      title: "Cuidado Paliativo", 
      desc: "Atención en momentos finales",
      icon: "💝"
    }
  ];

  const aliados = [
    { name: "Fundación Saciar", url: "https://saciar.org.co/" },
    { name: "Fundarias", url: "https://fundarias.com/" },
    { name: "Tanques y Camiones", url: "https://tanquesycamiones.com/" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <Header transparent={true} />

      {/* Hero Slider */}
      <section className="relative h-screen overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-[2000ms] ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#537473]/70 via-[#537473]/40 to-transparent z-10" />
            
            <Image 
              src={slide.image} 
              alt={slide.title}
              fill
              className={`object-cover ${slide.position}`}
              priority={index === 0}
              quality={90}
              sizes="100vw"
            />
            
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className={`max-w-2xl transition-all duration-1000 delay-300 ${
                  index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
                    {slide.title}
                  </h2>
                  
                  <p className="text-lg md:text-xl text-white/95 mb-8 leading-relaxed drop-shadow-xl">
                    {slide.subtitle}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 min-h-[72px]">
                    <Link 
                      href={slide.link} 
                      className="inline-flex items-center justify-center bg-white/95 backdrop-blur-sm text-[#537473] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#8AEAE5] hover:text-white transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl"
                    >
                      {slide.cta}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                    
                    <Link 
                      href="/apoyar" 
                      className="inline-flex items-center justify-center bg-[#8AEAE5]/90 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#8AEAE5] transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl"
                    >
                      <Heart className="w-5 h-5 mr-2" />
                      Apóyanos
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Indicadores del Slider */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-500 rounded-full ${
                index === currentSlide 
                  ? 'bg-[#8AEAE5] w-10 h-2.5 shadow-lg' 
                  : 'bg-white/60 hover:bg-white/90 w-2.5 h-2.5'
              }`}
              aria-label={`Ir a slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Formas de Vinculación */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#f0f9ff] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#8AEAE5]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#537473]/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#8AEAE5]" />
              <span className="px-4 text-[#8AEAE5] font-bold text-lg tracking-wide uppercase">
                Únete a nuestra causa
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#8AEAE5]" />
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#537473] via-[#3d5756] to-[#537473] bg-clip-text text-transparent">
                ¡Ayúdanos a Ayudar!
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-4">
              Tu generosidad transforma vidas y devuelve sonrisas
            </p>
            
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Con muy poco de tu parte, haces mucho por ellos. Descubre cómo ser parte de esta hermosa familia
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {vinculacionCards.map((card, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-3"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                <div className="p-8">
                  <div className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${card.color} text-white mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    {card.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-[#537473] transition-colors">
                    {card.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {card.description}
                  </p>
                  
                  <Link
                    href={card.link}
                    className="inline-flex items-center text-[#537473] font-semibold hover:text-[#8AEAE5] transition-colors group"
                  >
                    Más información
                    <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galería de Momentos Felices */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#8AEAE5] font-semibold text-lg mb-2 block">
              Momentos que nos inspiran
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#537473] mb-6">
              La Alegría de Nuestros Residentes
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Cada sonrisa cuenta una historia, cada abrazo es un motivo para seguir adelante
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Imagen 1 - Actividades Recreativas */}
            <div className="relative h-80 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
              <div className="absolute inset-0 bg-gradient-to-t from-[#537473]/80 to-transparent z-10" />
              <Image 
                src="/home/recreativas.png"
                alt="Actividades recreativas en la fundación"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 text-white">
                <p className="font-bold text-xl">Actividades Recreativas</p>
                <p className="text-sm opacity-90">Compartiendo momentos especiales</p>
              </div>
            </div>

            {/* Imagen 2 - Celebraciones Especiales */}
            <div className="relative h-80 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
              <div className="absolute inset-0 bg-gradient-to-t from-[#537473]/80 to-transparent z-10" />
              <Image 
                src="/home/celebraciones-especiales.png"
                alt="Celebraciones en familia"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 text-white">
                <p className="font-bold text-xl">Celebraciones Especiales</p>
                <p className="text-sm opacity-90">Unidos como una gran familia</p>
              </div>
            </div>

            {/* Imagen 3 - Atención Personalizada */}
            <div className="relative h-80 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
              <div className="absolute inset-0 bg-gradient-to-t from-[#537473]/80 to-transparent z-10" />
              <Image 
                src="/home/atencion.png"
                alt="Atención y cuidado personalizado"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 text-white">
                <p className="font-bold text-xl">Atención Personalizada</p>
                <p className="text-sm opacity-90">Con amor y dedicación</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios que Ofrecemos */}
      <section className="py-24 bg-gradient-to-br from-[#537473] to-[#3d5756] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Servicios que Ofrecemos
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Creamos un entorno seguro, cómodo y alegre, promoviendo calidad de vida y bienestar integral
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicios.map((servicio, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                <div className="text-4xl mb-4">{servicio.icon}</div>
                <h3 className="text-xl font-bold mb-2">{servicio.title}</h3>
                <p className="text-white/80">{servicio.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/servicios" 
              className="inline-flex items-center bg-[#8AEAE5] text-[#537473] px-8 py-4 rounded-full font-semibold text-lg hover:bg-white transition-all transform hover:scale-105 shadow-xl"
            >
              Ver todos los servicios
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trayectoria */}
      <section className="py-24 bg-gradient-to-br from-[#8AEAE5]/20 to-[#537473]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#537473] mb-4">
              Nuestra Trayectoria
            </h2>
            <p className="text-xl text-gray-600">
              Años de servicio y dedicación al cuidado de nuestras personas mayores
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-6xl font-bold text-[#537473] mb-3">2006</div>
              <div className="text-xl font-semibold text-gray-700 mb-2">Fecha de Constitución</div>
              <div className="text-gray-500">3 de noviembre</div>
              <div className="mt-4 h-1 w-20 bg-[#8AEAE5] mx-auto rounded-full"></div>
            </div>
            
            <div className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-6xl font-bold text-[#537473] mb-3">2008</div>
              <div className="text-xl font-semibold text-gray-700 mb-2">Inauguración</div>
              <div className="text-gray-500">7 de diciembre</div>
              <div className="mt-4 h-1 w-20 bg-[#8AEAE5] mx-auto rounded-full"></div>
            </div>
            
            <div className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-6xl font-bold text-[#537473] mb-3">49</div>
              <div className="text-xl font-semibold text-gray-700 mb-2">Personas Mayores</div>
              <div className="text-gray-500">Capacidad actual 2025</div>
              <div className="mt-4 h-1 w-20 bg-[#8AEAE5] mx-auto rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* El Yarumo */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <span className="text-[#8AEAE5] font-semibold text-lg mb-4 block">
                Nuestra Filosofía
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#537473] mb-6">
                ¿Por qué un Yarumo?
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                El yarumo es la manifestación de nuestra imagen corporativa porque representa la fortaleza, sabiduría y generosidad de nuestras personas mayores.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 bg-[#8AEAE5]/10 p-4 rounded-xl">
                  <div className="w-3 h-3 bg-[#537473] rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-[#537473] mb-1">Fuerza en la madurez</p>
                    <p className="text-gray-600">Como el yarumo, nuestros mayores son robustos y resilientes</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 bg-[#8AEAE5]/10 p-4 rounded-xl">
                  <div className="w-3 h-3 bg-[#537473] rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-[#537473] mb-1">Sabiduría en cada hoja</p>
                    <p className="text-gray-600">Cada experiencia es un tesoro de conocimiento</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 bg-[#8AEAE5]/10 p-4 rounded-xl">
                  <div className="w-3 h-3 bg-[#537473] rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-[#537473] mb-1">Generosidad con la vida</p>
                    <p className="text-gray-600">Protegen y nutren a quienes los rodean</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative order-1 md:order-2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4]">
                <Image 
                  src="/home/yarumo.png"
                  alt="Yarumo - Símbolo de la fundación"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#537473] to-[#3d5756] text-white p-6 rounded-2xl shadow-2xl max-w-sm hidden md:block">
                <p className="italic leading-relaxed">
                  "Valorar su resiliencia y su importancia como pilares de vida"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-gradient-to-br from-[#537473] via-[#3d5756] to-[#537473] text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#8AEAE5]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8AEAE5]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-white/5 rounded-full blur-2xl animate-pulse" />
        </div>
        
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <Heart className="w-24 h-24 mx-auto mb-8 text-[#8AEAE5] animate-pulse drop-shadow-2xl" />
            <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight drop-shadow-xl">
              ¡Tu Apoyo lo Cambia Todo!
            </h2>
          </div>
          
          {/* Grid de impacto */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center border-2 border-white/20 hover:bg-white/15 hover:border-[#8AEAE5]/50 transition-all transform hover:scale-105">
              <div className="text-5xl font-bold mb-2 text-[#8AEAE5]">49</div>
              <p className="text-lg font-semibold mb-2">Vidas Transformadas</p>
              <p className="text-sm opacity-90">Residentes que dependen de tu generosidad</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center border-2 border-white/20 hover:bg-white/15 hover:border-[#8AEAE5]/50 transition-all transform hover:scale-105">
              <div className="text-5xl font-bold mb-2 text-[#8AEAE5]">24/7</div>
              <p className="text-lg font-semibold mb-2">Cuidado Continuo</p>
              <p className="text-sm opacity-90">Atención permanente con amor y profesionalismo</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center border-2 border-white/20 hover:bg-white/15 hover:border-[#8AEAE5]/50 transition-all transform hover:scale-105">
              <div className="text-5xl font-bold mb-2 text-[#8AEAE5]">17+</div>
              <p className="text-lg font-semibold mb-2">Años de Servicio</p>
              <p className="text-sm opacity-90">Experiencia brindando amor y dignidad</p>
            </div>
          </div>

          <div className="text-center mb-12">
            <p className="text-2xl md:text-3xl mb-6 font-bold">
              Fundación Hojas de Otoño
            </p>
            <p className="text-xl mb-4 leading-relaxed max-w-3xl mx-auto opacity-95">
              Un hogar que transforma vidas gracias a tu generosidad. Cada contribución, sin importar su tamaño, hace una diferencia inmensa
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Link 
              href="/apoyar" 
              className="group inline-flex items-center justify-center bg-[#8AEAE5] text-[#537473] px-14 py-6 rounded-full font-bold text-xl hover:bg-white transition-all transform hover:scale-110 shadow-2xl hover:shadow-[#8AEAE5]/50"
            >
              <Heart className="w-7 h-7 mr-3 group-hover:scale-125 transition-transform" />
              Quiero Ayudar Ahora
            </Link>
            <Link 
              href="/nosotros" 
              className="group inline-flex items-center justify-center border-3 border-white/80 text-white px-14 py-6 rounded-full font-bold text-xl hover:bg-white hover:text-[#537473] transition-all transform hover:scale-110 backdrop-blur-lg bg-white/5"
            >
              Conoce Nuestra Historia
              <ArrowRight className="w-7 h-7 ml-3 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          {/* Testimonio visual */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border-2 border-white/20">
              <p className="text-2xl italic mb-4 leading-relaxed">
                "Cada día es una oportunidad para devolver sonrisas y dignidad a quienes dedicaron su vida a construir nuestra sociedad"
              </p>
              <p className="text-lg font-semibold text-[#8AEAE5]">— El equipo de Hojas de Otoño</p>
            </div>
          </div>
        </div>
      </section>

      {/* Aliados */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#537473] mb-3">
              Nuestros Aliados
            </h2>
            <p className="text-gray-600 text-lg">Ellos acompañan nuestro servir con amor y compromiso</p>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {aliados.map((aliado, i) => (
              <a
                key={i}
                href={aliado.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white px-8 py-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 border-2 border-transparent hover:border-[#8AEAE5]"
              >
                <span className="text-lg font-bold text-[#537473]">{aliado.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FundacionHome;