import React from 'react';
import { ArrowRight, Sparkles, Orbit, Compass, ShieldCheck, Box } from 'lucide-react';
import { soundManager } from '../utils/audio';
import { SceneConfig, SceneMode } from '../types';

interface HeroSectionProps {
  config: SceneConfig;
  onSelectMode: (mode: SceneMode) => void;
  onOpenLab: () => void;
  fps: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  config,
  onSelectMode,
  onOpenLab,
  fps,
}) => {
  const scrollTo = (id: string) => {
    soundManager.playClick(620);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Narrative */}
          <div className="lg:col-span-7 z-10 space-y-6 text-left">
            {/* Mission Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-mono text-cyan-300 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>YungCopelCreatives Presents</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300">Open Success Web3D</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 leading-[1.12]">
              Architecting the <span className="text-accent-gradient">Next Dimension</span> of Digital Success.
            </h1>

            {/* Narrative Subtitle */}
            <p className="text-base sm:text-lg text-slate-300/90 max-w-2xl leading-relaxed">
              Open Success delivers high-performance 3D web experiences, spatial architectures, and immersive digital platforms. Crafted with mathematical precision, real-time WebGL shaders, and ultra-fluid interactive interfaces.
            </p>

            {/* Quick 3D Vector Selector Pills */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
                Select Live 3D Spatial Geometry:
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { mode: 'monolith' as SceneMode, label: 'Crystal Monolith' },
                  { mode: 'portal' as SceneMode, label: 'Quantum Portal' },
                  { mode: 'network' as SceneMode, label: 'Neural Constellation' },
                  { mode: 'cyberSphere' as SceneMode, label: 'Geodesic Sphere' },
                ].map((item) => (
                  <button
                    key={item.mode}
                    onClick={() => {
                      soundManager.playClick(700);
                      onSelectMode(item.mode);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                      config.mode === item.mode
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/10'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Action Group */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => scrollTo('interactive-lab')}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:from-cyan-400 hover:via-indigo-400 hover:to-purple-500 text-slate-950 font-bold text-sm tracking-wide shadow-xl shadow-cyan-500/25 flex items-center gap-2.5 transition-all transform hover:-translate-y-0.5 cursor-pointer"
                id="hero-explore-btn"
              >
                <Box className="w-4 h-4 text-slate-950" />
                Launch 3D Lab
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>

              <button
                onClick={() => scrollTo('pillars')}
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-semibold text-sm tracking-wide transition-all cursor-pointer"
                id="hero-pillars-btn"
              >
                Discover Pillars
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="px-4 py-3.5 rounded-xl text-slate-400 hover:text-cyan-400 text-sm font-medium transition-colors cursor-pointer flex items-center gap-1.5"
                id="hero-contact-btn"
              >
                Start Collaboration
                <span className="text-cyan-400">→</span>
              </button>
            </div>

            {/* Trust and Performance Badges */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="font-display font-bold text-xl sm:text-2xl text-slate-100">
                  60 FPS
                </div>
                <div className="text-xs text-slate-400 font-mono mt-0.5">
                  WebGL 2.0 Engine
                </div>
              </div>
              <div>
                <div className="font-display font-bold text-xl sm:text-2xl text-slate-100">
                  &lt; 0.8s
                </div>
                <div className="text-xs text-slate-400 font-mono mt-0.5">
                  Fluid Hydration
                </div>
              </div>
              <div>
                <div className="font-display font-bold text-xl sm:text-2xl text-slate-100">
                  100%
                </div>
                <div className="text-xs text-slate-400 font-mono mt-0.5">
                  Responsive 3D
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero: 3D Stage Callout & Interaction Indicator */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            {/* Interactive Orbit Hint Floating Glass Capsule */}
            <div className="w-full max-w-sm glass-panel rounded-2xl p-5 border border-slate-700/70 shadow-2xl relative z-10 backdrop-blur-xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  <Orbit className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Interactive 3D Stage</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {fps} FPS Live
                </span>
              </div>

              <div className="py-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="text-xs text-slate-300">
                    <span className="font-semibold text-slate-100 block">Touch or Drag Canvas</span>
                    Full 360° dynamic camera control with inertia damping.
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
                    <Box className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="text-xs text-slate-300">
                    <span className="font-semibold text-slate-100 block">Active Mode: {config.mode}</span>
                    Rendered with ACES Filmic Tone Mapping & Additive Particles.
                  </div>
                </div>
              </div>

              <button
                onClick={onOpenLab}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-cyan-300 border border-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
                id="hero-customize-3d-btn"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Customize Shader & Physics
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
