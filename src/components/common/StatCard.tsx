import { type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: string | number
  description?: string
  variant?: 'default' | 'success' | 'warning' | 'danger'
  trend?: {
    value: number
    direction: 'up' | 'down'
  }
}

export default function StatCard({
  icon: Icon,
  label,
  value,
  description,
  variant = 'default',
  trend,
}: StatCardProps) {
  const variantClasses = {
    default: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
    success: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
    warning: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400',
    danger: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400',
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
          {description && <p className="mt-1 text-xs text-gray-500 dark:text-gray-500">{description}</p>}
          {trend && (
            <p className={cn(
              'mt-2 text-sm font-medium',
              trend.direction === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            )}>
              {trend.direction === 'up' ? '↑' : '↓'} {Math.abs(trend.value)}%
            </p>
          )}
        </div>
        <div className={cn('p-3 rounded-lg', variantClasses[variant])}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  )
}
