import React from 'react';
import Link from 'next/link';
import PolicyLayout from '@/shared/ui/layout/PolicyLayout';
import { CreditCard, ShieldCheck, AlertCircle, RefreshCcw, Banknote } from 'lucide-react';

export const metadata = {
  title: 'Payment Policy | Posh Pigeon',
  description:
    'Posh Pigeon Payment Policy covering supported payment methods (Razorpay UPI, Cards, NetBanking, COD), failed transactions, multi-currency billing, and PCI-DSS security.',
};

export default function PaymentPolicyPage() {
  return (
    <PolicyLayout
      badge="Secure Transactions"
      title="Payment Policy"
      subtitle="Shop with confidence. Learn about our accepted payment methods, server-verified pricing, failed transaction handling, and PCI-DSS security."
      icon={<CreditCard className="w-3.5 h-3.5 text-amber-600" />}
      deskTitle="POSH PIGEON Payments & Billing Desk"
      currentPath="/payment-policy"
    >
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Banknote className="w-5 h-5 text-amber-600" /> 1. Accepted Payment Methods
        </h2>
        <p>We offer flexible, verified payment options for domestic and cross-border shoppers:</p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li><strong>UPI:</strong> Google Pay, PhonePe, Paytm, BHIM, and all major UPI apps (zero convenience fee).</li>
          <li><strong>Credit &amp; Debit Cards:</strong> Visa, Mastercard, RuPay, and American Express.</li>
          <li><strong>NetBanking &amp; Wallets:</strong> All major Indian banks and supported digital wallets via <strong>Razorpay</strong>.</li>
          <li><strong>Cash on Delivery (COD):</strong> Available across eligible PIN codes in India. A flat <strong>₹50 COD handling fee</strong> is added at checkout.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-amber-600" /> 2. Payment Security &amp; PCI-DSS Compliance
        </h2>
        <p>
          Every online transaction is routed through <strong>Razorpay</strong>, a PCI-DSS Level 1 certified payment gateway protected by 256-bit SSL/TLS encryption.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li><strong>Zero Card Storage:</strong> Posh Pigeon does not store your card numbers, CVVs, or banking credentials on our servers.</li>
          <li><strong>Cryptographic Verification:</strong> All completed Razorpay transactions are verified server-side using constant-time HMAC-SHA256 signature validation before confirming inventory.</li>
          <li><strong>Authoritative Pricing:</strong> Cart prices, promo discounts, and shipping fees are recalculated strictly on our servers at checkout to prevent price tampering.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-amber-600" /> 3. Failed &amp; Pending Transactions
        </h2>
        <p>
          Occasionally, network timeouts or bank OTP delays may cause a payment to fail even if funds appear debited from your bank account:
        </p>
        <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200/80 space-y-2.5">
          <p>
            <strong>Automatic Bank Reversal:</strong> If an amount is debited for a failed or unconfirmed order, our payment gateway does not capture the funds. Your issuing bank automatically reverses the hold within <strong>5 to 7 working days</strong>.
          </p>
          <p>
            <strong>Need Confirmation?</strong> Avoid placing duplicate orders immediately if you are unsure; check your <Link href="/orders" className="text-amber-700 underline font-medium">Order Tracking</Link> page or contact us with your Razorpay Payment ID / bank reference number.
          </p>
        </div>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <RefreshCcw className="w-5 h-5 text-amber-600" /> 4. Currency &amp; Taxes
        </h2>
        <p>
          All base product prices are denominated in <strong>Indian Rupees (INR ₹)</strong> and are inclusive of applicable Indian GST. Customers viewing the storefront in <strong>Malaysian Ringgit (MYR RM)</strong> see live-converted display estimates; final online settlement is processed securely via Razorpay in INR at checkout.
        </p>
      </section>
    </PolicyLayout>
  );
}
