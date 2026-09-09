import React from 'react';
import { Box, Layers, Cpu, Sparkles, ArrowRight, Zap } from 'lucide-react';
import { PillarItem, SceneMode } from '../types';
import { soundManager } from '../utils/audio';

interface PillarsSectionProps {
  activeMode: SceneMode;
  onSelectMode: (mode: SceneMode) => void;
}

export const PillarsSection: React.FC<PillarsSectionProps> = ({
  activeMode,
  onSelectMode,
}) => {
  const pillars: PillarItem[] = [
    {
      id: 'spatial',
      title: 'Spatial Web & Real-Time 3D',
      category: 'WebGL 2.0 & Procedural Shaders',
      description:
        'Engineered 3D geometries, custom vertex shaders, particle systems, and dynamic PBR materials optimized for buttery smooth 60fps execution on all modern devices.',
      iconName: 'Box',
      stats: '60 FPS / GPU Accel',
      accentColor: 'from-cyan-500 to-blue-500',
      targetMode: 'monolith',
    },
    {
      id: 'architecture',
      title: 'High-Resilience Architecture',
      category: 'Scalable Systems & Typescript',
      description:
        'Built with robust TypeScript architectures, modular state containers, and zero-bloat build systems designed for sustained enterprise velocity and durability.',
      iconName: 'Cpu',
      stats: '< 1s First Paint',
      accentColor: 'from-blue-500 to-indigo-600',
      targetMode: 'portal',
    },
    {
      id: 'brand',
      title: 'Creative Brand Engineering',
      category: 'Digital Innovation & Identity',
      description:
        'Transformative digital storytelling for visionaries and creators. We elevate brands through bespoke interactive narratives that leave a lasting imprint on users.',
      iconName: 'Sparkles',
      stats: 'Bespoke Aesthetics',
      accentColor: 'from-purple-500 to-pink-500',
      targetMode: 'network',
    },
    {
      id: 'interaction',
      title: 'Immersive Product Design',
      category: 'Tactile Web & Micro-Interactions',
      description:
        'Harmonious blend of kinetic typography, synthetic Web Audio feedback, tactile gesture recognition, and responsive spatial orientation.',
      iconName: 'Layers',
      stats: 'Human-Centric UX',
      accentColor: 'from-emerald-500 to-teal-500',
      targetMode: 'cyberSphere',
    },
  ];

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Box':
        return <Box className="w-5 h-5 text-cyan-400" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-blue-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-purple-400" />;
      case 'Layers':
      default:
        return <Layers className="w-5 h-5 text-emerald-400" />;
    }
  };

  const handlePillarClick = (targetMode: SceneMode) => {
    soundManager.playTone('resonate');
    onSelectMode(targetMode);
    const labEl = document.getElementById('interactive-lab');
    if (labEl) {
      labEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pillars" className="py-24 relative z-10 border-t border-slate-800/80 bg-slate-950/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-cyan-400 uppercase">
              <Zap className="w-3.5 h-3.5" />
              Core Architecture
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              The Four Vectors of <span className="text-accent-gradient">Open Success</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl">
              Each pillar represents a foundational capability powering our interactive 3D web platform and creative innovation lab.
            </p>
          </div>
          <div className="text-xs font-mono text-slate-400 bg-slate-900 px-4 py-2 rounded-xl border border-slate-800 shrink-0 self-start md:self-auto">
            Click a card to morph the 3D core into that vector
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const isActive = activeMode === pillar.targetMode;
            return (
              <div
                key={pillar.id}
                onClick={() => handlePillarClick(pillar.targetMode)}
                className={`group rounded-2xl p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden border ${
                  isActive
                    ? 'bg-slate-900/90 border-cyan-500/70 shadow-xl shadow-cyan-500/15 -translate-y-1'
                    : 'bg-slate-900/40 border-slate-800/90 hover:border-slate-700 hover:bg-slate-900/70'
                }`}
                id={`pillar-card-${pillar.id}`}
              >
                {/* Accent top gradient line */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${pillar.accentColor} transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-40 group-hover:opacity-100'
                  }`}
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {renderIcon(pillar.iconName)}
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 bg-slate-950/80 px-2.5 py-1 rounded-md border border-slate-800">
                      {pillar.stats}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                      {pillar.category}
                    </span>
                    <h3 className="font-display font-bold text-lg text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold">
                  <span className={isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-200'}>
                    {isActive ? 'Active 3D Vector' : 'Engage Vector'}
                  </span>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                      isActive ? 'text-cyan-400' : 'text-slate-500'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
