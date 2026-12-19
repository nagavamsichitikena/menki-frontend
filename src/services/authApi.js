import { clearAuthToken, readAuthToken } from './authStorage'

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request(path, { body, authenticated = false } = {}) {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_URL is not configured. Add it to your frontend environment.')
  }

  const headers = { 'Content-Type': 'application/json' }
  if (authenticated) {
    const token = readAuthToken()
    if (!token) {
      throw new ApiError('Access token required', 401)
    }
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: body ? 'POST' : 'GET',
    headers,
    ...(body ? { body: JSON.stringify(body) } : {}),
  })

  let responseBody
  try {
    responseBody = await response.json()
  } catch {
    throw new ApiError('The server returned an invalid response.', response.status)
  }

  if (!response.ok) {
    throw new ApiError(
      typeof responseBody.error === 'string'
        ? responseBody.error
        : 'The request could not be completed.',
      response.status,
    )
  }

  return responseBody
}

function assertAuthResponse(response) {
  if (
    typeof response.token !== 'string'
    || !response.token
    || !response.user
    || typeof response.user !== 'object'
  ) {
    throw new Error('The authentication service returned an incomplete response.')
  }

  return response
}

export async function registerPlayer(player) {
  return request('/api/auth/register', { body: player })
}

export async function loginPlayer(credentials) {
  return assertAuthResponse(
    await request('/api/auth/login', { body: credentials }),
  )
}

export async function getCurrentPlayer() {
  const response = await request('/api/auth/me', { authenticated: true })
  if (!response.user || typeof response.user !== 'object') {
    throw new Error('The authentication service returned an incomplete profile.')
  }

  return response.user
}

export async function createTeam(teamName) {
  return request('/api/teams', {
    body: { team_name: teamName },
    authenticated: true,
  })
}

export async function joinTeam(teamCode) {
  return request('/api/teams/join', {
    body: { team_code: teamCode },
    authenticated: true,
  })
}

export async function getMyTeam() {
  return request('/api/teams/my-team', { authenticated: true })
}

export function handleExpiredSession(error) {
  if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
    clearAuthToken()
    return true
  }

  return false
}
