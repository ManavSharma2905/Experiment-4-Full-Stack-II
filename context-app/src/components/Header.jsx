import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

export default function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <header style={{ background: theme === 'light' ? '#fff' : '#333', color: theme === 'light' ? '#000' : '#fff' }}>
      <h1>Context App</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </header>
  )
}
