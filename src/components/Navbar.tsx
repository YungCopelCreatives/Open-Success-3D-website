import React, { useState } from 'react';
import { Volume2, VolumeX, Box, Sparkles, Menu, X, Github, ArrowUpRight } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface NavbarProps {
  isMuted: boolean;
  onToggleSound: () => void;
  onOpenLab: () => void;
  fps: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  isMuted,
  onToggleSound,
  onOpenLab,
  fps,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (anchor: string) => {
    soundManager.playClick(720);
    setMobileMenuOpen(false);
    const element = document.getElementById(anchor);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <div 
          onClick={() => handleNavClick('hero')} 
          className="flex items-center gap-3 cursor-pointer group"
          id="nav-brand-logo"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-[1.5px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Box className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-extrabold tracking-wider text-slate-100 uppercase">
                Open Success
              </span>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                3D Web
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono tracking-tight -mt-0.5">
              by YungCopelCreatives
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <button
            onClick={() => handleNavClick('pillars')}
            className="hover:text-cyan-400 transition-colors cursor-pointer py-1"
            id="nav-link-pillars"
          >
            Pillars
          </button>
          <button
            onClick={() => handleNavClick('interactive-lab')}
            className="hover:text-cyan-400 transition-colors cursor-pointer py-1 flex items-center gap-1.5"
            id="nav-link-lab"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            3D Lab
          </button>
          <button
            onClick={() => handleNavClick('showcase')}
            className="hover:text-cyan-400 transition-colors cursor-pointer py-1"
            id="nav-link-showcase"
          >
            Showcase
          </button>
          <button
            onClick={() => handleNavClick('architecture')}
            className="hover:text-cyan-400 transition-colors cursor-pointer py-1"
            id="nav-link-arch"
          >
            Tech Specs
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="hover:text-cyan-400 transition-colors cursor-pointer py-1"
            id="nav-link-contact"
          >
            Inquiry
          </button>
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Real-time FPS tag */}
          <div 
            className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5"
            title="Current WebGL Frame Rate"
            id="nav-fps-badge"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            {fps} FPS
          </div>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              soundManager.playClick(600);
              onToggleSound();
            }}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors cursor-pointer"
            title={isMuted ? 'Unmute ambient sound' : 'Mute ambient sound'}
            id="nav-sound-toggle-btn"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          </button>

          {/* 3D Lab trigger button */}
          <button
            onClick={() => {
              soundManager.playTone('high');
              onOpenLab();
            }}
            className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold text-xs transition-all shadow-md shadow-cyan-500/20 flex items-center gap-2 cursor-pointer"
            id="nav-open-lab-btn"
          >
            <Box className="w-3.5 h-3.5" />
            Tune 3D Scene
          </button>

          {/* GitHub Repo */}
          <a
            href="https://github.com/YungCopelCreatives/Open-Success-3D-website"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-700 transition-colors"
            title="View GitHub Repository"
            id="nav-github-link"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile menu hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => onToggleSound()}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400"
            id="nav-mobile-sound-btn"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
            id="nav-hamburger-btn"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drop down */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 text-sm font-medium">
            <button
              onClick={() => handleNavClick('pillars')}
              className="px-4 py-2.5 rounded-lg bg-slate-900 text-left text-slate-200 border border-slate-800"
            >
              Core Pillars
            </button>
            <button
              onClick={() => handleNavClick('interactive-lab')}
              className="px-4 py-2.5 rounded-lg bg-slate-900 text-left text-cyan-400 border border-slate-800"
            >
              3D Lab
            </button>
            <button
              onClick={() => handleNavClick('showcase')}
              className="px-4 py-2.5 rounded-lg bg-slate-900 text-left text-slate-200 border border-slate-800"
            >
              Showcase
            </button>
            <button
              onClick={() => handleNavClick('architecture')}
              className="px-4 py-2.5 rounded-lg bg-slate-900 text-left text-slate-200 border border-slate-800"
            >
              Tech Specs
            </button>
          </div>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLab();
              }}
              className="w-full py-2.5 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-center text-sm"
            >
              Open 3D Stage Controls
            </button>
            <a
              href="https://github.com/YungCopelCreatives/Open-Success-3D-website"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-center text-sm flex items-center justify-center gap-2"
            >
              <Github className="w-4 h-4" />
              YungCopelCreatives Repository
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
