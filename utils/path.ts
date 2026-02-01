/**
 * Get a localized path by prepending the locale
 * @param path - The path to localize (e.g., "/admin/tours")
 * @param locale - The locale to prepend (e.g., "tr" or "en")
 * @returns The localized path (e.g., "/tr/admin/tours")
 */
export function getLocalizedPath(path: string, locale: string): string {
  return `/${locale}${path}`;
}
