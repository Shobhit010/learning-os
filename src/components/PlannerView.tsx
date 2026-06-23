import React, { useState } from 'react';
import { useLearningOS } from '../context/LearningOSContext';
import { Goal, CategoryType } from '../types';
import { motion } from 'motion/react';
import { 
  Calendar, Plus, Target, CheckCircle2, Trash2, 
  Clock, Award, ListTodo, PlusCircle, AlertCircle 
} from 'lucide-react';

export const PlannerView: React.FC = () => {
  const { 
    goals, addGoal, incrementGoalProgress, removeGoal 
  } = useLearningOS();

  const [showAddForm, setShowAddForm] = useState(false);
  const [goalTitle, setGoalTitle] = useState('');
  const [goalCategory, setGoalCategory] = useState<CategoryType>('Programming');
  const [goalTarget, setGoalTarget] = useState<number>(5);
  const [goalUnit, setGoalUnit] = useState('Hours');
  const [goalType, setGoalType] = useState<'Daily' | 'Weekly' | 'Monthly'>('Weekly');

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;

    addGoal({
      title: goalTitle,
      category: goalCategory,
      targetValue: goalTarget,
      unit: goalUnit,
      type: goalType,
      currentValue: 0
    });

    setGoalTitle('');
    setGoalCategory('Programming');
    setGoalTarget(5);
    setGoalUnit('Hours');
    setGoalType('Weekly');
    setShowAddForm(false);
  };

  // Hardcoded structure of daily scheduled timeline chunks (Notion style!)
  const dailyAgenda = [
    { time: '08:00 AM', task: 'Analyse Figma Design components', duration: '45m', type: 'Design' },
    { time: '11:00 AM', task: 'Review TS strict mode configuration parameters', duration: '60m', type: 'Programming' },
    { time: '02:00 PM', task: 'Log 2 course modules in NextJS bootcamps', duration: '90m', type: 'Programming' },
    { time: '08:30 PM', task: 'Conclude 12 pages in System Design book', duration: '30m', type: 'Languages' },
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#B5CF6] uppercase font-bold text-violet-400">Tactical Agenda</span>
          <h2 className="text-2xl font-black font-sans text-slate-100 flex items-center gap-2">
            <Target className="w-6 h-6 text-violet-400" /> Syllabus Planner & Goals
          </h2>
          <p className="text-xs text-slate-400 mt-1">Sustain standard habit triggers. Program targeted outputs and keep mental score grids clean and focused.</p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="py-2.5 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-teal-500/10"
        >
          <Plus className="w-4 h-4" /> Map Target Goal
        </button>
      </div>

      {/* 2. Side-by-side: Agenda blocks & Active Goals checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column: Daily timeline agenda */}
        <div className="lg:col-span-5 bg-slate-900/40 border border-slate-950 p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold block">Temporal timeline</span>
            <h3 className="text-sm font-bold text-slate-200 mt-1 flex items-center gap-1.5">
              <Calendar className="w-4.5 h-4.5 text-yellow-500" /> Structured Daily Schedule (Today)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Organize study/practicing chunks throughout the solar hours.</p>
          </div>

          <div className="space-y-3.5 my-5 flex-1 max-h-[300px] overflow-y-auto">
            {dailyAgenda.map((item, idx) => (
              <div 
                key={idx}
                className="p-3 bg-slate-950/40 rounded-2xl border border-slate-850/60 flex items-center justify-between text-xs hover:bg-slate-950/70 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-slate-500 font-bold text-[11px]">{item.time}</span>
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 font-bold uppercase">{item.type}</span>
                    <p className="font-bold text-slate-300 mt-0.5 leading-snug">{item.task}</p>
                  </div>
                </div>
                
                <span className="font-mono text-[10px] text-teal-400 bg-teal-500/10 px-2.5 py-0.5 rounded-full outline-1 outline-teal-500/20">{item.duration}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Target Goals dashboard grids */}
        <div className="lg:col-span-7 bg-slate-900/40 border border-slate-950 p-6 rounded-3xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-1.5">
              <ListTodo className="w-4.5 h-4.5 text-violet-400" /> Target Parameters Output ({goals.length})
            </h3>
            <span className="text-[9px] font-mono text-slate-500 uppercase">Metrics syncing</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[320px] overflow-y-auto pr-1">
            {goals.map((goal) => {
              const p = Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100));
              const isFinished = goal.currentValue >= goal.targetValue;
              
              return (
                <div 
                  key={goal.id}
                  className="bg-slate-950/40 hover:bg-slate-950/80 p-4 border border-slate-850/60 rounded-2xl flex flex-col justify-between transition-all group"
                >
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="text-[8px] font-mono font-black text-slate-500 uppercase tracking-widest bg-slate-900 border border-slate-850/80 px-2 py-0.5 rounded-full">
                        {goal.type} • {goal.category}
                      </span>
                      
                      <button 
                        onClick={() => removeGoal(goal.id)}
                        className="text-slate-600 hover:text-red-400 p-0.5 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h4 className="text-xs font-bold text-slate-200 mt-2.5 leading-relaxed group-hover:text-violet-400 transition-colors uppercase font-sans">
                      {goal.title}
                    </h4>

                    {/* Progress details */}
                    <div className="flex justify-between items-center text-[11px] font-mono mt-4">
                      <span className="text-slate-400">{goal.currentValue} / {goal.targetValue} {goal.unit}</span>
                      <span className="text-teal-400 font-bold">{p}% done</span>
                    </div>

                    <div className="w-full bg-slate-950 border border-slate-850 h-1.5 rounded-full overflow-hidden mt-1.5">
                      <div className="bg-violet-500 h-full rounded-full" style={{ width: `${p}%` }} />
                    </div>
                  </div>

                  {!isFinished ? (
                    <button
                      onClick={() => incrementGoalProgress(goal.id, 1)}
                      className="mt-4 w-full py-1.5 rounded-xl bg-violet-600/15 hover:bg-violet-600 border border-violet-500/25 hover:text-slate-950 text-xs text-violet-400 font-bold transition-all flex items-center justify-center gap-1"
                    >
                      Log Increment (+1)
                    </button>
                  ) : (
                    <span className="mt-4 w-full py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold flex items-center justify-center gap-1 border border-emerald-500/20">
                      <CheckCircle2 className="w-3.5 h-3.5" /> GOAL CONCLUDED
                    </span>
                  )}
                </div>
              );
            })}

            {goals.length === 0 && (
              <p className="col-span-2 p-12 text-center text-xs text-slate-500 flex flex-col justify-center items-center">
                <AlertCircle className="w-8 h-8 text-slate-600 mb-2 animate-pulse" />
                No targets drafted. Design clean output parameters above.
              </p>
            )}
          </div>
        </div>

      </div>

      {/* 4. Overlay Target registration map drawer */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-sm overflow-hidden relative shadow-2xl"
          >
            <div className="p-5 border-b border-slate-805 flex justify-between items-center bg-slate-950/25">
              <h4 className="font-bold text-slate-100 flex items-center gap-2">
                <Target className="w-4 h-4 text-violet-400" /> Draft output performance goal
              </h4>
              <button 
                onClick={() => setShowAddForm(false)} 
                className="text-slate-400 hover:text-slate-100 p-1"
              >
                close
              </button>
            </div>

            <form onSubmit={handleCreateGoal} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Syllabus Goal Target Title</label>
                <input
                  type="text"
                  placeholder="e.g. Practicing Docker port logs, Finish JS chapters..."
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-505"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Topic Domain</label>
                  <select
                    value={goalCategory}
                    onChange={(e) => setGoalCategory(e.target.value as CategoryType)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Programming">Programming</option>
                    <option value="Design">Design</option>
                    <option value="Business">Business</option>
                    <option value="Languages">Languages</option>
                    <option value="Personal Development">Personal Dev</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Duration Type</label>
                  <select
                    value={goalType}
                    onChange={(e) => setGoalType(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Daily">Daily target</option>
                    <option value="Weekly">Weekly bundle</option>
                    <option value="Monthly">Monthly milestone</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Target Metrics (Qty)</label>
                  <input
                    type="number"
                    value={goalTarget}
                    onChange={(e) => setGoalTarget(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Unit Metric Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Hours, Pages, Commits..."
                    value={goalUnit}
                    onChange={(e) => setGoalUnit(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-800 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold"
                >
                  Deploy Target
                </button>
              </div>

            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
};
