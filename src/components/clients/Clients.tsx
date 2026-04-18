import { useState } from 'react';
import { useApp, Client, ClientStage } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { Modal } from '../common/Modal';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { toast } from '../common/Toast';
import { Plus, Edit, Trash2, Mail, Phone, Building2, Users, Kanban, LayoutGrid, Search, SearchCheck } from 'lucide-react';
import { PipelineBoard } from './PipelineBoard';
import { PropertyMatchAssistant } from './PropertyMatchAssistant';

export function Clients() {
  const { state, dispatch } = useApp();
  const { t, dir } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [matchClient, setMatchClient] = useState<Client | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'pipeline'>('pipeline');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    status: 'active' as 'active' | 'inactive',
    stage: 'new' as ClientStage,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingClient) {
      dispatch({
        type: 'UPDATE_CLIENT',
        payload: { ...editingClient, ...formData },
      });
      toast('success', t('savedSuccess'));
    } else {
      const newClient: Client = {
        id: String(Date.now()),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
      };
      dispatch({ type: 'ADD_CLIENT', payload: newClient });
      toast('success', t('savedSuccess'));
    }
    closeModal();
  };

  const handleEdit = (client: Client) => {
    setEditingClient(client);
    setFormData({
      name: client.name,
      email: client.email,
      phone: client.phone,
      company: client.company,
      status: client.status,
      stage: client.stage || 'new',
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE_CLIENT', payload: id });
    toast('success', t('deletedSuccess'));
    setDeleteId(null);
  };

  const openAddModal = () => {
    setEditingClient(null);
    setFormData({ name: '', email: '', phone: '', company: '', status: 'active', stage: 'new' });
    setIsModalOpen(true);
  };

  const handleMatch = (client: Client) => {
    setMatchClient(client);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingClient(null);
  };

  const getClientProjects = (clientId: string) => {
    return state.projects.filter((p) => p.clientId === clientId).length;
  };

  return (
    <div className="space-y-6 animate-fade-in" dir={dir}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">{t('clients')}</h2>
          <p className="text-muted-foreground">
            {t('total')}: {state.clients.length}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-muted p-1 rounded-lg flex items-center">
            <button
              onClick={() => setViewMode('pipeline')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'pipeline' ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground hover:text-foreground'}`}
              title="Pipeline View"
            >
              <Kanban className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground hover:text-foreground'}`}
              title="Grid View"
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
          </div>
          <button onClick={openAddModal} className="btn btn-primary">
            <Plus className="w-5 h-5" />
            {t('addClient')}
          </button>
        </div>
      </div>

      {/* Clients List */}
      {state.clients.length > 0 ? (
        viewMode === 'pipeline' ? (
          <PipelineBoard onEdit={handleEdit} onMatch={handleMatch} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.clients.map((client) => (
              <div key={client.id} className="card hover:border-primary/50 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{client.name}</h3>
                      <p className="text-sm text-muted-foreground">{client.company || 'غير محدد'}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 items-end">
                    <span className={`badge badge-green`}>
                      {t(`stage_${client.stage}` as any) || client.stage || 'new'}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-sm mb-4 flex-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{client.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    <span>{client.phone}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-3 border-t border-border">
                  <button
                    onClick={() => handleEdit(client)}
                    className="btn btn-ghost flex-1 text-sm bg-primary/10 hover:bg-primary/20 text-primary"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleMatch(client)}
                    className="btn btn-ghost flex-1 text-sm bg-purple-500/10 hover:bg-purple-500/20 text-purple-600"
                  >
                    <SearchCheck className="w-4 h-4" />
                  </button>
                  <a href={`https://wa.me/${client.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="btn btn-ghost flex-1 text-sm bg-green-500/10 hover:bg-green-500/20 text-green-600 flex items-center justify-center">
                     WhatsApp 
                  </a>
                  <button
                    onClick={() => setDeleteId(client.id)}
                    className="btn btn-ghost text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="card text-center py-12">
          <Users className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">{t('noClients')}</h3>
          <p className="text-muted-foreground mb-4">{t('addFirstClient')}</p>
          <button onClick={openAddModal} className="btn btn-primary">
            <Plus className="w-5 h-5" />
            {t('addClient')}
          </button>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingClient ? t('editClient') : t('addClient')}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">{t('clientName')}</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input"
              required
            />
          </div>
          <div>
            <label className="label">{t('clientEmail')}</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="input"
              required
            />
          </div>
          <div>
            <label className="label">{t('clientPhone')}</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="input"
              required
            />
          </div>
          <div>
            <label className="label">{t('clientCompany')}</label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="input"
              required
            />
          </div>
          <div>
            <label className="label">المرحلة (Stage)</label>
            <select
              value={formData.stage}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  stage: e.target.value as ClientStage,
                })
              }
              className="input"
            >
              <option value="new">عميل جديد (New)</option>
              <option value="contacted">تم التواصل (Contacted)</option>
              <option value="meeting">اجتماع (Meeting)</option>
              <option value="offer">عرض سعر (Offer)</option>
              <option value="sold">تم البيع (Sold)</option>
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
        title={t('deleteClient')}
      />

      {/* Property Match Assistant */}
      <PropertyMatchAssistant 
         client={matchClient} 
         isOpen={!!matchClient} 
         onClose={() => setMatchClient(null)} 
      />
    </div>
  );
}
