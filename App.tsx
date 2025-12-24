
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { PromptView } from './pages/PromptView';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Builder } from './pages/Builder';
import { Project, User, SubscriptionPlan } from './types';
import { db } from './services/db';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('landing');
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isPrompting, setIsPrompting] = useState(false);
  const [initialPrompt, setInitialPrompt] = useState<string | null>(null);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load backend data on mount
  useEffect(() => {
    const initAppData = async () => {
      try {
        await db.init();
        const [user, storedProjects] = await Promise.all([
          db.getUser(),
          db.getProjects()
        ]);
        
        if (user) setCurrentUser(user);
        if (storedProjects) setProjects(storedProjects.sort((a, b) => 
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        ));
      } catch (err) {
        console.error("Backend connection failed:", err);
      } finally {
        setIsLoading(false);
      }
    };
    
    initAppData();
  }, []);

  const handleLogin = async (email: string, name: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      plan: SubscriptionPlan.FREE,
      joinedAt: new Date().toISOString()
    };
    await db.saveUser(newUser);
    setCurrentUser(newUser);
    setShowAuthModal(false);

    // If we had a pending prompt from landing, start it now
    if (pendingPrompt) {
      handlePromptSubmit(pendingPrompt);
      setPendingPrompt(null);
    } else if (currentPage === 'landing') {
      setCurrentPage('dashboard');
    }
  };

  const handleLogout = async () => {
    await db.clearUser();
    setCurrentUser(null);
    setCurrentPage('landing');
  };

  const handleNavigate = (page: string) => {
    if ((page === 'dashboard' || page === 'builder') && !currentUser) {
      setShowAuthModal(true);
      return;
    }
    
    if (page === 'builder' && !selectedProjectId) {
      setIsPrompting(true);
      return;
    }

    setCurrentPage(page);
    setSelectedProjectId(null);
    setIsPrompting(false);
  };

  const handleStartWithPrompt = (prompt?: string) => {
    if (!currentUser) {
      if (prompt) setPendingPrompt(prompt);
      setShowAuthModal(true);
      return;
    }
    
    if (prompt) {
      handlePromptSubmit(prompt);
    } else {
      setIsPrompting(true);
    }
  };

  const handleCreateProject = () => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }
    setIsPrompting(true);
  };

  const handlePromptSubmit = (prompt: string) => {
    setInitialPrompt(prompt);
    setSelectedProjectId(null);
    setIsPrompting(false);
    setCurrentPage('builder');
  };

  const handleOpenProject = (id: string) => {
    setSelectedProjectId(id);
    setInitialPrompt(null);
    setIsPrompting(false);
    setCurrentPage('builder');
  };

  const handleSaveProject = async (project: Project) => {
    await db.saveProject(project);
    setProjects(prev => {
      const exists = prev.find(p => p.id === project.id);
      if (exists) {
        return prev.map(p => p.id === project.id ? project : p);
      }
      return [project, ...prev];
    });
  };

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  if (isLoading) {
    return (
      <div className="h-screen w-screen bg-slate-950 flex flex-col items-center justify-center gap-6">
        <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-indigo-400 font-bold tracking-widest uppercase animate-pulse">Connecting to NeoBuild Cloud...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-gray-100 selection:bg-indigo-500/30">
      <Navbar 
        onNavigate={handleNavigate} 
        currentPage={currentPage} 
        user={currentUser}
        onLogout={handleLogout}
        onOpenAuth={() => setShowAuthModal(true)}
      />
      
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)} 
          onSuccess={handleLogin}
        />
      )}

      {isPrompting && (
        <PromptView 
          onBack={() => setIsPrompting(false)} 
          onSubmit={handlePromptSubmit} 
        />
      )}
      
      {currentPage === 'landing' && (
        <Landing onStart={handleStartWithPrompt} />
      )}
      
      {currentPage === 'dashboard' && (
        <Dashboard 
          projects={projects} 
          onOpenProject={handleOpenProject}
          onCreateProject={handleCreateProject}
        />
      )}
      
      {currentPage === 'builder' && (
        <Builder 
          initialProject={selectedProject}
          initialPrompt={initialPrompt}
          onBack={() => handleNavigate('dashboard')}
          onSave={handleSaveProject}
        />
      )}

      {currentPage === 'landing' && (
        <footer className="border-t border-white/5 py-12 glass relative z-10">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg shadow-lg shadow-indigo-600/20">
                <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
              </div>
              <span className="text-xl font-bold tracking-tight">NeoBuild<span className="text-indigo-400">AI</span></span>
            </div>
            <div className="flex gap-8 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
              <a href="#" className="hover:text-white transition-colors">Discord</a>
            </div>
            <p className="text-sm text-gray-500">© 2024 NeoBuild AI. Engineered for performance.</p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
