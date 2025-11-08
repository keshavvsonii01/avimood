"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/photos/photo1.jpeg",
  "/photos/photo2.jpeg",
  "/photos/photo4.jpeg",
  "/photos/photo5.jpeg",
  "/photos/photo6.jpeg",
  "/photos/photo7.jpeg"
];

export default function Home() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () =>
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-peachCream via-softPink to-paleAmber">
      {/* Heading */}
      <h1 className="italic text-5xl sm:text-6xl font-light mb-10 tracking-wide text-center">
        My love! 
      </h1>

      {/* Carousel */}
      <div className="relative w-full h-[80vh] max-w-5xl rounded-4xl overflow-hidden shadow-2xl">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={images[current]}
            alt="photo"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="w-full h-full object-cover rounded-xl"
          />
        </AnimatePresence>

        {/* Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/70 backdrop-blur-md text-gray-700 p-3 rounded-full transition"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/70 backdrop-blur-md text-gray-700 p-3 rounded-full transition"
        >
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                current === idx ? "bg-white" : "bg-white/50"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
}
