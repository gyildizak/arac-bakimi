import { useNavigate, useParams } from 'react-router-dom'
import VehicleForm from '@/components/vehicles/VehicleForm'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { useVehicle, useUpdateVehicle } from '@/hooks/useVehicles'
import { LABELS } from '@/lib/constants'
import { type CreateVehicleInput, type UpdateVehicleInput } from '@/types/vehicle'

export default function EditVehiclePage() {
  const navigate = useNavigate()
  const { id: vehicleId } = useParams()
  const { data: vehicle, isLoading } = useVehicle(vehicleId || '')
  const updateVehicle = useUpdateVehicle()

  if (isLoading) return <LoadingSpinner />
  if (!vehicle) return <div className="text-red-600">Araç bulunamadı</div>

  const handleSubmit = async (formData: CreateVehicleInput | UpdateVehicleInput) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await updateVehicle.mutateAsync({ id: vehicle.id, ...formData } as any)
    navigate(`/vehicles/${vehicle.id}`)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
        >
          ← {LABELS.BACK}
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{LABELS.EDIT_VEHICLE}</h1>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
        <VehicleForm
          vehicle={vehicle}
          isLoading={updateVehicle.isPending}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  )
}
