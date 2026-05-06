import { useTheme } from "../contexts/ThemeContext"

export default function DarkModeToggle() {
  const { isDarkMode, toggleTheme } = useTheme()

  return (
    <button onClick={toggleTheme}>
      {isDarkMode ? "Light Mode" : "Dark Mode"}
    </button>
  )
}