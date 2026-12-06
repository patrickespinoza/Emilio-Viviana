
import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import Carousel from "./carrusel";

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
        stroke="#C3CCA7"
        strokeWidth="1.5"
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
                  : "#C3CCA7"
              }
              stroke="#D5DCC3"
              strokeWidth="0.6"
            />

            {/* HOJA DERECHA */}

            <path
              d="M0 0 Q38 -4 48 -40 Q8 -32 0 0"
              fill={
                i % 2 === 0
                  ? "#78895F"
                  : "#A8B68C"
              }
              stroke="#D5DCC3"
              strokeWidth="0.6"
            />

            {/* NERVADURAS */}

            <path
              d="M0 0 L-42 -32 M0 0 L42 -33"
              stroke="#E2E5D5"
              strokeWidth="0.6"
              opacity="0.7"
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
      <span
        className="
          h-px w-12
          bg-[#D5DCC3]/65
          sm:w-20
        "
      />

      <span
        className="
          h-2 w-2 rotate-45
          border border-[#D5DCC3]
        "
      />

      <span
        className="
          h-px w-12
          bg-[#D5DCC3]/65
          sm:w-20
        "
      />
    </div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function NuestraHistoria() {
  return (
    <section
      id="galeria"
      className="
        relative isolate
        w-full
        overflow-hidden
        bg-[#454F30]
        px-5 py-20
        text-[#FCFCF7]
        sm:px-8 sm:py-24
        md:py-28
      "
    >
      {/* ======================================
          MARCOS DECORATIVOS
      ====================================== */}

      {/* MARCO EXTERIOR */}

      <div
        className="
          pointer-events-none
          absolute inset-3
          border border-[#D5DCC3]/40
          sm:inset-5
          md:inset-7
        "
      />

      {/* MARCO INTERIOR */}

      <div
        className="
          pointer-events-none
          absolute inset-[18px]
          border border-[#D5DCC3]/15
          sm:inset-7
          md:inset-9
        "
      />

      {/* ======================================
          DECORACIONES BOTÁNICAS
      ====================================== */}

      {/* RAMA SUPERIOR IZQUIERDA */}

      <RamaOlivo
        className="
          absolute -left-12 -top-14
          w-[165px]
          rotate-90
          opacity-65
          sm:w-[220px]
          md:w-[300px]
        "
      />

      {/* RAMA INFERIOR DERECHA */}

      <RamaOlivo
        className="
          absolute -bottom-14 -right-12
          w-[165px]
          -rotate-90
          opacity-65
          sm:w-[220px]
          md:w-[300px]
        "
      />

      {/* ======================================
          CONTENIDO PRINCIPAL
      ====================================== */}

      <div
        className="
          relative z-10
          mx-auto
          w-full max-w-6xl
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
          className="
            mx-auto
            flex max-w-3xl
            flex-col items-center
            text-center
          "
        >
          {/* ICONO */}

          <div
            className="
              flex h-12 w-12
              items-center justify-center
              rounded-full
              border border-[#D5DCC3]/70
              text-[#FCFCF7]
              sm:h-14 sm:w-14
            "
          >
            <Heart
              size={22}
              strokeWidth={1.2}
            />
          </div>

          {/* SUBTÍTULO */}

          <p
            className="
              mt-6
              max-w-[280px]
              text-[9px]
              uppercase
              leading-relaxed
              tracking-[0.25em]
              text-[#D5DCC3]
              sm:max-w-none
              sm:text-[10px]
              sm:tracking-[0.35em]
            "
            style={{
              fontFamily:
                "'Montserrat', sans-serif",
            }}
          >
            Un recorrido por nuestros recuerdos
          </p>

          {/* TÍTULO */}

          <h2
            className="
              mt-4
              text-[3rem]
              font-normal
              leading-none
              text-[#FCFCF7]
              sm:text-5xl
              md:text-6xl
            "
            style={{
              fontFamily:
                "'Cormorant Garamond', Georgia, serif",
            }}
          >
            Nuestra historia
          </h2>

          {/* SEPARADOR */}

          <div className="mt-6">
            <Separador />
          </div>

          {/* DESCRIPCIÓN */}

          <p
            className="
              mt-6
              max-w-[340px]
              text-[1.3rem]
              italic
              leading-relaxed
              text-[#FCFCF7]/90
              sm:max-w-xl
              sm:text-[1.5rem]
            "
            style={{
              fontFamily:
                "'Cormorant Garamond', Georgia, serif",
            }}
          >
            Cada imagen guarda un instante,
            una sonrisa y un recuerdo que nos
            trajo hasta aquí.
          </p>
        </motion.div>

        {/* ======================================
            GALERÍA DE FOTOGRAFÍAS
        ====================================== */}

        <motion.div
          className="
            relative
            mx-auto mt-10
            w-full max-w-4xl
            sm:mt-14
          "
          initial={{
            opacity: 0,
            y: 30,
            scale: 0.98,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* MARCO BLANCO PRINCIPAL */}

          <div
            className="
              relative
              border border-[#D5DCC3]
              bg-[#FCFCF7]
              p-3
              sm:p-5
              md:p-6
            "
          >
            {/* MARCO INTERIOR */}

            <div
              className="
                pointer-events-none
                absolute inset-[6px]
                border border-[#92A779]/50
                sm:inset-2
                md:inset-3
              "
            />

            {/* ESQUINA SUPERIOR IZQUIERDA */}

            <span
              className="
                pointer-events-none
                absolute left-[6px] top-[6px]
                h-6 w-6
                border-l border-t
                border-[#626E45]
                sm:left-2 sm:top-2
                md:left-3 md:top-3
              "
            />

            {/* ESQUINA SUPERIOR DERECHA */}

            <span
              className="
                pointer-events-none
                absolute right-[6px] top-[6px]
                h-6 w-6
                border-r border-t
                border-[#626E45]
                sm:right-2 sm:top-2
                md:right-3 md:top-3
              "
            />

            {/* ESQUINA INFERIOR IZQUIERDA */}

            <span
              className="
                pointer-events-none
                absolute bottom-[6px] left-[6px]
                h-6 w-6
                border-b border-l
                border-[#626E45]
                sm:bottom-2 sm:left-2
                md:bottom-3 md:left-3
              "
            />

            {/* ESQUINA INFERIOR DERECHA */}

            <span
              className="
                pointer-events-none
                absolute bottom-[6px] right-[6px]
                h-6 w-6
                border-b border-r
                border-[#626E45]
                sm:bottom-2 sm:right-2
                md:bottom-3 md:right-3
              "
            />

            {/* CARRUSEL */}

            <div
              className="
                relative z-10
                w-full
                overflow-hidden
                bg-[#FCFCF7]
                text-[#454F30]
              "
            >
              <Carousel />
            </div>
          </div>
        </motion.div>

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
            flex max-w-xl
            flex-col items-center
            text-center
            sm:mt-14
          "
        >
          {/* LÍNEA DECORATIVA */}

          <span
            className="
              h-px w-16
              bg-[#D5DCC3]/65
            "
          />

          {/* PRIMERA FRASE */}

          <p
            className="
              mt-6
              text-[9px]
              uppercase
              leading-relaxed
              tracking-[0.25em]
              text-[#D5DCC3]
              sm:text-[10px]
              sm:tracking-[0.35em]
            "
            style={{
              fontFamily:
                "'Montserrat', sans-serif",
            }}
          >
            Y lo mejor de nuestra historia
          </p>

          {/* SEGUNDA FRASE */}

          <p
            className="
              mt-3
              text-[2rem]
              italic
              leading-tight
              text-[#FCFCF7]
              sm:text-[2.4rem]
              md:text-[2.8rem]
            "
            style={{
              fontFamily:
                "'Cormorant Garamond', Georgia, serif",
            }}
          >
            apenas está por comenzar
          </p>

          {/* SEPARADOR FINAL */}

          <div className="mt-7">
            <Separador />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
