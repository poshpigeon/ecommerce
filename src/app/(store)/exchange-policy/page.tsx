import React from 'react';
import Link from 'next/link';
import PolicyLayout from '@/shared/ui/layout/PolicyLayout';
import { Repeat, Ruler, CheckCircle2, PackageCheck, AlertCircle } from 'lucide-react';

export const metadata = {
  title: 'Exchange Policy | Posh Pigeon',
  description:
    'Posh Pigeon Exchange Policy covering 7-day size and color exchanges, garment condition requirements, reverse pickup, and replacement dispatch timelines.',
};

export default function ExchangePolicyPage() {
  return (
    <PolicyLayout
      badge="Perfect Fit Guarantee"
      title="Exchange Policy"
      subtitle="Need a different size, length, or shade? Learn about our straightforward 7-day product exchange guidelines and replacement timelines."
      icon={<Repeat className="w-3.5 h-3.5 text-amber-600" />}
      deskTitle="POSH PIGEON Exchanges & Sizing Desk"
      currentPath="/exchange-policy"
    >
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Ruler className="w-5 h-5 text-amber-600" /> 1. 7-Day Exchange Eligibility
        </h2>
        <p>
          We want every garment from Posh Pigeon to drape and fit effortlessly. You may request a product exchange within <strong>7 calendar days</strong> from the date of delivery for:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li><strong>Size Exchanges:</strong> Upgrading or downsizing (e.g., XS through 3XL) on eligible leggings, chudidars, kurtis, and nighties.</li>
          <li><strong>Color / Variant Swap:</strong> Switching to an alternate color shade of the same product (subject to stock availability).</li>
          <li><strong>Defective or Wrong Item Received:</strong> Free priority replacement if an incorrect size, color, or manufacturing defect was delivered.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-amber-600" /> 2. Conditions for Exchange Approval
        </h2>
        <p>Every item sent back for an exchange must pass our warehouse quality check:</p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li>The garment must be unused, unwashed, unworn (except brief try-on over clean undergarments), and unaltered.</li>
          <li>Original tags, barcode stickers, and brand packaging must be intact.</li>
          <li>Each order is eligible for <strong>one complimentary size/variant exchange</strong> per item. Subsequent exchanges or clearance/Final Sale items are not eligible.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <PackageCheck className="w-5 h-5 text-amber-600" /> 3. Exchange Process &amp; Dispatch Timeline
        </h2>
        <ol className="list-decimal pl-5 space-y-1.5 text-zinc-600">
          <li>Write to <a href="mailto:support@poshpigeon.in" className="text-amber-700 underline font-bold">support@poshpigeon.in</a> or WhatsApp <strong>+91 84280 98162</strong> with your Order ID and requested replacement size/color.</li>
          <li>Our logistics partner picks up the original item within <strong>24 to 72 hours</strong> (where reverse pickup is serviceable).</li>
          <li>Once picked up and verified by quality inspection (24–48 hours upon warehouse arrival), your replacement garment is dispatched via express shipping (delivered in 3–7 business days).</li>
        </ol>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-amber-600" /> 4. If Your Desired Size or Color is Out of Stock
        </h2>
        <p>
          If the replacement size or shade you requested sells out before your exchange is processed, you may either choose another product of equal value or opt for a <strong>full 100% refund</strong> processed under our{' '}
          <Link href="/refund-policy" className="text-amber-700 underline font-medium">Return &amp; Refund Policy</Link>.
        </p>
      </section>
    </PolicyLayout>
  );
}
