import { Link, NavLink } from 'react-router'
import { useTheme } from '../context/useTheme.js'

function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="My Blog home">
        My Blog
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/posts/1">Individual Post</NavLink>
        <NavLink to="/contact">Contact</NavLink>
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
