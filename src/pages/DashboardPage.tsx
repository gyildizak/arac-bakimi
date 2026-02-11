import { useNavigate } from 'react-router-dom'
import { Car, AlertTriangle, Clock, TrendingDown } from 'lucide-react'
import StatCard from '@/components/common/StatCard'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import RecentMaintenanceFeed from '@/components/dashboard/RecentMaintenanceFeed'
import UpcomingMaintenanceAlerts from '@/components/dashboard/UpcomingMaintenanceAlerts'
import { useDashboardStats, useRecentMaintenanceRecords } from '@/hooks/useMaintenanceRecords'
import { useSchedulesDueWithinDays } from '@/hooks/useMaintenanceSchedules'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { data: stats, isLoading: statsLoading } = useDashboardStats()
  const { data: recentRecords, isLoading: recentLoading } = useRecentMaintenanceRecords(5)
  const { data: upcomingSchedules, isLoading: upcomingLoading } = useSchedulesDueWithinDays(7)

  const isLoading = statsLoading || recentLoading || upcomingLoading

  if (isLoading) return <LoadingSpinner />
  if (!stats) return <div className="text-red-600 dark:text-red-400">Veri bulunamadı</div>

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Gösterge Paneli</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Car}
          label="Toplam Araç"
          value={stats.totalVehicles}
          variant="default"
        />
        <StatCard
          icon={AlertTriangle}
          label="Gecikmiş Bakımlar"
          value={stats.overdueMaintenanceCount}
          variant="danger"
        />
        <StatCard
          icon={Clock}
          label="Yaklaşan Bakımlar (7 gün)"
          value={stats.upcomingMaintenanceCount}
          variant="warning"
        />
        <StatCard
          icon={TrendingDown}
          label="Bu Ay Maliyeti"
          value={`₺${(stats.totalCostThisMonth || 0).toLocaleString('tr-TR')}`}
          variant="success"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentMaintenanceFeed
          records={recentRecords || []}
          onViewAll={() => navigate('/vehicles')}
        />
        <UpcomingMaintenanceAlerts
          schedules={upcomingSchedules || []}
          onViewAll={() => navigate('/maintenance/calendar')}
        />
      </div>
    </div>
  )
}
