import { useState } from 'react'
import { AuthContext } from './AuthContext.js'

function getStoredUser() {
  const storedUser = window.localStorage.getItem('blog-user')
  if (!storedUser) return null

  try {
    const user = JSON.parse(storedUser)
    return typeof user.username === 'string' ? user : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser)

  function login(username) {
    const signedInUser = { username }
    window.localStorage.setItem('blog-user', JSON.stringify(signedInUser))
    setUser(signedInUser)
  }

  function logout() {
    window.localStorage.removeItem('blog-user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
