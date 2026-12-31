export type Dependencies = Record<string, unknown>;

export const registerDependency = (dependencies: Dependencies, key: string, dependency: unknown) => ({
  ...dependencies,
  [key]: dependency,
});
