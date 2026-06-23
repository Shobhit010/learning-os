import React, { useState } from 'react';
import { useLearningOS } from '../context/LearningOSContext';
import { 
  Compass, BookOpen, GraduationCap, Code2, 
  FileText, BarChart3, Calendar, Brain, User, 
  Flame, Award, Search, Bell, Settings, X, ChevronRight, LogOut, Info, AlertTriangle, ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { 
    activeTab, setActiveTab, userStats, toasts, dismissToast, resetAllData, notes, books, courses, projects, skills
  } = useLearningOS();
  
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSettings, setShowSettings] = useState(false);

  // Define tab mappings for clean iterative sidebar generation
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: Compass, color: 'text-violet-400' },
    { id: 'skills', name: 'Skills Tracker', icon: Code2, color: 'text-emerald-400' },
    { id: 'courses', name: 'Courses', icon: GraduationCap, color: 'text-sky-400' },
    { id: 'books', name: 'Books Shelf', icon: BookOpen, color: 'text-amber-400' },
    { id: 'projects', name: 'Projects Hub', icon: Code2, color: 'text-rose-400' },
    { id: 'notes', name: 'Second Brain', icon: FileText, color: 'text-indigo-400' },
    { id: 'analytics', name: 'Analytics', icon: BarChart3, color: 'text-teal-400' },
    { id: 'planner', name: 'Study Planner', icon: Calendar, color: 'text-orange-400' },
    { id: 'aicoach', name: 'AI Coach', icon: Brain, color: 'text-pink-400' },
    { id: 'profile', name: 'My Profile', icon: User, color: 'text-slate-400' },
  ];

  // Simple fuzzy global search results matching title strings across items
  const getSearchResults = () => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    
    const results: Array<{ id: string; tab: string; label: string; type: string }> = [];

    // Search Skills
    skills.forEach(s => {
      if (s.name.toLowerCase().includes(query)) {
        results.push({ id: s.id, tab: 'skills', label: s.name, type: '🚀 Skill' });
      }
    });

    // Search Courses
    courses.forEach(c => {
      if (c.title.toLowerCase().includes(query)) {
        results.push({ id: c.id, tab: 'courses', label: c.title, type: '🎓 Course' });
      }
    });

    // Search Books
    books.forEach(b => {
      if (b.title.toLowerCase().includes(query)) {
        results.push({ id: b.id, tab: 'books', label: b.title, type: '📚 Book' });
      }
    });

    // Search Projects
    projects.forEach(p => {
      if (p.title.toLowerCase().includes(query)) {
        results.push({ id: p.id, tab: 'projects', label: p.title, type: '🛠 Project' });
      }
    });

    // Search Notes
    notes.forEach(n => {
      if (n.title.toLowerCase().includes(query) || n.content.toLowerCase().includes(query)) {
        results.push({ id: n.id, tab: 'notes', label: n.title, type: '📝 Note' });
      }
    });

    return results.slice(0, 5);
  };

  const handleSearchResultClick = (tab: string) => {
    setActiveTab(tab);
    setShowSearch(false);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row antialiased font-sans transition-colors duration-200">
      
      {/* 1. Desktop Vertical Navigation Sidebar */}
      <aside className="hidden md:flex flex-col w-64 sleek-sidebar-bg border-r border-slate-800 p-6 flex-shrink-0 relative overflow-y-auto">
        {/* Brand identity */}
        <div className="flex items-center gap-2.5 mb-8 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <svg className="text-indigo-400 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <div>
            <span className="text-md font-bold tracking-tight bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">Learning OS</span>
            <span className="block text-[8px] font-mono tracking-widest text-indigo-400 font-semibold uppercase">Sleek Core</span>
          </div>
        </div>

        {/* HUD Quick State info inside sidebar */}
        <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 mb-6 flex flex-col gap-2 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)]">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-500" /> Growth Score
            </span>
            <span className="font-mono font-bold text-indigo-400 text-sm">{userStats.learningScore}%</span>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-[#10B981] h-full" style={{ width: `${userStats.learningScore}%` }} />
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-500">
            <span>Streak: <b className="text-amber-500">{userStats.streak.current} days</b></span>
            <span>XP: <b>{userStats.xpTotal}</b></span>
          </div>
        </div>

        {/* Sidebar link list */}
        <nav className="flex-1 space-y-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isSelected = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold transition-all group ${
                  isSelected 
                    ? 'sleek-nav-active' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent className={`w-4 h-4 transition-colors ${isSelected ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                  <span>{item.name}</span>
                </div>
                {isSelected && (
                  <motion.div layoutId="sidebar-active" className="w-1 h-1 bg-indigo-400 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Control utility */}
        <div className="mt-auto pt-6 border-t border-slate-800 text-xs">
          <button 
            onClick={() => setShowSettings(true)}
            className="w-full text-slate-400 hover:text-slate-200 flex items-center gap-3 py-2 transition-all"
          >
            <Settings className="w-4 h-4 text-slate-400" />
            <span>Workspace Settings</span>
          </button>
        </div>
      </aside>

      {/* 2. Mobile Nav Bar Header + Overlay drawer */}
      <header className="md:hidden bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-40 flex items-center justify-between">
        <div className="flex items-center gap-2" onClick={() => setActiveTab('dashboard')}>
          <div className="p-1.5 rounded-lg bg-gradient-to-tr from-violet-600 via-teal-500 to-amber-400 text-slate-950">
            <Brain className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-sm tracking-tight text-slate-200">Learning OS</span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Streak Indicator */}
          <div className="flex items-center gap-1 text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 text-xs font-bold font-mono">
            <Flame className="w-3.5 h-3.5 fill-amber-500" />
            <span>{userStats.streak.current}d</span>
          </div>
          <button 
            onClick={() => setShowSearch(true)}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700/60"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 3. Main Workspace Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-950 sleek-gradient-bg relative overflow-y-auto max-h-screen md:max-h-none">
        
        {/* Universal Application header banner on Desktop */}
        <header className="hidden md:flex justify-between items-center px-8 py-5 border-b border-slate-900 sticky top-0 bg-slate-950/80 backdrop-blur-md z-30">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-sm w-full">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Global command search (e.g. typing, books, habit)..."
                onClick={() => setShowSearch(true)}
                className="w-full bg-slate-900/60 border border-slate-800 hover:border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs font-medium text-slate-400 placeholder-slate-500 focus:outline-none focus:border-teal-500/60 transition-all cursor-pointer"
                readOnly
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Quick dashboard statistics summary */}
            <div className="flex items-center gap-3 bg-slate-900/35 border border-slate-900 p-1.5 px-3.5 rounded-full text-xs text-slate-300">
              <div className="flex items-center gap-1 border-r border-slate-800 pr-3 mr-1 text-amber-400 font-bold font-mono">
                <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{userStats.streak.current} Day Streak</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-teal-400" />
                <span className="font-mono">{userStats.xpTotal} XP accumulated</span>
              </div>
            </div>

            <button 
              onClick={() => setActiveTab('aicoach')}
              className="px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-bold hover:bg-pink-500/20 transition-all flex items-center gap-1.5 animate-pulse"
            >
              <Brain className="w-3.5 h-3.5" /> AI Coach Active
            </button>
          </div>
        </header>

        {/* Scrollable View Content Zone */}
        <div className="p-4 md:p-8 flex-1 pb-24 md:pb-8">
          {children}
        </div>
      </main>

      {/* 4. Mobile Bottom Nav Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 py-1.5 px-3 z-40 flex justify-between items-center text-slate-400">
        {[
          { id: 'dashboard', name: 'Home', icon: Compass },
          { id: 'skills', name: 'Skills', icon: Code2 },
          { id: 'notes', name: 'Brain', icon: FileText },
          { id: 'aicoach', name: 'Coach', icon: Brain },
          { id: 'profile', name: 'Profile', icon: User },
        ].map((item) => {
          const IconComponent = item.icon;
          const isSelected = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex-1 flex flex-col items-center justify-center py-1 gap-1 text-[10px] font-medium transition-colors ${
                isSelected ? 'text-teal-400 font-bold' : 'hover:text-slate-200'
              }`}
            >
              <IconComponent className={`w-4 h-4 ${isSelected ? 'text-teal-400 animate-pulse' : ''}`} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* 5. Awwwards-certified notification Toasts (gloriously floating overlay) */}
      <div className="fixed bottom-20 md:bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full px-4 md:px-0">
        <AnimatePresence>
          {toasts.map((toast) => {
            const isLvl = toast.type === 'levelup';
            const isAch = toast.type === 'achievement';
            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                className={`w-full p-4 rounded-2xl border backdrop-blur-md flex items-start gap-3.5 shadow-2xl ${
                  isLvl 
                    ? 'bg-amber-950/90 border-amber-500/40 text-amber-100 shadow-amber-950/20' 
                    : isAch 
                      ? 'bg-purple-950/90 border-purple-500/40 text-purple-100 shadow-purple-950/20' 
                      : 'bg-slate-900/95 border-slate-800 text-slate-100'
                }`}
              >
                <div className={`p-2 rounded-xl flex-shrink-0 ${
                  isLvl ? 'bg-amber-500/10 text-amber-400' : isAch ? 'bg-purple-500/10 text-purple-400' : 'bg-teal-500/10 text-teal-400'
                }`}>
                  <Award className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h5 className="text-xs font-black uppercase font-sans tracking-tight">{toast.title}</h5>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">{toast.message}</p>
                </div>
                <button 
                  onClick={() => dismissToast(toast.id)}
                  className="text-slate-400 hover:text-slate-100 transition-colors p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* 6. Modifying global parameters (Settings modal drawer) */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md overflow-hidden relative shadow-2xl"
          >
            <div className="p-5 border-b border-slate-805 flex justify-between items-center bg-slate-950/20">
              <h4 className="font-bold text-slate-100 flex items-center gap-2"><Settings className="w-4 h-4 text-slate-400" /> Space Core settings</h4>
              <button onClick={() => setShowSettings(false)} className="text-slate-400 hover:text-slate-100 p-1"><X className="w-4 h-4" /></button>
            </div>
            
            <div className="p-5 space-y-4">
              <div>
                <span className="block text-[11px] font-mono text-slate-500 uppercase tracking-wide">Developer Actions</span>
                <p className="text-xs text-slate-400 mt-1">Danger zone parameters allowing to reset the complete local tracking parameters back to standard factory settings.</p>
                <button
                  onClick={() => {
                    if (confirm("This will erase all active books, notes, hours, achievements, and streaks. Proceed?")) {
                      resetAllData();
                      setShowSettings(false);
                    }
                  }}
                  className="mt-3.5 w-full py-2 px-4 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <AlertTriangle className="w-4 h-4" /> Reset Workspace Database
                </button>
              </div>

              <div className="pt-4 border-t border-slate-800 text-xs text-slate-500 space-y-1.5">
                <p>🎓 <b>Framework</b>: React 19 + Express Full-Stack VM</p>
                <p>⚙️ <b>Storage</b>: local browser storage synced</p>
                <p>🤖 <b>AI Insights</b>: Google Gemini model powered</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* 7. command palette search console */}
      {showSearch && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center p-4 pt-16">
          <motion.div 
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden relative shadow-2xl"
          >
            <div className="p-4 border-b border-slate-800 flex items-center gap-3">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Fuzzy search matching books, courses, notes, tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
                autoFocus
              />
              <button 
                onClick={() => setShowSearch(false)}
                className="p-1 text-slate-400 hover:text-slate-100 rounded bg-slate-800"
              >
                esc
              </button>
            </div>

            <div className="p-2.5 max-h-60 overflow-y-auto">
              {!searchQuery && (
                <div className="p-6 text-center text-slate-500 space-y-2">
                  <p className="text-xs">Type to initiate fuzzy searches across database entity indices...</p>
                  <div className="flex gap-2 justify-center">
                    {['typescript', 'habits', 'design', 'react'].map(t => (
                      <button 
                        key={t}
                        onClick={() => setSearchQuery(t)}
                        className="px-2 py-0.5 rounded border border-slate-800 hover:border-slate-700 bg-slate-950 text-[10px] font-mono text-slate-300"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchQuery && getSearchResults().length === 0 && (
                <p className="p-6 text-xs text-center text-slate-500">No indexing records matches current query.</p>
              )}

              {getSearchResults().map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleSearchResultClick(item.tab)}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/60 transition-all text-left text-xs mb-1"
                >
                  <span className="text-slate-200 font-medium">{item.label}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800/60">{item.type}</span>
                </button>
              ))}
            </div>
            
            <div className="p-3 border-t border-slate-800/60 bg-slate-950/60 text-[10px] text-slate-500 flex justify-between">
              <span>Use scroll lists for deep directories</span>
              <span>Learning OS Indexer</span>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
};
