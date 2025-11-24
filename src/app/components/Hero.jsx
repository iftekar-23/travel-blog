"use client";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const heroImages = [
  "https://i.ibb.co.com/Wvfn49tk/rangamati-sajek-armi-041224-03-1733307227.jpg",
  "https://i.ibb.co.com/jkDr4yjk/longest-sea-beach-in.jpg",
  "https://i.ibb.co.com/N6wY53jr/images-12.jpg",
];

export default function Hero() {
  return (
    <section className="w-full h-[80vh] md:h-[90vh] relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="w-full h-full"
      >
        {heroImages.map((img, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${img})` }}
            >
              <div className="w-full h-full bg-black/40 flex items-center justify-center">
                <motion.h1
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="text-white text-4xl md:text-6xl font-bold text-center px-6"
                >
                  Explore Beautiful Bangladesh
                </motion.h1>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
