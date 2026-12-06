
import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Utensils,
  Clock3,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

// ==========================================
// CONFIGURACIÓN EDITABLE
// ==========================================

const CONFIG_EVENTO = {
  diaSemana: "Domingo",
  dia: "21",
  mes: "Febrero",
  anio: "2027",

  eventos: [
    {
      titulo: "Discurso Bíblico",
      hora: "2:00 p. m.",
      icono: BookOpen,
      ubicacion:
        "https://maps.app.goo.gl/575Je6Cu1hxFrSGZ6?g_st=ic",
    },
    {
      titulo: "Recepción",
      hora: "6:00 p. m.",
      icono: Utensils,
      ubicacion:
        "https://maps.app.goo.gl/Wxrz7vRXnoNrrkTFA?g_st=ic",
    },
  ],
};

// ==========================================
// ANIMACIONES
// ==========================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// RAMA DE OLIVO DECORATIVA
// ==========================================

function RamaOlivo({ className = "" }) {
  return (
    <svg
      viewBox="0 0 200 260"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M15 250 Q100 175 165 20"
        stroke="#78895F"
        strokeWidth="1.4"
      />

      {Array.from({ length: 7 }, (_, i) => {
        const x = 29 + i * 20;
        const y = 230 - i * 29;

        return (
          <g
            key={i}
            transform={`translate(${x} ${y})`}
          >
            {/* HOJA IZQUIERDA */}
            <path
              d="M0 0 Q-48 -5 -48 -38 Q-8 -35 0 0"
              fill={
                i % 2 === 0
                  ? "#92A779"
                  : "#A8B68C"
              }
              stroke="#78895F"
              strokeWidth="0.5"
            />

            {/* HOJA DERECHA */}
            <path
              d="M0 0 Q38 -4 48 -40 Q8 -32 0 0"
              fill={
                i % 2 === 0
                  ? "#78895F"
                  : "#92A779"
              }
              stroke="#626E45"
              strokeWidth="0.5"
            />

            {/* NERVADURAS */}
            <path
              d="M0 0 L-42 -32 M0 0 L42 -33"
              stroke="#FCFCF7"
              strokeWidth="0.7"
              opacity="0.65"
            />
          </g>
        );
      })}
    </svg>
  );
}

// ==========================================
// SEPARADOR CLÁSICO
// ==========================================

function Separador() {
  return (
    <div
      className="flex items-center justify-center gap-4"
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-[#92A779] sm:w-20" />

      <span
        className="
          h-2 w-2 rotate-45
          border border-[#78895F]
        "
      />

      <span className="h-px w-12 bg-[#92A779] sm:w-20" />
    </div>
  );
}

// ==========================================
// BLOQUE INDIVIDUAL DE EVENTO
// ==========================================

function Evento({ evento, index }) {
  const Icono = evento.icono;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.9,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        relative
        flex flex-col items-center
        px-4 py-9
        text-center
        sm:px-8
        md:py-5
      "
    >
      {/* ICONO DEL EVENTO */}

      <div
        className="
          flex h-[68px] w-[68px]
          items-center justify-center
          rounded-full
          border border-[#92A779]
          text-[#626E45]
          sm:h-[76px] sm:w-[76px]
        "
      >
        <Icono
          size={30}
          strokeWidth={1.15}
        />
      </div>

      {/* TÍTULO */}

      <h3
        className="
          mt-5
          text-[2.2rem]
          font-normal
          leading-tight
          text-[#454F30]
          sm:text-[2.6rem]
        "
        style={{
          fontFamily:
            "'Cormorant Garamond', Georgia, serif",
        }}
      >
        {evento.titulo}
      </h3>

      {/* HORA */}

      <div
        className="
          mt-3
          flex items-center justify-center
          gap-2
          text-[#626E45]
        "
      >
        <Clock3
          size={16}
          strokeWidth={1.3}
        />

        <p
          className="text-[1.6rem] leading-none"
          style={{
            fontFamily:
              "'Cormorant Garamond', Georgia, serif",
          }}
        >
          {evento.hora}
        </p>
      </div>

      {/* SEPARADOR */}

      <span
        className="
          mt-5 h-px w-10
          bg-[#92A779]/70
        "
      />

      {/* BOTÓN DE UBICACIÓN */}

      <a
        href={evento.ubicacion}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver ubicación de ${evento.titulo}`}
        className="
          group
          mt-6
          inline-flex
          min-w-[200px]
          items-center justify-center
          gap-3
          border border-[#626E45]
          bg-[#626E45]
          px-6 py-3.5
          text-[10px]
          font-medium
          uppercase
          tracking-[0.18em]
          text-[#FCFCF7]
          transition-colors duration-300
          hover:border-[#454F30]
          hover:bg-[#454F30]
        "
        style={{
          fontFamily: "'Montserrat', sans-serif",
        }}
      >
        <MapPin
          size={15}
          strokeWidth={1.5}
        />

        Ver ubicación

        <ArrowUpRight
          size={14}
          strokeWidth={1.5}
          className="
            transition-transform duration-300
            group-hover:-translate-y-0.5
            group-hover:translate-x-0.5
          "
        />
      </a>
    </motion.div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function DireccionEvento() {
  return (
    <section
      id="ubicacion"
      className="
        relative isolate
        w-full
        overflow-hidden
        bg-[#FCFCF7]
        px-5 py-20
        sm:px-8 sm:py-24
        md:py-28
      "
    >
      {/* MARCO EXTERIOR */}

      <div
        className="
          pointer-events-none
          absolute inset-3
          border border-[#92A779]/50
          sm:inset-5
          md:inset-7
        "
      />

      {/* MARCO INTERIOR */}

      <div
        className="
          pointer-events-none
          absolute inset-[18px]
          border border-[#92A779]/20
          sm:inset-7
          md:inset-9
        "
      />

      {/* RAMA SUPERIOR IZQUIERDA */}

      <RamaOlivo
        className="
          absolute -left-12 -top-14
          w-[175px]
          rotate-90
          opacity-75
          sm:w-[220px]
          md:w-[300px]
        "
      />

      {/* RAMA INFERIOR DERECHA */}

      <RamaOlivo
        className="
          absolute -bottom-14 -right-12
          w-[175px]
          -rotate-90
          opacity-75
          sm:w-[220px]
          md:w-[300px]
        "
      />

      {/* CONTENIDO PRINCIPAL */}

      <div
        className="
          relative z-10
          mx-auto
          w-full max-w-4xl
          text-center
        "
      >
        {/* ======================================
            ENCABEZADO
        ====================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col items-center"
        >
          <p
            className="
              text-[9px]
              uppercase
              tracking-[0.35em]
              text-[#78895F]
              sm:text-[10px]
            "
            style={{
              fontFamily:
                "'Montserrat', sans-serif",
            }}
          >
            Nuestro gran día
          </p>

          <h2
            className="
              mt-4
              text-[2.6rem]
              font-normal
              leading-none
              text-[#454F30]
              sm:text-5xl
              md:text-6xl
            "
            style={{
              fontFamily:
                "'Cormorant Garamond', Georgia, serif",
            }}
          >
            ¿Cuándo y dónde?
          </h2>

          <div className="mt-6">
            <Separador />
          </div>
        </motion.div>

        {/* ======================================
            FECHA DEL EVENTO
        ====================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="
            mt-9
            flex flex-col items-center
            sm:mt-12
          "
        >
          {/* DÍA DE LA SEMANA */}

          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.4em]
              text-[#626E45]
            "
            style={{
              fontFamily:
                "'Montserrat', sans-serif",
            }}
          >
            {CONFIG_EVENTO.diaSemana}
          </p>

          {/* NÚMERO DEL DÍA */}

          <div
            className="
              mt-1
              flex items-center justify-center
              gap-5
              sm:gap-8
            "
          >
            <span
              className="
                h-px w-10
                bg-[#92A779]/70
                sm:w-16
              "
            />

            <span
              className="
                text-[5.5rem]
                font-normal
                leading-none
                text-[#454F30]
                sm:text-[7rem]
              "
              style={{
                fontFamily:
                  "'Cormorant Garamond', Georgia, serif",
              }}
            >
              {CONFIG_EVENTO.dia}
            </span>

            <span
              className="
                h-px w-10
                bg-[#92A779]/70
                sm:w-16
              "
            />
          </div>

          {/* MES Y AÑO */}

          <p
            className="
              mt-2
              text-[12px]
              uppercase
              tracking-[0.3em]
              text-[#626E45]
              sm:text-sm
            "
            style={{
              fontFamily:
                "'Montserrat', sans-serif",
            }}
          >
            {CONFIG_EVENTO.mes}
            {" · "}
            {CONFIG_EVENTO.anio}
          </p>
        </motion.div>

        {/* ======================================
            DISCURSO BÍBLICO Y RECEPCIÓN
        ====================================== */}

        <div
          className="
            mx-auto mt-10
            grid w-full max-w-3xl
            grid-cols-1
            divide-y divide-[#92A779]/40
            border-y border-[#92A779]/40
            md:mt-14
            md:grid-cols-2
            md:divide-x md:divide-y-0
            md:py-6
          "
        >
          {CONFIG_EVENTO.eventos.map(
            (evento, index) => (
              <Evento
                key={evento.titulo}
                evento={evento}
                index={index}
              />
            )
          )}
        </div>

        {/* ======================================
            MENSAJE FINAL
        ====================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            mx-auto mt-10
            max-w-md px-4
          "
        >
          <p
            className="
              text-[1.5rem]
              italic
              leading-relaxed
              text-[#626E45]
              sm:text-[1.7rem]
            "
            style={{
              fontFamily:
                "'Cormorant Garamond', Georgia, serif",
            }}
          >
            ¡Nos encantará compartir
            <br />
            este día contigo!
          </p>

          <div className="mt-6">
            <Separador />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
