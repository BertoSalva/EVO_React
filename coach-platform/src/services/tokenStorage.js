const TOKEN_KEY = 'evo-token'

export const tokenStorage = {
  get() {
    try {
      return window.localStorage.getItem(TOKEN_KEY)
    } catch {
      return null
    }
  },
  set(token) {
    try {
      if (token) window.localStorage.setItem(TOKEN_KEY, token)
      else window.localStorage.removeItem(TOKEN_KEY)
    } catch {
      // Storage unavailable; the session lasts until the page is closed.
    }
  },
  clear() {
    this.set(null)
  },
}
