
import React, { useState } from 'react';
import { Rocket, Sparkles, Zap, Shield, Globe, Layout, ChevronRight, Check, ArrowRight, Wand2 } from 'lucide-react';

interface LandingProps {
  onStart: (initialPrompt?: string) => void;
}

export const Landing: React.FC<LandingProps> = ({ onStart }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onStart(prompt);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-indigo-600/20 blur-[120px] rounded-full -z-10"></div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto text-center py-20 lg:pt-32 lg:pb-16 relative">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-semibold mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4" />
          <span>New: AI Engine powered by Gemini 3.0 Pro</span>
        </div>
        
        <h1 className="text-5xl lg:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
          Your vision, <br />
          <span className="gradient-text">built in seconds.</span>
        </h1>
        
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          The ultimate AI-native workspace for building premium SaaS interfaces. Describe what you want, and NeoBuild handles the rest.
        </p>

        {/* Professional Prompt Box */}
        <div className="max-w-2xl mx-auto mb-16 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 rounded-[28px] blur opacity-25 group-focus-within:opacity-50 transition duration-500"></div>
          <form 
            onSubmit={handleSubmit}
            className="relative flex items-center bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-[24px] p-2 pr-2 shadow-2xl"
          >
            <div className="pl-6 text-gray-500">
              <Wand2 className="w-5 h-5" />
            </div>
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. A dark crypto dashboard with real-time charts..." 
              className="w-full bg-transparent border-none py-5 px-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-0 text-lg"
            />
            <button 
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-indigo-600/30 shrink-0"
            >
              Generate
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
          
          <div className="mt-4 flex flex-wrap justify-center gap-2 opacity-60">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mr-2 py-1">Try:</span>
            {["SaaS Landing Page", "Fintech App", "AI Chat Interface"].map((suggestion) => (
              <button 
                key={suggestion}
                onClick={() => setPrompt(suggestion)}
                className="text-[10px] font-bold text-gray-400 hover:text-white border border-white/5 hover:border-white/20 bg-white/5 px-3 py-1 rounded-full transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Hero Image Mockup */}
        <div className="mt-8 relative animate-slide-up max-w-5xl mx-auto">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur opacity-20"></div>
          <div className="relative glass border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <div className="bg-white/5 border-b border-white/10 p-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
              </div>
              <div className="bg-black/20 rounded px-3 py-1 text-[10px] text-gray-500 font-mono flex-1 text-center">neobuild.app/project-alpha</div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426" 
              alt="Platform Preview" 
              className="w-full opacity-80"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto py-24 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Zap className="w-8 h-8 text-yellow-400" />,
              title: "Instant Generation",
              desc: "From text to production-ready Tailwind code in under 10 seconds."
            },
            {
              icon: <Globe className="w-8 h-8 text-blue-400" />,
              title: "One-Click Deploy",
              desc: "Ship to our globally distributed edge network with a single click."
            },
            {
              icon: <Shield className="w-8 h-8 text-green-400" />,
              title: "Secure & Scalable",
              desc: "Bank-grade security built into every component by default."
            }
          ].map((feature, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-colors group">
              <div className="mb-6 transform group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="max-w-7xl mx-auto py-24 text-center">
        <h2 className="text-4xl lg:text-6xl font-black mb-16">Plans for everyone</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
          <div className="p-8 rounded-3xl glass border border-white/10 flex flex-col">
            <span className="text-gray-400 font-medium mb-2">Free</span>
            <div className="text-4xl font-black mb-6">$0<span className="text-lg font-normal text-gray-500">/mo</span></div>
            <ul className="space-y-4 mb-10 flex-1">
              <li className="flex items-center gap-2 text-gray-300"><Check className="w-5 h-5 text-indigo-500" /> 3 Projects</li>
              <li className="flex items-center gap-2 text-gray-300"><Check className="w-5 h-5 text-indigo-500" /> Standard AI Model</li>
              <li className="flex items-center gap-2 text-gray-300"><Check className="w-5 h-5 text-indigo-500" /> Community Support</li>
            </ul>
            <button className="w-full py-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors font-bold">Get Started</button>
          </div>

          <div className="p-8 rounded-3xl bg-indigo-600 border border-indigo-400 shadow-2xl shadow-indigo-600/30 transform lg:scale-105 flex flex-col">
            <span className="text-indigo-200 font-medium mb-2">Pro</span>
            <div className="text-4xl font-black mb-6 text-white">$29<span className="text-lg font-normal text-indigo-200">/mo</span></div>
            <ul className="space-y-4 mb-10 flex-1">
              <li className="flex items-center gap-2 text-white"><Check className="w-5 h-5" /> Unlimited Projects</li>
              <li className="flex items-center gap-2 text-white"><Check className="w-5 h-5" /> Advanced Gemini 3.0 Pro</li>
              <li className="flex items-center gap-2 text-white"><Check className="w-5 h-5" /> Custom Domains</li>
              <li className="flex items-center gap-2 text-white"><Check className="w-5 h-5" /> Analytics Dashboard</li>
            </ul>
            <button className="w-full py-4 rounded-xl bg-white text-indigo-600 font-bold hover:bg-gray-100 transition-colors">Start 7-Day Trial</button>
          </div>

          <div className="p-8 rounded-3xl glass border border-white/10 flex flex-col">
            <span className="text-gray-400 font-medium mb-2">Enterprise</span>
            <div className="text-4xl font-black mb-6">Custom</div>
            <ul className="space-y-4 mb-10 flex-1">
              <li className="flex items-center gap-2 text-gray-300"><Check className="w-5 h-5 text-indigo-500" /> Dedicated Instances</li>
              <li className="flex items-center gap-2 text-gray-300"><Check className="w-5 h-5 text-indigo-500" /> SOC2 Compliance</li>
              <li className="flex items-center gap-2 text-gray-300"><Check className="w-5 h-5 text-indigo-500" /> Priority 24/7 Support</li>
            </ul>
            <button className="w-full py-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors font-bold">Contact Sales</button>
          </div>
        </div>
      </section>
    </div>
  );
};
