/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Layers, Globe, Clock, ShieldCheck, ArrowRight, HelpCircle, ChevronDown } from 'lucide-react';
import { OFFICE_LOCATIONS } from '../data';
import InquiryForm from '../components/InquiryForm';

export default function Contact() {
  const [selectedLocId, setSelectedLocId] = useState<string>("loc-sg");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeOffice = OFFICE_LOCATIONS.find(loc => loc.id === selectedLocId) || OFFICE_LOCATIONS[0];

  const tradeFaqs = [
    {
      q: "How does TerraLink guarantee 100% carbon-neutral lanes?",
      a: "We contract exclusive slow-steaming lanes which reduce cargo container footprints by 22% and secure certified Gold Standard native tree offsets in Borneo corresponding to the remaining tonnage metric."
    },
    {
      q: "What is your average customs clearance speed under C-TPAT Secure?",
      a: "As a certified C-TPAT Tier 3 operator, our electronic entries are pre-screened and pre-cleared by national administrations, bypassing random physical border inspection checks for over 96% of cross-border shipments."
    },
    {
      q: "Do you offer full door-to-door delivery inside landlocked areas?",
      a: "Yes. Under modern Incoterms 2020 Delivered Duty Paid (DDP) structures, we manage bulk oceanic freight, customs brokerage filings, and local bonded truck/rail logistics straight to your designated inland warehouse door."
    },
    {
      q: "How are temperatures monitored in agricultural cold chains?",
      a: "Every refrigerated container (Reefer) is outfitted with active cellular GPS micro-temperature sensors that report hourly thermal and door-open metrics directly to our satellite telemetry database."
    }
  ];

  return (
    <div className="space-y-16 md:space-y-24" id="page-contact-layout">
      
      {/* 1. Header Hero Segment */}
      <section className="bg-slate-900 rounded-3xl p-8 md:p-14 text-white relative overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3.5">
          <span className="text-xs uppercase font-mono font-bold text-teal-400 tracking-wider">Connect with Our Broker desk</span>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight leading-none">Contact Our Desk</h1>
          <p className="text-slate-300 text-sm font-light leading-relaxed">
            TerraLink maintains fully licensed customs compliance, logistics operations, and agricultural sourcing desks across the Americas, Europe, East Africa, and Asia-Pacific.
          </p>
        </div>
      </section>

      {/* 2. Form & Location Split Side */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="contact-split-views">
        
        {/* Left Side: Stateful Custom Inquiry Form */}
        <div className="lg:col-span-7">
          <InquiryForm />
        </div>

        {/* Right Side: Interactive Office Directories */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-150 p-6 rounded-3xl shadow-xl space-y-6">
            <div>
              <span className="text-xs uppercase font-mono font-bold text-slate-400 block pb-1 border-b border-slate-100">Global Offices Directory</span>
              
              {/* Micro location tab links */}
              <div className="flex flex-wrap gap-2 pt-3">
                {OFFICE_LOCATIONS.map(loc => (
                  <button
                    key={loc.id}
                    onClick={() => setSelectedLocId(loc.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
                      selectedLocId === loc.id
                        ? 'bg-slate-800 text-white'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-100/60'
                    }`}
                  >
                    {loc.city}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Office Details card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedLocId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="pb-3 border-b border-slate-150/80">
                  <span className="text-[10px] text-teal-650 font-mono block font-bold uppercase">{activeOffice.region}</span>
                  <strong className="text-lg font-display font-bold text-slate-850 block leading-tight mt-0.5">{activeOffice.city} Brokerage</strong>
                </div>

                <div className="space-y-2.5 text-xs text-slate-600 font-light font-mono">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4.5 w-4.5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <span className="font-sans leading-normal">{activeOffice.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4.5 w-4.5 text-slate-400 flex-shrink-0" />
                    <span>{activeOffice.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4.5 w-4.5 text-slate-400 flex-shrink-0" />
                    <span className="underline hover:text-slate-900 transition">{activeOffice.email}</span>
                  </div>
                </div>

                {/* Logistics hubs highlights under this Node */}
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block tracking-wider flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-teal-500" /> Active Local Terminals
                  </span>
                  <ul className="space-y-1.5">
                    {activeOffice.hubs.map((hub, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-[11px] text-slate-700 font-mono">
                        <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full" />
                        <span>{hub}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            <p className="text-[10px] text-slate-400 font-mono pt-2 border-t border-slate-100">
              *All global desks support secure corporate file delivery and phytosanitary certificate verification workflows.
            </p>
          </div>
        </div>

      </section>

      {/* 3. Help FAQ Accordion segment */}
      <section className="bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-150 space-y-6" id="cross-border-support-faqs">
        <div className="space-y-1">
          <span className="text-xs uppercase font-mono font-bold text-teal-605 tracking-wider flex items-center gap-1.5">
            <HelpCircle className="h-4 w-4 text-teal-500" /> Administrative Support Accordion
          </span>
          <h3 className="font-display font-bold text-slate-900 text-xl tracking-tight">Cross-Border Trading FAQ</h3>
        </div>

        <div className="space-y-3">
          {tradeFaqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={idx} className="bg-white border border-slate-100 rounded-2xl overflow-hidden transition duration-200">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between text-slate-800 hover:bg-slate-50 transition cursor-pointer"
                >
                  <span className="font-display font-semibold text-xs md:text-sm tracking-tight pr-4">{faq.q}</span>
                  <ChevronDown className={`h-4.5 w-4.5 text-slate-400 transition-transform duration-350 flex-shrink-0 ${isOpen ? 'rotate-180 text-teal-500' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-4 pt-1 text-xs text-slate-500 font-light leading-relaxed border-t border-slate-100/50">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
