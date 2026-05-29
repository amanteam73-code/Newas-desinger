import { motion } from "motion/react";
import { Sparkles, Phone, MapPin, Clock, Facebook, Instagram, Linkedin, Youtube, ArrowUp } from "lucide-react";

export default function Footer() {
  const socialProfiles = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Youtube, href: "https://youtube.com", label: "YouTube" }
  ];

  const quickLinks = [
    { label: "Home Base", href: "#home" },
    { label: "About Niwas", href: "#about" },
    { label: "Our Services", href: "#services" },
    { label: "Featured Work", href: "#portfolio" },
    { label: "Client Inquiries", href: "#contact" }
  ];

  const handleScrollTo = (targetId: string) => {
    const element = document.getElementById(targetId.replace("#", ""));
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
    <footer id="main-luxury-footer" className="relative bg-[#050505] border-t border-white/[0.05] pt-16 pb-8 overflow-hidden">
      {/* Gentle glowing footer backing */}
      <div className="absolute w-[40vw] h-[300px] rounded-full bg-gradient-to-r from-[#ff007f]/5 to-transparent blur-[120px] bottom-0 left-0 pointer-events-none" />
      <div className="absolute w-[40vw] h-[300px] rounded-full bg-gradient-to-l from-cyan-400/[0.03] to-transparent blur-[120px] bottom-0 right-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="footer-inner-wrapper">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16 text-left">
          
          {/* Brand Presentation Column */}
          <div className="lg:col-span-4 space-y-6" id="footer-col-brand">
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-5 h-5 text-[#d4af37] drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
                <span className="text-xl font-black font-display tracking-[0.2em] text-white">
                  NIWAS INTERIOR
                </span>
              </div>
              <span className="text-[8px] font-mono tracking-[0.52em] text-gray-500 uppercase mt-1">
                Highest-Rated Interior Brand in Bihar
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed">
              Formulating bespoke luxurious residential and commercial environments inside Patna since last 10+ years. We turn spatial raw metrics into world-class design architectures.
            </p>

            {/* Social profiles */}
            <div className="flex gap-3">
              {socialProfiles.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 hover:border-cyan-400/30 text-gray-400 hover:text-white transition-all duration-300"
                    title={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Shortcuts column */}
          <div className="lg:col-span-3 space-y-6" id="footer-col-links">
            <h4 className="text-xs font-mono tracking-widest text-[#d4af37] uppercase font-bold">
              Site Navigation
            </h4>
            
            <ul className="space-y-3 font-sans text-xs">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollTo(link.href);
                    }}
                    className="text-gray-400 hover:text-[#00f0ff] transition-colors duration-200 uppercase tracking-widest text-[10px] font-semibold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6" id="footer-col-contact">
            <h4 className="text-xs font-mono tracking-widest text-[#00f0ff] uppercase font-bold">
              HQ Showroom Connect
            </h4>

            <div className="space-y-4 text-xs font-sans text-gray-300">
              <div className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-[#ff007f] flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed font-light text-gray-400 col-span-2">
                  Gopi Tower, Near Pall Shatabdi Mall, Saguna More, Danapur, Patna, Bihar – 801503
                </p>
              </div>

              <div className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-[#00f0ff] flex-shrink-0" />
                <a href="tel:+919263860117" className="font-mono hover:text-white transition-colors">
                  +91 92638 60117
                </a>
              </div>

              <div className="flex gap-3 items-center text-gray-400">
                <Clock className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                <span>Working Hours: Mon to Sun (10:00 AM - 8:30 PM)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower row / developer signature block */}
        <div className="pt-8 border-t border-white/[0.05] flex flex-col items-center justify-between gap-6" id="footer-bottom-bar">
          
          {/* Scroll to Top Trigger */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="p-3 rounded-full bg-white/[0.02] border border-white/5 text-gray-400 hover:text-white hover:bg-white/[0.06] hover:border-white/10 transition-all cursor-pointer"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4 animate-bounce" />
          </button>

          {/* Copyright claims */}
          <p className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
            © {new Date().getFullYear()} Niwas Interior. All Rights Reserved. Built for Patna & Bihar.
          </p>

          {/* CRITICAL REQUIRED AMAN DEVELOPERS GLOWING LUXURY BOX */}
          <motion.div
            id="aman-developers-box"
            className="relative px-8 py-5 rounded-3xl bg-black/80 backdrop-blur-xl border border-white/[0.04] max-w-sm w-full mx-auto overflow-hidden shadow-[0_0_35px_rgba(255,0,127,0.12)] flex flex-col items-center justify-center text-center group"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            {/* Linear animated neon shine border */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff007f] via-[#d4af37] to-[#00f0ff] opacity-45 group-hover:opacity-85 transition-opacity" />
            <div className="absolute inset-[1.5px] bg-[#0c0c0c] rounded-[22px] z-10" />

            <div className="relative z-20 space-y-0.5">
              <span className="text-[9px] font-mono tracking-[0.35em] text-gray-400 uppercase block font-medium">
                Created By
              </span>
              <h4 className="text-base font-black font-display tracking-[0.16em] text-white uppercase group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:via-[#d4af37] group-hover:to-cyan-400 transition-all duration-300">
                Aman Developers
              </h4>
              <div className="flex items-center justify-center gap-1.5 pt-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-ping" />
                <span className="text-[8.5px] font-mono tracking-[0.25em] text-cyan-400 uppercase font-black">
                  Official App Partners
                </span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </footer>
  );
}
