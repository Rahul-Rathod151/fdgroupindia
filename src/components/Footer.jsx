import React from 'react';
import { footerLinks, contactInfo } from '../data/navigation';
import { ArrowUpRight, MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import { openWhatsApp, getWhatsAppUrl } from '../config/whatsapp';

export const Footer = ({ onOpenContactModal }) => {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const id = href.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        const top = element.offsetTop - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  const handleBookAdvisory = (e) => {
    e.preventDefault();
    openWhatsApp('general');
  };

  const whatsappUrl = getWhatsAppUrl('general');

  return (
    <footer className="bg-[#08090A] text-white pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Col 1: Brand & Positioning (4 cols) */}
          <div className="lg:col-span-4">
            <a href="#hero" onClick={scrollToTop} className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#C5A059] text-[#111215] flex items-center justify-center font-cinzel font-bold text-lg tracking-wider">
                FD
              </div>
              <div className="flex flex-col">
                <span className="font-cinzel text-xl font-bold tracking-widest text-white">
                  FD GROUP
                </span>
                <span className="text-[9px] font-mono tracking-[0.25em] uppercase text-[#DFC48E]">
                  Real Estate Advisory
                </span>
              </div>
            </a>

            <p className="mt-6 text-xs text-stone-400 font-light leading-relaxed max-w-sm">
              Strategic real estate advisory for developers, institutional investors, and discerning homebuyers. Unifying project layout, banking finance, and digital customer acquisition.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A059]">
                ECOSYSTEM:
              </span>
              <span className="text-[10px] font-mono text-stone-300">
                Plan → Finance → Build → Market → Grow
              </span>
            </div>
          </div>

          {/* Col 2: Advisory Practices (3 cols) */}
          <div className="lg:col-span-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] font-semibold text-[#DFC48E] block mb-4">
              ADVISORY PRACTICES
            </span>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-xs text-stone-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company & Governance (2 cols) */}
          <div className="lg:col-span-2">
            <span className="text-xs font-mono uppercase tracking-[0.2em] font-semibold text-[#DFC48E] block mb-4">
              COMPANY
            </span>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-xs text-stone-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Corporate Headquarters (3 cols) */}
          <div className="lg:col-span-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] font-semibold text-[#DFC48E] block mb-4">
              PUNE HEADQUARTERS
            </span>
            <div className="space-y-3 text-xs text-stone-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{contactInfo.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>{contactInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>{contactInfo.email}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <span>{contactInfo.hours}</span>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleBookAdvisory}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#DFC48E] hover:text-white transition-colors cursor-pointer"
              >
                <span>Book Advisory on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Regulatory & Disclaimer Note */}
        <div className="py-8 text-[11px] text-stone-300 leading-relaxed border-b border-white/5 space-y-2">
          <p>
            <strong>Disclaimer:</strong> FD Group is an independent strategic real estate consulting and mortgage advisory firm. All home loan terms, interest rates, and loan sanctions are subject to final credit underwriting and discretion of the respective banking partners. Project layout planning and carpet area advisory are structured in accordance with prevailing local municipal by-laws and Maharashtra RERA guidelines.
          </p>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400 font-mono">
          <div>
            © 2026 FD Group. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            {footerLinks.legal.map((link, idx) => (
              <a key={idx} href={link.href} className="hover:text-white transition-colors text-[11px]">
                {link.name}
              </a>
            ))}
            <a
              href="#hero"
              onClick={scrollToTop}
              className="text-[#DFC48E] hover:underline cursor-pointer"
            >
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
