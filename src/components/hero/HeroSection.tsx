import React from 'react';
import RainCanvas from './RainCanvas';
import LightningFlash from './LightningFlash';
import HeroContent from './HeroContent';
import { motion, useScroll, useTransform } from 'motion/react';

export default function HeroSection() {
  const { scrollY } = useScroll();
  const scrollOpacity = useTransform(scrollY, [0, 100], [1, 0]);

  return (
    <section className="relative min-h-screen grid grid-cols-[80px_repeat(10,1fr)_80px] max-w-[var(--content-max)] mx-auto pt-14 overflow-hidden bg-[#060608]">
      {/* MEDIA — Now full width to cover the background where it's raining */}
      <div className="col-start-1 col-end-13 row-start-1 relative min-h-screen">
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center grayscale brightness-[0.3] contrast-[1.2]"
            style={{
              backgroundImage: `url("https://images.unsplash.com/photo-1449156001935-d2863fb72690?q=80&w=2070&auto=format&fit=crop")`,
            }}
          />
          {/* Topographic Overlay */}
          <div className="absolute inset-0 opacity-15 topo" />
          
          {/* Water Shimmer Gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-[55%] bg-gradient-to-t from-[#14505A]/12 via-[#2DD4BF]/04 to-transparent animate-[shimmer_6s_infinite_alternate]" />
          
          {/* Vignettes for readability - Adjusted for left-aligned text */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#060608] via-transparent to-[#060608]/80 z-[3]" />
          
          {/* Bottom vignette */}
          <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[#060608] to-transparent z-[3]" />
        </div>

        {/* Rain Canvas */}
        <div className="absolute inset-0 z-[15] pointer-events-none">
          <RainCanvas />
        </div>

        {/* Lightning Flash */}
        <LightningFlash />

        {/* Sensor Nodes - Adjusted positions */}
        <div className="absolute inset-0 z-[10] pointer-events-none">
          <SensorNode x="45%" y="55%" label="NODE 0A" delay={0} />
          <SensorNode x="65%" y="65%" label="NODE 0B" delay={0.4} />
          <SensorNode x="82%" y="40%" label="NODE 0C" delay={0.8} />
        </div>
      </div>

      {/* CONTENT — Now on the left side (cols 2–8) "where it's raining" */}
      <div className="col-start-2 col-end-8 row-start-1 relative z-20 flex flex-col justify-center px-6 md:px-0 py-20 min-h-screen">
        {/* Left stroke removed as requested */}
        <HeroContent />
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity: scrollOpacity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30 hidden md:flex"
      >
        <span className="font-mono text-[9px] text-[#555] tracking-[0.12em] uppercase">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1L5 5L9 1" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}

function SensorNode({ x, y, label, delay }: { x: string; y: string; label: string; delay: number }) {
  return (
    <div className="absolute w-2 h-2 -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }}>
      <div className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] relative z-[2]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-[#2DD4BF] rounded-full animate-[ringPulse_2.4s_ease-out_infinite]" style={{ animationDelay: `${delay}s` }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-[#2DD4BF] rounded-full animate-[ringPulse_2.4s_ease-out_infinite]" style={{ animationDelay: `${delay + 0.8}s` }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-[#2DD4BF] rounded-full animate-[ringPulse_2.4s_ease-out_infinite]" style={{ animationDelay: `${delay + 1.6}s` }} />
      <div className="absolute top-[14px] left-1/2 -translate-x-1/2 font-mono text-[8px] text-[#2DD4BF] opacity-70 whitespace-nowrap tracking-[0.1em]">
        {label}
      </div>
    </div>
  );
}
