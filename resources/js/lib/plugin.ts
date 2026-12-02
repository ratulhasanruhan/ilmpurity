export function pluginEnabled(
   pluginStatuses: Record<string, boolean> | undefined,
   name: string,
): boolean | null {
   if (!pluginStatuses || !(name in pluginStatuses)) {
      return null;
   }

   return pluginStatuses[name];
}

export function pluginActive(
   pluginStatuses: Record<string, boolean> | undefined,
   name: string,
): boolean {
   return pluginEnabled(pluginStatuses, name) === true;
}

/**
 * False only when the module is known and explicitly disabled. A module with no
 * status entry counts as available, so core features never vanish by accident.
 */
export function moduleAvailable(
   pluginStatuses: Record<string, boolean> | undefined,
   name: string,
): boolean {
   return pluginEnabled(pluginStatuses, name) !== false;
}
