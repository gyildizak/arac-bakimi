import { type MaintenanceRecord } from '@/types/maintenance'
import { formatDateShort, formatCurrency, formatMileage } from '@/lib/utils'
import { ChevronRight } from 'lucide-react'

interface RecentMaintenanceFeedProps {
  records: MaintenanceRecord[]
  onViewAll?: () => void
}

export default function RecentMaintenanceFeed({ records, onViewAll }: RecentMaintenanceFeedProps) {
  if (!records || records.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Son Bakımlar</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">Henüz bakım kaydı yok</p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Son Bakımlar</h2>
        {onViewAll && (
          <button
            onClick={onViewAll}
            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium flex items-center gap-1"
          >
            Tümünü Gör
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="space-y-3">
        {records.map((record) => (
          <div
            key={record.id}
            className="flex items-start justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <div className="flex-1">
              <h3 className="font-medium text-gray-900 dark:text-white">
                {record.maintenance_type?.name || 'Bakım'}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {record.vehicle?.make} {record.vehicle?.model}
              </p>
              <div className="flex gap-4 mt-2 text-xs text-gray-600 dark:text-gray-400">
                <span>{formatDateShort(record.date)}</span>
                <span>{formatMileage(record.mileage)}</span>
                {record.cost && <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(record.cost)}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
