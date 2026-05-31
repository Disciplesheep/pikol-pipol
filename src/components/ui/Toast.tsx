import { useUIStore, type Toast } from '@/store/uiStore';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';
import { clsx } from 'clsx';

const ICONS = {
  success: CheckCircle,
  error:   XCircle,
  info:    Info,
  warning: AlertTriangle,
};

const STYLES = {
  success: 'bg-lime text-navy-dark',       // lime for success
  error:   'bg-fire text-white',           // orange-red for error
  info:    'bg-violet text-white',         // violet for info
  warning: 'bg-blush text-earth-dark',     // blush/salmon for warning
};

function ToastItem({ toast }: { toast: Toast }) {
  const remove = useUIStore(s => s.removeToast);
  const Icon = ICONS[toast.type];
  return (
    <div className={clsx(
      'flex items-start gap-3 px-4 py-3 rounded-2xl shadow-xl w-80 max-w-full',
      STYLES[toast.type],
    )}>
      <Icon size={18} className="mt-0.5 flex-shrink-0"/>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm">{toast.title}</p>
        {toast.message && <p className="text-xs opacity-80 mt-0.5">{toast.message}</p>}
      </div>
      <button onClick={() => remove(toast.id)} className="opacity-70 hover:opacity-100 flex-shrink-0">
        <X size={16}/>
      </button>
    </div>
  );
}

export function ToastContainer() {
  const toasts = useUIStore(s => s.toasts);
  if (!toasts.length) return null;
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 items-end">
      {toasts.map(t => <ToastItem key={t.id} toast={t}/>)}
    </div>
  );
}
