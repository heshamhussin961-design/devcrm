import { useState } from 'react';
import { useApp, Task } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { Modal } from '../common/Modal';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { toast } from '../common/Toast';
import { Plus, Edit, Trash2, CheckCircle, Circle, Clock } from 'lucide-react';

const priorityColors = {
  high: 'badge-red',
  medium: 'badge-yellow',
  low: 'badge-green',
};

const statusIcons = {
  todo: Circle,
  inprogress: Clock,
  done: CheckCircle,
};

export function Tasks() {
  const { state, dispatch } = useApp();
  const { t, dir } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | Task['status']>('all');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    projectId: '',
    assigneeId: '',
    priority: 'medium' as Task['priority'],
    status: 'todo' as Task['status'],
    dueDate: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTask) {
      dispatch({
        type: 'UPDATE_TASK',
        payload: { ...editingTask, ...formData },
      });
      toast('success', t('savedSuccess'));
    } else {
      const newTask: Task = {
        id: String(Date.now()),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
      };
      dispatch({ type: 'ADD_TASK', payload: newTask });
      toast('success', t('savedSuccess'));
    }
    closeModal();
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      projectId: task.projectId,
      assigneeId: task.assigneeId,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
    toast('success', t('deletedSuccess'));
    setDeleteId(null);
  };

  const openAddModal = () => {
    setEditingTask(null);
    setFormData({
      title: '',
      description: '',
      projectId: '',
      assigneeId: '',
      priority: 'medium',
      status: 'todo',
      dueDate: '',
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const toggleTaskStatus = (task: Task) => {
    const statusOrder: Task['status'][] = ['todo', 'inprogress', 'done'];
    const currentIndex = statusOrder.indexOf(task.status);
    const nextStatus = statusOrder[(currentIndex + 1) % 3];
    dispatch({ type: 'UPDATE_TASK', payload: { ...task, status: nextStatus } });
  };

  const getProjectName = (projectId: string) => {
    const project = state.projects.find((p) => p.id === projectId);
    return project?.name || '-';
  };

  const getAssigneeName = (assigneeId: string) => {
    const member = state.team.find((m) => m.id === assigneeId);
    return member?.name || '-';
  };

  const filteredTasks = filter === 'all'
    ? state.tasks
    : state.tasks.filter((task) => task.status === filter);

  return (
    <div className="space-y-6 animate-fade-in" dir={dir}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">{t('tasks')}</h2>
          <p className="text-muted-foreground">
            {t('total')}: {state.tasks.length}
          </p>
        </div>
        <button onClick={openAddModal} className="btn btn-primary">
          <Plus className="w-5 h-5" />
          {t('addTask')}
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'todo', 'inprogress', 'done'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-md text-sm transition-colors ${
              filter === status
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-muted-foreground hover:text-foreground'
            }`}
          >
            {status === 'all' ? t('total') : t(status)}
            {status !== 'all' && (
              <span className="ms-2 opacity-70">
                ({state.tasks.filter((t) => t.status === status).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tasks List */}
      {filteredTasks.length > 0 ? (
        <div className="space-y-3">
          {filteredTasks.map((task) => {
            const StatusIcon = statusIcons[task.status];
            return (
              <div
                key={task.id}
                className={`card flex items-start gap-4 cursor-pointer transition-all ${
                  task.status === 'done' ? 'opacity-60' : ''
                }`}
                onClick={() => toggleTaskStatus(task)}
              >
                <div
                  className={`mt-1 transition-colors ${
                    task.status === 'done'
                      ? 'text-success'
                      : task.status === 'inprogress'
                      ? 'text-warning'
                      : 'text-muted-foreground'
                  }`}
                >
                  <StatusIcon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3
                        className={`font-medium ${
                          task.status === 'done' ? 'line-through' : ''
                        }`}
                      >
                        {task.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                        {task.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`badge ${priorityColors[task.priority]}`}>
                        {t(task.priority)}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-muted-foreground">
                    <span>{t('taskProject')}: {getProjectName(task.projectId)}</span>
                    <span>{t('taskAssignee')}: {getAssigneeName(task.assigneeId)}</span>
                    <span>{t('taskDueDate')}: {task.dueDate}</span>
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => handleEdit(task)}
                    className="btn btn-ghost p-1.5"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteId(task.id)}
                    className="btn btn-ghost p-1.5 text-destructive hover:bg-destructive/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card text-center py-12">
          <CheckCircle className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">{t('noTasks')}</h3>
          <p className="text-muted-foreground mb-4">{t('addFirstTask')}</p>
          <button onClick={openAddModal} className="btn btn-primary">
            <Plus className="w-5 h-5" />
            {t('addTask')}
          </button>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingTask ? t('editTask') : t('addTask')}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">{t('taskTitle')}</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="input"
              required
            />
          </div>
          <div>
            <label className="label">{t('description')}</label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="input min-h-[80px]"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">{t('taskProject')}</label>
              <select
                value={formData.projectId}
                onChange={(e) =>
                  setFormData({ ...formData, projectId: e.target.value })
                }
                className="input"
                required
              >
                <option value="">-- {t('select')} --</option>
                {state.projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">{t('taskAssignee')}</label>
              <select
                value={formData.assigneeId}
                onChange={(e) =>
                  setFormData({ ...formData, assigneeId: e.target.value })
                }
                className="input"
                required
              >
                <option value="">-- {t('select')} --</option>
                {state.team.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">{t('taskPriority')}</label>
              <select
                value={formData.priority}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    priority: e.target.value as Task['priority'],
                  })
                }
                className="input"
              >
                <option value="high">{t('high')}</option>
                <option value="medium">{t('medium')}</option>
                <option value="low">{t('low')}</option>
              </select>
            </div>
            <div>
              <label className="label">{t('taskStatus')}</label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as Task['status'],
                  })
                }
                className="input"
              >
                <option value="todo">{t('todo')}</option>
                <option value="inprogress">{t('inprogress')}</option>
                <option value="done">{t('done')}</option>
              </select>
            </div>
            <div>
              <label className="label">{t('taskDueDate')}</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) =>
                  setFormData({ ...formData, dueDate: e.target.value })
                }
                className="input"
              />
            </div>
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
        title={t('deleteTask')}
      />
    </div>
  );
}
