import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star, HelpCircle, ChevronDown } from 'lucide-react';
import { siteContent } from '../data/content';
import { SectionHeading } from './common/SectionHeading';

export const Testimonials = () => {
  const { testimonials, faq } = siteContent;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  const nextTestimonial = () => {
    setCurrentIdx((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIdx];

  const toggleFaq = (index) => {
    setOpenFaqIdx(openFaqIdx === index ? null : index);
  };

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="CLIENT ENDORSEMENTS"
          title="Proven Impact Across the Industry."
          subtitle="Read how developers and discerning homebuyers experience FD Group's precision advisory."
          align="center"
        />

        {/* Testimonials Editorial Quote Box */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="relative bg-[#111215] text-white p-8 sm:p-12 rounded-sm border border-white/10 shadow-2xl overflow-hidden">
            {/* Ambient Background Accent */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <Quote className="w-10 h-10 text-[#C5A059]/40" />
                <div className="flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full border border-white/10">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                  ))}
                  <span className="text-[10px] font-mono text-[#DFC48E] ml-1 uppercase">
                    5.0 Verified
                  </span>
                </div>
              </div>

              {/* Animated Quote */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIdx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <blockquote className="text-xl sm:text-2xl lg:text-3xl font-serif font-light leading-snug text-[#F5F1E9]">
                    "{current.quote}"
                  </blockquote>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-base font-serif font-bold text-[#DFC48E]">
                        {current.author}
                      </h4>
                      <p className="text-xs text-stone-400 font-mono mt-0.5">
                        {current.role}, {current.company}
                      </p>
                    </div>

                    <div className="px-3.5 py-1.5 bg-[#C5A059]/15 border border-[#C5A059]/40 rounded-sm self-start sm:self-auto">
                      <span className="text-xs font-mono font-bold text-[#DFC48E]">
                        {current.metric}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <div className="mt-8 flex items-center justify-between pt-4 border-t border-white/5">
                <div className="text-xs font-mono text-stone-400">
                  <span>0{currentIdx + 1}</span> / <span>0{testimonials.length}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="p-2 rounded-sm bg-white/5 hover:bg-white/15 text-white transition-colors"
                    aria-label="Previous Testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-2 rounded-sm bg-white/5 hover:bg-white/15 text-white transition-colors"
                    aria-label="Next Testimonial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div className="mt-24 max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-mono uppercase tracking-[0.25em] font-semibold text-[#A9833B]">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h3 className="text-2xl font-serif text-[#111215] mt-1 font-bold">
              Clarity on Engagement & Advisory
            </h3>
          </div>

          <div className="space-y-3">
            {faq.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-sm border border-[#E5E0D8] overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[#F5F1E9]/50 transition-colors"
                  >
                    <span className="text-sm font-serif font-bold text-[#111215]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#A9833B] flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#60646D] leading-relaxed border-t border-[#F5F1E9]"
                      >
                        {item.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
