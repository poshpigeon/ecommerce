import React from 'react';
import Link from 'next/link';
import PolicyLayout from '@/shared/ui/layout/PolicyLayout';
import { RefreshCw, Clock, CheckCircle, AlertTriangle, CreditCard } from 'lucide-react';

export const metadata = {
  title: 'Return & Refund Policy | Posh Pigeon',
  description:
    'Posh Pigeon Return & Refund Policy detailing our 7-day return window, eligibility criteria, reverse pickup, and Razorpay refund timelines.',
};

export default function RefundPolicyPage() {
  return (
    <PolicyLayout
      badge="Hassle-Free Returns"
      title="Return & Refund Policy"
      subtitle="Your satisfaction is our priority. Review our 7-day return eligibility criteria, quality inspection standards, and refund processing timelines below."
      icon={<RefreshCw className="w-3.5 h-3.5 text-amber-600" />}
      deskTitle="POSH PIGEON Returns & Refund Desk"
      currentPath="/refund-policy"
    >
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Clock className="w-5 h-5 text-amber-600" /> 1. 7-Day Return Window
        </h2>
        <p>
          We offer an easy <strong>7-day return policy</strong> from the date your order is delivered. If you receive a defective, damaged, or wrong product—or if the garment does not meet your expectations—you may initiate a return request within 7 calendar days of delivery.
        </p>
        <p className="text-zinc-600">
          Looking for a different size or color instead? Visit our{' '}
          <Link href="/exchange-policy" className="text-amber-700 underline font-medium">Exchange Policy</Link>. Need to stop an order before shipping? Check our{' '}
          <Link href="/cancellation-policy" className="text-amber-700 underline font-medium">Cancellation Policy</Link>.
        </p>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-amber-600" /> 2. Return Eligibility &amp; Non-Returnable Items
        </h2>
        <p>To qualify for a return and full refund, the returned item must meet these conditions:</p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li>The garment must be completely unused, unwashed, unworn, and free from perfume, stains, or alterations.</li>
          <li>All original brand tags, price labels, and original packaging must remain intact.</li>
          <li>Proof of purchase (Order ID or invoice) must accompany the request.</li>
          <li><strong>Hygiene &amp; Clearance Exceptions:</strong> Items marked &ldquo;Final Sale&rdquo; or intimate apparel/inskirts whose hygiene seal has been broken are ineligible for return unless delivered defective or damaged.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-600" /> 3. Damaged, Defective, or Wrong Item Received
        </h2>
        <p>
          If your parcel arrives tampered with, damaged, or containing an incorrect item, please contact us within <strong>48 hours of delivery</strong> with your Order ID and clear photos (and an unboxing video if available) so we can prioritize a free replacement or full refund.
        </p>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-amber-600" /> 4. Refund Processing &amp; Timelines
        </h2>
        <p>
          Once the returned garment arrives at our Chennai facility, our quality assurance team inspects it within <strong>24 to 48 hours</strong>. Upon approval, refunds are initiated immediately:
        </p>
        <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200/80 space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-amber-600 mt-1.5 flex-shrink-0" />
            <div>
              <strong className="text-onyx font-bold">Prepaid Orders (UPI, Credit/Debit Cards, NetBanking, Wallets):</strong>
              <p className="text-zinc-600">
                Refunds are automatically credited back to the original payment source via <strong>Razorpay Payment Gateway</strong> within <strong>5 to 7 working days</strong> (depending on your issuing bank&apos;s settlement cycle).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-amber-600 mt-1.5 flex-shrink-0" />
            <div>
              <strong className="text-onyx font-bold">Cash on Delivery (COD) Orders:</strong>
              <p className="text-zinc-600">
                Refunds for COD orders are transferred via IMPS/UPI to the customer&apos;s verified bank account or UPI ID within <strong>3 to 5 business days</strong> after quality approval. (Note: Original COD handling or shipping fees are non-refundable unless the return is due to a defective/wrong item.)
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900">5. How to Initiate a Return</h2>
        <ol className="list-decimal pl-5 space-y-1.5 text-zinc-600">
          <li>Email <a href="mailto:support@poshpigeon.in" className="text-amber-700 underline font-bold">support@poshpigeon.in</a> or message us on WhatsApp (+91 84280 98162) with your Order ID, reason for return, and item photos.</li>
          <li>Once approved, our team schedules a reverse courier pickup at your address (usually within 24–72 hours). For non-serviceable PIN codes, we will share our Chennai return hub address.</li>
          <li>Hand over the securely packed item with original tags intact to the pickup executive and keep the pickup receipt until your refund completes.</li>
        </ol>
      </section>
    </PolicyLayout>
  );
}
