/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Ship, Leaf, Network, Globe, MessageSquareCode, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 mt-20 border-t border-slate-900 font-sans" id="global-corporate-footer">
      
      {/* Upper footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Col 1 Brand Description */}
        <div className="md:col-span-4 space-y-4">
          <div 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <div className="w-9 h-9 bg-linear-to-br from-teal-400 to-sky-500 rounded-xl flex items-center justify-center text-slate-950">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12.002 2.005c-5.523 0-10 4.477-10 10s4.477 10 10 10 10-4.477 10-10-4.477-10-10-10zm-2.002 15h-2v-5h2v5zm4 0h-2v-8h4v8h-2z" />
              </svg>
            </div>
            <div>
              <span className="font-display font-black text-white text-base tracking-wider leading-none block">TERRALINK</span>
              <span className="text-[8px] text-slate-500 font-mono tracking-widest uppercase block mt-0.5">Global Trade & Impact</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed font-light">
            TerraLink Holdings underwrites multi-national ship and air logistics lanes, offering seamless cross-border customs brokerage unified with carbon-negative equatorial reforestation projects.
          </p>
          <div className="flex items-center gap-2 text-[10px] text-slate-600 font-mono">
            <ShieldCheck className="w-4 h-4 text-teal-500" /> Authorized C-TPAT Secure Operative
          </div>
        </div>

        {/* Col 2 Quick Pages Links */}
        <div className="md:col-span-2 space-y-3.5">
          <h4 className="text-xxs uppercase font-mono font-bold tracking-widest text-[#f0fbd9]">Company Links</h4>
          <ul className="space-y-2 text-xs font-light">
            <li>
              <button onClick={() => onNavigate('home')} className="hover:text-white transition cursor-pointer">
                Home General
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('about')} className="hover:text-white transition cursor-pointer">
                About Our Desk
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('services')} className="hover:text-white transition cursor-pointer">
                Sourcing Services
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('solutions')} className="hover:text-white transition cursor-pointer">
                Sourcing Pipelines
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3 Sg origin details */}
        <div className="md:col-span-3 space-y-3.5">
          <h4 className="text-xxs uppercase font-mono font-bold tracking-widest text-teal-400">Singapore APAC HQ</h4>
          <div className="space-y-2 text-xs text-slate-500 font-light">
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-slate-600 flex-shrink-0 mt-0.5" />
              <span>79 Anson Road, #12-04, Singapore 079906</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-slate-600" />
              <span>+65 6832 9400</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-slate-600" />
              <span>apac-trade@terralink.com</span>
            </div>
          </div>
        </div>

        {/* Col 4 Rotterdam details */}
        <div className="md:col-span-3 space-y-3.5">
          <h4 className="text-xxs uppercase font-mono font-bold tracking-widest text-emerald-400">Rotterdam European Hub</h4>
          <div className="space-y-2 text-xs text-slate-500 font-light">
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-slate-600 flex-shrink-0 mt-0.5" />
              <span>Albert Plesmanweg 61, 3088 GB Rotterdam, Netherlands</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-slate-600" />
              <span>+31 10 494 2200</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-slate-600" />
              <span>eu-logistics@terralink.com</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom copyright line bar */}
      <div className="border-t border-slate-900 bg-slate-950 py-6 px-4 sm:px-6 lg:px-8 text-xxs md:text-xs font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-slate-600">
          <div>
            <span>© {currentYear} TerraLink Holdings Pte. Ltd. All rights reserved globally.</span>
          </div>
          
          <div className="flex flex-wrap gap-4 text-[10px] items-center">
            <span>ISO 14064 Compliance</span>
            <span className="h-1.5 w-1.5 bg-slate-800 rounded-full" />
            <span>C-TPAT Secure operator</span>
            <span className="h-1.5 w-1.5 bg-slate-800 rounded-full" />
            <span>FairTrade International Registered Partner</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
