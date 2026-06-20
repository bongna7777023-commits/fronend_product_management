export function useAuth() {
  const setAuth = (token, user) => {
    localStorage.setItem('auth_token', token)
    localStorage.setItem('auth_user', JSON.stringify(user))
  }

  const clearAuth = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
  }

  const getUser = () => {
    const raw = localStorage.getItem('auth_user')
    return raw ? JSON.parse(raw) : null
  }

  const isAuthenticated = () => Boolean(localStorage.getItem('auth_token'))

  return { setAuth, clearAuth, getUser, isAuthenticated }
}
