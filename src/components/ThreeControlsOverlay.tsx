import React from 'react';
import { SceneConfig, SceneMode, VisualTheme } from '../types';
import { Sliders, RotateCw, Eye, Sparkles, Layers, RefreshCw, X } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface ThreeControlsOverlayProps {
  config: SceneConfig;
  onChange: (updated: Partial<SceneConfig>) => void;
  onClose?: () => void;
  isFloating?: boolean;
}

export const ThreeControlsOverlay: React.FC<ThreeControlsOverlayProps> = ({
  config,
  onChange,
  onClose,
  isFloating = false,
}) => {
  const modes: { id: SceneMode; label: string; desc: string }[] = [
    { id: 'monolith', label: 'Monolith', desc: 'Faceted Crystal & Orbit Halos' },
    { id: 'portal', label: 'Portal', desc: 'Quantum Torus Ring' },
    { id: 'network', label: 'Network', desc: 'Neural Constellation Nodes' },
    { id: 'cyberSphere', label: 'Geosphere', desc: 'Icosahedron & Core Pulsar' },
  ];

  const themes: { id: VisualTheme; label: string; color: string }[] = [
    { id: 'hologram', label: 'Hologram', color: 'bg-indigo-500' },
    { id: 'obsidianGold', label: 'Gold & Obsidian', color: 'bg-amber-500' },
    { id: 'neonCyan', label: 'Electric Cyan', color: 'bg-cyan-400' },
    { id: 'matrix', label: 'Matrix Code', color: 'bg-emerald-400' },
  ];

  const handleModeSelect = (mode: SceneMode) => {
    soundManager.playClick(640);
    onChange({ mode });
  };

  const handleThemeSelect = (theme: VisualTheme) => {
    soundManager.playClick(580);
    onChange({ theme });
  };

  const handleReset = () => {
    soundManager.playTone('resonate');
    onChange({
      mode: 'monolith',
      theme: 'hologram',
      rotationSpeed: 0.8,
      particlesCount: 350,
      glowIntensity: 1.0,
      wireframe: false,
      autoRotate: true,
    });
  };

  return (
    <div
      id="three-controls-panel"
      className={`glass-panel rounded-2xl p-5 border border-slate-700/60 shadow-2xl backdrop-blur-xl ${
        isFloating ? 'max-w-md w-full' : 'w-full'
      }`}
    >
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-cyan-400" />
          <h3 className="font-display font-bold text-sm tracking-wide text-slate-100">
            3D WebGL Matrix Engine
          </h3>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors text-xs flex items-center gap-1"
            title="Reset to default scene configuration"
            id="reset-3d-scene-btn"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
              title="Close panel"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Geometry Mode Switch */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2 font-mono">
          <span>GEOMETRY VECTOR</span>
          <span className="text-cyan-400">{config.mode.toUpperCase()}</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {modes.map((m) => {
            const active = config.mode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => handleModeSelect(m.id)}
                className={`px-3 py-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                  active
                    ? 'bg-cyan-500/15 border-cyan-500/60 text-cyan-300 shadow-md shadow-cyan-500/10'
                    : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
                id={`btn-mode-${m.id}`}
              >
                <div className="font-display font-semibold text-xs tracking-wide">{m.label}</div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">{m.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual Themes */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2 font-mono">
          <span>SPECTRAL SHADER</span>
          <span className="text-indigo-400">{config.theme}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {themes.map((t) => {
            const active = config.theme === t.id;
            return (
              <button
                key={t.id}
                onClick={() => handleThemeSelect(t.id)}
                className={`p-2 rounded-xl border flex items-center gap-2 transition-all cursor-pointer ${
                  active
                    ? 'bg-slate-800/90 border-cyan-500/50 text-slate-100 shadow-sm'
                    : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-700'
                }`}
                id={`btn-theme-${t.id}`}
              >
                <span className={`w-3 h-3 rounded-full ${t.color} shrink-0`} />
                <span className="text-xs truncate">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Real-time Sliders & Toggles */}
      <div className="space-y-3 pt-2 border-t border-slate-800/80">
        {/* Speed Slider */}
        <div>
          <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
            <span className="flex items-center gap-1">
              <RotateCw className="w-3 h-3 text-cyan-400" />
              Spin Velocity
            </span>
            <span>{Math.round(config.rotationSpeed * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="2.5"
            step="0.1"
            value={config.rotationSpeed}
            onChange={(e) => onChange({ rotationSpeed: parseFloat(e.target.value) })}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            id="slider-rotation-speed"
          />
        </div>

        {/* Glow Intensity */}
        <div>
          <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-400" />
              Core Resonance
            </span>
            <span>{Math.round(config.glowIntensity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="2.5"
            step="0.1"
            value={config.glowIntensity}
            onChange={(e) => onChange({ glowIntensity: parseFloat(e.target.value) })}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
            id="slider-glow-intensity"
          />
        </div>

        {/* Binary Toggles: Auto Rotate & Wireframe */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => {
              soundManager.playClick(500);
              onChange({ autoRotate: !config.autoRotate });
            }}
            className={`px-3 py-2 rounded-xl text-xs flex items-center justify-between border cursor-pointer ${
              config.autoRotate
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : 'bg-slate-900/50 border-slate-800 text-slate-400'
            }`}
            id="toggle-autorotate"
          >
            <span className="flex items-center gap-1.5">
              <RotateCw className="w-3 h-3" />
              Auto-Orbit
            </span>
            <span className="text-[10px] font-mono uppercase font-bold">
              {config.autoRotate ? 'ON' : 'OFF'}
            </span>
          </button>

          <button
            onClick={() => {
              soundManager.playClick(550);
              onChange({ wireframe: !config.wireframe });
            }}
            className={`px-3 py-2 rounded-xl text-xs flex items-center justify-between border cursor-pointer ${
              config.wireframe
                ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                : 'bg-slate-900/50 border-slate-800 text-slate-400'
            }`}
            id="toggle-wireframe"
          >
            <span className="flex items-center gap-1.5">
              <Layers className="w-3 h-3" />
              Wireframe
            </span>
            <span className="text-[10px] font-mono uppercase font-bold">
              {config.wireframe ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
