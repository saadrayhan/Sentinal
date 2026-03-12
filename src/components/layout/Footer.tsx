import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060608] pt-20 pb-8 px-6">
      <div className="max-w-[1040px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="flex flex-col">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 1L2 4V8C2 11.5 4.5 14.5 8 15C11.5 14.5 14 11.5 14 8V4L8 1Z" stroke="#2DD4BF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-[14px] font-semibold tracking-[-0.02em] text-white">SENTINEL EAST</span>
            </Link>
            <p className="text-[13px] font-light text-[#555555] max-w-[280px] leading-relaxed">
              Advanced flood prediction for communities that stand at the water's edge.
            </p>
            <div className="mt-6 flex items-center gap-2 text-[11px] font-mono text-[#EF4444] uppercase tracking-[0.12em]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-pulse" />
              EMERGENCY RESPONSE READY
            </div>
          </div>

          <div className="flex flex-col md:items-end">
            <div className="flex gap-8">
              <Link to="/platform" className="text-[13.5px] text-[#555555] hover:text-[#A0A0A0] transition-colors">Platform</Link>
              <Link to="/solutions" className="text-[13.5px] text-[#555555] hover:text-[#A0A0A0] transition-colors">Solutions</Link>
              <Link to="/mission" className="text-[13.5px] text-[#555555] hover:text-[#A0A0A0] transition-colors">Mission</Link>
              <Link to="/contact" className="text-[13.5px] text-[#555555] hover:text-[#A0A0A0] transition-colors">Contact</Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4">
          <p className="text-[12px] text-[#555555]">
            © 2026 Sentinel East Technologies. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="text-[12px] text-[#555555] hover:text-[#A0A0A0]">Privacy</Link>
            <Link to="#" className="text-[12px] text-[#555555] hover:text-[#A0A0A0]">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
