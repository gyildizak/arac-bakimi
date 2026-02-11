// Vehicle entity
export interface Vehicle {
  id: string
  license_plate: string
  make: string
  model: string
  year: number
  vin: string | null
  current_mileage: number
  purchase_date: string | null
  color: string | null
  notes: string | null
  avatar_url: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

// Input types
export interface CreateVehicleInput {
  license_plate: string
  make: string
  model: string
  year: number
  vin?: string
  current_mileage?: number
  purchase_date?: string
  color?: string
  notes?: string
  avatar_url?: string
  is_active?: boolean
}

export interface UpdateVehicleInput extends Partial<CreateVehicleInput> {
  id: string
}

// Filter types
export interface VehicleFilters {
  searchTerm?: string
  isActive?: boolean
  make?: string
  yearFrom?: number
  yearTo?: number
}

// Sort types
export interface VehicleSortOptions {
  field: 'license_plate' | 'make' | 'model' | 'year' | 'created_at'
  direction: 'asc' | 'desc'
}

// Response types
export interface VehicleListResponse {
  vehicles: Vehicle[]
  total: number
}
