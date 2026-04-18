import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';

// Types
export type UserRole = 'super_admin' | 'admin' | 'agent';
export type ClientStage = 'new' | 'contacted' | 'meeting' | 'offer' | 'sold';

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'active' | 'inactive';
  stage?: ClientStage;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  clientId: string;
  status: 'planning' | 'inProgress' | 'review' | 'completed';
  progress: number;
  budget: number;
  startDate: string;
  deadline: string;
  teamIds: string[];
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  projectId: string;
  assigneeId: string;
  priority: 'high' | 'medium' | 'low';
  status: 'todo' | 'inprogress' | 'done';
  dueDate: string;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'developer' | 'designer' | 'pm' | 'qa' | 'devops';
  avatar?: string;
  status: 'online' | 'offline';
  createdAt: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  type: 'bug' | 'feature' | 'question' | 'other';
  status: 'open' | 'inProgress' | 'resolved' | 'closed';
  priority: 'high' | 'medium' | 'low';
  customerId: string;
  notes: string;
  createdAt: string;
}

interface AppState {
  clients: Client[];
  projects: Project[];
  tasks: Task[];
  team: TeamMember[];
  tickets: Ticket[];
  sidebarCollapsed: boolean;
  currentUserRole: UserRole;
  initialized: boolean;
}

type AppAction =
  | { type: 'INIT_STATE'; payload: Partial<AppState> }
  | { type: 'SET_SIDEBAR_COLLAPSED'; payload: boolean }
  | { type: 'SET_CURRENT_ROLE'; payload: UserRole }
  // Clients
  | { type: 'ADD_CLIENT'; payload: Client }
  | { type: 'UPDATE_CLIENT'; payload: Client }
  | { type: 'DELETE_CLIENT'; payload: string }
  // Projects
  | { type: 'ADD_PROJECT'; payload: Project }
  | { type: 'UPDATE_PROJECT'; payload: Project }
  | { type: 'DELETE_PROJECT'; payload: string }
  // Tasks
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  // Team
  | { type: 'ADD_TEAM_MEMBER'; payload: TeamMember }
  | { type: 'UPDATE_TEAM_MEMBER'; payload: TeamMember }
  | { type: 'DELETE_TEAM_MEMBER'; payload: string }
  // Tickets
  | { type: 'ADD_TICKET'; payload: Ticket }
  | { type: 'UPDATE_TICKET'; payload: Ticket }
  | { type: 'DELETE_TICKET'; payload: string };

const initialState: AppState = {
  clients: [],
  projects: [],
  tasks: [],
  team: [],
  tickets: [],
  sidebarCollapsed: false,
  currentUserRole: 'admin',
  initialized: false,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'INIT_STATE':
      return { ...state, ...action.payload, initialized: true };
    case 'SET_SIDEBAR_COLLAPSED':
      return { ...state, sidebarCollapsed: action.payload };
    case 'SET_CURRENT_ROLE':
      return { ...state, currentUserRole: action.payload };
    // Clients
    case 'ADD_CLIENT':
      return { ...state, clients: [...state.clients, action.payload] };
    case 'UPDATE_CLIENT':
      return {
        ...state,
        clients: state.clients.map((c) =>
          c.id === action.payload.id ? action.payload : c
        ),
      };
    case 'DELETE_CLIENT':
      return {
        ...state,
        clients: state.clients.filter((c) => c.id !== action.payload),
      };
    // Projects
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] };
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case 'DELETE_PROJECT':
      return {
        ...state,
        projects: state.projects.filter((p) => p.id !== action.payload),
      };
    // Tasks
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };
    // Team
    case 'ADD_TEAM_MEMBER':
      return { ...state, team: [...state.team, action.payload] };
    case 'UPDATE_TEAM_MEMBER':
      return {
        ...state,
        team: state.team.map((m) =>
          m.id === action.payload.id ? action.payload : m
        ),
      };
    case 'DELETE_TEAM_MEMBER':
      return {
        ...state,
        team: state.team.filter((m) => m.id !== action.payload),
      };
    // Tickets
    case 'ADD_TICKET':
      return { ...state, tickets: [...state.tickets, action.payload] };
    case 'UPDATE_TICKET':
      return {
        ...state,
        tickets: state.tickets.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case 'DELETE_TICKET':
      return {
        ...state,
        tickets: state.tickets.filter((t) => t.id !== action.payload),
      };
    default:
      return state;
  }
}

// Initial sample data
const sampleData = {
  clients: [
    { id: '1', name: 'أحمد محمد', email: 'ahmed@techcorp.com', phone: '01012345678', company: 'TechCorp', status: 'active' as const, stage: 'new' as const, createdAt: '2024-01-15' },
    { id: '2', name: 'سارة علي', email: 'sara@startup.io', phone: '01123456789', company: 'Startup.io', status: 'active' as const, stage: 'contacted' as const, createdAt: '2024-02-01' },
    { id: '3', name: 'خالد عمر', email: 'khaled@enterprise.com', phone: '01234567890', company: 'Enterprise Co', status: 'inactive' as const, stage: 'sold' as const, createdAt: '2024-01-20' },
    { id: '4', name: 'فاطمة حسن', email: 'fatima@retail.net', phone: '01567890123', company: 'Retail Net', status: 'active' as const, stage: 'meeting' as const, createdAt: '2024-03-05' },
    { id: '5', name: 'عمر يوسف', email: 'omar@agency.com', phone: '01678901234', company: 'Creative Agency', status: 'active' as const, stage: 'new' as const, createdAt: '2024-02-15' },
  ] as Client[],
  projects: [
    { id: '1', name: 'تطبيق موبايل', description: 'تطوير تطبيق iOS و Android', clientId: '1', status: 'inProgress' as const, progress: 65, budget: 50000, startDate: '2024-01-01', deadline: '2024-06-30', teamIds: ['1', '2'], createdAt: '2024-01-01' },
    { id: '2', name: 'موقع ويب جديد', description: 'تصميم وتطوير موقع شركة', clientId: '2', status: 'planning' as const, progress: 20, budget: 25000, startDate: '2024-03-01', deadline: '2024-05-15', teamIds: ['2', '3'], createdAt: '2024-02-20' },
    { id: '3', name: 'نظام إدارة', description: 'نظام ERP للشركة', clientId: '3', status: 'review' as const, progress: 90, budget: 80000, startDate: '2023-10-01', deadline: '2024-04-01', teamIds: ['1', '4'], createdAt: '2023-10-01' },
    { id: '4', name: 'بوابة عملاء', description: 'بوابة للعملاء', clientId: '4', status: 'completed' as const, progress: 100, budget: 30000, startDate: '2023-08-01', deadline: '2023-12-31', teamIds: ['2', '3'], createdAt: '2023-08-01' },
    { id: '5', name: 'تطبيق توصيل', description: 'تطبيق توصيل طعام', clientId: '5', status: 'inProgress' as const, progress: 45, budget: 60000, startDate: '2024-02-01', deadline: '2024-07-01', teamIds: ['1', '2', '4'], createdAt: '2024-02-01' },
    { id: '6', name: 'منصة تعليمية', description: 'منصة تعلم عن بعد', clientId: '1', status: 'planning' as const, progress: 10, budget: 45000, startDate: '2024-04-01', deadline: '2024-09-01', teamIds: ['3', '4'], createdAt: '2024-03-10' },
  ] as Project[],
  tasks: [
    { id: '1', title: 'تصميم الشاشات الرئيسية', description: 'تصميم 5 شاشات رئيسية', projectId: '1', assigneeId: '2', priority: 'high' as const, status: 'done' as const, dueDate: '2024-02-15', createdAt: '2024-01-15' },
    { id: '2', title: 'تطوير API', description: 'بناء واجهة برمجة التطبيقات', projectId: '1', assigneeId: '1', priority: 'high' as const, status: 'inprogress' as const, dueDate: '2024-03-01', createdAt: '2024-01-20' },
    { id: '3', title: 'اختبار التكامل', description: 'اختبار جميع الوحدات', projectId: '1', assigneeId: '4', priority: 'medium' as const, status: 'todo' as const, dueDate: '2024-04-01', createdAt: '2024-02-01' },
    { id: '4', title: 'مراجعة التصميم', description: 'مراجعة نهائية للتصميم', projectId: '2', assigneeId: '3', priority: 'medium' as const, status: 'inprogress' as const, dueDate: '2024-03-20', createdAt: '2024-03-01' },
    { id: '5', title: 'بناء قاعدة البيانات', description: 'تصميم وبناء قاعدة البيانات', projectId: '3', assigneeId: '1', priority: 'high' as const, status: 'done' as const, dueDate: '2024-01-30', createdAt: '2023-10-15' },
    { id: '6', title: 'تطوير لوحة التحكم', description: 'بناء لوحة تحكم المسؤول', projectId: '3', assigneeId: '4', priority: 'high' as const, status: 'done' as const, dueDate: '2024-02-28', createdAt: '2023-11-01' },
    { id: '7', title: 'اختبار الأداء', description: 'اختبار الحمل والأداء', projectId: '3', assigneeId: '4', priority: 'medium' as const, status: 'inprogress' as const, dueDate: '2024-03-15', createdAt: '2024-02-01' },
    { id: '8', title: 'تكامل الدفع', description: 'ربط بوابات الدفع', projectId: '5', assigneeId: '1', priority: 'high' as const, status: 'todo' as const, dueDate: '2024-04-01', createdAt: '2024-02-15' },
  ] as Task[],
  team: [
    { id: '1', name: 'أحمد الخطيب', email: 'ahmed@devteam.com', role: 'developer' as const, status: 'online' as const, createdAt: '2023-01-01' },
    { id: '2', name: 'نورة السعيد', email: 'noura@devteam.com', role: 'designer' as const, status: 'online' as const, createdAt: '2023-02-01' },
    { id: '3', name: 'محمد العتيبي', email: 'mohammed@devteam.com', role: 'pm' as const, status: 'offline' as const, createdAt: '2023-01-15' },
    { id: '4', name: 'سارة القحطاني', email: 'sara@devteam.com', role: 'qa' as const, status: 'online' as const, createdAt: '2023-03-01' },
  ] as TeamMember[],
  tickets: [
    { id: '1', title: 'خطأ في تسجيل الدخول', description: 'لا يمكن للمستخدمين تسجيل الدخول', type: 'bug' as const, status: 'open' as const, priority: 'high' as const, customerId: '1', notes: 'يتم التحقيق', createdAt: '2024-03-10' },
    { id: '2', title: 'طلب إضافة dark mode', description: 'يرجى إضافة الوضع الداكن', type: 'feature' as const, status: 'inProgress' as const, priority: 'medium' as const, customerId: '2', notes: 'قيد التطوير', createdAt: '2024-03-08' },
    { id: '3', title: 'استفسار عن الفوترة', description: 'كيف يمكنني تغيير طريقة الدفع؟', type: 'question' as const, status: 'resolved' as const, priority: 'low' as const, customerId: '3', notes: 'تم الرد', createdAt: '2024-03-05' },
    { id: '4', title: 'خطأ في الطباعة', description: 'التقرير لا يطبع بشكل صحيح', type: 'bug' as const, status: 'open' as const, priority: 'medium' as const, customerId: '4', notes: '', createdAt: '2024-03-12' },
    { id: '5', title: 'طلب تصدير Excel', description: 'أريد تصدير البيانات لملف Excel', type: 'feature' as const, status: 'closed' as const, priority: 'low' as const, customerId: '5', notes: 'تم التنفيذ', createdAt: '2024-02-20' },
  ] as Ticket[],
  sidebarCollapsed: false,
  currentUserRole: 'admin',
  initialized: true,
};

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    // Load from localStorage or use sample data
    const savedData = localStorage.getItem('devcrm_data');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        dispatch({ type: 'INIT_STATE', payload: { ...parsed, currentUserRole: (parsed.currentUserRole as UserRole) || 'admin', initialized: true } });
      } catch {
        dispatch({ type: 'INIT_STATE', payload: sampleData });
      }
    } else {
      dispatch({ type: 'INIT_STATE', payload: sampleData });
    }
  }, []);

  useEffect(() => {
    if (state.initialized) {
      const dataToSave = {
        clients: state.clients,
        projects: state.projects,
        tasks: state.tasks,
        team: state.team,
        tickets: state.tickets,
        sidebarCollapsed: state.sidebarCollapsed,
        currentUserRole: state.currentUserRole,
      };
      localStorage.setItem('devcrm_data', JSON.stringify(dataToSave));
    }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
