import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

let toastId = 0;
const listeners: Array<(toasts: Toast[]) => void> = [];
let toasts: Toast[] = [];

function updateToasts(newToasts: Toast[]) {
  toasts = newToasts;
  listeners.forEach((listener) => listener(toasts));
}

export function toast(type: ToastType, message: string) {
  const id = String(++toastId);
  updateToasts([...toasts, { id, type, message }]);

  setTimeout(() => {
    updateToasts(toasts.filter((t) => t.id !== id));
  }, 3000);
}

export function ToastContainer() {
  const [currentToasts, setCurrentToasts] = useState<Toast[]>([]);

  useEffect(() => {
    listeners.push(setCurrentToasts);
    return () => {
      const index = listeners.indexOf(setCurrentToasts);
      if (index > -1) listeners.splice(index, 1);
    };
  }, []);

  const icons = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertTriangle,
    info: Info,
  };

  const colors = {
    success: 'bg-success/20 border-success text-success',
    error: 'bg-destructive/20 border-destructive text-destructive',
    warning: 'bg-warning/20 border-warning text-warning',
    info: 'bg-primary/20 border-primary text-primary',
  };

  return (
    <div className="fixed top-4 end-4 z-50 space-y-2">
      {currentToasts.map((t) => {
        const Icon = icons[t.type];
        return (
          <div
            key={t.id}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-lg border
              bg-card shadow-lg animate-fade-in min-w-[280px]
              ${colors[t.type]}
            `}
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm flex-1">{t.message}</span>
            <button
              onClick={() => updateToasts(toasts.filter((toast) => toast.id !== t.id))}
              className="opacity-70 hover:opacity-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
