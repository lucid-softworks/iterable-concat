/** Yields each iterable in order without eagerly consuming it. */
export function* concatIterables<T>(
  ...iterables: readonly Iterable<T>[]
): IterableIterator<T> {
  for (const iterable of iterables) yield* iterable;
}
