
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  HeartHandshake,
  LoaderCircle,
  MessageSquareText,
  Send,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";

// ==========================================
// CONFIGURACIÓN
// ==========================================

const API_URL = "https://script.google.com/macros/s/AKfycbx9919chtybG6wbza4qRh8pBCTUDfR_-9l2vos9hTGdc3A-eOx4Xvx2QGpWNgJlKtHg/exec";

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

function Separador() {
  return (
    <div
      className="flex items-center justify-center gap-4"
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-[#D5DCC3] sm:w-20" />

      <span className="h-2 w-2 rotate-45 border border-[#D5DCC3]" />

      <span className="h-px w-12 bg-[#D5DCC3] sm:w-20" />
    </div>
  );
}

// ==========================================
// ESTILOS DEL FORMULARIO
// ==========================================

const ESTILO_LABEL = `
  block
  text-[10px]
  font-medium
  uppercase
  tracking-[0.18em]
  text-[#626E45]
`;

const ESTILO_INPUT = `
  w-full
  border border-[#92A779]/60
  bg-[#FCFCF7]
  py-4 pl-12 pr-4
  text-base
  text-[#454F30]
  outline-none
  transition-colors
  placeholder:text-[#78895F]/75
  focus:border-[#454F30]
  disabled:opacity-60
`;

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function Confirmacion() {
  const [nombreInvitado, setNombreInvitado] =
    useState("");

  const [mensajeInvitado, setMensajeInvitado] =
    useState("");

  const [asistencia, setAsistencia] =
    useState("");

  const [invitados, setInvitados] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [enviado, setEnviado] =
    useState(false);

  // ==========================================
  // LIMPIAR MENSAJES
  // ==========================================

  const limpiarEstado = () => {
    setError("");
    setEnviado(false);
  };

  // ==========================================
  // SELECCIONAR ASISTENCIA
  // ==========================================

  const seleccionarAsistencia = (opcion) => {
    setAsistencia(opcion);

    if (opcion === "No podré asistir") {
      setInvitados("");
    }

    limpiarEstado();
  };

  // ==========================================
  // ENVIAR CONFIRMACIÓN A GOOGLE SHEETS
  // ==========================================

  const enviarConfirmacion = async (event) => {
    event.preventDefault();

    if (loading) return;

    const nombre = nombreInvitado
      .trim()
      .replace(/\s+/g, " ");

    const cantidad = Number(invitados);

    // VALIDAR NOMBRE

    if (!nombre) {
      setError("Escribe tu nombre completo.");
      return;
    }

    // VALIDAR ASISTENCIA

    if (
      asistencia !== "Sí asistiré" &&
      asistencia !== "No podré asistir"
    ) {
      setError(
        "Selecciona una opción de asistencia."
      );

      return;
    }

    // VALIDAR NÚMERO DE PERSONAS
    // SIN LÍMITE PREESTABLECIDO

    if (
      asistencia === "Sí asistiré" &&
      (
        invitados === "" ||
        !Number.isSafeInteger(cantidad) ||
        cantidad < 1
      )
    ) {
      setError(
        "Ingresa un número entero mayor a cero."
      );

      return;
    }

    // VALIDAR URL

    if (
      !API_URL.startsWith("https://") ||
      !API_URL.endsWith("/exec")
    ) {
      setError(
        "El formulario todavía no está disponible."
      );

      return;
    }

    setError("");
    setEnviado(false);
    setLoading(true);

    // ========================================
    // DATOS PARA GOOGLE SHEETS
    // ========================================

    const data = {
      nombre: nombre,
      asistencia: asistencia,
      invitados:
        asistencia === "Sí asistiré"
          ? cantidad
          : 0,
      mensaje: mensajeInvitado.trim(),
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },

        body: JSON.stringify(data),

        redirect: "follow",
      });

      if (!response.ok) {
        throw new Error(
          `Error HTTP: ${response.status}`
        );
      }

      const resultado = await response.json();

      if (resultado.ok !== true) {
        throw new Error(
          resultado.error ||
          "No fue posible guardar la confirmación."
        );
      }

      // CONFIRMACIÓN EXITOSA

      setEnviado(true);

      // LIMPIAR FORMULARIO

      setNombreInvitado("");
      setMensajeInvitado("");
      setAsistencia("");
      setInvitados("");

    } catch (err) {
      console.error(
        "Error al enviar confirmación:",
        err
      );

      setError(
        "No pudimos verificar tu confirmación. Inténtalo nuevamente."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="confirmacion"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[#454F30]
        px-6 py-20
        text-[#FCFCF7]
        sm:px-8 sm:py-24
        md:py-28
      "
    >
      {/* ======================================
          MARCOS DECORATIVOS
      ====================================== */}

      <div
        className="
          pointer-events-none
          absolute inset-3
          border border-[#D5DCC3]/40
          sm:inset-5
          md:inset-7
        "
      />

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

      <div className="relative z-10 mx-auto w-full max-w-4xl">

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
          {/* ICONO */}

          <div
            className="
              flex h-16 w-16
              items-center justify-center
              rounded-full
              border border-[#D5DCC3]/70
              sm:h-[76px]
              sm:w-[76px]
            "
          >
            <HeartHandshake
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
              tracking-[0.25em]
              text-[#D5DCC3]
              sm:text-[10px]
            "
            style={FUENTE_TEXTO}
          >
            Nos encantará contar contigo
          </p>

          {/* TÍTULO */}

          <h2
            className="
              mt-4
              max-w-[320px]
              text-[3rem]
              font-normal
              leading-[0.95]
              sm:max-w-none
              sm:text-6xl
              md:text-7xl
            "
            style={FUENTE_SERIF}
          >
            Confirma tu asistencia
          </h2>

          <div className="mt-7">
            <Separador />
          </div>

          {/* DESCRIPCIÓN */}

          <p
            className="
              mt-6
              max-w-[340px]
              text-[1.35rem]
              italic
              leading-relaxed
              text-[#FCFCF7]/90
              sm:max-w-xl
              sm:text-[1.5rem]
            "
            style={FUENTE_SERIF}
          >
            Ayúdanos a preparar cada detalle
            confirmando tu asistencia.
          </p>
        </motion.div>

        {/* ==================================
            FORMULARIO
        ================================== */}

        <motion.form
          onSubmit={enviarConfirmacion}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className="
            relative
            mx-auto mt-10
            w-full max-w-[600px]
            border border-[#D5DCC3]
            bg-[#FCFCF7]
            px-5 py-9
            text-[#454F30]
            sm:mt-14
            sm:px-10 sm:py-12
          "
          style={FUENTE_TEXTO}
        >
          {/* MARCO INTERIOR */}

          <div
            className="
              pointer-events-none
              absolute inset-2
              border border-[#92A779]/35
            "
          />

          <fieldset
            disabled={loading}
            className="relative z-10 min-w-0"
          >

            {/* ==================================
                NOMBRE DEL INVITADO
            ================================== */}

            <div>
              <label
                htmlFor="nombre-invitado"
                className={ESTILO_LABEL}
              >
                Nombre y apellido
              </label>

              <div className="relative mt-3">

                <UserRound
                  size={19}
                  strokeWidth={1.3}
                  className="
                    pointer-events-none
                    absolute left-4 top-1/2
                    -translate-y-1/2
                    text-[#78895F]
                  "
                />

                <input
                  id="nombre-invitado"
                  type="text"
                  autoComplete="name"
                  placeholder="Escribe tu nombre completo"
                  value={nombreInvitado}
                  maxLength={100}
                  required
                  onChange={(event) => {
                    setNombreInvitado(
                      event.target.value
                    );

                    limpiarEstado();
                  }}
                  className={ESTILO_INPUT}
                />
              </div>

              <p
                className="
                  mt-2
                  text-[11px]
                  leading-5
                  text-[#626E45]
                "
              >
                Utiliza el mismo nombre completo
                si deseas actualizar tu confirmación.
              </p>
            </div>

            {/* ==================================
                ASISTENCIA
            ================================== */}

            <fieldset className="mt-8 min-w-0">

              <legend className={ESTILO_LABEL}>
                ¿Podrás acompañarnos?
              </legend>

              <div
                className="
                  mt-4
                  grid grid-cols-1
                  gap-3
                  sm:grid-cols-2
                "
              >
                {[
                  {
                    valor: "Sí asistiré",
                    texto:
                      "Será un gusto acompañarlos",
                    icono: Check,
                  },
                  {
                    valor: "No podré asistir",
                    texto:
                      "Estaré presente de corazón",
                    icono: X,
                  },
                ].map((opcion) => {
                  const Icon = opcion.icono;

                  const seleccionado =
                    asistencia === opcion.valor;

                  return (
                    <button
                      key={opcion.valor}
                      type="button"
                      aria-pressed={seleccionado}
                      onClick={() =>
                        seleccionarAsistencia(
                          opcion.valor
                        )
                      }
                      className={`
                        flex min-h-[80px]
                        items-center gap-3
                        border px-4 py-4
                        text-left
                        transition-colors
                        duration-300
                        ${
                          seleccionado
                            ? "border-[#626E45] bg-[#626E45] text-[#FCFCF7]"
                            : "border-[#92A779]/60 bg-[#FCFCF7] text-[#454F30] hover:bg-[#D5DCC3]/35"
                        }
                      `}
                    >
                      <span
                        className={`
                          flex h-9 w-9
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          border
                          ${
                            seleccionado
                              ? "border-[#D5DCC3]"
                              : "border-[#92A779]"
                          }
                        `}
                      >
                        <Icon
                          size={17}
                          strokeWidth={1.5}
                        />
                      </span>

                      <span>

                        <span
                          className="
                            block text-xl
                            leading-tight
                          "
                          style={FUENTE_SERIF}
                        >
                          {opcion.valor}
                        </span>

                        <span
                          className={`
                            mt-1 block
                            text-[10px]
                            leading-4
                            ${
                              seleccionado
                                ? "text-[#FCFCF7]/80"
                                : "text-[#626E45]"
                            }
                          `}
                        >
                          {opcion.texto}
                        </span>

                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* ==================================
                NÚMERO DE PERSONAS
                CAMPO ABIERTO SIN LÍMITE
            ================================== */}

            <AnimatePresence initial={false}>
              {asistencia === "Sí asistiré" && (
                <motion.div
                  initial={{
                    opacity: 0,
                    height: 0,
                  }}
                  animate={{
                    opacity: 1,
                    height: "auto",
                  }}
                  exit={{
                    opacity: 0,
                    height: 0,
                  }}
                  transition={{
                    duration: 0.35,
                  }}
                  className="overflow-hidden"
                >
                  <div className="pt-8 pb-1">

                    <label
                      htmlFor="numero-invitados"
                      className={ESTILO_LABEL}
                    >
                      Número de personas
                    </label>

                    <div className="relative mt-3">

                      <UsersRound
                        size={19}
                        strokeWidth={1.3}
                        className="
                          pointer-events-none
                          absolute left-4 top-1/2
                          -translate-y-1/2
                          text-[#78895F]
                        "
                      />

                      <input
                        id="numero-invitados"
                        type="number"
                        inputMode="numeric"
                        min="1"
                        step="1"
                        required={
                          asistencia === "Sí asistiré"
                        }
                        disabled={
                          loading ||
                          asistencia !== "Sí asistiré"
                        }
                        placeholder="Escribe la cantidad"
                        value={invitados}
                        onChange={(event) => {
                          setInvitados(
                            event.target.value
                          );

                          limpiarEstado();
                        }}
                        className={`
                          ${ESTILO_INPUT}
                          [appearance:textfield]
                          [&::-webkit-inner-spin-button]:appearance-none
                          [&::-webkit-outer-spin-button]:appearance-none
                        `}
                      />

                    </div>

                    <p
                      className="
                        mt-2
                        text-[11px]
                        leading-5
                        text-[#626E45]
                      "
                    >
                      Escribe el número total de
                      personas que asistirán,
                      incluyéndote.
                    </p>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ==================================
                MENSAJE PARA LOS NOVIOS
            ================================== */}

            <div className="mt-8">

              <label
                htmlFor="mensaje-invitado"
                className={ESTILO_LABEL}
              >
                Mensaje para los novios
              </label>

              <div className="relative mt-3">

                <MessageSquareText
                  size={18}
                  strokeWidth={1.3}
                  className="
                    pointer-events-none
                    absolute left-4 top-5
                    text-[#78895F]
                  "
                />

                <textarea
                  id="mensaje-invitado"
                  placeholder="Escribe un mensaje especial (opcional)"
                  value={mensajeInvitado}
                  maxLength={300}
                  rows={4}
                  onChange={(event) => {
                    setMensajeInvitado(
                      event.target.value
                    );

                    limpiarEstado();
                  }}
                  className={`
                    ${ESTILO_INPUT}
                    resize-none
                    leading-7
                  `}
                />

              </div>

              <p
                className="
                  mt-2
                  text-right
                  text-[10px]
                  text-[#78895F]
                "
              >
                {mensajeInvitado.length}/300
              </p>

            </div>

            {/* ==================================
                MENSAJES DE ERROR Y ÉXITO
            ================================== */}

            <div
              aria-live="polite"
              className="mt-5"
            >
              <AnimatePresence mode="wait">

                {/* ERROR */}

                {error && (
                  <motion.div
                    key="error"
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -8,
                    }}
                    className="
                      flex items-center
                      justify-center
                      gap-2
                      border border-red-200
                      bg-red-50
                      p-3
                      text-center
                      text-xs
                      leading-5
                      text-red-800
                    "
                  >
                    <X
                      size={17}
                      className="shrink-0"
                    />

                    {error}
                  </motion.div>
                )}

                {/* CONFIRMACIÓN EXITOSA */}

                {enviado && (
                  <motion.div
                    key="success"
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -8,
                    }}
                    className="
                      flex flex-col
                      items-center
                      justify-center
                      gap-3
                      border border-[#92A779]
                      bg-[#D5DCC3]/40
                      px-4 py-6
                      text-center
                      text-[#454F30]
                    "
                  >
                    <div
                      className="
                        flex h-12 w-12
                        items-center
                        justify-center
                        rounded-full
                        bg-[#626E45]
                        text-[#FCFCF7]
                      "
                    >
                      <Check
                        size={24}
                        strokeWidth={1.5}
                      />
                    </div>

                    <div>

                      <p
                        className="text-2xl"
                        style={FUENTE_SERIF}
                      >
                        ¡Confirmación registrada!
                      </p>

                      <p
                        className="
                          mt-2
                          text-xs
                          leading-5
                        "
                      >
                        Gracias por responder
                        nuestra invitación.
                      </p>

                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* ==================================
                BOTÓN ENVIAR
            ================================== */}

            <button
              type="submit"
              disabled={loading}
              className="
                mx-auto mt-6
                flex min-h-[54px]
                w-full
                items-center
                justify-center
                gap-3
                border border-[#454F30]
                bg-[#454F30]
                px-4 py-4
                text-[10px]
                font-medium
                uppercase
                tracking-[0.18em]
                text-[#FCFCF7]
                transition-colors
                duration-300
                hover:bg-[#626E45]
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />

                  Enviando confirmación
                </>
              ) : (
                <>
                  <Send
                    size={17}
                    strokeWidth={1.4}
                  />

                  Enviar confirmación
                </>
              )}
            </button>

            {/* MENSAJE DEL FORMULARIO */}

            <p
              className="
                mx-auto mt-7
                max-w-sm
                text-center
                text-xl
                italic
                leading-relaxed
                text-[#626E45]
              "
              style={FUENTE_SERIF}
            >
              Tu confirmación nos ayudará
              a preparar cada detalle con
              mucho cariño.
            </p>

          </fieldset>
        </motion.form>

        {/* ==================================
            MENSAJE FINAL
        ================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            mt-10
            flex flex-col
            items-center
            text-center
          "
        >
          <p
            className="
              text-2xl
              italic
              text-[#D5DCC3]
            "
            style={FUENTE_SERIF}
          >
            Gracias por ser parte de nuestro gran día.
          </p>

          <p
            className="
              mt-5
              text-[2.8rem]
              text-[#FCFCF7]
              sm:text-[3.5rem]
            "
            style={{
              fontFamily:
                "'Pinyon Script', cursive",
            }}
          >
            Emilio & Viviana
          </p>

          <div className="mt-6">
            <Separador />
          </div>

        </motion.div>
      </div>
    </section>
  );
}
