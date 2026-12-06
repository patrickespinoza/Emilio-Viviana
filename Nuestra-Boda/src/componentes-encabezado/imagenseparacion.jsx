import React from "react";
import { motion } from "framer-motion";

// ==========================================
// CONFIGURACIÓN DE LA IMAGEN
// ==========================================

const imagenConfig = {
  src: "/finalv.jpeg",

  mobile: "50% 35%",
  tablet: "50% 45%",
  desktop: "50% 10%",
};

// ==========================================
// CONFIGURACIÓN DE LAS INICIALES
// ==========================================

const inicialesConfig = {
  primera: "E",
  segunda: "V",
  color: "#FFFFFF",
};

export default function ImagenSeparacion() {
  return (
    <section
      id="imagen-final"
      className="relative isolate w-full overflow-hidden bg-black"
    >
      {/* CONTENEDOR PRINCIPAL */}

      <div
        className="
          relative w-full overflow-hidden
          h-[85svh] min-h-[550px]
          sm:h-[90svh]
          lg:h-screen
        "
      >
        {/* FOTOGRAFÍA FINAL */}

        <motion.img
          src={imagenConfig.src}
          alt="Emilio y Viviana"
          className="
            imagen-separacion
            absolute inset-0
            h-full w-full
            object-cover
          "
          initial={{
            scale: 1.05,
          }}
          whileInView={{
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 2,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        {/* POSICIÓN RESPONSIVA DE LA IMAGEN */}

        <style>
          {`
            .imagen-separacion {
              object-position: ${imagenConfig.mobile};
            }

            @media (min-width: 640px) {
              .imagen-separacion {
                object-position: ${imagenConfig.tablet};
              }
            }

            @media (min-width: 1024px) {
              .imagen-separacion {
                object-position: ${imagenConfig.desktop};
              }
            }
          `}
        </style>

        {/* DEGRADADO INFERIOR SUTIL */}

        <div
          className="
            pointer-events-none
            absolute bottom-0 left-0
            h-[30%] w-full
            bg-gradient-to-t
            from-black/40
            via-black/10
            to-transparent
          "
        />

        {/* INICIALES DE LOS NOVIOS */}

        <motion.div
          className="
            absolute inset-x-0 bottom-0 z-10
            flex items-center justify-center
            px-4 pb-1
            sm:pb-2
            lg:pb-2
          "
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 1.3,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <h2
            aria-label="Emilio y Viviana"
            className="
              flex items-baseline justify-center
              gap-3 whitespace-nowrap
              text-[7rem]
              font-normal leading-[0.95]
              sm:gap-5 sm:text-[9rem]
              md:text-[11rem]
              lg:gap-7 lg:text-[13rem]
              xl:text-[15rem]
            "
            style={{
              fontFamily: "'Pinyon Script', cursive",
              color: inicialesConfig.color,
              textShadow: "0 2px 15px rgba(0,0,0,0.2)",
            }}
          >
            <span>
              {inicialesConfig.primera}
            </span>

            <span className="text-[0.48em]">
              &amp;
            </span>

            <span>
              {inicialesConfig.segunda}
            </span>
          </h2>
        </motion.div>
      </div>
    </section>
  );
}