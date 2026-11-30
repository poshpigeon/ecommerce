'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Hook that returns a throttled version of the provided value.
 * Limits update frequency to at most once per `limit` milliseconds.
 */
export function useThrottle<T>(value: T, limit: number = 300): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastRan = useRef<number>(Date.now());

  useEffect(() => {
    const handler = setTimeout(() => {
      if (Date.now() - lastRan.current >= limit) {
        setThrottledValue(value);
        lastRan.current = Date.now();
      }
    }, limit - (Date.now() - lastRan.current));

    return () => {
      clearTimeout(handler);
    };
  }, [value, limit]);

  return throttledValue;
}

/**
 * Hook that wraps a callback in a throttle function to prevent rapid multi-clicks.
 * Ideal for "Add to Cart", payment submissions, and pagination buttons.
 */
export function useThrottledCallback<T extends (...args: any[]) => any>(
  callback: T,
  limit: number = 400
): (...args: Parameters<T>) => void {
  const lastRan = useRef<number>(0);
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now();
      if (now - lastRan.current >= limit) {
        lastRan.current = now;
        callbackRef.current(...args);
      }
    },
    [limit]
  );
}
