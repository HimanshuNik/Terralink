/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ship, Plane, Navigation, Globe, Waves, Layers } from 'lucide-react';
import { GLOBAL_HUBS_PINS, OFFICE_LOCATIONS } from '../data';

interface RouteItem {
  id: string;
  from: string;
  to: string;
  fromCoords: { x: number; y: number };
  toCoords: { x: number; y: number };
  status: 'In Transit' | 'Clearing Customs' | 'Loading' | 'Discharging';
  commodity: string;
  voyage: string;
  vessel: string;
  emissionsOffset: string;
}

const SAMPLE_ROUTES: RouteItem[] = [
  {
    id: 'lane-1',
    from: 'Mombasa Agri Origin',
    to: 'Rotterdam Logistics Port',
    fromCoords: { x: 58, y: 59 },
    toCoords: { x: 49, y: 34 },
    status: 'In Transit',
    commodity: 'Premium Organic Coffee Beans',
    voyage: 'TL-MAR-2605',
    vessel: 'M/V Terra Solis',
    emissionsOffset: '34.2 Tons CO2 (100% Offset)'
  },
  {
    id: 'lane-2',
    from: 'Singapore Gateway',
    to: 'New York Trade Tower',
    fromCoords: { x: 74, y: 58 },
    toCoords: { x: 26, y: 39 },
    status: 'In Transit',
    commodity: 'Critical Solar Control Semiconductor Arrays',
    voyage: 'TL-AIR-1090',
    vessel: 'Boeing 777F AirSovereign',
    emissionsOffset: '84.8 Tons CO2 (100% Offset via Biofuel)'
  },
  {
    id: 'lane-3',
    from: 'Santos Agri Hub',
    to: 'Singapore Gateway',
    fromCoords: { x: 34, y: 72 },
    toCoords: { x: 74, y: 58 },
    status: 'Loading',
    commodity: 'FairTrade Cocoa Butter Extract',
    voyage: 'TL-MAR-4491',
    vessel: 'M/V Eco Mariner',
    emissionsOffset: '28.9 Tons CO2 (Underwriting 145 Trees)'
  },
  {
    id: 'lane-4',
    from: 'Valparaíso Agri Origin',
    to: 'New York Trade Tower',
    fromCoords: { x: 29, y: 76 },
    toCoords: { x: 26, y: 39 },
    status: 'Clearing Customs',
    commodity: 'Organic Superfood Quinoa Clusters',
    voyage: 'TL-MAR-0824',
    vessel: 'M/V Andes Breeze',
    emissionsOffset: '12.4 Tons CO2 (100% Offset)'
  }
];

export default function InteractiveMap() {
  const [selectedHub, setSelectedHub] = useState<string | null>("Singapore Gateway");
  const [activeRouteId, setActiveRouteId] = useState<string>('lane-1');
  const [telemetryTicks, setTelemetryTicks] = useState<number>(0);
  const [simulatedContainers, setSimulatedContainers] = useState<{ id: string; msg: string; type: string }[]>([]);

  // Periodically insert telemetry logs for a professional control-room experience
  useEffect(() => {
    const messages = [
      { msg: 'Vessel M/V Terra Solis reported slow-steaming speed 14.2 knots near Gulf of Aden.', type: 'info' },
      { msg: 'FDA pre-clearance automatically approved for Batch CO-9080 (Mombasa Coffee).', type: 'success' },
      { msg: 'ISO Scope 3 Greenhouse assertion completed for Air Lane TL-AIR-1090.', type: 'eco' },
      { msg: 'Phytosanitary inspection passes at Singapore Customs Hub 4.', type: 'success' },
      { msg: 'Contract underwritten: Additional 2,400 trees allocated to Borneo reforestation project.', type: 'eco' },
      { msg: 'Ocean thermal sensor indicates stable +4.2°C inside refrigerated container TL-REEF-889.', type: 'info' }
    ];

    const interval = setInterval(() => {
      setTelemetryTicks(t => t + 1);
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      setSimulatedContainers(prev => [
        { id: Math.random().toString(), msg: randomMsg.msg, type: randomMsg.type },
        ...prev.slice(0, 4)
      ]);
    }, 4500);

    // Initial fill
    setSimulatedContainers([
      { msg: 'Singapore custom bonded facility automated entry scan completed successfully.', type: 'success' },
      { msg: 'M/V Eco Mariner departs Port of Santos loading 420 Metric Tons of organic cocoa.', type: 'info' },
      { msg: 'Mombasa port vocational trainee team completes air-cargo classification cohort.', type: 'eco' }
    ]);

    return () => clearInterval(interval);
  }, []);

  const activeRoute = SAMPLE_ROUTES.find(r => r.id === activeRouteId) || SAMPLE_ROUTES[0];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl" id="global-presence-dashboard">
      {/* Dashboard Top Header */}
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
            <h3 className="font-display font-semibold text-white tracking-wide text-sm uppercase">Global Transit Telemetry Controls</h3>
          </div>
          <p className="text-xs text-slate-400">Interactive tracking, trade route simulation, and eco-offset ledgers.</p>
        </div>
        
        {/* Route Selectors */}
        <div className="flex flex-wrap gap-2">
          {SAMPLE_ROUTES.map(route => (
            <button
              key={route.id}
              onClick={() => setActiveRouteId(route.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all duration-200 flex items-center gap-1.5 ${
                activeRouteId === route.id
                  ? 'bg-teal-500 text-slate-950 font-semibold shadow-md shadow-teal-500/10'
                  : 'bg-slate-800/70 hover:bg-slate-800 text-slate-300'
              }`}
            >
              {route.id === 'lane-2' ? <Plane className="h-3 w-3" /> : <Ship className="h-3 w-3" />}
              {route.id === 'lane-2' ? 'Air Route' : 'Ocean Route'} ({route.id.toUpperCase()})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Map Canvas Visualizer */}
        <div className="lg:col-span-8 p-6 relative bg-slate-950/45 min-h-[350px] md:min-h-[480px] flex flex-col justify-between">
          
          {/* Legend and Overlay Info */}
          <div className="absolute top-4 left-4 z-10 bg-slate-900/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-slate-800 text-xs text-slate-300 pointer-events-none max-w-xs shadow-xl space-y-2">
            <div className="flex items-center gap-2 pb-1.5 border-b border-slate-800">
              <Globe className="h-4.5 w-4.5 text-teal-400" />
              <span className="font-semibold text-teal-500 font-display">Active Lane Visualizer</span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              <span className="block font-bold text-white mb-0.5">{activeRoute.voyage} / {activeRoute.vessel}</span>
              Commodity: {activeRoute.commodity}
            </p>
            <div className="flex items-center gap-1.5 pt-1 text-[10px] text-teal-400/95">
              <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-ping" />
              <span>Eco Benefit: {activeRoute.emissionsOffset}</span>
            </div>
          </div>

          <div className="absolute top-4 right-4 z-10 bg-slate-900/95 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-800 text-[10px] text-slate-400">
            <div className="flex items-center gap-2">
              <strong className="text-white">Pin Categories:</strong>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-teal-400" />HQ</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400" />Sourcing</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400" />Logistics</span>
            </div>
          </div>

          {/* Map Area */}
          <div className="w-full h-full relative my-auto flex items-center justify-center">
            {/* Conceptual High-tech Grid Map SVG */}
            <svg viewBox="0 0 100 100" className="w-full h-full max-h-[400px] select-none scale-105 opacity-85">
              {/* Grid backdrop */}
              <defs>
                <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
                  <path d="M 4 0 L 0 0 0 4" fill="none" stroke="rgba(51, 65, 85, 0.15)" strokeWidth="0.5" />
                </pattern>
                {/* Glow filter */}
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="1.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* Ocean currents SVG abstract path lines */}
              <path d="M 10 50 Q 30 45 50 50 T 90 50" fill="none" stroke="rgba(13, 148, 136, 0.04)" strokeWidth="1" strokeDasharray="5 5" />
              <path d="M 15 65 Q 40 60 65 65 T 95 65" fill="none" stroke="rgba(13, 148, 136, 0.03)" strokeWidth="1.5" />
              <path d="M 5 35 Q 35 30 65 35 T 95 35" fill="none" stroke="rgba(13, 148, 136, 0.03)" strokeWidth="0.8" />

              {/* Simplified global land outlines for premium minimal visual aesthetic */}
              {/* North America */}
              <path d="M 12 25 Q 22 23 28 35 T 25 50 Q 20 53 15 45 Z" fill="rgba(30, 41, 59, 0.25)" stroke="rgba(71, 85, 105, 0.2)" strokeWidth="0.4" />
              {/* South America */}
              <path d="M 27 60 Q 35 65 33 85 T 25 88 Q 22 75 27 60 Z" fill="rgba(30, 41, 59, 0.25)" stroke="rgba(71, 85, 105, 0.2)" strokeWidth="0.4" />
              {/* Europe & North Asia */}
              <path d="M 42 25 Q 55 22 75 24 T 85 35 Q 70 42 55 35 Q 45 38 42 25 Z" fill="rgba(30, 41, 59, 0.25)" stroke="rgba(71, 85, 105, 0.2)" strokeWidth="0.4" />
              {/* Africa */}
              <path d="M 45 45 Q 58 43 61 58 T 52 82 Q 47 72 45 45 Z" fill="rgba(30, 41, 59, 0.25)" stroke="rgba(71, 85, 105, 0.2)" strokeWidth="0.4" />
              {/* South Asia & India */}
              <path d="M 68 40 Q 75 42 78 55 T 67 58 Z" fill="rgba(30, 41, 59, 0.25)" stroke="rgba(71, 85, 105, 0.2)" strokeWidth="0.4" />
              {/* Australia */}
              <path d="M 80 68 Q 90 68 88 80 T 78 78 Z" fill="rgba(30, 41, 59, 0.25)" stroke="rgba(71, 85, 105, 0.2)" strokeWidth="0.4" />

              {/* ACTIVE SHIPMENT LANE ROUTE (Glowing dynamic overlay) */}
              <motion.path
                d={`M ${activeRoute.fromCoords.x} ${activeRoute.fromCoords.y} 
                    Q ${(activeRoute.fromCoords.x + activeRoute.toCoords.x) / 2} 
                      ${(activeRoute.fromCoords.y + activeRoute.toCoords.y) / 2 - 12} 
                    ${activeRoute.toCoords.x} ${activeRoute.toCoords.y}`}
                fill="none"
                stroke="url(#routeGradient)"
                strokeWidth="1.8"
                filter="url(#glow)"
                id="active-route-line"
              />

              {/* Animated courier dot running on route */}
              <path
                d={`M ${activeRoute.fromCoords.x} ${activeRoute.fromCoords.y} 
                    Q ${(activeRoute.fromCoords.x + activeRoute.toCoords.x) / 2} 
                      ${(activeRoute.fromCoords.y + activeRoute.toCoords.y) / 2 - 12} 
                    ${activeRoute.toCoords.x} ${activeRoute.toCoords.y}`}
                fill="none"
                id="active-route-path"
                stroke="transparent"
                strokeWidth="0"
              />

              <circle r="1" fill="#2dd4bf">
                <animateMotion dur="6s" repeatCount="indefinite">
                  <mpath href="#active-route-line" />
                </animateMotion>
              </circle>

              {/* Color gradients */}
              <defs>
                <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="50%" stopColor="#2dd4bf" />
                  <stop offset="100%" stopColor="#60a5fa" />
                </linearGradient>
              </defs>

              {/* Hub map pins */}
              {GLOBAL_HUBS_PINS.map((pin) => {
                const isSelected = selectedHub === pin.name;
                const isRouteEnd = activeRoute.from === pin.name || activeRoute.to === pin.name;
                
                // Set pin color based on category
                let pinColor = "bg-amber-400"; // Sourcing
                let pinStroke = "rgba(251, 191, 36, 0.4)";
                if (pin.type === "Headquarters") {
                  pinColor = "bg-teal-400";
                  pinStroke = "rgba(45, 212, 191, 0.4)";
                } else if (pin.type === "Distribution Node") {
                  pinColor = "bg-sky-400";
                  pinStroke = "rgba(56, 189, 248, 0.4)";
                } else if (pin.type === "Compliance Office") {
                  pinColor = "bg-purple-450";
                  pinStroke = "rgba(168, 85, 247, 0.3)";
                }

                return (
                  <g 
                    key={pin.name} 
                    transform={`translate(${pin.x}, ${pin.y})`}
                    className="cursor-pointer group"
                    onClick={() => setSelectedHub(pin.name)}
                  >
                    {/* Pulse halo animation if selected or part of route */}
                    {(isSelected || isRouteEnd) && (
                      <circle
                        r="3.5"
                        fill="none"
                        stroke={pin.type === "Headquarters" ? "#2dd4bf" : "#f59e0b"}
                        strokeWidth="0.8"
                        className="map-hub-pulse"
                      />
                    )}

                    {/* Outer hover halo */}
                    <circle
                      r="2"
                      fill="transparent"
                      stroke={pinStroke}
                      strokeWidth="3"
                      className="group-hover:scale-150 transition-transform duration-300"
                    />

                    {/* Central anchor pin */}
                    <circle
                      r="1.2"
                      fill={pin.type === "Headquarters" ? "#2dd4bf" : pin.type === "Distribution Node" ? "#38bdf8" : "#f59e0b"}
                      stroke="#0f172a"
                      strokeWidth="0.3"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Quick Hub Stats Drawer */}
          <div className="bg-slate-900/80 backdrop-blur border-t border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-slate-800/80 rounded-xl border border-slate-700/60">
                <Waves className="h-5 w-5 text-teal-400" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase block">Currently Inspected Hub</span>
                <span className="text-sm font-display font-bold text-white tracking-tight">{selectedHub || "Pick a hub pin on the map"}</span>
              </div>
            </div>
            {selectedHub && (
              <div className="flex gap-4 text-xs font-mono">
                <div>
                  <span className="text-slate-500 block text-[9px] uppercase">Hub Operations</span>
                  <span className="text-emerald-400 font-medium">Verified Active</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px] uppercase">Compliance Tier</span>
                  <span className="text-white">Tier 3 (C-TPAT Secure)</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px] uppercase">Carbon Registry</span>
                  <span className="text-teal-400 font-medium">Scope 3 Certified</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Real-time Telemetry Controls Panel */}
        <div className="lg:col-span-4 p-6 border-t lg:border-t-0 lg:border-l border-slate-800 bg-slate-900/40 flex flex-col justify-between">
          
          {/* Section 1: Route Status Detail Card */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-semibold font-mono text-slate-400 tracking-widest pb-2 border-b border-slate-800/80">Active Ship Route Stats</h4>
            
            <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="flex justify-between items-start text-xs font-mono">
                <span className="text-slate-500">Transit Lane:</span>
                <span className="text-white font-medium text-right font-display">{activeRouteId.toUpperCase()}</span>
              </div>

              <div className="flex justify-between items-start text-xs font-mono">
                <span className="text-slate-500">Departure:</span>
                <span className="text-emerald-400 font-medium text-right">{activeRoute.from}</span>
              </div>

              <div className="flex justify-between items-start text-xs font-mono">
                <span className="text-slate-500">Destination:</span>
                <span className="text-teal-400 font-medium text-right">{activeRoute.to}</span>
              </div>

              <div className="flex justify-between items-start text-xs font-mono">
                <span className="text-slate-500">Cargo Type:</span>
                <span className="text-white font-medium text-right text-[11px] leading-tight max-w-[150px]">{activeRoute.commodity}</span>
              </div>

              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-500">Live Status:</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  activeRoute.status === 'In Transit'
                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 animate-pulse'
                    : activeRoute.status === 'Loading'
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                }`}>
                  {activeRoute.status}
                </span>
              </div>
            </div>
          </div>

          {/* Section 2: Real-time Terminal Log Ticker */}
          <div className="mt-6 flex-1 flex flex-col justify-end space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
              <span className="text-xs uppercase font-semibold font-mono text-slate-400 tracking-wider flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-teal-400" /> Live Ledger Entries
              </span>
              <span className="text-[10px] font-mono text-slate-500">Updates every 4s</span>
            </div>

            <div className="space-y-2 h-[180px] overflow-y-auto custom-scrollbar pr-1 flex flex-col-reverse justify-end gap-2.5">
              <AnimatePresence initial={false}>
                {simulatedContainers.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="p-2.5 rounded-lg border text-[11px] font-mono leading-relaxed bg-slate-950/60 border-slate-800/80 flex items-start gap-2"
                  >
                    <span className={`mt-1 h-1.5 w-1.5 rounded-full flex-shrink-0 ${
                      item.type === 'success'
                        ? 'bg-emerald-400'
                        : item.type === 'eco'
                        ? 'bg-teal-400'
                        : 'bg-blue-400'
                    }`} />
                    <span className="text-slate-300">{item.msg}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Section 3: Bottom Actions */}
          <div className="mt-4 pt-4 border-t border-slate-800/80">
            <div className="text-[10px] text-slate-500 font-mono flex justify-between items-center bg-slate-950 px-2.5 py-2 rounded-lg border border-slate-800/50">
              <span>LEDGER SYNC STATUS:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> SYNCED (UTC)
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
