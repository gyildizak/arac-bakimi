import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { maintenanceService } from '@/services/maintenanceService'
import type {
  CreateMaintenanceRecordInput,
  UpdateMaintenanceRecordInput,
  MaintenanceFilters,
  MaintenanceSortOptions,
} from '@/types/maintenance'
import type { DashboardStats, CostByMonth, CostByType } from '@/types/analytics'

// Query keys factory
export const maintenanceKeys = {
  all: ['maintenance'] as const,
  lists: () => [...maintenanceKeys.all, 'list'] as const,
  list: (filters?: MaintenanceFilters, sort?: MaintenanceSortOptions, page?: number, pageSize?: number) =>
    [...maintenanceKeys.lists(), { filters, sort, page, pageSize }] as const,
  details: () => [...maintenanceKeys.all, 'detail'] as const,
  detail: (id: string) => [...maintenanceKeys.details(), id] as const,
  history: (vehicleId: string) => [...maintenanceKeys.all, 'history', vehicleId] as const,
  upcoming: () => [...maintenanceKeys.all, 'upcoming'] as const,
  upcomingByVehicle: (vehicleId: string) => [...maintenanceKeys.upcoming(), vehicleId] as const,
  overdue: () => [...maintenanceKeys.all, 'overdue'] as const,
  overdueByVehicle: (vehicleId: string) => [...maintenanceKeys.overdue(), vehicleId] as const,
  stats: () => [...maintenanceKeys.all, 'stats'] as const,
  costByMonth: () => [...maintenanceKeys.all, 'costByMonth'] as const,
  costByType: () => [...maintenanceKeys.all, 'costByType'] as const,
}

// Get maintenance records
export function useMaintenanceRecords(
  filters?: MaintenanceFilters,
  sort?: MaintenanceSortOptions,
  page: number = 1,
  pageSize: number = 50
) {
  return useQuery({
    queryKey: maintenanceKeys.list(filters, sort, page, pageSize),
    queryFn: () => maintenanceService.getMaintenanceRecords(filters, sort, page, pageSize),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Get single maintenance record
export function useMaintenanceRecord(id: string) {
  return useQuery({
    queryKey: maintenanceKeys.detail(id),
    queryFn: () => maintenanceService.getMaintenanceRecord(id),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled: !!id,
  })
}

// Get vehicle maintenance history
export function useVehicleMaintenanceHistory(vehicleId: string) {
  return useQuery({
    queryKey: maintenanceKeys.history(vehicleId),
    queryFn: () => maintenanceService.getVehicleMaintenanceHistory(vehicleId),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled: !!vehicleId,
  })
}

// Get upcoming maintenance
export function useUpcomingMaintenance(vehicleId?: string) {
  return useQuery({
    queryKey: vehicleId ? maintenanceKeys.upcomingByVehicle(vehicleId) : maintenanceKeys.upcoming(),
    queryFn: () => maintenanceService.getUpcomingMaintenance(vehicleId),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Get overdue maintenance
export function useOverdueMaintenance(vehicleId?: string) {
  return useQuery({
    queryKey: vehicleId ? maintenanceKeys.overdueByVehicle(vehicleId) : maintenanceKeys.overdue(),
    queryFn: () => maintenanceService.getOverdueMaintenance(vehicleId),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Get dashboard stats
export function useDashboardStats() {
  return useQuery<DashboardStats>({
    queryKey: maintenanceKeys.stats(),
    queryFn: () => maintenanceService.getDashboardStats(),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Get cost by month
export function useCostByMonth(dateFrom?: string, dateTo?: string) {
  return useQuery<CostByMonth[]>({
    queryKey: [...maintenanceKeys.costByMonth(), { dateFrom, dateTo }],
    queryFn: () => maintenanceService.getCostByMonth(dateFrom, dateTo),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Get cost by type
export function useCostByType() {
  return useQuery<CostByType[]>({
    queryKey: maintenanceKeys.costByType(),
    queryFn: () => maintenanceService.getCostByType(),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Get recent maintenance records
export function useRecentMaintenanceRecords(limit: number = 5) {
  return useQuery({
    queryKey: [...maintenanceKeys.lists(), 'recent', limit],
    queryFn: () =>
      maintenanceService.getMaintenanceRecords(undefined, { field: 'date', direction: 'desc' }, 1, limit).then((res) => res.records),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Create maintenance record mutation
export function useCreateMaintenanceRecord() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateMaintenanceRecordInput) => maintenanceService.createMaintenanceRecord(input),
    onSuccess: (data) => {
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.lists() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.history(data.vehicle_id) })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.upcoming() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.overdue() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.stats() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.costByMonth() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.costByType() })
      // Set detail query
      queryClient.setQueryData(maintenanceKeys.detail(data.id), data)
    },
  })
}

// Update maintenance record mutation
export function useUpdateMaintenanceRecord() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: UpdateMaintenanceRecordInput) => maintenanceService.updateMaintenanceRecord(input),
    onSuccess: (data) => {
      // Update detail query
      queryClient.setQueryData(maintenanceKeys.detail(data.id), data)
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.lists() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.history(data.vehicle_id) })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.upcoming() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.overdue() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.stats() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.costByMonth() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.costByType() })
    },
  })
}

// Delete maintenance record mutation
export function useDeleteMaintenanceRecord() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => maintenanceService.deleteMaintenanceRecord(id),
    onSuccess: (_, id) => {
      // Remove from detail query
      queryClient.removeQueries({ queryKey: maintenanceKeys.detail(id) })
      // Invalidate lists (this will handle all lists including history)
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.lists() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.all })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.upcoming() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.overdue() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.stats() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.costByMonth() })
      queryClient.invalidateQueries({ queryKey: maintenanceKeys.costByType() })
    },
  })
}
