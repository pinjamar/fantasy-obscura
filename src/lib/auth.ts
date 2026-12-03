import { createServerClient, parseCookieHeader, serializeCookieHeader } from '@supabase/ssr';
import type { Database } from './database.types';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || '';

/**
 * True if the request carries any Supabase auth cookie. This is the same
 * check the middleware uses to decide whether to touch Supabase auth at all —
 * reused here because it's also the exact condition under which a response
 * can carry a Set-Cookie (token refresh). Pages must not set a public
 * Cache-Control when this is true, or a cached response could replay one
 * visitor's refreshed session cookie to the next visitor of the same URL.
 */
export function hasAuthCookie(request: Request): boolean {
  const cookie = request.headers.get('Cookie') ?? '';
  return cookie.includes('sb-') || cookie.includes('supabase');
}

/**
 * Creates a Supabase client for server-side use (API routes, middleware, .astro pages).
 * Reads and writes auth tokens via HTTP cookie headers.
 */
export function createSupabaseServerClient(request: Request, responseHeaders: Headers) {
  return createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return parseCookieHeader(request.headers.get('Cookie') ?? '');
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          responseHeaders.append(
            'Set-Cookie',
            serializeCookieHeader(name, value, options),
          );
        });
      },
    },
  });
}
