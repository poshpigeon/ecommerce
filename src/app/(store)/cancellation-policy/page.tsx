import React from 'react';
import Link from 'next/link';
import PolicyLayout from '@/shared/ui/layout/PolicyLayout';
import { XCircle, Clock, CreditCard, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Cancellation Policy | Posh Pigeon',
  description:
    'Posh Pigeon Order Cancellation Policy explaining free pre-dispatch cancellations, refund timelines, post-dispatch rules, and merchant cancellations.',
};

export default function CancellationPolicyPage() {
  return (
    <PolicyLayout
      badge="Order Management"
      title="Cancellation Policy"
      subtitle="Changed your mind or need to update order details? Review how and when orders can be cancelled before or after dispatch."
      icon={<XCircle className="w-3.5 h-3.5 text-amber-600" />}
      deskTitle="POSH PIGEON Order Support Desk"
      currentPath="/cancellation-policy"
    >
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Clock className="w-5 h-5 text-amber-600" /> 1. Pre-Dispatch Order Cancellations (Free)
        </h2>
        <p>
          You can cancel your order <strong>100% free of charge</strong> at any time before it has been packed and handed over to our courier partner (typically within 12–24 hours of placing the order).
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li><strong>Eligible Order Statuses:</strong> Orders in <code>Pending</code> or <code>Confirmed</code> status can be cancelled immediately without penalty.</li>
          <li><strong>How to Request Cancellation:</strong> Email us at <a href="mailto:support@poshpigeon.in" className="text-amber-700 underline font-bold">support@poshpigeon.in</a> or WhatsApp/Call <strong>+91 84280 98162</strong> with your Order ID (e.g. <code>ORD-...</code>) and registered email address.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-600" /> 2. Post-Dispatch Cancellations
        </h2>
        <p>
          Once an order moves to <code>Packed</code> or <code>Shipped</code> status and an AWB tracking number has been generated, it leaves our fulfillment hub and <strong>cannot be cancelled in transit</strong>.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li>If you no longer wish to keep a dispatched order, you may politely decline delivery at your doorstep when the courier arrives (for prepaid orders, the refund will be initiated once the parcel returns to our hub).</li>
          <li>Alternatively, you may accept the parcel and initiate a return or size exchange within 7 days under our{' '}
            <Link href="/refund-policy" className="text-amber-700 underline font-medium">Return &amp; Refund Policy</Link> or{' '}
            <Link href="/exchange-policy" className="text-amber-700 underline font-medium">Exchange Policy</Link>.
          </li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-amber-600" /> 3. Refunds for Cancelled Orders
        </h2>
        <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200/80 space-y-2.5">
          <p>
            <strong>Prepaid Orders:</strong> Full 100% refund (including any shipping fee paid) is initiated automatically to your original payment source via <strong>Razorpay</strong> and typically reflects within <strong>5 to 7 working days</strong>.
          </p>
          <p>
            <strong>Cash on Delivery (COD) Orders:</strong> Cancelled COD orders require no monetary refund since no payment was collected.
          </p>
        </div>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-amber-600" /> 4. Cancellations by Posh Pigeon
        </h2>
        <p>
          In rare circumstances, we reserve the right to cancel an order in whole or part due to:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li>Unforeseen inventory exhaustion or quality-control failure discovered prior to dispatch.</li>
          <li>Unserviceable delivery PIN code or incomplete/invalid contact details where customer confirmation cannot be reached.</li>
          <li>Suspected fraudulent payment activity, pricing errors, or promo code misuse.</li>
        </ul>
        <p>
          If we cancel a prepaid order, you will be notified immediately via email/phone and a <strong>100% full refund</strong> will be processed without deductions.
        </p>
      </section>
    </PolicyLayout>
  );
}
