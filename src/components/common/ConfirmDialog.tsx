import { Modal } from './Modal';
import { useLanguage } from '../../context/LanguageContext';
import { AlertTriangle } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
}: ConfirmDialogProps) {
  const { t } = useLanguage();

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title || t('confirm')} size="sm">
      <div className="text-center py-4">
        <div className="w-12 h-12 rounded-full bg-destructive/20 mx-auto mb-4 flex items-center justify-center">
          <AlertTriangle className="w-6 h-6 text-destructive" />
        </div>
        <p className="text-muted-foreground">
          {message || t('confirmDelete')}
        </p>
      </div>
      <div className="flex gap-3 justify-end mt-4">
        <button onClick={onClose} className="btn btn-secondary">
          {t('cancel')}
        </button>
        <button onClick={handleConfirm} className="btn btn-danger">
          {t('confirm')}
        </button>
      </div>
    </Modal>
  );
}
