"use client";
import { motion } from "framer-motion";

const destinations = [
  { name: "Cox’s Bazar", img: "https://i.ibb.co.com/jkDr4yjk/longest-sea-beach-in.jpg" },
  { name: "Sajek Valley", img: "https://i.ibb.co.com/Wvfn49tk/rangamati-sajek-armi-041224-03-1733307227.jpg" },
  { name: "Sylhet", img: "https://i.ibb.co.com/N6wY53jr/images-12.jpg" },
];

export default function Destinations() {
  return (
    <section className="py-16 px-6 bg-white md:px-16">
      <h2 className="text-3xl text-blue-600 md:text-4xl font-bold text-center mb-10">
        Popular Destinations
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {destinations.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden shadow-lg hover:scale-[1.03] transition-transform"
          >
            <img src={item.img} className="w-full h-64 object-cover" />
            <div className="p-4 text-blue-600 text-center font-semibold">{item.name}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
