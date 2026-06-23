import React, { useState } from 'react';
import { useLearningOS } from '../context/LearningOSContext';
import { Achievement } from '../types';
import { motion } from 'motion/react';
import { 
  Award, ShieldAlert, Sparkles, CheckCircle, Flame, 
  Database, Download, Upload, User, Zap, Star, BookmarkCheck, HeartHandshake, CheckCircle2 
} from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { 
    userStats, achievements, updateUsername, skills, courses, books, projects, triggerToast 
  } = useLearningOS();

  const [usernameInput, setUsernameInput] = useState(userStats.name);
  const [showBackupArea, setShowBackupArea] = useState(false);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput.trim()) return;
    updateUsername(usernameInput);
  };

  // 1. Export entire localStorage state to text JSON
  const handleExportBackup = () => {
    try {
      const backupObj = {
        skills: localStorage.getItem('learningos_skills'),
        courses: localStorage.getItem('learningos_courses'),
        books: localStorage.getItem('learningos_books'),
        projects: localStorage.getItem('learningos_projects'),
        notes: localStorage.getItem('learningos_notes'),
        goals: localStorage.getItem('learningos_goals'),
        userStats: localStorage.getItem('learningos_userStats'),
        studySessions: localStorage.getItem('learningos_studySessions'),
        achievements: localStorage.getItem('learningos_achievements'),
        backupDate: new Date().toISOString()
      };
      
      const blob = new Blob([JSON.stringify(backupObj, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `learning_os_synapse_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      triggerToast('Backup compiled and downloaded successfully! 💾', 'success');
    } catch (e) {
      triggerToast('Err compiling system backups...', 'error');
    }
  };

  // 2. Import backup state
  const handleImportBackup = () => {
    const inputStr = prompt("Paste your Learning OS JSON backup text here to restore state:");
    if (!inputStr) return;

    try {
      const parsed = JSON.parse(inputStr);
      if (parsed.skills) localStorage.setItem('learningos_skills', parsed.skills);
      if (parsed.courses) localStorage.setItem('learningos_courses', parsed.courses);
      if (parsed.books) localStorage.setItem('learningos_books', parsed.books);
      if (parsed.projects) localStorage.setItem('learningos_projects', parsed.projects);
      if (parsed.notes) localStorage.setItem('learningos_notes', parsed.notes);
      if (parsed.goals) localStorage.setItem('learningos_goals', parsed.goals);
      if (parsed.userStats) localStorage.setItem('learningos_userStats', parsed.userStats);
      if (parsed.studySessions) localStorage.setItem('learningos_studySessions', parsed.studySessions);
      if (parsed.achievements) localStorage.setItem('learningos_achievements', parsed.achievements);
      
      triggerToast('State restored successfully! Reloading sandbox...', 'success');
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (e) {
      triggerToast('Invalid backup JSON schema structure!', 'error');
    }
  };

  const getBadgeColor = (category: string) => {
    switch (category) {
      case 'Skills': return 'from-teal-500/20 to-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Courses': return 'from-sky-500/20 to-indigo-500/10 text-sky-400 border-sky-500/30';
      case 'Books': return 'from-amber-500/20 to-orange-500/10 text-amber-500 border-amber-500/30';
      case 'Consistency': return 'from-violet-500/20 to-purple-500/10 text-purple-400 border-purple-500/30';
      default: return 'from-slate-800 to-slate-900 border-slate-700/60 text-slate-400';
    }
  };

  const unlockedCount = achievements.filter(a => a.isUnlocked).length;

  return (
    <div className="space-y-6">
      
      {/* 2. Credentials Card + Core Stats row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* User Card */}
        <div className="bg-gradient-to-tr from-slate-950 via-slate-900 to-indigo-950/40 p-6 rounded-3xl border border-slate-900 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-slate-950 font-black text-lg shadow-lg shadow-indigo-500/20">
                  {userStats.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-slate-100 text-sm leading-none">{userStats.name}</h3>
                  <span className="text-[10px] text-slate-500 font-mono mt-1 block">Level {userStats.level} Learner</span>
                </div>
              </div>

              <div className="text-right font-mono text-xs">
                <span className="text-slate-500">Cumulative XP:</span>
                <p className="text-teal-400 font-black">{userStats.xp} XP</p>
              </div>
            </div>

            {/* Level Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>Rank progression progress</span>
                <span className="text-teal-400 font-semibold">{userStats.xp % 1000} / 1000 XP</span>
              </div>
              <div className="w-full bg-slate-950 border border-slate-800 rounded-full h-2 overflow-hidden">
                <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${(userStats.xp % 1000) / 10}%` }} />
              </div>
            </div>
          </div>

          <form onSubmit={handleUpdateProfile} className="mt-8 flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <User className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                placeholder="Change screen name..."
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-300 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="py-2 px-3.5 rounded-xl bg-teal-500 hover:bg-teal-300 text-slate-950 font-bold text-xs transition-all"
            >
              Update
            </button>
          </form>
        </div>

        {/* Sync backup controls */}
        <div className="lg:col-span-2 bg-slate-900/40 border border-slate-950/80 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold block">Physical Backups</span>
            <h3 className="text-sm font-bold text-slate-200 mt-1 flex items-center gap-1.5">
              <Database className="w-4.5 h-4.5 text-emerald-400 animate-pulse" /> Sandbox Synapse Management
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Export learning databases into indexable local JSON records. Supports 1-click state resets or restore parameters any time.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <button
              onClick={handleExportBackup}
              className="flex-1 py-3 px-4 rounded-2xl border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-300 text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 text-emerald-400" /> Save Offline JSON Backup
            </button>
            <button
              onClick={handleImportBackup}
              className="flex-1 py-3 px-4 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <Upload className="w-4 h-4" /> Restore State backup
            </button>
          </div>
        </div>

      </div>

      {/* 3. Achievements Gallery Shelf */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-500">
            ACHIEVEMENTS PROGRESSION ({unlockedCount} / {achievements.length} unlocked)
          </span>
          <span className="text-[10px] text-teal-400 font-mono font-bold uppercase block">Badge multipliers active</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((badge, idx) => {
            const isUnlocked = badge.isUnlocked;
            const style = getBadgeColor(badge.category);
            
            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.04 }}
                key={badge.id}
                className={`p-4 rounded-2xl border flex items-center gap-4 transition-all relative overflow-hidden backdrop-blur-md ${
                  isUnlocked 
                    ? `bg-gradient-to-tr ${style}` 
                    : 'bg-slate-950/20 border-slate-850/60'
                }`}
              >
                {/* Visual Glow behind badge icons if unlocked */}
                {isUnlocked && (
                  <div className="absolute top-0 right-0 w-20 h-20 bg-teal-500/5 rounded-full blur-xl pointer-events-none" />
                )}

                <div className={`p-3 rounded-2xl border bg-slate-950 shadow-md ${
                  isUnlocked ? 'border-teal-500/20 text-teal-400' : 'border-slate-850 text-slate-600'
                }`}>
                  <Zap className={`w-6 h-6 ${isUnlocked ? 'fill-teal-400' : ''}`} />
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-slate-500">{badge.category}</span>
                    {isUnlocked && (
                      <span className="text-[8px] font-mono font-bold text-teal-400 bg-teal-500/10 px-1.5 rounded flex items-center gap-0.5"><CheckCircle2 className="w-2.5 h-2.5" /> +{badge.xpReward} XP</span>
                    )}
                  </div>
                  <h4 className={`text-xs font-bold font-sans mt-0.5 ${isUnlocked ? 'text-slate-100' : 'text-slate-500'}`}>{badge.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-snug mt-0.5">{badge.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
