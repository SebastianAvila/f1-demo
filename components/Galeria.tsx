"use client";

import Image from "next/image";

const fotos = [
  "checo2",
  "checo3",
  "checo4",
  "checo5",
  "checo6",
  "checo7",
  "checo8",
  "checo9",
  "checo11",
  "checo12",
  "checo13",
  "checo14",
  "checo15",
  "checo16",
];

export default function Galeria() {
  return (
    <section className="py-24 bg-[#0a0a0a] overflow-hidden">
      {/* Título */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <p className="text-white/40 text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-inter)] mb-3">
          En pista
        </p>
        <h2 className="font-[family-name:var(--font-bebas)] text-[clamp(3rem,8vw,7rem)] leading-none text-white">
          MOMENTOS
          <br />
          <span className="text-[#e10600]">INMORTALES</span>
        </h2>
      </div>

      {/* Tira 1 — izquierda a derecha */}
      <div
        className="flex gap-4 mb-4 w-max animate-[scroll-left_30s_linear_infinite]"
        style={{ animation: "scroll-left 30s linear infinite" }}
      >
        {[...fotos, ...fotos].map((foto, i) => (
          <div
            key={i}
            className="relative w-72 h-48 rounded-xl overflow-hidden flex-shrink-0"
          >
            <Image
              src={`/cars/${foto}.png`}
              alt={foto}
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>

      {/* Tira 2 — derecha a izquierda */}
      <div
        className="flex gap-4 w-max animate-[scroll-right_25s_linear_infinite]"
        style={{ animation: "scroll-right 25s linear infinite" }}
      >
        {[...fotos]
          .reverse()
          .concat([...fotos].reverse())
          .map((foto, i) => (
            <div
              key={i}
              className="relative w-72 h-48 rounded-xl overflow-hidden flex-shrink-0"
            >
              <Image
                src={`/cars/${foto}.png`}
                alt={foto}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
      </div>
    </section>
  );
}
