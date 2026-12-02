import { Link, NavLink } from 'react-router'
import { useTheme } from '../context/useTheme.js'
import { useAuth } from '../context/useAuth.js'

function Header() {
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Adventures with Aidan! home">
        Adventures with Aidan!
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/blog">Blog</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        {user ? (
          <>
            <span className="nav-welcome">Hi, {user.username}</span>
            <button className="theme-toggle" type="button" onClick={logout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
      </nav>
    </header>
  )
}

export default Header
