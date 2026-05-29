import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { testimonialsData } from "../data";
import { Sparkles, Star, Quote, ArrowRight, ArrowLeft } from "lucide-react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  return (
    <section id="testimonials" className="relative py-20 bg-[#070707] overflow-hidden">
      {/* Decorative neon ambient mesh background */}
      <div className="absolute w-[45vw] h-[45vw] rounded-full bg-pink-500/[0.02] blur-[150px] top-12 left-10 pointer-events-none" />
      <div className="absolute w-[45vw] h-[45vw] rounded-full bg-cyan-400/[0.02] blur-[150px] bottom-12 right-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="testimonials-container">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-400/10 border border-pink-400/35 mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-pink-400 uppercase font-bold">
              VERIFIED PATRONAGE
            </span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white">
            What Patna's Elite Say <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-[#d4af37] to-cyan-400">About Niwas</span>
          </h2>
          <div className="w-20 h-1 bg-pink-500 mx-auto mt-4 rounded-full shadow-[0_0_8px_rgba(255,0,127,0.8)]" />
        </div>

        {/* Carousel & Grid Side-by-Side to accommodate mobile and desktop elegantly */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Static rating card overview column */}
          <div className="lg:col-span-4 text-center lg:text-left flex flex-col justify-center items-center lg:items-start" id="testimonials-metric-card">
            <div className="p-8 rounded-3xl bg-black/60 border border-white/5 backdrop-blur-md relative overflow-hidden self-stretch text-center">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-pink-500 via-[#d4af37] to-cyan-400" />
              <Quote className="w-12 h-12 text-[#d4af37] opacity-15 mx-auto mb-4" />
              <h3 className="text-5xl font-black font-mono text-white tracking-tight">4.9★</h3>
              <div className="flex justify-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
                ))}
              </div>
              <p className="text-[#d4af37] font-mono text-xs uppercase tracking-widest font-semibold mt-3">Google Business Rating</p>
              <p className="text-xs text-gray-400 font-sans mt-2 max-w-xs mx-auto leading-relaxed">
                Aggregated score computed from 572+ authentic verified property owners in Patna, Bihar.
              </p>
            </div>
          </div>

          {/* Immersive Slideshow component */}
          <div className="lg:col-span-8 relative flex flex-col justify-center" id="testimonials-slider-card">
            <div className="relative aspect-[16/10] sm:aspect-[16/8] rounded-3xl bg-black/40 border border-white/5 p-6 sm:p-10 backdrop-blur-md shadow-2xl flex flex-col justify-between overflow-hidden">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col justify-between h-full text-left"
                >
                  {/* Testimonial Quote */}
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex gap-0.5">
                        {Array.from({ length: testimonialsData[currentIndex].rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#d4af37] text-[#d4af37] shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
                        ))}
                      </div>
                      <Quote className="w-8 h-8 text-[#ff007f] opacity-25" />
                    </div>

                    <p className="text-sm sm:text-base text-gray-200 font-sans font-light italic leading-relaxed mb-6">
                      "{testimonialsData[currentIndex].comment}"
                    </p>
                  </div>

                  {/* Profile Layout */}
                  <div className="flex items-center justify-between border-t border-white/[0.05] pt-5">
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonialsData[currentIndex].avatar}
                        alt={testimonialsData[currentIndex].name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover border border-[#d4af37]/30 shadow-md"
                      />
                      <div>
                        <h4 className="text-sm font-bold font-sans text-white uppercase tracking-wider">
                          {testimonialsData[currentIndex].name}
                        </h4>
                        <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase">
                          {testimonialsData[currentIndex].role}
                        </span>
                      </div>
                    </div>

                    {/* Regional location flag */}
                    <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/[0.02] border border-white/10 text-[9px] font-mono text-gray-400">
                      <span>{testimonialsData[currentIndex].location}</span>
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>

            {/* Slider triggers */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={handlePrev}
                className="p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 text-gray-400 hover:text-white transition-all cursor-pointer"
                aria-label="Previous review"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              
              <button
                onClick={handleNext}
                className="p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 text-gray-400 hover:text-[#d4af37] transition-all cursor-pointer"
                aria-label="Next review"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
