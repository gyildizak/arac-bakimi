import { type ReactNode } from 'react'
import { useThemeStore } from '@/hooks/useTheme'

interface ThemeProviderProps {
  children: ReactNode
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const { theme } = useThemeStore()

  return <div className={theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : ''}>{children}</div>
}
