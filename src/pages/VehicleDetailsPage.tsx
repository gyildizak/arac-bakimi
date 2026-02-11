import { useNavigate, useParams } from 'react-router-dom'
import { Edit2, Trash2, Plus } from 'lucide-react'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import MaintenanceTimeline from '@/components/maintenance/MaintenanceTimeline'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import { useVehicle, useDeleteVehicle } from '@/hooks/useVehicles'
import { useVehicleMaintenanceHistory, useDeleteMaintenanceRecord } from '@/hooks/useMaintenanceRecords'
import { LABELS } from '@/lib/constants'
import { formatMileage, formatDateShort } from '@/lib/utils'
import { useState } from 'react'

export default function VehicleDetailsPage() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [deleteVehicleId, setDeleteVehicleId] = useState<string | null>(null)
  const [deleteMaintenanceId, setDeleteMaintenanceId] = useState<string | null>(null)

  const { data: vehicle, isLoading: vehicleLoading } = useVehicle(id || '')
  const { data: maintenanceRecords, isLoading: maintenanceLoading } = useVehicleMaintenanceHistory(
    id || ''
  )
  const deleteVehicle = useDeleteVehicle()
  const deleteMaintenanceRecord = useDeleteMaintenanceRecord()

  if (vehicleLoading) return <LoadingSpinner />
  if (!vehicle) return <div className="text-red-600">Araç bulunamadı</div>

  const handleDeleteVehicle = async () => {
    if (!deleteVehicleId) return
    await deleteVehicle.mutateAsync(deleteVehicleId)
    navigate('/vehicles')
  }

  const handleDeleteMaintenance = async () => {
    if (!deleteMaintenanceId) return
    await deleteMaintenanceRecord.mutateAsync(deleteMaintenanceId)
    setDeleteMaintenanceId(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <button
              onClick={() => navigate(-1)}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              ← {LABELS.BACK}
            </button>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {vehicle.make} {vehicle.model}
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400 ml-10">{vehicle.license_plate}</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => navigate(`/vehicles/${vehicle.id}/edit`)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Edit2 className="w-5 h-5" />
            <span>{LABELS.EDIT}</span>
          </button>
          <button
            onClick={() => setDeleteVehicleId(vehicle.id)}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            <Trash2 className="w-5 h-5" />
            <span>{LABELS.DELETE}</span>
          </button>
        </div>
      </div>

      {/* Vehicle Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">{LABELS.YEAR}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{vehicle.year}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">{LABELS.CURRENT_MILEAGE}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatMileage(vehicle.current_mileage)}
          </p>
        </div>
        {vehicle.color && (
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Renk</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{vehicle.color}</p>
          </div>
        )}
        {vehicle.purchase_date && (
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">{LABELS.PURCHASE_DATE}</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {formatDateShort(vehicle.purchase_date)}
            </p>
          </div>
        )}
      </div>

      {vehicle.vin && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">{LABELS.VIN}</p>
          <p className="text-gray-900 dark:text-white font-mono">{vehicle.vin}</p>
        </div>
      )}

      {vehicle.notes && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{LABELS.NOTES}</p>
          <p className="text-gray-900 dark:text-white">{vehicle.notes}</p>
        </div>
      )}

      {/* Maintenance History */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {LABELS.MAINTENANCE_HISTORY}
          </h2>
          <button
            onClick={() => navigate(`/vehicles/${vehicle.id}/maintenance/new`)}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>{LABELS.ADD_MAINTENANCE}</span>
          </button>
        </div>

        {maintenanceLoading ? (
          <LoadingSpinner />
        ) : maintenanceRecords && maintenanceRecords.length > 0 ? (
          <MaintenanceTimeline
            records={maintenanceRecords}
            onEdit={(maintenanceId) =>
              navigate(`/vehicles/${vehicle.id}/maintenance/${maintenanceId}/edit`)
            }
            onDelete={setDeleteMaintenanceId}
          />
        ) : (
          <p className="text-center text-gray-600 dark:text-gray-400 py-8">
            Henüz bakım kaydı yok
          </p>
        )}
      </div>

      {/* Delete Vehicle Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteVehicleId}
        title={LABELS.DELETE_VEHICLE}
        description={LABELS.CONFIRM_DELETE_VEHICLE}
        isDangerous
        isLoading={deleteVehicle.isPending}
        onConfirm={handleDeleteVehicle}
        onCancel={() => setDeleteVehicleId(null)}
      />

      {/* Delete Maintenance Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteMaintenanceId}
        title={LABELS.DELETE_MAINTENANCE}
        description={LABELS.CONFIRM_DELETE_MAINTENANCE}
        isDangerous
        isLoading={deleteMaintenanceRecord.isPending}
        onConfirm={handleDeleteMaintenance}
        onCancel={() => setDeleteMaintenanceId(null)}
      />
    </div>
  )
}
