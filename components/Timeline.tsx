"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const equipos = [
  {
    nombre: "Sauber",
    periodo: "2011 — 2012",
    color: "#006EFF",
    descripcion: "Donde todo comenzó. Checo demostró al mundo su talento en las calles de Mónaco y más allá.",
    fotos: ["checo16", "checo15", "checo14", "checo13", "checo12"],
  },
  {
    nombre: "Racing Point",
    periodo: "2014 — 2020",
    color: "#FF80C7",
    descripcion: "Años de lucha y constancia. La victoria en Bahréin 2020 fue la recompensa perfecta.",
    fotos: ["checo11", "checo9", "checo8", "checo7"],
  },
  {
    nombre: "Red Bull",
    periodo: "2021 — Presente",
    color: "#e10600",
    descripcion: "La cima de la Fórmula 1. Compañero de Verstappen, subcampeón del mundo en 2022.",
    fotos: ["checo6", "checo5", "checo4", "checo3", "checo2"],
  },
];

export default function Timeline() {
  const [equipoActivo, setEquipoActivo] = useState(0);
  const [fotoActiva, setFotoActiva] = useState(0);

  const equipo = equipos[equipoActivo];

  return (
    <section className="min-h-screen bg-[#0a0a0a] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Título sección */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-white/40 text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-inter)] mb-3">
            La carrera
          </p>
          <h2 className="font-[family-name:var(--font-bebas)] text-[clamp(3rem,8vw,7rem)] leading-none text-white">
            UNA HISTORIA DE
            <br />
            <span style={{ color: equipo.color }} className="transition-colors duration-500">
              PERSEVERANCIA
            </span>
          </h2>
        </motion.div>

        {/* Selector de equipos */}
        <div className="flex gap-2 mb-12">
          {equipos.map((e, i) => (
            <button
              key={e.nombre}
              onClick={() => { setEquipoActivo(i); setFotoActiva(0); }}
              className="px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 font-[family-name:var(--font-inter)]"
              style={{
                backgroundColor: equipoActivo === i ? e.color : "transparent",
                color: equipoActivo === i ? "#fff" : "#ffffff60",
                border: `1px solid ${equipoActivo === i ? e.color : "#ffffff20"}`,
              }}
            >
              {e.nombre}
            </button>
          ))}
        </div>

        {/* Contenido */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Izquierda — info */}
          <motion.div
            key={equipoActivo}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-[family-name:var(--font-inter)] text-white/40 text-sm tracking-widest uppercase mb-2">
              {equipo.periodo}
            </p>
            <h3
              className="font-[family-name:var(--font-bebas)] text-8xl leading-none mb-6"
              style={{ color: equipo.color }}
            >
              {equipo.nombre}
            </h3>
            <p className="font-[family-name:var(--font-inter)] text-white/70 text-lg leading-relaxed mb-10">
              {equipo.descripcion}
            </p>

            {/* Miniaturas */}
            <div className="flex gap-3">
              {equipo.fotos.map((foto, i) => (
                <button
                  key={foto}
                  onClick={() => setFotoActiva(i)}
                  className="relative w-16 h-16 rounded-lg overflow-hidden transition-all duration-200"
                  style={{
                    outline: fotoActiva === i ? `2px solid ${equipo.color}` : "2px solid transparent",
                    opacity: fotoActiva === i ? 1 : 0.5,
                  }}
                >
                  <Image
                    src={`/cars/${foto}.png`}
                    alt={foto}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Derecha — foto grande */}
          <motion.div
            key={`${equipoActivo}-${fotoActiva}`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="relative h-[400px] rounded-2xl overflow-hidden"
          >
            <Image
              src={`/cars/${equipo.fotos[fotoActiva]}.png`}
              alt={equipo.nombre}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}