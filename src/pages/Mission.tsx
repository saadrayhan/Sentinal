import React from 'react';
import { motion } from 'motion/react';
import { SectionLabel, GridContainer, GridItem } from '../components/ui/Common';
import { Mail, Phone, MapPin, Quote } from 'lucide-react';

export default function Mission() {
  return (
    <main className="bg-[#060608] pt-40 pb-24">
      {/* Pull Quote */}
      <section className="relative">
        <GridContainer className="border-b-0">
          <GridItem colSpan={12} className="py-24 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="max-w-[900px] mx-auto relative"
            >
              <Quote className="absolute -top-12 -left-8 w-24 h-24 text-[#2DD4BF] opacity-5" />
              <h2 className="text-[clamp(36px,5vw,72px)] font-semibold tracking-[-0.04em] leading-[1] text-white mb-12">
                "No community should be caught off guard by <span className="text-[#2DD4BF]">rising water.</span>"
              </h2>
              <div className="flex items-center justify-center gap-4">
                <div className="h-px w-12 bg-[#1A1A1A]" />
                <span className="font-mono text-[12px] text-[#555] uppercase tracking-[0.2em]">
                  SENTINEL EAST FOUNDING PRINCIPLE
                </span>
                <div className="h-px w-12 bg-[#1A1A1A]" />
              </div>
            </motion.div>
          </GridItem>
        </GridContainer>
      </section>

      {/* Editorial Sections - Grid Style */}
      <section className="relative">
        <GridContainer className="border-t">
          <GridItem colSpan={5} className="py-24">
            <SectionLabel>OUR FOUNDING</SectionLabel>
            <h3 className="text-[42px] font-semibold tracking-[-0.03em] text-white mt-6 mb-8 leading-[1.1]">
              A single uncompromising principle.
            </h3>
            <p className="text-[18px] font-light text-[#A0A0A0] leading-relaxed">
              Sentinel East was founded in the wake of a catastrophic coastal event that 
              could have been mitigated with better data. We saw that the technology 
              to predict these events existed, but it wasn't being used to protect 
              the people who needed it most.
            </p>
          </GridItem>
          <GridItem colSpan={7} className="p-0 overflow-hidden relative group border-l border-[#1A1A1A]">
            <img 
              src="https://images.unsplash.com/photo-1518173946687-a4c8a9b749f5?q=80&w=2070&auto=format&fit=crop" 
              alt="Coastal Landscape" 
              className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#060608] via-transparent to-transparent" />
          </GridItem>
        </GridContainer>

        <GridContainer className="border-t">
          <GridItem colSpan={7} className="p-0 overflow-hidden relative group border-r border-[#1A1A1A]">
            <img 
              src="https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?q=80&w=2070&auto=format&fit=crop" 
              alt="Advanced Technology" 
              className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#060608] via-transparent to-transparent" />
          </GridItem>
          <GridItem colSpan={5} className="py-24">
            <SectionLabel>OUR TECHNOLOGY</SectionLabel>
            <h3 className="text-[42px] font-semibold tracking-[-0.03em] text-white mt-6 mb-8 leading-[1.1]">
              Military-grade precision. Civilian-scale reach.
            </h3>
            <p className="text-[18px] font-light text-[#A0A0A0] leading-relaxed">
              We adapted Graph Neural Networks — originally used for complex network 
              analysis — to model the fluid dynamics of coastal flooding. By treating 
              every street, drain, and sensor as a node in a living graph, we can 
              predict how water will move through a community with unprecedented accuracy.
            </p>
          </GridItem>
        </GridContainer>

        <GridContainer className="border-t">
          <GridItem colSpan={12} className="py-32 text-center">
            <div className="max-w-[700px] mx-auto">
              <SectionLabel>OUR MEASURE OF SUCCESS</SectionLabel>
              <div className="text-[100px] md:text-[140px] font-semibold tracking-[-0.05em] text-[#2DD4BF] leading-none my-8">
                94.2%
              </div>
              <p className="text-[20px] font-light text-[#A0A0A0] leading-relaxed">
                Our success isn't measured in data points, but in lives protected. 
                Maintaining a 94.2% confidence interval means our communities have 
                the trust they need to act when the alerts go out.
              </p>
            </div>
          </GridItem>
        </GridContainer>
      </section>

      {/* Leadership - Grid Style */}
      <section className="relative">
        <GridContainer className="border-t border-b">
          <GridItem colSpan={4} className="py-24">
            <SectionLabel>LEADERSHIP</SectionLabel>
            <h3 className="text-[32px] font-semibold tracking-[-0.02em] text-white mt-6 mb-2">Joaquín García</h3>
            <p className="text-[16px] font-light text-[#A0A0A0]">Director, Sentinel East Technologies</p>
          </GridItem>
          <GridItem colSpan={8} className="py-24 border-l border-[#1A1A1A] bg-white/[0.01]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                    <Mail className="w-5 h-5 text-[#2DD4BF]" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#555] uppercase tracking-widest mb-1">Email</span>
                    <p className="text-white font-medium">garcia@sentineleast.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                    <Phone className="w-5 h-5 text-[#2DD4BF]" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#555] uppercase tracking-widest mb-1">Phone</span>
                    <p className="text-white font-medium">+1 (356) 254-6000</p>
                  </div>
                </div>
              </div>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                    <MapPin className="w-5 h-5 text-[#2DD4BF]" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#555] uppercase tracking-widest mb-1">Location</span>
                    <p className="text-white font-medium">Global Command Center<br />San Francisco, CA 94105</p>
                  </div>
                </div>
              </div>
            </div>
          </GridItem>
        </GridContainer>
      </section>
    </main>
  );
}
