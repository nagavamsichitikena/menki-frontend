const TEAMS_KEY = 'menki_academy_teams'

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

export function readTeams() {
  return readCollection(TEAMS_KEY)
}

export function saveTeams(teams) {
  window.localStorage.setItem(TEAMS_KEY, JSON.stringify(teams))
}
