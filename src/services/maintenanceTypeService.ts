import { supabase } from '@/lib/supabase'
import type { MaintenanceType, CreateMaintenanceTypeInput, UpdateMaintenanceTypeInput } from '@/types/maintenance'

export const maintenanceTypeService = {
  // Get all maintenance types
  async getMaintenanceTypes(): Promise<MaintenanceType[]> {
    try {
      const { data, error } = await supabase
        .from('maintenance_types')
        .select('*')
        .order('name', { ascending: true })

      if (error) throw error

      return data as MaintenanceType[]
    } catch (error) {
      console.error('Error fetching maintenance types:', error)
      throw error
    }
  },

  // Get single maintenance type
  async getMaintenanceType(id: string): Promise<MaintenanceType> {
    try {
      const { data, error } = await supabase
        .from('maintenance_types')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error
      if (!data) throw new Error('Maintenance type not found')

      return data as MaintenanceType
    } catch (error) {
      console.error('Error fetching maintenance type:', error)
      throw error
    }
  },

  // Create maintenance type
  async createMaintenanceType(input: CreateMaintenanceTypeInput): Promise<MaintenanceType> {
    try {
      const { data, error } = await supabase
        .from('maintenance_types')
        .insert([{ ...input, is_system: false }])
        .select()
        .single()

      if (error) throw error
      if (!data) throw new Error('Failed to create maintenance type')

      return data as MaintenanceType
    } catch (error) {
      console.error('Error creating maintenance type:', error)
      throw error
    }
  },

  // Update maintenance type
  async updateMaintenanceType(input: UpdateMaintenanceTypeInput): Promise<MaintenanceType> {
    try {
      const { id, ...updateData } = input

      const { data, error } = await supabase
        .from('maintenance_types')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      if (!data) throw new Error('Failed to update maintenance type')

      return data as MaintenanceType
    } catch (error) {
      console.error('Error updating maintenance type:', error)
      throw error
    }
  },

  // Delete maintenance type (only non-system types)
  async deleteMaintenanceType(id: string): Promise<void> {
    try {
      // Check if it's a system type
      const type = await this.getMaintenanceType(id)
      if (type.is_system) {
        throw new Error('Cannot delete system maintenance types')
      }

      const { error } = await supabase.from('maintenance_types').delete().eq('id', id)

      if (error) throw error
    } catch (error) {
      console.error('Error deleting maintenance type:', error)
      throw error
    }
  },

  // Get system maintenance types
  async getSystemMaintenanceTypes(): Promise<MaintenanceType[]> {
    try {
      const { data, error } = await supabase
        .from('maintenance_types')
        .select('*')
        .eq('is_system', true)
        .order('name', { ascending: true })

      if (error) throw error

      return data as MaintenanceType[]
    } catch (error) {
      console.error('Error fetching system maintenance types:', error)
      throw error
    }
  },

  // Get custom maintenance types
  async getCustomMaintenanceTypes(): Promise<MaintenanceType[]> {
    try {
      const { data, error } = await supabase
        .from('maintenance_types')
        .select('*')
        .eq('is_system', false)
        .order('name', { ascending: true })

      if (error) throw error

      return data as MaintenanceType[]
    } catch (error) {
      console.error('Error fetching custom maintenance types:', error)
      throw error
    }
  },
}
