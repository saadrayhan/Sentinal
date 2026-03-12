import React from 'react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function PageGrid() {
  return (
    <div className="page-grid-container" aria-hidden="true">
      <div className="page-grid-left-edge" />
      {[...Array(11)].map((_, i) => (
        <div key={i} className="page-grid-line" />
      ))}
    </div>
  );
}

export function SectionDivider() {
  return (
    <div className="w-full h-[1px] bg-border max-w-[var(--content-max)] mx-auto" />
  );
}

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-text-tertiary uppercase mb-6", className)}>
      <div className="w-4 h-[1px] bg-text-tertiary" />
      {children}
    </div>
  );
}

export function SectionHeadline({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cn("font-display text-[clamp(28px,3.5vw,44px)] font-semibold tracking-[-0.03em] leading-[1.08] headline mb-6", className)}>
      {children}
    </h2>
  );
}

export function GridContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("grid grid-cols-[80px_repeat(10,1fr)_80px] max-w-[var(--content-max)] mx-auto relative", className)}>
      {children}
    </div>
  );
}

export function GridItem({ 
  children, 
  className, 
  colSpan = 1,
  colStart
}: { 
  children: React.ReactNode; 
  className?: string; 
  colSpan?: number;
  colStart?: number;
}) {
  return (
    <div 
      className={cn("p-8 md:p-12", className)}
      style={{ 
        gridColumn: `${colStart || 'auto'} / span ${colSpan}` 
      }}
    >
      {children}
    </div>
  );
}
