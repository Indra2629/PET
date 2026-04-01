import { useEffect } from 'react'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import { useLocalStorage } from './hooks/useLocalStorage'
import { loginRequest, registerRequest } from './utils/api'
import { DEFAULT_PROFILE, STORAGE_KEYS } from './utils/constants'

function App() {
  const [darkMode, setDarkMode] = useLocalStorage(STORAGE_KEYS.theme, true)
  const [isAuthenticated, setIsAuthenticated] = useLocalStorage(STORAGE_KEYS.auth, false)
  const [, setProfile] = useLocalStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  const [authUser, setAuthUser] = useLocalStorage(STORAGE_KEYS.authUser, null)
  const [authToken, setAuthToken] = useLocalStorage(STORAGE_KEYS.authToken, '')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  if (!isAuthenticated || !authToken || !authUser?.email) {
    return (
      <LoginPage
        onAuthenticate={async ({ mode, fullName, email, password }) => {
          const authResponse =
            mode === 'register'
              ? await registerRequest({ fullName, email, password })
              : await loginRequest({ email, password })

          setProfile(authResponse.user)
          setAuthUser({
            id: authResponse.user.id,
            email: authResponse.user.email,
            fullName: authResponse.user.fullName,
            membership: authResponse.user.membership,
          })
          setAuthToken(authResponse.token)
          setIsAuthenticated(true)
        }}
      />
    )
  }

  return (
    <DashboardPage
      darkMode={darkMode}
      onToggleDarkMode={() => setDarkMode((currentValue) => !currentValue)}
      authUser={{
        token: authToken,
        ...authUser,
      }}
      onLogout={() => {
        setIsAuthenticated(false)
        setAuthToken('')
        setAuthUser(null)
        setProfile(DEFAULT_PROFILE)
      }}
    />
  )
}

export default App
