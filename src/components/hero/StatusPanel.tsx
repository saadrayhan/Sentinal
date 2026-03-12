import React from 'react';
import { motion } from 'motion/react';
import CountUp from '../ui/CountUp';

export default function StatusPanel() {
  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.9, duration: 0.6 }}
      className="hidden lg:block w-[260px] bg-[#0A0A0E]/80 border border-white/10 rounded-2xl backdrop-blur-2xl p-6 z-10"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] uppercase text-[#555] tracking-[0.12em]">SYSTEM STATUS</span>
        <div className="bg-[#2DD4BF]/10 border border-[#2DD4BF]/20 text-[#2DD4BF] font-mono text-[10px] rounded-full px-[10px] py-[3px]">
          OPERATIONAL
        </div>
      </div>

      <div className="h-[1px] w-full bg-white/10 my-4" />

      <div className="space-y-5">
        <div>
          <div className="font-mono text-[10px] uppercase text-[#555] tracking-[0.10em] mb-1">DATA POINTS / MIN</div>
          <div className="font-mono text-[32px] md:text-[44px] font-semibold text-[#2DD4BF] tracking-[-0.04em] leading-none">
            <CountUp end={847} />
          </div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase text-[#555] tracking-[0.10em] mb-1">NODES ACTIVE</div>
          <div className="font-mono text-[32px] md:text-[44px] font-semibold text-[#2DD4BF] tracking-[-0.04em] leading-none">
            <CountUp end={10} />
          </div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase text-[#555] tracking-[0.10em] mb-1">MODEL CONFIDENCE</div>
          <div className="font-mono text-[32px] md:text-[44px] font-semibold text-[#2DD4BF] tracking-[-0.04em] leading-none">
            <CountUp end={94.2} decimals={1} suffix="%" />
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-white/10 font-mono text-[9px] text-[#555] tracking-[0.08em]">
        UPDATED — 00:00 AGO
      </div>
    </motion.div>
  );
}
