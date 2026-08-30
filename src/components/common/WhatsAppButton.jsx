import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowUpRight } from 'lucide-react';
import { openWhatsApp, getWhatsAppUrl } from '../../config/whatsapp';

export const WhatsAppButton = ({
  service = 'default',
  customMessage = null,
  children,
  className = '',
  variant = 'gold', // 'gold' | 'dark' | 'outline' | 'white'
  showIcon = true,
  iconType = 'arrow', // 'arrow' | 'whatsapp' | 'both'
  ariaLabel = 'Contact FD Group on WhatsApp',
  onClick = null,
}) => {
  const handleClick = (e) => {
    e.preventDefault();
    if (onClick) {
      onClick(e);
    }
    openWhatsApp(service, customMessage);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'gold':
        return 'bg-[#C5A059] text-[#111215] hover:bg-white hover:text-[#111215] shadow-lg shadow-black/30 border border-[#C5A059]';
      case 'dark':
        return 'bg-[#111215] text-[#C5A059] hover:bg-[#C5A059] hover:text-[#111215] border border-[#C5A059]/40 shadow-sm';
      case 'outline':
        return 'bg-white/5 border border-white/20 text-white hover:border-[#C5A059] hover:bg-[#C5A059]/10';
      case 'white':
        return 'bg-white text-[#111215] hover:bg-[#C5A059] hover:text-[#111215] border border-white/20 shadow-md';
      default:
        return 'bg-[#C5A059] text-[#111215] hover:bg-white hover:text-[#111215]';
    }
  };

  const targetUrl = getWhatsAppUrl(service, customMessage);

  return (
    <motion.a
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      aria-label={ariaLabel}
      className={`group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-sm font-mono text-xs uppercase tracking-[0.16em] font-bold transition-all duration-300 cursor-pointer ${getVariantStyles()} ${className}`}
    >
      {showIcon && (iconType === 'whatsapp' || iconType === 'both') && (
        <MessageSquare className="w-3.5 h-3.5 text-current flex-shrink-0" />
      )}
      
      <span>{children || 'Talk to an Expert'}</span>

      {showIcon && (iconType === 'arrow' || iconType === 'both') && (
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
      )}
    </motion.a>
  );
};
