import React from 'react';
import { motion } from 'motion/react';
import HeroSection from '../components/hero/HeroSection';
import { SectionDivider, SectionLabel, SectionHeadline, GridContainer, GridItem } from '../components/ui/Common';
import { BentoGrid, BentoCard } from '../components/ui/BentoGrid';
import CountUp from '../components/ui/CountUp';
import { Waves, Bell, Network, Mic, Map, ShieldCheck, ArrowRight, Activity, Globe, Zap, Quote } from 'lucide-react';

export default function Home() {
  return (
    <main className="bg-[#060608]">
      <HeroSection />

      {/* Social Proof Logos */}
      <section className="relative">
        <GridContainer className="border-y border-[#1A1A1A]">
          <GridItem colSpan={12} className="py-16">
            <div className="flex flex-col items-center">
              <span className="text-[11px] text-[#444] uppercase tracking-[0.2em] mb-10 font-mono">PROTECTING COMMUNITIES ALONGSIDE</span>
              <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-20 grayscale hover:opacity-40 transition-opacity duration-500">
                {/* Placeholder Logos with more structure */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-white/40" />
                  <div className="h-4 w-24 bg-white/20 rounded-full" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/40" />
                  <div className="h-4 w-32 bg-white/20 rounded-full" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rotate-45 bg-white/40" />
                  <div className="h-4 w-28 bg-white/20 rounded-full" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-6 bg-white/40 rounded-sm" />
                  <div className="h-4 w-24 bg-white/20 rounded-full" />
                </div>
              </div>
            </div>
          </GridItem>
        </GridContainer>
      </section>

      {/* The Problem - Grid Style */}
      <section className="relative">
        <GridContainer className="border-b border-[#1A1A1A]">
          {/* Vertical grid line visible through sections */}
          <div className="absolute left-[calc(80px+(100%-160px)/10*5)] top-0 bottom-0 w-[1px] bg-[#1A1A1A] pointer-events-none" />
          
          <GridItem colStart={2} colSpan={5} className="border-r border-[#1A1A1A] py-32 pr-16">
            <SectionLabel>THE PROBLEM</SectionLabel>
            <SectionHeadline className="max-w-[500px] mt-6">
              47,000 people live below the flood line. <span className="text-[#2DD4BF]">Most don't know it.</span>
            </SectionHeadline>
            <p className="text-[18px] font-light text-[#A0A0A0] leading-[1.7] max-w-[440px] mt-8">
              Their governments find out too late. Their insurers calculate risk without 
              real data. We built the intelligence layer that changes all three.
            </p>
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#060608] bg-[#1A1A1A] overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-[#060608] bg-[#1A1A1A] flex items-center justify-center text-[10px] text-white font-mono">
                  +47k
                </div>
              </div>
              <span className="text-[13px] text-[#555] font-mono uppercase tracking-widest">At-risk residents monitored</span>
            </div>
          </GridItem>
          
          <GridItem colStart={7} colSpan={6} className="py-32 pl-16 flex items-center justify-center relative overflow-hidden bg-white/[0.01]">
            <div className="absolute inset-0 opacity-10 topo" />
            <div className="text-center relative z-10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[clamp(100px,12vw,160px)] font-semibold tracking-[-0.06em] leading-[0.8] font-mono text-white"
              >
                <CountUp end={80} suffix="%" />
              </motion.div>
              <p className="text-[14px] font-light text-[#A0A0A0] max-w-[240px] mx-auto mt-8 leading-relaxed uppercase tracking-[0.1em]">
                of flood deaths occur in areas with no early warning system
              </p>
              <div className="mt-10 inline-flex items-center gap-2 text-[#2DD4BF] font-mono text-[11px] uppercase tracking-widest">
                <Activity className="w-3 h-3 animate-pulse" />
                Critical Data Gap Identified
              </div>
            </div>
          </GridItem>
        </GridContainer>
      </section>

      {/* Features Bento */}
      <section className="py-32 px-6 md:px-20 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#1A1A1A] to-transparent" />
        
        <div className="max-w-[var(--content-max)] mx-auto">
          <div className="grid grid-cols-[80px_repeat(10,1fr)_80px] mb-20">
            <div className="col-start-2 col-end-9">
              <SectionLabel>PLATFORM CAPABILITIES</SectionLabel>
              <SectionHeadline className="max-w-[600px] mt-6">
                Everything you need to <span className="text-[#2DD4BF]">predict, alert, and protect.</span>
              </SectionHeadline>
            </div>
          </div>

          <BentoGrid>
            {/* IMAGE CARD */}
            <BentoCard 
              colSpan={7}
              rowSpan={2}
              tag="● Live · 10 nodes active"
              title="Real-Time Flood Detection"
              description="Instantaneous water level monitoring and flash flood alerts. Our sensor mesh provides crucial lead time for evacuation when every second counts."
              visual={
                <div className="absolute inset-0">
                  <img 
                    src="https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=2070&auto=format&fit=crop" 
                    alt="Water Surface" 
                    className="w-full h-full object-cover opacity-40"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#145064]/40 to-transparent z-[1]" />
                  <div className="absolute inset-0 opacity-20 topo" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent z-[2]" />
                  
                  {/* Animated Wave Overlay */}
                  <motion.div 
                    animate={{ 
                      y: [0, -10, 0],
                      opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#2DD4BF]/10 to-transparent blur-3xl"
                  />
                </div>
              }
            />
            
            <BentoCard 
              colSpan={5}
              icon={<Bell size={20} className="text-[#2DD4BF]" />}
              title="Emergency Alert Distribution"
              description="Multi-channel warning system reaching mobile, sirens, and broadcast networks simultaneously."
            />
            
            <BentoCard 
              colSpan={5}
              icon={<Network size={20} className="text-[#2DD4BF]" />}
              title="Graph Neural Network Core"
              description="Processing 50,000+ node relationships to understand coastline behavior and fluid dynamics."
            />
            
            <BentoCard 
              colSpan={5}
              icon={<Mic size={20} className="text-[#2DD4BF]" />}
              title="Guardian Voice Interface"
              description="Ask 'Will my street flood today?' in plain language. Get a direct answer based on live sensor data."
            />
            
            <BentoCard 
              colSpan={7}
              icon={<Map size={20} className="text-[#2DD4BF]" />}
              title="Evacuation Route Planning"
              description="Dynamic routing identifying safe passages during mass evacuation scenarios, updated in real-time as water levels change."
              visual={
                <div className="absolute inset-0">
                  <img 
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop" 
                    alt="City Map" 
                    className="w-full h-full object-cover opacity-20 grayscale"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent z-[2]" />
                  <div className="absolute inset-0 grid-bg opacity-10" />
                </div>
              }
            />
          </BentoGrid>
        </div>
      </section>

      {/* Full-Bleed Section: Developer Intelligence */}
      <section className="relative w-full min-h-[600px] overflow-hidden border-y border-[#1A1A1A]">
        <div className="absolute inset-0 bg-[#050507]" />
        <div className="absolute inset-0 opacity-10 topo animate-[lineScan_25s_linear_infinite]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060608] via-transparent to-[#060608]" />

        <div className="relative z-10 max-w-[var(--content-max)] mx-auto grid grid-cols-[80px_repeat(10,1fr)_80px] py-32">
          <div className="col-start-2 col-end-7">
            <SectionLabel>DEVELOPER INTELLIGENCE</SectionLabel>
            <SectionHeadline className="mt-6">Query the network.<br /><span className="text-[#2DD4BF]">Get answers.</span></SectionHeadline>
            <p className="text-[18px] font-light text-[#A0A0A0] leading-[1.7] max-w-[440px] mt-8">
              Sentinel East exposes a clean API for municipalities and platforms 
              to query flood risk at street level, in real time. Built for developers 
              who need precision.
            </p>
            <div className="mt-12 flex items-center gap-8">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#2DD4BF]" />
                <span className="font-mono text-[11px] text-white uppercase tracking-widest">Low Latency</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2DD4BF]" />
                <span className="font-mono text-[11px] text-white uppercase tracking-widest">SOC 2 Type II</span>
              </div>
            </div>
            <a href="/contact" className="inline-flex items-center gap-2 mt-10 text-[14px] font-medium text-white hover:text-[#2DD4BF] transition-colors group">
              Request API access 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          <div className="col-start-8 col-end-13 flex items-center">
            <div className="w-full bg-[#0A0A0C] rounded-2xl overflow-hidden border border-[#1A1A1A] shadow-2xl">
              <div className="bg-white/5 px-6 py-4 border-b border-[#1A1A1A] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                  <span className="font-mono text-[11px] text-[#555] ml-4">sentinel-query.js</span>
                </div>
                <div className="font-mono text-[10px] text-[#2DD4BF] opacity-50">NODE_V18.1.0</div>
              </div>
              <div className="p-8 font-mono text-[13px] leading-[1.8] text-[#A0A0A0]">
                <div><span className="text-[#2DD4BF]">const</span> sentinel = <span className="text-[#2DD4BF]">await</span> SentinelEast.<span className="text-[#2DD4BF]">connect</span>({`{`}</div>
                <div className="pl-6">node: <span className="text-[#86efac]">'east-coast-mesh'</span>,</div>
                <div className="pl-6">apiKey: <span className="text-[#86efac]">process.env.SENTINEL_KEY</span></div>
                <div>{`}`}粉)</div>
                <div className="mt-4"><span className="text-[#2DD4BF]">const</span> forecast = <span className="text-[#2DD4BF]">await</span> sentinel.<span className="text-[#2DD4BF]">query</span>({`{`}</div>
                <div className="pl-6">location: <span className="text-[#86efac]">'Atlantic City, NJ'</span>,</div>
                <div className="pl-6">window: <span className="text-[#86efac]">'72h'</span>,</div>
                <div className="pl-6">resolution: <span className="text-[#86efac]">'street-level'</span></div>
                <div>{`}`}粉)</div>
                <div className="mt-6 text-[#444] italic">// Response: {`{`} floodRisk: <span className="text-[#fbbf24]">0.83</span>, peak: <span className="text-[#86efac]">'14:00'</span> {`}`}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row - Grid Style */}
      <section className="relative">
        <GridContainer className="border-b border-[#1A1A1A]">
          <GridItem colStart={2} colSpan={3} className="border-r border-[#1A1A1A] py-20 group">
            <div className="text-[clamp(56px,7vw,90px)] font-semibold tracking-[-0.06em] leading-[0.8] font-mono text-white mb-6 group-hover:text-[#2DD4BF] transition-colors">
              847<span className="text-[0.5em] text-[#444] ml-1">/min</span>
            </div>
            <p className="text-[14px] font-light text-[#666] max-w-[220px] leading-relaxed">Data points ingested across active sensor nodes</p>
          </GridItem>
          
          <GridItem colStart={5} colSpan={4} className="border-r border-[#1A1A1A] py-20 bg-white/[0.01] group">
            <div className="text-[clamp(56px,7vw,90px)] font-semibold tracking-[-0.06em] leading-[0.8] font-mono text-white mb-6 group-hover:text-[#2DD4BF] transition-colors">
              94.2<span className="text-[0.5em] text-[#444] ml-1">%</span>
            </div>
            <p className="text-[14px] font-light text-[#666] max-w-[220px] leading-relaxed">Model confidence across historical validation</p>
          </GridItem>
          
          <GridItem colStart={9} colSpan={4} className="py-20 group">
            <div className="text-[clamp(56px,7vw,90px)] font-semibold tracking-[-0.06em] leading-[0.8] font-mono text-white mb-6 group-hover:text-[#2DD4BF] transition-colors">
              72<span className="text-[0.5em] text-[#444] ml-1">hr</span>
            </div>
            <p className="text-[14px] font-light text-[#666] max-w-[220px] leading-relaxed">Predictive window per storm event</p>
          </GridItem>
        </GridContainer>
      </section>

      {/* Testimonial - Image Left, Quote Right */}
      <section className="relative">
        <GridContainer className="border-b border-[#1A1A1A]">
          <GridItem colStart={1} colSpan={4} className="p-0 relative min-h-[450px] overflow-hidden bg-[#040810] border-r border-[#1A1A1A]">
            <img 
              src="https://images.unsplash.com/photo-1577412647305-991150c7d163?q=80&w=2070&auto=format&fit=crop" 
              alt="Coastal City" 
              className="w-full h-full object-cover opacity-40 grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#060608]" />
            <div className="absolute inset-0 grid-bg opacity-20" />
            
            <div className="absolute bottom-8 left-8">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-[#2DD4BF]" />
                <span className="font-mono text-[10px] text-white uppercase tracking-widest">Atlantic City Node</span>
              </div>
            </div>
          </GridItem>
          
          <GridItem colStart={5} colSpan={8} className="py-24 px-20 flex flex-col justify-center">
            <div className="w-12 h-12 rounded-full bg-[#2DD4BF]/10 flex items-center justify-center mb-10">
              <Quote className="w-6 h-6 text-[#2DD4BF]" />
            </div>
            <p className="text-[clamp(24px,3vw,36px)] font-light tracking-[-0.03em] leading-[1.3] text-white max-w-[680px] mb-10">
              Sentinel East gave us 18 hours of warning before the last storm. We had every resident in the flood zone evacuated in time. <span className="text-[#2DD4BF]">It saved lives.</span>
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#1A1A1A]" />
              <div>
                <div className="text-white font-medium text-[15px]">Sarah Jenkins</div>
                <div className="font-mono text-[11px] text-[#555] tracking-[0.1em] uppercase mt-1">
                  Emergency Management Director
                </div>
              </div>
            </div>
          </GridItem>
        </GridContainer>
      </section>

      {/* Final CTA */}
      <section className="py-40 px-6 relative overflow-hidden">
        {/* Animated Background Glow */}
        <div className="absolute bottom-[-200px] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-[#2DD4BF]/20 to-transparent blur-[120px] animate-[pulse-glow_6s_infinite]" />
        
        <div className="max-w-[var(--content-max)] mx-auto grid grid-cols-[80px_repeat(10,1fr)_80px] relative z-10">
          <div className="col-start-3 col-end-11 text-center">
            <SectionLabel className="justify-center mb-8">GET STARTED</SectionLabel>
            <h2 className="text-[clamp(48px,6vw,80px)] font-semibold tracking-[-0.05em] leading-[1] text-white mb-8">
              Your coast deserves<br /><span className="text-[#2DD4BF]">better intelligence.</span>
            </h2>
            <p className="text-[20px] font-light text-[#A0A0A0] max-w-[500px] mx-auto mb-12 leading-relaxed">
              Join the municipalities and organizations already on the Sentinel East network.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/contact" className="bg-white text-black px-10 py-4 rounded-full text-[15px] font-semibold hover:bg-[#F0F0F0] transition-all flex items-center gap-2 group">
                Request Network Access
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="/platform" className="bg-transparent border border-[#1A1A1A] text-white px-10 py-4 rounded-full text-[15px] font-semibold hover:bg-white/5 transition-all">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
