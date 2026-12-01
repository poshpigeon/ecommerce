import React from 'react';
import Link from 'next/link';
import PolicyLayout from '@/shared/ui/layout/PolicyLayout';
import { Truck, MapPin, Clock, ShieldCheck, Globe } from 'lucide-react';

export const metadata = {
  title: 'Shipping & Delivery Policy | Posh Pigeon',
  description:
    'Posh Pigeon Shipping & Delivery Policy detailing dispatch schedules, delivery charges (free over ₹999), courier partners, and real-time order tracking.',
};

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout
      badge="Fast & Secure Delivery"
      title="Shipping & Delivery Policy"
      subtitle="We deliver handcrafted women's apparel across India and select international regions. Review our dispatch times, delivery fees, and order tracking procedures below."
      icon={<Truck className="w-3.5 h-3.5 text-amber-600" />}
      deskTitle="POSH PIGEON Shipping & Logistics Desk"
      currentPath="/shipping-policy"
    >
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Clock className="w-5 h-5 text-amber-600" /> 1. Order Processing &amp; Dispatch Timelines
        </h2>
        <p>
          All confirmed orders are quality-checked, steamed/packed, and dispatched from our fulfillment center in Chennai, Tamil Nadu:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li><strong>Dispatch Window:</strong> Orders placed before 2:00 PM IST are typically dispatched within <strong>24 to 48 business hours</strong> (excluding Sundays and public holidays).</li>
          <li><strong>Metro &amp; Tier-1 Cities (India):</strong> Estimated delivery within <strong>3 to 5 business days</strong> post-dispatch.</li>
          <li><strong>Rest of India &amp; Remote PIN Codes:</strong> Estimated delivery within <strong>5 to 7 business days</strong> post-dispatch.</li>
          <li><strong>Festival / Peak Sale Periods:</strong> Dispatch may take an additional 1–2 business days during festive sales.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Truck className="w-5 h-5 text-amber-600" /> 2. Shipping &amp; COD Handling Charges
        </h2>
        <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200/80 space-y-2.5">
          <p>
            <strong>Free Express Shipping:</strong> Enjoy <strong>FREE Standard Delivery</strong> on all orders of <strong>₹999 or above</strong> across India.
          </p>
          <p>
            <strong>Orders Below ₹999:</strong> A flat nominal shipping fee of <strong>₹50</strong> applies at checkout.
          </p>
          <p>
            <strong>Cash on Delivery (COD):</strong> A flat <strong>₹50 COD handling fee</strong> applies on all Cash on Delivery orders to cover courier cash-collection charges.
          </p>
        </div>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Globe className="w-5 h-5 text-amber-600" /> 3. International Delivery (Malaysia &amp; Select Regions)
        </h2>
        <p>
          For customers shopping from Malaysia (MYR) and select international destinations, deliveries typically take <strong>7 to 14 business days</strong> depending on customs clearance. Applicable import duties or local taxes levied by the destination country are borne by the recipient.
        </p>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-amber-600" /> 4. Real-Time Order Tracking
        </h2>
        <p>
          Once your parcel leaves our warehouse, your Air Waybill (AWB) tracking number is assigned to your order. You can check live dispatch and delivery milestones anytime on our{' '}
          <Link href="/orders" className="text-amber-700 underline font-bold">Track Your Order</Link> page using your Order ID and email address, or in your{' '}
          <Link href="/account" className="text-amber-700 underline font-bold">Account Dashboard</Link>.
        </p>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-amber-600" /> 5. Courier Partners &amp; Undelivered Parcels (RTO)
        </h2>
        <p>
          We ship via trusted national and international carriers including Delhivery, Blue Dart, Xpressbees, and India Post.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li>Couriers make up to <strong>3 delivery attempts</strong> before returning a parcel to origin (RTO).</li>
          <li>Please ensure your shipping address and 10-digit mobile number are accurate at checkout so the courier executive can reach you.</li>
          <li>If an order is returned due to an incorrect address or repeated unavailability, re-shipping charges may apply or a refund (less shipping cost) will be issued for prepaid orders.</li>
        </ul>
      </section>
    </PolicyLayout>
  );
}
