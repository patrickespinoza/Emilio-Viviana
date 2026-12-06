
import React, { useRef, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX, Pause, Play } from "lucide-react";

// ==========================================
// CONFIGURACIÓN EDITABLE
// ==========================================

const CONFIG_MUSICA = {
  cancion: "/musica.mp3",
  volumen: 0.45,
  nombres: "Emilio & Viviana",
};

// ==========================================
// RAMA DE OLIVO DECORATIVA
// ==========================================

function RamaOlivo({ className = "" }) {
  return (
    <svg
      viewBox="0 0 200 260"
      fill="none"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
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
          <g key={i} transform={`translate(${x} ${y})`}>
            <path
              d="M0 0 Q-48 -5 -48 -38 Q-8 -35 0 0"
              fill={i % 2 === 0 ? "#92A779" : "#C3CCA7"}
              stroke="#D5DCC3"
              strokeWidth="0.6"
            />

            <path
              d="M0 0 Q38 -4 48 -40 Q8 -32 0 0"
              fill={i % 2 === 0 ? "#78895F" : "#A8B68C"}
              stroke="#D5DCC3"
              strokeWidth="0.6"
            />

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
// DISCO DE VINILO
// ==========================================

function DiscoVinilo() {
  return (
    <div className="relative mx-auto h-[170px] w-[170px] sm:h-[210px] sm:w-[210px]">

      {/* DISCO GIRATORIO */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute inset-0
          overflow-hidden
          rounded-full
          border border-[#D5DCC3]/70
          bg-[#171B12]
        "
      >
        {/* SURCOS DEL VINILO */}
        {Array.from({ length: 15 }, (_, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-white/[0.09]"
            style={{
              inset: `${5 + i * 2.8}%`,
            }}
          />
        ))}

        {/* REFLEJO DEL VINILO */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "conic-gradient(from 35deg, transparent, rgba(255,255,255,0.07), transparent 35%, transparent 55%, rgba(255,255,255,0.05), transparent 85%)",
          }}
        />

        {/* ETIQUETA CENTRAL */}
        <div
          className="
            absolute left-1/2 top-1/2
            flex h-[31%] w-[31%]
            -translate-x-1/2 -translate-y-1/2
            items-center justify-center
            rounded-full
            border border-[#A8B68C]
            bg-[#E5E5D2]
          "
        >
          <div className="absolute inset-[7px] rounded-full border border-[#626E45]/40" />

          <div className="h-2.5 w-2.5 rounded-full bg-[#171B12]" />
        </div>
      </motion.div>

      {/* RAMA SOBRE EL DISCO */}
      <RamaOlivo
        className="
          absolute -bottom-3 -right-9
          z-10 w-[105px]
          rotate-[12deg]
          sm:w-[125px]
        "
      />
    </div>
  );
}

// ==========================================
// ONDAS MUSICALES
// ==========================================

function OndasMusicales() {
  const alturas = [
    5, 9, 15, 8, 22, 12, 30, 17, 38,
    24, 14, 32, 19, 10, 24, 13, 7, 12, 5,
  ];

  return (
    <div
      className="flex h-10 items-center justify-center gap-[3px]"
      aria-hidden="true"
    >
      {alturas.map((altura, i) => (
        <motion.span
          key={i}
          initial={{ scaleY: 0.6 }}
          animate={{ scaleY: [0.5, 1, 0.6, 0.5] }}
          transition={{
            duration: 0.9 + (i % 4) * 0.2,
            repeat: Infinity,
            delay: i * 0.07,
            ease: "easeInOut",
          }}
          className="w-px origin-center bg-[#D5DCC3]"
          style={{ height: altura }}
        />
      ))}
    </div>
  );
}

// ==========================================
// COMPONENTE MÚSICA
// ==========================================

export default function Musica({ onContinuar }) {
  const audioRef = useRef(null);

  const [mostrarModal, setMostrarModal] = useState(true);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [silenciado, setSilenciado] = useState(false);

  // ==========================================
  // BLOQUEAR SCROLL DURANTE LA BIENVENIDA
  // ==========================================

  useEffect(() => {
    if (!mostrarModal) return;

    const overflowAnterior = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [mostrarModal]);

  // ==========================================
  // INICIAR EXPERIENCIA
  // ==========================================

  const iniciarExperiencia = async (conSonido) => {
    const audio = audioRef.current;

    if (audio) {
      audio.volume = CONFIG_MUSICA.volumen;
      audio.muted = !conSonido;

      setSilenciado(!conSonido);

      if (conSonido) {
        try {
          await audio.play();
          setReproduciendo(true);
        } catch (error) {
          console.warn(
            "No fue posible reproducir el audio:",
            error
          );

          setReproduciendo(false);
        }
      } else {
        audio.pause();
        audio.currentTime = 0;
        setReproduciendo(false);
      }
    }

    setMostrarModal(false);
    onContinuar?.();
  };

  // ==========================================
  // REPRODUCIR / PAUSAR
  // ==========================================

  const alternarReproduccion = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        audio.muted = false;
        setSilenciado(false);

        await audio.play();

        setReproduciendo(true);
      } catch (error) {
        console.warn(
          "No fue posible reproducir el audio:",
          error
        );
      }
    } else {
      audio.pause();
      setReproduciendo(false);
    }
  };

  // ==========================================
  // SILENCIAR / ACTIVAR SONIDO
  // ==========================================

  const alternarSilencio = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    const nuevoEstado = !audio.muted;

    audio.muted = nuevoEstado;
    setSilenciado(nuevoEstado);

    if (!nuevoEstado && audio.paused) {
      try {
        await audio.play();
        setReproduciendo(true);
      } catch (error) {
        console.warn(error);
      }
    }
  };

  return (
    <>
      {/* AUDIO INDEPENDIENTE */}

      <audio
        ref={audioRef}
        loop
        preload="auto"
        src={CONFIG_MUSICA.cancion}
        onPlay={() => setReproduciendo(true)}
        onPause={() => setReproduciendo(false)}
      />

      {/* ======================================
          PANTALLA DE BIENVENIDA
      ====================================== */}

      <AnimatePresence>
        {mostrarModal && (
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ y: "-100%" }}
            transition={{
              duration: 1.3,
              ease: [0.76, 0, 0.24, 1],
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Bienvenida a nuestra boda"
            className="
              fixed inset-0 z-[9999]
              flex items-center justify-center
              overflow-hidden
              bg-[#454F30]
              px-4 py-5
              text-[#FCFCF7]
            "
          >
            {/* MARCO EXTERIOR */}

            <div
              className="
                pointer-events-none
                absolute inset-3
                border border-[#D5DCC3]/35
                sm:inset-6
              "
            />

            {/* DECORACIÓN INFERIOR IZQUIERDA */}

            <RamaOlivo
              className="
                absolute -bottom-12 -left-9
                w-[155px] opacity-70
                sm:w-[250px]
              "
            />

            {/* DECORACIÓN SUPERIOR DERECHA */}

            <RamaOlivo
              className="
                absolute -right-9 -top-12
                w-[155px] rotate-180
                opacity-70
                sm:w-[250px]
              "
            />

            {/* CONTENIDO PRINCIPAL */}

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="
                relative z-10
                flex w-full max-w-[420px]
                flex-col items-center
                text-center
              "
            >
              {/* SUBTÍTULO */}

              <p
                className="
                  mb-3
                  text-[9px] uppercase
                  tracking-[0.35em]
                  text-[#D5DCC3]
                "
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Bienvenidos
              </p>

              {/* TÍTULO */}

              <h2
                className="
                  text-[25px] font-normal
                  leading-[1.15]
                  sm:text-[32px]
                "
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                }}
              >
                Abre la invitación
                <br />
                a nuestra boda
                <br />
                con música
              </h2>

              {/* DISCO */}

              <div className="mb-5 mt-6 sm:mb-6 sm:mt-8">
                <DiscoVinilo />
              </div>

              {/* BOTÓN PLAY */}

              <motion.button
                type="button"
                onClick={() => iniciarExperiencia(true)}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Reproducir música y entrar"
                className="
                  flex h-[52px] w-[52px]
                  items-center justify-center
                  rounded-full
                  border border-[#FCFCF7]
                  bg-[#FCFCF7]
                  text-[#454F30]
                  transition-colors
                  hover:bg-[#D5DCC3]
                "
              >
                <Play
                  size={22}
                  fill="currentColor"
                  strokeWidth={1.2}
                  className="ml-1"
                />
              </motion.button>

              <p
                className="
                  mt-3 text-[9px]
                  uppercase tracking-[0.25em]
                  text-[#D5DCC3]
                "
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Toca para entrar
              </p>

              {/* ONDAS MUSICALES */}

              <div className="mt-2">
                <OndasMusicales />
              </div>

              {/* CONTINUAR SIN MÚSICA */}

              <button
                type="button"
                onClick={() => iniciarExperiencia(false)}
                className="
                  mt-2 flex items-center
                  justify-center gap-2
                  border-b border-[#D5DCC3]/40
                  pb-1.5
                  text-[10px]
                  tracking-wide
                  text-[#D5DCC3]
                  transition-colors
                  hover:text-white
                "
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <VolumeX size={13} strokeWidth={1.3} />
                Continuar sin música
              </button>

              {/* NOMBRES DE LOS NOVIOS */}

              <p
                className="
                  mt-5 text-[34px]
                  leading-none
                  text-[#FCFCF7]
                  sm:mt-7 sm:text-[43px]
                "
                style={{
                  fontFamily: "'Pinyon Script', cursive",
                }}
              >
                {CONFIG_MUSICA.nombres}
              </p>

              {/* SEPARADOR CLÁSICO */}

              <div className="mt-4 flex items-center gap-3">
                <span className="h-px w-10 bg-[#D5DCC3]/60" />

                <span className="h-1.5 w-1.5 rotate-45 border border-[#D5DCC3]" />

                <span className="h-px w-10 bg-[#D5DCC3]/60" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ======================================
          CONTROLES FLOTANTES
      ====================================== */}

      <AnimatePresence>
        {!mostrarModal && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="
              fixed left-4 top-4
              z-[100]
              flex items-center gap-2
              sm:left-8 sm:top-8
            "
          >
            {/* PLAY / PAUSA */}

            <button
              type="button"
              onClick={alternarReproduccion}
              aria-label={
                reproduciendo
                  ? "Pausar música"
                  : "Reproducir música"
              }
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-[#92A779]
                bg-[#454F30]
                text-[#FCFCF7]
                transition-colors duration-300
                hover:bg-[#626E45]
              "
            >
              {reproduciendo ? (
                <Pause size={16} strokeWidth={1.5} />
              ) : (
                <Play size={16} strokeWidth={1.5} />
              )}
            </button>

            {/* VOLUMEN */}

            <button
              type="button"
              onClick={alternarSilencio}
              aria-label={
                silenciado
                  ? "Activar sonido"
                  : "Silenciar música"
              }
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-[#92A779]
                bg-[#454F30]
                text-[#FCFCF7]
                transition-colors duration-300
                hover:bg-[#626E45]
              "
            >
              {silenciado ? (
                <VolumeX size={16} strokeWidth={1.5} />
              ) : (
                <Volume2 size={16} strokeWidth={1.5} />
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
