import { IRegistry, writeNodeSpecsToJSON } from '@behave-graph/core';
import { useMemo } from 'react';

export const useNodeSpecJson = (registry: IRegistry) => {
  return useMemo(() => writeNodeSpecsToJSON(registry), [registry]);
};
