import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { maintenanceScheduleService } from '@/services/maintenanceScheduleService'
import type { MaintenanceSchedule } from '@/types/maintenance'

// Query keys factory
export const scheduleKeys = {
  all: ['maintenance_schedules'] as const,
  vehicle: (vehicleId: string) => [...scheduleKeys.all, 'vehicle', vehicleId] as const,
  schedule: (vehicleId: string, typeId: string) => [...scheduleKeys.all, vehicleId, typeId] as const,
  overdue: () => [...scheduleKeys.all, 'overdue'] as const,
  overdueByVehicle: (vehicleId: string) => [...scheduleKeys.overdue(), vehicleId] as const,
  dueSoon: (days?: number) => [...scheduleKeys.all, 'due-soon', days || 7] as const,
  dueSoonByVehicle: (vehicleId: string, days?: number) =>
    [...scheduleKeys.dueSoon(days), vehicleId] as const,
  scheduled: () => [...scheduleKeys.all, 'scheduled'] as const,
  scheduledByVehicle: (vehicleId: string) => [...scheduleKeys.scheduled(), vehicleId] as const,
}

// Get schedules for a vehicle
export function useVehicleSchedules(vehicleId: string) {
  return useQuery<MaintenanceSchedule[]>({
    queryKey: scheduleKeys.vehicle(vehicleId),
    queryFn: () => maintenanceScheduleService.getVehicleSchedules(vehicleId),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled: !!vehicleId,
  })
}

// Get specific schedule
export function useSchedule(vehicleId: string, maintenanceTypeId: string) {
  return useQuery<MaintenanceSchedule | null>({
    queryKey: scheduleKeys.schedule(vehicleId, maintenanceTypeId),
    queryFn: () => maintenanceScheduleService.getSchedule(vehicleId, maintenanceTypeId),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled: !!vehicleId && !!maintenanceTypeId,
  })
}

// Get overdue schedules
export function useOverdueSchedules(vehicleId?: string) {
  return useQuery<MaintenanceSchedule[]>({
    queryKey: vehicleId ? scheduleKeys.overdueByVehicle(vehicleId) : scheduleKeys.overdue(),
    queryFn: () => maintenanceScheduleService.getOverdueSchedules(vehicleId),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Get schedules due within days
export function useSchedulesDueWithinDays(days: number = 7, vehicleId?: string) {
  return useQuery<MaintenanceSchedule[]>({
    queryKey: vehicleId ? scheduleKeys.dueSoonByVehicle(vehicleId, days) : scheduleKeys.dueSoon(days),
    queryFn: () => maintenanceScheduleService.getSchedulesDueWithinDays(days, vehicleId),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Get scheduled (future) maintenance
export function useScheduledMaintenance(vehicleId?: string) {
  return useQuery<MaintenanceSchedule[]>({
    queryKey: vehicleId ? scheduleKeys.scheduledByVehicle(vehicleId) : scheduleKeys.scheduled(),
    queryFn: () => maintenanceScheduleService.getScheduledMaintenance(vehicleId),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Update schedule mutation
export function useUpdateSchedule() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      vehicleId,
      maintenanceTypeId,
      nextDueDate,
      nextDueMileage,
    }: {
      vehicleId: string
      maintenanceTypeId: string
      nextDueDate?: string | null
      nextDueMileage?: number | null
    }) => maintenanceScheduleService.updateSchedule(vehicleId, maintenanceTypeId, nextDueDate, nextDueMileage),
    onSuccess: (data) => {
      // Update schedule query
      queryClient.setQueryData(scheduleKeys.schedule(data.vehicle_id, data.maintenance_type_id), data)
      // Invalidate vehicle schedules
      queryClient.invalidateQueries({ queryKey: scheduleKeys.vehicle(data.vehicle_id) })
      // Invalidate status queries
      queryClient.invalidateQueries({ queryKey: scheduleKeys.overdue() })
      queryClient.invalidateQueries({ queryKey: scheduleKeys.dueSoon() })
      queryClient.invalidateQueries({ queryKey: scheduleKeys.scheduled() })
    },
  })
}

// Clear next due mutation
export function useClearNextDue() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ vehicleId, maintenanceTypeId }: { vehicleId: string; maintenanceTypeId: string }) =>
      maintenanceScheduleService.clearNextDue(vehicleId, maintenanceTypeId),
    onSuccess: (data) => {
      // Update schedule query
      queryClient.setQueryData(scheduleKeys.schedule(data.vehicle_id, data.maintenance_type_id), data)
      // Invalidate vehicle schedules
      queryClient.invalidateQueries({ queryKey: scheduleKeys.vehicle(data.vehicle_id) })
      // Invalidate status queries
      queryClient.invalidateQueries({ queryKey: scheduleKeys.overdue() })
      queryClient.invalidateQueries({ queryKey: scheduleKeys.dueSoon() })
      queryClient.invalidateQueries({ queryKey: scheduleKeys.scheduled() })
    },
  })
}
