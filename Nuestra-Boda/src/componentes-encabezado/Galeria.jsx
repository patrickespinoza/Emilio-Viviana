import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import Carousel from "./carrusel";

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
      <span className="h-px w-12 bg-[#26351F]/40 sm:w-20" />

      <span className="h-2 w-2 rotate-45 border border-[#26351F]/60" />

      <span className="h-px w-12 bg-[#26351F]/40 sm:w-20" />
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
        bg-[#C8D4AE]
        px-5 py-20
        text-[#26351F]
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
          border border-[#FCFCF7]/90
          sm:inset-5
          md:inset-7
        "
      />

      {/* MARCO INTERIOR */}

      <div
        className="
          pointer-events-none
          absolute inset-[18px]
          border border-[#FCFCF7]/50
          sm:inset-7
          md:inset-9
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
          viewport={{
            once: true,
            amount: 0.2,
          }}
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
              border border-[#FCFCF7]
              bg-[#FCFCF7]
              text-[#26351F]
              sm:h-14 sm:w-14
            "
          >
            <Heart
              size={22}
              strokeWidth={1.2}
            />
          </div>

          {/* TÍTULO */}

          <h2
            className="
              mt-4
              text-[3rem]
              font-normal
              leading-none
              text-[#26351F]
              sm:text-5xl
              md:text-6xl
            "
            style={FUENTE_SERIF}
          >
            Momentos Juntos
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
              text-[#26351F]
              sm:max-w-xl
              sm:text-[1.5rem]
            "
            style={FUENTE_SERIF}
          >
            Lo prometí, lo cumpliré, toda mi vida te cuidaré.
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
              border border-[#FCFCF7]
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
                border border-[#C8D4AE]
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
                border-[#C8D4AE]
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
                border-[#C8D4AE]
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
                border-[#C8D4AE]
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
                border-[#C8D4AE]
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
                text-[#26351F]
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
              bg-[#26351F]/40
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
              text-[#26351F]
              sm:text-[10px]
              sm:tracking-[0.35em]
            "
            style={FUENTE_TEXTO}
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
              text-[#26351F]
              sm:text-[2.4rem]
              md:text-[2.8rem]
            "
            style={FUENTE_SERIF}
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