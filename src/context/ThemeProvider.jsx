import { useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext.js'

function getStoredTheme() {
  const storedTheme = window.localStorage.getItem('blog-theme')
  return storedTheme === 'light' ? 'light' : 'dark'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getStoredTheme)

  useEffect(() => {
    window.localStorage.setItem('blog-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
