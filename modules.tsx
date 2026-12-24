/** A feature that can be added to the platform navigation. */
export interface PlatformModule {
  id: string;
  name: string;
  path: string;
  /** Key used to check whether this module is enabled. */
  featureFlag: string;
}

/** Register future modules here. Keep empty until a module is implemented. */
export const platformModules: PlatformModule[] = [];

/** Return only modules whose matching feature flag is explicitly true. */
export function filterEnabledModules(
  modules: PlatformModule[],
  featureFlags: Record<string, boolean>,
): PlatformModule[] {
  return modules.filter((module) => featureFlags[module.featureFlag] === true);
}
