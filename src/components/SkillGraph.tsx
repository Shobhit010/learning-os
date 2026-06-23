import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLearningOS } from '../context/LearningOSContext';
import { Skill } from '../types';
import { BookOpen, Flame, Play, Clock, Award, Shield, CheckCircle, Zap, Cpu, Compass, Lock } from 'lucide-react';

interface SkillGraphProps {
  onPractice: (skillId: string) => void;
}

export const SkillGraph: React.FC<SkillGraphProps> = ({ onPractice }) => {
  const { skills, logStudySession } = useLearningOS();
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [sessionTime, setSessionTime] = useState<number>(30); // minutes

  // Find selected skill
  const selectedSkill = skills.find(s => s.id === selectedSkillId);

  // Hardcode coordinate mapping for beautiful Awwwards visual node positioning
  const nodePositions: Record<string, { x: number; y: number; isRoot?: boolean }> = {
    // Programming Track
    's-js': { x: 200, y: 100, isRoot: true },
    's-react': { x: 100, y: 220 },
    's-ts': { x: 200, y: 220 },
    's-node': { x: 300, y: 220 },
    // Design Track
    's-uidesign': { x: 500, y: 100, isRoot: true },
    's-figma': { x: 450, y: 220 },
    's-motion': { x: 550, y: 220 }
  };

  // Pre-configured dependencies to draw lines
  const links = [
    { from: 's-js', to: 's-react' },
    { from: 's-js', to: 's-ts' },
    { from: 's-js', to: 's-node' },
    { from: 's-uidesign', to: 's-figma' },
    { from: 's-uidesign', to: 's-motion' }
  ];

  const handleStudySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSkill) return;
    logStudySession('Skill Practice', selectedSkill.name, sessionTime, selectedSkill.id);
    setSelectedSkillId(null);
  };

  const getThemeColors = (color: string) => {
    switch (color) {
      case 'blue':
        return { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', fill: '#3b82f6', glow: 'shadow-blue-500/20' };
      case 'emerald':
        return { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', fill: '#10b981', glow: 'shadow-emerald-500/20' };
      case 'amber':
        return { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', fill: '#f59e0b', glow: 'shadow-amber-500/20' };
      case 'purple':
        return { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-400', fill: '#8b5cf6', glow: 'shadow-purple-500/20' };
      case 'rose':
        return { bg: 'bg-rose-500/10', border: 'border-rose-500/30', text: 'text-rose-400', fill: '#f43f5e', glow: 'shadow-rose-500/20' };
      default:
        return { bg: 'bg-slate-500/10', border: 'border-slate-500/30', text: 'text-slate-400', fill: '#64748b', glow: 'shadow-slate-500/20' };
    }
  };

  return (
    <div className="relative bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 overflow-hidden h-[440px] flex flex-col justify-between">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl -z-10" />

      {/* Header */}
      <div className="flex justify-between items-start z-10">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-teal-400 bg-teal-400/10 px-2.5 py-1 rounded-full">Interactive Skill Node Web</span>
          <h3 className="text-xl font-bold font-sans mt-2 text-slate-100 flex items-center gap-2">
            <Compass className="w-5 h-5 text-teal-400" /> Cognitive Architecture Tree
          </h3>
          <p className="text-xs text-slate-400 mt-1">Prerequisites automatically chain forward. Click any node to log focus sprints.</p>
        </div>
        <div className="flex items-center gap-3 bg-slate-950/40 p-2 rounded-xl border border-slate-800/80">
          <div className="flex items-center gap-1.5 text-xs text-slate-300">
            <span className="w-2.5 h-2.5 bg-amber-400 rounded-full" />
            <span>Root Nodes</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-300">
            <span className="w-2.5 h-2.5 bg-sky-400 rounded-full" />
            <span>Chained Nodes</span>
          </div>
        </div>
      </div>

      {/* SVG Canvas Workspace */}
      <div id="skill-graph-canvas" className="relative flex-1 w-full min-h-[220px] max-h-[260px] my-4 cursor-grab active:cursor-grabbing">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 700 300">
          {/* Defs for gradients */}
          <defs>
            <linearGradient id="progGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="desGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.1" />
            </linearGradient>
            <filter id="glow-effect" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Draw connected Bezier links */}
          {links.map((link, idx) => {
            const start = nodePositions[link.from];
            const end = nodePositions[link.to];
            if (!start || !end) return null;

            // Curved paths
            const midY = (start.y + end.y) / 2;
            const pathData = `M ${start.x} ${start.y} C ${start.x} ${midY}, ${end.x} ${midY}, ${end.x} ${end.y}`;
            const isDesign = link.from === 's-uidesign';

            return (
              <motion.path
                key={idx}
                d={pathData}
                fill="none"
                stroke={isDesign ? 'url(#desGrad)' : 'url(#progGrad)'}
                strokeWidth={2}
                initial={{ pathLength: 0, opacity: 0.2 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 1.2, delay: idx * 0.15 }}
              />
            );
          })}

          {/* Render individual node items */}
          {skills.map((skill) => {
            const pos = nodePositions[skill.id];
            if (!pos) return null;

            const t = getThemeColors(skill.color);
            const radius = 28;
            const circ = 2 * Math.PI * radius;
            const strokeDashoffset = circ - (skill.xp / 100) * circ;

            return (
              <g 
                key={skill.id} 
                className="group cursor-pointer"
                onClick={() => setSelectedSkillId(skill.id)}
              >
                {/* Node Outer Pulse Glow */}
                <circle 
                  cx={pos.x} 
                  cy={pos.y} 
                  r={radius + 4} 
                  fill="transparent"
                  stroke={t.fill}
                  className="opacity-0 group-hover:opacity-20 transition-all duration-300"
                  strokeWidth={2}
                />

                {/* Main Node Background */}
                <circle 
                  cx={pos.x} 
                  cy={pos.y} 
                  r={radius} 
                  className="fill-slate-950 stroke-slate-800 group-hover:stroke-slate-700/80 transition-all"
                  strokeWidth={2}
                />

                {/* Progress Ring (XP Tracking) */}
                <motion.circle 
                  cx={pos.x} 
                  cy={pos.y} 
                  r={radius} 
                  fill="transparent"
                  stroke={t.fill}
                  strokeWidth={3}
                  strokeDasharray={circ}
                  initial={{ strokeDashoffset: circ }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  transform={`rotate(-90 ${pos.x} ${pos.y})`}
                />

                {/* Mini Indicators */}
                <text 
                  x={pos.x} 
                  y={pos.y + 4} 
                  textAnchor="middle" 
                  className="text-[10px] font-mono font-black select-none fill-slate-300"
                >
                  L{skill.level}
                </text>

                {/* Small labels */}
                <text 
                  x={pos.x} 
                  y={pos.y - 36} 
                  textAnchor="middle" 
                  className="text-[9px] font-mono tracking-tight font-semibold uppercase fill-slate-400 group-hover:fill-slate-200 transition-all"
                >
                  {skill.name.split(' ')[0]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Footer Info / Tip bar */}
      <div className="flex justify-between items-center bg-slate-950/40 p-3 rounded-2xl border border-slate-800 text-xs">
        <span className="text-slate-400 flex items-center gap-1.5">
          <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
          Tip: Practicing skills logs focus minutes and accelerates your Level cap.
        </span>
        <span className="text-teal-400 font-mono font-semibold">Duolingo Mode active</span>
      </div>

      {/* Dialog for Node study session logging (Framer Motion Modal) */}
      <AnimatePresence>
        {selectedSkillId && selectedSkill && (() => {
          const t = getThemeColors(selectedSkill.color);
          return (
            <div className="absolute inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl relative"
              >
                {/* Visual Header */}
                <div className="p-5 border-b border-slate-800 flex items-start gap-3">
                  <div className={`p-3 rounded-2xl ${t.bg} ${t.text}`}>
                    <Cpu className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-wider uppercase text-slate-500">{selectedSkill.category} System</span>
                    <h4 className="text-lg font-bold text-slate-100">{selectedSkill.name}</h4>
                    <p className="text-xs text-slate-400">Current Node Practice Metrics</p>
                  </div>
                </div>

                {/* Level parameters */}
                <div className="p-5 space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Total Practice Logged</span>
                    <span className="font-mono text-slate-200">{selectedSkill.totalHours} hrs</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Level Progression</span>
                    <span className="font-mono text-teal-400 font-bold">Level {selectedSkill.level} ({selectedSkill.xp}/100 XP)</span>
                  </div>

                  {/* XP Progress slider */}
                  <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div className="bg-teal-400 h-full rounded-full" style={{ width: `${selectedSkill.xp}%` }} />
                  </div>

                  {/* Study objectives */}
                  {selectedSkill.goals && selectedSkill.goals.length > 0 && (
                    <div className="mt-2.5">
                      <p className="text-[10px] font-mono text-slate-500 tracking-wider uppercase">Active Goals</p>
                      <ul className="text-xs space-y-1.5 mt-1.5 text-slate-300">
                        {selectedSkill.goals.map((g, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <CheckCircle className="w-3.5 h-3.5 text-teal-500 flex-shrink-0" />
                            <span>{g}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Practice Form overlay */}
                  <form onSubmit={handleStudySubmit} className="space-y-3.5 mt-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1">Practice Duration (mins)</label>
                      <div className="grid grid-cols-4 gap-2">
                        {[15, 30, 45, 60].map((mins) => (
                          <button
                            type="button"
                            key={mins}
                            onClick={() => setSessionTime(mins)}
                            className={`py-2 rounded-xl border text-xs font-mono transition-all ${
                              sessionTime === mins
                                ? 'bg-teal-500/20 border-teal-500 text-teal-400 font-bold'
                                : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            {mins}m
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedSkillId(null)}
                        className="flex-1 py-2.5 rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-semibold transition-all"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 fill-slate-950" /> Log Practice
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
};
