/**
 * Did the server say that what was asked for is not there? 404 is its answer
 * for an unknown or unpublished title, 400 for an id no title can have (a
 * broken link).
 *
 * Any other failure says nothing about the title: 429 and 5xx mean the server
 * is busy, status 0 that it was never reached. The title pages used to answer
 * those too with "It may have been removed from the catalogue" (full test
 * 2026-12-30). So getMovieById, getSeriesById and getBookById answer null
 * only when this is true and throw everything else; for their pages
 * `undefined` then means "did not load" and offers Retry.
 *
 * Plain TypeScript with no React, Next or "@/…" imports, so
 * `node --test lib/is-gone.test.ts` runs it as is.
 */
export function isGone(error: unknown): boolean {
  const status = (error as { status?: unknown } | null | undefined)?.status;
  return status === 404 || status === 400;
}
