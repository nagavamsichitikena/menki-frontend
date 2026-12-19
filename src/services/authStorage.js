const TOKEN_KEY = 'menki_academy_token'

export function readAuthToken() {
  return window.localStorage.getItem(TOKEN_KEY)
}

export function saveAuthToken(token) {
  window.localStorage.setItem(TOKEN_KEY, token)
}

export function clearAuthToken() {
  window.localStorage.removeItem(TOKEN_KEY)
}
