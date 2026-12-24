/**
 * Escapes the LIKE metacharacters in user input.
 *
 * Prisma compiles `contains`, `startsWith` and `equals` with
 * `mode: "insensitive"` to ILIKE without escaping the value, so `\`, `%` and
 * `_` would otherwise act as pattern syntax instead of literal text.
 */
export function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, "\\$&");
}
