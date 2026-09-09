import React from 'react';
import { Cpu, Zap, ShieldCheck, Database, HardDrive, Check, Terminal, Code2 } from 'lucide-react';

export const TechSpecsSection: React.FC = () => {
  const specs = [
    {
      category: 'Graphics Kernel',
      title: 'WebGL 2.0 & Three.js',
      description: 'Modern hardware-accelerated pipeline with ACES Filmic tone mapping and dynamic PBR shading.',
      badge: 'Core Runtime',
    },
    {
      category: 'Kinematics & Orbit',
      title: 'Inertial Damped Pointer Tracking',
      description: 'Zero-jitter 60fps orbit controls with custom linear interpolation (lerp) on mouse, pointer, and touch.',
      badge: 'Touch / Mouse',
    },
    {
      category: 'Audio Architecture',
      title: 'Synthetic Web Audio API',
      description: 'Pure client-side oscillator sound synthesis with exponential gain curves and zero external asset requests.',
      badge: 'Native Audio',
    },
    {
      category: 'Layout & Responsiveness',
      title: 'ResizeObserver Vector Normalization',
      description: 'Container-bound canvas auto-scaling preventing aspect ratio distortion across mobile, tablet, and ultrawide.',
      badge: 'Auto-Scaling',
    },
  ];

  return (
    <section id="architecture" className="py-24 relative z-10 border-t border-slate-800/80 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Narrative Specs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-cyan-400 uppercase">
              <Cpu className="w-3.5 h-3.5" />
              Technical Blueprint
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              Engineered for <span className="text-accent-gradient">Fluidity & Scale</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Open Success is crafted from the ground up to demonstrate high-performance 3D spatial computing in the browser. Every component is designed to remain feather-light, accessible, and responsive.
            </p>

            <div className="space-y-4 pt-2">
              {specs.map((sp, idx) => (
                <div
                  key={idx}
                  className="glass-panel p-4 rounded-xl border border-slate-800/80 flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-display font-semibold text-sm text-slate-100">
                        {sp.title}
                      </h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                        {sp.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {sp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Code/Architecture Visualizer */}
          <div className="lg:col-span-6">
            <div className="glass-panel rounded-2xl border border-slate-800 p-6 space-y-4 font-mono text-xs shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2 text-slate-300">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                  <span>pipeline.config.ts</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block"></span>
                </div>
              </div>

              <pre className="text-slate-300 leading-relaxed overflow-x-auto text-[11px] p-2 bg-slate-950/60 rounded-xl border border-slate-900">
{`// Open Success 3D Core WebGL Pipeline
export const openSuccessEngine = {
  renderer: {
    context: 'webgl2',
    antialias: true,
    powerPreference: 'high-performance',
    toneMapping: THREE.ACESFilmicToneMapping,
    exposure: 1.12,
  },
  geometries: [
    'OctahedronSpire',
    'TorusKnotPortal',
    'NeuralConstellation',
    'GeodesicIcosahedron'
  ],
  lighting: {
    ambient: { color: 0xffffff, intensity: 0.7 },
    directional: [{ pos: [5, 8, 5], intensity: 1.8 }],
    resonancePoint: { range: 12, falloff: 2.0 },
  },
  audioSynthesizer: {
    type: 'WebAudioAPI',
    tactileFeedback: true,
    harmonics: ['sine', 'triangle']
  }
};`}
              </pre>

              <div className="pt-2 flex items-center justify-between text-slate-400 text-[11px]">
                <span>Repository: YungCopelCreatives/Open-Success-3D-website</span>
                <span className="text-emerald-400">STATUS: OPTIMAL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
