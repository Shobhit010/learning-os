import React, { useState } from 'react';
import { useLearningOS } from '../context/LearningOSContext';
import { Course, CategoryType } from '../types';
import { motion } from 'motion/react';
import { 
  GraduationCap, Play, CheckCircle2, Plus, Star, Tag, 
  HelpCircle, Monitor, BookOpen, Clock, FileCheck 
} from 'lucide-react';

export const CoursesView: React.FC = () => {
  const { 
    courses, addCourse, logStudySession, completeCourseModule, toggleCourseStatus, skills 
  } = useLearningOS();

  const [showAddForm, setShowAddForm] = useState(false);
  const [courseTitle, setCourseTitle] = useState('');
  const [coursePlatform, setCoursePlatform] = useState('');
  const [courseInstructor, setCourseInstructor] = useState('');
  const [courseModules, setCourseModules] = useState<number>(10);
  const [courseDuration, setCourseDuration] = useState<number>(12);
  const [courseCategory, setCourseCategory] = useState<CategoryType>('Programming');
  const [courseNotes, setCourseNotes] = useState('');

  const handleEnrollCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTitle.trim()) return;

    addCourse({
      title: courseTitle,
      platform: coursePlatform || 'Self-Structured',
      instructor: courseInstructor || 'Independent Creator',
      modulesCount: courseModules,
      durationHours: courseDuration,
      status: 'Active',
      category: courseCategory,
      notes: courseNotes
    });

    setCourseTitle('');
    setCoursePlatform('');
    setCourseInstructor('');
    setCourseModules(10);
    setCourseDuration(12);
    setCourseCategory('Programming');
    setCourseNotes('');
    setShowAddForm(false);
  };

  const getCategoryTheme = (category: CategoryType) => {
    switch (category) {
      case 'Programming':
        return { text: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' };
      case 'Design':
        return { text: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-505/20' };
      case 'Business':
        return { text: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' };
      case 'Languages':
        return { text: 'text-[#10B981]', bg: 'bg-[#10B981]/10', border: 'border-[#10B981]/20' };
      default:
        return { text: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' };
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-sky-400 uppercase font-bold">Curriculum Repository</span>
          <h2 className="text-2xl font-black font-sans text-slate-100 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-sky-400" /> Syllabus Command Tracker
          </h2>
          <p className="text-xs text-slate-400 mt-1">Structure workshops, full certifications, or lecture sets into indexable modular timelines.</p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="py-2.5 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-teal-500/10"
        >
          <Plus className="w-4 h-4" /> Enroll in Course
        </button>
      </div>

      {/* 2. Visual Certificates Shelf */}
      {courses.filter(c => c.status === 'Completed' && c.certificateUrl).length > 0 && (
        <div className="p-6 bg-slate-900/40 rounded-3xl border border-slate-900 space-y-4">
          <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest font-bold">Verified accomplishments</span>
          <h3 className="text-sm font-bold text-slate-200">Credentials Showcase Space</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.filter(c => c.status === 'Completed' && c.certificateUrl).map((course) => (
              <div 
                key={course.id}
                className="bg-slate-950/60 p-4 border border-teal-500/20 rounded-2xl flex gap-3.5 items-center relative overflow-hidden group hover:border-teal-400/40 transition-all cursor-pointer"
              >
                <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400">
                  <FileCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200 truncate max-w-[180px]">{course.title}</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5 font-mono">{course.platform} • {course.instructor}</p>
                  <span className="text-[9px] text-teal-400 font-mono mt-1 block">Credential verified ID</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Course List directory */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {courses.map((course) => {
          const cat = getCategoryTheme(course.category);
          return (
            <div 
              key={course.id}
              className="bg-slate-900/40 rounded-3xl border border-slate-950 p-6 flex flex-col justify-between hover:bg-slate-900/60 transition-all group"
            >
              <div>
                {/* Meta details */}
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] font-mono tracking-widest font-black uppercase px-2.5 py-0.5 rounded-full ${cat.bg} ${cat.text}`}>
                    {course.category}
                  </span>
                  
                  <button
                    onClick={() => toggleCourseStatus(course.id)}
                    className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold border transition-all ${
                      course.status === 'Completed' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : course.status === 'Active'
                          ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                          : 'bg-slate-800 text-slate-400 border-slate-700/60'
                    }`}
                  >
                    {course.status}
                  </button>
                </div>

                <h3 className="text-base font-bold text-slate-200 mt-4 leading-snug group-hover:text-sky-400 transition-all">
                  {course.title}
                </h3>
                
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 font-mono italic">
                  <span>{course.instructor}</span>
                  <span>•</span>
                  <span>{course.platform}</span>
                </div>

                {/* Progress bars parameters */}
                <div className="mt-5 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-slate-500" /> Syllabus Progress ({course.completedModules}/{course.modulesCount} blocks)</span>
                    <span className="font-mono text-slate-200 font-bold">{course.progress}%</span>
                  </div>
                  
                  <div className="w-full bg-slate-950 border border-slate-800 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-sky-400 to-teal-400 h-full rounded-full" style={{ width: `${course.progress}%` }} />
                  </div>
                </div>

                {/* Course Notes Summary if present */}
                {course.notes && (
                  <p className="mt-4 p-3.5 bg-slate-950/40 rounded-xl border border-slate-800/40 text-xs text-slate-400 italic font-medium leading-relaxed">
                    "{course.notes}"
                  </p>
                )}
              </div>

              {/* Grid actions */}
              <div className="mt-5 pt-4 border-t border-slate-800/80 flex justify-between items-center text-xs">
                <span className="font-mono text-[10px] text-slate-500">
                  {course.durationHours} estimated hours stack
                </span>

                {course.status !== 'Completed' ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const mins = prompt(`Logging a study session for "${course.title}". How many minutes did you spend studying today?`, '45');
                        if (mins && !isNaN(Number(mins))) {
                          logStudySession('Course', course.title, Number(mins));
                        }
                      }}
                      className="px-3.5 py-1.5 rounded-xl text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200 transition-all font-semibold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Log Focus
                    </button>
                    <button
                      onClick={() => completeCourseModule(course.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-sky-500/10 text-sky-400 hover:bg-sky-500/20 border border-sky-400/20 font-bold transition-all flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Tick Module
                    </button>
                  </div>
                ) : (
                  <span className="text-teal-400 font-mono font-bold flex items-center gap-1 bg-teal-500/10 px-2 py-0.5 rounded-full text-[10px] border border-teal-500/20"><CheckCircle2 className="w-3.5 h-3.5" /> Course Complete</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Overlay Enrollment Module Drawer */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md overflow-hidden relative shadow-2xl"
          >
            <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-950/30">
              <h4 className="font-bold text-slate-100 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-sky-400" /> Structure course mapping
              </h4>
              <button 
                onClick={() => setShowAddForm(false)} 
                className="text-slate-400 hover:text-slate-100 p-1"
              >
                close
              </button>
            </div>

            <form onSubmit={handleEnrollCourse} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Syllabus / Certification name</label>
                <input
                  type="text"
                  placeholder="e.g. Docker Advanced, Product Psychology..."
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Platform Vendor</label>
                  <input
                    type="text"
                    placeholder="e.g. Coursera, EggHead..."
                    value={coursePlatform}
                    onChange={(e) => setCoursePlatform(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Instructor Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Dan Abramov..."
                    value={courseInstructor}
                    onChange={(e) => setCourseInstructor(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="col-span-1">
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Total Units</label>
                  <input
                    type="number"
                    value={courseModules}
                    onChange={(e) => setCourseModules(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                    required
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Hours Est.</label>
                  <input
                    type="number"
                    value={courseDuration}
                    onChange={(e) => setCourseDuration(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                    required
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Topic</label>
                  <select
                    value={courseCategory}
                    onChange={(e) => setCourseCategory(e.target.value as CategoryType)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2 py-2.5 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Programming">Programming</option>
                    <option value="Design">Design</option>
                    <option value="Business">Business</option>
                    <option value="Languages">Languages</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Study Focus Parameters Notes</label>
                <textarea
                  placeholder="e.g. Focused strictly on deploying containers and debugging ports..."
                  value={courseNotes}
                  onChange={(e) => setCourseNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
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
                  Map Enrollment
                </button>
              </div>

            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
};
