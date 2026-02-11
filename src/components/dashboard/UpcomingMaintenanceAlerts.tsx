import { type MaintenanceSchedule } from '@/types/maintenance'
import { formatDateShort, formatMileage, getDaysUntilDue } from '@/lib/utils'
import { AlertTriangle, Clock } from 'lucide-react'

interface UpcomingMaintenanceAlertsProps {
  schedules: MaintenanceSchedule[]
  onViewAll?: () => void
}

export default function UpcomingMaintenanceAlerts({ schedules, onViewAll }: UpcomingMaintenanceAlertsProps) {
  if (!schedules || schedules.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Yaklaşan Bakımlar</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">Yaklaşan bakım bulunmuyor</p>
      </div>
    )
  }

  // Filter only schedules with next due dates
  const upcomingSchedules = schedules.filter((s) => s.next_due_date)

  if (upcomingSchedules.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Yaklaşan Bakımlar</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">Yaklaşan bakım bulunmuyor</p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Yaklaşan Bakımlar (7 gün)</h2>
        {onViewAll && (
          <button
            onClick={onViewAll}
            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium"
          >
            Takvimi Gör →
          </button>
        )}
      </div>

      <div className="space-y-2">
        {upcomingSchedules.slice(0, 5).map((schedule) => {
          const daysUntil = getDaysUntilDue(schedule.next_due_date || '')
          const isOverdue = daysUntil < 0
          const isDueSoon = daysUntil <= 7 && daysUntil >= 0

          return (
            <div
              key={schedule.id}
              className={`flex items-start gap-3 p-3 rounded-lg ${
                isOverdue
                  ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/50'
                  : isDueSoon
                    ? 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900/50'
                    : 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50'
              }`}
            >
              {isOverdue ? (
                <AlertTriangle className={`w-5 h-5 flex-shrink-0 text-red-600 dark:text-red-400 mt-0.5`} />
              ) : (
                <Clock className={`w-5 h-5 flex-shrink-0 ${isDueSoon ? 'text-yellow-600 dark:text-yellow-400' : 'text-blue-600 dark:text-blue-400'} mt-0.5`} />
              )}
              <div className="flex-1">
                <p className={`font-medium ${isOverdue ? 'text-red-900 dark:text-red-100' : isDueSoon ? 'text-yellow-900 dark:text-yellow-100' : 'text-blue-900 dark:text-blue-100'}`}>
                  {schedule.maintenance_type?.name || 'Bakım'}
                </p>
                <p className={`text-xs mt-1 ${isOverdue ? 'text-red-700 dark:text-red-200' : isDueSoon ? 'text-yellow-700 dark:text-yellow-200' : 'text-blue-700 dark:text-blue-200'}`}>
                  {schedule.vehicle?.make} {schedule.vehicle?.model}
                </p>
                <div className="flex gap-2 mt-1 text-xs">
                  {schedule.next_due_date && (
                    <span className={isOverdue ? 'text-red-700 dark:text-red-200' : isDueSoon ? 'text-yellow-700 dark:text-yellow-200' : 'text-blue-700 dark:text-blue-200'}>
                      {isOverdue ? `${Math.abs(daysUntil)} gün gecikmiş` : `${daysUntil} gün kaldı`}
                    </span>
                  )}
                  {schedule.next_due_mileage && (
                    <span className={isOverdue ? 'text-red-700 dark:text-red-200' : isDueSoon ? 'text-yellow-700 dark:text-yellow-200' : 'text-blue-700 dark:text-blue-200'}>
                      {formatMileage(schedule.next_due_mileage)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
