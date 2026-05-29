/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wheat, Hammer, ShieldAlert, ArrowRight, CheckCircle2, Award, ClipboardCheck, HelpingHand, Eye } from 'lucide-react';
import { SOLUTIONS_DATA } from '../data';
import { PageId } from '../types';

interface SolutionsProps {
  onNavigate: (page: PageId) => void;
}

const INCOTERMS_2020 = [
  {
    code: 'FOB',
    fullName: 'Free On Board',
    riskTransfer: 'On board the ocean vessel at origin harbor.',
    oceanfreightResponsibility: 'Import Buyer',
    exportClearance: 'Sovereign Seller (TerraLink)',
    importClearance: 'Import Buyer',
    bestFor: 'Containerized deep sea bulk freight.'
  },
  {
    code: 'CIF',
    fullName: 'Cost, Insurance & Freight',
    riskTransfer: 'On board the ocean vessel at origin. Seller buys maritime insurance.',
    oceanfreightResponsibility: 'Sovereign Seller (TerraLink)',
    exportClearance: 'Sovereign Seller (TerraLink)',
    importClearance: 'Import Buyer',
    bestFor: 'Agricultural commodities.'
  },
  {
    code: 'DDP',
    fullName: 'Delivered Duty Paid',
    riskTransfer: 'At buyer\'s specific inland warehouse address.',
    oceanfreightResponsibility: 'Sovereign Seller (TerraLink)',
    exportClearance: 'Sovereign Seller (TerraLink)',
    importClearance: 'Sovereign Seller (TerraLink)',
    bestFor: 'Full door-to-door, risk-free enterprise deliveries.'
  },
  {
    code: 'EXW',
    fullName: 'Ex Works',
    riskTransfer: 'At seller\'s packing cooperative factory gate.',
    oceanfreightResponsibility: 'Import Buyer',
    exportClearance: 'Import Buyer',
    importClearance: 'Import Buyer',
    bestFor: 'Buyer maintains absolute local logistics contracts.'
  }
];

export default function Solutions({ onNavigate }: SolutionsProps) {
  const [activeSolutionId, setActiveSolutionId] = useState<string>("agri-import-export");
  const [selectedIncoterm, setSelectedIncoterm] = useState<string>("DDP");
  
  // Compliance verification list tracker
  const [complianceChecks, setComplianceChecks] = useState<Record<string, boolean>>({
    phytosanitary: true,
    htsClassification: false,
    deforestationCoordinateCheck: false,
    doddFrankMetalCheck: false,
    customsBillingOfLading: true
  });

  const toggleComplianceCheck = (id: string) => {
    setComplianceChecks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const activeSolution = SOLUTIONS_DATA.find(s => s.id === activeSolutionId) || SOLUTIONS_DATA[0];
  const activeIncotermObj = INCOTERMS_2020.find(i => i.code === selectedIncoterm) || INCOTERMS_2020[0];

  const getSolutionIcon = (id: string) => {
    switch (id) {
      case 'agri-import-export':
        return <Wheat className="h-6 w-6 text-amber-500" />;
      case 'industrial-materials':
        return <Hammer className="h-6 w-6 text-sky-500" />;
      case 'eco-fair-compliance':
        return <ShieldAlert className="h-6 w-6 text-teal-500" />;
      default:
        return <CheckCircle2 className="h-6 w-6 text-teal-500" />;
    }
  };

  return (
    <div className="space-y-16 md:space-y-24" id="page-solutions-layout">
      
      {/* 1. Solutions Main Header Banner */}
      <section className="bg-slate-900 rounded-3xl p-8 md:p-14 text-white relative overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3.5">
          <span className="text-xs uppercase font-mono font-bold text-teal-400 tracking-wider">Securing Trade Lines</span>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight leading-none">Import & Export Solutions</h1>
          <p className="text-slate-300 text-sm font-light leading-relaxed">
            TerraLink Holdings mitigates customs seizure, regulatory delays, and legal risk by integrating multi-jurisdictional compliance directly into freight transit.
          </p>
        </div>
      </section>

      {/* 2. Structured Solutions Showcase */}
      <section className="space-y-8" id="solutions-showcase">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-mono font-bold text-teal-605 tracking-wider">Operational Portfolios</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2xl md:text-3.5xl tracking-tight leading-none">Vetted Sourcing Pipelines</h2>
        </div>

        {/* Tab Selector buttons */}
        <div className="flex flex-wrap gap-2.5 justify-center">
          {SOLUTIONS_DATA.map(sol => (
            <button
              key={sol.id}
              onClick={() => setActiveSolutionId(sol.id)}
              className={`px-4.5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer border transition-all ${
                activeSolutionId === sol.id
                  ? 'bg-slate-800 text-white border-slate-850 shadow-md scale-[1.01]'
                  : 'bg-white text-slate-500 border-slate-100 hover:text-slate-850 hover:bg-slate-50/50'
              }`}
            >
              {sol.title}
            </button>
          ))}
        </div>

        {/* Selected solution detail board */}
        <div className="bg-white border border-slate-150 p-6 md:p-8 rounded-3xl shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Solution Specs column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-slate-50 border border-slate-100/60 rounded-2xl">
                {getSolutionIcon(activeSolution.id)}
              </div>
              <div>
                <span className={`text-[9px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                  activeSolution.type === 'import'
                    ? 'bg-amber-50 text-amber-700 border-amber-100'
                    : activeSolution.type === 'export'
                    ? 'bg-sky-50 text-sky-700 border-sky-100'
                    : 'bg-teal-50 text-teal-700 border-teal-100'
                }`}>
                  {activeSolution.type} operation
                </span>
                <h3 className="font-display font-bold text-slate-900 text-xl tracking-tight mt-1">{activeSolution.title}</h3>
              </div>
            </div>

            <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
              {activeSolution.description}
            </p>

            <div className="space-y-3">
              <h4 className="text-xxs uppercase font-mono font-bold tracking-widest text-slate-400">Step-by-Step Logistics flow</h4>
              <ol className="space-y-2.5">
                {activeSolution.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 text-xs text-slate-600 leading-snug">
                    <span className="w-5 h-5 bg-slate-150 rounded-full flex-shrink-0 flex items-center justify-center font-mono font-bold text-slate-700 text-[10px]">
                      {idx + 1}
                    </span>
                    <span className="font-light">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Legal Compliance requirements column */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-100 p-5 rounded-2xl space-y-5">
            <h4 className="text-xs uppercase font-mono font-bold text-slate-400 border-b border-rose-100 pb-1.5 flex items-center gap-1.5">
              <ClipboardCheck className="h-4.5 w-4.5 text-teal-500" /> Mandatory Regulatory Clearances
            </h4>
            
            <p className="text-[11px] text-slate-500 font-light leading-relaxed">Our cross-border broker desk enforces constant compliance checks with in-country legal rules before slot authorization:</p>
            
            <div className="space-y-2.5">
              {activeSolution.complianceRequirements.map((req, idx) => (
                <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 flex items-start gap-2.5">
                  <Award className="h-4.5 w-4.5 text-teal-500 mt-0.5 flex-shrink-0" />
                  <span className="text-[11px] text-slate-755 leading-normal font-mono font-bold text-slate-700">{req}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('contact')}
                className="w-full text-center py-2 bg-slate-800 text-white hover:bg-slate-900 border border-slate-850 rounded-xl text-xs font-mono font-bold transition cursor-pointer"
              >
                Inquire Bio-Sourcing Credentials
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Incoterms 2020 Interactive reference Quick-Tool */}
      <section className="space-y-8" id="incoterms-compliance-checklist">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-mono font-bold text-teal-500 tracking-wider">Defining Cargo Risk Duties</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2.5xl md:text-3xl tracking-tight leading-none">Incoterms 2020 Interactive Quick-Reference</h2>
          <p className="text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">Establish legal guidelines specifying where risk is transferred between Buyer and Seller during oceanic cargo shipping routes.</p>
        </div>

        <div className="bg-white border border-slate-150 p-6 md:p-8 rounded-3xl shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left selectors */}
          <div className="lg:col-span-4 space-y-2.5">
            <span className="text-xs uppercase font-mono font-bold text-slate-400 block pb-1 border-b border-slate-100">Standard Incoterms Codes</span>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {INCOTERMS_2020.map(term => (
                <button
                  key={term.code}
                  onClick={() => setSelectedIncoterm(term.code)}
                  className={`p-3 text-left rounded-xl transition-all font-semibold uppercase text-xs cursor-pointer flex items-center justify-between border ${
                    selectedIncoterm === term.code
                      ? 'bg-slate-850 border-slate-900 text-white shadow-md'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-100/60'
                  }`}
                >
                  <span className="font-display font-extrabold text-sm">{term.code}</span>
                  <span className="text-[10px] opacity-70 font-mono hidden sm:inline">{term.fullName}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right outcome box */}
          <div className="lg:col-span-8 bg-slate-50 border border-slate-100 p-5 rounded-2xl space-y-4">
            <div className="pb-3 border-b border-slate-200/80 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-mono uppercase block">Sourcing Legal Allocation</span>
                <strong className="text-lg font-display font-bold text-slate-800">{activeIncotermObj.code} — {activeIncotermObj.fullName}</strong>
              </div>
              <div className="bg-teal-50 text-teal-800 border border-teal-100 px-3 py-1 rounded-xl text-xxs font-mono font-bold uppercase">Authorized Route Spec</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-white p-3 rounded-xl border border-slate-100 space-y-1">
                <span className="text-slate-400 text-[9px] uppercase">Who Pays Ocean Freight?</span>
                <p className="text-slate-800 font-bold">{activeIncotermObj.oceanfreightResponsibility}</p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-100 space-y-1">
                <span className="text-slate-400 text-[9px] uppercase">Cargo Risk Transfers At:</span>
                <p className="text-slate-850 font-bold leading-normal">{activeIncotermObj.riskTransfer}</p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-100 space-y-1">
                <span className="text-slate-400 text-[9px] uppercase">Export Customs Clearance:</span>
                <p className="text-slate-800 font-bold">{activeIncotermObj.exportClearance}</p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-100 space-y-1">
                <span className="text-slate-400 text-[9px] uppercase">Import Customs Duties:</span>
                <p className="text-slate-810 font-bold">{activeIncotermObj.importClearance}</p>
              </div>
            </div>

            <div className="bg-teal-50/60 border border-teal-100 p-3.5 rounded-xl space-y-1 font-mono text-xs">
              <span className="text-[9px] uppercase font-bold text-teal-800 tracking-wider">Optimal Match Recommendation</span>
              <p className="text-slate-600 font-light leading-normal">
                This legal structure is: <strong>{activeIncotermObj.bestFor}</strong> Available in conjunction with specialized marine insurance additions underwritten by TerraLink.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Interactive Compliance Self-Checklist Tool */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 border border-slate-800 space-y-6 shadow-xl" id="customs-self-compliance-checklist">
        <div className="space-y-1.5">
          <h3 className="font-display font-bold text-lg text-white tracking-tight flex items-center gap-1.5">
            <ClipboardCheck className="h-5 w-5 text-teal-400" /> Sourcing Clearance Self-Audit Checklist
          </h3>
          <p className="text-xs text-slate-400 max-w-xl font-light leading-normal">Simulate checking your international documents. Ensure all mandatory checkboxes are ticked to prevent border inspections during multi-national vessel transit.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="space-y-2.5">
            {[
              { id: 'phytosanitary', label: '1. Sourcing Phytosanitary Agricultural Certificate', desc: 'Required for organic grain and fiber exports.' },
              { id: 'htsClassification', label: '2. HS / HTS Code Verification Audit', desc: 'Validates customs duty rates and avoids tariff fines.' },
              { id: 'deforestationCoordinateCheck', label: '3. EUDR Geolocation Coordinate Map', desc: 'Mandatory verification to prove land sustainability.' },
              { id: 'doddFrankMetalCheck', label: '4. Dodd-Frank Non-Conflict metal confirmation', desc: 'Essential for industrial export modules.' },
              { id: 'customsBillingOfLading', label: '5. Automated Electronic Billing of Lading (eBL)', desc: 'Facilitates fast ocean customs transit logs.' }
            ].map(check => (
              <button
                key={check.id}
                type="button"
                onClick={() => toggleComplianceCheck(check.id)}
                className={`p-3.5 rounded-xl border text-left w-full transition flex items-start gap-4 cursor-pointer ${
                  complianceChecks[check.id]
                    ? 'bg-slate-950 border-teal-500/45 text-white'
                    : 'bg-slate-950/40 border-slate-800 text-slate-500 hover:text-slate-350'
                }`}
              >
                <div className={`w-4 h-4 rounded-md border mt-0.5 flex items-center justify-center flex-shrink-0 ${
                  complianceChecks[check.id] ? 'bg-teal-500 border-teal-500 text-slate-900' : 'border-slate-800 bg-transparent'
                }`}>
                  {complianceChecks[check.id] && <svg className="w-3 h-3 stroke-2 stroke-current" fill="none" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>}
                </div>
                <div className="space-y-0.5">
                  <span className="font-bold block leading-none">{check.label}</span>
                  <span className="text-[10px] text-slate-400 font-light block mt-1 leading-normal">{check.desc}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Verification status output */}
          <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] text-slate-500 font-mono block uppercase">Corridor Audit Outcome</span>
              <strong className="text-sm font-display font-semibold block text-white mt-1">Simulated Clearance Diagnostics</strong>
              
              <div className="mt-4 space-y-1.5 font-mono text-xs">
                {Object.values(complianceChecks).every(v => v) ? (
                  <motion.div
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    className="p-4 bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 rounded-xl space-y-2"
                  >
                    <div className="font-bold flex items-center gap-1">
                      <HelpingHand className="h-4.5 w-4.5" /> VERIFIED COMPLIANCE COMPLETE
                    </div>
                    <p className="text-[11px] font-sans font-light leading-relaxed">
                      All criteria checked. Sourcing transit lane certified under pre-clearance profiles. Ocean freight slot underwritten with zero estimated risk of customs delay.
                    </p>
                  </motion.div>
                ) : (
                  <div className="p-4 bg-amber-500/10 text-amber-400 border border-amber-500/15 rounded-xl space-y-2">
                    <div className="font-bold flex items-center gap-1">
                      <Eye className="h-4.5 w-4.5" /> MISSING CUSTOMS ADVISORIES
                    </div>
                    <p className="text-[11px] font-sans font-light leading-relaxed">
                      Please check all mandatory items on the left. Unchecked logistics items risk random customs border auditing, which adds an estimated 5 to 11 days of harbor container delays limit.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('contact')}
                className="w-full text-center py-2 bg-teal-400 hover:bg-teal-500 text-slate-950 font-bold rounded-xl text-xs transition cursor-pointer"
              >
                Submit Checks To Compliance Desk
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
