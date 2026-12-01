import { createClient, type SanityClient } from 'next-sanity';
import { createImageUrlBuilder } from '@sanity/image-url';

const getSanityConfig = () => ({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
});

let _client: SanityClient | null = null;
let _writeClient: SanityClient | null = null;

function getClient(): SanityClient {
  if (!_client) {
    const { projectId, dataset, apiVersion } = getSanityConfig();
    if (!projectId) {
      throw new Error('NEXT_PUBLIC_SANITY_PROJECT_ID is not configured.');
    }
    _client = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    });
  }
  return _client;
}

function getWriteClient(): SanityClient {
  if (!_writeClient) {
    const { projectId, dataset, apiVersion } = getSanityConfig();
    if (!projectId) {
      throw new Error('NEXT_PUBLIC_SANITY_PROJECT_ID is not configured.');
    }
    _writeClient = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      token: process.env.SANITY_API_TOKEN,
    });
  }
  return _writeClient;
}

function createLazyClient(getter: () => SanityClient): SanityClient {
  return new Proxy({} as SanityClient, {
    get(_target, prop) {
      const instance = getter();
      const value = Reflect.get(instance, prop, instance);
      return typeof value === 'function' ? value.bind(instance) : value;
    },
  });
}

/**
 * Standard Read Client (Cdn enabled for performance, lazily initialized)
 */
export const client: SanityClient = createLazyClient(getClient);

/**
 * Authenticated Write Client (Cdn disabled for immediate consistency, lazily initialized)
 */
export const writeClient: SanityClient = createLazyClient(getWriteClient);

/**
 * Optimized Image URL Builder
 */
export function urlFor(source: any) {
  if (!source || !process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return { url: () => '/placeholder.png' } as any;
  }
  return createImageUrlBuilder(getClient()).image(source);
}
