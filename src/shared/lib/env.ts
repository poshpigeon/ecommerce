/**
 * Environment Variables Security & Validation Helper
 * Ensures required server and client credentials are present without leaking sensitive values.
 */

interface EnvConfig {
  NEXT_PUBLIC_SANITY_PROJECT_ID: string;
  NEXT_PUBLIC_SANITY_DATASET: string;
  NEXT_PUBLIC_RAZORPAY_KEY_ID: string;
  SANITY_API_TOKEN?: string;
  AUTH_SECRET?: string;
  RAZORPAY_KEY_SECRET?: string;
  WORKOS_CLIENT_ID?: string;
  WORKOS_API_KEY?: string;
  WORKOS_COOKIE_PASSWORD?: string;
  EXCHANGERATE_API_KEY?: string;
}

const REQUIRED_PUBLIC_VARS = [
  'NEXT_PUBLIC_SANITY_PROJECT_ID',
] as const;

const REQUIRED_SERVER_VARS = [
  'SANITY_API_TOKEN',
  'AUTH_SECRET',
  'RAZORPAY_KEY_SECRET',
] as const;

export function validateEnv(): { valid: boolean; missing: string[] } {
  const missing: string[] = [];

  for (const varName of REQUIRED_PUBLIC_VARS) {
    if (!process.env[varName]) {
      missing.push(varName);
    }
  }

  // Only check server vars on server runtime
  if (typeof window === 'undefined') {
    for (const varName of REQUIRED_SERVER_VARS) {
      if (!process.env[varName]) {
        missing.push(varName);
      }
    }
  }

  if (missing.length > 0 && process.env.NODE_ENV === 'production') {
    console.error(`[CRITICAL SECURITY] Missing required environment variables: ${missing.join(', ')}`);
  }

  return {
    valid: missing.length === 0,
    missing,
  };
}
