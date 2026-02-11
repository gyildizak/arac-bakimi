import { NavLink } from 'react-router-dom'
import { BarChart3, Car, Calendar, TrendingUp } from 'lucide-react'
import { LABELS } from '@/lib/constants'
import { cn } from '@/lib/utils'

export default function Navigation() {
  const navItems = [
    {
      path: '/dashboard',
      label: LABELS.DASHBOARD,
      icon: BarChart3,
    },
    {
      path: '/vehicles',
      label: LABELS.VEHICLES,
      icon: Car,
    },
    {
      path: '/maintenance/calendar',
      label: LABELS.UPCOMING_MAINTENANCE,
      icon: Calendar,
    },
    {
      path: '/analytics',
      label: 'Analiz',
      icon: TrendingUp,
    },
  ]

  return (
    <nav className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          {navItems.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                cn(
                  'flex items-center space-x-2 px-1 py-4 border-b-2 font-medium text-sm transition-colors',
                  isActive ? 'border-blue-500 text-blue-600 dark:text-blue-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                )
              }
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
