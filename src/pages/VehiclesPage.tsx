import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import VehicleList from '@/components/vehicles/VehicleList'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import { useVehicles, useDeleteVehicle } from '@/hooks/useVehicles'
import { LABELS } from '@/lib/constants'

export default function VehiclesPage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const { data, isLoading } = useVehicles()
  const deleteVehicle = useDeleteVehicle()

  // Filter vehicles by search query
  const filteredVehicles =
    data?.vehicles?.filter((vehicle) => {
      const query = searchQuery.toLowerCase()
      return (
        vehicle.make.toLowerCase().includes(query) ||
        vehicle.model.toLowerCase().includes(query) ||
        vehicle.license_plate.toLowerCase().includes(query)
      )
    }) || []

  const handleDelete = async () => {
    if (!deleteId) return
    await deleteVehicle.mutateAsync(deleteId)
    setDeleteId(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{LABELS.VEHICLES}</h1>
        <button
          onClick={() => navigate('/vehicles/new')}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>{LABELS.ADD_VEHICLE}</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400 dark:text-gray-500" />
        <input
          type="text"
          placeholder={`${LABELS.SEARCH} marka, model, plaka...`}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Vehicle List */}
      <VehicleList
        vehicles={filteredVehicles}
        isLoading={isLoading}
        onEdit={(id) => navigate(`/vehicles/${id}/edit`)}
        onDelete={setDeleteId}
        onVehicleClick={(id) => navigate(`/vehicles/${id}`)}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deleteId}
        title={LABELS.DELETE_VEHICLE}
        description={LABELS.CONFIRM_DELETE_VEHICLE}
        isDangerous
        isLoading={deleteVehicle.isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
