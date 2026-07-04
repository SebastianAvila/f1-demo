"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const fases = [
  {
    titulo: "293 Grandes Premios",
    descripcion:
      "Desde su debut en 2011, Checo ha disputado más de 290 carreras convirtiéndose en el mexicano más exitoso de la F1.",
    posVideo: { x: "30%", y: "0%", scale: 0.75 },
    posTitulo: "left",
  },
  {
    titulo: "39 Podios",
    descripcion:
      "Cada podio una historia. Cada carrera una batalla. 39 veces Checo subió al podio más grande del automovilismo.",
    posVideo: { x: "-30%", y: "0%", scale: 0.75 },
    posTitulo: "right",
  },
  {
    titulo: "1,638 Puntos",
    descripcion:
      "Una carrera de más de una década acumulando puntos, consistencia y resultados que lo consolidan en la historia.",
    posVideo: { x: "0%", y: "0%", scale: 0.65 },
    posTitulo: "center",
  },
];

const stats = [
  { valor: 6, label: "Victorias", sufijo: "" },
  { valor: 39, label: "Podios", sufijo: "" },
  { valor: 3, label: "Poles", sufijo: "" },
  { valor: 12, label: "Vueltas Rápidas", sufijo: "" },
  { valor: 293, label: "Grandes Premios", sufijo: "+" },
  { valor: 1638, label: "Puntos", sufijo: "" },
];

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const texto1Ref = useRef<HTMLDivElement>(null);
  const texto2Ref = useRef<HTMLDivElement>(null);
  const texto3Ref = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 2,
          pin: stickyRef.current,
        },
      });

      // FASE 0 — Entrada: video desde arriba, centrado grande
      tl.fromTo(
        videoWrapRef.current,
        { y: -100, scale: 0.5, opacity: 0 },
        { y: 0, scale: 0.9, opacity: 1, duration: 1, ease: "power3.out" },
        0,
      );

      // FASE 1 — Video va a la derecha, texto izquierda aparece
      tl.to(
        videoWrapRef.current,
        { x: "28%", scale: 0.7, duration: 1.5, ease: "power2.inOut" },
        1,
      );
      tl.fromTo(
        texto1Ref.current,
        { opacity: 0, x: -60 },
        { opacity: 1, x: 0, duration: 1 },
        1.3,
      );

      // FASE 2 — Video va a la izquierda, texto derecha aparece
      tl.to(texto1Ref.current, { opacity: 0, x: -40, duration: 0.5 }, 2.3);
      tl.to(
        videoWrapRef.current,
        { x: "-28%", scale: 0.7, duration: 1.5, ease: "power2.inOut" },
        2.5,
      );
      tl.fromTo(
        texto2Ref.current,
        { opacity: 0, x: 60 },
        { opacity: 1, x: 0, duration: 1 },
        2.8,
      );

      // FASE 3 — Video baja al centro pequeño, stats aparecen
      tl.to(texto2Ref.current, { opacity: 0, x: 40, duration: 0.5 }, 3.8);
      tl.to(
        videoWrapRef.current,
        {
          x: "0%",
          y: "-15%",
          scale: 0.8,
          duration: 1.5,
          ease: "power2.inOut",
        },
        4,
      );
      tl.fromTo(
        texto3Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        4.3,
      );

      // Stats aparecen uno por uno
      const statCards = gsap.utils.toArray<HTMLElement>(".stat-card");
      statCards.forEach((card, i) => {
        const numEl = card.querySelector(".stat-numero");
        const finalVal = stats[i].valor;
        const counter = { val: 0 };

        tl.fromTo(
          card,
          { opacity: 0, y: 30, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 0.4 },
          4.5 + i * 0.15,
        );

        tl.to(
          counter,
          {
            val: finalVal,
            duration: 0.6,
            ease: "power2.out",
            onUpdate: () => {
              if (numEl)
                numEl.textContent = Math.round(counter.val).toLocaleString();
            },
          },
          4.5 + i * 0.15,
        );
      });
    }, sectionRef);

    let faseActual = 0;

    // Detecta en qué fase estamos
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        // La fase final empieza en el 75% del scroll
        faseActual =
          self.progress > 0.75
            ? 3
            : self.progress > 0.5
              ? 2
              : self.progress > 0.25
                ? 1
                : 0;
      },
    });

    const handleMouseMove = (e: MouseEvent) => {
      // Solo actúa en fase final
      if (faseActual < 3) return;

      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;

      gsap.to(videoWrapRef.current, {
        rotateY: x * 20, // ← rota sobre su propio eje
        rotateX: -y * 15, // ← inclinación vertical
        duration: 2,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0a0a0a]"
      style={{ height: "600vh" }}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen overflow-hidden flex items-center justify-center"
      >
        {/* Fondo negro puro */}
        <div className="absolute inset-0 bg-[#080808]" />

        {/* Título sección */}
        <div className="absolute top-12 left-0 right-0 text-center z-20">
          <p className="text-[#e10600] text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-inter)] mb-2">
            El legado
          </p>
          <h2 className="font-[family-name:var(--font-bebas)] text-[clamp(2rem,5vw,5rem)] leading-none text-white">
            NÚMEROS QUE <span className="text-[#e10600]">HABLAN SOLOS</span>
          </h2>
        </div>

        {/* Texto izquierda — Fase 1 */}
        <div
          ref={texto1Ref}
          className="absolute left-12 z-20 max-w-xs opacity-0"
        >
          <p className="text-[#e10600] text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-inter)] mb-3">
            Trayectoria
          </p>
          <h3 className="font-[family-name:var(--font-bebas)] text-5xl text-white leading-none mb-4">
            293
            <br />
            Grandes
            <br />
            Premios
          </h3>
          <p className="font-[family-name:var(--font-inter)] text-white/50 text-sm leading-relaxed">
            Desde su debut en 2011, Checo ha disputado más de 290 carreras
            convirtiéndose en el mexicano más exitoso de la F1.
          </p>
        </div>

        {/* Texto derecha — Fase 2 */}
        <div
          ref={texto2Ref}
          className="absolute right-12 z-20 max-w-xs text-right opacity-0"
        >
          <p className="text-[#e10600] text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-inter)] mb-3">
            Consistencia
          </p>
          <h3 className="font-[family-name:var(--font-bebas)] text-5xl text-white leading-none mb-4">
            39
            <br />
            Podios
          </h3>
          <p className="font-[family-name:var(--font-inter)] text-white/50 text-sm leading-relaxed">
            Cada podio una historia. Cada carrera una batalla. 39 veces Checo
            subió al podio más grande del automovilismo.
          </p>
        </div>

        {/* Texto centro — Fase 3 */}
        <div
          ref={texto3Ref}
          className="absolute bottom-32 left-0 right-0 text-center z-20 opacity-0"
        >
          <p className="font-[family-name:var(--font-inter)] text-white/40 text-sm">
            1,638 puntos acumulados a lo largo de su carrera
          </p>
        </div>

        {/* Video flotante */}
        <div
          ref={videoWrapRef}
          className="relative z-10"
          style={{
            width: "70%",
            maxWidth: "900px",
            opacity: 0,
          }}
        >
          {/* Líneas SVG encima del video */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
            viewBox="0 0 900 500"
            preserveAspectRatio="none"
          >
            <path
              d="M-50,100 Q200,40 450,120 T950,80"
              fill="none"
              stroke="#e10600"
              strokeWidth="1"
              opacity="0.6"
              strokeDasharray="4 8"
            />
            <path
              d="M-50,250 Q300,150 550,280 T950,220"
              fill="none"
              stroke="#ffffff"
              strokeWidth="0.5"
              opacity="0.2"
            />
            <path
              d="M-50,400 Q250,300 500,420 T950,380"
              fill="none"
              stroke="#e10600"
              strokeWidth="0.8"
              opacity="0.3"
              strokeDasharray="2 6"
            />
            {/* Puntos en esquinas */}
            <circle cx="20" cy="20" r="3" fill="#e10600" opacity="0.6" />
            <circle cx="880" cy="20" r="3" fill="#e10600" opacity="0.6" />
            <circle cx="20" cy="480" r="3" fill="#e10600" opacity="0.6" />
            <circle cx="880" cy="480" r="3" fill="#e10600" opacity="0.6" />
            {/* Líneas de esquina */}
            <line
              x1="20"
              y1="20"
              x2="80"
              y2="20"
              stroke="#e10600"
              strokeWidth="1"
              opacity="0.5"
            />
            <line
              x1="20"
              y1="20"
              x2="20"
              y2="80"
              stroke="#e10600"
              strokeWidth="1"
              opacity="0.5"
            />
            <line
              x1="880"
              y1="20"
              x2="820"
              y2="20"
              stroke="#e10600"
              strokeWidth="1"
              opacity="0.5"
            />
            <line
              x1="880"
              y1="20"
              x2="880"
              y2="80"
              stroke="#e10600"
              strokeWidth="1"
              opacity="0.5"
            />
          </svg>

          {/* Video */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full rounded-2xl"
            style={{
              boxShadow:
                "0 40px 100px rgba(0,0,0,0.8), 0 0 60px rgba(225,6,0,0.15)",
              border: "2px solid rgba(255,255,255,0.1)",
            }}
          >
            <source src="/videos/checo-redbull.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Stats grid — aparece en fase 3 */}
        <div
          ref={statsRef}
          className="absolute bottom-8 left-0 right-0 z-20 px-12"
        >
          <div className="grid grid-cols-6 gap-3">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="stat-card opacity-0 text-center py-3 px-2 rounded-lg border border-white/10 bg-white/5 backdrop-blur-sm"
              >
                <div className="font-[family-name:var(--font-bebas)] text-3xl text-white leading-none">
                  <span className="stat-numero">0</span>
                  <span className="text-[#e10600] text-xl">{s.sufijo}</span>
                </div>
                <div className="font-[family-name:var(--font-inter)] text-white/40 text-[10px] tracking-widest uppercase mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
