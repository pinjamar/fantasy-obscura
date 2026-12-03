/**
 * Retries a Supabase query once, after a short delay, if it comes back with
 * an error. Several read paths (getBookBySlug, getAuthorProfile,
 * getBooksByAuthor, getApprovedTags) were silently swallowing any error into
 * `null`/`[]`, which for getBookBySlug/getAuthorProfile means a transient
 * failure (connection-pool pressure, a brief timeout) serves a real visitor
 * a false 404 instead of the page that actually exists. This doesn't fix the
 * underlying cause — it just stops a one-off hiccup from becoming a 404.
 *
 * PGRST116 ("no rows found", from `.single()`) is excluded: that's a real
 * empty result, not a transient failure, and retrying it only adds latency
 * to every genuine 404 without changing the outcome.
 */
export async function withRetry<T>(
  // Supabase's query builder is thenable but not a strict Promise (no
  // .catch()/.finally()), so this accepts anything awaitable rather than
  // requiring a real Promise.
  run: () => PromiseLike<{ data: T | null; error: any }>,
  delayMs = 200,
): Promise<{ data: T | null; error: any }> {
  const first = await run();
  if (!first.error || first.error.code === 'PGRST116') return first;
  await new Promise((resolve) => setTimeout(resolve, delayMs));
  return run();
}
