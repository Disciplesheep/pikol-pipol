export type PaymentMethod = 'stripe' | 'gcash' | 'maya';

export interface PaymentIntent {
  id:            string;
  amount:        number;
  currency:      'PHP';
  method:        PaymentMethod;
  status:        'pending' | 'succeeded' | 'failed';
  redirectUrl?:  string;
  clientSecret?: string;
}

export interface PaymentRequest {
  amount:      number;
  description: string;
  metadata:    Record<string, string>;
  method:      PaymentMethod;
}

export async function createPaymentIntent(req: PaymentRequest): Promise<PaymentIntent> {
  const backendUrl = import.meta.env.VITE_PAYMENT_BACKEND_URL;
  if (!backendUrl) {
    return {
      id: `pi_mock_${Date.now()}`, amount: req.amount,
      currency: 'PHP', method: req.method,
      status: 'succeeded', clientSecret: 'mock_secret',
    };
  }
  const response = await fetch(`${backendUrl}/api/payments/create-intent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({})) as { message?: string };
    throw new Error(err.message ?? 'Payment intent creation failed');
  }
  return response.json() as Promise<PaymentIntent>;
}

export async function confirmPayment(intent: PaymentIntent): Promise<boolean> {
  if (intent.method === 'stripe') {
    const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
    if (!stripeKey || intent.clientSecret === 'mock_secret') return true;
    try {
      const { loadStripe } = await import(/* @vite-ignore */ '@stripe/stripe-js') as {
        loadStripe: (key: string) => Promise<{
          confirmPayment: (opts: { clientSecret: string; confirmParams: { return_url: string } }) => Promise<{ error?: { message: string } }>;
        } | null>;
      };
      const stripe = await loadStripe(stripeKey);
      if (!stripe) throw new Error('Failed to load Stripe');
      const { error } = await stripe.confirmPayment({
        clientSecret: intent.clientSecret!,
        confirmParams: { return_url: `${window.location.origin}/payment-success` },
      });
      if (error) throw new Error(error.message);
      return true;
    } catch (err) {
      throw err;
    }
  }
  if (intent.redirectUrl) { window.location.href = intent.redirectUrl; return false; }
  return true;
}

export function formatPHP(centavos: number): string {
  return `₱${(centavos / 100).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;
}
