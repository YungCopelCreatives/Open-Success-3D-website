import React, { useState } from 'react';
import { ShowcaseProject } from '../types';
import { ExternalLink, Layers, Sparkles, CheckCircle2, X, ArrowUpRight } from 'lucide-react';
import { soundManager } from '../utils/audio';

export const ShowcaseSection: React.FC = () => {
  const [activeModalProject, setActiveModalProject] = useState<ShowcaseProject | null>(null);

  const projects: ShowcaseProject[] = [
    {
      id: 'aetheria',
      title: 'Aetheria Spatial Experience',
      tagline: 'Immersive 3D Digital Art & Metaverse Pavilion',
      category: '3D Web',
      description:
        'A real-time WebGL gallery allowing collectors to explore holographic digital sculptures in a zero-gravity environment with spatial audio and procedural light refractions.',
      gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
      tags: ['Three.js', 'Custom Shaders', 'Web Audio API', 'React 18'],
      stats: [
        { label: 'Active Users', value: '45,000+' },
        { label: 'Avg Session', value: '7.8 mins' },
        { label: 'Frame Rate', value: '60 FPS' },
      ],
      highlights: [
        'Custom GLSL fragment shaders simulating subsurface crystal light scattering',
        'Dynamic spatial audio synthesis reacting to user camera velocity',
        'Sub-second asset streaming with progressive Draco geometry compression',
      ],
    },
    {
      id: 'nova-spatial',
      title: 'Nova Volumetric FinTech',
      tagline: '3D High-Density Data Constellation',
      category: 'Spatial UI',
      description:
        'Translates multi-dimensional financial data and liquidity pools into an interactive 3D cluster, enabling quantitative analysts to detect market anomalies instantaneously.',
      gradient: 'from-indigo-500/20 via-purple-500/10 to-transparent',
      tags: ['WebGL 2.0', 'InstancedMesh', 'TypeScript', 'Tailwind'],
      stats: [
        { label: 'Data Points', value: '100,000+' },
        { label: 'Latency', value: '< 15ms' },
        { label: 'Conversion', value: '+320%' },
      ],
      highlights: [
        'GPU-instanced rendering of 100,000 concurrent vector nodes',
        'Real-time filter queries executing at 60 FPS without DOM thrashing',
        'Accessible color space with WCAG AA compliance even in 3D perspective',
      ],
    },
    {
      id: 'kinetics',
      title: 'Kinetics Autonomous Robot Configurator',
      tagline: 'Interactive Industrial Hardware Customizer',
      category: 'Creative Tech',
      description:
        'Enterprise 3D product configurator for next-generation automated robotics, enabling engineering teams to test payload arms and degrees of freedom in real time.',
      gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
      tags: ['Kinematics', 'Three.js', 'PBR Materials', 'Vite'],
      stats: [
        { label: 'Render Latency', value: '16.6ms' },
        { label: 'Inquiry Rate', value: '+410%' },
        { label: 'Model Quality', value: '4K PBR' },
      ],
      highlights: [
        'Inverse kinematics engine calculated client-side in Web Workers',
        'Physical material switching with realistic roughness and metalness maps',
        'One-click export of engineering configurations to CAD formats',
      ],
    },
    {
      id: 'vanguard-arch',
      title: 'Vanguard Kinetic Architecture',
      tagline: 'Solar-Responsive Architectural Showcase',
      category: 'Digital Product',
      description:
        'A spatial exploration platform for sustainable modular pavilions, simulating daylight cycles, shadow falloffs, and thermal airflow across the structure.',
      gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
      tags: ['Shadow Maps', 'Lighting Engine', 'Spatial UI', 'Three.js'],
      stats: [
        { label: 'Daylight Sim', value: 'Real-time' },
        { label: 'Engagement', value: '3.4x' },
        { label: 'Load Time', value: '0.6s' },
      ],
      highlights: [
        'Real-time sun vector calculation mapped to geographic coordinates',
        'Interactive floorplan slicing and structural wireframe peel modes',
        'Smooth touch orbit controls with responsive pan and zoom gestures',
      ],
    },
  ];

  const handleOpenModal = (project: ShowcaseProject) => {
    soundManager.playTone('high');
    setActiveModalProject(project);
  };

  const handleCloseModal = () => {
    soundManager.playClick(440);
    setActiveModalProject(null);
  };

  return (
    <section id="showcase" className="py-24 relative z-10 border-t border-slate-800/80 bg-slate-950/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-purple-400 uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Excellence Portfolio
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              Selected 3D Spatial <span className="text-accent-gradient">Productions</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl">
              Explore key digital architecture, interactive 3D platforms, and experiential products engineered for peak engagement and performance.
            </p>
          </div>
          <div className="text-xs font-mono text-slate-400">
            Click any project to inspect case architecture
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleOpenModal(project)}
              className="group glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between hover:-translate-y-1 shadow-lg hover:shadow-cyan-500/10"
              id={`project-card-${project.id}`}
            >
              {/* Background ambient gradient glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity`} />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-slate-900/90 text-cyan-300 border border-slate-700/80">
                    {project.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/40 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-100 group-hover:text-cyan-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-1">
                    {project.tagline}
                  </p>
                  <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-800/80">
                  {project.stats.map((st, i) => (
                    <div key={i} className="text-center">
                      <div className="font-display font-bold text-sm text-slate-100">
                        {st.value}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900/80 text-slate-300 border border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 pt-6 mt-6 border-t border-slate-800/60 flex items-center justify-between text-xs font-semibold text-cyan-400">
                <span>View Full Case Study</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel max-w-2xl w-full rounded-2xl border border-slate-700 p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={handleCloseModal}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 transition-colors"
              id="close-case-modal-btn"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  {activeModalProject.category}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-100">
                  {activeModalProject.title}
                </h3>
                <p className="text-sm font-mono text-slate-400">
                  {activeModalProject.tagline}
                </p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {activeModalProject.description}
              </p>

              {/* Stats overview */}
              <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                {activeModalProject.stats.map((st, i) => (
                  <div key={i} className="text-center">
                    <div className="font-display font-bold text-lg text-cyan-400">
                      {st.value}
                    </div>
                    <div className="text-xs text-slate-400 font-mono mt-0.5">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Architectural Highlights */}
              <div className="space-y-3">
                <h4 className="font-display font-semibold text-sm text-slate-200 uppercase tracking-wider">
                  Engine & System Highlights
                </h4>
                <div className="space-y-2">
                  {activeModalProject.highlights.map((hl, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack pills */}
              <div className="pt-2">
                <span className="text-xs font-mono uppercase text-slate-400 block mb-2">
                  Integrated Technologies:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.tags.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800 text-cyan-300 border border-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  onClick={handleCloseModal}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition-colors"
                >
                  Close Case Study
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
