import { useState } from 'react';
import { useApp, TeamMember } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { Modal } from '../common/Modal';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { toast } from '../common/Toast';
import { Plus, Edit, Trash2, User, Mail, Briefcase, CheckSquare } from 'lucide-react';

const roleLabels = {
  developer: 'roleDeveloper',
  designer: 'roleDesigner',
  pm: 'rolePM',
  qa: 'roleQA',
  devops: 'roleDevOps',
} as const;

export function Team() {
  const { state, dispatch } = useApp();
  const { t, dir } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'developer' as TeamMember['role'],
    status: 'offline' as TeamMember['status'],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMember) {
      dispatch({
        type: 'UPDATE_TEAM_MEMBER',
        payload: { ...editingMember, ...formData },
      });
      toast('success', t('savedSuccess'));
    } else {
      const newMember: TeamMember = {
        id: String(Date.now()),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
      };
      dispatch({ type: 'ADD_TEAM_MEMBER', payload: newMember });
      toast('success', t('savedSuccess'));
    }
    closeModal();
  };

  const handleEdit = (member: TeamMember) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      email: member.email,
      role: member.role,
      status: member.status,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE_TEAM_MEMBER', payload: id });
    toast('success', t('deletedSuccess'));
    setDeleteId(null);
  };

  const openAddModal = () => {
    setEditingMember(null);
    setFormData({
      name: '',
      email: '',
      role: 'developer',
      status: 'offline',
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingMember(null);
  };

  const getMemberTasks = (memberId: string) => {
    return state.tasks.filter((task) => task.assigneeId === memberId).length;
  };

  const getActiveTasks = (memberId: string) => {
    return state.tasks.filter(
      (task) => task.assigneeId === memberId && task.status !== 'done'
    ).length;
  };

  return (
    <div className="space-y-6 animate-fade-in" dir={dir}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">{t('team')}</h2>
          <p className="text-muted-foreground">
            {t('total')}: {state.team.length}
          </p>
        </div>
        <button onClick={openAddModal} className="btn btn-primary">
          <Plus className="w-5 h-5" />
          {t('addMember')}
        </button>
      </div>

      {/* Team Grid */}
      {state.team.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {state.team.map((member) => (
            <div key={member.id} className="card hover:border-primary/50">
              <div className="flex flex-col items-center text-center mb-4">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-3">
                    <User className="w-10 h-10 text-primary" />
                  </div>
                  <div
                    className={`absolute bottom-1 end-0 w-4 h-4 rounded-full border-2 border-card ${
                      member.status === 'online'
                        ? 'bg-success'
                        : 'bg-muted-foreground'
                    }`}
                  />
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <span className="badge badge-purple mt-2">
                  {t(roleLabels[member.role])}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{member.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Briefcase className="w-4 h-4 flex-shrink-0" />
                  <span>
                    {getActiveTasks(member.id)} / {getMemberTasks(member.id)}{' '}
                    {t('tasksAssigned')}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`badge ${
                      member.status === 'online' ? 'badge-green' : 'badge-yellow'
                    }`}
                  >
                    {member.status === 'online' ? t('online') : t('offline')}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 pt-4 mt-4 border-t border-border">
                <button
                  onClick={() => handleEdit(member)}
                  className="btn btn-ghost flex-1 text-sm"
                >
                  <Edit className="w-4 h-4" />
                  {t('edit')}
                </button>
                <button
                  onClick={() => setDeleteId(member.id)}
                  className="btn btn-ghost text-destructive hover:bg-destructive/20"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <User className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">{t('noTeamMembers')}</h3>
          <p className="text-muted-foreground mb-4">{t('addFirstMember')}</p>
          <button onClick={openAddModal} className="btn btn-primary">
            <Plus className="w-5 h-5" />
            {t('addMember')}
          </button>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingMember ? t('editMember') : t('addMember')}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">{t('memberName')}</label>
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
            <label className="label">{t('memberEmail')}</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="input"
              required
            />
          </div>
          <div>
            <label className="label">{t('memberRole')}</label>
            <select
              value={formData.role}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  role: e.target.value as TeamMember['role'],
                })
              }
              className="input"
            >
              <option value="developer">{t('roleDeveloper')}</option>
              <option value="designer">{t('roleDesigner')}</option>
              <option value="pm">{t('rolePM')}</option>
              <option value="qa">{t('roleQA')}</option>
              <option value="devops">{t('roleDevOps')}</option>
            </select>
          </div>
          <div>
            <label className="label">{t('status')}</label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value as TeamMember['status'],
                })
              }
              className="input"
            >
              <option value="online">{t('online')}</option>
              <option value="offline">{t('offline')}</option>
            </select>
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
        title={t('deleteMember')}
      />
    </div>
  );
}
