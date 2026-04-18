// @ts-nocheck
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  Users,
  FolderKanban,
  CheckCircle,
  Ticket,
  TrendingUp,
  Clock,
  Activity,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const COLORS = ['#58A6FF', '#A371F7', '#D29922', '#3FB950'];

export function Dashboard() {
  const { state } = useApp();
  const { t, dir } = useLanguage();

  // Calculate stats
  const stats = {
    totalClients: state.clients.length,
    activeProjects: state.projects.filter((p) => p.status !== 'completed').length,
    completedTasks: state.tasks.filter((t) => t.status === 'done').length,
    openTickets: state.tickets.filter((t) => t.status === 'open' || t.status === 'inProgress')
      .length,
  };

  // Projects by status data
  const projectsByStatus = [
    { name: t('planning'), value: state.projects.filter((p) => p.status === 'planning').length },
    { name: t('inProgress'), value: state.projects.filter((p) => p.status === 'inProgress').length },
    { name: t('review'), value: state.projects.filter((p) => p.status === 'review').length },
    { name: t('completed'), value: state.projects.filter((p) => p.status === 'completed').length },
  ];

  // Monthly progress data (sample)
  const monthlyData = [
    { month: 'Jan', tasks: 12, projects: 3 },
    { month: 'Feb', tasks: 18, projects: 5 },
    { month: 'Mar', tasks: 25, projects: 4 },
    { month: 'Apr', tasks: 22, projects: 6 },
    { month: 'May', tasks: 30, projects: 8 },
    { month: 'Jun', tasks: 28, projects: 7 },
  ];

  // Recent activity
  const recentActivity = [
    { id: 1, text: t('completedTasks') + ': "تصميم الشاشات"', time: '2 ' + t('thisWeek') },
    { id: 2, text: t('addProject') + ': "منصة تعليمية"', time: '1 ' + t('thisWeek') },
    { id: 3, text: t('addClient') + ': "شركة جديدة"', time: '3 ' + t('thisWeek') },
    { id: 4, text: t('openTickets') + ': 2 ' + t('thisWeek'), time: '1 ' + t('thisWeek') },
  ];

  const statCards = [
    { label: t('totalClients'), value: stats.totalClients, icon: Users, color: '#58A6FF' },
    { label: t('activeProjects'), value: stats.activeProjects, icon: FolderKanban, color: '#A371F7' },
    { label: t('completedTasks'), value: stats.completedTasks, icon: CheckCircle, color: '#3FB950' },
    { label: t('openTickets'), value: stats.openTickets, icon: Ticket, color: '#D29922' },
  ];

  return (
    <div className="space-y-6 animate-fade-in" dir={dir}>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="stat-card"
              style={
                {
                  '--tw-gradient-from': stat.color,
                  '--tw-gradient-to': stat.color + '80',
                } as React.CSSProperties
              }
            >
              <div className="absolute top-0 start-0 w-full h-1 bg-gradient-to-r opacity-80"
                style={{ background: `linear-gradient(to right, ${stat.color}, ${stat.color}40)` }}
              />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: stat.color + '20' }}
                >
                  <Icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Projects by Status */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">{t('projectsByStatus')}</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={projectsByStatus}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                >
                  {projectsByStatus.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#21262D',
                    border: '1px solid #30363D',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-4 justify-center mt-4">
            {projectsByStatus.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[index] }}
                />
                <span className="text-sm text-muted-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Progress */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">{t('monthlyProgress')}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#58A6FF" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#58A6FF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorProjects" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A371F7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#A371F7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                <XAxis dataKey="month" stroke="#8B949E" fontSize={12} />
                <YAxis stroke="#8B949E" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#21262D',
                    border: '1px solid #30363D',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="tasks"
                  stroke="#58A6FF"
                  fillOpacity={1}
                  fill="url(#colorTasks)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="projects"
                  stroke="#A371F7"
                  fillOpacity={1}
                  fill="url(#colorProjects)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">{t('recentActivity')}</h3>
          </div>
          {recentActivity.length > 0 ? (
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
                >
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <div className="flex-1">
                    <p className="text-sm">{activity.text}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">{t('noActivity')}</p>
          )}
        </div>

        {/* Quick Stats */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-success" />
            <h3 className="text-lg font-semibold">{t('stats')}</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>{t('completedTasks')}</span>
                <span className="text-success">
                  {Math.round((stats.completedTasks / state.tasks.length) * 100) || 0}%
                </span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-success rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.round((stats.completedTasks / state.tasks.length) * 100) || 0}%`,
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>{t('projectsByStatus')}</span>
                <span className="text-accent">
                  {Math.round((stats.activeProjects / state.projects.length) * 100) || 0}%
                </span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.round((stats.activeProjects / state.projects.length) * 100) || 0}%`,
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>{t('openTickets')}</span>
                <span className="text-warning">
                  {state.tickets.filter((t) => t.status === 'open').length}
                </span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-warning rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.round((state.tickets.filter((t) => t.status === 'open').length / state.tickets.length) * 100) || 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
