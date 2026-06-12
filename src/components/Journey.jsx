import { motion } from "framer-motion";
import { stories } from "../lib/placeholder";

export default function Journey() {
  return (
    <section className="py-20 bg-white text-[#333333] px-4">
      <div className="max-w-2xl mx-auto">
        <h3
          className="text-2xl font-light text-center text-[#1A1A1A] tracking-wide mb-12"
          style={{ fontFamily: "var(--font-mewah)" }}>
          Our Love Story
        </h3>

        <div className="space-y-12 relative before:absolute before:inset-0 before:left-4 md:before:left-1/2 before:w-px before:bg-gray-200">
          {stories.map((story, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col md:flex-row relative items-start ${
                idx % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}>
              <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8 text-left md:text-right last:text-left">
                <span className="font-medium text-sm text-[#C5A880]">
                  {story.year}
                </span>

                <h4 className="text-lg font-light text-[#1A1A1A] my-1">
                  {story.title}
                </h4>

                <p className="text-xs text-gray-500 leading-relaxed">
                  {story.desc}
                </p>
              </div>

              <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-2.5 h-2.5 bg-[#C5A880] rounded-full border-4 border-white top-2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
