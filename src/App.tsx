import React from 'react';
import { LearnerProvider, useLearner } from './context/LearnerContext';
import { ShellAHeader } from './components/ShellAHeader';
import { ShellAFooter } from './components/ShellAFooter';
import { HomePage } from './pages/HomePage';
import { DiscoverPage } from './pages/DiscoverPage';
import { PathsPage } from './pages/PathsPage';
import { SkillHubPage } from './pages/SkillHubPage';
import { ProfilePage } from './pages/ProfilePage';
import { CommunityPage } from './pages/CommunityPage';
import { CourseWorkspacePage } from './pages/CourseWorkspacePage';
import type { SkillCategory } from './types/curriculum';
import { ErrorBoundary } from './components/ErrorBoundary';

const VALID_SKILLS: SkillCategory[] = [
  'reading',
  'listening',
  'speaking',
  'writing',
  'vocabulary',
  'grammar',
];

const AppRouter: React.FC = () => {
  const { currentPath } = useLearner();
  const pathname = currentPath.split('?')[0] || '/';

  if (pathname.startsWith('/course/')) {
    const courseId = pathname.replace('/course/', '').trim();
    return <CourseWorkspacePage courseId={courseId} />;
  }

  let pageContent: React.ReactNode = <HomePage />;

  if (pathname === '/discover') {
    pageContent = <DiscoverPage />;
  } else if (pathname === '/paths') {
    pageContent = <PathsPage />;
  } else if (pathname === '/profile') {
    pageContent = <ProfilePage />;
  } else if (pathname === '/community') {
    pageContent = <CommunityPage />;
  } else if (pathname.startsWith('/skills/')) {
    const rawSkill = pathname.replace('/skills/', '').trim() as SkillCategory;
    const skill = VALID_SKILLS.includes(rawSkill) ? rawSkill : 'reading';
    pageContent = <SkillHubPage skill={skill} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 flex flex-col">
      <ShellAHeader />
      <main className="flex-1">{pageContent}</main>
      <ShellAFooter />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <LearnerProvider>
        <AppRouter />
      </LearnerProvider>
    </ErrorBoundary>
  );
}
