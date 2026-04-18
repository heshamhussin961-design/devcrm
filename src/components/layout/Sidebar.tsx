import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  CheckSquare,
  UserCog,
  Ticket,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Code2,
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const menuItems = [
  { id: 'dashboard', icon: LayoutDashboard, labelKey: 'dashboard' as const },
  { id: 'clients', icon: Users, labelKey: 'clients' as const },
  { id: 'projects', icon: FolderKanban, labelKey: 'projects' as const },
  { id: 'tasks', icon: CheckSquare, labelKey: 'tasks' as const },
  { id: 'team', icon: UserCog, labelKey: 'team' as const },
  { id: 'tickets', icon: Ticket, labelKey: 'tickets' as const },
  { id: 'reports', icon: BarChart3, labelKey: 'reports' as const },
];

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { t, dir } = useLanguage();
  const { state, dispatch } = useApp();

  const toggleSidebar = () => {
    dispatch({ type: 'SET_SIDEBAR_COLLAPSED', payload: !state.sidebarCollapsed });
  };

  return (
    <aside
      className={`
        fixed top-0 ${dir === 'rtl' ? 'right-0' : 'left-0'} h-full
        bg-sidebar border-l border-sidebar-border
        transition-all duration-300 z-40
        flex flex-col
        ${state.sidebarCollapsed ? 'w-16' : 'w-64'}
      `}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <Code2 className="w-5 h-5 text-primary-foreground" />
          </div>
          {!state.sidebarCollapsed && (
            <span className="font-bold text-lg text-gradient">DevCRM</span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {menuItems
          .filter((item) => {
            if (state.currentUserRole === 'agent') {
              return !['team', 'reports'].includes(item.id);
            }
            return true;
          })
          .map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`
                w-full sidebar-item
                ${isActive ? 'active' : ''}
                ${state.sidebarCollapsed ? 'justify-center px-0' : ''}
              `}
              title={state.sidebarCollapsed ? t(item.labelKey) : undefined}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!state.sidebarCollapsed && (
                <span className="truncate">{t(item.labelKey)}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="h-12 flex items-center justify-center border-t border-sidebar-border
                   text-muted-foreground hover:text-foreground transition-colors"
      >
        {dir === 'rtl' ? (
          state.sidebarCollapsed ? (
            <ChevronLeft className="w-5 h-5" />
          ) : (
            <ChevronRight className="w-5 h-5" />
          )
        ) : state.sidebarCollapsed ? (
          <ChevronRight className="w-5 h-5" />
        ) : (
          <ChevronLeft className="w-5 h-5" />
        )}
      </button>
    </aside>
  );
}
