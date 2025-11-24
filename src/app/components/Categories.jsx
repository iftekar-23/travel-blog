"use client";
import { motion } from "framer-motion";

const categories = [
  { title: "Hill Tracts", icon: "⛰️" },
  { title: "Sea Beaches", icon: "🌊" },
  { title: "Rivers & Lakes", icon: "🚤" },
  { title: "Forests", icon: "🌳" },
];

export default function Categories() {
  return (
    <section className="py-16 bg-gray-50 px-6 md:px-16">
      <h2 className="text-3xl text-blue-600 md:text-4xl font-bold text-center mb-10">
        Travel Categories
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="p-6 bg-white rounded-xl shadow hover:shadow-xl transition"
          >
            <div className="text-4xl mb-3">{cat.icon}</div>
            <h3 className="text-lg text-blue-600 font-semibold">{cat.title}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
