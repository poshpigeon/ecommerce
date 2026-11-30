'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Container from '@/shared/ui/layout/Container';
import Button from '@/shared/ui/Button';
import { Search, ArrowRight, Sparkles, Shirt, Gem, Crown } from 'lucide-react';

const POPULAR_CATEGORIES = [
  { name: 'Leggings & Churidar', href: '/shop?category=leggings', icon: Sparkles },
  { name: 'Chudidar Suits', href: '/shop?category=chudidar', icon: Shirt },
  { name: 'Silk & Cotton Sarees', href: '/shop?category=sarees', icon: Gem },
  { name: 'Festive Lehenga', href: '/shop?category=lehenga', icon: Crown },
];

export default function NotFound() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/shop?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="min-h-[80vh] bg-bone flex items-center justify-center py-16 px-4">
      <Container className="max-w-2xl text-center">
        {/* Subtle Luxury Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-onyx/5 border border-onyx/10 rounded-full mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-onyx/40" />
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-onyx/60">
            Error 404 &bull; Page Not Found
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-onyx mb-4">
          The page has moved or does not exist
        </h1>
        <p className="text-sm sm:text-base text-onyx/60 max-w-md mx-auto mb-8 leading-relaxed">
          The link you followed may be broken or the garment may no longer be available. Search our collection or browse popular categories below.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="relative max-w-md mx-auto mb-10">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search leggings, sarees, chudidars..."
            className="w-full h-12 pl-12 pr-28 rounded-full border border-onyx/20 bg-white text-xs text-onyx placeholder:text-onyx/40 focus:outline-none focus:border-onyx transition-colors shadow-sm"
          />
          <Search className="w-4 h-4 text-onyx/40 absolute left-4.5 top-1/2 -translate-y-1/2" />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 px-4 rounded-full bg-onyx text-bone text-[10px] font-black uppercase tracking-wider hover:bg-black transition-colors"
          >
            Search
          </button>
        </form>

        {/* Popular Categories Grid */}
        <div className="mb-10 text-left">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-onyx/40 text-center mb-4">
            Explore Popular Collections
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {POPULAR_CATEGORIES.map(({ name, href, icon: Icon }) => (
              <Link
                key={name}
                href={href}
                className="group flex flex-col items-center justify-center p-3.5 bg-white border border-onyx/10 rounded-xl hover:border-onyx/30 hover:shadow-sm transition-all text-center"
              >
                <Icon className="w-5 h-5 text-onyx/60 mb-2 group-hover:text-onyx group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-bold text-onyx line-clamp-1">{name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Navigation CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/shop">
            <Button size="md" className="h-11 px-7 text-xs">
              Browse All Products
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" size="md" className="h-11 px-7 text-xs">
              Return Home
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
