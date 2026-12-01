import React from 'react';
import Link from 'next/link';
import PolicyLayout from '@/shared/ui/layout/PolicyLayout';
import { ShieldCheck, Lock, Eye, FileText, UserCheck } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | Posh Pigeon',
  description:
    'Posh Pigeon Privacy Policy detailing how personal data is collected, stored, protected, and used in compliance with Indian DPDP standards.',
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      badge="Data Protection & Privacy"
      title="Privacy Policy"
      subtitle="At Posh Pigeon, we respect your privacy and safeguard your personal data across every step of browsing, authentication, and online checkout."
      icon={<ShieldCheck className="w-3.5 h-3.5 text-amber-600" />}
      deskTitle="POSH PIGEON Data Protection & Grievance Officer"
      currentPath="/privacy-policy"
    >
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Lock className="w-5 h-5 text-amber-600" /> 1. Information We Collect
        </h2>
        <p>
          When you browse our storefront, sign in, or place an order at Posh Pigeon, we collect only the information strictly required to fulfill your order and maintain your account:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li><strong>Identity &amp; Contact Details:</strong> Full name, email address, and mobile phone number.</li>
          <li><strong>Delivery &amp; Billing Information:</strong> Street address, city, state, postal PIN code, and country.</li>
          <li><strong>Order &amp; Preference Records:</strong> Order history, applied promo codes, saved addresses, and display currency preference (INR/MYR).</li>
          <li><strong>Technical &amp; Security Data:</strong> IP address (used for fraud rate-limiting and regional currency detection), browser metadata, and session tokens.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-amber-600" /> 2. Payment Data Security (Razorpay Integration)
        </h2>
        <p>
          All online payments are processed exclusively through our PCI-DSS Level 1 compliant partner, <strong>Razorpay</strong>. Posh Pigeon <strong>never collects, views, or stores</strong> your credit/debit card numbers, CVVs, UPI PINs, or NetBanking passwords on our servers.
        </p>
        <p>
          Payment verification uses cryptographic HMAC-SHA256 signatures and 256-bit TLS encryption end-to-end. Review full details in our{' '}
          <Link href="/payment-policy" className="text-amber-700 underline font-medium">Payment Policy</Link>.
        </p>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Eye className="w-5 h-5 text-amber-600" /> 3. How We Use Your Personal Data
        </h2>
        <p>We process your personal information solely for legitimate operational and legal purposes:</p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li>Processing, packing, dispatching, and delivering your apparel orders.</li>
          <li>Providing live AWB shipment tracking, invoices, and customer concierge support.</li>
          <li>Verifying eligibility for returns, exchanges, cancellations, and refunds.</li>
          <li>Preventing payment fraud, unauthorized account access, and coupon abuse.</li>
          <li>Complying with statutory tax, accounting, and MSME regulatory requirements.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <FileText className="w-5 h-5 text-amber-600" /> 4. Data Sharing &amp; Storage Infrastructure
        </h2>
        <p>
          We never sell, rent, or trade your personal data to third-party advertisers. Your data is shared strictly on a need-to-know basis with:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li><strong>Logistics Partners:</strong> Courier carriers (Delhivery, Blue Dart, Xpressbees, India Post) for parcel delivery.</li>
          <li><strong>Razorpay:</strong> Secure payment authorization, signature verification, and refund settlement.</li>
          <li><strong>WorkOS AuthKit &amp; Sanity CMS:</strong> Encrypted authentication and cloud data storage protected by AES-256 encryption at rest and HTTPS in transit.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-amber-600" /> 5. Data Retention &amp; Your Privacy Rights
        </h2>
        <p>
          In accordance with the Digital Personal Data Protection (DPDP) Act and applicable privacy laws, you have the right to:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li><strong>Access &amp; Correction:</strong> View and update your saved profile and delivery addresses anytime via your <Link href="/account" className="text-amber-700 underline font-medium">Account Dashboard</Link>.</li>
          <li><strong>Data Deletion:</strong> Request deletion of your customer profile and non-statutory personal data by emailing <a href="mailto:support@poshpigeon.in" className="text-amber-700 underline font-medium">support@poshpigeon.in</a>. (Order/invoice records are retained only as required by Indian tax and accounting laws.)</li>
          <li><strong>Cookie Control:</strong> Manage browser cookies and local storage preferences as outlined in our <Link href="/cookie-policy" className="text-amber-700 underline font-medium">Cookie Policy</Link>.</li>
        </ul>
      </section>
    </PolicyLayout>
  );
}
