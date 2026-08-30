import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ShieldCheck, TrendingUp, Building2, Award } from 'lucide-react';
import { siteContent } from '../data/content';
import { openWhatsApp, getWhatsAppUrl } from '../config/whatsapp';

export const Hero = ({ onOpenContactModal }) => {
  const { hero } = siteContent;

  const scrollToServices = (e) => {
    e.preventDefault();
    const el = document.getElementById('services');
    if (el) {
      const top = el.offsetTop - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleTalkToExpert = (e) => {
    e.preventDefault();
    openWhatsApp('expert');
  };

  const whatsappUrl = getWhatsAppUrl('expert');

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 overflow-hidden bg-[#0D0E12] text-white"
    >
      {/* Background Architectural Visual with Subtle Cinematic Zoom */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0.8 }}
        animate={{ scale: 1, opacity: 0.4 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 bg-cover bg-center z-0 filter brightness-90 contrast-105"
        style={{
          backgroundImage: `url('${hero.backgroundImage}')`,
        }}
      />

      {/* Luxury Layered Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E12] via-[#0D0E12]/60 to-[#0D0E12]/80 z-0" />
      <div className="absolute inset-0 architectural-grid-dark opacity-30 z-0 pointer-events-none" />

      {/* Ambient Accent Light */}
      <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-[#C5A059]/10 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-10 w-80 h-80 rounded-full bg-blue-900/10 blur-[100px] pointer-events-none z-0" />

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-12">
        <div className="max-w-4xl">
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 backdrop-blur-md mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse" />
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] uppercase font-semibold text-[#DFC48E]">
              {hero.eyebrow}
            </span>
          </motion.div>

          {/* Heading with editorial serif hierarchy */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-white leading-[1.12]"
          >
            Strategic Real Estate Advisory <br className="hidden sm:block" />
            <span className="italic font-light text-[#DFC48E] font-serif">for Market-Ready</span> Projects.
          </motion.h1>

          {/* Subtitle / Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-xl text-[#C0C4CC] leading-relaxed max-w-2xl font-light"
          >
            {hero.description}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5"
          >
            <a
              href="#services"
              onClick={scrollToServices}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C5A059] text-[#111215] font-mono text-xs uppercase tracking-[0.18em] font-bold rounded-sm shadow-xl shadow-black/40 hover:bg-white hover:text-[#111215] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span>{hero.primaryCTA}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleTalkToExpert}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 border border-white/25 bg-white/5 backdrop-blur-md text-white font-mono text-xs uppercase tracking-[0.18em] font-semibold rounded-sm hover:border-[#C5A059] hover:bg-[#C5A059]/10 transition-all duration-300"
            >
              <span>{hero.secondaryCTA}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] group-hover:scale-150 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Floating Stats Strip & Scroll Cue */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="p-6 sm:p-8 rounded-sm bg-[#16181F]/80 backdrop-blur-xl border border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
        >
          {hero.stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col border-l-2 border-[#C5A059]/50 pl-4">
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#DFC48E]">
                  {stat.value}
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-stone-300">
                  {stat.suffix}
                </span>
              </div>
              <span className="text-xs text-stone-400 font-medium mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Scroll down indicator */}
        <div className="mt-8 flex justify-center">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group flex flex-col items-center gap-2 text-stone-400 hover:text-[#C5A059] transition-colors"
            aria-label="Scroll to About Section"
          >
            <span className="text-[10px] font-mono tracking-[0.25em] uppercase font-semibold">
              Discover FD Group
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-4 h-4 text-[#C5A059]" />
            </motion.div>
          </a>
        </div>
      </div>
    </section>
  );
};
