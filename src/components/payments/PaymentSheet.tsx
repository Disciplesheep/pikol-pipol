/**
 * PaymentSheet — bottom sheet for selecting payment method and confirming.
 * Used for tournament registration entry fees.
 */
import { useState } from 'react';
import { CreditCard, Smartphone, Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/store/uiStore';
import { createPaymentIntent, confirmPayment, type PaymentMethod } from '@/services/payments';

interface Props {
  amount:      number;       // PHP in centavos
  description: string;
  metadata:    Record<string, string>;
  onSuccess:   () => void;
  onClose:     () => void;
}

const METHODS: { id: PaymentMethod; label: string; sub: string; icon: typeof CreditCard }[] = [
  { id: 'gcash',  label: 'GCash',  sub: 'Redirect to GCash app',   icon: Smartphone  },
  { id: 'maya',   label: 'Maya',   sub: 'Redirect to Maya app',    icon: Smartphone  },
  { id: 'stripe', label: 'Card',   sub: 'Visa, Mastercard, etc.',  icon: CreditCard  },
];

export function PaymentSheet({ amount, description, metadata, onSuccess, onClose }: Props) {
  const toast  = useToast();
  const [method, setMethod] = useState<PaymentMethod>('gcash');
  const [busy,   setBusy]   = useState(false);

  const phpAmount = (amount / 100).toLocaleString('en-PH', { minimumFractionDigits: 2 });

  async function handlePay() {
    setBusy(true);
    try {
      const intent  = await createPaymentIntent({ amount, description, metadata, method });
      const success = await confirmPayment(intent);
      if (success) {
        toast.success('Payment successful!', `₱${phpAmount} paid via ${method}`);
        onSuccess();
      }
    } catch (err) {
      toast.error('Payment failed', err instanceof Error ? err.message : 'Please try again');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Payment"
      className="fixed inset-0 bg-black/40 z-50 flex items-end justify-center"
    >
      <div className="bg-white rounded-t-3xl w-full max-w-md p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-navy-dark">Pay Entry Fee</h2>
          <button onClick={onClose} aria-label="Close payment" className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>

        {/* Amount */}
        <div className="text-center bg-violet-muted/10 rounded-2xl py-4">
          <p className="text-xs text-gray-500 uppercase tracking-wide">{description}</p>
          <p className="font-display text-4xl font-bold text-navy-dark mt-1">₱{phpAmount}</p>
        </div>

        {/* Method selection */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">Payment Method</p>
          {METHODS.map(m => (
            <label key={m.id} className="flex items-center gap-3 p-3 border-2 rounded-xl cursor-pointer transition-all"
              style={{ borderColor: method === m.id ? '#1b4332' : '#e5e7eb' }}>
              <input
                type="radio"
                name="payment-method"
                value={m.id}
                checked={method === m.id}
                onChange={() => setMethod(m.id)}
                className="accent-navy-dark"
              />
              <m.icon size={18} className={method === m.id ? 'text-navy-dark' : 'text-gray-400'}/>
              <div className="flex-1">
                <p className="text-sm font-medium text-navy-dark">{m.label}</p>
                <p className="text-xs text-gray-500">{m.sub}</p>
              </div>
            </label>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-400">
          <Lock size={12}/>
          <span>Payments are secured and encrypted</span>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" fullWidth onClick={onClose}>Cancel</Button>
          <Button fullWidth isLoading={busy} onClick={handlePay}>
            Pay ₱{phpAmount}
          </Button>
        </div>
      </div>
    </div>
  );
}

