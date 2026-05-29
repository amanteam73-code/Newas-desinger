import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const onCompleteRef = useRef(onComplete);

  // Keep onComplete ref updated to avoid stale closures
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Handle progress incremental emulation
  useEffect(() => {
    let timerId: ReturnType<typeof setTimeout> | null = null;
    
    const tick = () => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 100;
        }
        const increment = Math.floor(Math.random() * 15) + 6;
        const next = Math.min(prev + increment, 100);
        
        // Schedule next tick if not complete yet
        if (next < 100) {
          timerId = setTimeout(tick, 90);
        }
        return next;
      });
    };

    timerId = setTimeout(tick, 100);

    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  // Safe side-effect handler when progress hits 100%
  useEffect(() => {
    if (progress >= 100) {
      const exitTimer = setTimeout(() => {
        onCompleteRef.current();
      }, 500); // 500ms delay to let user appreciate the completed state

      return () => clearTimeout(exitTimer);
    }
  }, [progress]);

  return (
    <motion.div
      id="luxury-loader-container"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      className="fixed inset-0 bg-[#050505] z-50 flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Absolute ambient glowing blobs */}
      <div id="loader-glow-1" className="absolute w-[40vw] h-[40vw] rounded-full bg-gradient-to-r from-pink-500/10 to-rose-600/10 blur-[80px] -top-10 -left-10 animate-pulse duration-[6000ms]" />
      <div id="loader-glow-2" className="absolute w-[40vw] h-[40vw] rounded-full bg-gradient-to-r from-cyan-400/10 to-blue-500/10 blur-[90px] -bottom-10 -right-10 animate-pulse duration-[8000ms]" />

      <div id="loader-content" className="relative z-10 w-full max-w-md px-6 text-center select-none">
        
        {/* Animated Brand Emblem */}
        <motion.div
          id="loader-emblem-wrap"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative inline-flex items-center justify-center p-4 mb-6 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-xl shadow-[0_0_50px_rgba(212,175,55,0.15)]"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-yellow-500/10 to-transparent rounded-2xl animate-pulse" />
          <Sparkles className="w-12 h-12 text-[#d4af37] animate-pulse drop-shadow-[0_0_12px_rgba(212,175,55,0.5)]" />
        </motion.div>

        {/* Brand Typography */}
        <motion.div
          id="loader-brand-title"
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-1"
        >
          <h1 className="text-3xl font-extrabold font-display uppercase tracking-[0.25em] text-white">
            NIWAS
          </h1>
          <span className="text-[10px] font-medium tracking-[0.5em] text-[#d4af37] uppercase block mt-1">
            INTERIOR
          </span>
        </motion.div>

        <motion.p
          id="loader-subtext"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.3 }}
          className="text-xs text-gray-400 max-w-xs mx-auto mt-2 font-sans tracking-wide"
        >
          Bihar's Masterwork Architecture & Artistry
        </motion.p>

        {/* Counter and Status */}
        <div className="mt-14 mb-3 flex justify-between items-end px-1">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#00f0ff] animate-pulse">
            {progress < 100 ? "Restructuring Space..." : "Artistry Ready"}
          </span>
          <span className="text-xl font-bold font-mono text-white bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
            {progress}%
          </span>
        </div>

        {/* Custom Progress Bar */}
        <div id="loader-bar-bg" className="h-[3px] bg-white/[0.06] rounded-full overflow-hidden relative">
          <motion.div
            id="loader-bar-fill"
            className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-[#ff007f] via-[#d4af37] to-[#00f0ff]"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
          {/* Subtle neon glow trailing dot */}
          {progress < 100 && (
            <div
              className="absolute top-0 bottom-0 w-2 blur-[1px] bg-white shadow-[0_0_10px_rgba(255,255,255,1)]"
              style={{ left: `calc(${progress}% - 8px)` }}
            />
          )}
        </div>

        {/* Bihar Top Rated Emblem */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex justify-center items-center gap-2 text-xs text-white"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-sans text-[11px] font-semibold tracking-wide">
            Verified 4.9★ Google Interior Brand
          </span>
        </motion.div>

      </div>
    </motion.div>
  );
}
