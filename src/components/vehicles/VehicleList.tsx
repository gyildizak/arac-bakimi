import VehicleCard from './VehicleCard'
import VehicleListSkeleton from './VehicleListSkeleton'
import EmptyState from '@/components/common/EmptyState'
import { type Vehicle } from '@/types/vehicle'
import { Car } from 'lucide-react'

interface VehicleListProps {
  vehicles: Vehicle[]
  isLoading: boolean
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onVehicleClick?: (id: string) => void
}

export default function VehicleList({
  vehicles,
  isLoading,
  onEdit,
  onDelete,
  onVehicleClick,
}: VehicleListProps) {
  if (isLoading) {
    return <VehicleListSkeleton />
  }

  if (!vehicles || vehicles.length === 0) {
    return (
      <EmptyState
        icon={Car}
        title="Araç bulunamadı"
        description="Henüz hiç araç eklenmemiş. Yeni bir araç ekleyerek başlayın."
      />
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {vehicles.map((vehicle) => (
        <VehicleCard
          key={vehicle.id}
          vehicle={vehicle}
          onEdit={onEdit}
          onDelete={onDelete}
          onClick={onVehicleClick}
        />
      ))}
    </div>
  )
}
