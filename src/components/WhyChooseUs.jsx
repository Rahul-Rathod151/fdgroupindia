import React from 'react';
import { motion } from 'framer-motion';
import { Award, Layers, Landmark, Sparkles, Target, Compass } from 'lucide-react';
import { siteContent } from '../data/content';
import { SectionHeading } from './common/SectionHeading';

export const WhyChooseUs = () => {
  const { whyChooseUs } = siteContent;

  return (
    <section id="why-us" className="py-24 sm:py-32 bg-[#F5F1E9] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="STRATEGIC ADVANTAGE"
          title="Why Developers Choose FD Group."
          subtitle="We combine the financial acumen of mortgage bankers, the precision of master architects, and the velocity of digital growth marketers."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChooseUs.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 bg-[#FAF8F5] rounded-sm border border-[#E5E0D8] hover:border-[#C5A059] transition-all duration-300 group shadow-sm hover:shadow-luxury-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xl font-bold text-[#A9833B] group-hover:text-[#111215] transition-colors">
                    {item.number}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-[#C5A059] opacity-40 group-hover:opacity-100 transition-opacity" />
                </div>

                <h3 className="text-xl font-serif font-bold text-[#111215] tracking-tight group-hover:text-[#A9833B] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-[#60646D] mt-3 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E5E0D8] flex items-center justify-between text-[11px] font-mono text-[#8E929C] uppercase tracking-wider">
                <span>FD Advisory Principle</span>
                <span className="text-[#C5A059] font-bold">✓</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
