
import React from "react";
import { motion } from "framer-motion";

export default function Vestimenta() {
  return (
    <section
      id="vestimenta"
      className="
        relative
        flex w-full
        items-center justify-center
        overflow-hidden
        bg-[#FCFCF7]
        px-0 py-0
        sm:px-6 sm:py-10
        md:py-16
      "
    >
      {/* IMAGEN DEL CÓDIGO DE VESTIMENTA */}

      <motion.img
        src="/dresscode3.png"
        alt="Código de vestimenta formal. El blanco y verde olivo se reservan para la novia y las damas de honor."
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
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        loading="lazy"
        decoding="async"
        className="
          block
          h-auto
          w-full
          max-w-[700px]
          object-contain
          object-center
        "
      />
    </section>
  );
}
