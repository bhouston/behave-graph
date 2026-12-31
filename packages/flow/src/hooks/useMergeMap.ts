import { useMemo } from 'react';

export function useMergeMap<T, TMap extends Record<string, T>>(mapA: TMap, mapB: TMap): TMap {
  return useMemo(() => ({ ...mapA, ...mapB }), [mapA, mapB]);
}
