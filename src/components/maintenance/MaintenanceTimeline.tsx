import { type MaintenanceRecord } from '@/types/maintenance'
import { formatDateShort, formatCurrency, formatMileage } from '@/lib/utils'
import { Trash2, Edit2 } from 'lucide-react'

interface MaintenanceTimelineProps {
  records: MaintenanceRecord[]
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

export default function MaintenanceTimeline({
  records,
  onEdit,
  onDelete,
}: MaintenanceTimelineProps) {
  // Sort by date descending (newest first)
  const sortedRecords = [...records].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  if (sortedRecords.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-400">Bakım kaydı yok</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {sortedRecords.map((record, index) => (
        <div key={record.id} className="relative">
          {/* Timeline line */}
          {index < sortedRecords.length - 1 && (
            <div className="absolute left-5 top-12 w-0.5 h-12 bg-gray-200 dark:bg-gray-700" />
          )}

          {/* Timeline item */}
          <div className="flex gap-4">
            {/* Timeline dot */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-semibold">
                {index + 1}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 pb-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {record.maintenance_type?.name || 'Bakım'}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {formatDateShort(record.date)}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => onEdit(record.id)}
                    className="p-1.5 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    title="Düzenle"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(record.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    title="Sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-sm mb-3">
                <div>
                  <p className="text-gray-600 dark:text-gray-400">KM</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {formatMileage(record.mileage)}
                  </p>
                </div>
                {record.cost && (
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Maliyet</p>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(record.cost)}
                    </p>
                  </div>
                )}
                {record.service_provider && (
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Servis</p>
                    <p className="font-semibold text-gray-900 dark:text-white text-xs truncate">
                      {record.service_provider}
                    </p>
                  </div>
                )}
              </div>

              {record.notes && (
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded p-2 text-xs text-gray-600 dark:text-gray-400">
                  {record.notes}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
