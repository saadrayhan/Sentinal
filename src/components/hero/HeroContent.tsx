import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function HeroContent() {
  return (
    <div className="w-full flex flex-col">
      {/* Eyebrow Badge */}
      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0, duration: 0.6 }}
        className="flex items-center gap-2 mb-7"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-pulse" />
        <span className="font-mono text-[10px] uppercase text-[#444] tracking-[0.14em]">
          COASTAL FLOOD INTELLIGENCE — LIVE
        </span>
      </motion.div>

      {/* Headline */}
      <h1 className="font-display text-[clamp(40px,4.5vw,72px)] font-semibold tracking-[-0.04em] leading-[1.03] mb-6">
        <motion.span
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="block headline"
        >
          By the time it rains,
        </motion.span>
        <motion.span
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="block headline"
        >
          It's already
        </motion.span>
        <motion.span
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="block accent-word"
        >
          too late.
        </motion.span>
      </h1>

      {/* Sub-headline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.6 }}
        className="text-[16px] font-light text-[#A0A0A0] leading-[1.65] max-w-[360px] mb-9"
      >
        Graph Neural Intelligence monitoring every waterway, sensor, and weather pattern — so your community is never caught off guard.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="flex flex-wrap gap-3 mb-10"
      >
        <Link
          to="/contact"
          className="bg-white text-black px-6 py-3 rounded-lg text-[13.5px] font-semibold tracking-[-0.01em] hover:opacity-[0.86] transition-all active:scale-[0.98]"
        >
          Request Network Access →
        </Link>
        <Link
          to="/platform"
          className="bg-transparent border border-white/10 text-[#A0A0A0] hover:text-white hover:border-white/20 hover:bg-white/5 px-6 py-3 rounded-lg text-[13.5px] font-semibold tracking-[-0.01em] transition-all"
        >
          See How It Works
        </Link>
      </motion.div>

      {/* Status Panel */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="pt-7 border-t border-white/10"
      >
        <div className="grid grid-cols-2 gap-5">
          <div>
            <div className="font-mono text-[clamp(28px,3vw,40px)] font-semibold tracking-[-0.04em] leading-none mb-1 accent-word">
              847
            </div>
            <div className="font-mono text-[9px] tracking-[0.1em] uppercase text-[#444]">
              Data pts / min
            </div>
          </div>
          <div>
            <div className="font-mono text-[clamp(28px,3vw,40px)] font-semibold tracking-[-0.04em] leading-none mb-1 accent-word">
              94.2%
            </div>
            <div className="font-mono text-[9px] tracking-[0.1em] uppercase text-[#444]">
              Model confidence
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
