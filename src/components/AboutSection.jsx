import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowUpRight, Compass, ShieldCheck, BarChart3, Layers, MessageSquare } from 'lucide-react';
import { siteContent } from '../data/content';
import { AnimatedCounter } from './common/AnimatedCounter';
import { openWhatsApp, getWhatsAppUrl } from '../config/whatsapp';

export const AboutSection = ({ onOpenContactModal }) => {
  const { about } = siteContent;

  const pillars = [
    { title: "Strategic Financing", desc: "Capital structuring, multi-bank tie-ups, and customer mortgage clearance.", icon: BarChart3 },
    { title: "Project Engineering", desc: "Elevation, spatial efficiency, carpet area optimization & unit mix planning.", icon: Layers },
    { title: "Market Positioning", desc: "Micro-market pricing dynamics, demographic intelligence & launch strategy.", icon: Compass },
    { title: "Digital Acquisition", desc: "Omnichannel Meta/Google ad blitz, 3D CGI tours & qualified site visit generation.", icon: ShieldCheck }
  ];

  const handleDiscoveryCall = (e) => {
    e.preventDefault();
    openWhatsApp('general');
  };

  const whatsappUrl = getWhatsAppUrl('general');

  return (
    <section id="about" className="py-24 sm:py-32 bg-[#FAF8F5] relative overflow-hidden">
      {/* Background Subtle Architectural Grid */}
      <div className="absolute inset-0 architectural-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Strategic Mantra Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 py-3 px-6 rounded-sm bg-[#F5F1E9] border border-[#E5E0D8] inline-flex items-center gap-3 sm:gap-6 flex-wrap"
        >
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase font-bold text-[#C5A059]">
            THE FD ECOSYSTEM
          </span>
          <div className="hidden sm:block w-[1px] h-4 bg-[#DDD5C4]" />
          <div className="flex items-center gap-2 sm:gap-4 text-xs font-mono tracking-wider font-semibold text-[#111215]">
            <span>Plan</span>
            <span className="text-[#C5A059]">→</span>
            <span>Finance</span>
            <span className="text-[#C5A059]">→</span>
            <span>Build</span>
            <span className="text-[#C5A059]">→</span>
            <span>Market</span>
            <span className="text-[#C5A059]">→</span>
            <span className="text-[#A9833B] font-bold">Grow</span>
          </div>
        </motion.div>

        {/* Editorial Split Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Headline & Image Preview */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                <span className="text-xs font-mono uppercase tracking-[0.2em] font-semibold text-[#A9833B]">
                  {about.eyebrow}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-[#111215] leading-[1.18]">
                Building Better <br />
                <span className="italic font-serif text-[#A9833B]">Real Estate</span> Decisions.
              </h2>
            </motion.div>

            {/* Architectural Visual Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-8 relative rounded-sm overflow-hidden shadow-luxury group"
            >
              <img
                src={about.image}
                alt="FD Group Architectural Real Estate Advisory"
                className="w-full h-80 object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111215]/90 via-[#111215]/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#DFC48E]">
                  Pune & Western India Advisory
                </span>
                <p className="text-sm font-serif text-white mt-1">
                  Bridging architectural excellence, banking capital, and digital customer acquisition.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative, Core Pillars & Stats */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-4 text-base sm:text-lg text-[#60646D] font-light leading-relaxed"
            >
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </motion.div>

            {/* 4 Core Pillars Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 * idx }}
                    className="p-5 rounded-sm bg-white border border-[#E5E0D8] hover:border-[#C5A059] transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-sm bg-[#FAF4E8] text-[#A9833B] flex items-center justify-center">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold tracking-wide uppercase font-sans text-[#111215]">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#60646D] leading-normal">
                      {pillar.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* High Impact Statistics Counter Grid */}
            <div className="mt-10 pt-8 border-t border-[#E5E0D8] grid grid-cols-2 sm:grid-cols-4 gap-6">
              {about.stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * idx }}
                  className="flex flex-col"
                >
                  <span className="text-3xl sm:text-4xl font-serif font-bold text-[#A9833B]">
                    <AnimatedCounter value={stat.value} />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider font-mono text-[#111215] mt-1">
                    {stat.label}
                  </span>
                  <span className="text-[11px] text-[#60646D] mt-0.5 leading-tight">
                    {stat.description}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Action prompt -> WhatsApp */}
            <div className="mt-8">
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDiscoveryCall}
                whileHover={{ x: 3 }}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] font-bold text-[#A9833B] hover:text-[#111215] transition-colors group cursor-pointer"
              >
                <span>Schedule a Strategic Discovery on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
