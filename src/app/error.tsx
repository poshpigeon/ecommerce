'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Container from '@/shared/ui/layout/Container';
import Button from '@/shared/ui/Button';
import { AlertTriangle, RefreshCw, Home, MessageSquare } from 'lucide-react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected errors for diagnostic review
    console.error('[Application Error Boundary caught error]:', error);
  }, [error]);

  return (
    <div className="min-h-[75vh] bg-bone flex items-center justify-center py-16 px-4">
      <Container className="max-w-xl text-center">
        {/* Warning Icon Badge */}
        <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto mb-6 text-amber-700 shadow-inner">
          <AlertTriangle className="w-8 h-8 stroke-[1.5]" />
        </div>

        {/* Header */}
        <span className="text-[10px] font-black uppercase tracking-[0.25em] text-onyx/40 block mb-2">
          Graceful Error Recovery
        </span>
        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-onyx mb-3">
          Something went wrong
        </h1>
        <p className="text-sm text-onyx/60 max-w-md mx-auto mb-8 leading-relaxed">
          We encountered an unexpected glitch while loading this page. Your cart items and account details remain safe and preserved.
        </p>

        {/* Error Digest (if available in dev/support) */}
        {error?.digest && (
          <div className="mb-6 p-2.5 bg-black/5 rounded-lg border border-black/5 text-[10px] font-mono text-onyx/50 max-w-xs mx-auto">
            Reference code: {error.digest}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            onClick={() => reset()}
            size="md"
            className="inline-flex items-center gap-2 h-11 px-6 text-xs bg-onyx text-bone hover:bg-black"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Try Again
          </Button>

          <Link href="/">
            <Button
              variant="outline"
              size="md"
              className="inline-flex items-center gap-2 h-11 px-6 text-xs border-onyx/20"
            >
              <Home className="w-3.5 h-3.5" />
              Return Home
            </Button>
          </Link>

          <Link href="/contact">
            <Button
              variant="ghost"
              size="md"
              className="inline-flex items-center gap-2 h-11 px-5 text-xs text-onyx/70"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Contact Support
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
