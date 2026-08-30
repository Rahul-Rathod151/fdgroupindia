import React from 'react';
import { motion } from 'framer-motion';
import { Users, Crosshair, Sparkles, Share2, Eye, Zap, TrendingUp, ArrowRight, CheckCircle2, MessageSquare } from 'lucide-react';
import { siteContent } from '../data/content';
import { SectionHeading } from './common/SectionHeading';
import { openWhatsApp, getWhatsAppUrl } from '../config/whatsapp';

export const DigitalMarketing = ({ onOpenContactModal }) => {
  const { digitalMarketing } = siteContent;

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Users': return <Users className="w-5 h-5 text-[#C5A059]" />;
      case 'Crosshair': return <Crosshair className="w-5 h-5 text-[#C5A059]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#C5A059]" />;
      case 'Share2': return <Share2 className="w-5 h-5 text-[#C5A059]" />;
      case 'Eye': return <Eye className="w-5 h-5 text-[#C5A059]" />;
      case 'Zap': return <Zap className="w-5 h-5 text-[#C5A059]" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-[#C5A059]" />;
      default: return <Sparkles className="w-5 h-5 text-[#C5A059]" />;
    }
  };

  const handleMarketingProposal = (e) => {
    e.preventDefault();
    openWhatsApp('digitalMarketing');
  };

  const handleCardClick = (title) => {
    const customMsg = `Hello FD Group, I am interested in your Digital Marketing Services, specifically regarding ${title}. I would like to discuss lead generation and campaign strategies.`;
    openWhatsApp('digitalMarketing', customMsg);
  };

  const whatsappUrl = getWhatsAppUrl('digitalMarketing');

  return (
    <section id="digital-marketing" className="py-24 sm:py-32 bg-[#111215] text-white relative overflow-hidden">
      {/* Background Architectural Glow & Grids */}
      <div className="absolute inset-0 architectural-grid-dark opacity-40 pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-96 h-96 rounded-full bg-[#C5A059]/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow={digitalMarketing.eyebrow}
          title={digitalMarketing.heading}
          subtitle={digitalMarketing.description}
          align="center"
          dark={true}
        />

        {/* 6-Stage Marketing Funnel Bar */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <span className="text-xs font-mono uppercase tracking-[0.25em] font-semibold text-[#DFC48E]">
              THE 6-STAGE ACQUISITION ENGINE
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {digitalMarketing.funnel.map((stage, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-4 rounded-sm bg-white/5 border border-white/10 hover:border-[#C5A059]/50 transition-all group flex flex-col justify-between cursor-pointer"
                onClick={() => handleCardClick(stage.name)}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-stone-400 mb-2">
                    <span>STAGE 0{idx + 1}</span>
                    {idx < digitalMarketing.funnel.length - 1 && (
                      <span className="hidden lg:block text-[#C5A059]">→</span>
                    )}
                  </div>
                  <h4 className="text-sm font-serif font-bold text-white group-hover:text-[#DFC48E] transition-colors">
                    {stage.name}
                  </h4>
                  <p className="text-[11px] text-stone-400 mt-1 leading-snug">
                    {stage.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 7 Interactive Agency Capability Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {digitalMarketing.capabilities.map((cap, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 rounded-sm bg-[#16181F]/90 border border-white/10 hover:border-[#C5A059]/60 transition-all duration-300 group hover:shadow-luxury-dark flex flex-col justify-between cursor-pointer"
              onClick={() => handleCardClick(cap.title)}
            >
              <div>
                <div className="w-10 h-10 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-[#C5A059]/10 group-hover:border-[#C5A059]/30 transition-colors">
                  {getIcon(cap.icon)}
                </div>
                
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#DFC48E] block">
                  {cap.subtitle}
                </span>
                
                <h4 className="text-lg font-serif font-bold text-white mt-1 group-hover:text-[#DFC48E] transition-colors">
                  {cap.title}
                </h4>
                
                <p className="text-xs text-stone-400 mt-3 leading-relaxed">
                  {cap.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-stone-400 group-hover:text-[#DFC48E] transition-colors">
                <span>Discuss on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}

          {/* 8th CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="p-6 rounded-sm bg-gradient-to-br from-[#C5A059]/20 via-[#16181F] to-[#16181F] border border-[#C5A059]/40 flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#DFC48E] block">
                PERFORMANCE AUDIT
              </span>
              <h4 className="text-xl font-serif font-bold text-white mt-2">
                Launch High-Velocity Campaigns
              </h4>
              <p className="text-xs text-stone-300 mt-3 leading-relaxed">
                Connect your real estate development with proven high-intent acquisition campaigns, Meta lead ads, and automated WhatsApp nurturing.
              </p>
            </div>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleMarketingProposal}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 w-full py-3 px-4 bg-[#C5A059] hover:bg-[#DFC48E] text-[#111215] font-mono text-xs uppercase tracking-widest font-bold rounded-sm flex items-center justify-center gap-2 transition-colors shadow-lg cursor-pointer"
            >
              <span>Get Marketing Proposal on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
