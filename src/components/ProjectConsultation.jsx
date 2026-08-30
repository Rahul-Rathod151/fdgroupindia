import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronRight, Layers, ArrowUpRight, Award, Compass, Eye, MessageSquare } from 'lucide-react';
import { siteContent } from '../data/content';
import { SectionHeading } from './common/SectionHeading';
import { openWhatsApp, getWhatsAppUrl } from '../config/whatsapp';

export const ProjectConsultation = ({ onOpenContactModal }) => {
  const { projectConsultation } = siteContent;
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const activeStep = projectConsultation.steps[activeStepIndex];

  const handleRequestBlueprint = (e) => {
    e.preventDefault();
    openWhatsApp('projectConsultation');
  };

  const whatsappUrl = getWhatsAppUrl('projectConsultation');

  return (
    <section id="project-consultation" className="py-24 sm:py-32 bg-[#F5F1E9] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow={projectConsultation.eyebrow}
          title={projectConsultation.heading}
          subtitle={projectConsultation.description}
          align="center"
        />

        {/* Step Navigation Pills (Mobile / Tablet Horizontal Scroller) */}
        <div className="mt-12 flex lg:hidden overflow-x-auto no-scrollbar gap-2 pb-2">
          {projectConsultation.steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStepIndex(idx)}
              className={`flex-shrink-0 px-4 py-2 rounded-sm text-xs font-mono tracking-wider uppercase transition-all ${
                activeStepIndex === idx
                  ? 'bg-[#111215] text-[#C5A059] font-bold shadow-md'
                  : 'bg-white text-[#60646D] border border-[#E5E0D8]'
              }`}
            >
              {step.step} : {step.title}
            </button>
          ))}
        </div>

        {/* Main Interactive Split Showcase */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive 8-Step Selector */}
          <div className="lg:col-span-6 space-y-2.5">
            {projectConsultation.steps.map((step, idx) => {
              const isActive = activeStepIndex === idx;

              return (
                <motion.div
                  key={idx}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`p-4 sm:p-5 rounded-sm cursor-pointer transition-all duration-300 border ${
                    isActive
                      ? 'bg-[#FAF8F5] border-[#C5A059] shadow-luxury'
                      : 'bg-white/70 hover:bg-white border-[#E5E0D8] hover:border-[#DDD5C4]'
                  }`}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded-sm ${
                        isActive ? 'bg-[#111215] text-[#C5A059]' : 'bg-[#F5F1E9] text-[#8E929C]'
                      }`}>
                        {step.step}
                      </span>
                      <h4 className={`text-base font-serif font-bold tracking-tight ${
                        isActive ? 'text-[#111215]' : 'text-[#4A4E58]'
                      }`}>
                        {step.title}
                      </h4>
                    </div>

                    <span className={`text-[11px] font-mono uppercase tracking-wider hidden sm:block ${
                      isActive ? 'text-[#A9833B] font-semibold' : 'text-[#8E929C]'
                    }`}>
                      {step.stat}
                    </span>
                  </div>

                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-3 pt-3 border-t border-[#E5E0D8]"
                    >
                      <p className="text-xs sm:text-sm text-[#60646D] leading-relaxed">
                        {step.description}
                      </p>

                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {step.deliverables.map((item, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-2 text-xs text-[#111215]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                            <span className="truncate">{item}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Architectural Visualizer & Dynamic Detail Card */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="bg-[#111215] text-white rounded-sm overflow-hidden border border-white/10 shadow-2xl flex flex-col">
              {/* Dynamic Image Canvas */}
              <div className="relative h-72 sm:h-96 w-full overflow-hidden bg-black">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeStep.image}
                    src={activeStep.image}
                    alt={activeStep.title}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-cover object-center filter brightness-90 contrast-105"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-[#111215] via-[#111215]/30 to-transparent" />

                {/* Floating Architectural Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-[#C5A059]/40 rounded-sm text-[10px] font-mono uppercase tracking-widest text-[#DFC48E]">
                    {activeStep.step} / 08
                  </span>
                  <span className="px-3 py-1 bg-[#C5A059] rounded-sm text-[10px] font-mono uppercase tracking-widest text-[#111215] font-bold">
                    {activeStep.stat}
                  </span>
                </div>

                {/* Bottom title overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <span className="text-xs font-mono uppercase tracking-widest text-stone-300">
                    {activeStep.subtitle}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-0.5">
                    {activeStep.title}
                  </h3>
                </div>
              </div>

              {/* Detail Content & Action Box */}
              <div className="p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A059] block mb-2 font-semibold">
                    STRATEGIC CONSULTANCY DELIVERABLES
                  </span>
                  <ul className="space-y-2">
                    {activeStep.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-300">
                        <span className="text-[#C5A059] font-mono font-bold">0{idx + 1}.</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-stone-400">
                    Ready to engineer market-ready layout & elevation?
                  </div>
                  <motion.a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleRequestBlueprint}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto px-5 py-2.5 bg-[#C5A059] hover:bg-[#DFC48E] text-[#111215] font-mono text-xs uppercase tracking-widest font-bold rounded-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Request Project Blueprint on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
