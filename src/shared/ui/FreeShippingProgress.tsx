'use client';

import React from 'react';
import { Truck, Sparkles, CheckCircle2 } from 'lucide-react';
import { useCurrency } from '@/providers/CurrencyProvider';

interface FreeShippingProgressProps {
  subtotal: number;
  threshold?: number;
  freeShippingApplied?: boolean;
  className?: string;
}

export default function FreeShippingProgress({
  subtotal,
  threshold = 999,
  freeShippingApplied = false,
  className = '',
}: FreeShippingProgressProps) {
  const { formatPrice } = useCurrency();
  const isUnlocked = subtotal >= threshold || freeShippingApplied;
  const progressPercent = Math.min(100, Math.round((subtotal / threshold) * 100));
  const remaining = Math.max(0, threshold - subtotal);

  return (
    <div
      className={`p-3.5 sm:p-4 rounded-2xl border transition-all duration-300 ${
        isUnlocked
          ? 'bg-emerald-50/70 border-emerald-200/80 text-emerald-950'
          : 'bg-neutral-soft/50 border-onyx/10 text-onyx'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          {isUnlocked ? (
            <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          ) : (
            <div className="w-6 h-6 rounded-full bg-onyx text-bone flex items-center justify-center flex-shrink-0 shadow-xs">
              <Truck className="w-3.5 h-3.5" />
            </div>
          )}

          <p className="text-xs font-bold leading-tight">
            {isUnlocked ? (
              <span className="text-emerald-900 font-extrabold flex items-center gap-1">
                <span>Free Delivery Unlocked!</span>
                <Sparkles className="w-3 h-3 text-amber-500 fill-amber-500" />
              </span>
            ) : (
              <span>
                Add <span className="font-extrabold text-onyx underline decoration-amber-500 decoration-2">{formatPrice(remaining)}</span> more for <span className="font-extrabold text-emerald-700">FREE Delivery</span>
              </span>
            )}
          </p>
        </div>

        <span className="text-[10px] font-mono font-bold text-onyx/60 flex-shrink-0">
          {progressPercent}%
        </span>
      </div>

      {/* Animated Track */}
      <div className="w-full h-2 bg-black/10 rounded-full overflow-hidden p-0.5">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            isUnlocked
              ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-sm'
              : 'bg-gradient-to-r from-amber-500 to-onyx'
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}
