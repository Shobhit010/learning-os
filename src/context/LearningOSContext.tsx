import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Skill, Course, Book, Project, Note, Goal, 
  Achievement, StudySession, UserStats, CategoryType 
} from '../types';
import { 
  INITIAL_SKILLS, INITIAL_COURSES, INITIAL_BOOKS, 
  INITIAL_PROJECTS, INITIAL_NOTES, INITIAL_GOALS, 
  INITIAL_ACHIEVEMENTS, INITIAL_SESSIONS, INITIAL_STATS 
} from '../data/initialData';

interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'achievement' | 'levelup' | 'info';
}

interface LearningOSContextType {
  skills: Skill[];
  courses: Course[];
  books: Book[];
  projects: Project[];
  notes: Note[];
  goals: Goal[];
  achievements: Achievement[];
  studySessions: StudySession[];
  userStats: UserStats;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  toasts: Toast[];
  addToast: (title: string, message: string, type?: Toast['type']) => void;
  dismissToast: (id: string) => void;
  
  // CRUD API
  addSkill: (skill: Omit<Skill, 'id' | 'xp' | 'level' | 'totalHours'>) => void;
  incrementSkillHours: (skillId: string, hours: number) => void;
  
  addCourse: (course: Omit<Course, 'id' | 'progress' | 'completedModules'>) => void;
  updateCourse: (course: Course) => void;
  toggleCourseStatus: (id: string) => void;
  completeCourseModule: (id: string) => void;
  
  addBook: (book: Omit<Book, 'id' | 'progress' | 'currentPage' | 'highlights' | 'takeaways'>) => void;
  updateBook: (book: Book) => void;
  updateBookPage: (id: string, page: number) => void;
  addBookHighlight: (id: string, text: string) => void;
  addBookTakeaway: (id: string, text: string) => void;
  
  addProject: (project: Omit<Project, 'id' | 'status'>) => void;
  shipProject: (id: string, lessonsLearned: string) => void;
  
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'lastModifiedAt'>) => void;
  updateNote: (note: Note) => void;
  deleteNote: (id: string) => void;
  
  addGoal: (goal: Omit<Goal, 'id' | 'status'>) => void;
  updateGoalValue: (id: string, value: number) => void;
  toggleGoalStatus: (id: string) => void;
  
  logStudySession: (activityType: StudySession['activityType'], relatedName: string, durationMinutes: number, linkedSkillId?: string) => void;
  resetAllData: () => void;
}

const LearningOSContext = createContext<LearningOSContextType | undefined>(undefined);

export const LearningOSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [skills, setSkills] = useState<Skill[]>(() => {
    const saved = localStorage.getItem('los_skills');
    return saved ? JSON.parse(saved) : INITIAL_SKILLS;
  });

  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('los_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('los_books');
    return saved ? JSON.parse(saved) : INITIAL_BOOKS;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('los_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('los_notes');
    return saved ? JSON.parse(saved) : INITIAL_NOTES;
  });

  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('los_goals');
    return saved ? JSON.parse(saved) : INITIAL_GOALS;
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem('los_achievements');
    return saved ? JSON.parse(saved) : INITIAL_ACHIEVEMENTS;
  });

  const [studySessions, setStudySessions] = useState<StudySession[]>(() => {
    const saved = localStorage.getItem('los_sessions');
    return saved ? JSON.parse(saved) : INITIAL_SESSIONS;
  });

  const [userStats, setUserStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('los_stats');
    return saved ? JSON.parse(saved) : INITIAL_STATS;
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('los_skills', JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    localStorage.setItem('los_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('los_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('los_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('los_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('los_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('los_achievements', JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem('los_sessions', JSON.stringify(studySessions));
  }, [studySessions]);

  useEffect(() => {
    localStorage.setItem('los_stats', JSON.stringify(userStats));
  }, [userStats]);

  // Toast implementation
  const addToast = (title: string, message: string, type: Toast['type'] = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    
    // Auto dismissing
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Re-calculate the absolute Learning Score dynamically
  // Formulas: 
  // - Completed course ratio / Book finishing ratios
  // - Level 4 or 5 skill progress
  // - Active learning streaks
  // - Project shipped score
  useEffect(() => {
    const countCompletedCourses = courses.filter(c => c.status === 'Completed').length;
    const countCompletedBooks = books.filter(b => b.status === 'Completed').length;
    const countShippedProjects = projects.filter(p => p.status === 'Shipped').length;
    
    const countHighLevelSkills = skills.reduce((acc, s) => acc + (s.level > 3 ? 1 : 0), 0);
    const activeStreakBonus = Math.min(20, userStats.streak.current * 1.5);
    
    // Dynamic score calculated between 30 and 100
    const rawScore = 40 + (countCompletedCourses * 8) + (countCompletedBooks * 8) + (countShippedProjects * 12) + (countHighLevelSkills * 5) + activeStreakBonus;
    const calculatedScore = Math.min(100, Math.max(30, Math.floor(rawScore)));

    if (calculatedScore !== userStats.learningScore) {
      setUserStats(prev => ({
        ...prev,
        learningScore: calculatedScore
      }));
    }
  }, [courses, books, projects, skills, userStats.streak.current]);

  // Skills
  const addSkill = (skill: Omit<Skill, 'id' | 'xp' | 'level' | 'totalHours'>) => {
    const newSkill: Skill = {
      ...skill,
      id: 's-' + Math.random().toString(36).substring(2, 9),
      level: 1,
      xp: 0,
      totalHours: 0
    };
    setSkills((prev) => [...prev, newSkill]);
    addToast('Skill Mapped', `"${skill.name}" added to your curriculum tracker!`, 'success');
  };

  const incrementSkillHours = (skillId: string, hours: number) => {
    setSkills((prev) => prev.map((s) => {
      if (s.id !== skillId) return s;
      
      let newXp = s.xp + Math.floor(hours * 30); // 30 XP per hour
      let newLevel = s.level;
      let levelUpMessage = '';

      while (newXp >= 100) {
        newXp -= 100;
        newLevel = Math.min(5, newLevel + 1);
        levelUpMessage = `LVL ${newLevel}! Dual-branch mastery unlocked!`;
      }

      if (newLevel > s.level) {
        setTimeout(() => {
          addToast('Skill Elevated!', `Your mastery in ${s.name} surged to Level ${newLevel}!`, 'levelup');
        }, 100);
      }

      return {
        ...s,
        level: newLevel,
        xp: newXp,
        totalHours: s.totalHours + hours
      };
    }));
  };

  // Courses
  const addCourse = (course: Omit<Course, 'id' | 'progress' | 'completedModules'>) => {
    const newCourse: Course = {
      ...course,
      id: 'c-' + Math.random().toString(36).substring(2, 9),
      progress: 0,
      completedModules: 0,
    };
    setCourses((prev) => [...prev, newCourse]);
    addToast('Course Drafted', `Successfully enrolled in "${course.title}".`, 'success');
  };

  const updateCourse = (course: Course) => {
    setCourses((prev) => prev.map((c) => (c.id === course.id ? course : c)));
  };

  const toggleCourseStatus = (id: string) => {
    setCourses((prev) => prev.map((c) => {
      if (c.id !== id) return c;
      const statusCycle: Course['status'][] = ['Backlog', 'Active', 'Completed'];
      const currentIndex = statusCycle.indexOf(c.status);
      const nextIndex = (currentIndex + 1) % statusCycle.length;
      const nextStatus = statusCycle[nextIndex];

      const completedModules = nextStatus === 'Completed' ? c.modulesCount : (nextStatus === 'Backlog' ? 0 : c.completedModules);
      const progress = nextStatus === 'Completed' ? 100 : (nextStatus === 'Backlog' ? 0 : Math.floor((completedModules / c.modulesCount) * 100));

      if (nextStatus === 'Completed') {
        setTimeout(() => {
          addToast('Curriculum Concluded 🎓', `Finished all modules for "${c.title}"! Excellent job!`, 'success');
          // Increment skill XP for course category
          const matchingSkill = skills.find(s => s.name.toLowerCase().includes(c.category.toLowerCase()));
          if (matchingSkill) {
            incrementSkillHours(matchingSkill.id, c.durationHours * 0.2);
          }
        }, 300);
      }

      return {
        ...c,
        status: nextStatus,
        completedModules,
        progress
      };
    }));
  };

  const completeCourseModule = (id: string) => {
    setCourses((prev) => prev.map((c) => {
      if (c.id !== id) return c;
      const completedModules = Math.min(c.modulesCount, c.completedModules + 1);
      const progress = Math.floor((completedModules / c.modulesCount) * 100);
      const status = completedModules === c.modulesCount ? 'Completed' : 'Active';

      if (status === 'Completed' && c.status !== 'Completed') {
        setTimeout(() => {
          addToast('Course Graduated 🎓', `Completed all ${c.modulesCount} modules of ${c.title}! Outstanding.`, 'success');
        }, 100);
      } else {
        addToast('Module Finished', `Finished module ${completedModules}/${c.modulesCount} of "${c.title}"`, 'info');
      }

      return {
        ...c,
        completedModules,
        progress,
        status
      };
    }));
  };

  // Books
  const addBook = (book: Omit<Book, 'id' | 'progress' | 'currentPage' | 'highlights' | 'takeaways'>) => {
    const newBook: Book = {
      ...book,
      id: 'b-' + Math.random().toString(36).substring(2, 9),
      progress: 0,
      currentPage: 0,
      highlights: [],
      takeaways: []
    };
    setBooks((prev) => [...prev, newBook]);
    addToast('Book Archived', `"${book.title}" added to your virtual shelf.`, 'success');
  };

  const updateBook = (book: Book) => {
    setBooks((prev) => prev.map((b) => (b.id === book.id ? book : b)));
  };

  const updateBookPage = (id: string, page: number) => {
    setBooks((prev) => prev.map((b) => {
      if (b.id !== id) return b;
      const currentPage = Math.min(b.totalPages, Math.max(0, page));
      const progress = Math.floor((currentPage / b.totalPages) * 100);
      const status = currentPage === b.totalPages ? 'Completed' : (currentPage > 0 ? 'Reading' : b.status);

      if (status === 'Completed' && b.status !== 'Completed') {
        setTimeout(() => {
          addToast('Book Completed 📚', `Closed volume: "${b.title}"! Deep insights filed.`, 'success');
          // Check Bookworm achievement
          const alreadyFinished = books.filter(item => item.status === 'Completed').length + 1;
          if (alreadyFinished >= 2) {
            unlockAchievement('a-book-worm');
          }
        }, 100);
      }

      return {
        ...b,
        currentPage,
        progress,
        status
      };
    }));
  };

  const addBookHighlight = (id: string, text: string) => {
    setBooks((prev) => prev.map((b) => {
      if (b.id !== id) return b;
      return {
        ...b,
        highlights: [...b.highlights, text]
      };
    }));
    addToast('Insight Highlighted', 'Your highlight was cataloged into your second brain.', 'info');
  };

  const addBookTakeaway = (id: string, text: string) => {
    setBooks((prev) => prev.map((b) => {
      if (b.id !== id) return b;
      return {
        ...b,
        takeaways: [...b.takeaways, text]
      };
    }));
    addToast('Core Takeaway cataloged', 'Takeaway appended.', 'info');
  };

  // Projects
  const addProject = (project: Omit<Project, 'id' | 'status'>) => {
    const newProject: Project = {
      ...project,
      id: 'p-' + Math.random().toString(36).substring(2, 9),
      status: 'In Progress'
    };
    setProjects((prev) => [...prev, newProject]);
    addToast('Project Drafted', `Initialized build: "${project.title}"! Link code repo.`, 'success');
  };

  const shipProject = (id: string, lessonsLearned: string) => {
    setProjects((prev) => prev.map((p) => {
      if (p.id !== id) return p;
      setTimeout(() => {
        addToast('Project Shipped 🚀', `Deploy complete! Proudly delivered "${p.title}"!`, 'success');
        unlockAchievement('a-shipped');
      }, 100);
      return {
        ...p,
        status: 'Shipped',
        lessonsLearned
      };
    }));
  };

  // Notes
  const addNote = (note: Omit<Note, 'id' | 'createdAt' | 'lastModifiedAt'>) => {
    const dateStr = new Date().toISOString();
    const newNote: Note = {
      ...note,
      id: 'n-' + Math.random().toString(36).substring(2, 9),
      createdAt: dateStr,
      lastModifiedAt: dateStr
    };
    setNotes((prev) => [newNote, ...prev]);
    addToast('Note Recorded 📓', `Drafted "${note.title}" in second brain workspace.`, 'success');
  };

  const updateNote = (note: Note) => {
    setNotes((prev) => prev.map((n) => {
      if (n.id !== note.id) return n;
      return {
        ...note,
        lastModifiedAt: new Date().toISOString()
      };
    }));
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    addToast('Note Trashed', 'Selected note deleted.', 'info');
  };

  // Goals
  const addGoal = (goal: Omit<Goal, 'id' | 'status'>) => {
    const newGoal: Goal = {
      ...goal,
      id: 'g-' + Math.random().toString(36).substring(2, 9),
      status: 'active'
    };
    setGoals((prev) => [...prev, newGoal]);
    addToast('Goal Locked In 🎯', `Objective mapping active: "${goal.title}"`, 'success');
  };

  const updateGoalValue = (id: string, value: number) => {
    setGoals((prev) => prev.map((g) => {
      if (g.id !== id) return g;
      const nextValue = Math.min(g.targetValue, Math.max(0, value));
      const status = nextValue === g.targetValue ? 'completed' : g.status;
      
      if (status === 'completed' && g.status !== 'completed') {
        setTimeout(() => {
          addToast('Goal Cleared 🎯', `Objective met successfully! "${g.title}"!`, 'success');
        }, 100);
      }

      return {
        ...g,
        currentValue: nextValue,
        status
      };
    }));
  };

  const toggleGoalStatus = (id: string) => {
    setGoals((prev) => prev.map((g) => {
      if (g.id !== id) return g;
      const nextStatus: Goal['status'] = g.status === 'completed' ? 'active' : 'completed';
      const currentValue = nextStatus === 'completed' ? g.targetValue : 0;
      
      if (nextStatus === 'completed') {
        setTimeout(() => {
          addToast('Goal Completed 🎯', `Excellent focus clears "${g.title}"!`, 'success');
        }, 100);
      }

      return {
        ...g,
        status: nextStatus,
        currentValue
      };
    }));
  };

  // Study Sessions & Game Mechanic Loops
  const logStudySession = (
    activityType: StudySession['activityType'],
    relatedName: string,
    durationMinutes: number,
    linkedSkillId?: string
  ) => {
    const today = new Date().toISOString().split('T')[0];
    const newSession: StudySession = {
      id: 'sess-' + Math.random().toString(36).substring(2, 9),
      date: today,
      durationMinutes,
      activityType,
      relatedName
    };

    setStudySessions((prev) => [newSession, ...prev]);

    // Calculate added hours
    const addedHours = durationMinutes / 60;
    
    // Add XP to player stats
    const xpEarned = Math.floor(durationMinutes * 1.5);
    setUserStats((prev) => {
      // Manage daily streaks
      let streakCurrent = prev.streak.current;
      let streakLongest = prev.streak.longest;
      const last = prev.streak.lastActive;

      if (last === today) {
        // Already logged sessions today, streak stays
      } else {
        // Compare dates
        const lastDate = new Date(last);
        const todayDate = new Date(today);
        const diffTime = Math.abs(todayDate.getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          streakCurrent += 1;
        } else if (diffDays > 1) {
          streakCurrent = 1;
        }

        if (streakCurrent > streakLongest) {
          streakLongest = streakCurrent;
        }
      }

      return {
        ...prev,
        xpTotal: prev.xpTotal + xpEarned,
        streak: {
          current: streakCurrent,
          longest: streakLongest,
          lastActive: today
        }
      };
    });

    // Elevate skill if linked
    if (linkedSkillId) {
      incrementSkillHours(linkedSkillId, addedHours);
    } else {
      // Find matching skill by string likeness
      const mathSkill = skills.find(s => relatedName.toLowerCase().includes(s.name.toLowerCase()) || s.name.toLowerCase().includes(relatedName.toLowerCase()));
      if (mathSkill) {
        incrementSkillHours(mathSkill.id, addedHours);
      }
    }

    addToast(
      'Session Logged 🔥', 
      `Logged ${durationMinutes}m practicing "${relatedName}". +${xpEarned} XP!`, 
      'success'
    );

    // Global performance checkpoints for achievements
    // Check total hours
    const totalMinutesAcc = studySessions.reduce((acc, s) => acc + s.durationMinutes, 0) + durationMinutes;
    if (totalMinutesAcc >= 6000 && !achievements.find(a => a.id === 'a-hours-100')?.isUnlocked) {
      unlockAchievement('a-hours-100');
    }

    // Check single long focus session (2h = 120m)
    if (durationMinutes >= 120) {
      unlockAchievement('a-deep-work');
    }
  };

  const unlockAchievement = (id: string) => {
    setAchievements((prev) => prev.map((a) => {
      if (a.id !== id || a.isUnlocked) return a;
      
      setTimeout(() => {
        addToast(
          'Achievement Unlocked! 🎖', 
          `"${a.title}" - ${a.description} (+${a.points} XP!)`, 
          'achievement'
        );
      }, 500);

      setUserStats((stats) => ({
        ...stats,
        xpTotal: stats.xpTotal + a.points
      }));

      return {
        ...a,
        isUnlocked: true,
        unlockedAt: new Date().toISOString()
      };
    }));
  };

  const resetAllData = () => {
    localStorage.removeItem('los_skills');
    localStorage.removeItem('los_courses');
    localStorage.removeItem('los_books');
    localStorage.removeItem('los_projects');
    localStorage.removeItem('los_notes');
    localStorage.removeItem('los_goals');
    localStorage.removeItem('los_achievements');
    localStorage.removeItem('los_sessions');
    localStorage.removeItem('los_stats');

    setSkills(INITIAL_SKILLS);
    setCourses(INITIAL_COURSES);
    setBooks(INITIAL_BOOKS);
    setProjects(INITIAL_PROJECTS);
    setNotes(INITIAL_NOTES);
    setGoals(INITIAL_GOALS);
    setAchievements(INITIAL_ACHIEVEMENTS);
    setStudySessions(INITIAL_SESSIONS);
    setUserStats(INITIAL_STATS);
    
    addToast('Database Reset', 'Learning OS workspace has been restored to factory standards.', 'info');
  };

  return (
    <LearningOSContext.Provider value={{
      skills, courses, books, projects, notes, goals, achievements, studySessions, userStats, activeTab, setActiveTab, toasts, addToast, dismissToast,
      addSkill, incrementSkillHours,
      addCourse, updateCourse, toggleCourseStatus, completeCourseModule,
      addBook, updateBook, updateBookPage, addBookHighlight, addBookTakeaway,
      addProject, shipProject,
      addNote, updateNote, deleteNote,
      addGoal, updateGoalValue, toggleGoalStatus,
      logStudySession, resetAllData
    }}>
      {children}
    </LearningOSContext.Provider>
  );
};

export const useLearningOS = () => {
  const context = useContext(LearningOSContext);
  if (context === undefined) {
    throw new Error('useLearningOS must be used within a LearningOSProvider');
  }
  return context;
};
