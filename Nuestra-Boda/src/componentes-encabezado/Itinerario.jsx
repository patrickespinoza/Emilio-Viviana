import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Wine,
  UtensilsCrossed,
  Music2,
  Heart,
} from "lucide-react";

// ==========================================
// CONFIGURACIÓN DEL ITINERARIO
// ==========================================

const events = [
  {
    time: "2:00",
    period: "p. m.",
    title: "Discurso de bodas",
    icon: BookOpen,
  },
  {
    time: "6:00",
    period: "p. m.",
    title: "Recepción",
    icon: Wine,
  },
  {
    time: "6:50",
    period: "p. m.",
    title: "Cena",
    icon: UtensilsCrossed,
  },
  {
    time: "8:30",
    period: "p. m.",
    title: "Baile",
    icon: Music2,
  },
  {
    time: "11:00",
    period: "p. m.",
    title: "Conclusión",
    icon: Heart,
  },
];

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
// COMPONENTE PRINCIPAL
// ==========================================

const ItinerarioPremium = () => {
  return (
    <section
      id="itinerario"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[#FCFCF7]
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

      {/* ======================================
          CONTENIDO PRINCIPAL
      ====================================== */}

      <div
        className="
          relative z-10
          mx-auto
          w-full max-w-4xl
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
            flex max-w-2xl
            flex-col items-center
            text-center
          "
        >
          {/* SUBTÍTULO */}

          <p
            className="
              text-[9px]
              uppercase
              tracking-[0.3em]
              text-[#26351F]
              sm:text-[10px]
              sm:tracking-[0.4em]
            "
            style={FUENTE_TEXTO}
          >
            Programa de celebración
          </p>

          {/* TÍTULO */}

          <h2
            className="
              mt-4
              text-[3.2rem]
              font-normal
              leading-none
              text-[#26351F]
              sm:text-6xl
              md:text-7xl
            "
            style={FUENTE_SERIF}
          >
            Itinerario
          </h2>

          {/* SEPARADOR */}

          <div className="mt-6">
            <Separador />
          </div>

          {/* DESCRIPCIÓN */}

          <p
            className="
              mt-6
              max-w-[320px]
              text-[1.3rem]
              italic
              leading-relaxed
              text-[#26351F]
              sm:max-w-xl
              sm:text-[1.5rem]
            "
            style={FUENTE_SERIF}
          >
            Cada momento ha sido preparado
            para compartirlo contigo.
          </p>
        </motion.div>

        {/* ======================================
            LÍNEA DE TIEMPO
        ====================================== */}

        <ol
          className="
            relative
            mx-auto mt-12
            w-full max-w-[340px]
            sm:mt-16
            sm:max-w-[420px]
            md:max-w-[480px]
          "
        >
          {events.map((event, index) => {
            const Icon = event.icon;

            return (
              <li
                key={event.title}
                className="
                  relative
                  grid
                  grid-cols-[68px_minmax(0,1fr)]
                  gap-5
                  sm:grid-cols-[86px_minmax(0,1fr)]
                  sm:gap-8
                "
              >
                {/* LÍNEA CONECTORA */}

                {index !== events.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="
                      absolute
                      bottom-[-34px]
                      left-[33.5px]
                      top-[34px]
                      w-px
                      bg-[#92A779]
                      sm:bottom-[-43px]
                      sm:left-[42.5px]
                      sm:top-[43px]
                    "
                  />
                )}

                {/* ==================================
                    ICONO DEL EVENTO
                ================================== */}

                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.8,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.3,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 0.1,
                  }}
                  className="
                    relative z-10
                    flex h-[68px] w-[68px]
                    items-center justify-center
                    rounded-full
                    border border-[#92A779]
                    bg-[#92A779]
                    text-[#26351F]
                    sm:h-[86px] sm:w-[86px]
                  "
                >
                  <Icon
                    size={29}
                    strokeWidth={1.15}
                    aria-hidden="true"
                  />
                </motion.div>

                {/* ==================================
                    INFORMACIÓN DEL EVENTO
                ================================== */}

                <motion.div
                  initial={{
                    opacity: 0,
                    x: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.3,
                  }}
                  transition={{
                    duration: 0.8,
                    delay: 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`
                    flex min-h-[68px]
                    flex-col justify-center
                    sm:min-h-[86px]
                    ${
                      index !== events.length - 1
                        ? "mb-9 sm:mb-12"
                        : ""
                    }
                  `}
                >
                  {/* HORA */}

                  <div
                    className="
                      flex items-baseline
                      gap-2
                      text-[#26351F]
                    "
                  >
                    <span
                      className="
                        text-[1.8rem]
                        font-medium
                        leading-none
                        sm:text-[2.2rem]
                      "
                      style={FUENTE_SERIF}
                    >
                      {event.time}
                    </span>

                    <span
                      className="
                        text-[10px]
                        tracking-[0.12em]
                        sm:text-[11px]
                      "
                      style={FUENTE_TEXTO}
                    >
                      {event.period}
                    </span>
                  </div>

                  {/* NOMBRE DEL EVENTO */}

                  <h3
                    className="
                      mt-2
                      text-[1.8rem]
                      font-normal
                      leading-tight
                      text-[#26351F]
                      sm:text-[2.3rem]
                      md:text-[2.5rem]
                    "
                    style={FUENTE_SERIF}
                  >
                    {event.title}
                  </h3>
                </motion.div>
              </li>
            );
          })}
        </ol>

        {/* ======================================
            MENSAJE FINAL
        ====================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            mx-auto mt-14
            flex max-w-xl
            flex-col items-center
            text-center
            sm:mt-16
          "
        >
          {/* LÍNEA DECORATIVA */}

          <span
            className="
              h-px w-16
              bg-[#92A779]
            "
          />

          {/* PRIMERA FRASE */}

          <p
            className="
              mt-6
              text-[9px]
              uppercase
              tracking-[0.4em]
              text-[#26351F]
              sm:text-[10px]
            "
            style={FUENTE_TEXTO}
          >
            Te esperamos
          </p>

          {/* SEGUNDA FRASE */}

          <p
            className="
              mt-3
              max-w-[300px]
              text-[1.7rem]
              italic
              leading-tight
              text-[#26351F]
              sm:max-w-none
              sm:text-[2rem]
            "
            style={FUENTE_SERIF}
          >
            para celebrar juntos cada instante
          </p>

          {/* SEPARADOR FINAL */}

          <div className="mt-7">
            <Separador />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ItinerarioPremium;