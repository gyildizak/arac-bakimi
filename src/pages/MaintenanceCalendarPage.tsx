import LoadingSpinner from '@/components/common/LoadingSpinner'
import MaintenanceCalendarView from '@/components/maintenance/MaintenanceCalendar'
import { useSchedulesDueWithinDays, useOverdueSchedules, useScheduledMaintenance } from '@/hooks/useMaintenanceSchedules'

export default function MaintenanceCalendarPage() {
  const { data: overdue, isLoading: overdueLoading } = useOverdueSchedules()
  const { data: dueSoon, isLoading: dueSoonLoading } = useSchedulesDueWithinDays(7)
  const { data: scheduled, isLoading: scheduledLoading } = useScheduledMaintenance()

  const isLoading = overdueLoading || dueSoonLoading || scheduledLoading

  if (isLoading) return <LoadingSpinner />

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Bakım Takvimi</h1>
      <MaintenanceCalendarView overdue={overdue} dueSoon={dueSoon} scheduled={scheduled} />
    </div>
  )
}
