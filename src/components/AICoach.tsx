import React, { useState, useEffect, useRef } from 'react';
import { useLearningOS } from '../context/LearningOSContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, Send, Star, Compass, HelpCircle, Loader, 
  Sparkles, RefreshCw, SendHorizontal, AlertCircle, Quote, Flame, Zap, CheckCircle 
} from 'lucide-react';

interface AIInsightItem {
  title: string;
  metric: string;
  description: string;
  type: 'retention' | 'focus' | 'pace' | 'action';
}

interface AIRecommendItem {
  title: string;
  medium: 'Course' | 'Book' | 'Project' | 'Skill';
  reason: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

interface AIInsightsPayload {
  summary: string;
  achievementsQuote: string;
  insights: AIInsightItem[];
  recommendations: AIRecommendItem[];
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export const AICoach: React.FC = () => {
  const { 
    skills, courses, books, projects, goals, userStats, triggerToast 
  } = useLearningOS();

  const [loadingInsights, setLoadingInsights] = useState(false);
  const [insightsArea, setInsightsArea] = useState<AIInsightsPayload | null>(null);

  // Chat parameters
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Incredible day in our digital sandbox. I am your Executive Cognitive Advisor, ready to design high-performance syllabus layouts, side-project sprints, or auditing review patterns. Ask me anything about your current learning stacks.' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);

  const endMsgRef = useRef<HTMLDivElement>(null);

  // 1. Fetch AI diagnostic recommendations
  const fetchAdvisorInsights = async (isManual = false) => {
    setLoadingInsights(true);
    try {
      const response = await fetch('/api/gemini/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skills,
          courses,
          books,
          projects,
          goals,
          currentStreak: userStats.streak.current
        })
      });

      if (!response.ok) {
        throw new Error("Unable to retrieve insights from Express container");
      }

      const data = await response.json();
      setInsightsArea(data);
      if (isManual) {
        triggerToast('Synapse advice nodes refreshed successfully! 🧠', 'success');
      }
    } catch (err: any) {
      console.error(err);
      triggerToast('No active Gemini Key found. Add key in Secrets configuration drawer.', 'info');
    } finally {
      setLoadingInsights(false);
    }
  };

  useEffect(() => {
    fetchAdvisorInsights();
  }, []);

  useEffect(() => {
    endMsgRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 2. Dispatch chat prompts
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || sendingMsg) return;

    const userPrompt = inputVal;
    setInputVal('');
    
    const nextMessages = [...messages, { role: 'user' as const, content: userPrompt }];
    setMessages(nextMessages);
    setSendingMsg(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages,
          context: {
            skills: skills.map(s => s.name),
            courses: courses.map(c => c.title),
            books: books.map(b => b.title),
            projects: projects.map(p => p.title)
          }
        })
      });

      if (!response.ok) {
        throw new Error("Syllabus database unreachable");
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (err) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I am unable to process that request temporarily. Please connect your standard Gemini API Key securely in the AI Studio Secrets panel." 
      }]);
    } finally {
      setSendingMsg(false);
    }
  };

  const getInsightIconColor = (type: string) => {
    switch (type) {
      case 'retention': return 'bg-purple-500/10 text-purple-400';
      case 'focus': return 'bg-amber-500/10 text-amber-500';
      case 'pace': return 'bg-sky-500/10 text-sky-400';
      default: return 'bg-emerald-500/10 text-emerald-400';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-pink-400 uppercase font-bold">Cognitive Mentor Server</span>
          <h2 className="text-2xl font-black font-sans text-slate-100 flex items-center gap-2">
            <Brain className="text-pink-400 w-6 h-6 animate-pulse" /> AI Learning Advisor Terminal
          </h2>
          <p className="text-xs text-slate-400 mt-1">Interfacing server-side metrics to direct code designs, balance review paces, and suggest systematic portfolios side-sprints.</p>
        </div>

        <button
          onClick={() => fetchAdvisorInsights(true)}
          disabled={loadingInsights}
          className="py-2.5 px-4 rounded-xl border border-slate-800 bg-slate-950 text-slate-300 hover:text-slate-100 hover:border-slate-700 font-bold text-xs transition-all flex items-center gap-2"
        >
          {loadingInsights ? <Loader className="w-4 h-4 animate-spin text-pink-400" /> : <RefreshCw className="w-4 h-4 text-pink-400" />}
          Re-Analyze Syllabus Grid
        </button>
      </div>

      {/* 2. Top-level AI diagnostics summary card if loaded */}
      {insightsArea && !loadingInsights && (
        <div className="bg-slate-900/40 p-6 rounded-3xl border border-pink-500/15 relative overflow-hidden flex flex-col md:flex-row justify-between gap-6">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-3 flex-1 min-w-0">
            <span className="text-[9px] font-mono uppercase bg-pink-500/10 text-pink-400 px-2 py-0.5 rounded font-bold">Dynamic Executive verdict</span>
            <p className="text-sm font-medium text-slate-200 leading-relaxed italic">
              "{insightsArea.summary}"
            </p>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono font-bold">
              <Quote className="w-3.5 h-3.5 text-pink-400" /> <span>{insightsArea.achievementsQuote}</span>
            </div>
          </div>
        </div>
      )}

      {/* 3. Dual Workspace layouts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start h-[520px]">
        
        {/* Left pane: insights, suggestions checklist */}
        <div className="lg:col-span-5 bg-slate-900/40 border border-slate-950 rounded-3xl p-5 flex flex-col justify-between h-full overflow-hidden">
          {loadingInsights ? (
            <div className="space-y-4 p-8 text-center flex-1 flex flex-col justify-center items-center">
              <Loader className="w-8 h-8 text-pink-400 animate-spin" />
              <p className="text-xs text-slate-500 italic">Gemini models parsing active syllabus nodes, books index drafts, and logged study hours...</p>
            </div>
          ) : insightsArea ? (
            <div className="space-y-4 overflow-y-auto flex-1 pr-1">
              {/* Target Insights list */}
              <div className="space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-black">Syllabus analysis indicators</span>
                <div className="space-y-2.5">
                  {insightsArea.insights.map((ins, i) => (
                    <div key={i} className="p-3 bg-slate-950/45 border border-slate-900 rounded-xl text-xs space-y-1.5">
                      <div className="flex justify-between items-center">
                        <h4 className="font-bold text-slate-300">{ins.title}</h4>
                        <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${getInsightIconColor(ins.type)}`}>
                          {ins.metric}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-normal">{ins.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Advanced Recommendations */}
              <div className="space-y-3 pt-3 border-t border-slate-850/60">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-black">Optimized recommendations roadmap</span>
                <div className="space-y-2.5">
                  {insightsArea.recommendations.map((rec, i) => (
                    <div key={i} className="p-3.5 bg-slate-950/20 rounded-xl border border-slate-900 text-xs flex gap-3 items-start">
                      <div className="p-1.5 rounded-lg bg-pink-500/10 text-pink-400 mt-0.5">
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="font-bold text-slate-200">{rec.title}</h5>
                          <span className="text-[8px] font-mono text-slate-500 uppercase bg-slate-950 px-1.5 rounded">{rec.difficulty}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 leading-normal italic">"{rec.reason}"</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="p-12 text-center text-xs text-slate-500 flex-1 flex flex-col justify-center items-center space-y-3">
              <AlertCircle className="w-8 h-8 text-slate-600 animate-pulse" />
              <p>Configure process.env.GEMINI_API_KEY in secrets to compile advanced diagnostic panels.</p>
              <button 
                onClick={() => fetchAdvisorInsights()}
                className="py-1.5 px-3 rounded-lg bg-pink-500/15 border border-pink-500/35 text-pink-400 text-xs font-bold"
              >
                Retry handshake
              </button>
            </div>
          )}
          
          <div className="p-3 border-t border-slate-800/60 mt-3 flex justify-between items-center text-[10px] text-slate-500 font-mono">
            <span>Diagnosed level: {userStats.level}</span>
            <span>gemini-3.5-flash active</span>
          </div>
        </div>

        {/* Right pane: career chatbot workshop */}
        <div className="lg:col-span-7 bg-slate-900/40 border border-slate-950 rounded-3xl h-full flex flex-col justify-between overflow-hidden">
          
          <div className="p-4 bg-slate-950/20 border-b border-slate-950 flex justify-between items-center">
            <h4 className="font-bold text-slate-300 text-xs flex items-center gap-1.5 font-sans">
              <Sparkles className="w-4 h-4 text-pink-400" /> Career Advising Terminal Chat
            </h4>
            <span className="p-1 px-2 rounded-full bg-teal-500/10 text-[9px] font-mono text-teal-400">Syncing learning nodes context</span>
          </div>

          {/* Scrolling messages */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 min-h-[300px]">
            {messages.map((m, idx) => (
              <div 
                key={idx}
                className={`flex gap-3.5 text-xs max-w-[85%] ${m.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-xl border flex items-center justify-center font-bold text-slate-950 flex-shrink-0 ${
                  m.role === 'user' 
                    ? 'bg-teal-400 border-teal-500' 
                    : 'bg-gradient-to-br from-pink-500 to-indigo-500 border-purple-500'
                }`}>
                  {m.role === 'user' ? 'U' : 'AI'}
                </div>
                
                <div className={`p-3.5 rounded-2xl leading-relaxed text-slate-300 space-y-1.5 ${
                  m.role === 'user' 
                    ? 'bg-slate-800/80 rounded-tr-none' 
                    : 'bg-slate-950/40 border border-slate-900 rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-line">{m.content}</p>
                </div>
              </div>
            ))}

            {sendingMsg && (
              <div className="flex gap-3 text-xs max-w-[85%]">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-pink-500 to-indigo-500 flex items-center justify-center font-bold text-slate-950 animate-pulse">
                  AI
                </div>
                <div className="p-3 bg-slate-950/40 rounded-2xl rounded-tl-none border border-slate-900 flex items-center gap-2">
                  <span className="text-slate-500 italic">Thinking and compiling syllabus design blocks...</span>
                  <Loader className="w-3.5 h-3.5 text-pink-400 animate-spin" />
                </div>
              </div>
            )}
            <div ref={endMsgRef} />
          </div>

          {/* Prompt field */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-950 bg-slate-950/30 flex gap-2">
            <input
              type="text"
              placeholder="Ask career path, customized bootcamps, or practice directions..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              disabled={sendingMsg}
              className="flex-1 bg-slate-950 border border-slate-850 rounded-xl px-4 py-2 text-xs text-slate-300 focus:outline-none focus:border-pink-500 font-medium"
            />
            <button
              type="submit"
              disabled={sendingMsg}
              className="p-2 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1 shadow shadow-teal-500/10"
            >
              <span>Ask Advisor</span> <SendHorizontal className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
};
