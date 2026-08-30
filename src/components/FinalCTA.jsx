import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Mail, ShieldCheck, MessageSquare } from 'lucide-react';
import { contactInfo } from '../data/navigation';
import { openWhatsApp, getWhatsAppUrl } from '../config/whatsapp';

export const FinalCTA = ({ onOpenContactModal }) => {
  const handleTalkToExpert = (e) => {
    e.preventDefault();
    openWhatsApp('expert');
  };

  const handleContactWhatsApp = (e) => {
    e.preventDefault();
    openWhatsApp('general');
  };

  const whatsappExpertUrl = getWhatsAppUrl('expert');
  const whatsappGeneralUrl = getWhatsAppUrl('general');

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#0D0E12] text-white relative overflow-hidden">
      {/* Background Subtle Architectural Grid & Ambient Glow */}
      <div className="absolute inset-0 architectural-grid-dark opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C5A059]/30 bg-[#C5A059]/10 backdrop-blur-md mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse" />
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase font-semibold text-[#DFC48E]">
            STRATEGIC ENGAGEMENT
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal tracking-tight text-white leading-[1.14]"
        >
          Let's Build the Next <br />
          <span className="italic font-serif text-[#DFC48E]">Successful</span> Project.
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-base sm:text-xl text-stone-300 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Talk to FD Group about financing, project consultation or digital marketing. Unlock end-to-end strategic advisory tailored to your development goals.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <motion.a
            href={whatsappExpertUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleTalkToExpert}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-8 py-4 bg-[#C5A059] hover:bg-white text-[#111215] font-mono text-xs uppercase tracking-widest font-bold rounded-sm shadow-xl shadow-black/60 flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer"
          >
            <span>Talk to an Expert on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </motion.a>

          <motion.a
            href={whatsappGeneralUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleContactWhatsApp}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:border-[#C5A059] bg-white/5 backdrop-blur-md text-white font-mono text-xs uppercase tracking-widest font-semibold rounded-sm flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-[#C5A059]" />
            <span>Contact FD Group</span>
          </motion.a>
        </motion.div>

        {/* Direct Contact Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs font-mono text-stone-400">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#C5A059]" />
            <span>{contactInfo.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#C5A059]" />
            <span>{contactInfo.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
            <span>Confidential Discovery Sessions</span>
          </div>
        </div>
      </div>
    </section>
  );
};
