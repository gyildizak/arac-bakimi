import { supabase } from '@/lib/supabase'
import type { Vehicle, CreateVehicleInput, UpdateVehicleInput, VehicleFilters, VehicleSortOptions, VehicleListResponse } from '@/types/vehicle'

export const vehicleService = {
  // Get vehicles with filters, sort, and pagination
  async getVehicles(
    filters?: VehicleFilters,
    sort?: VehicleSortOptions,
    page: number = 1,
    pageSize: number = 50
  ): Promise<VehicleListResponse> {
    try {
      let query = supabase.from('vehicles').select('*', { count: 'exact' })

      // Apply filters
      if (filters?.isActive !== undefined) {
        query = query.eq('is_active', filters.isActive)
      }

      if (filters?.searchTerm) {
        query = query.ilike('search_vector', `%${filters.searchTerm}%`)
      }

      if (filters?.make) {
        query = query.ilike('make', `%${filters.make}%`)
      }

      if (filters?.yearFrom) {
        query = query.gte('year', filters.yearFrom)
      }

      if (filters?.yearTo) {
        query = query.lte('year', filters.yearTo)
      }

      // Apply sorting
      if (sort) {
        query = query.order(sort.field, { ascending: sort.direction === 'asc' })
      } else {
        query = query.order('created_at', { ascending: false })
      }

      // Apply pagination
      const offset = (page - 1) * pageSize
      query = query.range(offset, offset + pageSize - 1)

      const { data, error, count } = await query

      if (error) throw error

      return {
        vehicles: data as Vehicle[],
        total: count || 0,
      }
    } catch (error) {
      console.error('Error fetching vehicles:', error)
      throw error
    }
  },

  // Get single vehicle
  async getVehicle(id: string): Promise<Vehicle> {
    try {
      const { data, error } = await supabase.from('vehicles').select('*').eq('id', id).single()

      if (error) throw error
      if (!data) throw new Error('Vehicle not found')

      return data as Vehicle
    } catch (error) {
      console.error('Error fetching vehicle:', error)
      throw error
    }
  },

  // Create vehicle
  async createVehicle(input: CreateVehicleInput): Promise<Vehicle> {
    try {
      const { data, error } = await supabase
        .from('vehicles')
        .insert([input])
        .select()
        .single()

      if (error) throw error
      if (!data) throw new Error('Failed to create vehicle')

      return data as Vehicle
    } catch (error) {
      console.error('Error creating vehicle:', error)
      throw error
    }
  },

  // Update vehicle
  async updateVehicle(input: UpdateVehicleInput): Promise<Vehicle> {
    try {
      const { id, ...updateData } = input

      const { data, error } = await supabase
        .from('vehicles')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      if (!data) throw new Error('Failed to update vehicle')

      return data as Vehicle
    } catch (error) {
      console.error('Error updating vehicle:', error)
      throw error
    }
  },

  // Delete vehicle (soft delete - set is_active to false)
  async deleteVehicle(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('vehicles')
        .update({ is_active: false })
        .eq('id', id)

      if (error) throw error
    } catch (error) {
      console.error('Error deleting vehicle:', error)
      throw error
    }
  },

  // Restore vehicle
  async restoreVehicle(id: string): Promise<Vehicle> {
    try {
      const { data, error } = await supabase
        .from('vehicles')
        .update({ is_active: true })
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      if (!data) throw new Error('Failed to restore vehicle')

      return data as Vehicle
    } catch (error) {
      console.error('Error restoring vehicle:', error)
      throw error
    }
  },

  // Update mileage
  async updateMileage(id: string, mileage: number): Promise<Vehicle> {
    try {
      const { data, error } = await supabase
        .from('vehicles')
        .update({ current_mileage: mileage })
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      if (!data) throw new Error('Failed to update mileage')

      return data as Vehicle
    } catch (error) {
      console.error('Error updating mileage:', error)
      throw error
    }
  },

  // Search vehicles
  async searchVehicles(query: string, pageSize: number = 50): Promise<VehicleListResponse> {
    return this.getVehicles({ searchTerm: query }, undefined, 1, pageSize)
  },

  // Get all active vehicles
  async getActiveVehicles(): Promise<Vehicle[]> {
    try {
      const { data, error } = await supabase
        .from('vehicles')
        .select('*')
        .eq('is_active', true)
        .order('license_plate', { ascending: true })

      if (error) throw error

      return data as Vehicle[]
    } catch (error) {
      console.error('Error fetching active vehicles:', error)
      throw error
    }
  },
}
