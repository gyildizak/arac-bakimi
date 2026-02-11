import MaintenanceCard from './MaintenanceCard'
import MaintenanceListSkeleton from './MaintenanceListSkeleton'
import EmptyState from '@/components/common/EmptyState'
import { type MaintenanceRecord } from '@/types/maintenance'
import { type Vehicle } from '@/types/vehicle'
import { Wrench } from 'lucide-react'

interface MaintenanceListProps {
  records: MaintenanceRecord[]
  vehicles: Record<string, Vehicle>
  isLoading: boolean
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

export default function MaintenanceList({
  records,
  vehicles,
  isLoading,
  onEdit,
  onDelete,
}: MaintenanceListProps) {
  if (isLoading) {
    return <MaintenanceListSkeleton />
  }

  if (!records || records.length === 0) {
    return (
      <EmptyState
        icon={Wrench}
        title="Bakım kaydı bulunamadı"
        description="Henüz hiç bakım kaydı eklenmemiş. Yeni bir bakım kaydı ekleyerek başlayın."
      />
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {records.map((record) => (
        <MaintenanceCard
          key={record.id}
          record={record}
          vehicleName={vehicles[record.vehicle_id]?.license_plate}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
