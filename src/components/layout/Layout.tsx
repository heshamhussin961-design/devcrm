import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { RoleSwitcher } from '../common/RoleSwitcher';

interface LayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

const pageTitles: Record<string, 'dashboard' | 'clients' | 'projects' | 'tasks' | 'team' | 'tickets' | 'reports'> = {
  dashboard: 'dashboard',
  clients: 'clients',
  projects: 'projects',
  tasks: 'tasks',
  team: 'team',
  tickets: 'tickets',
  reports: 'reports',
};

export function Layout({ children, currentPage, onNavigate }: LayoutProps) {
  const { state } = useApp();
  const { t, dir } = useLanguage();

  const titleKey = pageTitles[currentPage] || 'dashboard';

  return (
    <div className="min-h-screen bg-background">
      <Sidebar currentPage={currentPage} onNavigate={onNavigate} />

      <main
        className={`
          transition-all duration-300 min-h-screen
          ${state.sidebarCollapsed ? (dir === 'rtl' ? 'mr-16' : 'ml-16') : (dir === 'rtl' ? 'mr-64' : 'ml-64')}
        `}
      >
        <Header title={t(titleKey)} />
        <div className="p-6">
          {children}
        </div>
      </main>
      <RoleSwitcher />
    </div>
  );
}
