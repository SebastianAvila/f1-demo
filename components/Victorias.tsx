"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VanillaTilt from "vanilla-tilt";

gsap.registerPlugin(ScrollTrigger);

const victorias = [
  {
    gp: "GP de Sakhir",
    año: "2020",
    equipo: "Racing Point",
    color: "#FF80C7",
    descripcion:
      "Remontó desde la última posición tras un incidente en la primera vuelta.",
    foto: "/wins/sakhir.jpg",
    numero: "01",
  },
  {
    gp: "GP de Azerbaiyán",
    año: "2021",
    equipo: "Red Bull Racing",
    color: "#e10600",
    descripcion:
      "Su primera victoria vistiendo los colores de Red Bull en Bakú.",
    foto: "/wins/baku2021.jpg",
    numero: "02",
  },
  {
    gp: "GP de Mónaco",
    año: "2022",
    equipo: "Red Bull Racing",
    color: "#e10600",
    descripcion: "Triunfo en el Principado bajo condiciones de lluvia.",
    foto: "/wins/monaco.jpg",
    numero: "03",
  },
  {
    gp: "GP de Singapur",
    año: "2022",
    equipo: "Red Bull Racing",
    color: "#e10600",
    descripcion:
      "Victoria magistral en Marina Bay liderando de principio a fin.",
    foto: "/wins/singapur.jpg",
    numero: "04",
  },
  {
    gp: "GP de Arabia Saudita",
    año: "2023",
    equipo: "Red Bull Racing",
    color: "#e10600",
    descripcion: "Dominio total en el circuito rápido de Yeda.",
    foto: "/wins/arabia.jpg",
    numero: "05",
  },
  {
    gp: "GP de Azerbaiyán",
    año: "2023",
    equipo: "Red Bull Racing",
    color: "#e10600",
    descripcion: 'Segundo triunfo en Bakú. El "Rey de las calles".',
    foto: "/wins/baku2023.jpg",
    numero: "06",
  },
];

// Componente individual con su propio ref para vanilla-tilt
function VictoriaCard({ v, i }: { v: (typeof victorias)[0]; i: number }) {
  const tiltRef = useRef<HTMLDivElement>(null);
  const esDerecha = i % 2 === 0;

  useEffect(() => {
    if (!tiltRef.current) return;

    VanillaTilt.init(tiltRef.current, {
      max: 20,
      speed: 800,
      perspective: 1000,
      scale: 1.04,
      glare: true,
      "max-glare": 0.2,
      easing: "cubic-bezier(.03,.98,.52,.99)",
    });

    return () => {
      (tiltRef.current as any)?.vanillaTilt?.destroy();
    };
  }, []);

  return (
    <div className="victoria-card relative min-h-screen flex items-center overflow-hidden">
      {/* Fondo */}
      <div className="absolute inset-0 bg-[#080808]" />

      {/* Número gigante */}
      <div
        className={`victoria-numero absolute font-[family-name:var(--font-bebas)] text-[30vw] leading-none text-white select-none pointer-events-none bottom-0 ${
          esDerecha ? "right-[-2vw]" : "left-[-2vw]"
        }`}
      >
        {v.numero}
      </div>

      {/* Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-2 gap-16 items-center">
          {/* Texto */}
          <div className={esDerecha ? "order-1" : "order-2"}>
            <div
              className="victoria-equipo flex items-center gap-3 mb-4"
              style={{ justifyContent: esDerecha ? "flex-start" : "flex-end" }}
            >
              {esDerecha && (
                <span
                  className="w-8 h-px"
                  style={{ backgroundColor: v.color }}
                />
              )}
              <span
                className="text-xs font-bold tracking-[0.3em] uppercase font-[family-name:var(--font-inter)]"
                style={{ color: v.color }}
              >
                {v.equipo} · {v.año}
              </span>
              {!esDerecha && (
                <span
                  className="w-8 h-px"
                  style={{ backgroundColor: v.color }}
                />
              )}
            </div>

            <h3
              className={`victoria-titulo font-[family-name:var(--font-bebas)] text-[clamp(2.5rem,5vw,5rem)] leading-none text-white mb-6 ${
                !esDerecha ? "text-right" : ""
              }`}
            >
              {v.gp}
            </h3>

            <p
              className={`victoria-desc font-[family-name:var(--font-inter)] text-white/60 text-base leading-relaxed ${
                !esDerecha ? "text-right" : ""
              }`}
            >
              {v.descripcion}
            </p>

            <div
              className="victoria-linea h-px w-24 mt-8"
              style={{
                backgroundColor: v.color,
                transformOrigin: esDerecha ? "left" : "right",
                marginLeft: esDerecha ? 0 : "auto",
              }}
            />
          </div>

          {/* Imagen con Tilt */}
          <div
            className={`victoria-imagen ${esDerecha ? "order-2" : "order-1"}`}
          >
            <div
              ref={tiltRef}
              className="relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                height: "420px",
                boxShadow: `0 40px 80px rgba(0,0,0,0.8), 0 0 40px ${v.color}22`,
                border: `1px solid ${v.color}30`,
                transformStyle: "preserve-3d",
              }}
            >
              <Image src={v.foto} alt={v.gp} fill className="object-cover" />

              {/* Brillo */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: `linear-gradient(135deg, ${v.color}40 0%, transparent 50%)`,
                }}
              />

              {/* Label */}
              <div
                className="absolute bottom-4 left-4 right-4"
                style={{ transform: "translateZ(30px)" }}
              >
                <span
                  className="font-[family-name:var(--font-bebas)] text-3xl text-white"
                  style={{ textShadow: `0 0 20px ${v.color}` }}
                >
                  {v.gp} {v.año}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Victorias() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".victoria-card");

      cards.forEach((card, i) => {
        const esDerecha = i % 2 === 0;
        const numero = card.querySelector(".victoria-numero");
        const equipo = card.querySelector(".victoria-equipo");
        const titulo = card.querySelector(".victoria-titulo");
        const desc = card.querySelector(".victoria-desc");
        const linea = card.querySelector(".victoria-linea");
        const imagen = card.querySelector(".victoria-imagen");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 75%",
            end: "top 15%",
            scrub: 1.5,
          },
        });

        tl.fromTo(
          numero,
          { opacity: 0, scale: 0.3, rotation: esDerecha ? -15 : 15 },
          { opacity: 0.06, scale: 1, rotation: 0, duration: 1.5 },
          0,
        );

        tl.fromTo(
          equipo,
          { opacity: 0, x: esDerecha ? -80 : 80 },
          { opacity: 1, x: 0, duration: 0.8 },
          0.3,
        );

        tl.fromTo(
          titulo,
          { opacity: 0, x: esDerecha ? -120 : 120, skewX: esDerecha ? -8 : 8 },
          { opacity: 1, x: 0, skewX: 0, duration: 1 },
          0.4,
        );

        tl.fromTo(
          desc,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.6,
        );

        tl.fromTo(linea, { scaleX: 0 }, { scaleX: 1, duration: 0.8 }, 0.8);
        tl.fromTo(
          imagen,
          {
            opacity: 0,
            x: esDerecha ? 200 : -200,
            rotateY: esDerecha ? 30 : -30,
          },
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: 1.5,
            ease: "power3.out",
          },
          0.5, // ← empieza al mismo tiempo que las otras animaciones
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#0a0a0a] py-32">
      {/* Título */}
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <p className="text-white/40 text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-inter)] mb-3">
          En la cima
        </p>
        <h2 className="font-[family-name:var(--font-bebas)] text-[clamp(3rem,8vw,7rem)] leading-none text-white">
          SUS 6<br />
          <span className="text-[#e10600]">VICTORIAS</span>
        </h2>
      </div>

      {/* Cards */}
      <div className="space-y-0">
        {victorias.map((v, i) => (
          <VictoriaCard key={v.numero} v={v} i={i} />
        ))}
      </div>
    </section>
  );
}
