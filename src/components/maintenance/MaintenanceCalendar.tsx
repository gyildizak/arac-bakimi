import { type MaintenanceSchedule } from '@/types/maintenance'
import { formatDateShort, formatMileage, getDaysUntilDue } from '@/lib/utils'
import { AlertTriangle, Clock, CheckCircle2 } from 'lucide-react'

interface MaintenanceCalendarProps {
  overdue?: MaintenanceSchedule[]
  dueSoon?: MaintenanceSchedule[]
  scheduled?: MaintenanceSchedule[]
}

export default function MaintenanceCalendarView({ overdue = [], dueSoon = [], scheduled = [] }: MaintenanceCalendarProps) {
  const renderScheduleList = (schedules: MaintenanceSchedule[], variant: 'overdue' | 'dueSoon' | 'scheduled') => {
    if (!schedules || schedules.length === 0) {
      return (
        <p className={`text-center py-6 ${variant === 'overdue' ? 'text-red-600 dark:text-red-300' : variant === 'dueSoon' ? 'text-yellow-600 dark:text-yellow-300' : 'text-green-600 dark:text-green-300'}`}>
          {variant === 'overdue' && 'Gecikmiş bakım bulunmuyor'}
          {variant === 'dueSoon' && 'Yaklaşan bakım bulunmuyor'}
          {variant === 'scheduled' && 'Planlanan bakım bulunmuyor'}
        </p>
      )
    }

    return (
      <div className="space-y-2">
        {schedules.map((schedule) => {
          const daysUntil = getDaysUntilDue(schedule.next_due_date || '')

          return (
            <div
              key={schedule.id}
              className={`flex items-start gap-3 p-3 rounded-lg ${
                variant === 'overdue'
                  ? 'bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700'
                  : variant === 'dueSoon'
                    ? 'bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700'
                    : 'bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700'
              }`}
            >
              {variant === 'overdue' && <AlertTriangle className="w-5 h-5 flex-shrink-0 text-red-600 dark:text-red-400 mt-0.5" />}
              {variant === 'dueSoon' && <Clock className="w-5 h-5 flex-shrink-0 text-yellow-600 dark:text-yellow-400 mt-0.5" />}
              {variant === 'scheduled' && <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-green-600 dark:text-green-400 mt-0.5" />}

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className={`font-semibold truncate ${variant === 'overdue' ? 'text-red-900 dark:text-red-100' : variant === 'dueSoon' ? 'text-yellow-900 dark:text-yellow-100' : 'text-green-900 dark:text-green-100'}`}>
                      {schedule.maintenance_type?.name || 'Bakım'}
                    </h3>
                    <p className={`text-sm mt-1 ${variant === 'overdue' ? 'text-red-800 dark:text-red-200' : variant === 'dueSoon' ? 'text-yellow-800 dark:text-yellow-200' : 'text-green-800 dark:text-green-200'}`}>
                      {schedule.vehicle?.make} {schedule.vehicle?.model} ({schedule.vehicle?.license_plate})
                    </p>
                  </div>
                </div>

                <div className={`flex flex-wrap gap-3 mt-2 text-xs ${variant === 'overdue' ? 'text-red-700 dark:text-red-300' : variant === 'dueSoon' ? 'text-yellow-700 dark:text-yellow-300' : 'text-green-700 dark:text-green-300'}`}>
                  {schedule.next_due_date && (
                    <span className="font-medium">
                      {variant === 'overdue' ? `${Math.abs(daysUntil)} gün gecikmiş` : `${daysUntil} gün kaldı`}
                    </span>
                  )}
                  {schedule.last_maintenance_date && (
                    <span>Son: {formatDateShort(schedule.last_maintenance_date)}</span>
                  )}
                  {schedule.next_due_date && (
                    <span>Sonraki: {formatDateShort(schedule.next_due_date)}</span>
                  )}
                  {schedule.next_due_mileage && (
                    <span>{formatMileage(schedule.next_due_mileage)}</span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Overdue */}
      <div className={`rounded-lg p-6 border-2 ${overdue.length > 0 ? 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700' : 'bg-gray-50 dark:bg-gray-900/20 border-gray-300 dark:border-gray-700'}`}>
        <h2 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${overdue.length > 0 ? 'text-red-900 dark:text-red-300' : 'text-gray-700 dark:text-gray-300'}`}>
          <AlertTriangle className="w-5 h-5" />
          Gecikmiş Bakımlar ({overdue.length})
        </h2>
        {renderScheduleList(overdue, 'overdue')}
      </div>

      {/* Due Soon */}
      <div className={`rounded-lg p-6 border-2 ${dueSoon.length > 0 ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700' : 'bg-gray-50 dark:bg-gray-900/20 border-gray-300 dark:border-gray-700'}`}>
        <h2 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${dueSoon.length > 0 ? 'text-yellow-900 dark:text-yellow-300' : 'text-gray-700 dark:text-gray-300'}`}>
          <Clock className="w-5 h-5" />
          Yaklaşan Bakımlar (7 gün) ({dueSoon.length})
        </h2>
        {renderScheduleList(dueSoon, 'dueSoon')}
      </div>

      {/* Scheduled */}
      <div className={`rounded-lg p-6 border-2 ${scheduled.length > 0 ? 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700' : 'bg-gray-50 dark:bg-gray-900/20 border-gray-300 dark:border-gray-700'}`}>
        <h2 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${scheduled.length > 0 ? 'text-green-900 dark:text-green-300' : 'text-gray-700 dark:text-gray-300'}`}>
          <CheckCircle2 className="w-5 h-5" />
          Planlanan Bakımlar ({scheduled.length})
        </h2>
        {renderScheduleList(scheduled, 'scheduled')}
      </div>
    </div>
  )
}
