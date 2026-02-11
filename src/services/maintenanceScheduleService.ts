import { supabase } from '@/lib/supabase'
import type { MaintenanceSchedule } from '@/types/maintenance'

export const maintenanceScheduleService = {
  // Get all schedules for a vehicle
  async getVehicleSchedules(vehicleId: string): Promise<MaintenanceSchedule[]> {
    try {
      const { data, error } = await supabase
        .from('maintenance_schedules')
        .select(
          `
          *,
          vehicle:vehicles(*),
          maintenance_type:maintenance_types(*)
        `
        )
        .eq('vehicle_id', vehicleId)
        .order('maintenance_type.name', { ascending: true })

      if (error) throw error

      return data as MaintenanceSchedule[]
    } catch (error) {
      console.error('Error fetching vehicle schedules:', error)
      throw error
    }
  },

  // Get schedule for specific vehicle and maintenance type
  async getSchedule(vehicleId: string, maintenanceTypeId: string): Promise<MaintenanceSchedule | null> {
    try {
      const { data, error } = await supabase
        .from('maintenance_schedules')
        .select(
          `
          *,
          vehicle:vehicles(*),
          maintenance_type:maintenance_types(*)
        `
        )
        .eq('vehicle_id', vehicleId)
        .eq('maintenance_type_id', maintenanceTypeId)
        .single()

      if (error && error.code !== 'PGRST116') throw error

      return (data as MaintenanceSchedule) || null
    } catch (error) {
      console.error('Error fetching schedule:', error)
      throw error
    }
  },

  // Get overdue schedules
  async getOverdueSchedules(vehicleId?: string): Promise<MaintenanceSchedule[]> {
    try {
      const today = new Date().toISOString().split('T')[0]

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
        .lt('next_due_date', today)
        .order('next_due_date', { ascending: true })

      if (vehicleId) {
        query = query.eq('vehicle_id', vehicleId)
      }

      const { data, error } = await query

      if (error) throw error

      return data as MaintenanceSchedule[]
    } catch (error) {
      console.error('Error fetching overdue schedules:', error)
      throw error
    }
  },

  // Get schedules due within days
  async getSchedulesDueWithinDays(days: number = 7, vehicleId?: string): Promise<MaintenanceSchedule[]> {
    try {
      const today = new Date().toISOString().split('T')[0]
      const futureDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0]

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
        .gte('next_due_date', today)
        .lte('next_due_date', futureDate)
        .order('next_due_date', { ascending: true })

      if (vehicleId) {
        query = query.eq('vehicle_id', vehicleId)
      }

      const { data, error } = await query

      if (error) throw error

      return data as MaintenanceSchedule[]
    } catch (error) {
      console.error('Error fetching schedules due within days:', error)
      throw error
    }
  },

  // Get scheduled (future) maintenance
  async getScheduledMaintenance(vehicleId?: string): Promise<MaintenanceSchedule[]> {
    try {
      const today = new Date().toISOString().split('T')[0]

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
        .gt('next_due_date', today)
        .order('next_due_date', { ascending: true })

      if (vehicleId) {
        query = query.eq('vehicle_id', vehicleId)
      }

      const { data, error } = await query

      if (error) throw error

      return data as MaintenanceSchedule[]
    } catch (error) {
      console.error('Error fetching scheduled maintenance:', error)
      throw error
    }
  },

  // Update schedule manually
  async updateSchedule(
    vehicleId: string,
    maintenanceTypeId: string,
    nextDueDate?: string | null,
    nextDueMileage?: number | null
  ): Promise<MaintenanceSchedule> {
    try {
      const { data, error } = await supabase
        .from('maintenance_schedules')
        .update({
          next_due_date: nextDueDate,
          next_due_mileage: nextDueMileage,
        })
        .eq('vehicle_id', vehicleId)
        .eq('maintenance_type_id', maintenanceTypeId)
        .select(
          `
          *,
          vehicle:vehicles(*),
          maintenance_type:maintenance_types(*)
        `
        )
        .single()

      if (error) throw error
      if (!data) throw new Error('Failed to update schedule')

      return data as MaintenanceSchedule
    } catch (error) {
      console.error('Error updating schedule:', error)
      throw error
    }
  },

  // Clear next due (mark as completed)
  async clearNextDue(vehicleId: string, maintenanceTypeId: string): Promise<MaintenanceSchedule> {
    try {
      const { data, error } = await supabase
        .from('maintenance_schedules')
        .update({
          next_due_date: null,
          next_due_mileage: null,
        })
        .eq('vehicle_id', vehicleId)
        .eq('maintenance_type_id', maintenanceTypeId)
        .select(
          `
          *,
          vehicle:vehicles(*),
          maintenance_type:maintenance_types(*)
        `
        )
        .single()

      if (error) throw error
      if (!data) throw new Error('Failed to clear next due')

      return data as MaintenanceSchedule
    } catch (error) {
      console.error('Error clearing next due:', error)
      throw error
    }
  },
}
