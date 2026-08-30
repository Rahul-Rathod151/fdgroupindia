import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Phone, MessageSquare, ChevronRight } from 'lucide-react';
import { navLinks } from '../data/navigation';
import { openWhatsApp, getWhatsAppUrl } from '../config/whatsapp';

export const Navbar = ({ onOpenContactModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section
      const sections = ['hero', 'about', 'services', 'home-loans', 'project-consultation', 'digital-marketing', 'portfolio', 'why-us', 'process'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const handleTalkToExpert = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    openWhatsApp('expert');
  };

  const whatsappUrl = getWhatsAppUrl('expert');

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#FAF8F5]/90 backdrop-blur-md shadow-sm border-b border-[#E5E0D8]/80 py-3.5'
            : 'bg-gradient-to-b from-[#111215]/80 via-[#111215]/40 to-transparent py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
          >
            <div className={`w-10 h-10 rounded-sm flex items-center justify-center font-cinzel font-bold text-lg tracking-wider border transition-all duration-300 ${
              isScrolled 
                ? 'bg-[#111215] text-[#C5A059] border-[#C5A059]/40 group-hover:bg-[#C5A059] group-hover:text-[#111215]' 
                : 'bg-white/10 backdrop-blur-sm text-white border-white/20 group-hover:border-[#C5A059]'
            }`}>
              FD
            </div>
            <div className="flex flex-col">
              <span className={`font-cinzel text-lg font-bold tracking-[0.18em] leading-tight ${
                isScrolled ? 'text-[#111215]' : 'text-white'
              }`}>
                FD GROUP
              </span>
              <span className={`text-[9px] font-mono tracking-[0.25em] uppercase ${
                isScrolled ? 'text-[#60646D]' : 'text-stone-300'
              }`}>
                Real Estate Advisory
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-1.5 text-xs font-medium tracking-wider uppercase transition-all duration-200 relative rounded-sm ${
                    isScrolled
                      ? isActive
                        ? 'text-[#C5A059] font-semibold'
                        : 'text-[#111215]/80 hover:text-[#111215]'
                      : isActive
                        ? 'text-[#C5A059] font-semibold'
                        : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#C5A059]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action CTA Button -> WhatsApp */}
          <div className="hidden sm:flex items-center gap-4">
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleTalkToExpert}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`group inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs font-mono uppercase tracking-[0.15em] font-semibold transition-all duration-300 ${
                isScrolled
                  ? 'bg-[#111215] text-[#C5A059] hover:bg-[#C5A059] hover:text-[#111215] shadow-sm'
                  : 'bg-[#C5A059] text-[#111215] hover:bg-white hover:text-[#111215] shadow-lg shadow-black/20'
              }`}
            >
              <span>Talk to an Expert</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-sm transition-colors ${
                isScrolled ? 'text-[#111215] hover:bg-black/5' : 'text-white hover:bg-white/10'
              }`}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md lg:hidden flex justify-end"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="w-full max-w-sm bg-[#111215] text-white h-full p-6 flex flex-col justify-between shadow-2xl border-l border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-sm bg-[#C5A059] text-[#111215] flex items-center justify-center font-cinzel font-bold text-sm">
                      FD
                    </div>
                    <div>
                      <span className="font-cinzel text-base font-bold tracking-widest text-white block leading-none">
                        FD GROUP
                      </span>
                      <span className="text-[8px] font-mono tracking-[0.2em] uppercase text-[#C5A059]">
                        Real Estate Advisory
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 text-stone-400 hover:text-white rounded-sm"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="py-6 flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="flex items-center justify-between py-3 px-3 rounded-sm text-sm font-medium tracking-wider uppercase text-stone-300 hover:text-[#C5A059] hover:bg-white/5 transition-colors"
                    >
                      <span>{link.name}</span>
                      <ChevronRight className="w-4 h-4 text-stone-600" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleTalkToExpert}
                  className="w-full py-3 px-4 bg-[#C5A059] text-[#111215] font-mono text-xs uppercase tracking-widest font-semibold rounded-sm flex items-center justify-center gap-2 hover:bg-[#DFC48E] transition-colors"
                >
                  <span>Talk to an Expert on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <div className="flex items-center gap-2 text-xs text-stone-400 font-mono">
                  <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>+91 87668 57137</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
