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
// TIPOGRAFÍAS
// ==========================================

const FUENTE_SERIF = {
  fontFamily: "'Cormorant Garamond', Georgia, serif",
};

const FUENTE_TEXTO = {
  fontFamily: "'Montserrat', sans-serif",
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
// SEPARADOR CLÁSICO
// ==========================================

function Separador() {
  return (
    <div
      className="flex items-center justify-center gap-4"
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-[#92A779] sm:w-20" />

      <span className="h-2 w-2 rotate-45 border border-[#92A779]" />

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
          bg-[#92A779]
          text-[#26351F]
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
          text-[#26351F]
          sm:text-[2.6rem]
        "
        style={FUENTE_SERIF}
      >
        {evento.titulo}
      </h3>

      {/* HORA */}

      <div
        className="
          mt-3
          flex items-center justify-center
          gap-2
          text-[#26351F]
        "
      >
        <Clock3
          size={16}
          strokeWidth={1.3}
        />

        <p
          className="text-[1.6rem] leading-none"
          style={FUENTE_SERIF}
        >
          {evento.hora}
        </p>
      </div>

      {/* SEPARADOR */}

      <span
        className="
          mt-5 h-px w-10
          bg-[#92A779]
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
          border border-[#92A779]
          bg-[#92A779]
          px-6 py-3.5
          text-[10px]
          font-medium
          uppercase
          tracking-[0.18em]
          text-[#26351F]
          transition-colors duration-300
          hover:border-[#92A779]
          hover:bg-[#E5EAD9]
        "
        style={FUENTE_TEXTO}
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
          border border-[#92A779]/70
          sm:inset-5
          md:inset-7
        "
      />

      {/* MARCO INTERIOR */}

      <div
        className="
          pointer-events-none
          absolute inset-[18px]
          border border-[#92A779]/30
          sm:inset-7
          md:inset-9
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
              text-[#26351F]
              sm:text-[10px]
            "
            style={FUENTE_TEXTO}
          >
            Nuestro gran día
          </p>

          <h2
            className="
              mt-4
              text-[2.6rem]
              font-normal
              leading-none
              text-[#26351F]
              sm:text-5xl
              md:text-6xl
            "
            style={FUENTE_SERIF}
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
              text-[#26351F]
            "
            style={FUENTE_TEXTO}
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
                bg-[#92A779]
                sm:w-16
              "
            />

            <span
              className="
                text-[5.5rem]
                font-normal
                leading-none
                text-[#26351F]
                sm:text-[7rem]
              "
              style={FUENTE_SERIF}
            >
              {CONFIG_EVENTO.dia}
            </span>

            <span
              className="
                h-px w-10
                bg-[#92A779]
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
              text-[#26351F]
              sm:text-sm
            "
            style={FUENTE_TEXTO}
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
            divide-y divide-[#92A779]/50
            border-y border-[#92A779]/50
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
              text-[#26351F]
              sm:text-[1.7rem]
            "
            style={FUENTE_SERIF}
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