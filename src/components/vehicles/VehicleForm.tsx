import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { type Vehicle, type CreateVehicleInput, type UpdateVehicleInput } from '@/types/vehicle'
import { LABELS } from '@/lib/constants'

const vehicleSchema = z.object({
  license_plate: z.string().min(1, 'Plaka gerekli').max(20),
  make: z.string().min(1, 'Marka gerekli'),
  model: z.string().min(1, 'Model gerekli'),
  year: z.number().min(1900).max(new Date().getFullYear() + 1),
  vin: z.string().max(17).optional(),
  color: z.string().max(50).optional(),
  purchase_date: z.string().optional(),
  notes: z.string().max(1000).optional(),
})

type VehicleFormData = z.infer<typeof vehicleSchema>

interface VehicleFormProps {
  vehicle?: Vehicle
  isLoading?: boolean
  onSubmit: (data: CreateVehicleInput | UpdateVehicleInput) => Promise<void>
}

export default function VehicleForm({ vehicle, isLoading = false, onSubmit }: VehicleFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VehicleFormData>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: vehicle
      ? {
          license_plate: vehicle.license_plate,
          make: vehicle.make,
          model: vehicle.model,
          year: vehicle.year,
          vin: vehicle.vin || '',
          color: vehicle.color || '',
          purchase_date: vehicle.purchase_date || '',
          notes: vehicle.notes || '',
        }
      : {},
  })

  const handleFormSubmit = async (data: VehicleFormData) => {
    await onSubmit(data)
  }

  const inputClasses =
    'mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500'
  const errorClasses = 'mt-1 text-sm text-red-600 dark:text-red-400'

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* License Plate */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{LABELS.LICENSE_PLATE}</label>
        <input
          type="text"
          {...register('license_plate')}
          placeholder="34 ABC 1234"
          className={inputClasses}
          disabled={isLoading || isSubmitting}
        />
        {errors.license_plate && <p className={errorClasses}>{errors.license_plate.message}</p>}
      </div>

      {/* Make and Model */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{LABELS.MAKE}</label>
          <input
            type="text"
            {...register('make')}
            placeholder="Toyota"
            className={inputClasses}
            disabled={isLoading || isSubmitting}
          />
          {errors.make && <p className={errorClasses}>{errors.make.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{LABELS.MODEL}</label>
          <input
            type="text"
            {...register('model')}
            placeholder="Corolla"
            className={inputClasses}
            disabled={isLoading || isSubmitting}
          />
          {errors.model && <p className={errorClasses}>{errors.model.message}</p>}
        </div>
      </div>

      {/* Year */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{LABELS.YEAR}</label>
        <input
          type="number"
          {...register('year', { valueAsNumber: true })}
          placeholder={new Date().getFullYear().toString()}
          className={inputClasses}
          disabled={isLoading || isSubmitting}
        />
        {errors.year && <p className={errorClasses}>{errors.year.message}</p>}
      </div>

      {/* VIN and Color */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{LABELS.VIN}</label>
          <input
            type="text"
            {...register('vin')}
            placeholder="Şasi Numarası (isteğe bağlı)"
            className={inputClasses}
            disabled={isLoading || isSubmitting}
          />
          {errors.vin && <p className={errorClasses}>{errors.vin.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Renk</label>
          <input
            type="text"
            {...register('color')}
            placeholder="Beyaz"
            className={inputClasses}
            disabled={isLoading || isSubmitting}
          />
          {errors.color && <p className={errorClasses}>{errors.color.message}</p>}
        </div>
      </div>

      {/* Purchase Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{LABELS.PURCHASE_DATE}</label>
        <input
          type="date"
          {...register('purchase_date')}
          className={inputClasses}
          disabled={isLoading || isSubmitting}
        />
        {errors.purchase_date && <p className={errorClasses}>{errors.purchase_date.message}</p>}
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{LABELS.NOTES}</label>
        <textarea
          {...register('notes')}
          placeholder="Araç hakkında notlar..."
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
          {isSubmitting ? 'Kaydediliyor...' : vehicle ? 'Güncelle' : 'Araç Ekle'}
        </button>
      </div>
    </form>
  )
}
