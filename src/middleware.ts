import { defineMiddleware } from 'astro:middleware';
import { createSupabaseServerClient, hasAuthCookie } from './lib/auth';

// Routes exempt from the trailing-slash redirect: API handlers, auth
// form targets, and Astro's own asset bundles all expect exact paths.
const SLASH_REDIRECT_EXEMPT_PREFIXES = ['/api/', '/auth/', '/_astro/'];
const HAS_FILE_EXTENSION = /\.[a-zA-Z0-9]+$/;

export const onRequest = defineMiddleware(async (context, next) => {
  const { request, url } = context;

  if (
    (request.method === 'GET' || request.method === 'HEAD') &&
    !url.pathname.endsWith('/') &&
    !SLASH_REDIRECT_EXEMPT_PREFIXES.some((p) => url.pathname.startsWith(p)) &&
    !HAS_FILE_EXTENSION.test(url.pathname)
  ) {
    return context.redirect(`${url.pathname}/${url.search}`, 301);
  }

  const responseHeaders = new Headers();

  // Skip Supabase entirely for anonymous visitors (no auth cookie present).
  // This avoids a network round trip on every public page request and prevents
  // Cloudflare Worker CPU/startup limit errors (error 1102) for non-logged-in users.
  if (!hasAuthCookie(context.request)) {
    context.locals.user = null;
    context.locals.userProfile = null;
    return next();
  }

  const supabase = createSupabaseServerClient(context.request, responseHeaders);

  const { data: { user } } = await supabase.auth.getUser();
  context.locals.user = user ?? null;

  // Fetch profile if logged in
  if (user) {
    const { data } = await supabase
      .from('user_profiles')
      .select('display_name, avatar_url')
      .eq('user_id', user.id)
      .single();
    context.locals.userProfile = data ?? null;
  } else {
    context.locals.userProfile = null;
  }

  const response = await next();

  // Forward any Set-Cookie headers written by Supabase (token refresh etc.)
  responseHeaders.forEach((value, key) => {
    response.headers.append(key, value);
  });

  return response;
});
