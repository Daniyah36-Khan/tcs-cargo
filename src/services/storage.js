/**
 * Thin wrapper around localStorage with JSON parsing and safe fallbacks.
 */
export const storage = {
  /**
   * @param {string} key
   * @param {*} fallback
   * @returns {*}
   */
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : fallback
    } catch {
      return fallback
    }
  },
  /**
   * @param {string} key
   * @param {*} value
   */
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value))
  },
  /**
   * @param {string} key
   */
  remove(key) {
    localStorage.removeItem(key)
  },
}
