import React, { createContext, useState, useEffect, ReactNode } from 'react'

export interface ThemeContextType {
  isDark: boolean
  toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

interface ThemeProviderProps {
  children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Initialize theme on mount
  useEffect(() => {
    // Check localStorage first
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      const dark = savedTheme === 'dark'
      setIsDark(dark)
      applyTheme(dark)
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setIsDark(prefersDark)
      applyTheme(prefersDark)
    }
    setMounted(true)
  }, [])

  const applyTheme = (dark: boolean) => {
    const html = document.documentElement
    if (dark) {
      html.classList.add('dark-mode')
    } else {
      html.classList.remove('dark-mode')
    }
  }

  const toggleTheme = () => {
    setIsDark((prev) => {
      const newDark = !prev
      applyTheme(newDark)
      localStorage.setItem('theme', newDark ? 'dark' : 'light')
      return newDark
    })
  }

  // Prevent rendering until theme is loaded (avoid flash)
  if (!mounted) {
    return <>{children}</> // Could show a splash screen here if needed
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
