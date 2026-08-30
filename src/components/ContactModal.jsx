import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowRight, ShieldCheck, Phone, Mail, User, Building, Landmark, Sparkles, Send, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { openWhatsApp, getWhatsAppUrl } from '../config/whatsapp';

export const ContactModal = ({ isOpen, onClose, defaultService = 'project-consultation' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: defaultService,
    scaleOrLoan: '₹50 Lakhs – ₹2 Cr',
    city: 'Pune',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const services = [
    { id: 'home-loans', label: 'Home Loan Advisory', icon: Landmark },
    { id: 'project-consultation', label: 'Project Consultation & Layout', icon: Building },
    { id: 'digital-marketing', label: 'Digital Marketing & Lead Gen', icon: Sparkles },
    { id: '360-advisory', label: '360° Comprehensive Advisory', icon: ShieldCheck },
  ];

  const getServiceLabel = (serviceId) => {
    const s = services.find(srv => srv.id === serviceId);
    return s ? s.label : 'Real Estate Advisory';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setErrorMessage('Please fill in your name and direct contact number.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    // Build customized WhatsApp message
    const customMessage = `Hello FD Group, I am ${formData.name}. I am interested in ${getServiceLabel(formData.service)}. Scale/Budget: ${formData.scaleOrLoan}. Location: ${formData.city}. Details: ${formData.notes || 'Looking for expert advisory'}. Please get in touch.`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#C5A059', '#111215', '#DFC48E']
        });
      } catch (err) {
        // Safe fallback
      }
      
      // Auto open WhatsApp with customized details
      openWhatsApp(formData.service, customMessage);
    }, 600);
  };

  const handleDirectWhatsApp = () => {
    const customMessage = `Hello FD Group, I would like to speak with an advisory expert regarding ${getServiceLabel(formData.service)}.`;
    openWhatsApp(formData.service, customMessage);
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: defaultService,
      scaleOrLoan: '₹50 Lakhs – ₹2 Cr',
      city: 'Pune',
      notes: '',
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-[#FAF8F5] w-full max-w-2xl rounded-sm border border-[#E5E0D8] shadow-2xl overflow-hidden z-10 my-8"
        >
          {/* Header */}
          <div className="bg-[#111215] text-white p-6 sm:p-8 relative">
            <button
              onClick={handleResetAndClose}
              className="absolute top-6 right-6 p-2 rounded-sm text-stone-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-[10px] font-mono uppercase tracking-widest text-[#DFC48E] mb-3">
              <span>CONFIDENTIAL ADVISORY</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide">
              Talk to an FD Group Expert
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 mt-1 font-light">
              Connect directly via WhatsApp or submit your requirements for instant senior partner engagement.
            </p>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8">
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-[#FAF4E8] text-[#A9833B] flex items-center justify-center mx-auto mb-4 border border-[#C5A059]">
                  <CheckCircle2 className="w-8 h-8 text-[#C5A059]" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-[#111215]">
                  Connecting You to WhatsApp
                </h4>
                <p className="text-sm text-[#60646D] mt-2 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. WhatsApp has been opened in a new tab with your pre-filled inquiry. Our senior partners are ready to assist you.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleDirectWhatsApp}
                    className="w-full sm:w-auto px-6 py-3 bg-[#25D366] text-[#111215] font-mono text-xs uppercase tracking-widest font-bold rounded-sm flex items-center justify-center gap-2 hover:bg-[#1EBE5D] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Reopen WhatsApp Chat</span>
                  </button>
                  <button
                    onClick={handleResetAndClose}
                    className="w-full sm:w-auto px-6 py-3 bg-[#111215] text-[#C5A059] font-mono text-xs uppercase tracking-widest font-bold rounded-sm hover:bg-[#C5A059] hover:text-[#111215] transition-colors"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Select Service Type */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider font-semibold text-[#111215] mb-2">
                    Select Practice Area of Interest
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {services.map((srv) => {
                      const Icon = srv.icon;
                      const isSelected = formData.service === srv.id || (formData.service === defaultService && srv.id === defaultService);
                      return (
                        <button
                          type="button"
                          key={srv.id}
                          onClick={() => setFormData({ ...formData, service: srv.id })}
                          className={`p-3 rounded-sm text-left border flex items-center gap-3 transition-all ${
                            isSelected
                              ? 'bg-[#FAF4E8] border-[#C5A059] text-[#111215]'
                              : 'bg-white border-[#E5E0D8] text-[#60646D] hover:border-[#DDD5C4]'
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${isSelected ? 'text-[#C5A059]' : 'text-stone-400'}`} />
                          <span className="text-xs font-medium">{srv.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider font-semibold text-[#111215] mb-1.5">
                      Your Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#8E929C] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rajesh Kulkarni"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E5E0D8] rounded-sm text-xs font-sans focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider font-semibold text-[#111215] mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#8E929C] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 87668 57137"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E5E0D8] rounded-sm text-xs font-sans focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>
                </div>

                {/* Email & Scale / Loan Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider font-semibold text-[#111215] mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#8E929C] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        placeholder="rajesh@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E5E0D8] rounded-sm text-xs font-sans focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider font-semibold text-[#111215] mb-1.5">
                      Project Scale / Loan Bracket
                    </label>
                    <select
                      value={formData.scaleOrLoan}
                      onChange={(e) => setFormData({ ...formData, scaleOrLoan: e.target.value })}
                      className="w-full px-3 py-2.5 bg-white border border-[#E5E0D8] rounded-sm text-xs font-sans focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="₹50L - ₹1 Cr">Home Loan: ₹50L – ₹1 Cr</option>
                      <option value="₹1 Cr - ₹3 Cr">Home Loan: ₹1 Cr – ₹3 Cr</option>
                      <option value="₹3 Cr+">Home Loan: ₹3 Cr+</option>
                      <option value="Residential Project 1-5 Acres">Developer Project: 1–5 Acres</option>
                      <option value="Residential Project 5+ Acres">Developer Project: 5+ Acres / High-Rise</option>
                      <option value="Digital Marketing Retainer">Digital Marketing Retainer</option>
                    </select>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider font-semibold text-[#111215] mb-1.5">
                    Brief Notes on Your Requirement
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Provide details about your project location, current stage, or specific banking requirements..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E5E0D8] rounded-sm text-xs font-sans focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                {errorMessage && (
                  <p className="text-xs text-red-600 font-medium">{errorMessage}</p>
                )}

                {/* Submit Action */}
                <div className="pt-2 flex flex-col gap-2.5">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#111215] hover:bg-[#C5A059] text-[#C5A059] hover:text-[#111215] font-mono text-xs uppercase tracking-widest font-bold rounded-sm transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Connecting...</span>
                    ) : (
                      <>
                        <span>Submit & Chat on WhatsApp</span>
                        <MessageSquare className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDirectWhatsApp}
                    className="w-full py-2.5 border border-[#E5E0D8] hover:border-[#C5A059] bg-white text-[#111215] font-mono text-[11px] uppercase tracking-wider font-semibold rounded-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Instant Direct Chat on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-[#8E929C]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>100% Confidential. Zero spam. Handled directly by senior consultants.</span>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
