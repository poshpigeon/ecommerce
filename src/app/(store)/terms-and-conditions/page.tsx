import React from 'react';
import Link from 'next/link';
import PolicyLayout from '@/shared/ui/layout/PolicyLayout';
import { Scale, CheckCircle2, AlertCircle, ShoppingBag, Shield } from 'lucide-react';

export const metadata = {
  title: 'Terms & Conditions | Posh Pigeon',
  description:
    'Terms and Conditions governing the use of the Posh Pigeon online store, product purchases, pricing, intellectual property, and governing law.',
};

export default function TermsAndConditionsPage() {
  return (
    <PolicyLayout
      badge="Merchant Agreement"
      title="Terms & Conditions"
      subtitle="Welcome to Posh Pigeon. By accessing our website and placing an order, you agree to comply with and be bound by the following terms and conditions."
      icon={<Scale className="w-3.5 h-3.5 text-amber-600" />}
      deskTitle="POSH PIGEON Legal Desk"
      currentPath="/terms-and-conditions"
    >
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-amber-600" /> 1. Overview &amp; General Terms
        </h2>
        <p>
          This website is operated by <strong>POSH PIGEON</strong> (MSME Reg: UDYAM-TN-02-0499605). Throughout the site, the terms &ldquo;we&rdquo;, &ldquo;us&rdquo;, and &ldquo;our&rdquo; refer to Posh Pigeon. By visiting our site and/or purchasing garments from us, you engage in our service and agree to these Terms &amp; Conditions along with our{' '}
          <Link href="/privacy-policy" className="text-amber-700 underline font-medium">Privacy Policy</Link>,{' '}
          <Link href="/shipping-policy" className="text-amber-700 underline font-medium">Shipping Policy</Link>,{' '}
          <Link href="/refund-policy" className="text-amber-700 underline font-medium">Return &amp; Refund Policy</Link>,{' '}
          <Link href="/cancellation-policy" className="text-amber-700 underline font-medium">Cancellation Policy</Link>, and{' '}
          <Link href="/exchange-policy" className="text-amber-700 underline font-medium">Exchange Policy</Link>.
        </p>
        <p>
          You must be at least the age of majority in your jurisdiction (or accessing the store under parental/guardian supervision) to place an order on our storefront.
        </p>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-amber-600" /> 2. Product Information, Sizing &amp; Pricing
        </h2>
        <p>
          We strive to display our apparel products, fabrics, weaves, colors, and size charts as accurately as possible. However, actual colors may vary slightly due to screen calibration or photographic studio lighting.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li>Base prices are listed in Indian Rupees (INR) and include applicable GST/taxes unless stated otherwise. International display estimates (e.g., MYR) are calculated via live exchange rates.</li>
          <li>All product totals, promo code discounts, and delivery fees are authoritatively verified on our servers prior to payment confirmation.</li>
          <li>We reserve the right to modify prices, adjust stock availability, or discontinue items without prior notice.</li>
          <li>In the event of an inadvertent pricing or typographical error, we reserve the right to cancel affected orders and refund any amount paid in full.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Scale className="w-5 h-5 text-amber-600" /> 3. Order Acceptance &amp; Payment Terms
        </h2>
        <p>
          Receiving an order confirmation does not constitute final acceptance until payment authorization (for prepaid orders) or order verification (for COD orders) is completed.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li><strong>Prepaid Orders:</strong> Processed via <strong>Razorpay</strong> accepting UPI, Credit/Debit Cards, NetBanking, and Wallets. See our <Link href="/payment-policy" className="text-amber-700 underline font-medium">Payment Policy</Link>.</li>
          <li><strong>Cash on Delivery (COD):</strong> Available across eligible Indian PIN codes with a flat ₹50 COD handling fee.</li>
          <li>We reserve the right to limit quantities per household/order or refuse orders suspected of fraudulent activity, coupon abuse, or unauthorized reselling.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Shield className="w-5 h-5 text-amber-600" /> 4. User Accounts, Conduct &amp; Security
        </h2>
        <p>
          You are responsible for maintaining the confidentiality of your account authentication session and for ensuring all shipping and contact details provided during checkout are accurate.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li>You agree not to use our site for unlawful purposes, scrape catalog data automatically without permission, or attempt to bypass payment or coupon validation rules.</li>
          <li>Abusive chargebacks, false non-delivery claims, or repeated refusal of COD parcels may result in restriction of COD or account access.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900">5. Intellectual Property Rights</h2>
        <p>
          All content on this website—including product photography, editorial copy, brand logos, designs, graphics, and site code—is the exclusive intellectual property of Posh Pigeon. Unauthorized reproduction, redistribution, or commercial misuse is strictly prohibited.
        </p>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900">6. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by applicable law, Posh Pigeon shall not be liable for indirect, incidental, or consequential damages arising from courier delays beyond our reasonable control, force majeure events, or improper garment care contrary to wash-care instructions. Our total liability for any claim shall not exceed the amount paid by you for the specific order.
        </p>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-amber-600" /> 7. Governing Law &amp; Jurisdiction
        </h2>
        <p>
          These Terms &amp; Conditions shall be governed by and construed in accordance with the laws of <strong>India</strong>. Any disputes arising from these terms or your purchases shall be subject to the exclusive jurisdiction of the competent courts in <strong>Chennai, Tamil Nadu, India</strong>.
        </p>
      </section>
    </PolicyLayout>
  );
}
