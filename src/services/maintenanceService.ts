import { supabase } from '@/lib/supabase'
import type {
  MaintenanceRecord,
  MaintenanceSchedule,
  CreateMaintenanceRecordInput,
  UpdateMaintenanceRecordInput,
  MaintenanceFilters,
  MaintenanceSortOptions,
  MaintenanceListResponse,
} from '@/types/maintenance'
import type { DashboardStats, CostByMonth, CostByType } from '@/types/analytics'

export const maintenanceService = {
  // Get maintenance records with filters, sort, and pagination
  async getMaintenanceRecords(
    filters?: MaintenanceFilters,
    sort?: MaintenanceSortOptions,
    page: number = 1,
    pageSize: number = 50
  ): Promise<MaintenanceListResponse> {
    try {
      let query = supabase
        .from('maintenance_records')
        .select(
          `
          *,
          vehicle:vehicles(*),
          maintenance_type:maintenance_types(*)
        `,
          { count: 'exact' }
        )

      // Apply filters
      if (filters?.vehicleId) {
        query = query.eq('vehicle_id', filters.vehicleId)
      }

      if (filters?.maintenanceTypeId) {
        query = query.eq('maintenance_type_id', filters.maintenanceTypeId)
      }

      if (filters?.dateFrom) {
        query = query.gte('date', filters.dateFrom)
      }

      if (filters?.dateTo) {
        query = query.lte('date', filters.dateTo)
      }

      if (filters?.minCost !== undefined) {
        query = query.gte('cost', filters.minCost)
      }

      if (filters?.maxCost !== undefined) {
        query = query.lte('cost', filters.maxCost)
      }

      // Apply sorting
      if (sort) {
        query = query.order(sort.field, { ascending: sort.direction === 'asc' })
      } else {
        query = query.order('date', { ascending: false })
      }

      // Apply pagination
      const offset = (page - 1) * pageSize
      query = query.range(offset, offset + pageSize - 1)

      const { data, error, count } = await query

      if (error) throw error

      return {
        records: data as MaintenanceRecord[],
        total: count || 0,
      }
    } catch (error) {
      console.error('Error fetching maintenance records:', error)
      throw error
    }
  },

  // Get single maintenance record
  async getMaintenanceRecord(id: string): Promise<MaintenanceRecord> {
    try {
      const { data, error } = await supabase
        .from('maintenance_records')
        .select(
          `
          *,
          vehicle:vehicles(*),
          maintenance_type:maintenance_types(*)
        `
        )
        .eq('id', id)
        .single()

      if (error) throw error
      if (!data) throw new Error('Maintenance record not found')

      return data as MaintenanceRecord
    } catch (error) {
      console.error('Error fetching maintenance record:', error)
      throw error
    }
  },

  // Create maintenance record
  async createMaintenanceRecord(input: CreateMaintenanceRecordInput): Promise<MaintenanceRecord> {
    try {
      const { data, error } = await supabase
        .from('maintenance_records')
        .insert([input])
        .select(
          `
          *,
          vehicle:vehicles(*),
          maintenance_type:maintenance_types(*)
        `
        )
        .single()

      if (error) throw error
      if (!data) throw new Error('Failed to create maintenance record')

      return data as MaintenanceRecord
    } catch (error) {
      console.error('Error creating maintenance record:', error)
      throw error
    }
  },

  // Update maintenance record
  async updateMaintenanceRecord(input: UpdateMaintenanceRecordInput): Promise<MaintenanceRecord> {
    try {
      const { id, ...updateData } = input

      const { data, error } = await supabase
        .from('maintenance_records')
        .update(updateData)
        .eq('id', id)
        .select(
          `
          *,
          vehicle:vehicles(*),
          maintenance_type:maintenance_types(*)
        `
        )
        .single()

      if (error) throw error
      if (!data) throw new Error('Failed to update maintenance record')

      return data as MaintenanceRecord
    } catch (error) {
      console.error('Error updating maintenance record:', error)
      throw error
    }
  },

  // Delete maintenance record
  async deleteMaintenanceRecord(id: string): Promise<void> {
    try {
      const { error } = await supabase.from('maintenance_records').delete().eq('id', id)

      if (error) throw error
    } catch (error) {
      console.error('Error deleting maintenance record:', error)
      throw error
    }
  },

  // Get maintenance history for a vehicle
  async getVehicleMaintenanceHistory(vehicleId: string): Promise<MaintenanceRecord[]> {
    try {
      const { data, error } = await supabase
        .from('maintenance_records')
        .select(
          `
          *,
          vehicle:vehicles(*),
          maintenance_type:maintenance_types(*)
        `
        )
        .eq('vehicle_id', vehicleId)
        .order('date', { ascending: false })

      if (error) throw error

      return data as MaintenanceRecord[]
    } catch (error) {
      console.error('Error fetching vehicle maintenance history:', error)
      throw error
    }
  },

  // Get upcoming maintenance for vehicles
  async getUpcomingMaintenance(vehicleId?: string): Promise<MaintenanceSchedule[]> {
    try {
      let query = supabase
        .from('maintenance_schedules')
        .select(
          `
          *,
          vehicle:vehicles(*),
          maintenance_type:maintenance_types(*)
        `
        )
        .not('next_due_date', 'is', null)
        .gte('next_due_date', new Date().toISOString().split('T')[0])
        .order('next_due_date', { ascending: true })

      if (vehicleId) {
        query = query.eq('vehicle_id', vehicleId)
      }

      const { data, error } = await query

      if (error) throw error

      return data as MaintenanceSchedule[]
    } catch (error) {
      console.error('Error fetching upcoming maintenance:', error)
      throw error
    }
  },

  // Get overdue maintenance
  async getOverdueMaintenance(vehicleId?: string): Promise<MaintenanceSchedule[]> {
    try {
      let query = supabase
        .from('maintenance_schedules')
        .select(
          `
          *,
          vehicle:vehicles(*),
          maintenance_type:maintenance_types(*)
        `
        )
        .not('next_due_date', 'is', null)
        .lt('next_due_date', new Date().toISOString().split('T')[0])
        .order('next_due_date', { ascending: true })

      if (vehicleId) {
        query = query.eq('vehicle_id', vehicleId)
      }

      const { data, error } = await query

      if (error) throw error

      return data as MaintenanceSchedule[]
    } catch (error) {
      console.error('Error fetching overdue maintenance:', error)
      throw error
    }
  },

  // Get dashboard statistics
  async getDashboardStats(): Promise<DashboardStats> {
    try {
      // Total vehicles and active vehicles
      const { data: vehicles, error: vehiclesError } = await supabase
        .from('vehicles')
        .select('id, is_active')

      if (vehiclesError) throw vehiclesError

      const totalVehicles = vehicles?.length || 0
      const activeVehicles = vehicles?.filter((v) => v.is_active).length || 0

      // Upcoming maintenance (next 7 days)
      const today = new Date().toISOString().split('T')[0]
      const sevenDaysLater = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0]

      const { data: upcomingData, error: upcomingError } = await supabase
        .from('maintenance_schedules')
        .select('id')
        .not('next_due_date', 'is', null)
        .gte('next_due_date', today)
        .lte('next_due_date', sevenDaysLater)

      if (upcomingError) throw upcomingError

      const upcomingMaintenanceCount = upcomingData?.length || 0

      // Overdue maintenance
      const { data: overdueData, error: overdueError } = await supabase
        .from('maintenance_schedules')
        .select('id')
        .not('next_due_date', 'is', null)
        .lt('next_due_date', today)

      if (overdueError) throw overdueError

      const overdueMaintenanceCount = overdueData?.length || 0

      // Total cost this month
      const monthStart = new Date()
      monthStart.setDate(1)
      const monthStartStr = monthStart.toISOString().split('T')[0]

      const { data: thisMonthData, error: thisMonthError } = await supabase
        .from('maintenance_records')
        .select('cost')
        .gte('date', monthStartStr)

      if (thisMonthError) throw thisMonthError

      const totalCostThisMonth = thisMonthData?.reduce((sum, r) => sum + (r.cost || 0), 0) || 0

      // Total cost this year
      const yearStart = new Date().getFullYear().toString()

      const { data: thisYearData, error: thisYearError } = await supabase
        .from('maintenance_records')
        .select('cost, date')
        .gte('date', `${yearStart}-01-01`)

      if (thisYearError) throw thisYearError

      const totalCostThisYear = thisYearData?.reduce((sum, r) => sum + (r.cost || 0), 0) || 0

      // Total maintenance records
      const { data: allRecords, error: allRecordsError } = await supabase
        .from('maintenance_records')
        .select('id')

      if (allRecordsError) throw allRecordsError

      const totalMaintenanceRecords = allRecords?.length || 0

      return {
        totalVehicles,
        activeVehicles,
        upcomingMaintenanceCount,
        overdueMaintenanceCount,
        totalCostThisMonth,
        totalCostThisYear,
        totalMaintenanceRecords,
      }
    } catch (error) {
      console.error('Error fetching dashboard stats:', error)
      throw error
    }
  },

  // Get cost analytics by month
  async getCostByMonth(dateFrom?: string, dateTo?: string): Promise<CostByMonth[]> {
    try {
      let query = supabase.from('maintenance_records').select('date, cost')

      if (dateFrom) {
        query = query.gte('date', dateFrom)
      }

      if (dateTo) {
        query = query.lte('date', dateTo)
      }

      const { data, error } = await query

      if (error) throw error

      // Group by month
      const monthlyData: { [key: string]: number } = {}

      data?.forEach((record) => {
        const date = new Date(record.date)
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

        if (!monthlyData[monthKey]) {
          monthlyData[monthKey] = 0
        }

        monthlyData[monthKey] += record.cost || 0
      })

      // Convert to array and sort by month
      return Object.entries(monthlyData)
        .sort()
        .map(([month, cost]) => ({
          month,
          cost,
        }))
    } catch (error) {
      console.error('Error fetching cost by month:', error)
      throw error
    }
  },

  // Get cost by maintenance type
  async getCostByType(): Promise<CostByType[]> {
    try {
      const { data, error } = await supabase
        .from('maintenance_records')
        .select('cost, maintenance_type:maintenance_types(name)')

      if (error) throw error

      // Group by maintenance type
      const typeData: { [key: string]: { cost: number; count: number } } = {}

      data?.forEach((record) => {
        const typeName = (record.maintenance_type as any)?.name || 'Unknown'

        if (!typeData[typeName]) {
          typeData[typeName] = { cost: 0, count: 0 }
        }

        typeData[typeName].cost += record.cost || 0
        typeData[typeName].count += 1
      })

      // Convert to array
      return Object.entries(typeData).map(([type, data]) => ({
        type,
        cost: data.cost,
        count: data.count,
      }))
    } catch (error) {
      console.error('Error fetching cost by type:', error)
      throw error
    }
  },
}
