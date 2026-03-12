import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SectionLabel, GridContainer, GridItem } from '../components/ui/Common';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <main className="bg-[#060608] pt-40 pb-24">
      <section className="relative">
        <GridContainer className="border-b-0">
          <GridItem colSpan={12} className="py-12">
            <SectionLabel>GET IN TOUCH</SectionLabel>
            <h1 className="text-[48px] md:text-[64px] font-semibold tracking-[-0.04em] text-white mt-6 mb-8 leading-[1]">
              Join the <span className="text-[#2DD4BF]">network.</span>
            </h1>
            <p className="text-[20px] font-light text-[#A0A0A0] leading-relaxed max-w-[600px]">
              Whether you represent a coastal municipality, an insurance organization, 
              or want to protect your community — we want to hear from you.
            </p>
          </GridItem>
        </GridContainer>

        <GridContainer className="border-t border-b">
          {/* Contact Info */}
          <GridItem colSpan={5} className="py-24 pr-12">
            <div className="space-y-12">
              <div>
                <h3 className="text-white font-semibold text-[18px] mb-6">Contact Details</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#2DD4BF]/30 transition-colors">
                      <Mail className="w-5 h-5 text-[#2DD4BF]" />
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#555] uppercase tracking-widest mb-0.5">Email</span>
                      <p className="text-white font-medium">garcia@sentineleast.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#2DD4BF]/30 transition-colors">
                      <Phone className="w-5 h-5 text-[#2DD4BF]" />
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#555] uppercase tracking-widest mb-0.5">Phone</span>
                      <p className="text-white font-medium">+1 (356) 254-6000</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#2DD4BF]/30 transition-colors">
                      <MapPin className="w-5 h-5 text-[#2DD4BF]" />
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#555] uppercase tracking-widest mb-0.5">Location</span>
                      <p className="text-white font-medium">San Francisco, CA</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-12 border-t border-[#1A1A1A]">
                <div className="inline-flex items-center gap-3 bg-[#2DD4BF]/5 border border-[#2DD4BF]/15 rounded-full px-5 py-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse shadow-[0_0_8px_#2DD4BF]" />
                  <span className="font-mono text-[11px] text-[#2DD4BF] uppercase tracking-[0.12em] font-medium">
                    SYSTEMS OPERATIONAL — 10 NODES ACTIVE
                  </span>
                </div>
              </div>
            </div>
          </GridItem>

          {/* Contact Form */}
          <GridItem colSpan={7} className="py-24 pl-12 border-l border-[#1A1A1A] bg-white/[0.01]">
            <form onSubmit={handleSubmit} className="max-w-[500px] space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="block font-mono text-[11px] uppercase text-[#555] tracking-[0.12em]">NAME</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Your name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-[15px] font-light outline-none focus:border-[#2DD4BF]/40 focus:bg-white/[0.08] transition-all placeholder:text-[#333]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block font-mono text-[11px] uppercase text-[#555] tracking-[0.12em]">ORGANIZATION</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Company or municipality"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-[15px] font-light outline-none focus:border-[#2DD4BF]/40 focus:bg-white/[0.08] transition-all placeholder:text-[#333]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-mono text-[11px] uppercase text-[#555] tracking-[0.12em]">I REPRESENT</label>
                <div className="relative">
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-[15px] font-light outline-none focus:border-[#2DD4BF]/40 focus:bg-white/[0.08] transition-all appearance-none cursor-pointer">
                    <option className="bg-[#060608]">Coastal Municipality</option>
                    <option className="bg-[#060608]">Insurance Company</option>
                    <option className="bg-[#060608]">Homeowner</option>
                    <option className="bg-[#060608]">Research / Other</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                      <path d="M1 1L6 6L11 1" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-mono text-[11px] uppercase text-[#555] tracking-[0.12em]">MESSAGE</label>
                <textarea 
                  required
                  rows={5}
                  placeholder="How can we help?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-[15px] font-light outline-none focus:border-[#2DD4BF]/40 focus:bg-white/[0.08] transition-all placeholder:text-[#333] resize-none"
                />
              </div>

              <button 
                type="submit"
                disabled={formState !== 'idle'}
                className={`w-full py-5 rounded-xl font-semibold text-[15px] tracking-[-0.01em] transition-all flex items-center justify-center gap-3 ${
                  formState === 'idle' ? 'bg-white text-black hover:bg-[#F0F0F0] active:scale-[0.98]' :
                  formState === 'sending' ? 'bg-white/60 text-black cursor-wait' :
                  'bg-[#2DD4BF]/10 text-[#2DD4BF] border border-[#2DD4BF]/20'
                }`}
              >
                {formState === 'idle' && (
                  <>
                    REQUEST ACCESS
                    <Send className="w-4 h-4" />
                  </>
                )}
                {formState === 'sending' && (
                  <>
                    SENDING...
                    <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  </>
                )}
                {formState === 'success' && (
                  <>
                    MESSAGE SENT
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </GridItem>
        </GridContainer>
      </section>
    </main>
  );
}
