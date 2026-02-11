import { Trash2, Edit2, Calendar, Wrench } from 'lucide-react'
import { type MaintenanceRecord } from '@/types/maintenance'
import { formatCurrency, formatMileage, formatDateShort } from '@/lib/utils'

interface MaintenanceCardProps {
  record: MaintenanceRecord
  vehicleName?: string
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

export default function MaintenanceCard({
  record,
  vehicleName,
  onEdit,
  onDelete,
}: MaintenanceCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white text-base">
            {record.maintenance_type?.name || 'Bakım'}
          </h3>
          {vehicleName && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{vehicleName}</p>
          )}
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

      <div className="grid grid-cols-2 gap-3 text-sm mb-3">
        <div>
          <p className="text-gray-600 dark:text-gray-400 flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>Tarih</span>
          </p>
          <p className="font-semibold text-gray-900 dark:text-white">
            {formatDateShort(record.date)}
          </p>
        </div>
        <div>
          <p className="text-gray-600 dark:text-gray-400 flex items-center space-x-1">
            <Wrench className="w-4 h-4" />
            <span>KM</span>
          </p>
          <p className="font-semibold text-gray-900 dark:text-white">
            {formatMileage(record.mileage)}
          </p>
        </div>
      </div>

      {record.cost && (
        <div className="mb-3 pb-3 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">Maliyet</p>
          <p className="font-semibold text-gray-900 dark:text-white">
            {formatCurrency(record.cost)}
          </p>
        </div>
      )}

      {(record.service_provider || record.invoice_number) && (
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded p-2 text-xs space-y-1">
          {record.service_provider && (
            <p>
              <span className="text-gray-600 dark:text-gray-400">Servis:</span>{' '}
              <span className="text-gray-900 dark:text-white">{record.service_provider}</span>
            </p>
          )}
          {record.invoice_number && (
            <p>
              <span className="text-gray-600 dark:text-gray-400">Fatura:</span>{' '}
              <span className="text-gray-900 dark:text-white">{record.invoice_number}</span>
            </p>
          )}
        </div>
      )}

      {record.notes && (
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">{record.notes}</p>
        </div>
      )}
    </div>
  )
}
