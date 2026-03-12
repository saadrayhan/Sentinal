import React, { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { cn } from '../ui/Common';

interface BentoCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
  colSpan?: number;
  rowSpan?: number;
  tag?: string;
  visual?: React.ReactNode;
}

export function BentoCard({ 
  title, 
  description, 
  icon, 
  className, 
  colSpan = 1, 
  rowSpan = 1,
  tag,
  visual
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    };

    card.addEventListener('mousemove', handleMouseMove);
    return () => card.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (visual) {
    return (
      <div
        className={cn(
          "relative bg-[#04080c] overflow-hidden group min-h-[480px]",
          className
        )}
        style={{ 
          gridColumn: `span ${colSpan}`,
          gridRow: `span ${rowSpan}`
        }}
      >
        {visual}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/95 via-transparent to-transparent z-[2]" />
        <div className="absolute bottom-7 left-7 right-7 z-[3]">
          {tag && <div className="font-mono text-[9px] tracking-[0.12em] uppercase text-accent mb-2">{tag}</div>}
          <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-white mb-2">{title}</h3>
          <p className="text-[13px] font-light text-text-secondary leading-relaxed">{description}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative bg-bg p-8 transition-colors duration-300 hover:bg-[#0a0a0e] group overflow-hidden",
        className
      )}
      style={{ 
        gridColumn: `span ${colSpan}`,
        gridRow: `span ${rowSpan}`
      }}
    >
      {/* Mouse Spotlight */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgba(45, 212, 191, 0.06), transparent 60%)`
        }}
      />

      <div className="relative z-10">
        {icon && (
          <div className="w-9 h-9 border border-border rounded-lg flex items-center justify-center mb-4 text-lg bg-white/5">
            {icon}
          </div>
        )}
        <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-white mb-2">{title}</h3>
        <p className="text-[13px] font-light text-text-secondary leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export function BentoGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-[1px] bg-border border border-border rounded-[20px] overflow-hidden">
      {children}
    </div>
  );
}
