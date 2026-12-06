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
      <span className="h-px w-12 bg-[#C8D4AE] sm:w-20" />

      <span className="h-2 w-2 rotate-45 border border-[#C8D4AE]" />

      <span className="h-px w-12 bg-[#C8D4AE] sm:w-20" />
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
        bg-white
        px-5 py-20
        text-[#26351F]
        sm:px-8 sm:py-24
        md:py-28
      "
    >
      {/* ======================================
          MARCOS DECORATIVOS DE LA SECCIÓN
      ====================================== */}

      {/* MARCO EXTERIOR */}

      <div
        className="
          pointer-events-none
          absolute inset-3
          border border-[#C8D4AE]
          sm:inset-5
          md:inset-7
        "
      />

      {/* MARCO INTERIOR */}

      <div
        className="
          pointer-events-none
          absolute inset-[18px]
          border border-[#C8D4AE]/60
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
              border border-[#C8D4AE]
              bg-[#C8D4AE]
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
            FONDO BLANCO SIN MARCO VERDE
        ====================================== */}

        <motion.div
          className="
            relative
            mx-auto mt-10
            w-full max-w-4xl
            bg-white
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
          {/* CONTENEDOR DEL CARRUSEL */}

          <div
            className="
              relative
              w-full
              overflow-hidden
              bg-white
              text-[#26351F]
            "
          >
            <Carousel />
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
              bg-[#C8D4AE]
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