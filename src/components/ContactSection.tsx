import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Send, CheckCircle2, MessageSquare, Mail, Sparkles, User, HelpCircle } from 'lucide-react';
import { InquiryFormState } from '../types';
import { soundManager } from '../utils/audio';

export const ContactSection: React.FC = () => {
  const [formState, setFormState] = useState<InquiryFormState>({
    name: '',
    email: '',
    serviceType: 'Spatial 3D Web',
    budget: '$5,000 - $15,000',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;

    setIsSubmitting(true);
    soundManager.playClick(600);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      soundManager.playTone('success');

      // Launch celebratory particle confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#38bdf8', '#818cf8', '#c084fc', '#34d399'],
        });
      } catch {
        // Confetti fallback
      }
    }, 600);
  };

  const handleReset = () => {
    soundManager.playClick(500);
    setIsSubmitted(false);
    setFormState({
      name: '',
      email: '',
      serviceType: 'Spatial 3D Web',
      budget: '$5,000 - $15,000',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-24 relative z-10 border-t border-slate-800/80 bg-slate-950/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-cyan-400 uppercase">
              <Mail className="w-3.5 h-3.5" />
              Collaboration Portal
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              Initiate Your Next <span className="text-accent-gradient">Spatial Venture</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
              Ready to construct high-velocity 3D web applications, experiential platforms, or bespoke digital products? Let's connect.
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-5 animate-fadeIn" id="inquiry-success-message">
                <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto text-cyan-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-slate-100">
                    Transmission Received!
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Thank you, <span className="text-cyan-400 font-semibold">{formState.name}</span>. Your inquiry has been routed to the YungCopelCreatives Open Success team.
                  </p>
                </div>
                <div className="pt-4">
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-300 border border-slate-800 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" id="inquiry-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase text-slate-300 block">
                      Your Name / Entity *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="e.g. Siyanda Cebo"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                        id="inquiry-input-name"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase text-slate-300 block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="e.g. contact@yungcopel.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                      id="inquiry-input-email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Service */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase text-slate-300 block">
                      Primary Service Focus
                    </label>
                    <select
                      value={formState.serviceType}
                      onChange={(e) => setFormState({ ...formState, serviceType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors cursor-pointer"
                      id="inquiry-select-service"
                    >
                      <option value="Spatial 3D Web">Spatial 3D Web & Three.js</option>
                      <option value="Brand Engineering">Creative Brand Engineering</option>
                      <option value="Fullstack Architecture">High-Resilience Architecture</option>
                      <option value="Interactive Configurator">3D Product Configurator</option>
                    </select>
                  </div>

                  {/* Budget */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase text-slate-300 block">
                      Estimated Project Scope
                    </label>
                    <select
                      value={formState.budget}
                      onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors cursor-pointer"
                      id="inquiry-select-budget"
                    >
                      <option value="<$5,000">&lt; $5,000 (Rapid Prototype)</option>
                      <option value="$5,000 - $15,000">$5,000 - $15,000 (Production 3D Site)</option>
                      <option value="$15,000 - $40,000">$15,000 - $40,000 (Spatial Platform)</option>
                      <option value="$40,000+">$40,000+ (Enterprise Architecture)</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-slate-300 block">
                    Venture Overview / Project Vision
                  </label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Describe your vision, target timeline, or specific 3D spatial interactive requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                    id="inquiry-input-message"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:from-cyan-400 hover:via-indigo-400 hover:to-purple-500 text-slate-950 font-bold text-sm tracking-wide shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    id="submit-inquiry-btn"
                  >
                    {isSubmitting ? (
                      <span>Synchronizing transmission...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-slate-950" />
                        Transmit Inquiry to Open Success
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
