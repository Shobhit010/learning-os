import React, { useState } from 'react';
import { useLearningOS } from '../context/LearningOSContext';
import { Project } from '../types';
import { motion } from 'motion/react';
import { 
  Code2, Plus, Github, ExternalLink, Rocket, HelpCircle, 
  Trash2, Lightbulb, CheckCircle, Tag, Trophy, ListPlus, Terminal 
} from 'lucide-react';

export const ProjectsView: React.FC = () => {
  const { 
    projects, addProject, shipProject, skills 
  } = useLearningOS();

  const [showAddForm, setShowAddForm] = useState(false);
  const [projectTitle, setProjectTitle] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [projectTechStack, setProjectTechStack] = useState('');
  const [projectSkills, setProjectSkills] = useState<string[]>([]);
  const [projectGithub, setProjectGithub] = useState('');
  const [projectCover, setProjectCover] = useState('');

  // Selected project for shipping
  const [shippingId, setShippingId] = useState<string | null>(null);
  const [lessonsLearned, setLessonsLearned] = useState('');

  const handleLaunchProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle.trim()) return;

    const stackList = projectTechStack
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    addProject({
      title: projectTitle,
      description: projectDescription,
      techStack: stackList,
      skillsLearned: projectSkills,
      githubUrl: projectGithub || undefined,
      imageMock: projectCover || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400'
    });

    setProjectTitle('');
    setProjectDescription('');
    setProjectTechStack('');
    setProjectSkills([]);
    setProjectGithub('');
    setProjectCover('');
    setShowAddForm(false);
  };

  const handleShipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingId || !lessonsLearned.trim()) return;
    shipProject(shippingId, lessonsLearned);
    setShippingId(null);
    setLessonsLearned('');
  };

  const toggleSkillSelect = (skillName: string) => {
    if (projectSkills.includes(skillName)) {
      setProjectSkills(projectSkills.filter(s => s !== skillName));
    } else {
      setProjectSkills([...projectSkills, skillName]);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-rose-400 uppercase font-bold">Proof of Capability</span>
          <h2 className="text-2xl font-black font-sans text-slate-100 flex items-center gap-2">
            <Code2 className="w-6 h-6 text-rose-400" /> Digital Build Sandbox
          </h2>
          <p className="text-xs text-slate-400 mt-1">Side projects solidify raw knowledge. Ship builds to unlock elite growth achievements.</p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="py-2.5 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-teal-500/10"
        >
          <Plus className="w-4 h-4" /> Draft Side Project
        </button>
      </div>

      {/* 2. Visual Project Grid mapping */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => (
          <div 
            key={proj.id}
            className="bg-slate-900/40 rounded-3xl border border-slate-950 overflow-hidden flex flex-col justify-between hover:border-slate-800 transition-all group"
          >
            <div>
              {/* Cover Mock */}
              <div className="aspect-video w-full bg-slate-950 border-b border-slate-950/60 relative overflow-hidden group">
                <img src={proj.imageMock} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" alt="" />
                <div className="absolute top-4 right-4 py-1 px-3.5 rounded-full text-[10px] font-mono font-bold uppercase backdrop-blur-md border border-slate-800 bg-slate-900/80">
                  {proj.status === 'Shipped' 
                    ? <span className="text-emerald-400">🚀 Shipped</span> 
                    : <span className="text-amber-400">🛠 Building</span>
                  }
                </div>
              </div>

              {/* Text parameters */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-base font-bold text-slate-200 group-hover:text-rose-400 transition-colors">{proj.title}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{proj.description}</p>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {proj.techStack.map((tech, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-slate-950 font-mono text-[9px] text-[#A7F3D0] border border-slate-800/80">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Connected skills */}
                {proj.skillsLearned && proj.skillsLearned.length > 0 && (
                  <div className="space-y-1.5 pt-3.5 border-t border-slate-800/60 text-xs">
                    <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" /> Mapped Capabilities Nodes
                    </span>
                    <div className="flex flex-wrap gap-1.5 pl-1">
                      {proj.skillsLearned.map((skName, i) => (
                        <span key={i} className="text-[10px] text-slate-300 font-bold bg-slate-950/40 px-2 py-0.5 rounded border border-slate-850">
                          {skName}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Lessons Learned */}
                {proj.lessonsLearned && (
                  <div className="p-3.5 bg-slate-950/40 rounded-xl border border-slate-850/60 text-xs space-y-1">
                    <span className="text-[9px] text-teal-400 font-mono font-bold uppercase flex items-center gap-1.5"><Lightbulb className="w-4 h-4 text-amber-500" /> Post-Mortem takeaways</span>
                    <p className="text-slate-400 italic font-medium leading-relaxed">"{proj.lessonsLearned}"</p>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Actions footer */}
            <div className="p-6 pt-0 border-t border-slate-950/60 flex justify-between items-center bg-slate-950/10">
              <div className="flex gap-2">
                {proj.githubUrl && (
                  <a 
                    href={proj.githubUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-2 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-950 hover:text-slate-100 text-slate-400 transition-all"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>

              {proj.status !== 'Shipped' ? (
                <button
                  onClick={() => setShippingId(proj.id)}
                  className="py-1.5 px-3.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 text-xs font-black transition-all flex items-center gap-1.5"
                >
                  <Rocket className="w-3.5 h-3.5 fill-slate-950" /> Ship Build
                </button>
              ) : (
                <span className="text-emerald-400 font-mono font-black text-[10px] bg-emerald-500/10 border border-emerald-500/20 py-1 px-3 rounded-full flex items-center gap-1.5 animate-pulse">
                  <CheckCircle className="w-3.5 h-3.5" /> SHIPPED STABLE
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 3. Ship lessons recorder modal */}
      {shippingId && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-sm overflow-hidden relative shadow-2xl"
          >
            <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-950/25">
              <h4 className="font-bold text-slate-100 flex items-center gap-2">
                <Rocket className="w-4 h-4 text-rose-400" /> Deploy Post-Mortem review
              </h4>
              <button onClick={() => setShippingId(null)} className="text-slate-400 hover:text-slate-100"><Plus className="w-4 h-4 rotate-45" /></button>
            </div>

            <form onSubmit={handleShipSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Lessons Learned & Takeaways</label>
                <textarea
                  placeholder="e.g. Learned that wrapping components inside memo is secondary to keeping state unified. Debouncing saves database requests..."
                  value={lessonsLearned}
                  onChange={(e) => setLessonsLearned(e.target.value)}
                  rows={4}
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3 text-xs text-slate-200 focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShippingId(null)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-800 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold"
                >
                  Release Stable Version
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* 4. Overlay Build form draft */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md overflow-hidden relative shadow-2xl animate-spring"
          >
            <div className="p-5 border-b border-slate-805 flex justify-between items-center bg-slate-950/30">
              <h4 className="font-bold text-slate-100 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-rose-400" /> Start side-build draft
              </h4>
              <button 
                onClick={() => setShowAddForm(false)} 
                className="text-slate-400 hover:text-slate-100 p-1"
              >
                close
              </button>
            </div>

            <form onSubmit={handleLaunchProject} className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Project Title Name</label>
                <input
                  type="text"
                  placeholder="e.g. Kanban Mastermind, DeFi Trade Tracker..."
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Brief description</label>
                <textarea
                  placeholder="What is the objective of this build, scope parameters..."
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-slate-200 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">GitHub Repository URL</label>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    value={projectGithub}
                    onChange={(e) => setProjectGithub(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Tech stack list (comma separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. React, Docker, Redis..."
                    value={projectTechStack}
                    onChange={(e) => setProjectTechStack(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Cover Image address (Unsplash Link)</label>
                <input
                  type="text"
                  placeholder="Picture asset link..."
                  value={projectCover}
                  onChange={(e) => setProjectCover(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Link Subject Skill Nodes</label>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto mt-2">
                  {skills.map(sk => (
                    <button
                      type="button"
                      key={sk.id}
                      onClick={() => toggleSkillSelect(sk.name)}
                      className={`text-[10px] font-mono font-bold py-1.5 px-3 rounded-lg border transition-all ${
                        projectSkills.includes(sk.name) 
                          ? 'bg-rose-500/20 border-rose-500 text-rose-400' 
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {sk.name}
                    </button>
                  ))}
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
                  Draft Workspace Build
                </button>
              </div>

            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
};
