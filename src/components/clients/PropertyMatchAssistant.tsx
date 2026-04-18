import { useApp, Client } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { Modal } from '../common/Modal';
import { Building2, SearchCheck, MapPin, DollarSign, Send } from 'lucide-react';

interface PropertyMatchAssistantProps {
  client: Client | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PropertyMatchAssistant({ client, isOpen, onClose }: PropertyMatchAssistantProps) {
  const { state } = useApp();
  const { dir } = useLanguage();

  if (!client) return null;

  // Simple mock matching algorithm: get first 2 properties (projects)
  const matches = state.projects.slice(0, 2);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`المطابقة الذكية - ${client.name}`} size="lg">
      <div className="space-y-6" dir={dir}>
        <div className="bg-primary/10 p-4 rounded-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
            <SearchCheck className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-primary">تم العثور على {matches.length} عقارات مطابقة</h3>
            <p className="text-sm text-primary/80 flex items-center gap-1">
               بناءً على تفضيلات العميل المتوقعة (الميزانية والموقع)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matches.map((property) => (
            <div key={property.id} className="border border-border rounded-xl p-4 hover:border-primary/50 transition-colors bg-card shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-bold text-sm flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-muted-foreground" />
                  {property.name}
                </h4>
                <span className="badge badge-green text-xs">متاح</span>
              </div>
              
              <div className="space-y-2 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  موقع ممتاز (تطابق 95%)
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  {property.budget.toLocaleString()} ريال
                </div>
              </div>

              <div className="pt-3 border-t border-border flex gap-2">
                 <button className="btn btn-primary flex-1 text-xs py-1.5 h-auto">
                    عرض التفاصيل
                 </button>
                 <a 
                   href={`https://wa.me/${client.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`مرحباً ${client.name}، وجدنا لك عرضاً مناسباً: ${property.name} بسعر ${property.budget.toLocaleString()} ريال.`)}`} 
                   target="_blank" 
                   rel="noreferrer" 
                   className="btn btn-secondary flex-1 text-xs py-1.5 h-auto text-green-600 border-green-200 hover:bg-green-50"
                 >
                    <Send className="w-3 h-3 ml-1 mr-1" />
                    إرسال للعميل
                 </a>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-4 border-t border-border mt-6">
           <button onClick={onClose} className="btn btn-secondary">إغلاق</button>
        </div>
      </div>
    </Modal>
  );
}
