import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { vehicleService } from '@/services/vehicleService'
import type { Vehicle, CreateVehicleInput, UpdateVehicleInput, VehicleFilters, VehicleSortOptions } from '@/types/vehicle'

// Query keys factory
export const vehicleKeys = {
  all: ['vehicles'] as const,
  lists: () => [...vehicleKeys.all, 'list'] as const,
  list: (filters?: VehicleFilters, sort?: VehicleSortOptions, page?: number, pageSize?: number) =>
    [...vehicleKeys.lists(), { filters, sort, page, pageSize }] as const,
  details: () => [...vehicleKeys.all, 'detail'] as const,
  detail: (id: string) => [...vehicleKeys.details(), id] as const,
  active: () => [...vehicleKeys.all, 'active'] as const,
}

// Get vehicles list with filters, sort, and pagination
export function useVehicles(
  filters?: VehicleFilters,
  sort?: VehicleSortOptions,
  page: number = 1,
  pageSize: number = 50
) {
  return useQuery({
    queryKey: vehicleKeys.list(filters, sort, page, pageSize),
    queryFn: () => vehicleService.getVehicles(filters, sort, page, pageSize),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  })
}

// Get single vehicle
export function useVehicle(id: string) {
  return useQuery({
    queryKey: vehicleKeys.detail(id),
    queryFn: () => vehicleService.getVehicle(id),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled: !!id,
  })
}

// Get all active vehicles
export function useActiveVehicles() {
  return useQuery({
    queryKey: vehicleKeys.active(),
    queryFn: () => vehicleService.getActiveVehicles(),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Create vehicle mutation
export function useCreateVehicle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateVehicleInput) => vehicleService.createVehicle(input),
    onSuccess: (data) => {
      // Invalidate lists to refetch
      queryClient.invalidateQueries({ queryKey: vehicleKeys.lists() })
      queryClient.invalidateQueries({ queryKey: vehicleKeys.active() })
      // Set the detail query
      queryClient.setQueryData(vehicleKeys.detail(data.id), data)
    },
  })
}

// Update vehicle mutation
export function useUpdateVehicle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: UpdateVehicleInput) => vehicleService.updateVehicle(input),
    onSuccess: (data) => {
      // Update detail query
      queryClient.setQueryData(vehicleKeys.detail(data.id), data)
      // Invalidate lists to refetch
      queryClient.invalidateQueries({ queryKey: vehicleKeys.lists() })
      queryClient.invalidateQueries({ queryKey: vehicleKeys.active() })
    },
  })
}

// Delete vehicle mutation
export function useDeleteVehicle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => vehicleService.deleteVehicle(id),
    onSuccess: (_, id) => {
      // Remove from detail query
      queryClient.removeQueries({ queryKey: vehicleKeys.detail(id) })
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: vehicleKeys.lists() })
      queryClient.invalidateQueries({ queryKey: vehicleKeys.active() })
    },
  })
}

// Restore vehicle mutation
export function useRestoreVehicle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => vehicleService.restoreVehicle(id),
    onSuccess: (data) => {
      // Update detail query
      queryClient.setQueryData(vehicleKeys.detail(data.id), data)
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: vehicleKeys.lists() })
      queryClient.invalidateQueries({ queryKey: vehicleKeys.active() })
    },
  })
}

// Update mileage mutation
export function useUpdateVehicleMileage() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, mileage }: { id: string; mileage: number }) =>
      vehicleService.updateMileage(id, mileage),
    onSuccess: (data) => {
      // Update detail query
      queryClient.setQueryData(vehicleKeys.detail(data.id), data)
      // Invalidate lists to refetch
      queryClient.invalidateQueries({ queryKey: vehicleKeys.lists() })
    },
  })
}

// Search vehicles
export function useSearchVehicles(query: string) {
  return useQuery({
    queryKey: [...vehicleKeys.lists(), { searchTerm: query }],
    queryFn: () => vehicleService.searchVehicles(query),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled: !!query,
  })
}
