import { parseJsonPath, toJsonPathString } from './buildScene.js';
it('requires an index and accepts zero in both path forms', () => {
  const path = parseJsonPath('nodes/0/position');
  for (const short of [true, false]) {
    expect(toJsonPathString({ ...path, index: undefined }, short)).toBeUndefined();
    expect(toJsonPathString(path, short)).toBe(short ? 'nodes/0' : 'nodes/0/position');
  }
});
