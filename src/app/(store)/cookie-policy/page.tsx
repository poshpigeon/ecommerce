import React from 'react';
import Link from 'next/link';
import PolicyLayout from '@/shared/ui/layout/PolicyLayout';
import { Cookie, Shield, Sliders, Globe, Trash2 } from 'lucide-react';

export const metadata = {
  title: 'Cookie Policy | Posh Pigeon',
  description:
    'Posh Pigeon Cookie Policy explaining how essential cookies, local storage, security tokens, and currency preferences operate on our storefront.',
};

export default function CookiePolicyPage() {
  return (
    <PolicyLayout
      badge="Browser & Tracking Transparency"
      title="Cookie Policy"
      subtitle="Understand how Posh Pigeon uses cookies and browser storage to keep your shopping bag intact, secure your account session, and remember your preferences."
      icon={<Cookie className="w-3.5 h-3.5 text-amber-600" />}
      deskTitle="POSH PIGEON Privacy & Cookie Compliance"
      currentPath="/cookie-policy"
    >
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Cookie className="w-5 h-5 text-amber-600" /> 1. What Are Cookies &amp; Local Storage?
        </h2>
        <p>
          Cookies are small text files placed on your browser by websites you visit. Alongside cookies, modern web applications use secure browser storage (<code>localStorage</code>) to store non-sensitive preferences locally on your device so pages load quickly without forcing you to re-enter choices on every visit.
        </p>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Shield className="w-5 h-5 text-amber-600" /> 2. Strictly Necessary Cookies
        </h2>
        <p>
          These cookies are essential for security, authentication, and core site functionality and cannot be disabled without breaking login or checkout:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li><strong>Authentication Sessions:</strong> Encrypted HTTP-only session cookies issued by <strong>WorkOS AuthKit</strong> (for customer accounts) and <strong>NextAuth</strong> (for store administration).</li>
          <li><strong>CSRF &amp; Security Protection:</strong> Cryptographic state tokens protecting login callbacks, payment verification, and form submissions against cross-site request forgery.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Sliders className="w-5 h-5 text-amber-600" /> 3. Functional &amp; Preference Storage
        </h2>
        <p>
          We store lightweight functional data in your browser so your shopping experience remains smooth across refreshes:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li><strong>Shopping Bag &amp; Wishlist:</strong> Retains your selected apparel sizes, quantities, applied coupon code, and saved wishlist items.</li>
          <li><strong>Currency &amp; Region Preference:</strong> Remembers your chosen display currency (<code>INR ₹</code> or <code>MYR RM</code>).</li>
          <li><strong>Checkout Address Draft:</strong> Autosaves shipping details locally during checkout so accidental page refreshes do not erase your form.</li>
          <li><strong>Recently Viewed Products:</strong> Helps you quickly revisit garments you browsed earlier.</li>
        </ul>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Globe className="w-5 h-5 text-amber-600" /> 4. Third-Party Services
        </h2>
        <p>
          Trusted third-party partners may set their own security cookies strictly while executing their service:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
          <li><strong>Razorpay:</strong> Uses fraud-prevention and session cookies inside the payment modal during checkout.</li>
          <li><strong>Sanity CDN &amp; Hosting Edge:</strong> Uses routing headers to deliver images rapidly and protect against DDoS traffic.</li>
        </ul>
        <p className="text-zinc-600">
          We do <strong>not</strong> sell cookie data or run invasive cross-site ad trackers. For full data practices, see our{' '}
          <Link href="/privacy-policy" className="text-amber-700 underline font-medium">Privacy Policy</Link>.
        </p>
      </section>

      <section className="space-y-3 pt-6 border-t border-zinc-100">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
          <Trash2 className="w-5 h-5 text-amber-600" /> 5. Managing or Disabling Cookies
        </h2>
        <p>
          You can inspect, block, or clear cookies and site storage anytime through your browser settings (Chrome, Safari, Firefox, Edge). Please note that blocking strictly necessary cookies or clearing local storage will empty your current shopping bag and sign you out of your account session.
        </p>
      </section>
    </PolicyLayout>
  );
}
