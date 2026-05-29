/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ship, Plane, ShieldCheck, ThermometerSnowflake, Leaf, Calculator, ArrowRight, Coins, Clock, Sprout, Info } from 'lucide-react';
import { SERVICES_DATA } from '../data';
import { PageId } from '../types';

interface ServicesProps {
  onNavigate: (page: PageId) => void;
}

const PORTS_POOL = [
  { code: 'SG', name: 'Singapore Gateway', region: 'APAC' },
  { code: 'RTD', name: 'Rotterdam Logistics Port', region: 'Europe' },
  { code: 'NY', name: 'New York Trade Tower', region: 'North America' },
  { code: 'MS', name: 'Mombasa Agri Origin', region: 'East Africa' },
  { code: 'SAN', name: 'Santos Agri Hub', region: 'South America' }
];

export default function Services({ onNavigate }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<string | null>("ocean-freight");
  
  // Interactive Trade Estimator State
  const [calcOrigin, setCalcOrigin] = useState('MS');
  const [calcDest, setCalcDest] = useState('RTD');
  const [calcWeight, setCalcWeight] = useState('120');
  const [calcMode, setCalcMode] = useState<'sea' | 'air'>('sea');
  const [calculatedRes, setCalculatedRes] = useState<any>(null);

  // Simple, realistic estimates developer formulation
  const handleEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    const weight = parseFloat(calcWeight) || 0;
    if (weight <= 0) return;

    // Calculate distance scaling factor
    const isSamePort = calcOrigin === calcDest;
    const modifier = isSamePort ? 0 : 1;
    
    // Sailing / flying times
    let transitDays = 12; // Sea freight average MS to RTD
    if (calcMode === 'air') {
      transitDays = 2; // Air freight average
    } else if (calcOrigin === 'SAN' && calcDest === 'SG') {
      transitDays = 24; // Long sea run
    } else if (calcOrigin === 'SG' && calcDest === 'RTD') {
      transitDays = 19;
    }

    // Formula calculation
    const baseRatePerTon = calcMode === 'air' ? 850 : 120; // Air is way more expensive
    const estimatedCost = Math.round(weight * baseRatePerTon * (modifier ? 1.2 : 0) * (calcMode === 'air' ? 1.0 : 0.95));
    
    // Carbon calculations
    const co2PerTon = calcMode === 'air' ? 0.72 : 0.08; // Ocean is far more efficiency
    const estimatedCO2 = (weight * co2PerTon * modifier).toFixed(2);
    
    // Reforestation budget (5 trees per ton of Sea Freight, 15 trees per ton of Air Freight)
    const treesNeeded = Math.round(weight * (calcMode === 'air' ? 15 : 5) * modifier);

    setCalculatedRes({
      cost: estimatedCost,
      co2: estimatedCO2,
      duration: transitDays,
      trees: treesNeeded,
      complianceCode: "C-TPAT Pre-cleared Route"
    });
  };

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Ship':
        return <Ship className="h-5 w-5" />;
      case 'PlaneTakeoff':
        return <Plane className="h-5 w-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="h-5 w-5" />;
      case 'ThermometerSnowflake':
        return <ThermometerSnowflake className="h-5 w-5" />;
      case 'Leaf':
        return <Leaf className="h-5 w-5" />;
      default:
        return <Ship className="h-5 w-5" />;
    }
  };

  const activeServiceObj = SERVICES_DATA.find(s => s.id === selectedService) || SERVICES_DATA[0];

  return (
    <div className="space-y-16 md:space-y-24" id="page-services-layout">
      
      {/* 1. Header Hero Segment */}
      <section className="bg-slate-900 rounded-3xl p-8 md:p-14 text-white relative overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3.5">
          <span className="text-xs uppercase font-mono font-bold text-teal-400 tracking-wider">Our Sourcing Capabilities</span>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight leading-none">Logistics Portfolio</h1>
          <p className="text-slate-300 text-sm font-light leading-relaxed">
            TerraLink coordinates end-to-end maritime, priority air-consolidation, automated clearance, thermal sensory cold-chain layouts, and scope-3 greenhouse metrics.
          </p>
        </div>
      </section>

      {/* 2. Interactive Service Exploration Segment */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Tab Bar */}
        <div className="lg:col-span-4 space-y-2">
          <span className="text-xs uppercase font-mono font-bold tracking-wider text-teal-600 block pl-1">Exhaustive Directory</span>
          {SERVICES_DATA.map((service) => (
            <button
              key={service.id}
              onClick={() => setSelectedService(service.id)}
              className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                selectedService === service.id
                  ? 'bg-white border-teal-200 shadow-md text-slate-800 font-medium scale-[1.01] border-l-4 border-l-teal-500'
                  : 'bg-transparent hover:bg-white border-slate-100/50 text-slate-500 hover:text-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl border ${
                  selectedService === service.id
                    ? 'bg-teal-50 text-teal-600 border-teal-100'
                    : 'bg-slate-50 border-slate-100 text-slate-400'
                }`}>
                  {getServiceIcon(service.iconName)}
                </div>
                <span className="text-xs font-display font-bold md:text-sm tracking-tight">{service.title}</span>
              </div>
              <ArrowRight className={`h-4 w-4 text-slate-400 transition-transform ${selectedService === service.id ? 'translate-x-1 text-teal-500' : ''}`} />
            </button>
          ))}
        </div>

        {/* Right Side Detail Board */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedService}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-xl space-y-6"
            >
              <div>
                <span className="text-[10px] uppercase font-mono font-bold bg-teal-50 text-teal-700 px-2.5 py-1 rounded-full border border-teal-100 pointer-events-none">
                  Sourcing Specifications
                </span>
                <h2 className="font-display font-bold text-slate-900 text-xl md:text-2xl tracking-tight mt-3">
                  {activeServiceObj.title}
                </h2>
                <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed mt-2.5">
                  {activeServiceObj.fullDescription}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-xxs uppercase font-mono font-bold tracking-widest text-slate-400 border-b border-rose-100 pb-1.5">
                  Scope of Standard Operations
                </h4>
                
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {activeServiceObj.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 font-light leading-snug">
                      <span className="h-1.5 w-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" /> Fully Insured maritime / Aviation Bond.
                </div>
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-4 py-2 bg-teal-400 hover:bg-teal-500 text-slate-950 font-bold rounded-xl text-xs cursor-pointer transition shadow shadow-teal-500/10"
                >
                  Request Rate Quote
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </section>

      {/* 3. Interactive Trade lane Estimator Tool */}
      <section className="space-y-8" id="trade-lane-advisory-estimator">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-mono font-bold text-teal-600 tracking-wider">Dynamic Sourcing Math</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2.5xl md:text-3xl tracking-tight leading-none">Trade Lane & Cost Carbon Estimator</h2>
          <p className="text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">Calculate sailing lengths, transit cost budgets, and required re-greening tree seeds based on specific port nodes and volumetric weight attributes.</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl">
          
          {/* User Input Column */}
          <form onSubmit={handleEstimate} className="lg:col-span-5 space-y-5">
            <h3 className="font-display font-bold text-lg text-white tracking-tight flex items-center gap-2">
              <Calculator className="h-5 w-5 text-teal-400" /> Sourcing Configurations
            </h3>

            <div className="space-y-3.5 text-xs">
              {/* Transport Mode Choice */}
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono font-bold uppercase mt-1">Sourcing Mode</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCalcMode('sea')}
                    className={`p-2 rounded-xl border text-center font-semibold cursor-pointer transition ${
                      calcMode === 'sea'
                        ? 'bg-teal-500 text-slate-950 border-teal-500'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-800/80'
                    }`}
                  >
                    Sea Freight
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcMode('air')}
                    className={`p-2 rounded-xl border text-center font-semibold cursor-pointer transition ${
                      calcMode === 'air'
                        ? 'bg-teal-500 text-slate-950 border-teal-500'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-800/80'
                    }`}
                  >
                    Air Cargo
                  </button>
                </div>
              </div>

              {/* Origin Port Select */}
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono font-bold uppercase">Corridor Departure (Origin)</label>
                <select
                  value={calcOrigin}
                  onChange={(e) => setCalcOrigin(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-teal-400"
                >
                  {PORTS_POOL.map(port => (
                    <option key={port.code} value={port.code}>{port.name} ({port.region})</option>
                  ))}
                </select>
              </div>

              {/* Destination select */}
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono font-bold uppercase">Corridor Delivery (Destination)</label>
                <select
                  value={calcDest}
                  onChange={(e) => setCalcDest(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-teal-400"
                >
                  {PORTS_POOL.map(port => (
                    <option key={port.code} value={port.code}>{port.name} ({port.region})</option>
                  ))}
                </select>
              </div>

              {/* Net weight kilograms/ton */}
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono font-bold uppercase">Expected Cargo Weight (Metric Tons)</label>
                <input
                  type="text"
                  value={calcWeight}
                  onChange={(e) => setCalcWeight(e.target.value)}
                  placeholder="e.g. 150"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-teal-400 font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-teal-400 hover:bg-teal-500 text-slate-950 font-bold rounded-xl md:text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Compile Sourcing Plan</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* Estimates Output Canvas */}
          <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 p-6 rounded-2xl h-full flex flex-col justify-between space-y-6">
            
            {calculatedRes ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-5"
              >
                <div className="pb-3 border-b border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-teal-400 tracking-wider uppercase">routing solution ready</span>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/15 font-mono">{calculatedRes.complianceCode}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* cost box */}
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1">
                    <span className="text-[10px] text-slate-450 uppercase font-mono flex items-center gap-1.5">
                      <Coins className="h-3.5 w-3.5 text-amber-400" /> Gross Transit Cost Price (Advisory)
                    </span>
                    <strong className="text-xl md:text-2xl font-display font-extrabold text-white block">
                      ${calculatedRes.cost.toLocaleString()} <span className="text-[10px] font-mono font-normal text-slate-500">USD</span>
                    </strong>
                    <span className="text-[10px] text-slate-500 font-mono block">Excludes harbor local taxes.</span>
                  </div>

                  {/* duration box */}
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1">
                    <span className="text-[10px] text-slate-450 uppercase font-mono flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-sky-400" /> Sailing / Transit Length
                    </span>
                    <strong className="text-xl md:text-2xl font-display font-extrabold text-white block">
                      ~ {calculatedRes.duration} <span className="text-[10px] font-mono font-normal text-slate-500">Days</span>
                    </strong>
                    <span className="text-[10px] text-slate-500 font-mono block">Direct corridor terminal handover.</span>
                  </div>
                </div>

                {/* carbon offsets summary */}
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-2.5">
                  <h4 className="text-[11px] font-mono uppercase font-bold text-teal-400 flex items-center gap-1.5">
                    <Sprout className="h-4 w-4" /> Carbon Neutral Sourcing Offset Ledger
                  </h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    This shipping line generates approximately <strong>{calculatedRes.co2} metric tons</strong> of Scope 3 greenhouse footprint. TerraLink coordinates and guarantees native tree sowing to render this slot 100% neutral.
                  </p>
                  <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 inline-flex items-center gap-3">
                    <span className="text-[10px] text-slate-400 uppercase font-mono">Underwritten Seed Investment:</span>
                    <strong className="text-emerald-400 text-sm font-display font-bold">{calculatedRes.trees} Trees</strong>
                  </div>
                </div>

                <p className="text-[9px] text-slate-500 leading-normal font-mono">
                  *Disclaimer: Calculated estimates represent indicative pricing based on historical fuel benchmarks, bunker adjustments, and freight demand indices. Active final binding rates will be synchronized under strict contractual validation during office review.
                </p>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-3">
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-full text-slate-500">
                  <Info className="h-8 w-8" />
                </div>
                <div className="space-y-1 text-xs">
                  <h4 className="font-semibold text-slate-300 font-display">Estimate Ledger Awaiting Sourcing Parameters</h4>
                  <p className="text-slate-500 font-light max-w-xs leading-relaxed">Configure the departure coordinates and cargo kilograms on the left panel, and click "Compile Sourcing Plan" to simulate logistics estimates.</p>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
