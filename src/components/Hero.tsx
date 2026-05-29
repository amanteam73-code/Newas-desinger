import { motion } from "motion/react";
import { ArrowRight, Star, Award, ShieldCheck, HelpCircle } from "lucide-react";

export default function Hero() {
  const handleScrollTo = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      const navbarHeight = 84;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[96vh] sm:min-h-screen flex items-center justify-center overflow-hidden bg-[#050505] pt-24"
    >
      {/* Background Cinematic Panoramic Image */}
      <div id="hero-background-img" className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury duplex villa interior rendering by Niwas Interior"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.25] saturate-[0.85] contrast-[1.05]"
        />
        {/* Dynamic Colorful Glowing Accent Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/70" />
      </div>

      {/* Floating Animated Neon Orbs */}
      <motion.div
        animate={{
          x: [0, 25, -15, 0],
          y: [0, -35, 20, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] rounded-full bg-pink-600/10 blur-[130px] -top-24 -left-24 z-0 pointer-events-none"
      />
      <motion.div
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 20, -40, 0],
          scale: [1, 0.85, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full bg-cyan-500/10 blur-[150px] bottom-10 right-0 z-0 pointer-events-none"
      />
      <div className="absolute w-[300px] h-[300px] rounded-full bg-amber-500/[0.04] blur-[100px] top-1/3 left-1/3 z-0 pointer-events-none" />

      {/* Hero Outer Box */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center lg:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy Side */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left" id="hero-left-col">
            
            {/* Top Quality Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md mb-6"
            >
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3 h-3 fill-[#d4af37] text-[#d4af37] shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
                ))}
              </div>
              <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-[#d4af37] uppercase">
                Bihar's #1 Rated Interior Design Studio (4.9★)
              </span>
            </motion.div>

            {/* Cinematic Luxury Title */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-[1.1] tracking-tight text-white uppercase"
            >
              Transform Your <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-[#d4af37] to-cyan-400 font-black drop-shadow-[0_2px_15px_rgba(255,0,127,0.15)]">
                Space Into Luxury
              </span>
            </motion.h1>

            {/* Description Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 text-sm sm:text-base md:text-lg text-gray-300 max-w-xl font-sans font-light leading-relaxed tracking-wide"
            >
              Experience international world-class architectural solutions built right here in Patna. Specializing in high-end modular kitchens, stunning false ceilings, and ultra-premium residential and commercial custom renovations.
            </motion.p>

            {/* Twin Glowing Converters Action Blocks */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
              id="hero-conversion-bar"
            >
              {/* Primary Consultation Trigger */}
              <button
                onClick={() => handleScrollTo("contact")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs sm:text-sm font-extrabold font-sans uppercase tracking-[0.15em] text-white bg-gradient-to-r from-[#ff007f] via-rose-500 to-[#d4af37] shadow-[0_0_30px_rgba(255,0,127,0.35)] hover:shadow-[0_0_40px_rgba(255,0,127,0.55)] transition-all duration-300 hover:scale-[1.02] cursor-pointer border border-[#ff007f]/20"
              >
                Book Free Consultation
              </button>

              {/* Secondary Projects Walkthrough Scroll Assist */}
              <button
                onClick={() => handleScrollTo("portfolio")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs sm:text-sm font-semibold font-sans uppercase tracking-[0.15em] text-gray-200 border border-white/10 bg-white/[0.02] hover:bg-white/[0.08] hover:border-white/20 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] cursor-pointer"
              >
                View Projects
                <ArrowRight className="w-4 h-4 text-[#00f0ff] group-hover:translate-x-1" />
              </button>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-white/[0.08] w-full"
            >
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold font-mono text-white">572+</span>
                <span className="text-[9px] sm:text-[10px] font-sans font-medium uppercase tracking-widest text-[#d4af37]">Google Reviews</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold font-mono text-white">1500+</span>
                <span className="text-[9px] sm:text-[10px] font-sans font-medium uppercase tracking-widest text-[#00f0ff]">Completed Sites</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold font-mono text-white">10+</span>
                <span className="text-[9px] sm:text-[10px] font-sans font-medium uppercase tracking-widest text-emerald-400">Years Heritage</span>
              </div>
            </motion.div>

          </div>

          {/* Majestic Interactive Media Overlay Card on Desktop */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0" id="hero-right-col">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden p-1.5 bg-gradient-to-br from-white/10 via-white/[0.02] to-[#ff007f]/15 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-md"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#0c0c0c]">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
                  alt="Elite living hall lounge rendering by Niwas Interior Patna"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="text-left">
                    <span className="text-[9px] font-mono tracking-widest text-pink-400 uppercase font-black">Featured Concept</span>
                    <h3 className="text-sm font-bold font-display text-white uppercase tracking-wider">The Patna Gold-Vein Penthouse</h3>
                  </div>
                  <span className="px-2 py-1 rounded bg-[#d4af37]/90 text-black text-[9px] font-bold font-sans tracking-wide uppercase">
                    Luxury
                  </span>
                </div>
              </div>

              {/* Floating conversion statistics inside absolute badges */}
              <div className="absolute -top-4 -right-4 p-3 rounded-2xl bg-black/80 border border-white/10 shadow-[0_10px_20px_rgba(0,0,0,0.5)] backdrop-blur-md flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-pink-500/10 text-[#ff007f]">
                  <Award className="w-4 h-4 animate-bounce" />
                </div>
                <div className="text-left pr-2">
                  <div className="text-[10px] font-mono font-medium text-gray-400 uppercase tracking-widest">Quality Promise</div>
                  <div className="text-[11px] font-bold text-white font-sans">100% German Hardware</div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 p-3 rounded-2xl bg-black/80 border border-white/10 shadow-[0_10px_20px_rgba(0,0,0,0.5)] backdrop-blur-md flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-cyan-500/10 text-[#00f0ff]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-left pr-2">
                  <div className="text-[10px] font-mono font-medium text-gray-400 uppercase tracking-widest">Client Trust</div>
                  <div className="text-[11px] font-bold text-white font-sans">10 Year Warranty</div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
