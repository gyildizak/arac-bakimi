import { Edit2, Trash2, MapPin } from 'lucide-react'
import { type Vehicle } from '@/types/vehicle'
import { formatMileage } from '@/lib/utils'

interface VehicleCardProps {
  vehicle: Vehicle
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onClick?: (id: string) => void
}

export default function VehicleCard({ vehicle, onEdit, onDelete, onClick }: VehicleCardProps) {
  return (
    <div
      onClick={() => onClick?.(vehicle.id)}
      className={`bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {vehicle.make} {vehicle.model}
          </h3>
          <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400 mt-1">
            <MapPin className="w-4 h-4" />
            <span>{vehicle.license_plate}</span>
          </div>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onEdit(vehicle.id)
            }}
            className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            title="Düzenle"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete(vehicle.id)
            }}
            className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            title="Sil"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-600 dark:text-gray-400">Yıl</p>
          <p className="font-semibold text-gray-900 dark:text-white">{vehicle.year}</p>
        </div>
        <div>
          <p className="text-gray-600 dark:text-gray-400">Kilometre</p>
          <p className="font-semibold text-gray-900 dark:text-white">{formatMileage(vehicle.current_mileage)}</p>
        </div>
        {vehicle.color && (
          <div>
            <p className="text-gray-600 dark:text-gray-400">Renk</p>
            <p className="font-semibold text-gray-900 dark:text-white">{vehicle.color}</p>
          </div>
        )}
        {vehicle.purchase_date && (
          <div>
            <p className="text-gray-600 dark:text-gray-400">Alış Tarihi</p>
            <p className="font-semibold text-gray-900 dark:text-white">{new Date(vehicle.purchase_date).toLocaleDateString('tr-TR')}</p>
          </div>
        )}
      </div>

      {vehicle.notes && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{vehicle.notes}</p>
        </div>
      )}

      {!vehicle.is_active && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <span className="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-full">
            Arşivlenmiş
          </span>
        </div>
      )}
    </div>
  )
}
