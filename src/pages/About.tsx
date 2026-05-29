/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Target, Compass, Sparkles, CheckSquare, Award, ArrowRight, ShieldAlert } from 'lucide-react';
import { COMP_INFO, TEAM_DATA } from '../data';
import CSRTimeline from '../components/CSRTimeline';
import { PageId } from '../types';

interface AboutProps {
  onNavigate: (page: PageId) => void;
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <div className="space-y-16 md:space-y-24" id="page-about-layout">
      
      {/* 1. Page Header Hero Banner */}
      <section className="bg-slate-900 rounded-3xl p-8 md:p-14 text-white relative overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3.5">
          <span className="text-xs uppercase font-mono font-bold text-teal-400 tracking-wider">Corporate Narrative</span>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight leading-none">Who We Represent</h1>
          <p className="text-slate-300 text-sm font-light leading-relaxed">
            TerraLink Holdings coordinates the international flow of agriculture and sustainable manufacturing materials with a singular framework: combining absolute regulatory speed with local stewardship.
          </p>
        </div>
      </section>

      {/* 2. Mission & Vision Values */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8" id="corporate-values-mission">
        {/* Value Box 1 */}
        <div className="bg-white border border-slate-100 p-6 md:p-8 rounded-3xl shadow-xs space-y-4">
          <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center border border-teal-100/50">
            <Target className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <h3 className="font-display font-bold text-slate-900 text-lg md:text-xl tracking-tight">Our Sourcing Creed</h3>
            <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
              We pledge to dismantle legacy middlemen loops which drain agriculture earnings from originating farmers. Together, we underwrite zero-interest technical grants, pay direct premiums of 12% above standard indices, and secure crop lanes utilizing state-inspected temperature monitoring.
            </p>
          </div>
        </div>

        {/* Value Box 2 */}
        <div className="bg-white border border-slate-100 p-6 md:p-8 rounded-3xl shadow-xs space-y-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100/50">
            <Compass className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <h3 className="font-display font-bold text-slate-900 text-lg md:text-xl tracking-tight">Ecosystem Transparency</h3>
            <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
              We operate under the assumption that logistics must not degrade the soil or the local atmosphere. By enforcing native reforestation, backing slow-steaming maritime programs, and ensuring digital carbon-neutral verification protocols, we are creating carbon-negative trade lines.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Corporate Timeline Achievements Milestone Component integrated seamlessly */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-mono font-bold text-teal-605 tracking-wider">Historical Progression</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2xl md:text-3.5xl tracking-tight">The Growth of Impact</h2>
        </div>
        <CSRTimeline />
      </section>

      {/* 4. Verified Corporate Certifications Slider Bar */}
      <section className="space-y-8" id="corporate-certifications-board">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-mono font-bold text-teal-600 tracking-wider">Independent Accreditations</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2.5xl md:text-3.5xl tracking-tight">Audited Compliance Frameworks</h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">We maintain authorized, binding licensing from leading regulatory trade bodies to guarantee cargo velocity.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMP_INFO.certifications.map((cert, idx) => (
            <div key={idx} className="bg-white border border-slate-150 p-5 rounded-2xl flex flex-col justify-between hover:shadow-md transition">
              <div className="space-y-3">
                <div className="p-2 bg-gradient-to-br from-teal-50 to-emerald-50 text-teal-600 rounded-xl inline-block border border-teal-100/30">
                  <Award className="h-4.5 w-4.5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-slate-800 text-xs md:text-sm tracking-tight">{cert.name}</h4>
                  <p className="text-[11px] text-slate-500 leading-normal font-light">{cert.desc}</p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold text-teal-600 mt-4 block uppercase tracking-wider">Status: Active</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Executive Boardroom / Leadership Team */}
      <section className="space-y-8" id="corporate-leadership-board">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-mono font-bold text-teal-600 tracking-wider">Sourcing Governance</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2.5xl md:text-3xl tracking-tight">Our Sourcing Directors</h2>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">Vetted veterans of shipping compliance and international environmental stewardship.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM_DATA.map((member) => (
            <div key={member.id} className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col h-full group">
              <div className="h-[220px] bg-slate-100 overflow-hidden relative">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-teal-400 font-mono font-bold uppercase tracking-wider">INSIDER PORTFOLIO</span>
                </div>
              </div>
              
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-slate-900 text-base">{member.name}</h3>
                  <p className="text-[11px] text-teal-600 font-bold font-mono uppercase tracking-wider">{member.role}</p>
                  <p className="text-xs font-light text-slate-500 leading-relaxed pt-1.5">{member.bio}</p>
                </div>
                
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-mono">Singapore Boardroom</span>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-slate-400 hover:text-slate-800 font-medium hover:underline"
                  >
                    LinkedIn Profile ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Segment back to Contact Form */}
      <section className="bg-slate-950 text-white rounded-3xl p-8 md:p-12 text-center space-y-4 border border-slate-900 relative">
        <div className="max-w-md mx-auto space-y-2">
          <span className="text-xs uppercase font-mono font-bold text-teal-400">Launch Container Logistics</span>
          <h2 className="font-display font-bold text-2xl tracking-tight">Need Scope-3 Reforestation Estimates?</h2>
          <p className="text-xs text-slate-400 font-light">Contact our trade advisory directly to map geographical sourcing coordinates and compute carbon neutral slots.</p>
        </div>
        <button
          onClick={() => onNavigate('contact')}
          className="px-5 py-2.5 bg-teal-400 hover:bg-teal-500 transition text-slate-950 text-xs font-bold rounded-xl cursor-pointer"
        >
          Begin Sourcing Request
        </button>
      </section>

    </div>
  );
}
