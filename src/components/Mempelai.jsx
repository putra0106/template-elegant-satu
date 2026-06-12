import { motion } from "framer-motion";

// Assets
import fotoPria from "../assets/fotoPria.webp";
import fotoWanita from "../assets/fotoWanita.webp";

// Data
import { weddingEvent } from "../lib/placeholder";

// components
import CoupleCard from "../shared/ui/coupleCard";

export default function Mempelai() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-24 text-[#1A1A1A]">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-24 text-center">
          <span className="mb-2 block text-xs uppercase tracking-[0.4em] text-[#C5A880]">
            The Happy Couple
          </span>

          <h3
            className="text-3xl font-light text-gray-900"
            style={{ fontFamily: "var(--font-mewah)" }}>
            Meet the Bride & Groom
          </h3>

          <p className="mt-3 text-xs italic text-gray-400">
            Assalamu’alaikum Warahmatullahi Wabarakatuh
          </p>

          <p className="mx-auto mt-2 max-w-md text-xs font-light leading-relaxed text-gray-500">
            Dengan memohon rahmat dan rida Allah SWT, kami bermaksud untuk
            memperkenalkan putra-putri kami:
          </p>
        </div>

        {/* Couple */}
        <div className="relative space-y-20 md:space-y-32">
          {/* Groom */}
          <CoupleCard
            image={fotoPria}
            alt={weddingEvent.groomName}
            name={weddingEvent.groomName}
            fullName={weddingEvent.fullNameGroom}
            childOrder={weddingEvent.numberChildrenGroom}
            father={weddingEvent.fatherOfGroom}
            mother={weddingEvent.motherOfGroom}
          />

          {/* Separator */}
          <div className="pointer-events-none hidden items-center justify-center md:flex">
            <div className="h-px w-16 bg-gray-200" />
            <span
              className="mx-4 text-xl italic text-[#C5A880]"
              style={{ fontFamily: "var(--font-mewah)" }}>
              &
            </span>
            <div className="h-px w-16 bg-gray-200" />
          </div>

          {/* Bride */}
          <CoupleCard
            image={fotoWanita}
            alt={weddingEvent.brideName}
            name={weddingEvent.brideName}
            fullName={weddingEvent.fullNameBride}
            childOrder={weddingEvent.numberChildrenBride}
            father={weddingEvent.fatherOfBride}
            mother={weddingEvent.motherOfBride}
            reverse
            align="right"
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
}
