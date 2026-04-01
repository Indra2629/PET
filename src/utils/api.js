const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api'

const createAuthHeaders = (authSession) => ({
  ...(authSession?.token ? { Authorization: `Bearer ${authSession.token}` } : {}),
})

const request = async (path, options = {}, authSession) => {
  let response

  try {
    response = await fetch(`${API_BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...createAuthHeaders(authSession),
        ...(options.headers || {}),
      },
      ...options,
    })
  } catch {
    throw new Error('Backend unavailable')
  }

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}))
    throw new Error(payload.message || 'Request failed')
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export const registerRequest = (user) =>
  request('/register', {
    method: 'POST',
    body: JSON.stringify(user),
  })

export const loginRequest = (credentials) =>
  request('/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  })

export const fetchBootstrap = (authSession) => request('/bootstrap', {}, authSession)

export const updateProfileRequest = (profile, authSession) =>
  request('/profile', {
    method: 'PUT',
    body: JSON.stringify(profile),
  }, authSession)

export const updateSettingsRequest = (settings, authSession) =>
  request('/settings', {
    method: 'PUT',
    body: JSON.stringify(settings),
  }, authSession)

export const createTransactionRequest = (transaction, authSession) =>
  request('/transactions', {
    method: 'POST',
    body: JSON.stringify(transaction),
  }, authSession)

export const updateTransactionRequest = (transaction, authSession) =>
  request(`/transactions/${transaction.id}`, {
    method: 'PUT',
    body: JSON.stringify(transaction),
  }, authSession)

export const deleteTransactionRequest = (id, authSession) =>
  request(`/transactions/${id}`, {
    method: 'DELETE',
  }, authSession)
