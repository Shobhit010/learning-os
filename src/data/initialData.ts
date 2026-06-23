import { Skill, Course, Book, Project, Note, Goal, Achievement, StudySession, UserStats } from '../types';

export const INITIAL_SKILLS: Skill[] = [
  // Programming Tree
  {
    id: 's-js',
    name: 'JavaScript Core',
    category: 'Programming',
    level: 4,
    xp: 75,
    totalHours: 120,
    goals: ['Master Prototypes & Closures', 'Understand Event Loop deeply'],
    relatedProjects: ['p-kanban', 'p-learningos'],
    dependencies: [],
    color: 'amber'
  },
  {
    id: 's-ts',
    name: 'TypeScript Advanced',
    category: 'Programming',
    level: 3,
    xp: 45,
    totalHours: 45,
    goals: ['Implement Conditional Generics', 'Differentiate Mapped Types'],
    relatedProjects: ['p-learningos'],
    dependencies: ['s-js'],
    color: 'blue'
  },
  {
    id: 's-react',
    name: 'React 19 Framework',
    category: 'Programming',
    level: 4,
    xp: 15,
    totalHours: 85,
    goals: ['Build high-perf Concurrent UI', 'Leverage server actions'],
    relatedProjects: ['p-learningos', 'p-kanban'],
    dependencies: ['s-js'],
    color: 'blue'
  },
  {
    id: 's-node',
    name: 'Node.js & Systems',
    category: 'Programming',
    level: 3,
    xp: 60,
    totalHours: 50,
    goals: ['Build fast Express Middleware', 'Process Node streams'],
    relatedProjects: ['p-kanban'],
    dependencies: ['s-js'],
    color: 'emerald'
  },
  // Design Tree
  {
    id: 's-uidesign',
    name: 'UI / UX Foundations',
    category: 'Design',
    level: 4,
    xp: 80,
    totalHours: 92,
    goals: ['Establish perfect typography hierarchy', 'Master structural grids & density'],
    relatedProjects: ['p-learningos'],
    dependencies: [],
    color: 'purple'
  },
  {
    id: 's-figma',
    name: 'Figma Mastery',
    category: 'Design',
    level: 4,
    xp: 30,
    totalHours: 70,
    goals: ['Create fully custom design tokens', 'Master nested autolayout component sets'],
    relatedProjects: ['p-learningos'],
    dependencies: ['s-uidesign'],
    color: 'purple'
  },
  {
    id: 's-motion',
    name: 'Motion Design',
    category: 'Design',
    level: 2,
    xp: 90,
    totalHours: 25,
    goals: ['Understand Spring Physics in Framer Motion', 'Design responsive entry cues'],
    relatedProjects: ['p-learningos'],
    dependencies: ['s-uidesign'],
    color: 'rose'
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'c-epic-react',
    title: 'Advanced React patterns & Server Architectures',
    platform: 'Frontend Masters',
    instructor: 'Kent C. Dodds',
    progress: 78,
    modulesCount: 14,
    completedModules: 11,
    durationHours: 24,
    status: 'Active',
    category: 'Programming',
    notes: 'Incredible breakdown of state management, custom context performance mitigations, and new React 19 abstractions.'
  },
  {
    id: 'c-typescript-pro',
    title: 'TypeScript Pro: Type Gymnastics & Compilation',
    platform: 'ExecuteProgram',
    instructor: 'Gary Bernhardt',
    progress: 100,
    modulesCount: 20,
    completedModules: 20,
    durationHours: 12,
    status: 'Completed',
    category: 'Programming',
    notes: 'Finished all challenges and quizzes! Deepened syntax clarity regarding conditional return definitions and index signatures.',
    certificateUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'c-figma-adv',
    title: 'Design System Masterclass',
    platform: 'Smashing Academy',
    instructor: 'Invision Labs',
    progress: 40,
    modulesCount: 10,
    completedModules: 4,
    durationHours: 18,
    status: 'Active',
    category: 'Design',
    notes: 'Working on structural token variants for auto dark-themed modes.'
  },
  {
    id: 'c-high-growth',
    title: 'Product Psychology & Growth Design',
    platform: 'Reforge',
    instructor: 'Elena Verna',
    progress: 0,
    modulesCount: 8,
    completedModules: 0,
    durationHours: 15,
    status: 'Backlog',
    category: 'Business'
  }
];

export const INITIAL_BOOKS: Book[] = [
  {
    id: 'b-ddia',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400',
    progress: 62,
    currentPage: 320,
    totalPages: 512,
    status: 'Reading',
    rating: 5,
    highlights: [
      'An application is data-intensive if data is its principal challenge—its quantity, complexity, or rate of change—rather than compute processing power.',
      'SSTables (Sorted String Tables) are extremely efficient for lookups when combined with Sparse Indexes and Bloom Filters.'
    ],
    takeaways: [
      'No single database serves all constraints. Distinguish OLTP vs OLAP workloads clearly.',
      'Understand trade-offs between durability and synchronous node synchronization metrics.'
    ],
    notes: 'Reading Chapter 8 on Distributed Systems Troubles. The sheer clarity of comparisons between consensus mechanisms is mindblowing.',
    category: 'Programming'
  },
  {
    id: 'b-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    coverUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400',
    progress: 100,
    currentPage: 320,
    totalPages: 320,
    status: 'Completed',
    rating: 5,
    highlights: [
      'You do not rise to the level of your goals. You fall to the level of your systems.',
      'Every action you take is a vote for the type of person you wish to become.'
    ],
    takeaways: [
      'Set visual triggers to anchor learning daily (habit stacking).',
      'Optimize environmental signals so that positive choices have the absolute least resistance (Friction Reduction).'
    ],
    notes: 'Supercharge the Learning OS habit loops using Streak rewards & automated review alerts.',
    category: 'Personal Development'
  },
  {
    id: 'b-non-design',
    title: 'The Non-Designer\'s Design Book',
    author: 'Robin Williams',
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400',
    progress: 10,
    currentPage: 20,
    totalPages: 240,
    status: 'Reading',
    rating: 4,
    highlights: [
      'Contrast, Repetition, Alignment, Proximity—the four foundational pillars of visual communication.'
    ],
    takeaways: [
      'Group related items tightly together; leverage generous micro spacing to draw cognitive separations.'
    ],
    category: 'Design'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p-learningos',
    title: 'Learning OS Command Panel',
    description: 'A beautiful digital hub mapping books, courses, custom skills, and note trackers together with server-side AI feedback loops to optimize lifelong self-education schedules.',
    status: 'In Progress',
    techStack: ['React', 'Express', 'Vite', 'Framer Motion', 'Tailwind CSS', 'Recharts'],
    skillsLearned: ['Motion Design', 'UI / UX Foundations', 'React 19 Framework', 'TypeScript Advanced'],
    githubUrl: 'https://github.com/developer/learning-os',
    lessonsLearned: 'Decoupling larger UI modules prevents runtime token truncation and improves page transition spring smoothness significantly.',
    imageMock: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p-kanban',
    title: 'Distributed Realtime Kanban Base',
    description: 'A distributed workflow manager showing absolute synchronization utilizing state stores, optimistic operations, and light web-socket interfaces.',
    status: 'Shipped',
    techStack: ['Node.js & Systems', 'JavaScript Core', 'React 19 Framework'],
    skillsLearned: ['Node.js & Systems', 'React 19 Framework', 'JavaScript Core'],
    githubUrl: 'https://github.com/developer/realtime-tasks',
    lessonsLearned: 'Properly timed debounces prevent database query spamming when dragging state columns.',
    imageMock: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=600'
  }
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 'n-1',
    title: 'TypeScript Type Gymnastics Notes',
    content: `## Conditional & Distributive Generics

TypeScript generics become incredibly flexible when combined with \`extends\` conditions:

\`\`\`typescript
type IsString<T> = T extends string ? true : false;
type A = IsString<"hello">; // true
type B = IsString<42>;      // false
\`\`\`

### Distributive Law for Unions
When the type parameter mapped over is a bare union parameter, it distributes out:

\`\`\`typescript
type ToArray<Type> = Type extends any ? Type[] : never;
type StrOrNumArr = ToArray<string | number>; // string[] | number[]
\`\`\`

If we want to **prevent** distribution, wrap the extends operands inside square brackets \`[Type]\`:

\`\`\`typescript
type ToArrayNonDist<Type> = [Type] extends [any] ? Type[] : never;
type MixedArr = ToArrayNonDist<string | number>; // (string | number)[]
\`\`\`

### Recursive JSON Types
Let's declare a completely type-safe JSON schema using recursive structures:

\`\`\`typescript
type JSONValue =
  | string
  | number
  | boolean
  | null
  | { [x: string]: JSONValue }
  | JSONValue[];
\`\`\``,
    tags: ['Programming', 'TypeScript', 'Types'],
    createdAt: '2026-06-15T18:30:00.000Z',
    lastModifiedAt: '2026-06-20T10:15:00.000Z',
    isPinned: true,
    relatedEntity: { type: 'skill', id: 's-ts', name: 'TypeScript Advanced' }
  },
  {
    id: 'n-2',
    title: 'The CRA-P Design Principles',
    content: `## Mastering Contrast, Repetition, Alignment, Proximity

These four criteria govern the modern Apple, Linear, and Stripe aesthetic structures.

### Proximity
* Keep elements that tell a combined story physically proximal.
* Do not put massive margins between titles and subtitles—they must lock in together like a visual logo unit.

### Repetition
* Reuse standard colors, shapes, typography choices, and border weight guidelines across all blocks.
* This is exactly why custom Tailwind configurations work so cleanly; they map standard tokens automatically.

### Alignment
* Nothing should be placed haphazardly on a grid.
* Vertical lines must meet cleanly down to the pixel level. Look at card gutters and align items exactly.

### Contrast
* Draw immediate visual energy to the major headings by establishing bold weights and deep slate pigments.
* Secondary metadata can safely be set in smaller, light muted typography. This avoids cognitive pollution.`,
    tags: ['Design', 'UX UI'],
    createdAt: '2026-06-18T09:00:00.000Z',
    lastModifiedAt: '2026-06-19T14:45:00.000Z',
    isPinned: false,
    relatedEntity: { type: 'skill', id: 's-uidesign', name: 'UI / UX Foundations' }
  }
];

export const INITIAL_GOALS: Goal[] = [
  {
    id: 'g-learn-daily',
    title: 'Study 45 minutes daily',
    category: 'Daily',
    status: 'active',
    timeframe: 'daily',
    currentValue: 45,
    targetValue: 45,
    unit: 'minutes',
    deadline: '2026-06-30'
  },
  {
    id: 'g-read-weekly',
    title: 'Weekly Book Progress',
    category: 'Reading',
    status: 'active',
    timeframe: 'weekly',
    currentValue: 3,
    targetValue: 5,
    unit: 'chapters',
    deadline: '2026-06-28'
  },
  {
    id: 'g-ship-los',
    title: 'Ship Learning OS v1',
    category: 'Projects',
    status: 'active',
    timeframe: 'monthly',
    currentValue: 80,
    targetValue: 100,
    unit: '% complete',
    deadline: '2026-06-25'
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a-streak-7',
    title: 'Consistently Strong',
    description: 'Maintain a 7-day learning streak in Learning OS.',
    iconName: 'Flame',
    isUnlocked: true,
    unlockedAt: '2026-06-21',
    points: 150
  },
  {
    id: 'a-hours-100',
    title: 'Century Voyager',
    description: 'Direct log of 100 total hours invested across learning nodes.',
    iconName: 'Clock',
    isUnlocked: false,
    points: 300
  },
  {
    id: 'a-book-worm',
    title: 'Bibliophile Elite',
    description: 'Fully read and extract takeaways from 2 or more books.',
    iconName: 'BookOpen',
    isUnlocked: true,
    unlockedAt: '2026-06-10',
    points: 200
  },
  {
    id: 'a-deep-work',
    title: 'Flow-State Artisan',
    description: 'Complete a single study session exceeding 2 continuous hours.',
    iconName: 'Zap',
    isUnlocked: true,
    unlockedAt: '2026-06-19',
    points: 100
  },
  {
    id: 'a-shipped',
    title: 'Product Creator',
    description: 'Ship 1 side project connected to a master skill node.',
    iconName: 'Rocket',
    isUnlocked: true,
    unlockedAt: '2026-06-12',
    points: 250
  }
];

/**
 * Past 4 weeks of structured learning to feed heatmaps, charts, and timeline records
 */
export const INITIAL_SESSIONS: StudySession[] = [
  { id: 'sess-1', date: '2026-06-22', durationMinutes: 60, activityType: 'Skill Practice', relatedName: 'TypeScript Advanced' },
  { id: 'sess-2', date: '2026-06-22', durationMinutes: 45, activityType: 'Book', relatedName: 'Designing Data-Intensive Applications' },
  { id: 'sess-3', date: '2026-06-21', durationMinutes: 90, activityType: 'Project', relatedName: 'Learning OS Command Panel' },
  { id: 'sess-4', date: '2026-06-20', durationMinutes: 50, activityType: 'Book', relatedName: 'Designing Data-Intensive Applications' },
  { id: 'sess-5', date: '2026-06-19', durationMinutes: 130, activityType: 'Project', relatedName: 'Learning OS Command Panel' },
  { id: 'sess-6', date: '2026-06-18', durationMinutes: 40, activityType: 'Course', relatedName: 'Advanced React patterns' },
  { id: 'sess-7', date: '2026-06-17', durationMinutes: 65, activityType: 'Note Taking', relatedName: 'TypeScript Type Gymnastics Notes' },
  { id: 'sess-8', date: '2026-06-16', durationMinutes: 50, activityType: 'Course', relatedName: 'Advanced React patterns' },
  { id: 'sess-9', date: '2026-06-15', durationMinutes: 120, activityType: 'Project', relatedName: 'Distributed Realtime Kanban Base' },
  { id: 'sess-10', date: '2026-06-14', durationMinutes: 45, activityType: 'Book', relatedName: 'Atomic Habits' },
  { id: 'sess-11', date: '2026-06-13', durationMinutes: 90, activityType: 'Project', relatedName: 'Distributed Realtime Kanban Base' },
  { id: 'sess-12', date: '2026-06-12', durationMinutes: 110, activityType: 'Project', relatedName: 'Distributed Realtime Kanban Base' },
  { id: 'sess-13', date: '2026-06-11', durationMinutes: 45, activityType: 'Book', relatedName: 'Atomic Habits' },
  { id: 'sess-14', date: '2026-06-10', durationMinutes: 60, activityType: 'Book', relatedName: 'Atomic Habits' },
  { id: 'sess-15', date: '2026-06-09', durationMinutes: 40, activityType: 'Course', relatedName: 'TypeScript Pro' },
  { id: 'sess-16', date: '2026-06-08', durationMinutes: 50, activityType: 'Course', relatedName: 'TypeScript Pro' }
];

export const INITIAL_STATS: UserStats = {
  learningScore: 87,
  xpTotal: 2470,
  streak: {
    current: 12,
    longest: 24,
    lastActive: '2026-06-22'
  }
};
