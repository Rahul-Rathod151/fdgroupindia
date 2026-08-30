import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { openWhatsApp, getWhatsAppUrl } from '../../config/whatsapp';

export const WhatsAppFloatingButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e) => {
    e.preventDefault();
    openWhatsApp('general');
  };

  const targetUrl = getWhatsAppUrl('general');

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Tooltip on hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 bg-[#111215] text-[#DFC48E] rounded-sm border border-[#C5A059]/40 shadow-xl"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
                <span className="text-xs font-mono tracking-wider font-semibold whitespace-nowrap">
                  Chat with FD Group
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating WhatsApp Button */}
          <motion.a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Chat with FD Group on WhatsApp"
            className="relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#111215] text-[#25D366] border-2 border-[#C5A059] shadow-2xl flex items-center justify-center group overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
          >
            {/* Subtle Pulse Glow Ring */}
            <span className="absolute inset-0 rounded-full bg-[#25D366]/20 animate-ping opacity-30 pointer-events-none" />

            {/* Background Hover Shimmer */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#111215] to-[#1F222A] group-hover:from-[#1F222A] group-hover:to-[#111215] transition-colors" />

            {/* Official WhatsApp SVG Vector Icon */}
            <svg
              className="w-7 h-7 sm:w-7.5 sm:h-7.5 fill-current relative z-10 text-[#25D366] transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 24 24"
            >
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.54 1.77.828 2.8.828 3.182 0 5.768-2.587 5.768-5.766.001-3.181-2.585-5.767-5.772-5.767zm7.558 5.766c-.001 4.168-3.39 7.557-7.558 7.557-1.309 0-2.545-.341-3.633-.948l-4.398 1.153 1.173-4.288c-.689-1.144-1.054-2.457-1.055-3.805.002-4.168 3.39-7.557 7.558-7.557 4.167 0 7.555 3.389 7.555 7.557zm-4.347 2.766c-.198.555-.992 1.02-1.387 1.05-.395.03-.404.285-2.531-.565-1.748-.698-2.868-2.47-2.955-2.588-.088-.117-.714-.949-.714-1.811 0-.862.454-1.285.615-1.46.161-.176.352-.22.469-.22.117 0 .234.001.337.006.109.005.255-.041.398.303.147.352.503 1.226.547 1.314.044.088.073.191.015.308-.059.117-.088.191-.176.293s-.186.229-.265.308c-.088.088-.18.184-.078.36.103.176.457.753.981 1.22 1.026.915 1.488.948 1.701 1.053.213.105.337.088.462-.059.125-.147.535-.623.678-.836.143-.213.286-.176.48-.103.194.073 1.231.58 1.443.686.213.105.355.157.408.249.053.092.053.535-.145 1.09z" />
            </svg>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
