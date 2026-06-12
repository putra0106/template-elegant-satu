import { motion } from "motion/react";

/* ================= ANIMATION ================= */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const VIEWPORT_ONCE = { once: true };
export default function CoupleCard({
  image,
  alt,
  name,
  fullName,
  childOrder,
  father,
  mother,
  reverse = false,
  delay = 0,
  align = "left",
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 2, delay }}
      className={`
        flex items-center justify-center gap-8 md:gap-16
        ${reverse ? "flex-col-reverse md:flex-row" : "flex-col md:flex-row"}
      `}>
      {/* Text */}
      <div
        className={`
          max-w-sm space-y-3 text-center
          ${align === "right" ? "md:text-right" : "md:text-left"}
        `}>
        <h4
          className="text-4xl text-[#C5A880] tracking-wide"
          style={{ fontFamily: "var(--font-mewah)" }}>
          {name}
        </h4>

        <p className="text-lg font-medium tracking-wide text-gray-800">
          {fullName}
        </p>

        <p className="text-xs uppercase tracking-widest text-gray-400 font-light">
          {childOrder}
        </p>

        <div className="space-y-1 text-sm font-light leading-relaxed text-gray-600">
          <p className="font-medium text-gray-900">{father}</p>
          <p className="text-xs text-gray-400">&</p>
          <p className="font-medium text-gray-900">{mother}</p>
        </div>
      </div>

      {/* Image */}
      <div className="w-60 h-72 shrink-0 overflow-hidden border border-gray-100 bg-[#FAF9F6] p-2 shadow-sm">
        <div className="group relative h-full w-full overflow-hidden">
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="
              h-full w-full object-cover
               contrast-115
              transition-all duration-700
           
            "
          />
          {/* <div className="absolute inset-0 bg-black/5 mix-blend-multiply" /> */}
        </div>
      </div>
    </motion.div>
  );
}
