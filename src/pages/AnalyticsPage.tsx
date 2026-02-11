import LoadingSpinner from '@/components/common/LoadingSpinner'
import EmptyState from '@/components/common/EmptyState'
import { useCostByMonth, useCostByType } from '@/hooks/useMaintenanceRecords'
import { MonthlyCostChart, CostByTypeChart } from '@/components/analytics/CostChart'
import MaintenanceStats from '@/components/analytics/MaintenanceStats'
import { BarChart3, PieChart } from 'lucide-react'

export default function AnalyticsPage() {
  const { data: costByMonth, isLoading: costByMonthLoading } = useCostByMonth()
  const { data: costByType, isLoading: costByTypeLoading } = useCostByType()

  if (costByMonthLoading || costByTypeLoading) return <LoadingSpinner />

  const hasCostData = costByMonth && costByMonth.length > 0
  const hasCostByType = costByType && costByType.length > 0

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analiz</h1>

      {!hasCostData && !hasCostByType ? (
        <EmptyState
          icon={BarChart3}
          title="Veri Bulunamadı"
          description="Analiz görmek için bakım kaydı eklemelisiniz"
        />
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {hasCostData ? (
              <MonthlyCostChart data={costByMonth} title="Aylık Maliyet Trendi" />
            ) : (
              <EmptyState icon={BarChart3} title="Maliyet Trendi" description="Henüz veri yok" />
            )}

            {hasCostByType ? (
              <CostByTypeChart data={costByType} title="Bakım Türüne Göre Dağılım" />
            ) : (
              <EmptyState icon={PieChart} title="Bakım Dağılımı" description="Henüz veri yok" />
            )}
          </div>

          {hasCostByType && (
            <MaintenanceStats data={costByType} title="Bakım Türü İstatistikleri" />
          )}
        </>
      )}
    </div>
  )
}
