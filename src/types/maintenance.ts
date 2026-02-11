import type { Vehicle } from './vehicle'

// Maintenance Type entity
export interface MaintenanceType {
  id: string
  name: string
  description: string | null
  color: string
  interval_type: 'km' | 'time' | 'both' | 'none'
  interval_km: number | null
  interval_months: number | null
  is_system: boolean
  created_at: string
}

// Maintenance Record entity
export interface MaintenanceRecord {
  id: string
  vehicle_id: string
  maintenance_type_id: string
  date: string
  mileage: number
  cost: number | null
  service_provider: string | null
  invoice_number: string | null
  notes: string | null
  created_at: string
  updated_at: string

  // Populated relations
  vehicle?: Vehicle
  maintenance_type?: MaintenanceType
}

// Maintenance Schedule entity
export interface MaintenanceSchedule {
  id: string
  vehicle_id: string
  maintenance_type_id: string
  last_maintenance_date: string | null
  last_maintenance_mileage: number | null
  next_due_date: string | null
  next_due_mileage: number | null
  created_at: string
  updated_at: string

  // Populated relations
  vehicle?: Vehicle
  maintenance_type?: MaintenanceType
}

// Input types for Maintenance Record
export interface CreateMaintenanceRecordInput {
  vehicle_id: string
  maintenance_type_id: string
  date: string
  mileage: number
  cost?: number
  service_provider?: string
  invoice_number?: string
  notes?: string
}

export interface UpdateMaintenanceRecordInput extends Partial<CreateMaintenanceRecordInput> {
  id: string
}

// Input types for Maintenance Type
export interface CreateMaintenanceTypeInput {
  name: string
  description?: string
  color?: string
  interval_type: 'km' | 'time' | 'both' | 'none'
  interval_km?: number
  interval_months?: number
}

export interface UpdateMaintenanceTypeInput extends Partial<CreateMaintenanceTypeInput> {
  id: string
}

// Filter types
export interface MaintenanceFilters {
  vehicleId?: string
  maintenanceTypeId?: string
  dateFrom?: string
  dateTo?: string
  minCost?: number
  maxCost?: number
}

// Sort types
export interface MaintenanceSortOptions {
  field: 'date' | 'mileage' | 'cost' | 'created_at'
  direction: 'asc' | 'desc'
}

// Response types
export interface MaintenanceListResponse {
  records: MaintenanceRecord[]
  total: number
}
