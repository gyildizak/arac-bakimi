// Dashboard statistics
export interface DashboardStats {
  totalVehicles: number
  activeVehicles: number
  upcomingMaintenanceCount: number
  overdueMaintenanceCount: number
  totalCostThisMonth: number
  totalCostThisYear: number
  totalMaintenanceRecords: number
}

// Cost analytics
export interface CostByMonth {
  month: string
  cost: number
}

export interface CostByType {
  type: string
  cost: number
  count: number
}

export interface MaintenanceFrequency {
  vehicleName: string
  count: number
}

// Analytics response
export interface AnalyticsData {
  stats: DashboardStats
  costByMonth: CostByMonth[]
  costByType: CostByType[]
  maintenanceFrequency: MaintenanceFrequency[]
}
