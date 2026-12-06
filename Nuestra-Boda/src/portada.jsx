
import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Countdown from "./componentes-encabezado/encabeza-cuenta";

export default function Portada({
  mostrarContenido = false,
}) {
  const bajarContenido = () => {
    window.scrollTo({
      top:
        document.getElementById("portada")?.offsetHeight ||
        window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="portada"
      className="
        relative
        min-h-screen
        w-full
        overflow-hidden
        bg-black
        text-white
      "
    >
      {/* IMAGEN PRINCIPAL */}
      <motion.img
        src="/portada.jpeg"
        alt="Emilio y Viviana"
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
          object-[center_27%]
        "
        initial={{
          opacity: 0,
          scale: 1.08,
        }}
        animate={
          mostrarContenido
            ? {
                opacity: 1,
                scale: 1,
              }
            : {
                opacity: 0,
                scale: 1.08,
              }
        }
        transition={{
          opacity: {
            duration: 1.3,
          },
          scale: {
            duration: 8,
            ease: "easeOut",
          },
        }}
      />

      {/* OSCURECIMIENTO GENERAL */}
      <div
        className="
          absolute
          inset-0
          bg-black/20
        "
      />

      {/* DEGRADADO SUPERIOR */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-black/45
          via-transparent
          to-transparent
        "
      />

      {/* DEGRADADO INFERIOR */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/85
          via-black/20
          to-transparent
        "
      />

      {/* OSCURECIMIENTO LATERAL PARA COMPUTADORA */}
      <div
        className="
          absolute
          inset-0
          hidden
          bg-gradient-to-r
          from-black/35
          via-transparent
          to-black/15
          md:block
        "
      />

      {/* MARCOS */}
      <div
        className="
          pointer-events-none
          absolute
          inset-3
          z-20
          border
          border-white/30
          sm:inset-5
          md:inset-7
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          inset-[18px]
          z-20
          border
          border-white/10
          sm:inset-7
          md:inset-9
        "
      />

      {/* CONTENIDO SOBRE LA IMAGEN */}
      <motion.div
        className="
          relative
          z-10
          flex
          min-h-screen
          
          w-full
          flex-col
          items-center
          justify-between
          px-6
          pb-5
          pt-16
          text-center
          sm:px-8
          sm:pt-20
          md:justify-end
          md:pb-5
          md:pt-12
          lg:px-12
        "
        initial={{
          opacity: 0,
        }}
        animate={
          mostrarContenido
            ? {
                opacity: 1,
              }
            : {
                opacity: 0,
              }
        }
        transition={{
          duration: 1.2,
          delay: 0.2,
        }}
      >
        {/* ======================================
            NOMBRES DE LOS NOVIOS

            CELULAR: PARTE SUPERIOR
            COMPUTADORA: PARTE INFERIOR
        ====================================== */}

        <motion.h1
          className="
            flex
            w-full
            flex-nowrap
            items-baseline
            justify-center
            gap-2
            whitespace-nowrap
            font-serif
            text-[clamp(2.65rem,8.5vw,3.8rem)]
            font-normal
            leading-none
            tracking-[-0.095em]
            text-white
            drop-shadow-[0_4px_20px_rgba(0,0,0,0.55)]
            sm:gap-3
            md:mb-
            md:gap-5
            md:text-[4.5rem]
            lg:text-[6rem]
            xl:text-[7rem]
          "
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={
            mostrarContenido
              ? {
                  opacity: 1,
                  y: 0,
                }
              : {}
          }
          transition={{
            duration: 1.1,
            delay: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span>Emilio</span>

          <span
            className="
              font-cursiveDancing
              text-[0.65em]
              font-normal
              leading-none
              text-[#E6C98D]
              drop-shadow-md
            "
          >
            &
          </span>

          <span>Viviana</span>
        </motion.h1>

        {/* ======================================
            CONTENIDO INFERIOR
        ====================================== */}

        <div
          className="
            flex
            w-full
            max-w-3xl
            flex-col
            items-center
          "
        >
          {/* CUENTA REGRESIVA */}
          <motion.div
            className="
              w-full
              max-w-[620px]
              rounded-[24px]
              border
              border-white/25
              bg-black/20
              px-3
              py-4
              shadow-[0_18px_55px_rgba(0,0,0,0.22)]
              backdrop-blur-md
              sm:px-6
              sm:py-5
              md:py-3
            "
            initial={{
              opacity: 0,
              y: 25,
              scale: 0.97,
            }}
            animate={
              mostrarContenido
                ? {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }
                : {}
            }
            transition={{
              duration: 1,
              delay: 1,
            }}
          >
            <p
              className="
                mb-4
                text-[8px]
                uppercase
                tracking-[0.45em]
                text-white/75
                sm:text-[9px]
                md:mb-2
              "
            >
              Faltan
            </p>

            <Countdown targetDate="2027-02-21T00:00:00" />
          </motion.div>

          {/* BOTÓN BAJAR */}
          <motion.button
            type="button"
            onClick={bajarContenido}
            aria-label="Continuar hacia la invitación"
            className="
              mt-2
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              border
              border-white/50
              bg-black/10
              text-white
              backdrop-blur-sm
              transition
              duration-300
              hover:border-[#E6C98D]
              hover:bg-[#E6C98D]
              hover:text-[#433A34]
              md:mt-3
            "
            initial={{
              opacity: 0,
            }}
            animate={
              mostrarContenido
                ? {
                    opacity: 1,
                    y: [0, 4, 0],
                  }
                : {
                    opacity: 0,
                  }
            }
            transition={{
              opacity: {
                duration: 0.8,
                delay: 1.2,
              },
              y: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <ChevronDown
              size={18}
              strokeWidth={1.5}
            />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
