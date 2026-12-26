// @ts-check
/**
 * Layer 3 — Core URL / Route Builder (SUT-independent).
 * Normalizes relative route paths and optional query parameters.
 */

/**
 * Builds a normalized relative route path with optional query parameters.
 * @param {string} [routePath='']
 * @param {Record<string, string | number | boolean | undefined>} [queryParams]
 * @returns {string}
 */
function buildRoutePath(routePath = '', queryParams = undefined) {
  const cleaned = String(routePath).replace(/^\/+/, '');
  const basePath = cleaned ? `/${cleaned}` : '/';

  if (!queryParams) {
    return basePath;
  }

  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(queryParams)) {
    if (value !== undefined) {
      search.set(key, String(value));
    }
  }

  const queryString = search.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

module.exports = { buildRoutePath };
