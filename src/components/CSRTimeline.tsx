/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Award, Compass, Star, GraduationCap, ChevronRight, HelpCircle } from 'lucide-react';
import { IMPACT_INITIATIVES } from '../data';

export default function CSRTimeline() {
  const [activeYear, setActiveYear] = useState<number>(2015);

  const sortedInitiatives = [...IMPACT_INITIATIVES].sort((a, b) => a.timelineYear - b.timelineYear);
  const activeProject = sortedInitiatives.find(p => p.timelineYear === activeYear) || sortedInitiatives[0];

  const getIcon = (category: string) => {
    switch (category) {
      case 'Environment':
        return <Leaf className="h-4.5 w-4.5 text-emerald-500" />;
      case 'Community':
        return <Compass className="h-4.5 w-4.5 text-sky-500" />;
      case 'Fair Trade':
        return <Award className="h-4.5 w-4.5 text-amber-500" />;
      case 'Education':
        return <GraduationCap className="h-4.5 w-4.5 text-purple-500" />;
      default:
        return <Star className="h-4.5 w-4.5 text-teal-400" />;
    }
  };

  return (
    <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8" id="csr-timeline-module">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200/80 gap-4">
        <div>
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-teal-600">Company Timeline</span>
          <h3 className="font-display font-bold text-slate-800 text-xl tracking-tight">Decade of Sustainable Direct Sourcing</h3>
        </div>
        
        {/* Year Buttons Row */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 custom-scrollbar">
          {sortedInitiatives.map(ini => (
            <button
              key={ini.id}
              onClick={() => setActiveYear(ini.timelineYear)}
              className={`px-4 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                activeYear === ini.timelineYear
                  ? 'bg-slate-800 text-white shadow-md'
                  : 'bg-white text-slate-400 hover:text-slate-800 border border-slate-100'
              }`}
            >
              {ini.timelineYear}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-center">
        {/* Year graphic bubble indicator */}
        <div className="lg:col-span-3 text-center lg:text-left">
          <motion.div
            key={activeYear}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-block relative"
          >
            <span className="font-display font-extrabold text-[#020617] text-7xl md:text-8xl tracking-tighter block leading-none select-none">
              {activeYear}
            </span>
            <div className={`mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
              activeProject.category === 'Environment'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                : activeProject.category === 'Community'
                ? 'bg-sky-50 text-sky-700 border border-sky-100'
                : activeProject.category === 'Fair Trade'
                ? 'bg-amber-50 text-amber-700 border border-amber-100'
                : 'bg-purple-50 text-purple-700 border border-purple-100'
            }`}>
              {getIcon(activeProject.category)}
              {activeProject.category}
            </div>
          </motion.div>
        </div>

        {/* Milestone Detail Card */}
        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeYear}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              {/* Image Column */}
              <div className="md:col-span-4 h-[140px] md:h-full rounded-xl overflow-hidden shadow-inner relative group bg-slate-100">
                <img
                  src={activeProject.imageUrl}
                  alt={activeProject.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 to-transparent pointer-events-none" />
              </div>

              {/* Text Specs Column */}
              <div className="md:col-span-8 space-y-3">
                <h4 className="font-display font-bold text-slate-800 text-lg md:text-xl tracking-tight leading-snug">
                  {activeProject.title}
                </h4>
                
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  {activeProject.fullDescription}
                </p>

                {/* Micro Metric Block */}
                <div className="bg-slate-50/80 px-4 py-2 text-left rounded-xl inline-flex items-center gap-3.5 border border-slate-100">
                  <div className="h-1.5 w-1.5 bg-teal-500 rounded-full animate-ping" />
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono block uppercase tracking-wider">{activeProject.stats.label}</span>
                    <strong className="text-sm font-display font-bold text-slate-800 tracking-tight">{activeProject.stats.value}</strong>
                  </div>
                </div>

                {/* Timeline Next Indicator Hint */}
                <div className="pt-2 flex items-center gap-1.5">
                  <span className="text-[10px] text-slate-400 font-mono">Status:</span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-md font-mono font-bold">Mature & Maintained</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
