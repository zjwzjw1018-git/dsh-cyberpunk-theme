/*
 * Host-side entry for the cyberpunk theme plugin.
 * All real work happens in the browser client half (./client.js); this
 * module exists so the host Loader can import the package and register the
 * entry in the tree that dsh-client-modules scans into window.__DSH_BOOT__.
 */
export function apply() {
  // no host-side logic: theme registration is a browser-only concern
}
