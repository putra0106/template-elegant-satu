import { motion } from "framer-motion";
import gallerySatu from "../assets/gallerySatu.webp";
import galleryDua from "../assets/galleryDua.webp";
import galleryTiga from "../assets/galleryTiga.webp";
import galleryEmpat from "../assets/galleryEmpat.webp";

export default function OurGallery() {
  const fade = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const imgClass =
    "w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105";

  return (
    <section className="py-24 bg-[#FAF9F6] px-4">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.4em] text-[#C5A880] block mb-2">
            Moments of Love
          </span>
          <h3
            className="text-3xl font-light text-gray-900"
            style={{ fontFamily: "var(--font-mewah)" }}>
            Our Gallery
          </h3>
          <div className="w-8 h-px bg-[#C5A880] mx-auto mt-4" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* FOTO BESAR */}
          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-6 h-104 overflow-hidden border border-gray-100 bg-white p-2 shadow-sm group">
            <img
              src={gallerySatu}
              alt="Moment 1"
              loading="lazy"
              decoding="async"
              className={`${imgClass} object-center`}
            />
          </motion.div>

          {/* FOTO KANAN */}
          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[galleryDua, galleryTiga, galleryEmpat].map((img, i) => (
              <motion.div
                key={i}
                variants={fade}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="h-50 overflow-hidden border border-gray-100 bg-white p-2 shadow-sm group">
                <img
                  src={img}
                  alt={`Moment ${i + 2}`}
                  loading="lazy"
                  decoding="async"
                  className={`${imgClass} object-center`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
