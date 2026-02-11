import { useNavigate } from 'react-router-dom'
import VehicleForm from '@/components/vehicles/VehicleForm'
import { useCreateVehicle } from '@/hooks/useVehicles'
import { LABELS } from '@/lib/constants'
import { type CreateVehicleInput, type UpdateVehicleInput } from '@/types/vehicle'

export default function AddVehiclePage() {
  const navigate = useNavigate()
  const createVehicle = useCreateVehicle()

  const handleSubmit = async (data: CreateVehicleInput | UpdateVehicleInput) => {
    await createVehicle.mutateAsync(data as CreateVehicleInput)
    navigate('/vehicles')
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
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{LABELS.ADD_VEHICLE}</h1>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
        <VehicleForm isLoading={createVehicle.isPending} onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
