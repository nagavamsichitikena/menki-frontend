const USERS_KEY = 'menki_academy_users'
const TEAMS_KEY = 'menki_academy_teams'
const SESSION_KEY = 'menki_academy_session'

function readCollection(key) {
  const storedValue = window.localStorage.getItem(key)
  if (!storedValue) {
    return []
  }

  const value = JSON.parse(storedValue)
  if (!Array.isArray(value)) {
    throw new Error(`Saved data for "${key}" is invalid.`)
  }

  return value
}

export function readUsers() {
  return readCollection(USERS_KEY)
}

export function readTeams() {
  return readCollection(TEAMS_KEY)
}

export function saveUsers(users) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function saveTeams(teams) {
  window.localStorage.setItem(TEAMS_KEY, JSON.stringify(teams))
}

export function readSessionEmail() {
  return window.localStorage.getItem(SESSION_KEY)
}

export function saveSessionEmail(email) {
  if (email) {
    window.localStorage.setItem(SESSION_KEY, email)
    return
  }

  window.localStorage.removeItem(SESSION_KEY)
}
