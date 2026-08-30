import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Landmark, Building, Sparkles } from 'lucide-react';
import { siteContent } from '../data/content';
import { SectionHeading } from './common/SectionHeading';

export const ServicesOverview = ({ onOpenContactModal }) => {
  const { services } = siteContent;

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const top = element.offsetTop - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const getServiceIcon = (id) => {
    switch (id) {
      case 'home-loans':
        return <Landmark className="w-5 h-5 text-[#C5A059]" />;
      case 'project-consultation':
        return <Building className="w-5 h-5 text-[#C5A059]" />;
      case 'digital-marketing':
        return <Sparkles className="w-5 h-5 text-[#C5A059]" />;
      default:
        return null;
    }
  };

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#F5F1E9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="CORE PRACTICE AREAS"
          title="Integrated Real Estate Solutions."
          subtitle="Three interconnected pillars engineered to minimize developer risk, maximize buyer affordability, and accelerate sales velocity."
          align="center"
        />

        {/* 3 Premium Service Cards Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-[#FAF8F5] rounded-sm overflow-hidden border border-[#E5E0D8] hover:border-[#C5A059] transition-all duration-500 flex flex-col justify-between shadow-sm hover:shadow-luxury-hover"
            >
              <div>
                {/* Visual Imagery Header with subtle zoom */}
                <div className="relative h-60 overflow-hidden bg-charcoal-900">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-95"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111215]/90 via-[#111215]/40 to-transparent" />
                  
                  {/* Top Badge Strip */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="font-mono text-xs tracking-widest font-bold text-white px-2.5 py-1 bg-black/40 backdrop-blur-md rounded-sm border border-white/20">
                      {service.number}
                    </span>
                    <div className="w-8 h-8 rounded-sm bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                      {getServiceIcon(service.id)}
                    </div>
                  </div>

                  {/* Title overlay on image */}
                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <span className="text-[10px] font-mono tracking-[0.2em] uppercase font-semibold text-[#DFC48E] block">
                      {service.subtitle}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-white tracking-wide mt-0.5">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-7">
                  <p className="text-sm text-[#60646D] leading-relaxed font-light">
                    {service.description}
                  </p>

                  {/* Feature Checklist */}
                  <div className="mt-6 pt-6 border-t border-[#E5E0D8] space-y-2.5">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-[#111215]/90">
                        <Check className="w-3.5 h-3.5 text-[#C5A059] mt-0.5 flex-shrink-0" />
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button Footer */}
              <div className="p-6 pt-0 mt-2">
                <a
                  href={service.href}
                  onClick={(e) => scrollToSection(e, service.href)}
                  className="w-full py-3 px-4 bg-[#F5F1E9] group-hover:bg-[#111215] text-[#111215] group-hover:text-[#C5A059] font-mono text-xs uppercase tracking-widest font-semibold rounded-sm border border-[#E5E0D8] group-hover:border-[#111215] flex items-center justify-between transition-all duration-300"
                >
                  <span>{service.cta}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
