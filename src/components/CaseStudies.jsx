import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight, TrendingUp, Award, Layers } from 'lucide-react';
import { siteContent } from '../data/content';
import { SectionHeading } from './common/SectionHeading';
import { openWhatsApp, getWhatsAppUrl } from '../config/whatsapp';

export const CaseStudies = ({ onOpenContactModal }) => {
  const { portfolio } = siteContent;

  const handleProjectInquiry = (project) => {
    const customMsg = `Hello FD Group, I am interested in discussing a development similar to your case study "${project.title}" located in ${project.location}. Scope: ${project.advisoryScope}.`;
    openWhatsApp('projectConsultation', customMsg);
  };

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FLAGSHIP TRACK RECORD"
          title="Curated Advisory Portfolio."
          subtitle="A selection of landmark developments where FD Group's integrated consulting created measurable sales velocity, margin expansion, and banking success."
          align="center"
        />

        {/* 2x2 High-End Editorial Project Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {portfolio.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => handleProjectInquiry(project)}
              className="group relative rounded-sm overflow-hidden bg-[#111215] shadow-luxury border border-[#E5E0D8] hover:border-[#C5A059] transition-all duration-500 flex flex-col justify-end min-h-[440px] cursor-pointer"
            >
              {/* Background Architectural Photo */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-90 group-hover:brightness-75"
                loading="lazy"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111215] via-[#111215]/50 to-transparent" />

              {/* Top Tag Badges */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
                <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/20 rounded-sm text-[10px] font-mono uppercase tracking-widest text-[#DFC48E]">
                  {project.type}
                </span>
                <span className="px-3 py-1 bg-[#C5A059] rounded-sm text-[10px] font-mono uppercase tracking-widest text-[#111215] font-bold shadow-md">
                  {project.metrics}
                </span>
              </div>

              {/* Bottom Content Info */}
              <div className="relative z-10 p-6 sm:p-8">
                <div className="flex items-center gap-1.5 text-xs text-stone-300 mb-2 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{project.location}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide">
                  {project.title}
                </h3>

                <div className="mt-4 pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">
                      Consulting Scope:
                    </span>
                    <span className="text-xs text-[#DFC48E] font-medium">
                      {project.advisoryScope}
                    </span>
                  </div>

                  <div className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white group-hover:text-[#DFC48E] transition-colors">
                    <span>Inquire on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
