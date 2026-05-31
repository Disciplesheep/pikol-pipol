/**
 * Modal — accessible modal primitive.
 * - Traps focus inside the modal while open
 * - Restores focus to the trigger element on close
 * - Closes on Escape key
 * - ARIA: role="dialog", aria-modal, aria-labelledby
 */
import { type ReactNode, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen:      boolean;
  onClose:     () => void;
  title:       string;
  children:    ReactNode;
  size?:       'sm' | 'md' | 'lg';
  /** Element id to use as aria-labelledby — defaults to generated id */
  labelledById?: string;
}

const FOCUSABLE = [
  'a[href]', 'button:not([disabled])', 'textarea', 'input', 'select',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function Modal({ isOpen, onClose, title, children, size = 'md', labelledById }: ModalProps) {
  const overlayRef   = useRef<HTMLDivElement>(null);
  const triggerRef   = useRef<Element | null>(null);
  const titleId      = labelledById ?? 'modal-title';

  const widths = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg' };

  useEffect(() => {
    if (!isOpen) return;

    // Remember trigger so we can restore focus on close
    triggerRef.current = document.activeElement;

    // Focus first focusable element inside modal
    requestAnimationFrame(() => {
      const first = overlayRef.current?.querySelector<HTMLElement>(FOCUSABLE);
      first?.focus();
    });

    // Escape key
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);

    // Prevent background scroll
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      // Restore focus to trigger
      (triggerRef.current as HTMLElement | null)?.focus();
    };
  }, [isOpen, onClose]);

  // Focus trap
  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key !== 'Tab' || !overlayRef.current) return;
    const focusable = Array.from(overlayRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (!focusable.length) return;

    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/40 z-50 flex items-end md:items-center justify-center p-4"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      aria-hidden={!isOpen}
    >
      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={handleKeyDown}
        className={`bg-white rounded-2xl border border-violet-muted/20 shadow-xl w-full ${widths[size]} p-6 space-y-4 max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex items-center justify-between">
          <h2 id={titleId} className="font-display text-xl text-navy-dark">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all"
          >
            <X size={16}/>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
