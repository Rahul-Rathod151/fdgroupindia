import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Landmark, ArrowRight, CheckCircle2, Calculator, Percent, Clock, ShieldCheck, DollarSign, MessageSquare } from 'lucide-react';
import { siteContent } from '../data/content';
import { SectionHeading } from './common/SectionHeading';
import { openWhatsApp, getWhatsAppUrl } from '../config/whatsapp';

export const HomeLoanSection = ({ onOpenContactModal }) => {
  const { homeLoans } = siteContent;

  // Interactive EMI Calculator State
  const [loanAmount, setLoanAmount] = useState(7500000); // 75 Lakhs default
  const [interestRate, setInterestRate] = useState(8.5); // 8.5% default
  const [tenureYears, setTenureYears] = useState(20); // 20 years

  // Calculate EMI
  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = tenureYears * 12;
  const emi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
    (Math.pow(1 + monthlyRate, totalMonths) - 1)
  );
  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - loanAmount;
  const principalPercentage = Math.round((loanAmount / totalPayment) * 100);
  const interestPercentage = 100 - principalPercentage;

  // Format INR Currency
  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleGetFinancing = (e) => {
    e.preventDefault();
    openWhatsApp('homeLoans');
  };

  const whatsappUrl = getWhatsAppUrl('homeLoans');

  return (
    <section id="home-loans" className="py-24 sm:py-32 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow={homeLoans.eyebrow}
          title={homeLoans.heading}
          subtitle={homeLoans.description}
          align="center"
        />

        {/* 6-Stage Home Loan Journey Interactive Stepper */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <span className="text-xs font-mono uppercase tracking-[0.25em] font-semibold text-[#A9833B]">
              YOUR HOME LOAN JOURNEY
            </span>
            <h3 className="text-xl sm:text-2xl font-serif text-[#111215] mt-1">
              End-to-End Mortgage Navigation
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 relative">
            {homeLoans.journeySteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative bg-white p-5 rounded-sm border border-[#E5E0D8] hover:border-[#C5A059] transition-all duration-300 group shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-[#C5A059] bg-[#FAF4E8] px-2 py-0.5 rounded-sm">
                      {step.step}
                    </span>
                    {idx < homeLoans.journeySteps.length - 1 && (
                      <span className="hidden lg:block text-[#DDD5C4] group-hover:text-[#C5A059] font-mono text-xs transition-colors">
                        →
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold font-sans text-[#111215] uppercase tracking-wide">
                    {step.title}
                  </h4>
                  <p className="text-xs text-[#60646D] mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F5F1E9] flex items-center gap-1.5 text-[11px] font-mono text-[#A9833B]">
                  <CheckCircle2 className="w-3 h-3 text-[#C5A059]" />
                  <span>Verified Process</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive EMI Calculator & Banking Advisory Box */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Calculator */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-sm border border-[#E5E0D8] shadow-luxury flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E0D8]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-[#FAF4E8] text-[#A9833B] flex items-center justify-center">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-serif font-bold text-[#111215]">
                      Home Loan EMI & Eligibility Estimator
                    </h4>
                    <p className="text-xs text-[#60646D]">
                      Plan your monthly commitments and interest outgo
                    </p>
                  </div>
                </div>
              </div>

              {/* Slider 1: Loan Amount */}
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-mono uppercase tracking-wider font-semibold text-[#111215]">
                    Loan Amount
                  </label>
                  <span className="font-mono text-sm font-bold text-[#A9833B]">
                    {formatINR(loanAmount)}
                  </span>
                </div>
                <input
                  type="range"
                  min={1000000}
                  max={50000000}
                  step={500000}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2 bg-[#E5E0D8] rounded-lg appearance-none cursor-pointer accent-[#C5A059]"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#8E929C] mt-1">
                  <span>₹10 Lakhs</span>
                  <span>₹2.5 Cr</span>
                  <span>₹5.0 Cr</span>
                </div>
              </div>

              {/* Slider 2: Interest Rate */}
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-mono uppercase tracking-wider font-semibold text-[#111215]">
                    Interest Rate (% p.a.)
                  </label>
                  <span className="font-mono text-sm font-bold text-[#A9833B]">
                    {interestRate}%
                  </span>
                </div>
                <input
                  type="range"
                  min={7.5}
                  max={12.0}
                  step={0.1}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-2 bg-[#E5E0D8] rounded-lg appearance-none cursor-pointer accent-[#C5A059]"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#8E929C] mt-1">
                  <span>7.5% (Prime PSU)</span>
                  <span>9.0%</span>
                  <span>12.0%</span>
                </div>
              </div>

              {/* Slider 3: Tenure Years */}
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-mono uppercase tracking-wider font-semibold text-[#111215]">
                    Loan Tenure
                  </label>
                  <span className="font-mono text-sm font-bold text-[#A9833B]">
                    {tenureYears} Years ({totalMonths} Months)
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={30}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full h-2 bg-[#E5E0D8] rounded-lg appearance-none cursor-pointer accent-[#C5A059]"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#8E929C] mt-1">
                  <span>5 Yrs</span>
                  <span>15 Yrs</span>
                  <span>30 Yrs</span>
                </div>
              </div>
            </div>

            {/* Ratio Breakdown Bar */}
            <div className="mt-8 pt-6 border-t border-[#E5E0D8]">
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-[#111215]">Principal: {principalPercentage}%</span>
                <span className="text-[#A9833B]">Interest: {interestPercentage}%</span>
              </div>
              <div className="w-full h-2.5 bg-[#E5E0D8] rounded-full overflow-hidden flex">
                <div style={{ width: `${principalPercentage}%` }} className="bg-[#111215] h-full" />
                <div style={{ width: `${interestPercentage}%` }} className="bg-[#C5A059] h-full" />
              </div>
            </div>
          </motion.div>

          {/* Right: Calculated Summary & Banking Value */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 bg-[#111215] text-white p-6 sm:p-8 rounded-sm border border-white/10 flex flex-col justify-between shadow-luxury-dark"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-[10px] font-mono uppercase tracking-widest text-[#DFC48E]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>FD Advisory Advantage</span>
              </div>

              <div className="mt-6">
                <span className="text-xs font-mono uppercase tracking-widest text-stone-400">
                  Estimated Monthly EMI
                </span>
                <div className="text-3xl sm:text-4xl font-serif font-bold text-[#DFC48E] mt-1">
                  {formatINR(emi)} <span className="text-xs font-mono text-stone-400 font-normal">/ month</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-400">Principal Amount</span>
                  <span className="font-mono font-semibold text-white">{formatINR(loanAmount)}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-400">Total Interest Due</span>
                  <span className="font-mono font-semibold text-[#DFC48E]">{formatINR(totalInterest)}</span>
                </div>
                <div className="flex justify-between items-center text-xs pt-2 border-t border-white/10">
                  <span className="text-stone-300 font-semibold">Total Amount Payable</span>
                  <span className="font-mono font-bold text-white text-sm">{formatINR(totalPayment)}</span>
                </div>
              </div>

              {/* Partner Banks Strip */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block mb-2">
                  Institutional Banking Syndicate
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {homeLoans.partnerBanks.slice(0, 6).map((bank, bIdx) => (
                    <span key={bIdx} className="text-[10px] font-mono px-2 py-1 bg-white/5 border border-white/10 rounded-sm text-stone-300">
                      {bank}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8">
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleGetFinancing}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 px-4 bg-[#C5A059] hover:bg-[#DFC48E] text-[#111215] font-mono text-xs uppercase tracking-widest font-bold rounded-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-black/40 cursor-pointer"
              >
                <span>Get Financing Guidance on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
