import React from 'react';
import { Box, Github, Heart, Shield, ArrowUp, Code2 } from 'lucide-react';
import { soundManager } from '../utils/audio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    soundManager.playClick(800);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-800 bg-slate-950 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-800/80">
          {/* Col 1 */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1.5px] flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Box className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="font-display text-lg font-extrabold tracking-wider text-slate-100 uppercase">
                Open Success
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
              Open Success 3D Website is an experimental, production-grade WebGL platform architected by YungCopelCreatives. Dedicated to pushing spatial web computing forward.
            </p>
            <div className="text-xs font-mono text-slate-400">
              Released under Apache License 2.0 • Open Source Digital Craft
            </div>
          </div>

          {/* Col 2 */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-300">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li>
                <a href="#hero" className="hover:text-cyan-400 transition-colors">
                  Spatial Core
                </a>
              </li>
              <li>
                <a href="#pillars" className="hover:text-cyan-400 transition-colors">
                  Vectors of Success
                </a>
              </li>
              <li>
                <a href="#interactive-lab" className="hover:text-cyan-400 transition-colors">
                  3D WebGL Lab
                </a>
              </li>
              <li>
                <a href="#showcase" className="hover:text-cyan-400 transition-colors">
                  Selected Works
                </a>
              </li>
              <li>
                <a href="#architecture" className="hover:text-cyan-400 transition-colors">
                  Technical Architecture
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-300">
              Repository & Creator
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <a
                href="https://github.com/YungCopelCreatives/Open-Success-3D-website"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <Github className="w-4 h-4" />
                YungCopelCreatives / Open-Success-3D-website
              </a>
              <p className="text-slate-400">
                Crafted by Cebo Mlotshwa (YungCopel)
              </p>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Status: Operational 60 FPS
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div>
            &copy; {new Date().getFullYear()} Open Success • YungCopelCreatives. Apache 2.0 License.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
            id="footer-back-to-top"
          >
            <span>Ascend to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
