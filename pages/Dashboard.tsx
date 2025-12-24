
import React from 'react';
import { Plus, Search, MoreVertical, ExternalLink, Calendar, Code, Layout as LayoutIcon } from 'lucide-react';
import { Project } from '../types';

interface DashboardProps {
  projects: Project[];
  onOpenProject: (id: string) => void;
  onCreateProject: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ projects, onOpenProject, onCreateProject }) => {
  return (
    <div className="min-h-screen pt-28 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black mb-2 tracking-tight">Your Projects</h1>
            <p className="text-gray-400 text-sm">Design, ship, and scale your applications with AI intelligence.</p>
          </div>
          <button 
            onClick={onCreateProject}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xl shadow-indigo-600/20"
          >
            <Plus className="w-5 h-5" />
            Create Project
          </button>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search your library..." 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-4 focus:ring-2 focus:ring-indigo-500/50 focus:outline-none transition-all placeholder:text-gray-600 shadow-inner"
          />
        </div>

        {projects.length === 0 ? (
          <div className="py-32 text-center glass rounded-[40px] border border-dashed border-white/10 animate-in fade-in slide-in-from-top-4">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-500/5 rounded-3xl border border-indigo-500/10 mb-8">
              <LayoutIcon className="w-10 h-10 text-indigo-500/50" />
            </div>
            <h3 className="text-2xl font-black mb-3 tracking-tight">Start your first build</h3>
            <p className="text-gray-400 mb-10 max-w-sm mx-auto">Describe your idea or upload a reference. NeoBuild will handle the architecture and deployment.</p>
            <button 
              onClick={onCreateProject}
              className="px-10 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/20 active:scale-95"
            >
              Launch Builder
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="group glass rounded-[32px] border border-white/10 overflow-hidden hover:border-indigo-500/50 transition-all hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] cursor-pointer animate-in fade-in"
                onClick={() => onOpenProject(project.id)}
              >
                <div className="aspect-[16/10] bg-slate-900 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                      <span className="text-[10px] font-black tracking-widest text-green-500 uppercase">Production Active</span>
                    </div>
                  </div>
                  <div className="absolute top-6 right-6 flex gap-2">
                    <button className="p-3 bg-black/50 backdrop-blur-xl border border-white/10 rounded-xl hover:bg-black/80 transition-all hover:scale-105">
                      <ExternalLink className="w-4 h-4 text-white" />
                    </button>
                    <button className="p-3 bg-black/50 backdrop-blur-xl border border-white/10 rounded-xl hover:bg-black/80 transition-all hover:scale-105">
                      <MoreVertical className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-black mb-2 group-hover:text-indigo-400 transition-colors tracking-tight">{project.name}</h3>
                  <p className="text-gray-500 text-xs line-clamp-2 mb-8 font-medium leading-relaxed">{project.description}</p>
                  <div className="flex items-center justify-between pt-6 border-t border-white/5 text-[10px] text-gray-500 font-black uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(project.updatedAt).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 text-indigo-400">
                      <Code className="w-3.5 h-3.5" />
                      React + Tailwind
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Quick Add Card */}
            <div 
              onClick={onCreateProject}
              className="group border-2 border-dashed border-white/5 hover:border-indigo-500/30 rounded-[32px] flex flex-col items-center justify-center p-12 transition-all hover:bg-indigo-500/5 cursor-pointer"
            >
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-all group-hover:scale-110">
                <Plus className="w-8 h-8 text-gray-600 group-hover:text-white" />
              </div>
              <span className="text-sm font-bold text-gray-500 group-hover:text-indigo-400">Add New Project</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
