import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { maintenanceTypeService } from '@/services/maintenanceTypeService'
import type { MaintenanceType, CreateMaintenanceTypeInput, UpdateMaintenanceTypeInput } from '@/types/maintenance'

// Query keys factory
export const maintenanceTypeKeys = {
  all: ['maintenance_types'] as const,
  lists: () => [...maintenanceTypeKeys.all, 'list'] as const,
  system: () => [...maintenanceTypeKeys.all, 'system'] as const,
  custom: () => [...maintenanceTypeKeys.all, 'custom'] as const,
  details: () => [...maintenanceTypeKeys.all, 'detail'] as const,
  detail: (id: string) => [...maintenanceTypeKeys.details(), id] as const,
}

// Get all maintenance types
export function useMaintenanceTypes() {
  return useQuery<MaintenanceType[]>({
    queryKey: maintenanceTypeKeys.lists(),
    queryFn: () => maintenanceTypeService.getMaintenanceTypes(),
    staleTime: 10 * 60 * 1000, // 10 minutes (less frequently changing)
    gcTime: 30 * 60 * 1000, // 30 minutes
  })
}

// Get system maintenance types
export function useSystemMaintenanceTypes() {
  return useQuery<MaintenanceType[]>({
    queryKey: maintenanceTypeKeys.system(),
    queryFn: () => maintenanceTypeService.getSystemMaintenanceTypes(),
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  })
}

// Get custom maintenance types
export function useCustomMaintenanceTypes() {
  return useQuery<MaintenanceType[]>({
    queryKey: maintenanceTypeKeys.custom(),
    queryFn: () => maintenanceTypeService.getCustomMaintenanceTypes(),
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  })
}

// Get single maintenance type
export function useMaintenanceType(id: string) {
  return useQuery<MaintenanceType>({
    queryKey: maintenanceTypeKeys.detail(id),
    queryFn: () => maintenanceTypeService.getMaintenanceType(id),
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    enabled: !!id,
  })
}

// Create maintenance type mutation
export function useCreateMaintenanceType() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateMaintenanceTypeInput) => maintenanceTypeService.createMaintenanceType(input),
    onSuccess: (data) => {
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: maintenanceTypeKeys.lists() })
      queryClient.invalidateQueries({ queryKey: maintenanceTypeKeys.custom() })
      // Set detail query
      queryClient.setQueryData(maintenanceTypeKeys.detail(data.id), data)
    },
  })
}

// Update maintenance type mutation
export function useUpdateMaintenanceType() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: UpdateMaintenanceTypeInput) => maintenanceTypeService.updateMaintenanceType(input),
    onSuccess: (data) => {
      // Update detail query
      queryClient.setQueryData(maintenanceTypeKeys.detail(data.id), data)
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: maintenanceTypeKeys.lists() })
      queryClient.invalidateQueries({ queryKey: maintenanceTypeKeys.custom() })
    },
  })
}

// Delete maintenance type mutation
export function useDeleteMaintenanceType() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => maintenanceTypeService.deleteMaintenanceType(id),
    onSuccess: (_, id) => {
      // Remove from detail query
      queryClient.removeQueries({ queryKey: maintenanceTypeKeys.detail(id) })
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: maintenanceTypeKeys.lists() })
      queryClient.invalidateQueries({ queryKey: maintenanceTypeKeys.custom() })
    },
  })
}
