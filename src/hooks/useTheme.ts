import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Theme = 'light' | 'dark' | 'system'

interface ThemeState {
  theme: Theme
  setTheme: (theme: Theme) => void
  isDark: boolean
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'system' as Theme,
      isDark: false,

      setTheme: (theme: Theme) => {
        set({ theme })

        // Update DOM
        const root = document.documentElement
        let isDark = theme === 'dark'

        if (theme === 'system') {
          isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        }

        if (isDark) {
          root.classList.add('dark')
        } else {
          root.classList.remove('dark')
        }

        set({ isDark })
      },
    }),
    {
      name: 'theme-storage',
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Apply theme on hydration
          const root = document.documentElement
          let isDark = state.theme === 'dark'

          if (state.theme === 'system') {
            isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
          }

          if (isDark) {
            root.classList.add('dark')
          } else {
            root.classList.remove('dark')
          }

          state.isDark = isDark
        }
      },
    }
  )
)

// Hook for React components
export function useTheme() {
  const { theme, setTheme, isDark } = useThemeStore()

  const toggleTheme = () => {
    const themes: Theme[] = ['light', 'dark', 'system']
    const currentIndex = themes.indexOf(theme)
    const nextTheme = themes[(currentIndex + 1) % themes.length]
    setTheme(nextTheme)
  }

  return {
    theme,
    setTheme,
    isDark,
    toggleTheme,
  }
}
