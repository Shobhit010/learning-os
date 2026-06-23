import React from 'react';
import { LearningOSProvider, useLearningOS } from './context/LearningOSContext';
import { Layout } from './components/Layout';
import { DashboardView } from './components/DashboardView';
import { SkillsView } from './components/SkillsView';
import { CoursesView } from './components/CoursesView';
import { BooksView } from './components/BooksView';
import { ProjectsView } from './components/ProjectsView';
import { NotesView } from './components/NotesView';
import { AnalyticsView } from './components/AnalyticsView';
import { PlannerView } from './components/PlannerView';
import { ProfileView } from './components/ProfileView';
import { AICoach } from './components/AICoach';
import { motion } from 'motion/react';

const InnerApp: React.FC = () => {
  const { activeTab } = useLearningOS();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'skills':
        return <SkillsView />;
      case 'courses':
        return <CoursesView />;
      case 'books':
        return <BooksView />;
      case 'projects':
        return <ProjectsView />;
      case 'notes':
        return <NotesView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'planner':
        return <PlannerView />;
      case 'profile':
        return <ProfileView />;
      case 'aicoach':
        return <AICoach />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <Layout>
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full"
      >
        {renderContent()}
      </motion.div>
    </Layout>
  );
};

export default function App() {
  return (
    <LearningOSProvider>
      <InnerApp />
    </LearningOSProvider>
  );
}
