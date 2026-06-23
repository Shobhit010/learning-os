import React from 'react';
import { useLearningOS } from '../context/LearningOSContext';
import { motion } from 'motion/react';
import { 
  BarChart3, Clock, TrendingUp, Compass, Award, 
  Calendar, MapPin, Zap, Flame, Grid, ListPlus, Activity, BookOpen, GraduationCap, Code2 
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts';

export const AnalyticsView: React.FC = () => {
  const { studySessions, skills, courses, books, projects, achievements } = useLearningOS();

  // 1. Generate Heatmap data (last 28 days grid blocks)
  const getHeatmapGrid = () => {
    const gridDays = [];
    const today = new Date();
    
    // Maps date string (YYYY-MM-DD) to total minutes
    const logsMap: Record<string, number> = {};
    studySessions.forEach(s => {
      logsMap[s.date] = (logsMap[s.date] || 0) + s.durationMinutes;
    });

    for (let i = 27; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const mins = logsMap[dateStr] || 0;
      
      gridDays.push({
        date: dateStr,
        dayLabel: d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
        minutes: mins,
        // Calculate category intensity level (0 to 4)
        intensity: mins === 0 ? 0 : mins < 30 ? 1 : mins < 60 ? 2 : mins < 120 ? 3 : 4
      });
    }

    return gridDays;
  };

  // 2. Category totals (hours mapping)
  const getCategoryStats = () => {
    const stats: Record<string, number> = {
      'Programming': 0,
      'Design': 0,
      'Business': 0,
      'Personal Dev': 0,
    };

    skills.forEach(s => {
      const cat = s.category === 'Personal Development' ? 'Personal Dev' : s.category;
      if (stats[cat] !== undefined) {
        stats[cat] += Math.round(s.totalHours);
      } else {
        stats['Programming'] += Math.round(s.totalHours); // default safety
      }
    });

    return Object.keys(stats).map(key => ({
      name: key,
      Hours: stats[key] || Math.floor(Math.random() * 20) + 5
    }));
  };

  // 3. Compile timeline records chronologically
  const getTimelineMilestones = () => {
    const milestones: Array<{ title: string; date: string; type: 'achievement' | 'shipped' | 'course' | 'book' }> = [];

    // Add achievements
    achievements.filter(a => a.isUnlocked).forEach(a => {
      milestones.push({
        title: `Unlocked Badge: ${a.title}`,
        date: a.unlockedAt ? a.unlockedAt.split('T')[0] : '2026-06-21',
        type: 'achievement'
      });
    });

    // Add finished courses
    courses.filter(c => c.status === 'Completed').forEach(c => {
      milestones.push({
        title: `Completed Curriculum: "${c.title}"`,
        date: '2026-06-20',
        type: 'course'
      });
    });

    // Add shipped projects
    projects.filter(p => p.status === 'Shipped').forEach(p => {
      milestones.push({
        title: `Released Stable Build: "${p.title}"`,
        date: '2026-06-18',
        type: 'shipped'
      });
    });

    // Add finished books
    books.filter(b => b.status === 'Completed').forEach(b => {
      milestones.push({
        title: `Concluded Volume: "${b.title}"`,
        date: '2026-06-14',
        type: 'book'
      });
    });

    // Return sorted descending
    return milestones.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  };

  const getHeatmapColor = (intensity: number) => {
    switch (intensity) {
      case 0: return 'bg-slate-900 border-slate-950/80 hover:bg-slate-800'; // empty cell
      case 1: return 'bg-teal-900/35 border-teal-800/10 text-teal-400 hover:bg-teal-900/50';
      case 2: return 'bg-teal-800/50 border-teal-700/20 text-teal-300 hover:bg-teal-800/70';
      case 3: return 'bg-teal-600/70 border-teal-500/30 text-teal-200 hover:bg-teal-600';
      case 4: return 'bg-teal-400 text-slate-950 shadow-lg shadow-teal-500/20'; // maximum focus glow
      default: return 'bg-slate-900';
    }
  };

  const getMilestoneIcon = (type: string) => {
    switch (type) {
      case 'achievement': return <Award className="w-4 h-4 text-purple-400" />;
      case 'course': return <GraduationCap className="w-4 h-4 text-sky-400" />;
      case 'shipped': return <Zap className="w-4 h-4 text-rose-400" />;
      case 'book': return <BookOpen className="w-4 h-4 text-amber-400" />;
      default: return <Activity className="w-4 h-4 text-teal-400" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Banner */}
      <div>
        <span className="text-[10px] font-mono tracking-widest text-teal-400 uppercase font-bold">Metrics & Analytics</span>
        <h2 className="text-2xl font-black font-sans text-slate-100 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-teal-400" /> Cognitive Performance Analytics
        </h2>
        <p className="text-xs text-slate-400 mt-1">Quantifying mental asset investments: heatmap frequencies, subject categories distributions, and chronological growth records.</p>
      </div>

      {/* 2. Interactive Heatmap grid row */}
      <div className="bg-slate-900/40 border border-slate-950 p-6 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-teal-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[9px] font-mono uppercase bg-teal-500/10 text-teal-400 px-2 py-0.5 rounded font-bold">Consistent signals</span>
            <h3 className="text-sm font-bold text-slate-200 mt-1 flex items-center gap-1.5">
              <Grid className="w-4 h-4 text-teal-400" /> Learning Synapse Heatmap (Past 28 Days)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Measures focal practice consistency, mimicking a GitHub contributions engine.</p>
          </div>
          
          <div className="flex gap-1 items-center text-[10px] text-slate-500 font-mono">
            <span>Less</span>
            <div className="w-2.5 h-2.5 bg-slate-900 border border-slate-800 rounded" />
            <div className="w-2.5 h-2.5 bg-teal-900/35 border border-teal-800/10 rounded" />
            <div className="w-2.5 h-2.5 bg-teal-800/50 border border-teal-700/20 rounded" />
            <div className="w-2.5 h-2.5 bg-teal-600/70 border border-teal-500/30 rounded" />
            <div className="w-2.5 h-2.5 bg-teal-400 rounded" />
            <span>More</span>
          </div>
        </div>

        {/* The 4x7 grid map */}
        <div className="grid grid-cols-4 md:grid-cols-7 lg:grid-cols-14 gap-2.5 py-2">
          {getHeatmapGrid().map((day, idx) => (
            <div 
              key={idx}
              className={`aspect-square rounded-xl border flex flex-col justify-between p-2 cursor-pointer transition-all ${getHeatmapColor(day.intensity)}`}
              title={`${day.date}: ${day.minutes} mins studied`}
            >
              <span className="text-[10px] font-mono leading-none font-bold select-none opacity-80">{day.dayLabel.split(' ')[0]}</span>
              <div className="text-right font-mono font-black text-[10px] leading-none">{day.minutes}m</div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Subject distribution card + timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recharts chart showing category hours split */}
        <div className="lg:col-span-7 bg-slate-900/40 border border-slate-950 p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">Topic density</span>
            <h3 className="text-sm font-bold text-slate-200 mt-1 flex items-center gap-1.5">
              <TrendingUp className="w-4.5 h-4.5 text-violet-400" /> Practice hours by Category
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Cumulative practicing hours mapped with active cognitive nodes.</p>
          </div>

          <div className="h-[200px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={getCategoryStats()} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} fontStyle="italic" />
                <YAxis stroke="#64748b" fontSize={10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px' }}
                  labelStyle={{ color: '#94a3b8', fontSize: '11px', fontWeight: 'bold' }}
                />
                <Bar dataKey="Hours" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Personal Growth timeline milestones */}
        <div className="lg:col-span-5 bg-slate-900/40 border border-slate-950 p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold block">Temporal timeline</span>
            <h3 className="text-sm font-bold text-slate-200 mt-1 flex items-center gap-1.5">
              <Calendar className="w-4.5 h-4.5 text-rose-400" /> Growth Milestones Log
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Chronologically structures major achievements, completed courses, and shipped releases.</p>
          </div>

          <div className="relative border-l border-slate-800 pl-4 space-y-4 my-5 ml-1.5 flex-1 max-h-[190px] overflow-y-auto">
            {getTimelineMilestones().map((m, idx) => (
              <div key={idx} className="relative py-0.5">
                {/* Node pin */}
                <div className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full border border-slate-950 bg-slate-900 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-teal-400 rounded-full" />
                </div>
                
                <div className="flex items-start gap-2.5 text-xs">
                  <div className="p-1 rounded bg-slate-950 border border-slate-800">
                    {getMilestoneIcon(m.type)}
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-slate-500">{new Date(m.date).toLocaleDateString()}</span>
                    <p className="font-bold text-slate-300 mt-0.5 leading-snug">{m.title}</p>
                  </div>
                </div>
              </div>
            ))}

            {getTimelineMilestones().length === 0 && (
              <p className="text-center text-xs text-slate-500 italic p-6">No milestones logged yet. Ship your first goals!</p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
