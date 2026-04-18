import { ShieldCheck, ShieldAlert, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../context/AppContext';

export function RoleSwitcher() {
  const { state, dispatch } = useApp();

  const handleRoleChange = (role: UserRole) => {
    dispatch({ type: 'SET_CURRENT_ROLE', payload: role });
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-card border border-border rounded-full shadow-lg p-2 flex items-center gap-2 animate-slide-up">
      <span className="text-sm font-bold text-muted-foreground ml-2 mr-2">
        Test Role:
      </span>
      <button
        onClick={() => handleRoleChange('super_admin')}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          state.currentUserRole === 'super_admin'
            ? 'bg-primary text-primary-foreground'
            : 'hover:bg-muted text-muted-foreground hover:text-foreground'
        }`}
      >
        <ShieldAlert className="w-4 h-4" />
        Super Admin
      </button>

      <button
        onClick={() => handleRoleChange('admin')}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          state.currentUserRole === 'admin'
            ? 'bg-primary text-primary-foreground'
            : 'hover:bg-muted text-muted-foreground hover:text-foreground'
        }`}
      >
        <ShieldCheck className="w-4 h-4" />
        Company Admin
      </button>

      <button
        onClick={() => handleRoleChange('agent')}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          state.currentUserRole === 'agent'
            ? 'bg-primary text-primary-foreground'
            : 'hover:bg-muted text-muted-foreground hover:text-foreground'
        }`}
      >
        <User className="w-4 h-4" />
        Agent
      </button>
    </div>
  );
}
