import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projectsData } from "../data";
import { ProjectItem } from "../types";
import { Sparkles, MapPin, Calendar, Eye, X, ArrowRight, ArrowLeft } from "lucide-react";

type ProjectCategory = "All" | "Kitchen" | "Living Room" | "Bedroom" | "Office" | "Ceiling" | "TV Unit";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: { label: string; value: ProjectCategory }[] = [
    { label: "All Concept Projects", value: "All" },
    { label: "Kitchens", value: "Kitchen" },
    { label: "Living rooms", value: "Living Room" },
    { label: "Bed chambers", value: "Bedroom" },
    { label: "Offices", value: "Office" },
    { label: "Ceilings & POP", value: "Ceiling" },
    { label: "TV Walls", value: "TV Unit" }
  ];

  const filteredProjects = selectedCategory === "All"
    ? projectsData
    : projectsData.filter((proj) => proj.category === selectedCategory);

  const handleNextProject = () => {
    if (lightboxIndex === null) return;
    const nextIndex = (lightboxIndex + 1) % filteredProjects.length;
    setLightboxIndex(nextIndex);
  };

  const handlePrevProject = () => {
    if (lightboxIndex === null) return;
    const prevIndex = (lightboxIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setLightboxIndex(prevIndex);
  };

  return (
    <section id="portfolio" className="relative py-20 bg-[#0a0a0a] overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute w-[35vw] h-[35vw] rounded-full bg-cyan-400/[0.02] blur-[120px] top-10 left-10 pointer-events-none" />
      <div className="absolute w-[35vw] h-[35vw] rounded-full bg-pink-500/[0.02] blur-[120px] bottom-10 right-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="projects-container">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/35 mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#d4af37] uppercase font-bold">
              ESTHETIC EXHIBITION
            </span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white">
            Bespoke <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-[#d4af37] to-cyan-400">Featured Showcase</span>
          </h2>
          <div className="w-20 h-1 bg-[#d4af37] mx-auto mt-4 rounded-full shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
          <p className="text-xs sm:text-sm text-gray-400 font-sans max-w-xl mx-auto mt-4 leading-relaxed font-light">
            Our actual real-world executions from Patna's luxury communities. Filter by category to verify construction results.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" id="portfolio-filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold font-sans uppercase tracking-widest transition-all duration-300 pointer-events-auto border cursor-pointer ${
                selectedCategory === cat.value
                  ? "bg-gradient-to-r from-[#ff007f] to-[#d4af37] text-white border-transparent shadow-[0_0_15px_rgba(255,0,127,0.25)]"
                  : "bg-white/[0.02] text-gray-400 border-white/[0.05] hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Project Grid with framer motion staggered entry */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="portfolio-grid-layout"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative rounded-2xl overflow-hidden bg-black border border-white/[0.05] shadow-lg cursor-pointer aspect-[4/3]"
                id={`project-card-${project.id}`}
              >
                {/* Product Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:filter brightness-[0.8]"
                />

                {/* Dark gradient base on bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Constant text overlay (lower boundary) */}
                <div className="absolute bottom-5 left-5 right-5 text-left flex flex-col z-10 transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="text-[10px] font-mono font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-amber-400 uppercase">
                    {project.category} Design
                  </span>
                  <h3 className="text-base font-extrabold font-display uppercase tracking-wider text-white mt-1 group-hover:text-[#d4af37] transition-colors">
                    {project.title}
                  </h3>
                  
                  {/* Subtle info rows appearing on hover */}
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 max-h-0 group-hover:max-h-12 overflow-hidden gap-x-2">
                    <span className="flex items-center gap-1 text-[10px] font-mono text-gray-400">
                      <MapPin className="w-3 h-3 text-cyan-400" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] font-mono text-gray-400">
                      <Calendar className="w-3 h-3 text-pink-400" />
                      {project.completionYear}
                    </span>
                  </div>
                </div>

                {/* Top Quick Eye Icon Indicator */}
                <div className="absolute top-5 right-5 p-3 rounded-full bg-black/60 border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                  <Eye className="w-4 h-4 text-[#d4af37]" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty filter fallbacks */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 text-gray-500 font-sans text-xs">
            No projects found in this design quadrant.
          </div>
        )}

      </div>

      {/* Panoramic Full-Spec Lightbox Slideshow */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div
            id="portfolio-lightbox-overlay"
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-center items-center p-4 select-none"
          >
            {/* Upper Action Panel */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-20">
              <span className="text-xs font-mono text-gray-400">
                Project Showcase {lightboxIndex + 1} of {filteredProjects.length}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2.5 rounded-full bg-white/[0.05] border border-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Slide Navigation Area */}
            <div className="relative w-full max-w-5xl flex items-center justify-between pointer-events-none">
              
              {/* Prev Button */}
              <button
                onClick={handlePrevProject}
                className="absolute left-1 sm:-left-16 p-4 rounded-full bg-black/50 border border-white/10 text-white hover:text-[#d4af37] pointer-events-auto transition-all cursor-pointer z-10"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>

              {/* Main Photo Card */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 p-1 relative pointer-events-auto"
              >
                <img
                  src={filteredProjects[lightboxIndex].image}
                  alt={filteredProjects[lightboxIndex].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl"
                />
                
                {/* Bottom Overlay specs */}
                <div className="absolute bottom-5 left-5 right-5 p-5 rounded-xl bg-black/85 border border-white/10 backdrop-blur-md text-left z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <div>
                    <span className="text-xs font-mono font-bold text-pink-500 uppercase">
                      {filteredProjects[lightboxIndex].category} Concept
                    </span>
                    <h3 className="text-lg font-black font-display text-white tracking-wide uppercase mt-1">
                      {filteredProjects[lightboxIndex].title}
                    </h3>
                    <p className="text-xs text-gray-400 font-sans mt-1">
                      {filteredProjects[lightboxIndex].tagline}
                    </p>
                  </div>

                  <div className="flex gap-4 mt-3 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/10 w-full sm:w-auto">
                    <span className="flex items-center gap-1.5 text-xs font-mono text-gray-300">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      {filteredProjects[lightboxIndex].location}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-mono text-gray-300">
                      <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
                      Completed {filteredProjects[lightboxIndex].completionYear}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Next Button */}
              <button
                onClick={handleNextProject}
                className="absolute right-1 sm:-right-16 p-4 rounded-full bg-black/50 border border-white/10 text-white hover:text-[#d4af37] pointer-events-auto transition-all cursor-pointer z-10"
              >
                <ArrowRight className="w-6 h-6" />
              </button>

            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
