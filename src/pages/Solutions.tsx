import React from 'react';
import { motion } from 'motion/react';
import { SectionLabel, SectionHeadline, GridContainer, GridItem } from '../components/ui/Common';
import { Mic, Shield, Building2, Landmark, ArrowRight } from 'lucide-react';

export default function Solutions() {
  return (
    <main className="bg-[#060608] pt-40 pb-24">
      {/* Municipalities */}
      <section id="municipalities" className="relative">
        <GridContainer className="border-b-0">
          <GridItem colSpan={6} className="py-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-[#2DD4BF]/10 flex items-center justify-center border border-[#2DD4BF]/20">
                <Landmark className="w-5 h-5 text-[#2DD4BF]" />
              </div>
              <SectionLabel>FOR COASTAL MUNICIPALITIES</SectionLabel>
            </div>
            <SectionHeadline className="text-[48px] leading-[1.1] mb-8">
              Your emergency managers need <span className="text-[#2DD4BF]">answers</span>, not data.
            </SectionHeadline>
            <p className="text-[18px] font-light text-[#A0A0A0] leading-relaxed mb-10 max-w-[500px]">
              Real-time flood risk intelligence for decision-making. Automated 
              alert distribution to residents and first responders — hours before water rises.
            </p>
            <a href="/contact" className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full text-[14px] font-semibold hover:bg-[#F0F0F0] transition-all group">
              Request Municipal Access
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </GridItem>
          <GridItem colSpan={6} className="p-0 overflow-hidden relative group border-l border-[#1A1A1A]">
            <img 
              src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=2070&auto=format&fit=crop" 
              alt="Municipal Operations Center" 
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#060608] via-transparent to-transparent" />
            
            {/* Live Status Overlay */}
            <div className="absolute bottom-12 left-12 right-12">
              <div className="p-6 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="font-mono text-[10px] text-white uppercase tracking-widest">EMERGENCY_ALERT_SYSTEM_ACTIVE</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#555]">03:24:12 UTC</span>
                </div>
                <div className="space-y-2">
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "65%" }}
                      transition={{ duration: 2, ease: "easeOut" }}
                      className="h-full bg-[#2DD4BF]" 
                    />
                  </div>
                  <div className="flex justify-between font-mono text-[9px] text-[#A0A0A0]">
                    <span>THREAT_LEVEL_ELEVATED</span>
                    <span>65% CONFIDENCE</span>
                  </div>
                </div>
              </div>
            </div>
          </GridItem>
        </GridContainer>
      </section>

      {/* Insurance */}
      <section id="insurance" className="relative">
        <GridContainer className="border-t">
          <GridItem colSpan={6} className="p-0 overflow-hidden relative group border-r border-[#1A1A1A]">
            <img 
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop" 
              alt="Risk Analysis Interface" 
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#060608] via-transparent to-transparent" />
            
            {/* Radar Animation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 2, opacity: [0, 0.5, 0] }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity, 
                      delay: i * 1.3,
                      ease: "easeOut"
                    }}
                    className="absolute inset-0 w-64 h-64 border border-[#2DD4BF]/30 rounded-full -translate-x-1/2 -translate-y-1/2"
                  />
                ))}
                <div className="w-4 h-4 bg-[#2DD4BF] rounded-full shadow-[0_0_20px_#2DD4BF] relative z-10" />
              </div>
            </div>
          </GridItem>
          <GridItem colSpan={6} className="py-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-[#2DD4BF]/10 flex items-center justify-center border border-[#2DD4BF]/20">
                <Building2 className="w-5 h-5 text-[#2DD4BF]" />
              </div>
              <SectionLabel>FOR INSURANCE COMPANIES</SectionLabel>
            </div>
            <SectionHeadline className="text-[48px] leading-[1.1] mb-8">
              Price risk at <span className="text-[#2DD4BF]">street level</span>, not zip code.
            </SectionHeadline>
            <p className="text-[18px] font-light text-[#A0A0A0] leading-relaxed mb-10 max-w-[500px]">
              Granular flood probability data for underwriting precision. 
              Reduce claims exposure with predictions updated sub-hourly.
            </p>
            <a href="/contact" className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full text-[14px] font-semibold hover:bg-[#F0F0F0] transition-all group">
              Request Carrier Access
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </GridItem>
        </GridContainer>
      </section>

      {/* Homeowners */}
      <section id="homeowners" className="relative">
        <GridContainer className="border-t border-b">
          <GridItem colSpan={7} className="py-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-[#2DD4BF]/10 flex items-center justify-center border border-[#2DD4BF]/20">
                <Shield className="w-5 h-5 text-[#2DD4BF]" />
              </div>
              <SectionLabel>FOR HOMEOWNERS</SectionLabel>
            </div>
            <SectionHeadline className="text-[48px] leading-[1.1] mb-8">
              Ask Guardian. <span className="text-[#2DD4BF]">Get an answer.</span>
            </SectionHeadline>
            <p className="text-[18px] font-light text-[#A0A0A0] leading-relaxed mb-10 max-w-[540px]">
              Meet Guardian — your personal flood assistant. Ask plain-language 
              questions about flooding on your street and get answers before the storm hits.
            </p>
            <div className="flex gap-4">
              <button className="bg-white/5 border border-white/10 text-white px-8 py-3 rounded-full text-[14px] hover:bg-white/10 transition-all font-medium">
                Download App
              </button>
              <button className="bg-transparent border border-white/10 text-[#A0A0A0] px-8 py-3 rounded-full text-[14px] hover:bg-white/5 transition-all font-medium">
                Learn More
              </button>
            </div>
          </GridItem>
          <GridItem colSpan={5} className="py-24 flex justify-center items-center bg-white/[0.01] border-l border-[#1A1A1A]">
            <div className="bg-[#0A0A0C] border border-white/10 rounded-[32px] p-10 w-full max-w-[360px] shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-[#2DD4BF]/10 to-transparent pointer-events-none" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse" />
                    <span className="font-mono text-[10px] text-[#2DD4BF] uppercase tracking-widest">GUARDIAN_LIVE</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-white/40" />
                  </div>
                </div>

                <div className="text-center mb-12">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-20 h-20 rounded-full bg-[#2DD4BF] flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(45,212,191,0.4)]"
                  >
                    <Mic size={32} className="text-black" />
                  </motion.button>
                  <p className="text-white font-medium text-[18px]">Tap to speak</p>
                  <p className="text-[#666] text-[13px] mt-2">"Will my street flood today?"</p>
                </div>

                <div className="space-y-3">
                  {[
                    "Is it safe to drive downtown?",
                    "When will the rain stop?",
                    "Check my basement sensors"
                  ].map((text, i) => (
                    <button 
                      key={i}
                      className="w-full py-4 px-6 rounded-2xl bg-white/5 border border-white/10 text-[14px] text-[#A0A0A0] text-left hover:text-white hover:border-[#2DD4BF]/30 hover:bg-[#2DD4BF]/5 transition-all"
                    >
                      {text}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </GridItem>
        </GridContainer>
      </section>
    </main>
  );
}
