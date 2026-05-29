/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Globe, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { PageId } from '../types';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export default function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('EN');

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'solutions', label: 'Trade Solutions' },
    { id: 'impact', label: 'Social Impact' },
    { id: 'blog', label: 'Insights Blog' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (pageId: PageId) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
  };

  const handleLangChange = (code: string) => {
    setCurrentLang(code);
    setLangOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-50/90 backdrop-blur-md border-b border-slate-150/60" id="global-header-navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 cursor-pointer select-none group"
        >
          <div className="w-9 h-9 bg-linear-to-br from-teal-400 via-teal-500 to-sky-500 rounded-xl flex items-center justify-center text-slate-950 shadow-md group-hover:scale-102 transition-transform duration-300">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12.002 2.005c-5.523 0-10 4.477-10 10s4.477 10 10 10 10-4.477 10-10-4.477-10-10-10zm-2.002 15h-2v-5h2v5zm4 0h-2v-8h4v8h-2z" />
            </svg>
          </div>
          <div>
            <span className="font-display font-black text-[#020617] text-lg tracking-wider leading-none block">TERRALINK</span>
            <span className="text-[9px] text-slate-400 font-mono tracking-widest uppercase block mt-0.5 font-bold">Trade & Impact</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5 font-sans">
          {navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-250 relative ${
                  isActive 
                    ? 'text-teal-700 bg-white/80 border border-teal-100 shadow-xs' 
                    : 'text-slate-500 hover:text-slate-950 hover:bg-white/40 border border-transparent'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop Right side settings */}
        <div className="hidden lg:flex items-center gap-4">
          
          {/* Mock Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="px-3 py-2 bg-white hover:bg-slate-100 border border-slate-200/60 rounded-xl text-[10px] font-mono font-bold text-slate-600 transition flex items-center gap-1.5 cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{currentLang}</span>
            </button>
            
            {langOpen && (
              <div className="absolute right-0 mt-2 bg-white border border-slate-150 rounded-xl py-1.5 w-24 shadow-xl z-20 text-xs font-mono">
                {['EN', 'ES', 'FR', 'ZH'].map(lang => (
                  <button
                    key={lang}
                    onClick={() => handleLangChange(lang)}
                    className="w-full text-left px-3 py-1.5 hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition"
                  >
                    {lang === 'EN' ? 'English' : lang === 'ES' ? 'Español' : lang === 'FR' ? 'Français' : '中文'}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => handleNavClick('contact')}
            className="px-4.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition-all cursor-pointer flex items-center gap-1.5 shadow"
          >
            <span>Inquiry Portal</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile Navigation Trigger Button */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Panel Drawer */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="lg:hidden border-t border-slate-150 bg-white px-4 py-4 space-y-3 shadow-xl"
        >
          {navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold cursor-pointer transition ${
                  isActive 
                    ? 'bg-teal-50 text-teal-850 border border-teal-100 font-bold' 
                    : 'text-slate-505 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          
          <div className="pt-3.5 border-t border-slate-100 flex flex-col gap-3">
            <button
              onClick={() => handleLangChange(currentLang === 'EN' ? 'ZH' : 'EN')}
              className="text-xs font-mono text-slate-500 px-4 py-2 hover:bg-slate-50 rounded-xl flex items-center gap-2 cursor-pointer"
            >
              <Globe className="h-4 w-4" /> Toggle Language ({currentLang})
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full text-center py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Launch Trade Inquiry</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}

    </header>
  );
}
