import React from 'react';
import { SceneConfig, SceneMode, VisualTheme } from '../types';
import { ThreeControlsOverlay } from './ThreeControlsOverlay';
import { Sparkles, Terminal, Activity, Camera, Maximize2, RotateCcw } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface InteractiveLabSectionProps {
  config: SceneConfig;
  onChangeConfig: (updated: Partial<SceneConfig>) => void;
  fps: number;
}

export const InteractiveLabSection: React.FC<InteractiveLabSectionProps> = ({
  config,
  onChangeConfig,
  fps,
}) => {
  const handlePreset = (preset: 'performance' | 'cinematic' | 'wireframe' | 'overdrive') => {
    soundManager.playTone('high');
    switch (preset) {
      case 'performance':
        onChangeConfig({
          rotationSpeed: 0.6,
          particlesCount: 150,
          glowIntensity: 0.8,
          wireframe: false,
          autoRotate: true,
          theme: 'neonCyan',
        });
        break;
      case 'cinematic':
        onChangeConfig({
          rotationSpeed: 0.4,
          particlesCount: 500,
          glowIntensity: 1.8,
          wireframe: false,
          autoRotate: true,
          theme: 'obsidianGold',
          mode: 'portal',
        });
        break;
      case 'wireframe':
        onChangeConfig({
          wireframe: true,
          rotationSpeed: 1.2,
          glowIntensity: 1.2,
          theme: 'matrix',
          mode: 'cyberSphere',
        });
        break;
      case 'overdrive':
        onChangeConfig({
          rotationSpeed: 2.0,
          particlesCount: 600,
          glowIntensity: 2.2,
          wireframe: false,
          theme: 'hologram',
          mode: 'network',
        });
        break;
    }
  };

  return (
    <section id="interactive-lab" className="py-24 relative z-10 border-t border-slate-800/80 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            Live WebGL Sandbox
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            The 3D Spatial <span className="text-accent-gradient">Innovation Lab</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Tune real-time WebGL rendering parameters, toggle procedural geometries, modulate shader harmonics, and inspect spatial performance.
          </p>
        </div>

        {/* Lab Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Controls */}
          <div className="lg:col-span-6 space-y-6">
            <ThreeControlsOverlay config={config} onChange={onChangeConfig} />

            {/* Quick Macro Presets */}
            <div className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                Quick Macro Presets:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'cinematic' as const, label: 'Cinematic Gold' },
                  { id: 'performance' as const, label: 'Fast FPS' },
                  { id: 'wireframe' as const, label: 'Matrix Grid' },
                  { id: 'overdrive' as const, label: 'Overdrive' },
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handlePreset(p.id)}
                    className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 text-xs font-medium text-slate-300 hover:text-cyan-300 transition-all cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Real-time Telemetry & Shader Metrics */}
          <div className="lg:col-span-6 space-y-6">
            {/* Live Telemetry Panel */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <h3 className="font-display font-bold text-sm text-slate-100">
                    Live Spatial Telemetry
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-mono text-emerald-400">ONLINE</span>
                </div>
              </div>

              {/* Metrics grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800/80">
                  <div className="text-[11px] font-mono text-slate-400">RENDER FPS</div>
                  <div className="text-2xl font-bold font-display text-emerald-400 mt-1">
                    {fps} <span className="text-xs text-slate-500 font-normal">fps</span>
                  </div>
                </div>

                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800/80">
                  <div className="text-[11px] font-mono text-slate-400">FRAME DELAY</div>
                  <div className="text-2xl font-bold font-display text-cyan-400 mt-1">
                    {fps > 0 ? (1000 / fps).toFixed(1) : '16.6'}{' '}
                    <span className="text-xs text-slate-500 font-normal">ms</span>
                  </div>
                </div>

                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800/80">
                  <div className="text-[11px] font-mono text-slate-400">PARTICLES</div>
                  <div className="text-2xl font-bold font-display text-purple-400 mt-1">
                    {config.particlesCount} <span className="text-xs text-slate-500 font-normal">pts</span>
                  </div>
                </div>

                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800/80">
                  <div className="text-[11px] font-mono text-slate-400">SHADER MODE</div>
                  <div className="text-sm font-semibold font-mono text-slate-200 mt-2 truncate">
                    {config.theme.toUpperCase()}
                  </div>
                </div>

                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800/80">
                  <div className="text-[11px] font-mono text-slate-400">GPU PIPELINE</div>
                  <div className="text-sm font-semibold font-mono text-slate-200 mt-2">
                    WEBGL 2.0
                  </div>
                </div>

                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800/80">
                  <div className="text-[11px] font-mono text-slate-400">TONE MAPPING</div>
                  <div className="text-sm font-semibold font-mono text-slate-200 mt-2">
                    ACES FILMIC
                  </div>
                </div>
              </div>

              {/* Console log simulation */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs space-y-1.5 text-slate-400">
                <div className="flex items-center gap-2 text-cyan-400 font-semibold mb-2">
                  <Terminal className="w-3.5 h-3.5" />
                  Kernel Engine Console
                </div>
                <div className="text-slate-400">&gt; WebGLRenderer initialized with alpha=true, antialias=true</div>
                <div className="text-slate-400">&gt; Geometry mesh generated: {config.mode}</div>
                <div className="text-slate-400">&gt; Light harmonics synchronized to {config.theme} spectrum</div>
                <div className="text-emerald-400">&gt; Spatial orientation calibrated. Ready for tactile interaction.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
