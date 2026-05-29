/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Building, Globe, Send, ShieldCheck, Compass, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { InquiryFormData } from '../types';

const INITIAL_FORM: InquiryFormData = {
  name: '',
  email: '',
  phone: '',
  company: '',
  type: 'import',
  origin: '',
  destination: '',
  commodity: 'agri-coffee',
  volume: '',
  message: ''
};

export default function InquiryForm() {
  const [formData, setFormData] = useState<InquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ success: boolean; refNo?: string } | null>(null);

  // Quick environmental and economic calculation based on selected inputs
  const calculateEcoImpact = () => {
    const vol = parseFloat(formData.volume) || 0;
    if (vol <= 0) return null;

    let treeMultiplier = 5; // Default 5 trees per ton
    let carbonSavings = 0.2; // Tons of CO2 saved per ton of volume

    if (formData.commodity === 'agri-coffee' || formData.commodity === 'agri-cocoa') {
      treeMultiplier = 8; // Agri gets higher reforestation multipliers
    }
    if (formData.type === 'export') {
      carbonSavings = 0.35; // Custom export freight route parameters
    }

    const calculatedTrees = Math.round(vol * treeMultiplier);
    const calculatedCarbon = (vol * carbonSavings).toFixed(1);
    const calculatedPremium = Math.round(vol * 120); // $120 premium paid direct to farmers per ton

    return {
      trees: calculatedTrees,
      co2: calculatedCarbon,
      fairtradePremium: calculatedPremium
    };
  };

  const validate = () => {
    const newErrors: Partial<Record<keyof InquiryFormData, string>> = {};

    if (!formData.name.trim()) newErrors.name = 'Full contact name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Corporate email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email format';
    }

    if (!formData.company.trim()) newErrors.company = 'Corporate or Organization name is required';
    if (!formData.origin.trim()) newErrors.origin = 'Country or Port of origin is required';
    if (!formData.destination.trim()) newErrors.destination = 'Target destination port/city is required';
    
    const volNum = parseFloat(formData.volume);
    if (!formData.volume) {
      newErrors.volume = 'Cargo weight/volume is required';
    } else if (isNaN(volNum) || volNum <= 0) {
      newErrors.volume = 'Volume must be a positive numeric value';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error inline
    if (errors[name as keyof InquiryFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate API shipping transit calculation & ledger sync
    setTimeout(() => {
      const generatedRef = "TL-" + Math.floor(100000 + Math.random() * 900000);
      setIsSubmitting(false);
      setSubmitResult({ success: true, refNo: generatedRef });
    }, 1800);
  };

  const ecoImpact = calculateEcoImpact();

  if (submitResult?.success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border border-teal-100 rounded-3xl p-8 text-center shadow-xl space-y-6 max-w-2xl mx-auto"
        id="inquiry-success-dialog"
      >
        <div className="mx-auto w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center border border-teal-100 mb-2">
          <CheckCircle2 className="h-9 w-9 text-teal-500" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight">Inquiry Logged Into Green Ledger</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Your international trade requirements have been captured. Under reference code <strong className="text-teal-600 font-mono text-base block my-1.5">{submitResult.refNo}</strong>, we have allocated initial slot estimates with a carbon offset ledger projection.
          </p>
        </div>

        {ecoImpact && (
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-left max-w-md mx-auto">
            <h4 className="text-xs uppercase font-mono font-bold tracking-wider text-teal-600 mb-2.5 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" /> Project-Level ESG Impact Est.
            </h4>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-white rounded-xl border border-slate-100">
                <span className="block text-2xl font-bold font-display text-slate-800">{ecoImpact.trees}</span>
                <span className="text-[10px] text-slate-400 block font-mono">Trees Planted</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-100">
                <span className="block text-2xl font-bold font-display text-teal-600">{ecoImpact.co2} t</span>
                <span className="text-[10px] text-slate-400 block font-mono">CO2 Saved</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-100">
                <span className="block text-2xl font-bold font-display text-amber-600">${ecoImpact.fairtradePremium}</span>
                <span className="text-[10px] text-slate-400 block font-mono">Direct Premiums</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 text-center font-mono">Calculations based on standard carbon neutral routes.</p>
          </div>
        )}

        <div className="flex justify-center gap-3 pt-4">
          <button
            onClick={() => {
              setFormData(INITIAL_FORM);
              setSubmitResult(null);
            }}
            className="px-5 py-2 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-xl text-xs font-medium cursor-pointer transition"
          >
            Submit Another Query
          </button>
          <a
            href="#global-presence-dashboard"
            onClick={() => {
              setSubmitResult(null);
            }}
            className="px-5 py-2 bg-teal-500 hover:bg-teal-600 text-slate-950 font-semibold rounded-xl text-xs transition inline-flex items-center gap-1"
          >
            Monitor Global Presence
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-xl space-y-6" id="corporate-trade-inquiry-form">
      <div>
        <h3 className="font-display font-bold text-slate-900 text-xl tracking-tight">Launch Custom Logistics Request</h3>
        <p className="text-xs text-slate-500 mt-0.5">Fill out your shipping and compliance parameters to receive an ESG-optimized routing analysis.</p>
      </div>

      <div className="space-y-4">
        {/* Row 1: Contact Name & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold text-slate-500 uppercase flex items-center gap-1">Full Name *</label>
            <div className="relative">
              <input
                type="text"
                name="name"
                placeholder="Sarah Jenkins"
                value={formData.name}
                onChange={handleInputChange}
                className={`w-full text-sm pl-9 pr-3 py-2 border rounded-xl outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/20 transition-all ${
                  errors.name ? 'border-red-300 bg-red-50/20' : 'border-slate-200 bg-slate-50/50'
                }`}
              />
              <Compass className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            </div>
            {errors.name && <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.name}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold text-slate-500 uppercase flex items-center gap-1">Corporate Email *</label>
            <div className="relative">
              <input
                type="email"
                name="email"
                placeholder="s.jenkins@enterprise.com"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full text-sm pl-9 pr-3 py-2 border rounded-xl outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/20 transition-all ${
                  errors.email ? 'border-red-300 bg-red-50/20' : 'border-slate-200 bg-slate-50/50'
                }`}
              />
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            </div>
            {errors.email && <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.email}</p>}
          </div>
        </div>

        {/* Row 2: Company & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold text-slate-500 uppercase flex items-center gap-1">Organization / Enterprise *</label>
            <div className="relative">
              <input
                type="text"
                name="company"
                placeholder="Apex Green Industries"
                value={formData.company}
                onChange={handleInputChange}
                className={`w-full text-sm pl-9 pr-3 py-2 border rounded-xl outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/20 transition-all ${
                  errors.company ? 'border-red-300 bg-red-50/20' : 'border-slate-200 bg-slate-50/50'
                }`}
              />
              <Building className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            </div>
            {errors.company && <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.company}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold text-slate-500 uppercase flex items-center gap-1">Contact Phone</label>
            <div className="relative">
              <input
                type="text"
                name="phone"
                placeholder="+1 555-019-2834"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full text-sm pl-9 pr-3 py-2 border border-slate-200 bg-slate-50/50 rounded-xl outline-none focus:border-teal-400 transition"
              />
              <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Trade Configurations */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100/80 space-y-4">
          <h4 className="text-xxs font-mono uppercase font-bold tracking-widest text-slate-400 border-b border-slate-200 pb-1.5">Trade Configurations</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Inquiry Category</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full text-xs bg-white border border-slate-200 rounded-xl px-2 py-1.5 outline-none focus:border-teal-400"
              >
                <option value="import">Import Logistics</option>
                <option value="export">Export Logistics</option>
                <option value="consultancy">Compliance Advisory</option>
                <option value="csr">Social Impact Partnership</option>
                <option value="general">General Corporate Inquiry</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Commodity / Goods Portfolio</label>
              <select
                name="commodity"
                value={formData.commodity}
                onChange={handleInputChange}
                className="w-full text-xs bg-white border border-slate-200 rounded-xl px-2 py-1.5 outline-none focus:border-teal-400"
              >
                <option value="agri-coffee">Organic Coffee / Cocoa Beans</option>
                <option value="solar-component">Solar / Battery Infrastructure</option>
                <option value="pharma-vaccine">Thermally-Critical Biologicals</option>
                <option value="micro-electronics">Micro-semiconductor Core Elements</option>
                <option value="eco-textile">FairTrade Recycled Yarn</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Estimated Volume (MT / Tons) *</label>
              <input
                type="text"
                name="volume"
                placeholder="e.g. 150"
                value={formData.volume}
                onChange={handleInputChange}
                className={`w-full text-xs bg-white border rounded-xl px-2.5 py-1.5 outline-none focus:border-teal-400 ${
                  errors.volume ? 'border-red-300' : 'border-slate-200'
                }`}
              />
              {errors.volume && <p className="text-[9px] text-red-500 mt-0.5">{errors.volume}</p>}
            </div>
          </div>

          {/* Sourcing corridor parameters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Port/City of Sourcing (Origin) *</label>
              <div className="relative">
                <input
                  type="text"
                  name="origin"
                  placeholder="e.g. Mombasa Port, Kenya"
                  value={formData.origin}
                  onChange={handleInputChange}
                  className={`w-full text-xs pl-8 pr-2.5 py-1.5 border rounded-xl outline-none focus:border-teal-400 ${
                    errors.origin ? 'border-red-300' : 'border-slate-200'
                  }`}
                />
                <Globe className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
              </div>
              {errors.origin && <p className="text-[9px] text-red-500 mt-0.5">{errors.origin}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Port/City of Delivery (Destination) *</label>
              <div className="relative">
                <input
                  type="text"
                  name="destination"
                  placeholder="e.g. Rotterdam, Netherlands"
                  value={formData.destination}
                  onChange={handleInputChange}
                  className={`w-full text-xs pl-8 pr-2.5 py-1.5 border rounded-xl outline-none focus:border-teal-400 ${
                    errors.destination ? 'border-red-300' : 'border-slate-200'
                  }`}
                />
                <Globe className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
              </div>
              {errors.destination && <p className="text-[9px] text-red-500 mt-0.5">{errors.destination}</p>}
            </div>
          </div>
        </div>

        {/* Message Input */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono font-bold text-slate-500 uppercase">Message & Project Parameters</label>
          <textarea
            name="message"
            rows={3}
            placeholder="Introduce custom compliance specifications or logistics milestones..."
            value={formData.message}
            onChange={handleInputChange}
            className="w-full text-sm p-3 border border-slate-200 bg-slate-50/50 rounded-xl outline-none focus:border-teal-400 focus:bg-white transition"
          />
        </div>
      </div>

      {/* Live Impact Estimator Summary Box */}
      {ecoImpact && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-teal-50/60 border border-teal-100 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <span className="text-[10px] bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full font-mono font-bold">LIVE ESG CALCULATION ACTIVE</span>
            <p className="text-xs text-slate-600">Your configuration is projected to support verified ecological offsets:</p>
          </div>
          <div className="flex gap-4 font-mono text-center">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Carbon Reduction</span>
              <span className="text-sm font-bold text-teal-600">{ecoImpact.co2} Tons</span>
            </div>
            <div className="border-l border-teal-200/50 pl-4">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Tree Reinvestment</span>
              <span className="text-sm font-bold text-slate-800">{ecoImpact.trees} Plants</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Button Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-mono">
          <ShieldCheck className="h-4.5 w-4.5 text-teal-500" />
          <span>Zero-disclosure privacy compliance. SSL Encrypted corridor.</span>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-slate-950 transition-all duration-300 w-full sm:w-auto cursor-pointer ${
            isSubmitting
              ? 'bg-slate-200 text-slate-400'
              : 'bg-teal-400 hover:bg-teal-500 active:scale-98 shadow-lg shadow-teal-500/10'
          }`}
        >
          {isSubmitting ? (
            <>
              <div className="h-4 w-4 border-2 border-slate-950/20 border-t-slate-950 rounded-full animate-spin" />
              <span>Logging To Ledger...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Sourcing Inquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
