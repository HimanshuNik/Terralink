/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Solutions from './pages/Solutions';
import SocialImpact from './pages/SocialImpact';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');

  // Smooth scroll-to-top reset on page switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  // Dynamic Routing Switcher Port
  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home onNavigate={setActivePage} />;
      case 'about':
        return <About onNavigate={setActivePage} />;
      case 'services':
        return <Services onNavigate={setActivePage} />;
      case 'solutions':
        return <Solutions onNavigate={setActivePage} />;
      case 'impact':
        return <SocialImpact onNavigate={setActivePage} />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between" id="terralink-global-applet-root">
      
      {/* 1. Sticky Navigation Header */}
      <Header activePage={activePage} onNavigate={setActivePage} />

      {/* 2. Main Page Container with Entrance Animations */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full select-text selection:bg-teal-100 selection:text-teal-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full"
            id={`terralink-router-view-${activePage}`}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Global Multi-column Footer */}
      <Footer onNavigate={setActivePage} />

    </div>
  );
}

