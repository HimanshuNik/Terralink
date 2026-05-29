/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Award, Compass, GraduationCap, ArrowRight, Sparkles, Sliders, CheckSquare, HeartHandshake, TreePine } from 'lucide-react';
import { IMPACT_INITIATIVES } from '../data';
import { PageId } from '../types';

interface SocialImpactProps {
  onNavigate: (page: PageId) => void;
}

export default function SocialImpact({ onNavigate }: SocialImpactProps) {
  // Ecological Calculator State
  const [cargoTons, setCargoTons] = useState('250');
  const [impactCat, setImpactCat] = useState<'coffee' | 'industrial' | 'pharma'>('coffee');
  const [calculatedImpact, setCalculatedImpact] = useState<any>(null);

  const handleImpactCalc = (e: React.FormEvent) => {
    e.preventDefault();
    const tons = parseFloat(cargoTons) || 0;
    if (tons <= 0) return;

    let treeMultiplier = 5;
    let waterLitersPerTon = 1200;
    let financialPremiumPerTon = 140; // in USD
    let learningHoursPerTon = 8;
    
    if (impactCat === 'coffee') {
      treeMultiplier = 8; // agricultural gets heavier reforestation
      financialPremiumPerTon = 210; // fair trade direct agricultural premium
    } else if (impactCat === 'pharma') {
      waterLitersPerTon = 1800; // medical channels get solar-well priority multipliers
      learningHoursPerTon = 12;
    }

    setCalculatedImpact({
      trees: Math.round(tons * treeMultiplier),
      waterLiters: Math.round(tons * waterLitersPerTon),
      premiumGrant: Math.round(tons * financialPremiumPerTon),
      lessonsHours: Math.round(tons * learningHoursPerTon),
      carbonNeutralized: (tons * 0.18).toFixed(1) // tons of CO2 offset
    });
  };

  const getInitiativeIcon = (category: string) => {
    switch (category) {
      case 'Environment':
        return <Leaf className="h-6 w-6 text-emerald-500" />;
      case 'Community':
        return <Compass className="h-6 w-6 text-sky-500" />;
      case 'Fair Trade':
        return <Award className="h-6 w-6 text-amber-500" />;
      case 'Education':
        return <GraduationCap className="h-6 w-6 text-purple-500" />;
      default:
        return <Leaf className="h-6 w-6 text-teal-500" />;
    }
  };

  return (
    <div className="space-y-16 md:space-y-24" id="page-social-impact-layout">
      
      {/* 1. Header Hero Segment */}
      <section className="bg-slate-900 rounded-3xl p-8 md:p-14 text-white relative overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3.5">
          <span className="text-xs uppercase font-mono font-bold text-teal-400 tracking-wider">Social Stewardship</span>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight leading-none">Sustainability Ledger</h1>
          <p className="text-slate-300 text-sm font-light leading-relaxed">
            TerraLink Holdings underwrites verified ecological reforestation, port communities solar well infrastructure, direct micro-premiums, and vocational trade certificates.
          </p>
        </div>
      </section>

      {/* 2. CSR Initiatives Catalog */}
      <section className="space-y-10" id="environmental-stewardship-initiatives">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-mono font-bold text-teal-605 tracking-wider">Active Programs</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2xl md:text-3.5xl tracking-tight leading-none">Four Pillars of Global Stewardship</h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">We legally commit a set percentage of every container transaction to fund verified local projects under audited compliance protocols.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {IMPACT_INITIATIVES.map((initiative) => (
            <div key={initiative.id} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between gap-6 group">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-50 border border-slate-100/50 rounded-2xl">
                    {getInitiativeIcon(initiative.category)}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-slate-400 block">{initiative.category} Pillar</span>
                    <h3 className="font-display font-bold text-slate-900 tracking-tight text-base md:text-lg">{initiative.title}</h3>
                  </div>
                </div>

                <div className="h-[180px] rounded-2xl overflow-hidden relative shadow-inner bg-slate-100">
                  <img
                    src={initiative.imageUrl}
                    alt={initiative.title}
                    className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 to-transparent pointer-events-none" />
                </div>

                <p className="text-xs text-slate-500 font-light leading-relaxed">
                  {initiative.fullDescription}
                </p>
              </div>

              {/* Stat footer inside box */}
              <div className="pt-4 border-t border-slate-100/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono block uppercase">{initiative.stats.label}</span>
                  <strong className="text-sm font-display font-bold text-slate-800 tracking-tight">{initiative.stats.value}</strong>
                </div>
                <span className="text-[10px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-100 px-2.5 py-0.5 rounded-full font-bold">
                  Audited & Active
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ESG Live Carbon-Offset Calculator Panel */}
      <section className="space-y-8" id="esg-carbon-offset-estimator">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-mono font-bold text-teal-600 tracking-wider">Dynamic ESG Modeling</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2.5xl md:text-3xl tracking-tight leading-none">Direct Sourcing Impact Calculator</h2>
          <p className="text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">Input your expected shipping tonnage parameters to model the net environmental re-greening assets and localized community premium gains we underwrite.</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl">
          
          {/* Form parameters */}
          <form onSubmit={handleImpactCalc} className="lg:col-span-5 space-y-5">
            <h3 className="font-display font-bold text-white text-lg tracking-tight flex items-center gap-2">
              <Sliders className="h-5 w-5 text-teal-400" /> Sourcing Scope Input
            </h3>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block">Commodity Category</span>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setImpactCat('coffee')}
                    className={`p-2 rounded-xl border text-center font-semibold cursor-pointer text-[11px] transition ${
                      impactCat === 'coffee' ? 'bg-teal-500 text-slate-950 border-teal-500' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-800/80'
                    }`}
                  >
                    Argic Crops
                  </button>
                  <button
                    type="button"
                    onClick={() => setImpactCat('industrial')}
                    className={`p-2 rounded-xl border text-center font-semibold cursor-pointer text-[11px] transition ${
                      impactCat === 'industrial' ? 'bg-teal-500 text-slate-950 border-teal-500' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-800/80'
                    }`}
                  >
                    Solar Arrays
                  </button>
                  <button
                    type="button"
                    onClick={() => setImpactCat('pharma')}
                    className={`p-2 rounded-xl border text-center font-semibold cursor-pointer text-[11px] transition ${
                      impactCat === 'pharma' ? 'bg-teal-500 text-slate-950 border-teal-500' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-800/80'
                    }`}
                  >
                    Pharma Cooling
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-mono font-bold uppercase">Expected Shipment Volume (Metric Tons)</label>
                <input
                  type="text"
                  value={cargoTons}
                  onChange={(e) => setCargoTons(e.target.value)}
                  placeholder="e.g. 250"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-teal-400 font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-teal-400 hover:bg-teal-500 text-slate-950 font-bold rounded-xl md:text-sm transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Simulate Local Deliveries</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* Results Output Canvas */}
          <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 p-6 rounded-2xl h-full flex flex-col justify-between space-y-6">
            
            {calculatedImpact ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="pb-3 border-b border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-teal-400 tracking-wider uppercase">Projected ESG Allocation Summary</span>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/15 font-mono">Scope 3 Compliant</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {/* trees */}
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl text-center space-y-1">
                    <TreePine className="h-5 w-5 text-emerald-400 mx-auto" />
                    <span className="text-[9px] text-slate-400 uppercase font-mono block">reforestation</span>
                    <strong className="text-base font-display font-extrabold text-white block">{calculatedImpact.trees} <span className="text-[10px] font-mono font-normal">Sown</span></strong>
                  </div>

                  {/* water */}
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl text-center space-y-1">
                    <Compass className="h-5 w-5 text-sky-400 mx-auto" />
                    <span className="text-[9px] text-slate-400 uppercase font-mono block">solar well</span>
                    <strong className="text-base font-display font-extrabold text-white block">{calculatedImpact.waterLiters.toLocaleString()} <span className="text-[10px] font-mono font-normal">Liters</span></strong>
                  </div>

                  {/* premium */}
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl text-center space-y-1">
                    <HeartHandshake className="h-5 w-5 text-amber-400 mx-auto" />
                    <span className="text-[9px] text-slate-400 uppercase font-mono block">farmer premium</span>
                    <strong className="text-base font-display font-extrabold text-white block">${calculatedImpact.premiumGrant.toLocaleString()} <span className="text-[10px] font-mono font-normal">USD</span></strong>
                  </div>

                  {/* learning */}
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl text-center space-y-1">
                    <GraduationCap className="h-5 w-5 text-purple-400 mx-auto" />
                    <span className="text-[9px] text-slate-400 uppercase font-mono block">trainee hours</span>
                    <strong className="text-base font-display font-extrabold text-white block">{calculatedImpact.lessonsHours} <span className="text-[10px] font-mono font-normal">Hours</span></strong>
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800/85">
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    By coordinating this shipping corridor cargo, your operations directly neutralize a projected <strong>{calculatedImpact.carbonNeutralized} Metric Tons</strong> of Scope 3 transport greenhouse emissions. Direct certificates and tree coordinates will compile automatically onto your final cargo billing.
                  </p>
                </div>

                <p className="text-[9px] text-slate-500 font-mono">
                  *Disclaimer: Calculated results represent projected field-level allocations underwritten by TerraLink's non-profit partner associations (CleanWater APAC, Equatorial Seeds, and Export Ready Academy certificates). Active audits are validated twice annually.
                </p>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-3">
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-full text-slate-500">
                  <Sparkles className="h-8 w-8" />
                </div>
                <div className="space-y-1 text-xs">
                  <h4 className="font-semibold text-slate-300 font-display">ESG Allocation Matrix Ready</h4>
                  <p className="text-slate-500 font-light max-w-xs leading-relaxed">Enter expected shipping kilograms or metrics on the left panel, and click "Simulate Local Deliveries" to inspect native community returns.</p>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
