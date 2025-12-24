
import React, { useState } from 'react';
import { Layout, Rocket, User as UserIcon, LogOut, Code, ChevronDown, Settings, CreditCard } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  user: User | null;
  onLogout: () => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage, user, onLogout, onOpenAuth }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onNavigate('landing')}
        >
          <div className="bg-indigo-600 p-2 rounded-lg group-hover:scale-110 transition-transform shadow-lg shadow-indigo-600/20">
            <Layout className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">NeoBuild<span className="text-indigo-400">AI</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <button onClick={() => onNavigate('dashboard')} className={`hover:text-white transition-colors ${currentPage === 'dashboard' ? 'text-white' : ''}`}>Dashboard</button>
          <button onClick={() => onNavigate('builder')} className={`hover:text-white transition-colors ${currentPage === 'builder' ? 'text-white' : ''}`}>Builder</button>
          <button className="hover:text-white transition-colors">Templates</button>
          <button className="hover:text-white transition-colors">Pricing</button>
        </div>

        <div className="flex items-center gap-4 relative">
          {user ? (
            <div className="flex items-center gap-3">
              <button 
                onClick={() => onNavigate('builder')}
                className="hidden md:flex bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-full text-xs font-bold items-center gap-2 transition-all hover:shadow-lg hover:shadow-indigo-500/25 active:scale-95"
              >
                <Rocket className="w-4 h-4" />
                Build New
              </button>
              
              <div className="relative">
                <button 
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 p-1 pl-2 pr-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all"
                >
                  <img src={user.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} alt="Avatar" className="w-7 h-7 rounded-full bg-indigo-500" />
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showDropdown && (
                  <>
                    <div className="fixed inset-0 z-[-1]" onClick={() => setShowDropdown(false)}></div>
                    <div className="absolute right-0 mt-2 w-56 glass border border-white/10 rounded-2xl shadow-2xl py-2 overflow-hidden animate-in fade-in slide-in-from-top-2">
                      <div className="px-4 py-3 border-b border-white/5 mb-1">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Signed in as</p>
                        <p className="text-sm font-bold text-white truncate">{user.email}</p>
                      </div>
                      <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
                        <UserIcon className="w-4 h-4" /> Profile
                      </button>
                      <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
                        <CreditCard className="w-4 h-4" /> Subscription
                      </button>
                      <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
                        <Settings className="w-4 h-4" /> Settings
                      </button>
                      <div className="h-px bg-white/5 my-1"></div>
                      <button 
                        onClick={() => { onLogout(); setShowDropdown(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-colors"
                      >
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ) : (
            <>
              <button 
                onClick={onOpenAuth}
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors px-3 py-2"
              >
                Sign In
              </button>
              <button 
                onClick={onOpenAuth}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all hover:shadow-lg hover:shadow-indigo-500/25 active:scale-95"
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
