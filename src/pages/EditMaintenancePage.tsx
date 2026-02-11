import { useNavigate, useParams } from 'react-router-dom'
import MaintenanceForm from '@/components/maintenance/MaintenanceForm'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { useMaintenanceRecord, useUpdateMaintenanceRecord } from '@/hooks/useMaintenanceRecords'
import { useVehicles } from '@/hooks/useVehicles'
import { useMaintenanceTypes } from '@/hooks/useMaintenanceTypes'
import { LABELS } from '@/lib/constants'
import { type UpdateMaintenanceRecordInput } from '@/types/maintenance'

export default function EditMaintenancePage() {
  const navigate = useNavigate()
  const { id: vehicleId, maintenanceId: mId } = useParams<{ id: string; maintenanceId: string }>()
  const { data: record, isLoading: recordLoading } = useMaintenanceRecord(mId || '')
  const { data: vehiclesData } = useVehicles()
  const { data: maintenanceTypes } = useMaintenanceTypes()
  const updateMaintenance = useUpdateMaintenanceRecord()

  const vehicles = vehiclesData?.vehicles || []
  const types = maintenanceTypes || []

  if (recordLoading) return <LoadingSpinner />
  if (!record) return <div className="text-red-600">Bakım kaydı bulunamadı</div>

  const handleSubmit = async (data: unknown) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await updateMaintenance.mutateAsync({ id: mId || '', ...(data as any) })
    navigate(`/vehicles/${vehicleId}`)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
        >
          ← {LABELS.BACK}
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {LABELS.EDIT_MAINTENANCE}
        </h1>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
        {types.length === 0 ? (
          <LoadingSpinner />
        ) : (
          <MaintenanceForm
            record={record}
            vehicles={vehicles}
            maintenanceTypes={types}
            isLoading={updateMaintenance.isPending}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </div>
  )
}
