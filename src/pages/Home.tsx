/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Ship, Plane, Leaf, Network, ShieldCheck, ArrowRight, Quote, Globe, MapPin, Wheat, Milestone, Award, CheckCircle } from 'lucide-react';
import { PageId } from '../types';
import { COMP_INFO, SERVICES_DATA, INDUSTRIES_SERVED, TESTIMONIALS_DATA } from '../data';
import InteractiveMap from '../components/InteractiveMap';

interface HomeProps {
  onNavigate: (page: PageId) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const heroRef = useRef<HTMLElement>(null);
  
  // Real-time scrolling parallax calculation using target and offset boundaries
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  // Calculate smooth shifting offset to produce the beautiful slow parallax movement
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);

  // Take first 3 services for Home overview
  const prominentServices = SERVICES_DATA.slice(0, 3);
  const coreTestimonial = TESTIMONIALS_DATA[0];

  return (
    <div className="space-y-16 md:space-y-24" id="page-home-layout">
      
      {/* 1. Hero Banner Segment */}
      <section 
        ref={heroRef}
        className="relative min-h-[580px] md:min-h-[640px] flex items-center justify-center rounded-3xl overflow-hidden shadow-2xl bg-slate-950 border border-slate-900 mt-2 px-6"
      >
        {/* Dynamic Abstract Overlay background with fade-in and subtle parallax movement */}
        <motion.div
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 0.3, scale: 1.05 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          style={{ y, backgroundImage: `url('https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1920&q=80')` }}
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay select-none pointer-events-none filter brightness-50 contrast-125 origin-center"
        />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-slate-950/60 to-slate-950 pointer-events-none" />

        <div className="relative z-10 w-full max-w-5xl text-center space-y-6 md:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-slate-900/90 backdrop-blur px-3.5 py-1.5 rounded-full border border-slate-800 text-[11px] font-mono font-bold uppercase tracking-wider text-teal-400 select-none shadow-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-ping" />
            Empowering Trade Lanes • Carbon Neutral Guarantee
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-extrabold text-white text-3xl sm:text-5xl md:text-6xl tracking-tight leading-[1.05]"
          >
            Sustainable Logistics For A{' '}
            <span className="text-linear bg-linear-to-r from-teal-400 via-emerald-400 to-sky-400 bg-clip-text text-transparent">
              Connected Planet
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed"
          >
            {COMP_INFO.shortDesc} Seamless customs compliance, precision cold-chain operations, and direct smallholder agricultural trade underwritten by real-world carbon reforestation offsets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3.5 justify-center max-w-md mx-auto"
          >
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 bg-teal-400 hover:bg-teal-500 text-slate-950 font-bold rounded-xl text-sm transition-all duration-300 cursor-pointer shadow-lg shadow-teal-500/10 hover:shadow-teal-500/20 active:scale-98 inline-flex items-center justify-center gap-2"
            >
              Consult Cargo Rates
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="px-6 py-3 bg-slate-900/80 hover:bg-slate-900 text-slate-300 font-semibold rounded-xl text-sm transition-all duration-200 border border-slate-800 cursor-pointer hover:border-slate-700 hover:text-white"
            >
              Explore Sourcing Lines
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. Trust Metrics / Quick Stats Banner */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2" id="commercial-trust-metrics">
        {[
          { label: 'Ecosystem Trees Sown', val: '1.24+ Million', desc: 'Sovereign Reforestation', color: 'border-emerald-500' },
          { label: 'Annual Tonnage Shipped', val: '450,000 MT', desc: 'Dry Crops & Modules', color: 'border-teal-500' },
          { label: 'Secured Global Hubs', val: '18 Locations', desc: 'Direct Bonded Facilities', color: 'border-sky-500' },
          { label: 'Cooperative Retainers', val: '$4.5M USD', desc: 'Premium Farming Grids', color: 'border-amber-400' }
        ].map((m, idx) => (
          <div key={idx} className={`bg-white border-l-4 ${m.color} p-5 rounded-2xl shadow-xs hover:shadow-md transition-shadow`}>
            <span className="text-[10px] text-slate-400 font-mono block uppercase tracking-wider">{m.label}</span>
            <span className="text-xl md:text-2xl font-display font-extrabold text-slate-850 block leading-tight mt-1">{m.val}</span>
            <span className="text-[11px] text-slate-500 block font-light mt-0.5">{m.desc}</span>
          </div>
        ))}
      </section>

      {/* 3. Company Overview Sec */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs uppercase font-mono font-bold text-teal-600 tracking-wider">Corporate Narrative</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2xl md:text-3.5xl tracking-tight leading-snug">
            Sourcing Direct, Eliminating Middlemen Risk
          </h2>
          <p className="text-sm text-slate-500 font-light leading-relaxed">
            TerraLink Holdings represents a critical evolution in commodity trade. Founded in 2014, we coordinate maritime, regional rail, and local cold-storage lanes directly linking producer partnerships to international consumer markets.
          </p>
          <p className="text-sm text-slate-500 font-light leading-relaxed">
            By bypass-structuring intermediate logistics agents, we pay direct crop premiums to family farmers in Brazil, Kenya, and Indonesia while protecting global corporate deliveries from customs cargo holds through strict, pre-cleared legal filings (C-TPAT Tier 3).
          </p>
          <div className="pt-2 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-600 bg-teal-50 border border-teal-100/50 px-2.5 py-1 rounded-lg">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" /> Authorized Safe-Lane Operator
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-600 bg-emerald-50 border border-emerald-100/50 px-2.5 py-1 rounded-lg">
              <Leaf className="w-3.5 h-3.5 text-emerald-600" /> Carbon Offset Underwriter
            </span>
          </div>
        </div>

        {/* Double Creative Image Block */}
        <div className="lg:col-span-7 grid grid-cols-12 gap-4 h-[300px] sm:h-[350px]">
          <div className="col-span-7 rounded-2xl overflow-hidden shadow-lg h-full relative">
            <img
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=650&q=80"
              alt="Cargo ship docking"
              className="w-full h-full object-cover select-none pointer-events-none"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-900/30 to-transparent" />
          </div>
          <div className="col-span-5 flex flex-col gap-4 h-full">
            <div className="h-[45%] rounded-2xl overflow-hidden shadow-md relative">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80"
                alt="Logistic stacks"
                className="w-full h-full object-cover select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="h-[55%] rounded-2xl overflow-hidden shadow-md relative bg-teal-600 p-5 flex flex-col justify-between text-white">
              <QuotesIcon />
              <p className="text-xs font-light leading-snug">"Through direct cooperation, we ensure premium quality beans coupled with true social equity."</p>
              <span className="text-[10px] uppercase tracking-wider font-mono opacity-80">— Elena Rostova</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Import & Export Solutions Teaser */}
      <section className="space-y-8" id="trade-services-teaser">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-mono font-bold text-teal-600 tracking-wider">Global Sourcing Portfolios</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2.5xl md:text-3.5xl tracking-tight">Our Core Trade Operations</h2>
          <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed">We underwrite high-volume container clearances across marine and express pathways, with active temperature stability and zero conflict raw materials.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {prominentServices.map(service => (
            <div key={service.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between hover:shadow-lg transition-all border-b-4 hover:border-b-teal-400 group">
              <div className="space-y-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100 text-teal-600 group-hover:bg-teal-50 group-hover:text-teal-700 transition">
                  <DynamicIcon selector={service.iconName} />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-slate-800 tracking-tight text-lg">{service.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">{service.shortDescription}</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('services')}
                className="mt-6 inline-flex items-center gap-1.5 text-xs text-teal-600 font-semibold group-hover:text-teal-700 hover:underline cursor-pointer"
              >
                Inspect Portfolio <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Industries Served Bento Section */}
      <section className="space-y-8" id="industries-served-bento">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-mono font-bold text-teal-600 tracking-wider">Strategic Business Verticals</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2.5xl md:text-3.5xl tracking-tight">Industries We Integrate</h2>
          <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed">Providing customized compliance and supply lines to enterprise sectors navigating modern resource shifts.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES_SERVED.map((ind, idx) => (
            <div 
              key={ind.id} 
              className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs hover:shadow-lg hover:bg-slate-50/50 transition-all cursor-pointer flex items-start gap-4"
              onClick={() => onNavigate('solutions')}
            >
              <div className="p-2.5 bg-teal-50 text-teal-600 rounded-xl flex-shrink-0">
                <DynamicIcon selector={ind.iconName} />
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-semibold text-slate-800 text-sm tracking-tight">{ind.title}</h4>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed font-light">{ind.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Global Transit Map Section */}
      <section className="space-y-8" id="global-control-map-spotlight">
        <div className="space-y-2 text-center">
          <span className="text-xs uppercase font-mono font-bold text-teal-600 tracking-wider">Live Sourcing Infrastructure</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2.5xl md:text-3.5xl tracking-tight">Active Marine & Air Corridors</h2>
          <p className="text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">TerraLink operates critical hubs with C-TPAT credentials. Click our map tracks to preview standard emission offset calculations and transit ledgers.</p>
        </div>

        {/* Dynamic Global Dashboard Map Component embedded seamlessly */}
        <InteractiveMap />
      </section>

      {/* 7. Corporate Testimonial spotlight */}
      <section className="bg-slate-900 rounded-3xl p-6 md:p-10 border border-slate-800 text-white relative overflow-hidden flex flex-col md:flex-row items-center gap-8 shadow-xl" id="testimonials-spotlight">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-teal-500/5 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="md:w-1/3 flex-shrink-0 text-center md:text-left space-y-3">
          <div className="p-3 bg-slate-800 rounded-2xl inline-block border border-slate-700 text-teal-400">
            <Quote className="h-6 w-6" />
          </div>
          <h3 className="font-display font-bold text-xl md:text-2xl leading-none">Trust From Global Operations</h3>
          <p className="text-xs text-slate-400">See how raw material directors and farmer cooperative presidents collaborate with TerraLink.</p>
          <button 
            onClick={() => onNavigate('about')}
            className="text-xs text-teal-400 hover:text-teal-300 font-semibold inline-flex items-center gap-1 hover:underline pt-2 cursor-pointer"
          >
            Read Executive Bio's <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="md:w-2/3 space-y-4 bg-slate-950/80 p-6 rounded-2xl border border-slate-800/80">
          <p className="text-xs font-light text-slate-300 italic leading-relaxed">
            "{coreTestimonial.content}"
          </p>
          
          <div className="flex items-center gap-3.5 pt-2">
            <img
              src={coreTestimonial.avatarUrl}
              alt={coreTestimonial.name}
              className="w-10 h-10 rounded-full border border-teal-500/40 object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="text-xs font-semibold block text-white font-display">{coreTestimonial.name}</span>
              <span className="text-[10px] text-slate-400 block font-mono">
                {coreTestimonial.role} — <span className="text-teal-400 font-medium">{coreTestimonial.company}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA SECTION */}
      <section className="bg-linear-to-r from-teal-50 via-teal-100/40 to-sky-50 rounded-3xl p-8 md:p-12 border border-teal-100 text-center space-y-5 shadow-inner" id="corporate-cta-lane">
        <div className="max-w-xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono font-bold text-teal-650 tracking-wider">Enterprise Sourcing Clearance</span>
          <h2 className="font-display font-extrabold text-slate-900 text-2.5xl md:text-3.5xl tracking-tight leading-none">Optimized Pricing Is Just A Click Away</h2>
          <p className="text-xs text-slate-500 md:text-sm leading-relaxed font-light">
            Enter your custom ports of call, commodity values, and weight measurements into our secure digital ledger to receive an initial slot estimation and scope 3 compliance projection.
          </p>
        </div>

        <button
          onClick={() => onNavigate('contact')}
          className="px-6 py-3 bg-teal-400 hover:bg-teal-500 hover:shadow-lg transition-all text-slate-950 font-bold rounded-xl text-xs md:text-sm cursor-pointer shadow-md inline-flex items-center gap-1.5"
        >
          Access Trade Inquiry System <ArrowRight className="h-4 w-4" />
        </button>
      </section>

    </div>
  );
}

// Sub-components
function QuotesIcon() {
  return (
    <svg className="h-6 w-6 text-teal-300 opacity-80" fill="currentColor" viewBox="0 0 24 24">
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
  );
}

export function DynamicIcon({ selector }: { selector: string }) {
  const componentsList: Record<string, any> = {
    Ship,
    Plane: Plane,
    PlaneTakeoff: Plane,
    ShieldCheck,
    ThermometerSnowflake: Ship, // Fallback if custom icon
    Leaf,
    Sprout: Leaf,
    Sun: Globe,
    Biohazard: ShieldCheck,
    Cpu: Network,
    ShoppingBag: Ship,
    BatteryCharging: Network,
    Wheat,
    Milestone,
    Award
  };

  const IconComp = componentsList[selector] || Ship;
  return <IconComp className="h-5 w-5" />;
}
