import { motion } from "motion/react";
import { Sparkles, MapPin, CheckCircle, Award, Shield, Users } from "lucide-react";

export default function About() {
  const specialties = [
    "Residential Interiors",
    "Commercial Interiors",
    "Modular Kitchens",
    "Luxury Bedrooms",
    "False Ceiling",
    "Office Interior",
    "Space Planning",
    "3D Interior Design"
  ];

  return (
    <section
      id="about"
      className="relative py-20 bg-[#0a0a0a] overflow-hidden"
    >
      {/* Decorative Light Halos */}
      <div className="absolute w-[35vw] h-[35vw] rounded-full bg-pink-500/[0.03] blur-[100px] top-1/2 left-0 -translate-y-1/2 pointer-events-none" />
      <div className="absolute w-[40vw] h-[40vw] rounded-full bg-cyan-400/[0.03] blur-[120px] bottom-10 right-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="about-container">
        
        {/* Title Accent */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/35 mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#d4af37] uppercase font-bold">
              ESTABLISHED PRESTIGE
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white"
          >
            Patna's Masterwork <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-[#d4af37] to-cyan-400">Design Studio</span>
          </motion.h2>
          <div className="w-20 h-1 bg-[#d4af37] mx-auto mt-4 rounded-full shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
        </div>

        {/* Narrative & Specialty Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Gallery representation left side */}
          <div className="lg:col-span-5 relative" id="about-media-collage">
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, x: -20, y: -20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl overflow-hidden aspect-[4/5] bg-[#121212] border border-white/5 relative group"
              >
                <img
                  src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80"
                  alt="Luxury bedroom setup in Patna by Niwas Interior"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-pink-400 uppercase">Bedroom Concept</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="rounded-2xl overflow-hidden aspect-[4/5] bg-[#121212] border border-white/5 mt-8 relative group"
              >
                <img
                  src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80"
                  alt="Luxury kitchen design in Patna by Niwas Interior"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-cyan-400 uppercase">Modular Kitchen</span>
                </div>
              </motion.div>
            </div>

            {/* Absolute Glass overlay details */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 rounded-2xl bg-black/85 border border-[#d4af37]/30 backdrop-blur-md shadow-2xl text-center min-w-[200px]"
            >
              <div className="text-3xl font-extrabold font-mono text-[#d4af37] drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]">
                4.9★
              </div>
              <div className="text-xs text-white uppercase tracking-widest font-bold mt-1">Google Rating</div>
              <div className="text-[10px] text-gray-400 font-mono mt-1">572+ Verified Reviews</div>
            </motion.div>
          </div>

          {/* Core Content right side */}
          <div className="lg:col-span-7 flex flex-col pt-4" id="about-content">
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mb-6 uppercase tracking-tight">
              Bihar's Premier Luxury Interior Architect
            </h3>
            
            <p className="text-sm sm:text-base text-gray-300 font-sans font-light leading-relaxed mb-6">
              Niwas Interior, operating in Patna, Bihar, stands committed to building spaces that inspire and elevate human dwelling. Through fine attention to European engineering details, meticulous carpentry, and custom plaster layouts, we have established our brand as the gold benchmark of the region.
            </p>
            
            <p className="text-sm text-gray-400 font-sans mb-8">
              We specialize in turnkey solutions, carrying premium concepts from virtual 3D drafts onto exact physical delivery. Whether you own a multi-story bungalow or a compact commercial workspace, our mission is to ensure absolute elegance without compromising quality parameters.
            </p>

            {/* Specialties blocks with gold hover glows */}
            <div className="mb-8" id="about-specialties">
              <h4 className="text-xs font-mono font-bold tracking-widest text-[#00f0ff] uppercase mb-4">Core Specialist Segments</h4>
              <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                {specialties.map((item, id) => (
                  <div key={id} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-gray-200 font-semibold tracking-wide font-sans">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Saguna showroom verification box */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="p-2.5 rounded-lg bg-[#d4af37]/10 text-[#d4af37] flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <span className="text-[10px] font-mono tracking-widest text-[#ff007f] uppercase font-bold block mb-0.5">Patna Showroom Base</span>
                <p className="text-xs text-gray-200 leading-normal font-semibold">
                  Gopi Tower, Near Pall Shatabdi Mall, Saguna More, Danapur, Patna, Bihar – 801503
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
