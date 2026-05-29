import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, Star, Sparkles, MessageSquare } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Our Services", href: "#services" },
    { label: "Bespoke Portfolio", href: "#portfolio" },
    { label: "Why Us", href: "#why-choose-us" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Connect", href: "#contact" },
  ];

  const handleScrollTo = (targetId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId.replace("#", ""));
    if (element) {
      // Offset for sticky navigation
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
    <header
      id="main-luxury-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-black/75 border-b border-white/[0.08] backdrop-blur-xl py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
          : "bg-transparent py-5 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Elegant Luxury Typography Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleScrollTo("#home");
            }}
            className="flex flex-col group select-none cursor-pointer"
            id="nav-brand-logo"
          >
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-[#d4af37] group-hover:rotate-12 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
              <span className="text-xl font-extrabold font-display tracking-[0.2em] text-white uppercase group-hover:text-[#d4af37] transition-colors duration-300">
                NIWAS
              </span>
            </div>
            <span className="text-[8px] font-bold tracking-[0.52em] text-gray-400 uppercase mt-0.5 whitespace-nowrap block">
              INTERIOR <span className="text-[#d4af37]">•</span> PATNA
            </span>
          </a>

          {/* Core Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" id="desktop-nav-menu">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo(item.href);
                }}
                className="text-xs font-semibold tracking-widest font-sans uppercase text-gray-300 hover:text-[#00f0ff] transition-all duration-300 relative py-1 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#ff007f] to-[#00f0ff] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Quick Connect Trigger Buttons for Quick User Conversion */}
          <div className="hidden sm:flex items-center gap-3" id="desktop-actions">
            
            {/* Quick Phone Conversion Callout */}
            <a
              href="tel:+919263860117"
              className="px-3 py-2 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 transition-all duration-300 rounded-xl flex items-center gap-2 group text-xs text-white"
              title="Call Niwas Interior Executive"
            >
              <Phone className="w-3.5 h-3.5 text-[#00f0ff] animate-pulse" />
              <span className="font-mono text-[11px] font-semibold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-300 group-hover:from-white group-hover:to-white">
                +91 92638 60117
              </span>
            </a>

            {/* Glowing Consultation Converter CTA */}
            <button
              onClick={() => handleScrollTo("#contact")}
              className="px-5 py-2.5 rounded-xl text-xs font-bold font-sans uppercase tracking-widest bg-gradient-to-r from-[#ff007f] via-rose-500 to-[#d4af37] text-white hover:shadow-[0_0_20px_rgba(255,0,127,0.4)] transition-all duration-300 cursor-pointer border border-[#ff007f]/20"
            >
              Book Free Site Visit
            </button>
          </div>

          {/* Mobile Menu Action Indicator */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="tel:+919263860117"
              className="p-2 bg-white/[0.05] border border-white/10 rounded-lg text-[#00f0ff] hover:bg-[#00f0ff]/10 hover:text-white transition-all mr-1"
              title="Direct Call"
            >
              <Phone className="w-4 h-4" />
            </a>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/[0.05] border border-white/10 text-white hover:text-[#d4af37] transition-all"
              aria-label="Toggle navigation menu"
              id="mobile-nav-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Floating Glowing Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="lg:hidden absolute top-full left-0 right-0 bg-black/95 border-b border-white/[0.1] backdrop-blur-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,1)]"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo(item.href);
                  }}
                  className="block px-4 py-3 rounded-xl bg-white/[0.02] border border-white/[0.04] text-sm font-semibold tracking-wider font-sans uppercase text-gray-300 hover:text-[#00f0ff] hover:bg-white/[0.05] transition-all duration-200"
                >
                  {item.label}
                </a>
              ))}
              
              <div className="pt-4 grid grid-cols-2 gap-3" id="mobile-nav-actions">
                <a
                  href="tel:+919263860117"
                  className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-bold tracking-widest uppercase text-white hover:bg-white/[0.08]"
                >
                  <Phone className="w-4 h-4 text-[#00f0ff]" />
                  Call Now
                </a>
                
                <button
                  onClick={() => handleScrollTo("#contact")}
                  className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-gradient-to-r from-[#ff007f] to-[#d4af37] text-xs font-bold tracking-widest uppercase text-white hover:opacity-95"
                >
                  <Star className="w-4 h-4 text-white animate-spin" style={{ animationDuration: "12s" }} />
                  Consult Free
                </button>
              </div>

              <div className="pt-2 text-center">
                <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase block mt-1">
                  ★ Bihar's Highest Rated Interior Studio ★
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
