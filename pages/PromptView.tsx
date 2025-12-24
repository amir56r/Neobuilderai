
import React, { useState } from 'react';
import { Sparkles, ArrowRight, Layout, Zap, Globe, Shield, X } from 'lucide-react';

interface PromptViewProps {
  onBack: () => void;
  onSubmit: (prompt: string) => void;
}

export const PromptView: React.FC<PromptViewProps> = ({ onBack, onSubmit }) => {
  const [prompt, setPrompt] = useState('');

  const suggestions = [
    "A modern dark-mode landing page for a SaaS startup",
    "A personal portfolio with a clean glassmorphism aesthetic",
    "An e-commerce dashboard with real-time analytics",
    "A fitness app landing page with vibrant gradients"
  ];

  return (
    <div className="fixed inset-0 z-[60] bg-slate-950 flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"></div>

      <button 
        onClick={onBack}
        className="absolute top-10 right-10 p-3 hover:bg-white/5 rounded-full text-gray-400 hover:text-white transition-all z-10"
      >
        <X className="w-8 h-8" />
      </button>

      <div className="max-w-3xl w-full relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-500">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-bold mb-6">
            <Sparkles className="w-4 h-4" />
            <span>AI ARCHITECT READY</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight leading-tight">
            What are we <span className="gradient-text">building today?</span>
          </h1>
          <p className="text-gray-400 text-lg">Describe your vision in detail. The more specific you are, the better the architecture.</p>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[32px] blur opacity-20 group-focus-within:opacity-40 transition-opacity"></div>
          <textarea
            autoFocus
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. A sleek, professional cryptocurrency dashboard with live price charts and dark mode..."
            className="w-full h-48 bg-[#0f1117] border border-white/10 rounded-[32px] p-8 text-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all shadow-2xl relative z-10 resize-none leading-relaxed"
          />
          <button
            onClick={() => prompt.trim() && onSubmit(prompt)}
            disabled={!prompt.trim()}
            className="absolute bottom-6 right-6 p-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold shadow-xl shadow-indigo-600/20 active:scale-95 transition-all disabled:opacity-20 z-20 flex items-center gap-2"
          >
            Start Build
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-10">
          <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4 text-center">Inspiration suggestions</p>
          <div className="flex flex-wrap justify-center gap-3">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => setPrompt(s)}
                className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs font-bold text-gray-400 hover:text-white transition-all active:scale-95"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 text-center pt-10 border-t border-white/5 opacity-50">
          <div className="flex flex-col items-center gap-2">
             <Layout className="w-5 h-5 text-indigo-400" />
             <span className="text-[10px] font-black uppercase tracking-widest">Tailwind v4.0</span>
          </div>
          <div className="flex flex-col items-center gap-2">
             <Zap className="w-5 h-5 text-yellow-400" />
             <span className="text-[10px] font-black uppercase tracking-widest">Instant Preview</span>
          </div>
          <div className="flex flex-col items-center gap-2">
             <Globe className="w-5 h-5 text-blue-400" />
             <span className="text-[10px] font-black uppercase tracking-widest">Edge Deployment</span>
          </div>
        </div>
      </div>
    </div>
  );
};
