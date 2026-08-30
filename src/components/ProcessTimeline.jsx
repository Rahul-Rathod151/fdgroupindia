import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, MessageSquare } from 'lucide-react';
import { siteContent } from '../data/content';
import { SectionHeading } from './common/SectionHeading';
import { openWhatsApp, getWhatsAppUrl } from '../config/whatsapp';

export const ProcessTimeline = ({ onOpenContactModal }) => {
  const { process } = siteContent;

  const handleInitiateDiscovery = (e) => {
    e.preventDefault();
    openWhatsApp('expert');
  };

  const whatsappUrl = getWhatsAppUrl('expert');

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="UNIFIED ROADMAP"
          title="One Partner. Every Stage."
          subtitle="From initial site feasibility and bank syndication to launch day marketing blitz and long-term project absorption."
          align="center"
        />

        {/* 7-Stage Process Stepper Bar */}
        <div className="mt-16 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-[1px] bg-[#E5E0D8] -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4 relative z-10">
            {process.map((stage, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white p-5 rounded-sm border border-[#E5E0D8] hover:border-[#C5A059] transition-all duration-300 group shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-[#A9833B] bg-[#FAF4E8] px-2 py-0.5 rounded-sm">
                      {stage.step}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] opacity-40 group-hover:opacity-100" />
                  </div>

                  <h4 className="text-base font-serif font-bold text-[#111215] group-hover:text-[#A9833B] transition-colors">
                    {stage.title}
                  </h4>

                  <p className="text-xs text-[#60646D] mt-2 leading-relaxed font-light">
                    {stage.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F5F1E9] flex items-center justify-between text-[10px] font-mono text-[#8E929C]">
                  <span>PHASE 0{idx + 1}</span>
                  <span className="text-[#C5A059]">✓</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Action Prompt -> WhatsApp */}
        <div className="mt-12 text-center">
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleInitiateDiscovery}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-8 py-3.5 bg-[#111215] hover:bg-[#C5A059] text-[#C5A059] hover:text-[#111215] font-mono text-xs uppercase tracking-widest font-bold rounded-sm transition-all duration-300 shadow-md group cursor-pointer"
          >
            <span>Initiate Discovery for Your Project on WhatsApp</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>
      </div>
    </section>
  );
};
