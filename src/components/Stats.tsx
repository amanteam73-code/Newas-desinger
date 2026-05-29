import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { statsData } from "../data";
import * as LucideIcons from "lucide-react";
import { Star, ShieldCheck, Sparkles } from "lucide-react";

function DynamicIcon({ name, className }: { name: string; className: string }) {
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) return <LucideIcons.Check className={className} />;
  return <IconComponent className={className} />;
}

export default function Stats() {
  // Let's implement an incremental numerical ticker for that ultra-premium feel
  const [tickerVals, setTickerVals] = useState({
    clients: 0,
    rating: 0,
    projects: 0,
    experience: 0
  });

  useEffect(() => {
    let clientsTimer = setInterval(() => {
      setTickerVals((prev) => {
        if (prev.clients >= 572) {
          clearInterval(clientsTimer);
          return { ...prev, clients: 572 };
        }
        return { ...prev, clients: prev.clients + 19 };
      });
    }, 45);

    let projectsTimer = setInterval(() => {
      setTickerVals((prev) => {
        if (prev.projects >= 1500) {
          clearInterval(projectsTimer);
          return { ...prev, projects: 1500 };
        }
        return { ...prev, projects: prev.projects + 50 };
      });
    }, 45);

    let expTimer = setInterval(() => {
      setTickerVals((prev) => {
        if (prev.experience >= 10) {
          clearInterval(expTimer);
          return { ...prev, experience: 10 };
        }
        return { ...prev, experience: prev.experience + 1 };
      });
    }, 120);

    return () => {
      clearInterval(clientsTimer);
      clearInterval(projectsTimer);
      clearInterval(expTimer);
    };
  }, []);

  return (
    <section id="statistics" className="relative py-16 bg-[#070707] border-y border-white/[0.05] overflow-hidden">
      {/* Decorative neon ambient mesh background */}
      <div className="absolute w-[50vw] h-[200px] rounded-full bg-gradient-to-r from-[#ff007f]/5 via-cyan-500/5 to-transparent blur-[80px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="stats-container">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Happy Reviewers Block */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-black/50 border border-white/5 backdrop-blur-md text-center flex flex-col items-center justify-between shadow-lg hover:border-[#ff007f]/30 transition-all duration-300 relative group"
            id="stat-block-clients"
          >
            <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-[#ff007f] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="p-4 rounded-2xl bg-pink-500/10 text-[#ff007f] mb-4">
              <DynamicIcon name="ThumbsUp" className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <span className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight">
                {tickerVals.clients}+
              </span>
              <h3 className="text-xs font-bold font-sans uppercase tracking-widest text-[#d4af37] mt-3">
                Happy Clients & Reviews
              </h3>
              <p className="text-[10px] text-gray-500 font-mono mt-1">
                Verified Google Business rating base
              </p>
            </div>
          </motion.div>

          {/* Rating Block */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-3xl bg-black/50 border border-white/5 backdrop-blur-md text-center flex flex-col items-center justify-between shadow-lg hover:border-[#d4af37]/30 transition-all duration-300 relative group"
            id="stat-block-rating"
          >
            <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="p-4 rounded-2xl bg-amber-500/10 text-[#d4af37] mb-4">
              <Star className="w-6 h-6 fill-[#d4af37]" />
            </div>
            <div>
              <span className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight">
                4.9★
              </span>
              <h3 className="text-xs font-bold font-sans uppercase tracking-widest text-[#d4af37] mt-3">
                Rating Standard
              </h3>
              <p className="text-[10px] text-gray-500 font-mono mt-1">
                The highest-rated interior brand in Patna
              </p>
            </div>
          </motion.div>

          {/* Projects Block */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-3xl bg-black/50 border border-white/5 backdrop-blur-md text-center flex flex-col items-center justify-between shadow-lg hover:border-cyan-400/30 transition-all duration-300 relative group"
            id="stat-block-projects"
          >
            <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="p-4 rounded-2xl bg-cyan-500/10 text-cyan-400 mb-4">
              <DynamicIcon name="CheckCircle" className="w-6 h-6" />
            </div>
            <div>
              <span className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight">
                {tickerVals.projects}+
              </span>
              <h3 className="text-xs font-bold font-sans uppercase tracking-widest text-[#d4af37] mt-3">
                Completed Sites
              </h3>
              <p className="text-[10px] text-gray-500 font-mono mt-1">
                From luxury apartments to heavy offices
              </p>
            </div>
          </motion.div>

          {/* Years Block */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-8 rounded-3xl bg-black/50 border border-white/5 backdrop-blur-md text-center flex flex-col items-center justify-between shadow-lg hover:border-emerald-500/30 transition-all duration-300 relative group"
            id="stat-block-years"
          >
            <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="p-4 rounded-2xl bg-emerald-500/10 text-emerald-400 mb-4">
              <DynamicIcon name="History" className="w-6 h-6" />
            </div>
            <div>
              <span className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight">
                {tickerVals.experience}+
              </span>
              <h3 className="text-xs font-bold font-sans uppercase tracking-widest text-[#d4af37] mt-3">
                Years Heritage
              </h3>
              <p className="text-[10px] text-gray-500 font-mono mt-1">
                A rich legacy of elegant Bihar architecture
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
