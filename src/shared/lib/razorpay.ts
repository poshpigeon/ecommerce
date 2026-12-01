import Razorpay from 'razorpay';

let _razorpay: Razorpay | null = null;

function getRazorpay(): Razorpay {
  if (!_razorpay) {
    const key_id = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || '';
    const key_secret = process.env.RAZORPAY_KEY_SECRET || '';
    if (!key_id) {
      throw new Error('NEXT_PUBLIC_RAZORPAY_KEY_ID or RAZORPAY_KEY_ID is not configured.');
    }
    _razorpay = new Razorpay({
      key_id,
      key_secret,
    });
  }
  return _razorpay;
}

export const razorpay: Razorpay = new Proxy({} as Razorpay, {
  get(_target, prop) {
    const instance = getRazorpay();
    const value = Reflect.get(instance, prop, instance);
    return typeof value === 'function' ? value.bind(instance) : value;
  },
});

// Generate a unique order ID
export function generateOrderId() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `ORD-${timestamp}-${random}`.toUpperCase();
}
