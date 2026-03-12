import React from 'react';
import { motion } from 'motion/react';
import { SectionLabel, SectionHeadline, GridContainer, GridItem } from '../components/ui/Common';
import CountUp from '../components/ui/CountUp';
import { Activity, Cpu, Layers, Zap, Shield, Globe } from 'lucide-react';

export default function Platform() {
  return (
    <main className="bg-[#060608] pt-40 pb-24">
      {/* Platform Hero */}
      <section className="relative">
        <GridContainer className="border-b-0">
          <GridItem colSpan={12} className="pt-12 pb-24">
            <SectionLabel>PLATFORM ARCHITECTURE</SectionLabel>
            <SectionHeadline className="max-w-[800px] mt-6">
              The intelligence stack for a <span className="text-[#2DD4BF]">volatile planet.</span>
            </SectionHeadline>
            <p className="text-[18px] font-light text-[#A0A0A0] leading-relaxed max-w-[540px] mt-8">
              Three layers of continuously learning intelligence. Working in concert. 
              Processing billions of data points to predict the unpredictable.
            </p>
          </GridItem>
        </GridContainer>
      </section>

      {/* Layer A - Grid Style */}
      <section className="relative">
        <GridContainer className="border-t">
          <GridItem colSpan={5} className="py-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-[#2DD4BF]/10 flex items-center justify-center border border-[#2DD4BF]/20">
                <Globe className="w-5 h-5 text-[#2DD4BF]" />
              </div>
              <span className="font-mono text-[11px] text-[#2DD4BF] uppercase tracking-widest">LAYER A</span>
            </div>
            <h3 className="text-[42px] font-semibold tracking-[-0.03em] text-white mb-6 leading-[1.1]">
              Data Aggregator
            </h3>
            <p className="text-[18px] font-light text-[#A0A0A0] leading-relaxed mb-10">
              Real-time sensor mesh, satellite SAR imagery, and crowdsourced 
              environmental reports. A global nervous system for water.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="font-mono text-[32px] font-semibold text-white mb-1">
                  <CountUp end={847} />
                </div>
                <div className="font-mono text-[10px] text-[#555] uppercase tracking-wider">Points / Minute</div>
              </div>
              <div>
                <div className="font-mono text-[32px] font-semibold text-white mb-1">
                  <CountUp end={12} />
                </div>
                <div className="font-mono text-[10px] text-[#555] uppercase tracking-wider">Active Satellites</div>
              </div>
            </div>
          </GridItem>
          <GridItem colSpan={7} className="p-0 overflow-hidden relative min-h-[500px] border-l border-[#1A1A1A]">
            <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
              alt="Global Data Network" 
              className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#060608] via-transparent to-transparent" />
            
            {/* Animated Data Points Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0.5, 1, 0.5],
                  }}
                  transition={{ 
                    duration: 3 + Math.random() * 4,
                    repeat: Infinity,
                    delay: Math.random() * 5,
                  }}
                  className="absolute w-1 h-1 bg-[#2DD4BF] rounded-full shadow-[0_0_8px_#2DD4BF]"
                  style={{ 
                    top: `${Math.random() * 100}%`, 
                    left: `${Math.random() * 100}%` 
                  }}
                />
              ))}
            </div>
            
            <div className="absolute bottom-8 left-8">
              <div className="font-mono text-[10px] text-[#2DD4BF] bg-black/80 px-4 py-2 rounded-full border border-[#2DD4BF]/30 backdrop-blur-md flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-pulse" />
                LIVE_DATA_STREAM_ACTIVE
              </div>
            </div>
          </GridItem>
        </GridContainer>
      </section>

      {/* Layer B - Grid Style */}
      <section className="relative">
        <GridContainer className="border-t">
          <GridItem colSpan={7} className="p-0 overflow-hidden relative min-h-[500px] border-r border-[#1A1A1A]">
            <img 
              src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2070&auto=format&fit=crop" 
              alt="Neural Network Visualization" 
              className="w-full h-full object-cover opacity-40"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#060608] via-transparent to-transparent" />
            
            {/* Neural Network Connections */}
            <svg className="absolute inset-0 w-full h-full opacity-30">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0" />
                  <stop offset="50%" stopColor="#2DD4BF" stopOpacity="1" />
                  <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[...Array(10)].map((_, i) => (
                <motion.line
                  key={i}
                  x1={`${Math.random() * 100}%`}
                  y1={`${Math.random() * 100}%`}
                  x2={`${Math.random() * 100}%`}
                  y2={`${Math.random() * 100}%`}
                  stroke="url(#lineGrad)"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: [0, 1, 0], opacity: [0, 1, 0] }}
                  transition={{ 
                    duration: 5 + Math.random() * 5,
                    repeat: Infinity,
                    delay: Math.random() * 5,
                  }}
                />
              ))}
            </svg>

            <div className="absolute bottom-8 right-8">
              <div className="font-mono text-[10px] text-[#2DD4BF] bg-black/80 px-4 py-2 rounded-full border border-[#2DD4BF]/30 backdrop-blur-md flex items-center gap-2">
                <Cpu className="w-3 h-3" />
                GNN_NODE_PROCESSING_ACTIVE
              </div>
            </div>
          </GridItem>
          <GridItem colSpan={5} className="py-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-[#2DD4BF]/10 flex items-center justify-center border border-[#2DD4BF]/20">
                <Layers className="w-5 h-5 text-[#2DD4BF]" />
              </div>
              <span className="font-mono text-[11px] text-[#2DD4BF] uppercase tracking-widest">LAYER B</span>
            </div>
            <h3 className="text-[42px] font-semibold tracking-[-0.03em] text-white mb-6 leading-[1.1]">
              Synthesis Engine
            </h3>
            <p className="text-[18px] font-light text-[#A0A0A0] leading-relaxed mb-10">
              A Graph Neural Network processing hyper-local environmental 
              relationships. Predicting not just where water goes, but how it behaves.
            </p>
            <div className="flex items-baseline gap-4">
              <div className="font-mono text-[48px] font-semibold text-white">
                <CountUp end={94.2} decimals={1} suffix="%" />
              </div>
              <div className="font-mono text-[11px] text-[#555] uppercase tracking-widest pb-3">
                Model Confidence
              </div>
            </div>
          </GridItem>
        </GridContainer>
      </section>

      {/* Layer C - Grid Style */}
      <section className="relative">
        <GridContainer className="border-t">
          <GridItem colSpan={12} className="py-24 text-center">
            <div className="flex flex-col items-center max-w-[800px] mx-auto">
              <div className="w-12 h-12 rounded-xl bg-[#2DD4BF]/10 flex items-center justify-center border border-[#2DD4BF]/20 mb-8">
                <Activity className="w-6 h-6 text-[#2DD4BF]" />
              </div>
              <span className="font-mono text-[11px] text-[#2DD4BF] uppercase tracking-widest mb-6 block">LAYER C</span>
              <h3 className="text-[48px] md:text-[64px] font-semibold tracking-[-0.04em] text-white mb-8 leading-[1]">
                Actionable Interface
              </h3>
              <p className="text-[20px] font-light text-[#A0A0A0] leading-relaxed mb-16">
                Meet Guardian — your personal flood assistant. Ask plain-language 
                questions about flooding on your street and get answers before the storm hits.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1A1A1A] border border-[#1A1A1A] rounded-2xl overflow-hidden max-w-[1000px] mx-auto">
              {[
                { title: "Multi-channel alerts", desc: "SMS, Push, API, and Siren networks", icon: Zap },
                { title: "Street-level precision", desc: "Hyper-local risk assessment for every home", icon: Shield },
                { title: "72-hour window", desc: "Predictive storm modeling with confidence decay", icon: Activity },
              ].map((item, i) => (
                <div key={i} className="bg-[#060608] p-12 text-left group hover:bg-[#0A0A0C] transition-colors">
                  <item.icon className="w-6 h-6 text-[#2DD4BF] mb-6 opacity-50 group-hover:opacity-100 transition-opacity" />
                  <h4 className="text-[18px] font-semibold text-white mb-3">{item.title}</h4>
                  <p className="text-[14px] font-light text-[#A0A0A0] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </GridItem>
        </GridContainer>
      </section>

      {/* Technical Specs */}
      <section className="relative">
        <GridContainer className="border-t">
          <GridItem colSpan={12} className="py-32">
            <SectionLabel>TECHNICAL SPECIFICATIONS</SectionLabel>
            <SectionHeadline className="mt-6">Built for real-world conditions.</SectionHeadline>

            <div className="mt-20 border-t border-[#1A1A1A]">
              {[
                "Graph Neural Network — 50,000+ node relationship processing",
                "Sub-hourly model refresh cycles — live intelligence, not cached data",
                "Satellite SAR integration for real-time water body detection",
                "Crowdsourced ground-truth reports incorporated in real time",
                "94.2% model confidence across historical flood event validation",
                "Multi-channel alert distribution — mobile, API, and siren networks",
                "72-hour predictive window with confidence decay modeling",
                "SOC 2 Type II compliant data handling"
              ].map((spec, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="grid grid-cols-[60px_1fr_60px] items-center py-8 border-b border-[#1A1A1A] group hover:bg-white/[0.02] transition-colors px-4"
                >
                  <span className="font-mono text-[12px] text-[#444] group-hover:text-[#2DD4BF] transition-colors">0{i + 1}</span>
                  <span className="text-[20px] md:text-[24px] font-medium tracking-[-0.02em] text-[#E0E0E0] group-hover:text-white transition-colors">{spec}</span>
                  <div className="flex justify-end">
                    <div className="w-2 h-2 rounded-full bg-[#2DD4BF] opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_8px_#2DD4BF]" />
                  </div>
                </motion.div>
              ))}
            </div>
          </GridItem>
        </GridContainer>
      </section>
    </main>
  );
}
