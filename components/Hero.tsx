"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Banderas de países donde ganó
const banderas = ["🇧🇭", "🇦🇿", "🇲🇨", "🇸🇬", "🇸🇦", "🇦🇿"];

export default function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);
  const checoBandRef = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // ── Efecto strobe en "CHECO" ──
    let strobeInterval: NodeJS.Timeout;

    const letras = [
      { selector: ".strobe-c", colores: ["#ffffff", "#e10600", "#25C6DA"] },
      { selector: ".strobe-h", colores: ["#e10600", "#ffffff", "#e10600"] },
      { selector: ".strobe-e", colores: ["#25C6DA", "#e10600", "#ffffff"] },
      { selector: ".strobe-c2", colores: ["#ffffff", "#25C6DA", "#e10600"] },
      { selector: ".strobe-o", colores: ["#e10600", "#ffffff", "#25C6DA"] },
    ];

    let tick = 0;
    const startStrobe = () => {
      strobeInterval = setInterval(() => {
        letras.forEach((l) => {
          const el = document.querySelector(l.selector) as HTMLElement;
          if (!el) return;
          el.style.color = l.colores[tick % l.colores.length];
        });
        tick++;
      }, 1000); // ← velocidad del strobe, bájalo para más rápido
    };

    startStrobe();

    // ── Efecto zoom con scroll ──
    gsap.to(imageRef.current, {
      scale: 2.8,
      y: "-18%",
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "60% top",
        scrub: 1.5,
      },
    });

    return () => {
      clearInterval(strobeInterval);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-end overflow-hidden"
    >
      {/* Foto con zoom scroll */}
      <div ref={imageRef} className="absolute inset-0">
        <Image
          src="/cars/checo2.png"
          alt="Checo Pérez RB20"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Overlay degradado */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      {/* Contenido */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 w-full">
        {/* Equipo */}
        <div className="overflow-hidden mb-4">
          <p className="text-[#e10600] font-[family-name:var(--font-inter)] text-sm font-bold tracking-[0.3em] uppercase">
            Oracle Red Bull Racing
          </p>
        </div>

        {/* Título con strobe */}
        <div className="overflow-hidden mb-2">
          <h1 className="font-[family-name:var(--font-bebas)] text-[clamp(5rem,15vw,14rem)] leading-none tracking-wide text-white">
            SERGIO
          </h1>
        </div>

        {/* Título con strobe por letra */}
        <div className="overflow-hidden mb-6">
          <h1 className="font-[family-name:var(--font-bebas)] text-[clamp(5rem,15vw,14rem)] leading-none tracking-wide">
            <span className="strobe-c text-white inline-block transition-colors duration-100">
              C
            </span>
            <span className="strobe-h text-[#e10600] inline-block transition-colors duration-100">
              H
            </span>
            <span className="strobe-e text-white inline-block transition-colors duration-100">
              E
            </span>
            <span className="strobe-c2 text-[#e10600] inline-block transition-colors duration-100">
              C
            </span>
            <span className="strobe-o text-white inline-block transition-colors duration-100">
              O
            </span>{" "}
            <span className="text-white">PÉREZ</span>
          </h1>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-12 mt-4">
          {[
            { value: "6", label: "Victorias" },
            { value: "39", label: "Podios" },
            { value: "#11", label: "Número" },
            { value: "293+", label: "Carreras" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-[family-name:var(--font-bebas)] text-5xl text-white leading-none">
                {stat.value}
              </div>
              <div className="font-[family-name:var(--font-inter)] text-xs text-white/50 tracking-widest uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2">
        <span className="text-white/30 text-[10px] tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  );
}
