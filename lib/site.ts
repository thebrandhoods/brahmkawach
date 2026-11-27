/**
 * The copyright year is cached at build time so the static pages stay
 * prerenderable under Cache Components. Rebuilds pick up the new year.
 */
export async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}
