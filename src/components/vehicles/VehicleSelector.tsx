import { type Vehicle } from '@/types/vehicle'

interface VehicleSelectorProps {
  vehicles: Vehicle[]
  selectedId?: string
  onSelect: (vehicleId: string) => void
  isLoading?: boolean
  placeholder?: string
}

export default function VehicleSelector({
  vehicles,
  selectedId,
  onSelect,
  isLoading = false,
  placeholder = 'Araç seçin',
}: VehicleSelectorProps) {
  return (
    <select
      value={selectedId || ''}
      onChange={(e) => onSelect(e.target.value)}
      disabled={isLoading || vehicles.length === 0}
      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <option value="">{placeholder}</option>
      {vehicles.map((vehicle) => (
        <option key={vehicle.id} value={vehicle.id}>
          {vehicle.make} {vehicle.model} ({vehicle.license_plate})
        </option>
      ))}
    </select>
  )
}
