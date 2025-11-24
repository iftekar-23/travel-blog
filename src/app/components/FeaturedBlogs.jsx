"use client";
import { motion } from "framer-motion";

const sampleBlogs = [
  {
    title: "Top 10 places to visit in Bangladesh",
    desc: "Discover the most beautiful locations for your next adventure.",
    img: "https://i.ibb.co.com/SwLdJC9s/360-F-494056979-Pye-IPy-JMSMtagg-Cxa-Keeuq-ZAHfa3wygu.jpg",
  },
  {
    title: "Best foods to try in Cox’s Bazar",
    desc: "Explore seafood and local flavors of Cox’s Bazar.",
    img: "https://i.ibb.co.com/Wvfn49tk/rangamati-sajek-armi-041224-03-1733307227.jpg",
  },
];

export default function FeaturedBlogs() {
  return (
    <section className="py-16 bg-white px-6 md:px-16">
      <h2 className="text-3xl text-blue-600 md:text-4xl font-bold text-center mb-10">
        Featured Blogs
      </h2>

      <div className="grid md:grid-cols-2 gap-10">
        {sampleBlogs.map((blog, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
          >
            <img src={blog.img} className="w-full h-64 object-cover" />
            <div className="p-6">
              <h3 className="text-xl text-blue-600 font-semibold">{blog.title}</h3>
              <p className="mt-2  text-gray-600">{blog.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

