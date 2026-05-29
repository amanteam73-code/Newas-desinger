import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as LucideIcons from "lucide-react";
import { servicesData } from "../data";
import { ServiceItem } from "../types";
import { Sparkles, X, ArrowRight, Phone } from "lucide-react";

// Flexible Icon Resolver using dynamic import references from Lucide
function DynamicIcon({ name, className }: { name: string; className: string }) {
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) return <LucideIcons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
}

export default function Services() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const getGlowStyles = (color: string) => {
    switch (color) {
      case "pink":
        return {
          border: "hover:border-pink-500/40",
          shadow: "hover:shadow-[0_0_25px_rgba(255,0,127,0.25)]",
          iconBg: "bg-pink-500/10 text-pink-400",
          accentColor: "#ff007f",
          badge: "bg-pink-500/10 border-pink-500/30 text-pink-400"
        };
      case "cyan":
        return {
          border: "hover:border-cyan-400/40",
          shadow: "hover:shadow-[0_0_25px_rgba(0,240,255,0.25)]",
          iconBg: "bg-cyan-500/10 text-cyan-400",
          accentColor: "#00f0ff",
          badge: "bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
        };
      case "gold":
        return {
          border: "hover:border-amber-400/40",
          shadow: "hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]",
          iconBg: "bg-amber-500/10 text-[#d4af37]",
          accentColor: "#d4af37",
          badge: "bg-amber-500/10 border-[#d4af37]/30 text-[#d4af37]"
        };
      case "orange":
        default:
        return {
          border: "hover:border-orange-500/40",
          shadow: "hover:shadow-[0_0_25px_rgba(249,115,22,0.25)]",
          iconBg: "bg-orange-500/10 text-orange-400",
          accentColor: "#f97316",
          badge: "bg-orange-500/10 border-orange-500/30 text-orange-400"
        };
    }
  };

  return (
    <section id="services" className="relative py-20 bg-[#070707] overflow-hidden">
      {/* Dynamic Glowing Accent Backgrounds */}
      <div className="absolute w-[45vw] h-[45vw] rounded-full bg-[#ff007f]/[0.02] blur-[150px] -top-24 right-0 pointer-events-none" />
      <div className="absolute w-[45vw] h-[45vw] rounded-full bg-[#00f0ff]/[0.02] blur-[150px] -bottom-24 left-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="services-main-layout">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/35 mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-cyan-400 uppercase font-bold">
              BESPOKE CAPABILITIES
            </span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white">
            Premium Luxury <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff007f] via-[#d4af37] to-[#00f0ff]">Interior Segments</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
          <p className="text-xs sm:text-sm text-gray-400 font-sans max-w-xl mx-auto mt-4 leading-relaxed font-light">
            Each space is rendered to high-art parameters. Point and select any Service block below for comprehensive walkthrough details.
          </p>
        </div>

        {/* 16 Elegant Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="services-grid">
          {servicesData.map((service, index) => {
            const style = getGlowStyles(service.glowColor);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
                onClick={() => setActiveService(service)}
                className={`group cursor-pointer rounded-2xl bg-black/[0.45] border border-white/[0.05] p-5 backdrop-blur-md transition-all duration-300 flex flex-col justify-between ${style.border} ${style.shadow}`}
                id={`service-card-${service.id}`}
              >
                <div>
                  {/* Icon Block */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`p-3.5 rounded-xl transition-transform duration-300 group-hover:scale-110 ${style.iconBg} shadow-[0_0_15px_rgba(255,255,255,0.02)]`}>
                      <DynamicIcon name={service.iconName} className="w-6 h-6" />
                    </div>
                    {/* Tiny neon arrow indicator */}
                    <div className="text-gray-500 group-hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 duration-300" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold font-display text-white uppercase tracking-wider mb-2 text-left group-hover:text-white transition-colors">
                    {service.title}
                  </h3>

                  {/* Tiny Blurb */}
                  <p className="text-xs text-gray-400 font-sans font-light leading-relaxed text-left group-hover:text-gray-200 transition-colors duration-200">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/[0.02] flex items-center justify-between text-[10px] font-mono tracking-widest text-[#d4af37] uppercase font-bold">
                  <span>Explore Process</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">★</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Glassmorphism Interactive Modal showing extended details in full overlay view */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id="service-details-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg"
          >
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative w-full max-w-2xl bg-[#0c0c0c] border border-white/10 rounded-3xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.8)] p-6 md:p-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveService(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/[0.03] border border-white/10 text-gray-400 hover:text-white hover:bg-white/[0.1] transition-color z-10"
                aria-label="Close detailed view"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                
                {/* Media Side */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-black">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover brightness-90 shadow-inner"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  
                  {/* Glow Color Badge */}
                  <div className={`absolute bottom-3 left-3 px-2 py-1 rounded text-[9px] font-mono tracking-wider font-extrabold uppercase border ${getGlowStyles(activeService.glowColor).badge}`}>
                    Niwas Standard
                  </div>
                </div>

                {/* Content Side */}
                <div className="text-left flex flex-col justify-between h-full pt-2">
                  <div>
                    {/* Header Icon + category */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2.5 rounded-lg ${getGlowStyles(activeService.glowColor).iconBg}`}>
                        <DynamicIcon name={activeService.iconName} className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase font-bold">
                        Bespoke Design Flow
                      </span>
                    </div>

                    <h3 className="text-xl font-black font-display text-white uppercase tracking-wider mb-3">
                      {activeService.title}
                    </h3>

                    <p className="text-xs text-gray-300 font-sans font-light leading-relaxed mb-4">
                      {activeService.detailedInfo}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.05] space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-gray-500">Service Area</span>
                      <span className="text-white font-bold">Patna / Bihar</span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-gray-500">Warranty Protection</span>
                      <span className="text-emerald-400 font-bold">10 Years Turnkey</span>
                    </div>

                    <a
                      href="tel:+919263860117"
                      className="mt-2 text-center flex items-center justify-center gap-2 p-3 bg-gradient-to-r from-[#ff007f] to-[#d4af37] text-xs font-bold font-sans uppercase tracking-widest text-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Inquire on Call
                    </a>
                  </div>

                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
