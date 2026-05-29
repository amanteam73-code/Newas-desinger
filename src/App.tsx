import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Stats from "./components/Stats";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(() => {
    // Elegant bypass to prevent repetitive blank/black-out delay during subsequent developer reloads
    if (typeof window !== "undefined") {
      try {
        return !sessionStorage.getItem("niwas_interior_loaded");
      } catch (e) {
        return true;
      }
    }
    return true;
  });

  const handleLoaderComplete = () => {
    try {
      sessionStorage.setItem("niwas_interior_loaded", "true");
    } catch (e) {
      // Safe fallback if sessionStorage is blocked inside nested iFrame sandboxes
    }
    setLoading(false);
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-[#ff007f] selection:text-white font-sans overflow-x-hidden antialiased">
      
      {/* Luxury Loading state */}
      <AnimatePresence mode="wait">
        {loading && (
          <Loader onComplete={handleLoaderComplete} />
        )}
      </AnimatePresence>

      {/* Main Luxury Website (Fades in gently after loading finishes) */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative min-h-screen flex flex-col justify-between"
          id="root-luxury-wrapper"
        >
          {/* Subtle Ambient Glowing Backdrops from Artistic Flair Spec */}
          <div className="bg-glow glow-1 -top-40 -left-40 opacity-25" />
          <div className="bg-glow glow-2 -bottom-40 -right-40 opacity-25" />
          <div className="bg-glow glow-2 top-1/3 right-10 opacity-15" />
          <div className="bg-glow glow-1 bottom-1/3 left-10 opacity-15" />

          {/* Constant Translucent Glass Header Nav */}
          <Navbar />

          <main className="flex-grow">
            {/* Cinematic Panoramic Hero banner */}
            <Hero />

            {/* Quick Milestones stats divider */}
            <Stats />

            {/* Bihar's Showroom Story & Specialties */}
            <About />

            {/* 16 detailed custom styled interactive service panels */}
            <Services />

            {/* Luxury Project Gallery filtering and Lightbox slideshows */}
            <Projects />

            {/* Core credentials value grid */}
            <WhyChooseUs />

            {/* Verified client feedback boards */}
            <Testimonials />

            {/* Interactive site consultation briefs & vector maps */}
            <Contact />
          </main>

          {/* Premium footer featuring the verified signature of Aman Developers */}
          <Footer />
        </motion.div>
      )}

    </div>
  );
}
