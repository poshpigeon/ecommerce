'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  Sparkles, 
  Shirt, 
  Crown, 
  Gem, 
  Moon, 
  Shield, 
  ShoppingBag, 
  Compass, 
  User, 
  Package, 
  FileText, 
  SlidersHorizontal,
  X,
  ArrowRight,
  ExternalLink,
  Keyboard
} from 'lucide-react';

interface CommandItem {
  id: string;
  title: string;
  subtitle?: string;
  section: 'Collections' | 'Store Navigation' | 'Admin & Management';
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  keywords?: string[];
}

const COMMAND_ITEMS: CommandItem[] = [
  // Collections
  {
    id: 'cat-leggings',
    title: 'Leggings & Churidar',
    subtitle: '4-Way Stretch, Super Opaque & Ankle Fit',
    section: 'Collections',
    href: '/shop?category=leggings',
    icon: Sparkles,
    keywords: ['legging', 'churidar', 'stretch', 'bottoms'],
  },
  {
    id: 'cat-chudidar',
    title: 'Chudidar Suits & Salwar',
    subtitle: 'Designer readymade ethnic suits & materials',
    section: 'Collections',
    href: '/shop?category=chudidar',
    icon: Shirt,
    keywords: ['chudidar', 'salwar', 'suit', 'ethnic', 'kameez'],
  },
  {
    id: 'cat-lehenga',
    title: 'Festive & Bridal Lehenga',
    subtitle: 'Royal bridal and celebration lehenga cholis',
    section: 'Collections',
    href: '/shop?category=lehenga',
    icon: Crown,
    keywords: ['lehenga', 'choli', 'bridal', 'festive', 'wedding'],
  },
  {
    id: 'cat-sarees',
    title: 'Silk & Cotton Sarees',
    subtitle: 'Kanchipuram silk, soft cotton & daily drape',
    section: 'Collections',
    href: '/shop?category=sarees',
    icon: Gem,
    keywords: ['saree', 'silk', 'kanchipuram', 'cotton', 'drape'],
  },
  {
    id: 'cat-nighty',
    title: 'Pure Cotton Nighties',
    subtitle: 'Breathable loungewear and feeding nighties',
    section: 'Collections',
    href: '/shop?category=nighty',
    icon: Moon,
    keywords: ['nighty', 'nightwear', 'loungewear', 'cotton', 'sleep'],
  },
  {
    id: 'cat-inskirt',
    title: 'Saree Inskirts & Shapewear',
    subtitle: 'Anti-chafing cotton & mermaid shapewear petticoats',
    section: 'Collections',
    href: '/shop?category=inskirt',
    icon: Shield,
    keywords: ['inskirt', 'petticoat', 'shapewear', 'underskirt'],
  },

  // Store Navigation
  {
    id: 'nav-shop',
    title: 'Browse All Products',
    subtitle: 'Explore complete catalogue of handcrafted apparel',
    section: 'Store Navigation',
    href: '/shop',
    icon: Compass,
    keywords: ['shop', 'products', 'catalogue', 'all'],
  },
  {
    id: 'nav-cart',
    title: 'Shopping Cart',
    subtitle: 'Review selected items, promo discounts & delivery',
    section: 'Store Navigation',
    href: '/cart',
    icon: ShoppingBag,
    keywords: ['cart', 'bag', 'basket', 'items'],
  },
  {
    id: 'nav-orders',
    title: 'Track Orders',
    subtitle: 'Live dispatch & parcel shipment tracking',
    section: 'Store Navigation',
    href: '/orders',
    icon: Package,
    keywords: ['order', 'track', 'tracking', 'status', 'shipping'],
  },
  {
    id: 'nav-account',
    title: 'My Account & Saved Addresses',
    subtitle: 'Manage saved delivery addresses and personal profile',
    section: 'Store Navigation',
    href: '/account',
    icon: User,
    keywords: ['account', 'profile', 'address', 'settings'],
  },
  {
    id: 'nav-contact',
    title: 'Customer Concierge / Contact Us',
    subtitle: 'Connect with support via WhatsApp or email',
    section: 'Store Navigation',
    href: '/contact',
    icon: FileText,
    keywords: ['contact', 'support', 'help', 'whatsapp', 'phone'],
  },
  {
    id: 'policy-terms',
    title: 'Terms & Conditions',
    subtitle: 'Website usage rules, pricing, and merchant terms',
    section: 'Store Navigation',
    href: '/terms-and-conditions',
    icon: FileText,
    keywords: ['terms', 'conditions', 'legal', 'policy'],
  },
  {
    id: 'policy-privacy',
    title: 'Privacy & Cookie Policies',
    subtitle: 'How customer personal data & cookies are protected',
    section: 'Store Navigation',
    href: '/privacy-policy',
    icon: Shield,
    keywords: ['privacy', 'cookie', 'data', 'policy'],
  },
  {
    id: 'policy-returns',
    title: 'Returns, Exchanges & Cancellations',
    subtitle: '7-day returns, size exchanges, and Razorpay refunds',
    section: 'Store Navigation',
    href: '/refund-policy',
    icon: FileText,
    keywords: ['return', 'refund', 'exchange', 'cancel', 'cancellation'],
  },
  {
    id: 'policy-shipping-payment',
    title: 'Shipping & Payment Policies',
    subtitle: 'Delivery fees, tracking, UPI/Cards/COD & security',
    section: 'Store Navigation',
    href: '/shipping-policy',
    icon: Package,
    keywords: ['shipping', 'delivery', 'payment', 'cod', 'razorpay'],
  },

  // Admin & Management
  {
    id: 'admin-dash',
    title: 'Admin Dashboard',
    subtitle: 'Store overview, multi-region analytics & sales metrics',
    section: 'Admin & Management',
    href: '/admin',
    icon: SlidersHorizontal,
    keywords: ['admin', 'dashboard', 'analytics', 'stats'],
  },
  {
    id: 'admin-orders',
    title: 'Manage Customer Orders',
    subtitle: 'Admin order fulfillment, bulk dispatch & statuses',
    section: 'Admin & Management',
    href: '/admin/orders',
    icon: Package,
    keywords: ['admin', 'orders', 'fulfill', 'ship'],
  },
  {
    id: 'admin-products',
    title: 'Products Inventory Management',
    subtitle: 'Add, update pricing, upload images & variant stocks',
    section: 'Admin & Management',
    href: '/admin/products',
    icon: ShoppingBag,
    keywords: ['admin', 'products', 'inventory', 'stock', 'variants'],
  },
  {
    id: 'admin-coupons',
    title: 'Promo Codes & Discount Engine',
    subtitle: 'Configure percentage, BOGO, gift & minimum order rules',
    section: 'Admin & Management',
    href: '/admin/coupons',
    icon: Sparkles,
    keywords: ['admin', 'coupons', 'discount', 'promos', 'offers'],
  },
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Global Keyboard Listener: Cmd+K / Ctrl+K and '/'
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        return;
      }

      // '/' to open when not in an input
      if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)
      ) {
        e.preventDefault();
        setIsOpen(true);
        return;
      }

      // Escape to close
      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        setIsOpen(false);
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Filter items based on query
  const filtered = COMMAND_ITEMS.filter((item) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    const titleMatch = item.title.toLowerCase().includes(q);
    const subtitleMatch = item.subtitle?.toLowerCase().includes(q);
    const sectionMatch = item.section.toLowerCase().includes(q);
    const keywordsMatch = item.keywords?.some((k) => k.toLowerCase().includes(q));
    return titleMatch || subtitleMatch || sectionMatch || keywordsMatch;
  });

  // Handle arrow keys navigation and enter selection
  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        handleSelect(filtered[selectedIndex]);
      }
    }
  };

  const handleSelect = (item: CommandItem) => {
    setIsOpen(false);
    router.push(item.href);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-onyx/10 overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="relative flex items-center px-4 py-3.5 border-b border-onyx/10 bg-neutral-soft/30">
          <Search className="w-5 h-5 text-onyx/40 mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Type a command, apparel, category, or order..."
            className="w-full bg-transparent text-sm text-onyx placeholder:text-onyx/40 focus:outline-none font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-onyx/40 hover:text-onyx rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsOpen(false)}
            className="ml-2 px-2 py-1 text-[10px] font-mono font-bold bg-onyx/5 border border-onyx/10 text-onyx/60 rounded"
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div ref={listRef} className="overflow-y-auto p-2 divide-y divide-onyx/5">
          {filtered.length > 0 ? (
            filtered.map((item, index) => {
              const Icon = item.icon;
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all ${
                    isSelected ? 'bg-onyx text-bone shadow-sm' : 'hover:bg-neutral-soft/60 text-onyx'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isSelected ? 'bg-white/10 text-bone' : 'bg-onyx/5 text-onyx/70'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-bold leading-tight truncate">{item.title}</p>
                      {item.subtitle && (
                        <p
                          className={`text-[11px] truncate mt-0.5 ${
                            isSelected ? 'text-bone/70' : 'text-onyx/50'
                          }`}
                        >
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                    <span
                      className={`text-[9px] uppercase tracking-widest font-black px-2 py-0.5 rounded-full ${
                        isSelected ? 'bg-white/20 text-bone' : 'bg-onyx/5 text-onyx/50'
                      }`}
                    >
                      {item.section}
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        isSelected ? 'translate-x-0.5 text-bone' : 'text-onyx/30'
                      }`}
                    />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center text-onyx/50">
              <p className="text-xs font-bold">No results matching &ldquo;{query}&rdquo;</p>
              <p className="text-[11px] text-onyx/40 mt-1">Try searching for leggings, sarees, orders, or cart.</p>
            </div>
          )}
        </div>

        {/* Footer Shortcut Bar */}
        <div className="px-4 py-2 bg-neutral-soft/50 border-t border-onyx/5 flex items-center justify-between text-[10px] text-onyx/50 font-medium">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white border border-onyx/10 rounded font-mono text-[9px]">↑</kbd>
              <kbd className="px-1.5 py-0.5 bg-white border border-onyx/10 rounded font-mono text-[9px]">↓</kbd>
              <span>to navigate</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white border border-onyx/10 rounded font-mono text-[9px]">↵</kbd>
              <span>to select</span>
            </span>
          </div>
          <span className="flex items-center gap-1 text-[10px]">
            <Keyboard className="w-3 h-3 text-onyx/40" />
            <span>Posh Pigeon Fast Navigation</span>
          </span>
        </div>
      </div>
    </div>
  );
}
