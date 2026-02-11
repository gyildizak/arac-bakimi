import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { type MaintenanceRecord, type MaintenanceType } from '@/types/maintenance'
import VehicleSelector from '@/components/vehicles/VehicleSelector'
import { type Vehicle } from '@/types/vehicle'
import { LABELS } from '@/lib/constants'

const maintenanceSchema = z.object({
  vehicle_id: z.string().min(1, 'Araç seçimi gerekli'),
  maintenance_type_id: z.string().min(1, 'Bakım türü seçimi gerekli'),
  date: z.string().min(1, 'Tarih gerekli'),
  mileage: z.number().min(0, 'Kilometre 0 veya daha büyük olmalı'),
  cost: z.number().min(0, 'Maliyet 0 veya daha büyük olmalı').optional().nullable(),
  service_provider: z.string().max(100).optional(),
  invoice_number: z.string().max(50).optional(),
  notes: z.string().max(500).optional(),
})

type MaintenanceFormData = z.infer<typeof maintenanceSchema>

interface MaintenanceFormProps {
  record?: MaintenanceRecord
  vehicles: Vehicle[]
  maintenanceTypes: MaintenanceType[]
  isLoading?: boolean
  onSubmit: (data: MaintenanceFormData) => Promise<void>
}

export default function MaintenanceForm({
  record,
  vehicles,
  maintenanceTypes,
  isLoading = false,
  onSubmit,
}: MaintenanceFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<MaintenanceFormData>({
    resolver: zodResolver(maintenanceSchema),
    defaultValues: record
      ? {
          vehicle_id: record.vehicle_id,
          maintenance_type_id: record.maintenance_type_id,
          date: record.date.split('T')[0], // Extract date part only
          mileage: record.mileage,
          cost: record.cost || undefined,
          service_provider: record.service_provider || '',
          invoice_number: record.invoice_number || '',
          notes: record.notes || '',
        }
      : {
          vehicle_id: '',
          maintenance_type_id: '',
          date: new Date().toISOString().split('T')[0],
          mileage: 0,
          cost: undefined,
          service_provider: '',
          invoice_number: '',
          notes: '',
        },
  })

  const handleFormSubmit = async (data: MaintenanceFormData) => {
    await onSubmit(data)
  }

  const vehicleId = watch('vehicle_id')

  const inputClasses =
    'mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500'
  const errorClasses = 'mt-1 text-sm text-red-600 dark:text-red-400'

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Vehicle Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Araç</label>
        <VehicleSelector
          vehicles={vehicles}
          selectedId={vehicleId}
          onSelect={(id) => setValue('vehicle_id', id)}
          isLoading={isLoading}
        />
        {errors.vehicle_id && <p className={errorClasses}>{errors.vehicle_id.message}</p>}
      </div>

      {/* Maintenance Type Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Bakım Türü
        </label>
        <select
          {...register('maintenance_type_id')}
          className={inputClasses}
          disabled={isLoading || isSubmitting}
        >
          <option value="">Bakım türü seçin</option>
          {maintenanceTypes.map((type) => (
            <option key={type.id} value={type.id}>
              {type.name}
            </option>
          ))}
        </select>
        {errors.maintenance_type_id && (
          <p className={errorClasses}>{errors.maintenance_type_id.message}</p>
        )}
      </div>

      {/* Date and Mileage */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Tarih</label>
          <input
            type="date"
            {...register('date')}
            className={inputClasses}
            disabled={isLoading || isSubmitting}
          />
          {errors.date && <p className={errorClasses}>{errors.date.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Kilometre
          </label>
          <input
            type="number"
            {...register('mileage', { valueAsNumber: true })}
            placeholder="0"
            className={inputClasses}
            disabled={isLoading || isSubmitting}
          />
          {errors.mileage && <p className={errorClasses}>{errors.mileage.message}</p>}
        </div>
      </div>

      {/* Cost and Service Provider */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Maliyet (₺)
          </label>
          <input
            type="number"
            {...register('cost', { valueAsNumber: true })}
            placeholder="0"
            step="0.01"
            className={inputClasses}
            disabled={isLoading || isSubmitting}
          />
          {errors.cost && <p className={errorClasses}>{errors.cost.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Servis Adı
          </label>
          <input
            type="text"
            {...register('service_provider')}
            placeholder="Servis adı (isteğe bağlı)"
            className={inputClasses}
            disabled={isLoading || isSubmitting}
          />
          {errors.service_provider && (
            <p className={errorClasses}>{errors.service_provider.message}</p>
          )}
        </div>
      </div>

      {/* Invoice Number and Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Fatura Numarası
        </label>
        <input
          type="text"
          {...register('invoice_number')}
          placeholder="Fatura numarası (isteğe bağlı)"
          className={inputClasses}
          disabled={isLoading || isSubmitting}
        />
        {errors.invoice_number && <p className={errorClasses}>{errors.invoice_number.message}</p>}
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Notlar</label>
        <textarea
          {...register('notes')}
          placeholder="Bakım hakkında notlar..."
          rows={4}
          className={inputClasses}
          disabled={isLoading || isSubmitting}
        />
        {errors.notes && <p className={errorClasses}>{errors.notes.message}</p>}
      </div>

      {/* Submit Button */}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={isLoading || isSubmitting}
          className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Kaydediliyor...' : record ? 'Güncelle' : 'Bakım Ekle'}
        </button>
      </div>
    </form>
  )
}
