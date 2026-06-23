export type CategoryType = 'Programming' | 'Design' | 'Business' | 'Marketing' | 'Languages' | 'Personal Development' | 'Other';

export interface Skill {
  id: string;
  name: string;
  category: CategoryType;
  level: number; // 1 to 5
  xp: number; // 0 to 100
  totalHours: number;
  goals: string[];
  relatedProjects: string[]; // Project IDs
  dependencies?: string[]; // IDs of preceding skills
  color: string; // Tailwind tint
}

export interface Course {
  id: string;
  title: string;
  platform: string;
  instructor: string;
  progress: number; // 0 to 100
  modulesCount: number;
  completedModules: number;
  durationHours: number;
  status: 'Backlog' | 'Active' | 'Completed';
  notes?: string;
  certificateUrl?: string;
  category: CategoryType;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl?: string;
  progress: number; // 0 to 100
  currentPage: number;
  totalPages: number;
  status: 'Plan to Read' | 'Reading' | 'Completed';
  rating?: number; // 1 to 5
  highlights: string[];
  takeaways: string[];
  notes?: string;
  category: CategoryType;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: 'In Progress' | 'Shipped';
  techStack: string[];
  skillsLearned: string[];
  githubUrl?: string;
  lessonsLearned?: string;
  imageMock?: string;
}

export interface Note {
  id: string;
  title: string;
  content: string; // Markdown formatted
  tags: string[];
  createdAt: string;
  lastModifiedAt: string;
  isPinned: boolean;
  relatedEntity?: {
    type: 'course' | 'book' | 'project' | 'skill';
    id: string;
    name: string;
  };
}

export interface Goal {
  id: string;
  title: string;
  category: string;
  status: 'active' | 'completed' | 'abandoned';
  timeframe: 'daily' | 'weekly' | 'monthly' | 'yearly';
  currentValue: number;
  targetValue: number;
  unit: string;
  deadline: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon reference
  isUnlocked: boolean;
  unlockedAt?: string;
  points: number;
}

export interface StudySession {
  id: string;
  date: string; // YYYY-MM-DD
  durationMinutes: number;
  activityType: 'Book' | 'Course' | 'Project' | 'Skill Practice' | 'Note Taking';
  relatedName: string;
}

export interface Streak {
  current: number;
  longest: number;
  lastActive: string; // YYYY-MM-DD
}

export interface UserStats {
  learningScore: number;
  xpTotal: number;
  streak: Streak;
}
