// Shared-device build (VITE_PROFILES=1) — for a GitHub Pages deploy used by several people on
// the same phone/tablet, with no backend to tell them apart. Names come from a static
// public/profiles.json (edit it and push to add/remove people); each name gets its own
// namespaced localStorage slot (see useStore.js) so picking a name never mixes data with
// anyone else's. There is no password — anyone at the device can pick any name — this is a
// shared-trust household device, not an account system.
export const PROFILES = import.meta.env.VITE_PROFILES === '1'

export function slugify(name) {
  return name
    .trim()
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
