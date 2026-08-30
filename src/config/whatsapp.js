/**
 * Centralized WhatsApp Configuration for FD Group
 * 
 * Company Official WhatsApp Business Number: +91 8766857137
 * Format: Country Code without '+' followed by phone number: 918766857137
 */
export const WHATSAPP_CONFIG = {
  phoneNumber: '918766857137', // Official WhatsApp number
  displayPhone: '+91 87668 57137',
  
  messages: {
    default: "Hello FD Group, I am interested in your real estate consulting services. I would like to know more about your services and discuss my requirements.",
    homeLoans: "Hello FD Group, I am interested in your Home Loan Services. I would like to understand the available financing options and bank offers.",
    projectConsultation: "Hello FD Group, I am interested in Project Consultation. I would like to discuss project planning, layout, design, specifications and market-ready project development.",
    digitalMarketing: "Hello FD Group, I am interested in your Digital Marketing Services for real estate. I would like to discuss marketing, lead generation and customer acquisition.",
    general: "Hello FD Group, I would like to discuss my real estate requirements with your team.",
    expert: "Hello FD Group, I would like to speak with an FD Group advisory expert to discuss our real estate requirements.",
  }
};

/**
 * Generate a properly encoded WhatsApp URL
 * @param {string} serviceKey - 'default' | 'homeLoans' | 'projectConsultation' | 'digitalMarketing' | 'general' | 'expert' or custom message string
 * @param {string} [customText] - Optional direct custom message override
 * @returns {string} Fully formatted and URI-encoded WhatsApp URL
 */
export const getWhatsAppUrl = (serviceKey = 'default', customText = null) => {
  const message = customText || WHATSAPP_CONFIG.messages[serviceKey] || WHATSAPP_CONFIG.messages.default;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodedMessage}`;
};

/**
 * Trigger WhatsApp redirection in a new secure window/tab
 * @param {string} serviceKey - Service identifier or message key
 * @param {string} [customText] - Optional custom message string
 */
export const openWhatsApp = (serviceKey = 'default', customText = null) => {
  const url = getWhatsAppUrl(serviceKey, customText);
  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
};
