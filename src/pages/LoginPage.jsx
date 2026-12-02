import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../context/useAuth.js'

function LoginPage() {
  const { user, login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (user) {
    return <Navigate to="/blog" replace />
  }

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedUsername = username.trim()

    if (!trimmedUsername || !password.trim()) {
      setError('Enter both a username and password.')
      return
    }

    try {
      login(trimmedUsername)
      navigate(location.state?.from?.pathname || '/blog', { replace: true })
    } catch {
      setError('Your login could not be saved. Please check your browser settings.')
    }
  }

  return (
    <main className="main-content login-content">
      <section className="login-card">
        <p className="section-eyebrow">WELCOME BACK</p>
        <h1>Log in to Adventures with Aidan!</h1>
        <p className="login-description">
          Sign in to explore posts and join the conversation.
        </p>
        <form className="login-form" onSubmit={handleSubmit}>
          {error && <p className="form-error" role="alert">{error}</p>}
          <label htmlFor="login-username">Username</label>
          <input
            id="login-username"
            name="username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button className="submit-button" type="submit">Log in</button>
        </form>
        <p className="login-help">
          Demo login: use any username and password. Your username stays saved
          on this device.
        </p>
        <Link className="back-link" to="/">Back to home</Link>
      </section>
    </main>
  )
}

export default LoginPage
