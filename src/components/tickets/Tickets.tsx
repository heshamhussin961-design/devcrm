import { useState } from 'react';
import { useApp, Ticket } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { Modal } from '../common/Modal';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { toast } from '../common/Toast';
import { Plus, Edit, Trash2, Ticket as TicketIcon, Bug, Sparkles, HelpCircle, Circle } from 'lucide-react';

const typeIcons = {
  bug: Bug,
  feature: Sparkles,
  question: HelpCircle,
  other: Circle,
};

const priorityColors = {
  high: 'badge-red',
  medium: 'badge-yellow',
  low: 'badge-green',
};

const statusColors = {
  open: 'badge-blue',
  inProgress: 'badge-purple',
  resolved: 'badge-green',
  closed: 'badge-yellow',
};

const statusKeys = {
  open: 'open',
  inProgress: 'inProgress',
  resolved: 'resolved',
  closed: 'closed',
} as const;

const typeKeys = {
  bug: 'bug',
  feature: 'feature',
  question: 'question',
  other: 'other',
} as const;

export function Tickets() {
  const { state, dispatch } = useApp();
  const { t, dir } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | Ticket['status']>('all');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'bug' as Ticket['type'],
    status: 'open' as Ticket['status'],
    priority: 'medium' as Ticket['priority'],
    customerId: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTicket) {
      dispatch({
        type: 'UPDATE_TICKET',
        payload: { ...editingTicket, ...formData },
      });
      toast('success', t('savedSuccess'));
    } else {
      const newTicket: Ticket = {
        id: String(Date.now()),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
      };
      dispatch({ type: 'ADD_TICKET', payload: newTicket });
      toast('success', t('savedSuccess'));
    }
    closeModal();
  };

  const handleEdit = (ticket: Ticket) => {
    setEditingTicket(ticket);
    setFormData({
      title: ticket.title,
      description: ticket.description,
      type: ticket.type,
      status: ticket.status,
      priority: ticket.priority,
      customerId: ticket.customerId,
      notes: ticket.notes,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE_TICKET', payload: id });
    toast('success', t('deletedSuccess'));
    setDeleteId(null);
  };

  const openAddModal = () => {
    setEditingTicket(null);
    setFormData({
      title: '',
      description: '',
      type: 'bug',
      status: 'open',
      priority: 'medium',
      customerId: '',
      notes: '',
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTicket(null);
  };

  const getCustomerName = (customerId: string) => {
    const client = state.clients.find((c) => c.id === customerId);
    return client?.name || '-';
  };

  const filteredTickets = filter === 'all'
    ? state.tickets
    : state.tickets.filter((ticket) => ticket.status === filter);

  return (
    <div className="space-y-6 animate-fade-in" dir={dir}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">{t('tickets')}</h2>
          <p className="text-muted-foreground">
            {t('total')}: {state.tickets.length}
          </p>
        </div>
        <button onClick={openAddModal} className="btn btn-primary">
          <Plus className="w-5 h-5" />
          {t('addTicket')}
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'open', 'inProgress', 'resolved', 'closed'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-md text-sm transition-colors ${
              filter === status
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-muted-foreground hover:text-foreground'
            }`}
          >
            {status === 'all' ? t('total') : t(statusKeys[status] as 'open' | 'inProgress' | 'resolved' | 'closed')}
            {status !== 'all' && (
              <span className="ms-2 opacity-70">
                ({state.tickets.filter((t) => t.status === status).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tickets List */}
      {filteredTickets.length > 0 ? (
        <div className="space-y-3">
          {filteredTickets.map((ticket) => {
            const TypeIcon = typeIcons[ticket.type];
            return (
              <div key={ticket.id} className="card hover:border-primary/50">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-secondary">
                    <TypeIcon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-medium">{ticket.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {ticket.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`badge ${priorityColors[ticket.priority]}`}>
                          {t(ticket.priority)}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span className={`badge ${statusColors[ticket.status]}`}>
                        {t(statusKeys[ticket.status] as 'open' | 'inProgress' | 'resolved' | 'closed')}
                      </span>
                      <span className="badge badge-blue">
                        {t(typeKeys[ticket.type] as 'bug' | 'feature' | 'question' | 'other')}
                      </span>
                      <span>{t('ticketCustomer')}: {getCustomerName(ticket.customerId)}</span>
                      <span>{t('date')}: {ticket.createdAt}</span>
                    </div>
                    {ticket.notes && (
                      <p className="text-xs text-muted-foreground mt-2 p-2 bg-secondary/50 rounded">
                        {ticket.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <button
                      onClick={() => handleEdit(ticket)}
                      className="btn btn-ghost p-1.5"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteId(ticket.id)}
                      className="btn btn-ghost p-1.5 text-destructive hover:bg-destructive/20"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card text-center py-12">
          <TicketIcon className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">{t('noTickets')}</h3>
          <p className="text-muted-foreground mb-4">{t('addFirstTicket')}</p>
          <button onClick={openAddModal} className="btn btn-primary">
            <Plus className="w-5 h-5" />
            {t('addTicket')}
          </button>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingTicket ? t('editTicket') : t('addTicket')}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">{t('ticketTitle')}</label>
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
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">{t('ticketType')}</label>
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    type: e.target.value as Ticket['type'],
                  })
                }
                className="input"
              >
                <option value="bug">{t('bug')}</option>
                <option value="feature">{t('feature')}</option>
                <option value="question">{t('question')}</option>
                <option value="other">{t('other')}</option>
              </select>
            </div>
            <div>
              <label className="label">{t('ticketStatus')}</label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as Ticket['status'],
                  })
                }
                className="input"
              >
                <option value="open">{t('open')}</option>
                <option value="inProgress">{t('inProgress')}</option>
                <option value="resolved">{t('resolved')}</option>
                <option value="closed">{t('closed')}</option>
              </select>
            </div>
            <div>
              <label className="label">{t('ticketPriority')}</label>
              <select
                value={formData.priority}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    priority: e.target.value as Ticket['priority'],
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
              <label className="label">{t('ticketCustomer')}</label>
              <select
                value={formData.customerId}
                onChange={(e) =>
                  setFormData({ ...formData, customerId: e.target.value })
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
          </div>
          <div>
            <label className="label">{t('ticketNotes')}</label>
            <textarea
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              className="input min-h-[60px]"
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
        title={t('deleteTicket')}
      />
    </div>
  );
}
