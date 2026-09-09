import React, { useState } from 'react';
import { SceneConfig, SceneMode, VisualTheme } from './types';
import { ThreeCanvas } from './components/ThreeCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PillarsSection } from './components/PillarsSection';
import { InteractiveLabSection } from './components/InteractiveLabSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { TechSpecsSection } from './components/TechSpecsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ThreeControlsOverlay } from './components/ThreeControlsOverlay';
import { soundManager } from './utils/audio';

export function App() {
  const [sceneConfig, setSceneConfig] = useState<SceneConfig>({
    mode: 'monolith',
    theme: 'hologram',
    rotationSpeed: 0.8,
    particlesCount: 350,
    glowIntensity: 1.0,
    wireframe: false,
    autoRotate: true,
    audioFeedback: true,
  });

  const [isMuted, setIsMuted] = useState(false);
  const [fps, setFps] = useState(60);
  const [labModalOpen, setLabModalOpen] = useState(false);

  const handleToggleSound = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    soundManager.setMuted(nextMute);
  };

  const handleConfigChange = (updated: Partial<SceneConfig>) => {
    setSceneConfig((prev) => ({ ...prev, ...updated }));
  };

  const handleSelectMode = (mode: SceneMode) => {
    setSceneConfig((prev) => ({ ...prev, mode }));
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Dynamic 3D WebGL Canvas Layer */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden" 
        aria-hidden="true"
      >
        <div className="w-full h-full pointer-events-auto opacity-80">
          <ThreeCanvas
            config={sceneConfig}
            onFpsUpdate={setFps}
            interactive={true}
          />
        </div>
      </div>

      {/* Subtle radial atmosphere gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.12),rgba(255,255,255,0))]" />
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_80%,rgba(99,102,241,0.08),rgba(255,255,255,0))]" />

      {/* Global Navigation */}
      <Navbar
        isMuted={isMuted}
        onToggleSound={handleToggleSound}
        onOpenLab={() => setLabModalOpen(true)}
        fps={fps}
      />

      {/* Main Flow Content */}
      <main className="relative z-10">
        <HeroSection
          config={sceneConfig}
          onSelectMode={handleSelectMode}
          onOpenLab={() => setLabModalOpen(true)}
          fps={fps}
        />

        <PillarsSection
          activeMode={sceneConfig.mode}
          onSelectMode={handleSelectMode}
        />

        <InteractiveLabSection
          config={sceneConfig}
          onChangeConfig={handleConfigChange}
          fps={fps}
        />

        <ShowcaseSection />

        <TechSpecsSection />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating 3D Scene Config Drawer / Modal */}
      {labModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="max-w-md w-full relative">
            <ThreeControlsOverlay
              config={sceneConfig}
              onChange={handleConfigChange}
              onClose={() => setLabModalOpen(false)}
              isFloating={true}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
