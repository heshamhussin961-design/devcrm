import { useState } from 'react';
import { useApp, Project } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { Modal } from '../common/Modal';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { toast } from '../common/Toast';
import { Plus, Edit, Trash2, List, LayoutGrid, Users, DollarSign, Calendar } from 'lucide-react';

const statusColors = {
  planning: 'bg-primary/20 text-primary',
  inProgress: 'bg-accent/20 text-accent',
  review: 'bg-warning/20 text-warning',
  completed: 'bg-success/20 text-success',
};

const statusKeys = {
  planning: 'planning',
  inProgress: 'inProgress',
  review: 'review',
  completed: 'completed',
} as const;

export function Projects() {
  const { state, dispatch } = useApp();
  const { t, dir } = useLanguage();
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    clientId: '',
    status: 'planning' as Project['status'],
    progress: 0,
    budget: 0,
    startDate: '',
    deadline: '',
    teamIds: [] as string[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProject) {
      dispatch({
        type: 'UPDATE_PROJECT',
        payload: { ...editingProject, ...formData },
      });
      toast('success', t('savedSuccess'));
    } else {
      const newProject: Project = {
        id: String(Date.now()),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
      };
      dispatch({ type: 'ADD_PROJECT', payload: newProject });
      toast('success', t('savedSuccess'));
    }
    closeModal();
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      name: project.name,
      description: project.description,
      clientId: project.clientId,
      status: project.status,
      progress: project.progress,
      budget: project.budget,
      startDate: project.startDate,
      deadline: project.deadline,
      teamIds: project.teamIds,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE_PROJECT', payload: id });
    toast('success', t('deletedSuccess'));
    setDeleteId(null);
  };

  const openAddModal = () => {
    setEditingProject(null);
    setFormData({
      name: '',
      description: '',
      clientId: '',
      status: 'planning',
      progress: 0,
      budget: 0,
      startDate: '',
      deadline: '',
      teamIds: [],
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProject(null);
  };

  const getClientName = (clientId: string) => {
    const client = state.clients.find((c) => c.id === clientId);
    return client?.name || '-';
  };

  const kanbanColumns = ['planning', 'inProgress', 'review', 'completed'] as const;

  const ProjectCard = ({ project }: { project: Project }) => (
    <div className="card p-3 mb-2 cursor-pointer hover:border-primary/50">
      <h4 className="font-medium text-sm mb-2">{project.name}</h4>
      <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
        {project.description}
      </p>
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
        <Users className="w-3 h-3" />
        <span>{getClientName(project.clientId)}</span>
      </div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <DollarSign className="w-3 h-3" />
          <span>{project.budget.toLocaleString()}</span>
        </div>
        <span className="text-xs text-muted-foreground">
          {project.progress}%
        </span>
      </div>
      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full"
          style={{ width: `${project.progress}%` }}
        />
      </div>
      <div className="flex gap-1 mt-2 pt-2 border-t border-border">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleEdit(project);
          }}
          className="btn btn-ghost p-1.5"
        >
          <Edit className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setDeleteId(project.id);
          }}
          className="btn btn-ghost p-1.5 text-destructive hover:bg-destructive/20"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in" dir={dir}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">{t('projects')}</h2>
          <p className="text-muted-foreground">
            {t('total')}: {state.projects.length}
          </p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-secondary rounded-md p-1">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                viewMode === 'kanban'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                viewMode === 'list'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <button onClick={openAddModal} className="btn btn-primary">
            <Plus className="w-5 h-5" />
            {t('addProject')}
          </button>
        </div>
      </div>

      {/* Kanban View */}
      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto">
          {kanbanColumns.map((status) => (
            <div key={status} className="min-w-[280px]">
              <div className="flex items-center justify-between mb-3 px-1">
                <h3 className="font-semibold text-sm">
                  {t(statusKeys[status])}
                </h3>
                <span className={`badge ${statusColors[status]}`}>
                  {state.projects.filter((p) => p.status === status).length}
                </span>
              </div>
              <div className="bg-secondary/30 rounded-lg p-2 min-h-[400px]">
                {state.projects
                  .filter((p) => p.status === status)
                  .map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                {state.projects.filter((p) => p.status === status).length ===
                  0 && (
                  <div className="text-center py-8 text-muted-foreground text-sm">
                    {t('noProjects')}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        // List View
        <div className="card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary">
                <tr>
                  <th className="px-4 py-3 text-start text-sm font-medium text-muted-foreground">
                    {t('projectName')}
                  </th>
                  <th className="px-4 py-3 text-start text-sm font-medium text-muted-foreground">
                    {t('projectClient')}
                  </th>
                  <th className="px-4 py-3 text-start text-sm font-medium text-muted-foreground">
                    {t('projectStatus')}
                  </th>
                  <th className="px-4 py-3 text-start text-sm font-medium text-muted-foreground">
                    {t('projectProgress')}
                  </th>
                  <th className="px-4 py-3 text-start text-sm font-medium text-muted-foreground">
                    {t('projectBudget')}
                  </th>
                  <th className="px-4 py-3 text-start text-sm font-medium text-muted-foreground">
                    {t('actions')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {state.projects.map((project) => (
                  <tr
                    key={project.id}
                    className="border-t border-border hover:bg-secondary/30"
                  >
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium">{project.name}</p>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {project.description}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {getClientName(project.clientId)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`badge ${statusColors[project.status]}`}
                      >
                        {t(
                          statusKeys[
                            project.status as keyof typeof statusKeys
                          ] as 'planning' | 'inProgress' | 'review' | 'completed'
                        )}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-xs">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {project.budget.toLocaleString()} $
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleEdit(project)}
                          className="btn btn-ghost p-1.5"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteId(project.id)}
                          className="btn btn-ghost p-1.5 text-destructive hover:bg-destructive/20"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {state.projects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">{t('noProjects')}</p>
              <button onClick={openAddModal} className="btn btn-primary mt-4">
                <Plus className="w-5 h-5" />
                {t('addFirstProject')}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingProject ? t('editProject') : t('addProject')}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">{t('projectName')}</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="input"
                required
              />
            </div>
            <div>
              <label className="label">{t('projectClient')}</label>
              <select
                value={formData.clientId}
                onChange={(e) =>
                  setFormData({ ...formData, clientId: e.target.value })
                }
                className="input"
                required
              >
                <option value="">-- {t('select')} --</option>
                {state.clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">{t('projectStatus')}</label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as Project['status'],
                  })
                }
                className="input"
              >
                <option value="planning">{t('planning')}</option>
                <option value="inProgress">{t('inProgress')}</option>
                <option value="review">{t('review')}</option>
                <option value="completed">{t('completed')}</option>
              </select>
            </div>
            <div>
              <label className="label">{t('projectProgress')} ({formData.progress}%)</label>
              <input
                type="range"
                min="0"
                max="100"
                value={formData.progress}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    progress: Number(e.target.value),
                  })
                }
                className="input"
              />
            </div>
            <div>
              <label className="label">{t('projectBudget')}</label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    budget: Number(e.target.value),
                  })
                }
                className="input"
              />
            </div>
            <div>
              <label className="label">{t('projectStart')}</label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                className="input"
              />
            </div>
            <div>
              <label className="label">{t('projectDeadline')}</label>
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) =>
                  setFormData({ ...formData, deadline: e.target.value })
                }
                className="input"
              />
            </div>
          </div>
          <div>
            <label className="label">{t('description')}</label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="input min-h-[100px]"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={closeModal} className="btn btn-secondary flex-1">
              {t('cancel')}
            </button>
            <button type="submit" className="btn btn-primary flex-1">
              {t('save')}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteId && handleDelete(deleteId)}
        title={t('deleteProject')}
      />
    </div>
  );
}
