import { motion } from "framer-motion";

// Assets
import headerPhoto from "../assets/headerphoto.webp";

// Data & Utils
import { weddingEvent } from "../lib/placeholder";
import { timeFormat } from "../lib/utils";

/* ================= ANIMATION VARIANTS ================= */
const imageZoom = {
  hidden: { scale: 1.1 },
  visible: { scale: 1 },
};

const contentFadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};
/* ===================================================== */

export default function Header() {
  return (
    <section className="relative h-screen overflow-hidden flex items-center justify-center text-center">
      {/* Background Image */}
      <motion.img
        src={headerPhoto}
        alt="Wedding Background"
        loading="eager"
        variants={imageZoom}
        initial="hidden"
        animate="visible"
        transition={{ duration: 2, ease: "easeOut" }}
        className="
          absolute inset-0
          w-full h-full
          object-cover
          object-center
          md:object-[center_25%]
          will-change-transform
        "
      />

      {/* Gradient Overlay */}
      <div
        className="
          absolute inset-0
          bg-linear-to-b
          from-black/50
          via-black/40
          to-black/70
        "
      />

      {/* Content */}
      <motion.div
        variants={contentFadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 1.2, delay: 0.3 }}
        className="relative z-10 max-w-3xl px-6">
        <span
          className="
            block mb-6
            text-xs md:text-sm
            uppercase
            tracking-[0.35em]
            text-[#E6D5A3]
          ">
          Save The Date
        </span>

        <h1
          className="
            text-4xl
            md:text-6xl
            lg:text-7xl
            font-light
            text-white
            leading-tight
            mb-4
          "
          style={{ fontFamily: "var(--font-mewah)" }}>
          {weddingEvent.groomName}
          <br className="md:hidden" /> & <br className="md:hidden" />
          {weddingEvent.brideName}
        </h1>

        <p
          className="
            text-sm
            md:text-base
            italic
            tracking-wide
            text-white/90
          ">
          {timeFormat(weddingEvent.weddingDate)}
        </p>
      </motion.div>
    </section>
  );
}
