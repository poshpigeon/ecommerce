import React from 'react';
import Link from 'next/link';
import Container from '@/shared/ui/layout/Container';
import { BRAND } from '@/shared/lib/seo';
import {
  Scale,
  ShieldCheck,
  RefreshCw,
  Truck,
  XCircle,
  CreditCard,
  Repeat,
  Cookie,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Building2,
} from 'lucide-react';

const ALL_POLICIES = [
  { name: 'Terms & Conditions', desc: 'Store rules & buyer agreement', href: '/terms-and-conditions', Icon: Scale },
  { name: 'Privacy Policy', desc: 'Personal data & DPDP rights', href: '/privacy-policy', Icon: ShieldCheck },
  { name: 'Return & Refund Policy', desc: '7-day returns & refund timelines', href: '/refund-policy', Icon: RefreshCw },
  { name: 'Shipping & Delivery', desc: 'Dispatch times, fees & tracking', href: '/shipping-policy', Icon: Truck },
  { name: 'Cancellation Policy', desc: 'Pre & post-dispatch cancellations', href: '/cancellation-policy', Icon: XCircle },
  { name: 'Payment Policy', desc: 'UPI, Cards, COD & Razorpay security', href: '/payment-policy', Icon: CreditCard },
  { name: 'Exchange Policy', desc: 'Size & color swaps within 7 days', href: '/exchange-policy', Icon: Repeat },
  { name: 'Cookie Policy', desc: 'Browser cookies & storage usage', href: '/cookie-policy', Icon: Cookie },
];

interface PolicyLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated?: string;
  icon: React.ReactNode;
  deskTitle?: string;
  currentPath: string;
  children: React.ReactNode;
}

export default function PolicyLayout({
  badge,
  title,
  subtitle,
  lastUpdated = 'December 2026',
  icon,
  deskTitle = 'POSH PIGEON Support Desk',
  currentPath,
  children,
}: PolicyLayoutProps) {
  const currentIndex = ALL_POLICIES.findIndex((p) => p.href === currentPath);
  const prevPolicy = currentIndex > 0 ? ALL_POLICIES[currentIndex - 1] : null;
  const nextPolicy =
    currentIndex >= 0 && currentIndex < ALL_POLICIES.length - 1
      ? ALL_POLICIES[currentIndex + 1]
      : null;

  return (
    <div className="policy-content bg-[#FAFAFA] min-h-screen">
      {/* Top Editorial Header Strip */}
      <div className="bg-white border-b border-zinc-200/80">
        <Container className="max-w-6xl py-8 md:py-12">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 mb-5"
          >
            <Link href="/" className="hover:text-zinc-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-zinc-500">Legal &amp; Policies</span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-zinc-900 font-semibold">{title}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/70 mb-4">
              {icon}
              <span className="text-[11px] font-semibold text-amber-900 tracking-wide">
                {badge}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-zinc-950 tracking-tight leading-tight mb-3">
              {title}
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-5">
              {subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-500 font-medium">
              <span>Last updated: <strong className="text-zinc-800">{lastUpdated}</strong></span>
              <span className="text-zinc-300">&bull;</span>
              <span>MSME Reg: <strong className="font-mono text-zinc-800">{BRAND.udyamRegistrationNo}</strong></span>
              <span className="text-zinc-300">&bull;</span>
              <span>Effective for India &amp; International Orders</span>
            </div>
          </div>
        </Container>
      </div>

      {/* Main 2-Column Content */}
      <Container className="max-w-6xl py-8 md:py-12">
        {/* Mobile Horizontal Policy Switcher */}
        <div className="lg:hidden mb-6 -mx-4 px-4 overflow-x-auto hide-scrollbar">
          <div className="flex items-center gap-2 pb-1 w-max">
            {ALL_POLICIES.map((policy) => {
              const isActive = policy.href === currentPath;
              return (
                <Link
                  key={policy.href}
                  href={policy.href}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                    isActive
                      ? 'bg-zinc-900 text-white border-zinc-900 shadow-xs'
                      : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400 hover:text-zinc-900'
                  }`}
                >
                  {policy.name}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Sidebar (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-28 space-y-5">
            <div className="bg-white rounded-2xl border border-zinc-200/80 p-3 shadow-xs">
              <div className="px-3 py-2 mb-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Policy Directory
                </p>
              </div>
              <nav aria-label="Policy Navigation" className="space-y-1">
                {ALL_POLICIES.map((policy) => {
                  const isActive = policy.href === currentPath;
                  const Icon = policy.Icon;
                  return (
                    <Link
                      key={policy.href}
                      href={policy.href}
                      className={`flex items-start gap-3 px-3 py-2.5 rounded-xl transition-all group ${
                        isActive
                          ? 'bg-zinc-900 text-white shadow-xs'
                          : 'text-zinc-700 hover:bg-zinc-100/80 hover:text-zinc-950'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          isActive
                            ? 'text-amber-400'
                            : 'text-zinc-400 group-hover:text-zinc-700'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold leading-snug truncate">
                          {policy.name}
                        </p>
                        <p
                          className={`text-[11px] leading-tight mt-0.5 truncate ${
                            isActive ? 'text-zinc-300' : 'text-zinc-500'
                          }`}
                        >
                          {policy.desc}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Sidebar Quick Support Card */}
            <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 shadow-xs space-y-3">
              <p className="text-xs font-bold text-zinc-900">Need Help With an Order?</p>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Our Chennai concierge team replies within 24 hours (Mon–Sat, 10 AM – 6 PM IST).
              </p>
              <div className="space-y-2 pt-1">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-2 text-xs font-semibold text-zinc-800 hover:text-amber-700 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-amber-600" />
                  <span>{BRAND.email}</span>
                </a>
                <a
                  href="tel:+918428098162"
                  className="flex items-center gap-2 text-xs font-semibold text-zinc-800 hover:text-amber-700 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-600" />
                  <span>+91 84280 98162</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Right Document Reading Surface */}
          <main className="lg:col-span-8 xl:col-span-9 space-y-6">
            <article className="bg-white rounded-2xl border border-zinc-200/80 shadow-xs p-6 sm:p-10 md:p-12">
              <div className="max-w-3xl space-y-9 text-[15px] leading-[1.75] text-zinc-700">
                {children}

                {/* Unified Contact & Grievance Card */}
                <section className="space-y-4 pt-8 border-t border-zinc-200/80">
                  <h2 className="text-xl font-bold text-zinc-900">
                    Contact &amp; Grievance Desk
                  </h2>
                  <p className="text-zinc-600">
                    For questions, clarifications, or requests related to this policy, reach out to our dedicated desk:
                  </p>
                  <div className="bg-zinc-50 rounded-xl border border-zinc-200/80 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px] text-zinc-700">
                    <div className="flex items-start gap-2.5">
                      <Building2 className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-zinc-900">{deskTitle}</p>
                        <p className="text-zinc-500">
                          MSME Reg: <span className="font-mono text-zinc-800">{BRAND.udyamRegistrationNo}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Mail className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-zinc-900">Email Support</p>
                        <a
                          href={`mailto:${BRAND.email}`}
                          className="text-amber-700 hover:underline font-medium"
                        >
                          {BRAND.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Phone className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-zinc-900">Customer Helpline</p>
                        <p className="text-zinc-600">+91 84280 98162 (Mon–Sat, 10 AM – 6 PM IST)</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-zinc-900">Registered Office</p>
                        <p className="text-zinc-600">
                          {BRAND.address.streetAddress}, {BRAND.address.addressLocality},{' '}
                          {BRAND.address.addressRegion} – {BRAND.address.postalCode}
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </article>

            {/* Previous / Next Policy Footer Navigation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevPolicy ? (
                <Link
                  href={prevPolicy.href}
                  className="flex items-center gap-3 p-4 bg-white rounded-xl border border-zinc-200/80 hover:border-zinc-400 transition-all group"
                >
                  <ArrowLeft className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:-translate-x-0.5 transition-all" />
                  <div>
                    <p className="text-[11px] font-medium text-zinc-500">Previous Policy</p>
                    <p className="text-sm font-semibold text-zinc-900">{prevPolicy.name}</p>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextPolicy && (
                <Link
                  href={nextPolicy.href}
                  className="flex items-center justify-between gap-3 p-4 bg-white rounded-xl border border-zinc-200/80 hover:border-zinc-400 transition-all group sm:text-right"
                >
                  <div className="sm:ml-auto">
                    <p className="text-[11px] font-medium text-zinc-500">Next Policy</p>
                    <p className="text-sm font-semibold text-zinc-900">{nextPolicy.name}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-0.5 transition-all" />
                </Link>
              )}
            </div>
          </main>
        </div>
      </Container>
    </div>
  );
}
