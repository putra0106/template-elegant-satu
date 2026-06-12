import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";

// Assets
import openingPhoto from "../assets/openingphoto.webp";

// Data
import { weddingEvent } from "../lib/placeholder";

const DEFAULT_GUEST = "Tamu Undangan";

/* ================= ANIMATION VARIANTS ================= */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const fadeScale = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};
/* ====================================================== */

export default function Opening({ onOpen }) {
  const [tamu, setTamu] = useState(DEFAULT_GUEST);

  /* ================= URL PARAM HANDLER ================= */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nameParam = params.get("to");

    if (!nameParam) return;

    try {
      setTamu(decodeURIComponent(nameParam.replace(/\+/g, " ")));
    } catch {
      setTamu(DEFAULT_GUEST);
    }
  }, []);
  /* ==================================================== */

  /* ================= EVENT HANDLER ================= */
  const handleOpen = useCallback(() => {
    onOpen(tamu);
  }, [onOpen, tamu]);
  /* ================================================= */

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50">
      {/* Background */}
      <img
        src={openingPhoto}
        alt="Wedding Background"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center text-white">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 1 }}
          className="tracking-[0.4em] uppercase text-xs md:text-sm mb-4 font-black">
          The Wedding Of
        </motion.p>

        <motion.h1
          variants={fadeScale}
          initial="hidden"
          animate="visible"
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-5xl md:text-7xl font-light mb-12"
          style={{ fontFamily: "var(--font-mewah)" }}>
          {weddingEvent.groomName} & {weddingEvent.brideName}
        </motion.h1>

        {/* Guest Box */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 1.2, delay: 0.6 }}
          className="mb-10 space-y-2 bg-black/20 backdrop-blur-xs px-8 py-5 border border-white/10 rounded-xs max-w-sm">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/60 font-light">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>

          <div className="w-4 h-px bg-[#C5A880] mx-auto my-1" />

          <h2 className="text-xl font-medium tracking-wide text-white font-sans pt-1">
            {tamu}
          </h2>
        </motion.div>

        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="
            px-8 py-3
            border border-white
            text-white
            uppercase
            tracking-[0.25em]
            text-xs
            backdrop-blur-sm
            bg-white/10
            hover:bg-white
            hover:text-black
            transition-all
            duration-500
          ">
          Open Invitation
        </motion.button>
      </div>
    </motion.div>
  );
}
