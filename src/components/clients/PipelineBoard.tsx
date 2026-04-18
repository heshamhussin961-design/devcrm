import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp, ClientStage, Client } from '../../context/AppContext';
import { Phone, Building2, GripVertical } from 'lucide-react';

const STAGES: { id: ClientStage; labelKey: string; color: string }[] = [
  { id: 'new', labelKey: 'newLead', color: 'border-blue-500' },
  { id: 'contacted', labelKey: 'contacted', color: 'border-yellow-500' },
  { id: 'meeting', labelKey: 'meeting', color: 'border-purple-500' },
  { id: 'offer', labelKey: 'offer', color: 'border-orange-500' },
  { id: 'sold', labelKey: 'sold', color: 'border-green-500' },
];

export function PipelineBoard({
  onEdit,
  onMatch,
}: {
  onEdit: (client: Client) => void;
  onMatch: (client: Client) => void;
}) {
  const { state, dispatch } = useApp();
  const { t, dir } = useLanguage();
  const [draggedClientId, setDraggedClientId] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('clientId', id);
    setDraggedClientId(id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, stage: ClientStage) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('clientId');
    const client = state.clients.find((c) => c.id === id);
    if (client && client.stage !== stage) {
      dispatch({
        type: 'UPDATE_CLIENT',
        payload: { ...client, stage },
      });
    }
    setDraggedClientId(null);
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 pt-2 snap-x hide-scrollbar" dir={dir}>
      {STAGES.map((stage) => {
        const columnClients = state.clients.filter(
          (c) => c.stage === stage.id || (!c.stage && stage.id === 'new')
        );

        return (
          <div
            key={stage.id}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, stage.id)}
            className="flex-shrink-0 w-[300px] bg-muted/20 border border-border/50 rounded-2xl p-4 flex flex-col snap-center min-h-[500px]"
          >
            <div className={`border-t-4 ${stage.color} pt-2 mb-4 flex items-center justify-between`}>
              <h3 className="font-bold text-sm uppercase tracking-wider">{t(stage.labelKey as any) || stage.id}</h3>
              <span className="bg-background text-xs px-2 py-1 rounded-full font-bold shadow-sm border border-border">
                {columnClients.length}
              </span>
            </div>

            <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
              {columnClients.map((client) => (
                <div
                  key={client.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, client.id)}
                  onDragEnd={() => setDraggedClientId(null)}
                  className={`bg-card p-4 rounded-xl shadow-sm border cursor-grab active:cursor-grabbing hover:border-primary/50 transition-all ${
                    draggedClientId === client.id ? 'opacity-50 scale-95 border-primary border-dashed' : 'border-border hover:-translate-y-1 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-bold text-sm flex items-center gap-1.5">
                      <GripVertical className="w-4 h-4 text-muted-foreground/30 cursor-grab active:cursor-grabbing" />
                      {client.name}
                    </h4>
                  </div>
                  <div className="text-xs text-muted-foreground space-y-2 mb-4">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5" />
                      {client.phone}
                    </div>
                    <div className="flex items-center gap-2">
                      <Building2 className="w-3.5 h-3.5" />
                      {client.company || 'غير محدد'}
                    </div>
                  </div>
                  <div className="flex gap-2 text-xs">
                     <button onClick={() => onEdit(client)} className="text-primary font-medium hover:bg-primary/20 flex-1 text-center bg-primary/10 rounded-lg py-1.5 transition-colors">
                       تعديل
                     </button>
                     <button onClick={() => onMatch(client)} className="text-purple-600 font-medium hover:bg-purple-500/20 flex-1 text-center bg-purple-500/10 rounded-lg py-1.5 transition-colors">
                       طابق 
                     </button>
                     <a href={`https://wa.me/${client.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="text-green-600 font-medium hover:bg-green-500/20 flex-[1.5] text-center bg-green-500/10 rounded-lg py-1.5 transition-colors">
                       WhatsApp 
                     </a>
                  </div>
                </div>
              ))}
              
              {columnClients.length === 0 && (
                 <div className="flex-1 border-2 border-dashed border-border/50 rounded-xl flex items-center justify-center text-muted-foreground/50 text-sm">
                   اسحب العملاء هنا
                 </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
