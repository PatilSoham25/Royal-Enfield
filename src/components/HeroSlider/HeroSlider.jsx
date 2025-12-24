import React, { useState, useEffect } from "react";
import "./HeroSlider.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = [
    {
      img: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/55635/right-side-view3.jpeg?wm=2&q=100",
      title: "METEOR 350",
      subtitle: "SUNDOWNER SPECIAL EDITION",
    },
    {
      img: "https://media.zigcdn.com/media/model/2025/Jun/right-side-view-1021882259_930x620.jpg",
      title: "BULLET 650",
      subtitle: "ICONIC CRUISER",
    },
    {
      img: "https://www.team-bhp.com/forum/attachments/motorbikes/2551269d1703863897-royal-enfield-himalayan-450-review-20231229_180818_1_1600.jpg",
      title: "HIMALAYAN 450",
      subtitle: "ADVENTURE TOURER",
    },
    {
      img: "https://cdn.bikedekho.com/processedimages/royal-enfield/scram-450/source/scram-4506696e270f09be.jpg",
      title: "GUERRILLA 450",
      subtitle: "MODERN ROADSTER",
    },
    {
      img: "https://c.ndtvimg.com/2025-03/giirni9o_royal-enfield-classic-650-twin_625x300_20_March_25.jpg?im=FitAndFill,algorithm=dnn,width=1200,height=800",
      title: "CLASSIC 650",
      subtitle: "TIMELESS DESIGN",
    },
  ];

  /* Auto play */
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    <section
      className="hero-slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background */}
      <div className="slides">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={slides[current].img}
            className="slide"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            alt={slides[current].title}
          />
        </AnimatePresence>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="hero-content"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>{slides[current].title}</h1>
          <p>{slides[current].subtitle}</p>
          <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
            EXPLORE
          </motion.button>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="nav prev" onClick={prevSlide}>
        <ChevronLeft />
      </div>
      <div className="nav next" onClick={nextSlide}>
        <ChevronRight />
      </div>

      {/* Indicators */}
      <div className="hero-indicator">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`bar ${index === current ? "active" : ""}`}
          />
        ))}
      </div>

      {/* Scroll */}
      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.span
          className="mouse"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
        <p>Scroll to explore</p>
      </motion.div>
    </section>
  );
};

export default HeroSlider;
