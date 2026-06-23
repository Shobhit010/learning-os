import React, { useState } from 'react';
import { useLearningOS } from '../context/LearningOSContext';
import { SkillGraph } from './SkillGraph';
import { motion } from 'motion/react';
import { 
  Code2, Plus, Sparkles, BookOpen, Clock, 
  Trash2, PlusCircle, CheckCircle2, ChevronRight, Play, Goal, Lightbulb, Compass 
} from 'lucide-react';
import { CategoryType } from '../types';

export const SkillsView: React.FC = () => {
  const { 
    skills, addSkill, incrementSkillHours, projects, logStudySession 
  } = useLearningOS();

  const [showAddForm, setShowAddForm] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<CategoryType>('Programming');
  const [newSkillColor, setNewSkillColor] = useState('blue');
  const [newSkillGoals, setNewSkillGoals] = useState('');

  const handleCreateSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    const parsedGoals = newSkillGoals
      .split('\n')
      .map((g) => g.trim())
      .filter((g) => g.length > 0);

    addSkill({
      name: newSkillName,
      category: newSkillCategory,
      goals: parsedGoals,
      relatedProjects: [],
      color: newSkillColor
    });

    // Reset Form
    setNewSkillName('');
    setNewSkillCategory('Programming');
    setNewSkillColor('blue');
    setNewSkillGoals('');
    setShowAddForm(false);
  };

  const getThemeColors = (color: string) => {
    switch (color) {
      case 'blue':
        return { text: 'text-blue-400', bg: 'bg-blue-500/10', ring: 'border-blue-500/30', fill: 'bg-blue-500' };
      case 'emerald':
        return { text: 'text-emerald-400', bg: 'bg-emerald-500/10', ring: 'border-emerald-500/30', fill: 'bg-emerald-500' };
      case 'amber':
        return { text: 'text-amber-400', bg: 'bg-amber-500/10', ring: 'border-amber-500/30', fill: 'bg-amber-500' };
      case 'purple':
        return { text: 'text-purple-400', bg: 'bg-purple-500/10', ring: 'border-purple-500/30', fill: 'bg-purple-500' };
      case 'rose':
        return { text: 'text-rose-400', bg: 'bg-rose-500/10', ring: 'border-rose-500/30', fill: 'bg-rose-500' };
      default:
        return { text: 'text-slate-400', bg: 'bg-slate-500/10', ring: 'border-slate-500/30', fill: 'bg-slate-500' };
    }
  };

  // Find related projects shipped or active for a specific skill parameter
  const getRelatedProjects = (skillId: string) => {
    return projects.filter(p => p.skillsLearned.includes(skills.find(s => s.id === skillId)?.name || ''));
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase font-bold">Mental Inventory Map</span>
          <h2 className="text-2xl font-black font-sans text-slate-100 flex items-center gap-2">
            <Code2 className="w-6 h-6 text-emerald-400" /> Skill Node Ecosystem
          </h2>
          <p className="text-xs text-slate-400 mt-1">Practice maps directly to your cognitive web nodes. Unlocks achievements on Level 5 masteries.</p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="py-2.5 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-teal-500/10"
        >
          <Plus className="w-4 h-4" /> Map Custom Node
        </button>
      </div>

      {/* 2. Custom Interactive SVG tree */}
      <SkillGraph onPractice={(id) => incrementSkillHours(id, 1)} />

      {/* 3. Skill Cards Directory lists */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((skill, idx) => {
          const t = getThemeColors(skill.color);
          const skillProj = getRelatedProjects(skill.id);
          
          return (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.04 }}
              key={skill.id}
              className="bg-slate-900/40 hover:bg-slate-900/80 rounded-2xl border border-slate-900 p-5 flex flex-col justify-between group transition-all"
            >
              {/* Card Title Header */}
              <div>
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] font-mono tracking-widest font-bold uppercase px-2.5 py-0.5 rounded-full ${t.bg} ${t.text}`}>
                    {skill.category}
                  </span>
                  
                  <div className="text-right">
                    <span className="font-mono text-xs font-bold text-slate-400">Total Practice</span>
                    <p className="font-mono text-slate-200 text-xs font-medium">{skill.totalHours} hrs</p>
                  </div>
                </div>

                <h4 className="text-base font-bold text-slate-100 mt-3 group-hover:text-teal-400 transition-colors">
                  {skill.name}
                </h4>

                {/* Performance level bars */}
                <div className="mt-4 space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>Level {skill.level}/5 Mastered</span>
                    <span className="text-teal-400 font-bold">{skill.xp}% XP</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                    <div className={`h-full rounded-full ${t.fill}`} style={{ width: `${skill.xp}%` }} />
                  </div>
                </div>

                {/* Sub Goals list */}
                {skill.goals && skill.goals.length > 0 && (
                  <div className="mt-4 space-y-1.5 border-t border-slate-800/60 pt-3.5">
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5 font-bold">
                      <Goal className="w-3.5 h-3.5 text-slate-500" /> Roadmap Targets
                    </span>
                    <ul className="text-[11px] text-slate-300 space-y-1 pl-1">
                      {skill.goals.map((g, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 flex-shrink-0" />
                          <span className="truncate">{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Grid actions */}
              <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between">
                <span className="text-[9px] font-mono text-slate-500">
                  {skillProj.length} Connected Portfolio Builds
                </span>
                
                <button
                  onClick={() => {
                    const focusTime = prompt(`Logging focus hours on "${skill.name}". How many minutes did you study/practice?`, '45');
                    if (focusTime && !isNaN(Number(focusTime))) {
                      logStudySession('Skill Practice', skill.name, Number(focusTime), skill.id);
                    }
                  }}
                  className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 text-teal-400 ${t.bg} border ${t.ring} hover:bg-teal-500/10 hover:text-teal-300`}
                >
                  <Play className="w-3 h-3 fill-teal-400" /> Focus Practice
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 4. Overlay Mapping Drawer Drawer */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md overflow-hidden relative shadow-2xl"
          >
            <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-950/25">
              <h4 className="font-bold text-slate-100 flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-emerald-400" /> Map new Curriculum node
              </h4>
              <button 
                onClick={() => setShowAddForm(false)} 
                className="text-slate-400 hover:text-slate-100 p-1"
              >
                close
              </button>
            </div>

            <form onSubmit={handleCreateSkill} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 tracking-wide mb-1.5">Node Subject Name</label>
                <input
                  type="text"
                  placeholder="e.g. Kotlin Android, Advanced Analytics, French..."
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 tracking-wide mb-1.5">Domain Category</label>
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value as CategoryType)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Programming">Programming</option>
                    <option value="Design">Design</option>
                    <option value="Business">Business</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Languages">Languages</option>
                    <option value="Personal Development">Personal Dev</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 tracking-wide mb-1.5">Theme Tone</label>
                  <select
                    value={newSkillColor}
                    onChange={(e) => setNewSkillColor(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="blue">Blue</option>
                    <option value="emerald">Emerald</option>
                    <option value="amber">Amber</option>
                    <option value="purple">Purple</option>
                    <option value="rose">Rose</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 tracking-wide mb-1.5">Micro Target Roadmap Goals (one per line)</label>
                <textarea
                  placeholder="e.g. Master autolayout components&#10;Build responsive flex canvas layouts"
                  value={newSkillGoals}
                  onChange={(e) => setNewSkillGoals(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-800 text-slate-300 text-xs font-semibold transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all"
                >
                  Deploy Node
                </button>
              </div>

            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
};
