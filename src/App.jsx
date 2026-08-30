import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesOverview } from './components/ServicesOverview';
import { HomeLoanSection } from './components/HomeLoanSection';
import { ProjectConsultation } from './components/ProjectConsultation';
import { DigitalMarketing } from './components/DigitalMarketing';
import { CaseStudies } from './components/CaseStudies';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProcessTimeline } from './components/ProcessTimeline';
import { Testimonials } from './components/Testimonials';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { WhatsAppFloatingButton } from './components/common/WhatsAppFloatingButton';

export function App() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [modalDefaultService, setModalDefaultService] = useState('project-consultation');

  const handleOpenContactModal = (service = 'project-consultation') => {
    setModalDefaultService(service);
    setContactModalOpen(true);
  };

  const handleCloseContactModal = () => {
    setContactModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#111215] flex flex-col font-sans selection:bg-[#C5A059]/20 selection:text-[#111215]">
      {/* Sticky Frosted Header */}
      <Navbar onOpenContactModal={() => handleOpenContactModal('360-advisory')} />

      <main className="flex-grow">
        {/* Full-Screen Cinematic Hero */}
        <Hero onOpenContactModal={() => handleOpenContactModal('360-advisory')} />

        {/* About FD Group & Ecosystem */}
        <AboutSection onOpenContactModal={() => handleOpenContactModal('360-advisory')} />

        {/* Core Services Overview (3 Pillars) */}
        <ServicesOverview onOpenContactModal={() => handleOpenContactModal('project-consultation')} />

        {/* Home Loan Advisory & Interactive EMI Estimator */}
        <HomeLoanSection onOpenContactModal={() => handleOpenContactModal('home-loans')} />

        {/* Star Feature: Interactive 8-Step Project Consultation Explorer */}
        <ProjectConsultation onOpenContactModal={() => handleOpenContactModal('project-consultation')} />

        {/* Digital Marketing & 6-Stage Customer Acquisition Funnel */}
        <DigitalMarketing onOpenContactModal={() => handleOpenContactModal('digital-marketing')} />

        {/* Curated Flagship Portfolio */}
        <CaseStudies onOpenContactModal={() => handleOpenContactModal('project-consultation')} />

        {/* Why Developers Choose FD Group */}
        <WhyChooseUs />

        {/* Unified 7-Stage Process Timeline */}
        <ProcessTimeline onOpenContactModal={() => handleOpenContactModal('360-advisory')} />

        {/* Client Testimonials & FAQ */}
        <Testimonials />

        {/* Dark Luxury Final CTA */}
        <FinalCTA onOpenContactModal={() => handleOpenContactModal('360-advisory')} />
      </main>

      {/* Premium Minimal Footer */}
      <Footer onOpenContactModal={() => handleOpenContactModal('360-advisory')} />

      {/* Global Contact & Strategy Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={handleCloseContactModal}
        defaultService={modalDefaultService}
      />

      {/* Fixed Luxury WhatsApp Lead-Gen Floating Button */}
      <WhatsAppFloatingButton />
    </div>
  );
}

export default App;
