import { motion } from "framer-motion";

/* ================= ANIMATION VARIANTS ================= */
const fadeUpSmall = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0 },
};

const fadeOnly = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const VIEWPORT_ONCE = { once: true };
/* ===================================================== */

export default function WeddingDoa() {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-24 px-4 text-center text-[#1A1A1A]">
      {/* Background Ornament */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.02]">
        <span
          className="select-none  text-[15rem] italic md:text-[25rem]"
          style={{ fontFamily: "var(--font-mewah" }}>
          R&J
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Header */}
        <motion.div
          variants={fadeUpSmall}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.8 }}
          className="mb-8">
          <span
            className="text-xs uppercase tracking-[0.4em] text-[#C5A880]"
            style={{ fontFamily: "var(--font-mewah)" }}>
            The Holy Matrimony
          </span>
          <div className="mx-auto mt-4 h-px w-8 bg-[#C5A880]" />
        </motion.div>

        {/* Arabic Verse */}
        <motion.p
          variants={fadeOnly}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.2, delay: 0.2 }}
          dir="rtl"
          lang="ar"
          className="
            mb-8
            px-4
            text-2xl
            md:text-3xl
            font-serif
            leading-loose
            tracking-wide
            text-gray-800
          "
          style={{ fontFamily: "'Traditional Arabic', 'Amiri', serif" }}>
          وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا
          لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةً ۗ
          اِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ
        </motion.p>

        {/* Translation */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1, delay: 0.4 }}
          className="space-y-6 px-4 md:px-12">
          <p className="text-sm md:text-base italic leading-relaxed text-gray-600 font-light">
            "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan
            pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung
            dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa
            kasih dan sayang. Sungguh, pada yang demikian itu benar-benar
            terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir."
          </p>

          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A880] font-medium">
            — QS. Ar-Rum: 21
          </p>
        </motion.div>
      </div>
    </section>
  );
}
