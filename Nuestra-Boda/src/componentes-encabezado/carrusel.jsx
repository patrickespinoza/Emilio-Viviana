
import React, { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ==========================================
// FOTOGRAFÍAS
// ==========================================

const images = [
  "/Carrusel01v.jpeg",
  "/Carrusel02.jpeg",
  "/Carrusel03.jpeg",
  "/Carrusel04.jpeg",
  "/Carrusel05.jpeg",
];

const Carousel = () => {
  const [index, setIndex] = useState(0);
  const [pausado, setPausado] = useState(false);

  const touchStart = useRef(null);

  // ==========================================
  // CAMBIO AUTOMÁTICO
  // ==========================================

  useEffect(() => {
    if (pausado) return;

    const intervalId = setInterval(() => {
      setIndex(
        (prevIndex) => (prevIndex + 1) % images.length
      );
    }, 4000);

    return () => clearInterval(intervalId);
  }, [index, pausado]);

  // ==========================================
  // NAVEGACIÓN
  // ==========================================

  const nextImage = () => {
    setIndex(
      (prevIndex) => (prevIndex + 1) % images.length
    );
  };

  const prevImage = () => {
    setIndex(
      (prevIndex) =>
        (prevIndex - 1 + images.length) % images.length
    );
  };

  // ==========================================
  // DESPLAZAMIENTO TÁCTIL
  // ==========================================

  const handleTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStart.current === null) return;

    const touchEnd = e.changedTouches[0].clientX;
    const distancia = touchStart.current - touchEnd;

    if (distancia > 50) {
      nextImage();
    } else if (distancia < -50) {
      prevImage();
    }

    touchStart.current = null;
  };

  return (
    <section
      className="
        mx-auto
        flex w-full
        max-w-[460px]
        flex-col
        items-center
      "
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      {/* ======================================
          CONTENEDOR VERTICAL
      ====================================== */}

      <div
        className="
          relative
          aspect-[3/4]
          w-full
          overflow-hidden
          bg-[#FCFCF7]
          touch-pan-y
        "
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
      >
        {/* ======================================
            FOTOGRAFÍAS
        ====================================== */}

        <div
          className="
            flex h-full w-full
            transition-transform
            duration-700
            ease-in-out
          "
          style={{
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {images.map((src, i) => (
            <div
              key={src}
              className="
                flex
                h-full w-full
                shrink-0
                items-center
                justify-center
              "
            >
              <img
                src={src}
                alt={`Recuerdo de Emilio y Viviana ${i + 1}`}
                draggable={false}
                className="
                  h-full w-full
                  select-none
                  object-contain
                  object-center
                "
              />
            </div>
          ))}
        </div>

        {/* ======================================
            BOTÓN ANTERIOR
        ====================================== */}

        <button
          type="button"
          onClick={prevImage}
          aria-label="Fotografía anterior"
          className="
            absolute
            left-2 top-1/2
            z-20
            flex h-9 w-9
            -translate-y-1/2
            items-center justify-center
            rounded-full
            border border-[#FCFCF7]/60
            bg-[#454F30]/85
            text-[#FCFCF7]
            transition-colors
            duration-300
            hover:bg-[#626E45]
            sm:left-4
            sm:h-11 sm:w-11
          "
        >
          <ChevronLeft
            size={21}
            strokeWidth={1.5}
          />
        </button>

        {/* ======================================
            BOTÓN SIGUIENTE
        ====================================== */}

        <button
          type="button"
          onClick={nextImage}
          aria-label="Fotografía siguiente"
          className="
            absolute
            right-2 top-1/2
            z-20
            flex h-9 w-9
            -translate-y-1/2
            items-center justify-center
            rounded-full
            border border-[#FCFCF7]/60
            bg-[#454F30]/85
            text-[#FCFCF7]
            transition-colors
            duration-300
            hover:bg-[#626E45]
            sm:right-4
            sm:h-11 sm:w-11
          "
        >
          <ChevronRight
            size={21}
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* ======================================
          INDICADORES
      ====================================== */}

      <div
        className="
          mt-4
          flex items-center
          justify-center
          gap-1
          sm:mt-5
        "
      >
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Ver fotografía ${i + 1}`}
            aria-current={index === i ? "true" : undefined}
            className="
              flex h-8 min-w-8
              items-center justify-center
            "
          >
            <span
              className={`
                block h-[6px]
                rounded-full
                transition-all
                duration-500
                ${
                  index === i
                    ? "w-6 bg-[#454F30]"
                    : "w-[6px] bg-[#D5DCC3]"
                }
              `}
            />
          </button>
        ))}
      </div>

      {/* ======================================
          NÚMERO DE FOTOGRAFÍA
      ====================================== */}

      <p
        className="
          mt-1
          text-[10px]
          tracking-[0.25em]
          text-[#626E45]
        "
        style={{
          fontFamily: "'Montserrat', sans-serif",
        }}
      >
        {String(index + 1).padStart(2, "0")}
        {" / "}
        {String(images.length).padStart(2, "0")}
      </p>
    </section>
  );
};

export default Carousel;
