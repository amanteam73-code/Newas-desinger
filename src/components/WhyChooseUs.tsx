import { motion } from "motion/react";
import { Award, Sliders, Banknote, Sparkles, Clock, Headphones, Compass, Gem } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      title: "Premium Quality",
      desc: "We leverage commercial-grade boiling water-proof (BWP) marine plywood and verified 100% German hardware elements to construct moisture-resistant internal layouts.",
      icon: Gem,
      color: "pink"
    },
    {
      title: "Customized Designs",
      desc: "No template copy-pasting. Every blueprint is constructed from scratch to match your physical site dimensions and color preference parameters.",
      icon: Sliders,
      color: "cyan"
    },
    {
      title: "Affordable Luxury",
      desc: "Luxury doesn't require extortion. We curate direct factory material channels to deliver premium Italian/European looks at competitive Patna rates.",
      icon: Banknote,
      color: "gold"
    },
    {
      title: "Modern Concepts",
      desc: "Stay ahead of design eras. From smart magnetic tracks to motorized overhead drawers and hidden sensory LEDs, we execute futuristic integrations.",
      icon: Sparkles,
      color: "orange"
    },
    {
      title: "On-Time Delivery",
      desc: "We follow strict timeline schedules. Backed by solid legal agreements, we deliver fully completed modular projects within 45 calendar days or pay penalties.",
      icon: Clock,
      color: "cyan"
    },
    {
      title: "24/7 Premium Support",
      desc: "Our project managers coordinate update logs on WhatsApp from 3D models to delivery, offering lifetime customer call-in support long after finish.",
      icon: Headphones,
      color: "pink"
    },
    {
      title: "Expert Designers",
      desc: "Our designers carries degrees in architectural science and years of luxury experience, translating deep spatial physics into elegant visual beauty.",
      icon: Compass,
      color: "gold"
    }
  ];

  return (
    <section id="why-choose-us" className="relative py-20 bg-[#0a0a0a] overflow-hidden">
      {/* Decorative neon ambient mesh background */}
      <div className="absolute w-[45vw] h-[45vw] rounded-full bg-[#d4af37]/[0.02] blur-[150px] -bottom-24 left-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="why-us-container">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ff007f]/10 border border-[#ff007f]/35 mb-3"
          >
            <Award className="w-3.5 h-3.5 text-[#ff007f]" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#ff007f] uppercase font-bold">
              UNCOMPROMISED ACCREDITATION
            </span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white">
            Why Discerning Clients <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-[#d4af37] to-cyan-400">Select Niwas</span>
          </h2>
          <div className="w-20 h-1 bg-[#ff007f] mx-auto mt-4 rounded-full shadow-[0_0_8px_rgba(255,0,127,0.8)]" />
        </div>

        {/* Dynamic Highlight Card Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="why-us-grid">
          {points.map((point, id) => {
            const Icon = point.icon;
            
            // Get custom style coloring classes
            let textGlow = "text-white";
            let hoverBorder = "hover:border-white/20";
            let shadowGlow = "";
            let iconText = "";

            if (point.color === "pink") {
              iconText = "text-[#ff007f]";
              hoverBorder = "hover:border-[#ff007f]/30";
              shadowGlow = "hover:shadow-[0_0_20px_rgba(255,0,127,0.15)]";
            } else if (point.color === "cyan") {
              iconText = "text-[#00f0ff]";
              hoverBorder = "hover:border-[#00f0ff]/30";
              shadowGlow = "hover:shadow-[0_0_20px_rgba(0,240,255,0.15)]";
            } else if (point.color === "gold") {
              iconText = "text-[#d4af37]";
              hoverBorder = "hover:border-[#d4af37]/35";
              shadowGlow = "hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]";
            } else {
              iconText = "text-orange-400";
              hoverBorder = "hover:border-orange-500/30";
              shadowGlow = "hover:shadow-[0_0_20px_rgba(249,115,22,0.15)]";
            }

            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: id * 0.07 }}
                className={`p-6 rounded-2xl bg-black/[0.4] border border-white/[0.04] backdrop-blur-md transition-all duration-300 flex flex-col gap-4 text-left ${hoverBorder} ${shadowGlow}`}
                id={`why-us-card-${id}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-white/[0.02] ${iconText} border border-white/5`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold font-display uppercase tracking-widest text-white">
                    {point.title}
                  </h3>
                </div>
                
                <p className="text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed leading-normal">
                  {point.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
