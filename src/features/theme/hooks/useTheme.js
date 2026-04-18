import { useState, useEffect } from "react"
import { STORAGE_KEYS } from "@/lib/constants"
import { applyTheme } from "@/lib/theme"

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.THEME)
    return stored || "light"
  })

  useEffect(() => {
    applyTheme(theme)
    localStorage.setItem(STORAGE_KEYS.THEME, theme)
  }, [theme])

  function toggleTheme() {
    setTheme(prev => (prev === "light" ? "dark" : "light"))
  }

  return { theme, toggleTheme }
}
