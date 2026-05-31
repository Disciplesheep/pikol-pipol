import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id:       string;
  type:     ToastType;
  title:    string;
  message?: string;
  duration: number;
}

interface UIState {
  toasts:      Toast[];
  addToast:    (t: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

export const useUIStore = create<UIState>()(
  devtools(
    (set) => ({
      toasts: [],

      addToast: (t) => {
        const id    = Date.now().toString(36) + Math.random().toString(36).slice(2);
        const toast: Toast = {
          id,
          type:     t.type,
          title:    t.title,
          message:  t.message,
          duration: t.duration ?? 4000,   // caller value wins; no spread ambiguity
        };
        set(s => ({ toasts: [...s.toasts, toast] }), false, 'ui/addToast');
        if (toast.duration > 0) {
          setTimeout(() => {
            set(s => ({ toasts: s.toasts.filter(x => x.id !== id) }), false, 'ui/autoRemove');
          }, toast.duration);
        }
      },

      removeToast: (id) =>
        set(s => ({ toasts: s.toasts.filter(x => x.id !== id) }), false, 'ui/remove'),

      clearToasts: () =>
        set({ toasts: [] }, false, 'ui/clear'),
    }),
    { name: 'UIStore' },
  ),
);

export function useToast() {
  const addToast = useUIStore(s => s.addToast);
  return {
    success: (title: string, message?: string) => addToast({ type: 'success', title, message, duration: 4000 }),
    error:   (title: string, message?: string) => addToast({ type: 'error',   title, message, duration: 6000 }),
    info:    (title: string, message?: string) => addToast({ type: 'info',    title, message, duration: 4000 }),
    warning: (title: string, message?: string) => addToast({ type: 'warning', title, message, duration: 5000 }),
  };
}
