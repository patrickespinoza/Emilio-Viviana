
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gift,
  Mail,
  Copy,
  Check,
  X,
  Landmark,
  Heart,
  ArrowUpRight,
} from "lucide-react";

// ==========================================
// DATOS BANCARIOS
// ==========================================

const DATOS_BANCARIOS = {
  banco: "Banorte",
  titular: "Emilio De León",
  cuenta: "4189143335632942",
};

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
// RAMA DE OLIVO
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
      <span className="h-px w-12 bg-[#92A779] sm:w-16" />

      <span className="h-2 w-2 rotate-45 border border-[#78895F]" />

      <span className="h-px w-12 bg-[#92A779] sm:w-16" />
    </div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function Regalos() {
  const [mostrarModal, setMostrarModal] =
    useState(false);

  const [copiado, setCopiado] =
    useState(false);

  const [errorCopia, setErrorCopia] =
    useState(false);

  // ==========================================
  // FORMATEAR NÚMERO
  // ==========================================

  const cuentaFormateada =
    DATOS_BANCARIOS.cuenta
      .replace(/\D/g, "")
      .replace(/(.{4})/g, "$1 ")
      .trim();

  // ==========================================
  // COPIAR DATOS BANCARIOS
  // ==========================================

  const copiarCuenta = async () => {
    try {
      await navigator.clipboard.writeText(
        DATOS_BANCARIOS.cuenta
      );

      setCopiado(true);
      setErrorCopia(false);
    } catch (error) {
      setCopiado(false);
      setErrorCopia(true);
    }
  };

  useEffect(() => {
    if (!copiado) return;

    const timer = setTimeout(() => {
      setCopiado(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, [copiado]);

  // ==========================================
  // BLOQUEAR SCROLL DEL FONDO
  // ==========================================

  useEffect(() => {
    if (!mostrarModal) return;

    const overflowAnterior =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const cerrarConEscape = (event) => {
      if (event.key === "Escape") {
        setMostrarModal(false);
      }
    };

    window.addEventListener(
      "keydown",
      cerrarConEscape
    );

    return () => {
      document.body.style.overflow =
        overflowAnterior;

      window.removeEventListener(
        "keydown",
        cerrarConEscape
      );
    };
  }, [mostrarModal]);

  const abrirModal = () => {
    setCopiado(false);
    setErrorCopia(false);
    setMostrarModal(true);
  };

  return (
    <>
      {/* ======================================
          SECCIÓN MESA DE REGALOS
      ====================================== */}

      <section
        id="regalos"
        className="
          relative isolate
          w-full overflow-hidden
          bg-[#FCFCF7]
          px-6 py-20
          text-[#454F30]
          sm:px-8 sm:py-24
          md:py-28
        "
      >
        {/* MARCOS DECORATIVOS */}

        <div
          className="
            pointer-events-none
            absolute inset-3
            border border-[#92A779]/50
            sm:inset-5
            md:inset-7
          "
        />

        <div
          className="
            pointer-events-none
            absolute inset-[18px]
            border border-[#92A779]/20
            sm:inset-7
            md:inset-9
          "
        />

        {/* DECORACIONES BOTÁNICAS */}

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
            mx-auto w-full max-w-5xl
          "
        >
          {/* ==================================
              ENCABEZADO
          ================================== */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            className="
              mx-auto flex max-w-2xl
              flex-col items-center
              text-center
            "
          >
            <div
              className="
                flex h-16 w-16
                items-center justify-center
                rounded-full
                border border-[#92A779]
                text-[#626E45]
                sm:h-[76px] sm:w-[76px]
              "
            >
              <Gift
                size={30}
                strokeWidth={1.15}
              />
            </div>

            <p
              className="
                mt-6
                text-[9px]
                uppercase
                tracking-[0.25em]
                text-[#78895F]
                sm:text-[10px]
                sm:tracking-[0.35em]
              "
              style={FUENTE_TEXTO}
            >
              Un detalle para nuestro futuro
            </p>

            <h2
              className="
                mt-4
                text-[3rem]
                font-normal leading-none
                text-[#454F30]
                sm:text-6xl
                md:text-7xl
              "
              style={FUENTE_SERIF}
            >
              Mesa de regalos
            </h2>

            <div className="mt-6">
              <Separador />
            </div>

            <p
              className="
                mt-6
                max-w-[350px]
                text-[1.3rem]
                italic leading-relaxed
                text-[#626E45]
                sm:max-w-xl
                sm:text-[1.5rem]
              "
              style={FUENTE_SERIF}
            >
              Tu presencia es nuestro mejor
              regalo, pero si deseas tener un
              detalle con nosotros, te
              compartimos estas opciones.
            </p>
          </motion.div>

          {/* ==================================
              OPCIONES DE REGALOS
          ================================== */}

          <div
            className="
              mx-auto mt-12
              grid w-full max-w-4xl
              grid-cols-1
              divide-y divide-[#92A779]/40
              sm:mt-16
              md:grid-cols-2
              md:divide-x md:divide-y-0
            "
          >
            {/* ==================================
                OPCIÓN 1: REGALOS Y SOBRES
            ================================== */}

            <motion.article
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{
                once: true,
                amount: 0.2,
              }}
              className="
                flex flex-col
                items-center justify-center
                px-4 pb-10 pt-2
                text-center
                sm:px-8
                md:py-8
              "
            >
              {/* ICONOS */}

              <div
                className="
                  flex items-center
                  justify-center gap-4
                  text-[#626E45]
                "
              >
                <Gift
                  size={42}
                  strokeWidth={1.05}
                />

                <span
                  className="
                    h-10 w-px
                    bg-[#92A779]/50
                  "
                />

                <Mail
                  size={42}
                  strokeWidth={1.05}
                />
              </div>

              {/* TÍTULO */}

              <h3
                className="
                  mt-6
                  text-[2.3rem]
                  font-normal leading-tight
                  text-[#454F30]
                  sm:text-[2.7rem]
                "
                style={FUENTE_SERIF}
              >
                Regalos y sobres
              </h3>

              <span
                className="
                  mt-4 h-px w-12
                  bg-[#92A779]
                "
              />

              {/* DESCRIPCIÓN */}

              <p
                className="
                  mt-5 max-w-[320px]
                  text-sm font-normal
                  leading-7
                  text-[#626E45]
                "
                style={FUENTE_TEXTO}
              >
                Durante nuestra celebración
                tendremos una mesa para recibir
                sus regalos, así como sobres
                para quienes deseen obsequiarnos
                efectivo.
              </p>

              <p
                className="
                  mt-5 text-xl italic
                  text-[#78895F]
                "
                style={FUENTE_SERIF}
              >
                Recibiremos cada detalle con cariño.
              </p>
            </motion.article>

            {/* ==================================
                OPCIÓN 2: TRANSFERENCIA BANCARIA
            ================================== */}

            <motion.article
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{
                once: true,
                amount: 0.2,
              }}
              className="
                flex flex-col
                items-center justify-center
                px-4 pb-2 pt-10
                text-center
                sm:px-8
                md:py-8
              "
            >
              {/* ICONO */}

              <Landmark
                size={47}
                strokeWidth={1.05}
                className="text-[#626E45]"
              />

              {/* TÍTULO */}

              <h3
                className="
                  mt-6
                  text-[2.3rem]
                  font-normal leading-tight
                  text-[#454F30]
                  sm:text-[2.7rem]
                "
                style={FUENTE_SERIF}
              >
                Transferencia bancaria
              </h3>

              <span
                className="
                  mt-4 h-px w-12
                  bg-[#92A779]
                "
              />

              {/* DESCRIPCIÓN */}

              <p
                className="
                  mt-5 max-w-[320px]
                  text-sm font-normal
                  leading-7
                  text-[#626E45]
                "
                style={FUENTE_TEXTO}
              >
                Si prefieres realizar una
                transferencia, ponemos a tu
                disposición nuestros datos
                bancarios.
              </p>

              {/* BOTÓN */}

              <button
                type="button"
                onClick={abrirModal}
                aria-haspopup="dialog"
                className="
                  group mt-7
                  inline-flex
                  items-center justify-center
                  gap-3
                  border border-[#454F30]
                  bg-[#454F30]
                  px-6 py-4
                  text-[10px]
                  font-medium uppercase
                  tracking-[0.15em]
                  text-[#FCFCF7]
                  transition-colors
                  duration-300
                  hover:bg-[#626E45]
                "
                style={FUENTE_TEXTO}
              >
                Ver datos bancarios

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.4}
                  className="
                    transition-transform
                    duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                />
              </button>
            </motion.article>
          </div>

          {/* ==================================
              MENSAJE FINAL
          ================================== */}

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
            <Heart
              size={22}
              strokeWidth={1.15}
              className="text-[#78895F]"
            />

            <p
              className="
                mt-5
                max-w-[340px]
                text-[1.4rem]
                italic leading-relaxed
                text-[#454F30]
                sm:max-w-lg
                sm:text-[1.7rem]
              "
              style={FUENTE_SERIF}
            >
              Gracias por ser parte de esta
              nueva etapa de nuestras vidas.
            </p>

            <div className="mt-6">
              <Separador />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ======================================
          MODAL DE DATOS BANCARIOS
      ====================================== */}

      <AnimatePresence>
        {mostrarModal && (
          <motion.div
            className="
              fixed inset-0 z-[100]
              flex items-center justify-center
              overflow-y-auto
              bg-black/65
              px-4 py-6
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() =>
              setMostrarModal(false)
            }
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="datos-bancarios-title"
              className="
                relative my-auto
                w-full max-w-[460px]
                overflow-hidden
                border border-[#92A779]
                bg-[#FCFCF7]
                text-[#454F30]
              "
              initial={{
                opacity: 0,
                y: 25,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 20,
                scale: 0.96,
              }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(event) =>
                event.stopPropagation()
              }
            >
              {/* MARCO INTERIOR */}

              <div
                className="
                  pointer-events-none
                  absolute inset-3 z-10
                  border border-[#92A779]/45
                "
              />

              {/* BOTÓN CERRAR */}

              <button
                type="button"
                autoFocus
                onClick={() =>
                  setMostrarModal(false)
                }
                aria-label="Cerrar datos bancarios"
                className="
                  absolute right-5 top-5 z-30
                  flex h-9 w-9
                  items-center justify-center
                  rounded-full
                  border border-[#92A779]
                  bg-[#FCFCF7]
                  text-[#454F30]
                  transition-colors
                  hover:bg-[#454F30]
                  hover:text-[#FCFCF7]
                "
              >
                <X
                  size={18}
                  strokeWidth={1.5}
                />
              </button>

              {/* CONTENIDO DEL MODAL */}

              <div
                className="
                  relative z-20
                  max-h-[85vh]
                  overflow-y-auto
                  overscroll-contain
                  px-6 py-10
                  text-center
                  sm:px-9
                "
              >
                {/* ENCABEZADO */}

                <div
                  className="
                    mx-auto flex h-14 w-14
                    items-center justify-center
                    rounded-full
                    border border-[#92A779]
                    text-[#626E45]
                  "
                >
                  <Landmark
                    size={25}
                    strokeWidth={1.2}
                  />
                </div>

                <p
                  className="
                    mt-5
                    text-[9px]
                    uppercase
                    tracking-[0.25em]
                    text-[#78895F]
                  "
                  style={FUENTE_TEXTO}
                >
                  Un detalle para nosotros
                </p>

                <h2
                  id="datos-bancarios-title"
                  className="
                    mt-3
                    text-[2.6rem]
                    font-normal leading-none
                    text-[#454F30]
                  "
                  style={FUENTE_SERIF}
                >
                  Datos bancarios
                </h2>

                <div className="mt-5">
                  <Separador />
                </div>

                {/* ==================================
                    TARJETA BANCARIA
                ================================== */}

                <div
                  className="
                    relative mt-8
                    overflow-hidden
                    border border-[#626E45]
                    bg-[#454F30]
                    px-5 py-7
                    text-left text-[#FCFCF7]
                    sm:px-7
                  "
                >
                  {/* MARCO DE LA TARJETA */}

                  <div
                    className="
                      pointer-events-none
                      absolute inset-2
                      border border-[#D5DCC3]/25
                    "
                  />

                  {/* BANCO */}

                  <div
                    className="
                      relative
                      flex items-start
                      justify-between gap-4
                    "
                  >
                    <div>
                      <p
                        className="
                          text-[9px]
                          uppercase
                          tracking-[0.25em]
                          text-[#D5DCC3]
                        "
                        style={FUENTE_TEXTO}
                      >
                        Banco
                      </p>

                      <p
                        className="
                          mt-2
                          text-3xl
                          font-medium
                        "
                        style={FUENTE_SERIF}
                      >
                        {DATOS_BANCARIOS.banco}
                      </p>
                    </div>

                    <Landmark
                      size={26}
                      strokeWidth={1.2}
                      className="text-[#D5DCC3]"
                    />
                  </div>

                  {/* TITULAR */}

                  <div className="relative mt-7">
                    <p
                      className="
                        text-[9px]
                        uppercase
                        tracking-[0.25em]
                        text-[#D5DCC3]
                      "
                      style={FUENTE_TEXTO}
                    >
                      Titular
                    </p>

                    <p
                      className="
                        mt-2 text-sm
                        uppercase
                        tracking-[0.12em]
                        sm:text-base
                      "
                      style={FUENTE_TEXTO}
                    >
                      {DATOS_BANCARIOS.titular}
                    </p>
                  </div>

                  {/* NÚMERO PARA TRANSFERENCIAS */}

                  <div
                    className="
                      relative mt-6
                      border-t
                      border-[#D5DCC3]/25
                      pt-5
                    "
                  >
                    <p
                      className="
                        text-[9px]
                        uppercase
                        tracking-[0.2em]
                        text-[#D5DCC3]
                      "
                      style={FUENTE_TEXTO}
                    >
                      Número para transferencias
                    </p>

                    <p
                      className="
                        mt-3
                        select-all
                        break-words
                        font-mono
                        text-[clamp(0.85rem,3.7vw,1.15rem)]
                        tracking-[0.04em]
                        text-[#FCFCF7]
                      "
                    >
                      {cuentaFormateada}
                    </p>
                  </div>

                  {/* BOTÓN COPIAR */}

                  <button
                    type="button"
                    onClick={copiarCuenta}
                    className="
                      relative mt-6
                      flex w-full
                      items-center justify-center
                      gap-3
                      border border-[#FCFCF7]
                      bg-[#FCFCF7]
                      px-4 py-3
                      text-[10px]
                      font-medium uppercase
                      tracking-[0.15em]
                      text-[#454F30]
                      transition-colors
                      duration-300
                      hover:bg-[#D5DCC3]
                    "
                    style={FUENTE_TEXTO}
                  >
                    {copiado ? (
                      <>
                        <Check size={17} />
                        Número copiado
                      </>
                    ) : (
                      <>
                        <Copy
                          size={16}
                          strokeWidth={1.5}
                        />
                        Copiar número
                      </>
                    )}
                  </button>
                </div>

                {/* MENSAJE DE COPIADO */}

                <p
                  aria-live="polite"
                  className="
                    mt-4 min-h-[18px]
                    text-xs
                    text-[#626E45]
                  "
                  style={FUENTE_TEXTO}
                >
                  {copiado
                    ? "¡Número copiado correctamente!"
                    : errorCopia
                    ? "Selecciona el número para copiarlo manualmente."
                    : "Verifica los datos antes de transferir."}
                </p>

                {/* AGRADECIMIENTO */}

                <Heart
                  size={20}
                  strokeWidth={1.2}
                  className="
                    mx-auto mt-5
                    text-[#78895F]
                  "
                />

                <p
                  className="
                    mx-auto mt-3
                    max-w-xs
                    text-xl italic
                    leading-relaxed
                    text-[#626E45]
                  "
                  style={FUENTE_SERIF}
                >
                  Gracias por acompañarnos y
                  compartir nuestra felicidad.
                </p>

                <div className="mt-5">
                  <Separador />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
