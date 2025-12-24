
import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Monitor, Tablet, Smartphone, Code as CodeIcon, Eye, Download, Rocket, 
  ChevronLeft, Sparkles, RefreshCw, Trash2, Copy, Camera, Image as ImageIcon, 
  ExternalLink, Info, Loader2, Search, CheckCircle2, Globe, ShieldCheck, Zap,
  X, Share2, QrCode, History as HistoryIcon, Clock, ChevronRight, RotateCcw
} from 'lucide-react';
import { Canvas } from '../components/Canvas';
import { generateWebsite, GenerationResult } from '../services/geminiService';
import { Project, ChatMessage, ProjectVersion } from '../types';

interface BuilderProps {
  initialProject?: Project;
  initialPrompt?: string | null;
  onBack: () => void;
  onSave: (project: Project) => void;
}

export const Builder: React.FC<BuilderProps> = ({ initialProject, initialPrompt, onBack, onSave }) => {
  const [html, setHtml] = useState(initialProject?.html || '');
  const [history, setHistory] = useState<ProjectVersion[]>(initialProject?.history || []);
  const [showHistory, setShowHistory] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: 'assistant', 
      content: initialPrompt 
        ? `Architecting your project: "${initialPrompt}"...`
        : 'I am your NeoBuild architect. Describe your vision, or upload a reference to begin.',
      timestamp: Date.now() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [projectName, setProjectName] = useState(initialProject?.name || 'New SaaS Project');
  const [sources, setSources] = useState<{ uri: string; title: string }[]>([]);
  const [attachedImage, setAttachedImage] = useState<{ data: string; mimeType: string } | null>(null);

  // Deployment States
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployStep, setDeployStep] = useState(0);
  const [isLive, setIsLive] = useState(false);
  const [liveUrl, setLiveUrl] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hasTriggeredInitial = useRef(false);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isGenerating]);

  // Handle initial prompt from PromptView
  useEffect(() => {
    if (initialPrompt && !initialProject && !hasTriggeredInitial.current) {
      hasTriggeredInitial.current = true;
      handleGenerate(initialPrompt);
    }
  }, [initialPrompt]);

  // Autosave logic
  const performSave = async (currentHtml: string, currentHistory: ProjectVersion[]) => {
    setIsSyncing(true);
    const updatedProject: Project = {
      id: initialProject?.id || Math.random().toString(36).substr(2, 6),
      name: projectName,
      description: messages.find(m => m.role === 'user')?.content || initialPrompt || 'AI Powered SaaS',
      html: currentHtml,
      css: '',
      updatedAt: new Date().toISOString(),
      previewUrl: liveUrl,
      history: currentHistory
    };
    await onSave(updatedProject);
    setIsSyncing(false);
  };

  const addVersionToHistory = (newHtml: string, label?: string) => {
    if (!newHtml) return;
    const version: ProjectVersion = {
      id: Math.random().toString(36).substr(2, 9),
      html: newHtml,
      timestamp: Date.now(),
      label
    };
    const newHistory = [version, ...history].slice(0, 50);
    setHistory(newHistory);
    return newHistory;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = (event.target?.result as string).split(',')[1];
        setAttachedImage({ data: base64, mimeType: file.type });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async (overridePrompt?: string) => {
    const currentInput = overridePrompt || input;
    if ((!currentInput.trim() && !attachedImage) || isGenerating) return;

    let updatedHistory = history;
    if (html) {
      updatedHistory = addVersionToHistory(html, overridePrompt || currentInput) || history;
    }

    if (!overridePrompt) {
      setMessages(prev => [...prev, { 
        role: 'user', 
        content: currentInput || (attachedImage ? "[Ref Image]" : ""), 
        timestamp: Date.now() 
      }]);
    }
    
    const currentImg = attachedImage;
    setInput('');
    setAttachedImage(null);
    setIsGenerating(true);

    try {
      const result: GenerationResult = await generateWebsite(currentInput || "Improve this UI", html, currentImg || undefined);
      setHtml(result.html);
      if (result.sources) setSources(result.sources);
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `Architecture updated. Check the live preview for the latest refinements.`,
        timestamp: Date.now() 
      }]);
      
      // Save result to backend
      await performSave(result.html, updatedHistory);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'I encountered an issue. Let\'s try that again.',
        timestamp: Date.now() 
      }]);
    } finally {
      setIsGenerating(false);
    }
  };

  const revertToVersion = async (version: ProjectVersion) => {
    const updatedHistory = addVersionToHistory(html, "Pre-revert snapshot") || history;
    setHtml(version.html);
    setMessages(prev => [...prev, {
      role: 'system',
      content: `Workspace reverted to version from ${new Date(version.timestamp).toLocaleTimeString()}`,
      timestamp: Date.now()
    }]);
    setShowHistory(false);
    await performSave(version.html, updatedHistory);
  };

  const startDeployment = async () => {
    setIsDeploying(true);
    setDeployStep(1);
    await new Promise(r => setTimeout(r, 1200));
    setDeployStep(2);
    await new Promise(r => setTimeout(r, 1500));
    setDeployStep(3);
    await new Promise(r => setTimeout(r, 1000));
    
    const id = initialProject?.id || Math.random().toString(36).substr(2, 6);
    const url = `https://${projectName.toLowerCase().replace(/\s+/g, '-')}-${id}.neobuild.app`;
    
    setLiveUrl(url);
    setIsLive(true);
    setIsDeploying(false);
    
    await performSave(html, history);
  };

  const handleExport = () => {
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectName.toLowerCase().replace(/\s+/g, '-')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatRelativeTime = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    if (diff < 60000) return 'just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-screen flex flex-col pt-16 overflow-hidden bg-slate-950">
      {/* Header */}
      <div className="glass px-6 py-2 border-b border-white/10 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-400" />
          </button>
          <div className="flex flex-col">
            <input 
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="bg-transparent text-sm font-bold focus:outline-none border-b border-transparent focus:border-indigo-500 w-48"
            />
            <div className="flex items-center gap-2">
              <span className={`text-[10px] flex items-center gap-1 font-bold ${isLive ? 'text-green-500' : 'text-indigo-400 animate-pulse'}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${isLive ? 'bg-green-500' : 'bg-indigo-500'}`}></div>
                {isLive ? 'STAGED ON EDGE' : 'LIVE DRAFT'}
              </span>
              {isSyncing && (
                <span className="text-[10px] text-gray-500 flex items-center gap-1">
                  <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                  SYNCING...
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
          {[
            { id: 'desktop', icon: <Monitor className="w-4 h-4" /> },
            { id: 'tablet', icon: <Tablet className="w-4 h-4" /> },
            { id: 'mobile', icon: <Smartphone className="w-4 h-4" /> }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setDevice(item.id as any)}
              className={`p-2 rounded-lg transition-all ${device === item.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-gray-400 hover:text-white'}`}
            >
              {item.icon}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className={`p-2.5 rounded-xl border transition-all flex items-center gap-2 text-xs font-bold ${showHistory ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'}`}
            title="Version History"
          >
            <HistoryIcon className="w-4 h-4" />
            History
          </button>
          <div className="w-px h-6 bg-white/10 mx-1"></div>
          <button 
            onClick={() => setViewMode(viewMode === 'preview' ? 'code' : 'preview')}
            className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold flex items-center gap-2 transition-all"
          >
            {viewMode === 'preview' ? <CodeIcon className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {viewMode === 'preview' ? 'Editor' : 'Preview'}
          </button>
          <button 
            onClick={startDeployment}
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xl shadow-indigo-600/30 active:scale-95 transition-all"
          >
            <Rocket className="w-3.5 h-3.5" />
            Launch Site
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Version History Sidebar */}
        {showHistory && (
          <div className="absolute top-0 right-0 bottom-0 w-80 glass border-l border-white/10 z-40 animate-in slide-in-from-right duration-300 shadow-[-20px_0_50px_rgba(0,0,0,0.5)]">
            <div className="flex flex-col h-full">
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Version History
                </h3>
                <button onClick={() => setShowHistory(false)} className="p-1 hover:bg-white/5 rounded-lg transition-colors">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {history.length === 0 ? (
                  <div className="py-20 text-center opacity-20">
                    <RotateCcw className="w-10 h-10 mx-auto mb-4" />
                    <p className="text-xs font-bold uppercase tracking-widest">No previous versions</p>
                  </div>
                ) : (
                  history.map((v, i) => (
                    <div 
                      key={v.id} 
                      className="group p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all cursor-pointer hover:bg-indigo-500/5"
                      onClick={() => revertToVersion(v)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{formatRelativeTime(v.timestamp)}</span>
                        {i === 0 && <span className="px-1.5 py-0.5 bg-indigo-500/20 text-indigo-400 text-[8px] font-black rounded uppercase">Previous</span>}
                      </div>
                      <p className="text-[11px] text-indigo-100/70 font-medium line-clamp-2 leading-relaxed mb-3 italic">
                        "{v.label || 'Modified in Editor'}"
                      </p>
                      <button className="w-full py-2 bg-white/5 group-hover:bg-indigo-600 group-hover:text-white border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                        Revert to this
                      </button>
                    </div>
                  ))
                )}
              </div>
              <div className="p-4 bg-white/[0.02] border-t border-white/10 text-[9px] text-gray-500 text-center font-bold uppercase tracking-tighter">
                NeoBuild stores up to 50 versions locally
              </div>
            </div>
          </div>
        )}

        {/* Deployment Modal Overlay */}
        {isDeploying && (
          <div className="absolute inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-6">
            <div className="w-full max-w-md glass p-8 rounded-[32px] border border-white/10 shadow-2xl animate-in zoom-in-95 duration-200">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mb-6 relative">
                  <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
                  <div className="absolute inset-0 rounded-full border-2 border-indigo-500 border-t-transparent animate-[spin_3s_linear_infinite]"></div>
                </div>
                <h3 className="text-2xl font-black mb-2 tracking-tight">Deploying to Edge</h3>
                <p className="text-gray-400 text-sm mb-8">NeoBuild is shipping your application to our global delivery network.</p>
                
                <div className="w-full space-y-4 text-left">
                  {[
                    { label: 'Provisioning Cloud Instances', step: 1 },
                    { label: 'Optimizing Assets & Tailwind JIT', step: 2 },
                    { label: 'Propagating to Global Nodes', step: 3 }
                  ].map((s) => (
                    <div key={s.step} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                        deployStep > s.step ? 'bg-green-500 border-green-500' : 
                        deployStep === s.step ? 'border-indigo-500' : 'border-white/10'
                      }`}>
                        {deployStep > s.step ? <CheckCircle2 className="w-3.5 h-3.5 text-white" /> : 
                         deployStep === s.step ? <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></div> : null}
                      </div>
                      <span className={`text-xs font-medium ${deployStep === s.step ? 'text-white' : 'text-gray-500'}`}>
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Success Modal */}
        {isLive && !isDeploying && (
          <div className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-6">
            <div className="w-full max-w-2xl glass rounded-[40px] border border-indigo-500/30 shadow-[0_0_50px_rgba(79,70,229,0.2)] overflow-hidden animate-in slide-in-from-bottom-8">
              <div className="bg-indigo-600/10 p-12 text-center relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <button onClick={() => setIsLive(false)} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="inline-flex items-center justify-center w-24 h-24 bg-green-500 rounded-full mb-8 shadow-2xl shadow-green-500/40 animate-bounce">
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-4xl font-black text-white mb-4 tracking-tighter">Your site is live!</h2>
                <p className="text-indigo-200/70 text-lg max-w-md mx-auto mb-8 font-medium">Successfully deployed to our global edge network. It's time to share your masterpiece.</p>
                
                <div className="flex items-center gap-2 bg-black/40 p-2 pl-6 rounded-2xl border border-white/10 max-w-md mx-auto mb-10 group">
                  <Globe className="w-5 h-5 text-indigo-400" />
                  <span className="flex-1 text-sm font-bold truncate text-indigo-100">{liveUrl}</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(liveUrl)}
                    className="p-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white transition-all active:scale-95"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <button className="flex flex-col items-center gap-3 p-6 glass rounded-3xl hover:bg-white/10 transition-all">
                    <div className="p-3 bg-blue-500/20 rounded-2xl"><Share2 className="w-5 h-5 text-blue-400" /></div>
                    <span className="text-[10px] font-black uppercase tracking-widest">Share</span>
                  </button>
                  <button className="flex flex-col items-center gap-3 p-6 glass rounded-3xl hover:bg-white/10 transition-all">
                    <div className="p-3 bg-purple-500/20 rounded-2xl"><QrCode className="w-5 h-5 text-purple-400" /></div>
                    <span className="text-[10px] font-black uppercase tracking-widest">QR Preview</span>
                  </button>
                  <button className="flex flex-col items-center gap-3 p-6 glass rounded-3xl hover:bg-white/10 transition-all">
                    <div className="p-3 bg-amber-500/20 rounded-2xl"><ShieldCheck className="w-5 h-5 text-amber-400" /></div>
                    <span className="text-[10px] font-black uppercase tracking-widest">SSL Info</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Left: AI Control Panel */}
        <div className="w-[420px] border-r border-white/10 flex flex-col glass relative z-10 shadow-2xl">
          <div className="p-5 border-b border-white/10 bg-white/[0.02] flex items-center justify-between">
            <h2 className="text-xs font-black tracking-widest uppercase flex items-center gap-2 text-indigo-400">
              <Sparkles className="w-4 h-4" />
              NeoBuild Agent
            </h2>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-[13px] leading-relaxed shadow-sm ${
                  msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 
                  msg.role === 'system' ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 italic text-[11px] rounded-none w-full text-center' :
                  'bg-white/5 border border-white/10 text-gray-200 rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isGenerating && (
              <div className="flex flex-col gap-3 animate-pulse items-start">
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl rounded-tl-none w-full">
                  <div className="flex items-center gap-3 text-xs text-indigo-300 font-bold mb-4">
                    <Zap className="w-4 h-4 animate-bounce" />
                    GENERATING DESIGN SYSTEM...
                  </div>
                  <div className="space-y-2">
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 w-1/3 animate-[loading_2s_infinite]"></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-600 font-bold">
                      <span>PARSING DOM</span>
                      <span>68%</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-5 border-t border-white/10 bg-black/40">
            {attachedImage && (
              <div className="mb-4 flex items-center gap-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl animate-in slide-in-from-bottom-2">
                <div className="w-14 h-14 rounded-xl bg-cover bg-center border border-white/10 shadow-lg" style={{ backgroundImage: `url(data:${attachedImage.mimeType};base64,${attachedImage.data})` }}></div>
                <div className="flex-1">
                  <p className="text-[11px] font-black text-indigo-400 uppercase tracking-tight">Referencing Visuals</p>
                  <p className="text-[10px] text-gray-500">Extracting UI patterns...</p>
                </div>
                <button onClick={() => setAttachedImage(null)} className="p-2 hover:bg-white/10 rounded-xl">
                  <X className="w-4 h-4 text-red-400" />
                </button>
              </div>
            )}
            <div className="flex items-center gap-2 mb-4">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-gray-400 hover:text-white transition-all"
              >
                <ImageIcon className="w-4 h-4" />
              </button>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
              <button className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-gray-400 hover:text-white transition-all">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="relative">
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleGenerate())}
                placeholder="Message NeoBuild..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-5 pr-14 text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500/50 min-h-[120px] resize-none placeholder:text-gray-600 leading-relaxed shadow-inner"
              />
              <button 
                onClick={() => handleGenerate()}
                disabled={(!input.trim() && !attachedImage) || isGenerating}
                className="absolute right-3.5 bottom-3.5 p-3 bg-indigo-600 rounded-2xl text-white hover:bg-indigo-500 transition-all disabled:opacity-20 shadow-lg shadow-indigo-600/30 active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Workspace */}
        <div className="flex-1 flex flex-col relative bg-[#0a0c10]">
          {viewMode === 'preview' ? (
            <Canvas html={html} device={device} />
          ) : (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="bg-black/40 px-6 py-3 border-b border-white/5 flex items-center justify-between">
                <div className="flex gap-6">
                  <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] border-b-2 border-indigo-500 pb-3 -mb-3">source.html</span>
                </div>
                <button onClick={() => navigator.clipboard.writeText(html)} className="text-[10px] font-black text-gray-500 hover:text-white flex items-center gap-2 transition-colors uppercase tracking-widest">
                  <Copy className="w-3.5 h-3.5" /> Copy Code
                </button>
              </div>
              <textarea
                value={html}
                onChange={(e) => setHtml(e.target.value)}
                onBlur={() => performSave(html, history)}
                className="flex-1 bg-black/20 text-indigo-50/70 p-12 font-mono text-[13px] leading-8 focus:outline-none resize-none selection:bg-indigo-500/30"
                spellCheck={false}
              />
            </div>
          )}
          
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
             <div className="glass px-8 py-4 rounded-[24px] border border-white/10 flex items-center gap-8 shadow-2xl animate-in fade-in slide-in-from-bottom-6">
                <button onClick={() => { addVersionToHistory(html, "Manual Reset"); setHtml(''); performSave('', history); }} className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-[0.1em] text-gray-400 hover:text-white transition-colors">
                  <RefreshCw className="w-4 h-4" /> Reset Workspace
                </button>
                <div className="w-px h-5 bg-white/10"></div>
                <button onClick={handleExport} className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-[0.1em] text-indigo-400 hover:text-indigo-300 transition-colors">
                  <Download className="w-4 h-4" /> Package HTML
                </button>
                <div className="w-px h-5 bg-white/10"></div>
                <button className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-[0.1em] text-gray-400 hover:text-white transition-colors">
                  <Info className="w-4 h-4" /> Project Config
                </button>
             </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
};
