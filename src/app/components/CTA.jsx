"use client";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="py-20 bg-blue-600 text-center text-white">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold mb-4"
      >
        Ready to Explore Bangladesh?
      </motion.h2>

      <button className="mt-4 px-8 py-3 bg-white text-blue-600 font-semibold rounded-full shadow hover:bg-gray-100 transition">
        Start Reading Blogs
      </button>
    </section>
  );
}
