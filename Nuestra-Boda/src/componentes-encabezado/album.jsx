
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  ArrowUpRight,
  X,
  Copy,
  Check,
  Download,
} from "lucide-react";

// ==========================================
// CONFIGURACIÓN DEL ÁLBUM
// ==========================================

const CONFIG_ALBUM = {
  imagen: "/album.png",
  qr: "/qr.jpg",
  aplicacion: "Wedshoots",
  codigo: "MX46002589",
  descarga:
    "https://apps.apple.com/mx/app/wedshoots/id660256196",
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
        stroke="#C3CCA7"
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
                  : "#C3CCA7"
              }
              stroke="#D5DCC3"
              strokeWidth="0.5"
            />

            <path
              d="M0 0 Q38 -4 48 -40 Q8 -32 0 0"
              fill={
                i % 2 === 0
                  ? "#78895F"
                  : "#A8B68C"
              }
              stroke="#D5DCC3"
              strokeWidth="0.5"
            />

            <path
              d="M0 0 L-42 -32 M0 0 L42 -33"
              stroke="#FCFCF7"
              strokeWidth="0.6"
              opacity="0.6"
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

function Separador({ claro = false }) {
  const color = claro ? "#D5DCC3" : "#92A779";

  return (
    <div
      className="flex items-center justify-center gap-4"
      aria-hidden="true"
    >
      <span
        className="h-px w-12 sm:w-16"
        style={{ backgroundColor: color }}
      />

      <span
        className="h-2 w-2 rotate-45 border"
        style={{ borderColor: color }}
      />

      <span
        className="h-px w-12 sm:w-16"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function AlbumCompartido() {
  const [open, setOpen] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [errorCopia, setErrorCopia] = useState(false);

  // ==========================================
  // BLOQUEAR SCROLL AL ABRIR EL MODAL
  // ==========================================

  useEffect(() => {
    if (!open) return;

    const overflowAnterior =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const cerrarConEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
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
  }, [open]);

  // ==========================================
  // COPIAR CÓDIGO DEL ÁLBUM
  // ==========================================

  const copiarCodigo = async () => {
    try {
      await navigator.clipboard.writeText(
        CONFIG_ALBUM.codigo
      );

      setCopiado(true);
      setErrorCopia(false);
    } catch (error) {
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

  const abrirAlbum = () => {
    setCopiado(false);
    setErrorCopia(false);
    setOpen(true);
  };

  return (
    <>
      {/* ======================================
          SECCIÓN ÁLBUM COMPARTIDO
      ====================================== */}

      <section
        id="album-compartido"
        className="
          relative isolate
          w-full overflow-hidden
          bg-[#454F30]
          px-5 py-20
          text-[#FCFCF7]
          sm:px-8 sm:py-24
          md:py-28
        "
      >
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

        {/* DECORACIONES BOTÁNICAS */}

        <RamaOlivo
          className="
            absolute -left-12 -top-14
            w-[175px]
            rotate-90
            opacity-65
            sm:w-[220px]
            md:w-[300px]
          "
        />

        <RamaOlivo
          className="
            absolute -bottom-14 -right-12
            w-[175px]
            -rotate-90
            opacity-65
            sm:w-[220px]
            md:w-[300px]
          "
        />

        {/* CONTENIDO PRINCIPAL */}

        <div
          className="
            relative z-10
            mx-auto w-full max-w-5xl
            text-center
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
            "
          >
            {/* ICONO */}

            <div
              className="
                flex h-16 w-16
                items-center justify-center
                rounded-full
                border border-[#D5DCC3]/70
                text-[#FCFCF7]
                sm:h-[76px] sm:w-[76px]
              "
            >
              <Camera
                size={30}
                strokeWidth={1.15}
              />
            </div>

            {/* SUBTÍTULO */}

            <p
              className="
                mt-6
                text-[9px]
                uppercase
                tracking-[0.3em]
                text-[#D5DCC3]
                sm:text-[10px]
              "
              style={{
                fontFamily:
                  "'Montserrat', sans-serif",
              }}
            >
              Comparte tus recuerdos
            </p>

            {/* TÍTULO */}

            <h2
              className="
                mt-4
                text-[2.8rem]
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
              Álbum compartido
            </h2>

            <div className="mt-6">
              <Separador claro />
            </div>

            {/* DESCRIPCIÓN */}

            <p
              className="
                mt-6
                max-w-[340px]
                text-[1.35rem]
                italic leading-relaxed
                text-[#FCFCF7]/90
                sm:max-w-xl
                sm:text-[1.5rem]
              "
              style={{
                fontFamily:
                  "'Cormorant Garamond', Georgia, serif",
              }}
            >
              Cada fotografía será parte de los
              recuerdos que guardaremos de este día.
            </p>
          </motion.div>

          {/* ==================================
              IMAGEN DEL ÁLBUM
          ================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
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
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mx-auto mt-9
              w-full max-w-[420px]
              sm:mt-12
            "
          >
            <img
              src={CONFIG_ALBUM.imagen}
              alt="Fotografías del álbum compartido"
              loading="lazy"
              decoding="async"
              className="
                mx-auto block
                h-auto w-full
                object-contain
              "
            />
          </motion.div>

          {/* ==================================
              BOTÓN Y MENSAJE FINAL
          ================================== */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="
              mx-auto mt-8
              flex max-w-md
              flex-col items-center
            "
          >
            <p
              className="
                max-w-[320px]
                text-[1.2rem]
                leading-relaxed
                text-[#FCFCF7]/90
                sm:max-w-md
                sm:text-[1.4rem]
              "
              style={{
                fontFamily:
                  "'Cormorant Garamond', Georgia, serif",
              }}
            >
              Captura cada instante especial y
              comparte tus fotografías con nosotros.
            </p>

            {/* BOTÓN ABRIR ÁLBUM */}

            <button
              type="button"
              onClick={abrirAlbum}
              aria-haspopup="dialog"
              className="
                group mt-7
                inline-flex
                min-w-[230px]
                items-center justify-center
                gap-3
                border border-[#FCFCF7]
                bg-[#FCFCF7]
                px-8 py-4
                text-[10px]
                font-medium
                uppercase
                tracking-[0.2em]
                text-[#454F30]
                transition-colors
                duration-300
                hover:bg-[#D5DCC3]
              "
              style={{
                fontFamily:
                  "'Montserrat', sans-serif",
              }}
            >
              <Camera
                size={17}
                strokeWidth={1.4}
              />

              Abrir álbum

              <ArrowUpRight
                size={16}
                strokeWidth={1.4}
                className="
                  transition-transform
                  duration-300
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                "
              />
            </button>

            <p
              className="
                mt-6
                text-xl italic
                text-[#D5DCC3]
                sm:text-2xl
              "
              style={{
                fontFamily:
                  "'Cormorant Garamond', Georgia, serif",
              }}
            >
              Un día para recordar
            </p>
          </motion.div>
        </div>
      </section>

      {/* ======================================
          MODAL DEL ÁLBUM COMPARTIDO
      ====================================== */}

      <AnimatePresence>
        {open && (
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
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="album-modal-title"
              className="
                relative my-auto
                w-full max-w-[420px]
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
                onClick={() => setOpen(false)}
                aria-label="Cerrar álbum compartido"
                autoFocus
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
                  px-7 py-10
                  text-center
                  sm:px-9
                "
              >
                {/* ICONO */}

                <div
                  className="
                    mx-auto flex h-14 w-14
                    items-center justify-center
                    rounded-full
                    border border-[#92A779]
                    text-[#626E45]
                  "
                >
                  <Camera
                    size={25}
                    strokeWidth={1.2}
                  />
                </div>

                {/* ENCABEZADO */}

                <p
                  className="
                    mt-5
                    text-[9px]
                    uppercase
                    tracking-[0.25em]
                    text-[#78895F]
                  "
                  style={{
                    fontFamily:
                      "'Montserrat', sans-serif",
                  }}
                >
                  Comparte tus recuerdos
                </p>

                <h2
                  id="album-modal-title"
                  className="
                    mt-3
                    text-[2.5rem]
                    font-normal
                    leading-none
                    text-[#454F30]
                  "
                  style={{
                    fontFamily:
                      "'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  Álbum compartido
                </h2>

                <div className="mt-5">
                  <Separador />
                </div>

                {/* ==================================
                    PASO 1: DESCARGAR APLICACIÓN
                ================================== */}

                <div className="mt-7">
                  <p
                    className="
                      text-[9px]
                      uppercase
                      tracking-[0.25em]
                      text-[#78895F]
                    "
                  >
                    01 · Descarga la aplicación
                  </p>

                  <p
                    className="
                      mt-2
                      text-3xl
                      text-[#454F30]
                    "
                    style={{
                      fontFamily:
                        "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {CONFIG_ALBUM.aplicacion}
                  </p>

                  <a
                    href={CONFIG_ALBUM.descarga}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      mt-4
                      inline-flex
                      items-center justify-center
                      gap-2
                      border border-[#626E45]
                      bg-[#626E45]
                      px-6 py-3
                      text-[9px]
                      uppercase
                      tracking-[0.2em]
                      text-[#FCFCF7]
                      transition-colors
                      hover:bg-[#454F30]
                    "
                  >
                    <Download
                      size={15}
                      strokeWidth={1.5}
                    />

                    Descargar app
                  </a>
                </div>

                {/* ==================================
                    PASO 2: CÓDIGO DEL ÁLBUM
                ================================== */}

                <div
                  className="
                    mt-7
                    border-t border-[#92A779]/40
                    pt-6
                  "
                >
                  <p
                    className="
                      text-[9px]
                      uppercase
                      tracking-[0.25em]
                      text-[#78895F]
                    "
                  >
                    02 · Código del álbum
                  </p>

                  {/* CÓDIGO */}

                  <div
                    className="
                      mt-4
                      flex items-center
                      justify-between
                      gap-2
                      border border-[#92A779]
                      bg-[#D5DCC3]/30
                      px-4 py-3
                    "
                  >
                    <span
                      className="
                        flex-1
                        select-all
                        break-all
                        font-mono
                        text-lg
                        tracking-[0.12em]
                        text-[#454F30]
                        sm:text-xl
                      "
                    >
                      {CONFIG_ALBUM.codigo}
                    </span>

                    {/* COPIAR */}

                    <button
                      type="button"
                      onClick={copiarCodigo}
                      aria-label="Copiar código del álbum"
                      className="
                        flex h-9 w-9 shrink-0
                        items-center justify-center
                        border border-[#92A779]
                        bg-[#FCFCF7]
                        text-[#626E45]
                        transition-colors
                        hover:bg-[#626E45]
                        hover:text-[#FCFCF7]
                      "
                    >
                      {copiado ? (
                        <Check size={17} />
                      ) : (
                        <Copy size={17} />
                      )}
                    </button>
                  </div>

                  <p
                    aria-live="polite"
                    className="
                      mt-2 min-h-[16px]
                      text-[10px]
                      text-[#626E45]
                    "
                  >
                    {copiado
                      ? "¡Código copiado!"
                      : errorCopia
                      ? "Selecciona el código para copiarlo manualmente."
                      : "Copia el código para ingresar al álbum."}
                  </p>
                </div>

                {/* ==================================
                    PASO 3: CÓDIGO QR
                ================================== */}

                <div
                  className="
                    mt-5
                    border-t border-[#92A779]/40
                    pt-6
                  "
                >
                  <p
                    className="
                      text-[9px]
                      uppercase
                      tracking-[0.25em]
                      text-[#78895F]
                    "
                  >
                    03 · Escanea el código QR
                  </p>

                  <div
                    className="
                      mx-auto mt-4
                      w-fit
                      border border-[#92A779]
                      bg-white p-3
                    "
                  >
                    <img
                      src={CONFIG_ALBUM.qr}
                      alt="Código QR del álbum compartido"
                      className="
                        h-36 w-36
                        object-contain
                        sm:h-40 sm:w-40
                      "
                    />
                  </div>
                </div>

                {/* MENSAJE FINAL */}

                <p
                  className="
                    mx-auto mt-6
                    max-w-xs
                    text-lg italic
                    leading-relaxed
                    text-[#626E45]
                  "
                  style={{
                    fontFamily:
                      "'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  Gracias por ayudarnos a guardar
                  los mejores recuerdos de nuestro
                  gran día.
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
