// @ts-nocheck
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { TrendingUp, Users, FolderKanban, CheckCircle, Ticket } from 'lucide-react';

const COLORS = ['#58A6FF', '#A371F7', '#D29922', '#3FB950'];

export function Reports() {
  const { state } = useApp();
  const { t, dir } = useLanguage();

  // Team performance data
  const teamPerformance = state.team.map((member) => ({
    name: member.name,
    tasks: state.tasks.filter((task) => task.assigneeId === member.id).length,
    completed: state.tasks.filter(
      (task) => task.assigneeId === member.id && task.status === 'done'
    ).length,
  }));

  // Tasks distribution by priority
  const tasksByPriority = [
    { name: t('high'), value: state.tasks.filter((t) => t.priority === 'high').length },
    { name: t('medium'), value: state.tasks.filter((t) => t.priority === 'medium').length },
    { name: t('low'), value: state.tasks.filter((t) => t.priority === 'low').length },
  ];

  // Tasks distribution by status
  const tasksByStatus = [
    { name: t('todo'), value: state.tasks.filter((t) => t.status === 'todo').length },
    { name: t('inprogress'), value: state.tasks.filter((t) => t.status === 'inprogress').length },
    { name: t('done'), value: state.tasks.filter((t) => t.status === 'done').length },
  ];

  // Projects distribution by status
  const projectsByStatus = [
    { name: t('planning'), value: state.projects.filter((p) => p.status === 'planning').length },
    { name: t('inProgress'), value: state.projects.filter((p) => p.status === 'inProgress').length },
    { name: t('review'), value: state.projects.filter((p) => p.status === 'review').length },
    { name: t('completed'), value: state.projects.filter((p) => p.status === 'completed').length },
  ];

  // Tickets by type
  const ticketsByType = [
    { name: t('bug'), value: state.tickets.filter((t) => t.type === 'bug').length },
    { name: t('feature'), value: state.tickets.filter((t) => t.type === 'feature').length },
    { name: t('question'), value: state.tickets.filter((t) => t.type === 'question').length },
    { name: t('other'), value: state.tickets.filter((t) => t.type === 'other').length },
  ];

  // Summary stats
  const summaryStats = [
    {
      label: t('totalClients'),
      value: state.clients.length,
      icon: Users,
      color: '#58A6FF',
      change: '+12%',
    },
    {
      label: t('activeProjects'),
      value: state.projects.filter((p) => p.status !== 'completed').length,
      icon: FolderKanban,
      color: '#A371F7',
      change: '+8%',
    },
    {
      label: t('completedTasks'),
      value: state.tasks.filter((t) => t.status === 'done').length,
      icon: CheckCircle,
      color: '#3FB950',
      change: '+24%',
    },
    {
      label: t('openTickets'),
      value: state.tickets.filter((t) => t.status === 'open').length,
      icon: Ticket,
      color: '#D29922',
      change: '-15%',
    },
  ];

  // Chart options
  const chartOptions = {
    backgroundColor: '#21262D',
    borderColor: '#30363D',
    textColor: '#8B949E',
  };

  return (
    <div className="space-y-6 animate-fade-in" dir={dir}>
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">{t('reportsTitle')}</h2>
        <p className="text-muted-foreground">{t('stats')}</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: stat.color + '20' }}
                >
                  <Icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <span className="text-xs text-success flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Performance */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">{t('teamPerformance')}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teamPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                <XAxis dataKey="name" stroke="#8B949E" fontSize={12} />
                <YAxis stroke="#8B949E" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#21262D',
                    border: '1px solid #30363D',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="tasks" fill="#58A6FF" radius={[4, 4, 0, 0]} name={t('tasks')} />
                <Bar dataKey="completed" fill="#3FB950" radius={[4, 4, 0, 0]} name={t('completed')} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tasks Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">{t('tasksDistribution')}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tasksByStatus}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {tasksByStatus.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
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
          <div className="flex justify-center gap-4 mt-4">
            {tasksByStatus.map((item, index) => (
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

        {/* Projects Overview */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">{t('projectsOverview')}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectsByStatus} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                <XAxis type="number" stroke="#8B949E" fontSize={12} />
                <YAxis type="category" dataKey="name" stroke="#8B949E" fontSize={12} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#21262D',
                    border: '1px solid #30363D',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {projectsByStatus.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tickets by Type */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">{t('tickets')}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ticketsByType}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {ticketsByType.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#21262D',
                    border: '1px solid #30363D',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
