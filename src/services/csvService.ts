import Papa from 'papaparse'
import type { Vehicle } from '@/types/vehicle'
import type { MaintenanceRecord } from '@/types/maintenance'

export const csvService = {
  // Export vehicles to CSV
  exportVehiclesToCSV(vehicles: Vehicle[]): void {
    const csv = Papa.unparse({
      fields: ['license_plate', 'make', 'model', 'year', 'vin', 'current_mileage', 'purchase_date', 'color', 'notes'],
      data: vehicles.map((v) => ({
        license_plate: v.license_plate,
        make: v.make,
        model: v.model,
        year: v.year,
        vin: v.vin || '',
        current_mileage: v.current_mileage,
        purchase_date: v.purchase_date || '',
        color: v.color || '',
        notes: v.notes || '',
      })),
    })

    downloadCSV(csv, `araclar_${new Date().toISOString().split('T')[0]}.csv`)
  },

  // Export maintenance records to CSV
  exportMaintenanceToCSV(records: MaintenanceRecord[]): void {
    const csv = Papa.unparse({
      fields: ['vehicle_id', 'maintenance_type_id', 'date', 'mileage', 'cost', 'service_provider', 'invoice_number', 'notes'],
      data: records.map((r) => ({
        vehicle_id: r.vehicle_id,
        maintenance_type_id: r.maintenance_type_id,
        date: r.date,
        mileage: r.mileage,
        cost: r.cost || '',
        service_provider: r.service_provider || '',
        invoice_number: r.invoice_number || '',
        notes: r.notes || '',
      })),
    })

    downloadCSV(csv, `bakimlar_${new Date().toISOString().split('T')[0]}.csv`)
  },

  // Import vehicles from CSV
  async importVehiclesFromCSV(file: File): Promise<{
    vehicles: any[]
    errors: Array<{ row: number; error: string }>
  }> {
    return new Promise((resolve) => {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const vehicles: any[] = []
          const errors: Array<{ row: number; error: string }> = []

          results.data.forEach((row: any, index: number) => {
            try {
              if (!row.license_plate || !row.make || !row.model || !row.year) {
                errors.push({
                  row: index + 2,
                  error: 'Plaka, Marka, Model ve Yıl zorunludur',
                })
                return
              }

              vehicles.push({
                license_plate: row.license_plate.trim(),
                make: row.make.trim(),
                model: row.model.trim(),
                year: parseInt(row.year),
                vin: row.vin?.trim() || null,
                current_mileage: parseInt(row.current_mileage) || 0,
                purchase_date: row.purchase_date?.trim() || null,
                color: row.color?.trim() || null,
                notes: row.notes?.trim() || null,
              })
            } catch (error) {
              errors.push({
                row: index + 2,
                error: `Veri hatası: ${(error as Error).message}`,
              })
            }
          })

          resolve({ vehicles, errors })
        },
        error: (error) => {
          resolve({
            vehicles: [],
            errors: [{ row: 0, error: `CSV hatası: ${error.message}` }],
          })
        },
      })
    })
  },

  // Import maintenance records from CSV
  async importMaintenanceFromCSV(file: File): Promise<{
    records: any[]
    errors: Array<{ row: number; error: string }>
  }> {
    return new Promise((resolve) => {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const records: any[] = []
          const errors: Array<{ row: number; error: string }> = []

          results.data.forEach((row: any, index: number) => {
            try {
              if (!row.vehicle_id || !row.maintenance_type_id || !row.date || !row.mileage) {
                errors.push({
                  row: index + 2,
                  error: 'Araç ID, Bakım Türü ID, Tarih ve Kilometre zorunludur',
                })
                return
              }

              records.push({
                vehicle_id: row.vehicle_id.trim(),
                maintenance_type_id: row.maintenance_type_id.trim(),
                date: row.date.trim(),
                mileage: parseInt(row.mileage),
                cost: row.cost ? parseFloat(row.cost) : null,
                service_provider: row.service_provider?.trim() || null,
                invoice_number: row.invoice_number?.trim() || null,
                notes: row.notes?.trim() || null,
              })
            } catch (error) {
              errors.push({
                row: index + 2,
                error: `Veri hatası: ${(error as Error).message}`,
              })
            }
          })

          resolve({ records, errors })
        },
        error: (error) => {
          resolve({
            records: [],
            errors: [{ row: 0, error: `CSV hatası: ${error.message}` }],
          })
        },
      })
    })
  },

  // Download vehicle template
  downloadVehicleTemplate(): void {
    const template = Papa.unparse({
      fields: ['license_plate', 'make', 'model', 'year', 'vin', 'current_mileage', 'purchase_date', 'color', 'notes'],
      data: [
        {
          license_plate: '34ABC1234',
          make: 'Toyota',
          model: 'Corolla',
          year: 2022,
          vin: 'JTDKN3AU8M9123456',
          current_mileage: 15000,
          purchase_date: '2022-01-15',
          color: 'Beyaz',
          notes: 'Ortak araç',
        },
      ],
    })

    downloadCSV(template, 'araclar_sablon.csv')
  },

  // Download maintenance template
  downloadMaintenanceTemplate(): void {
    const template = Papa.unparse({
      fields: ['vehicle_id', 'maintenance_type_id', 'date', 'mileage', 'cost', 'service_provider', 'invoice_number', 'notes'],
      data: [
        {
          vehicle_id: 'vehicle-uuid-here',
          maintenance_type_id: 'type-uuid-here',
          date: '2025-01-15',
          mileage: 15000,
          cost: 500,
          service_provider: 'ABC Servis',
          invoice_number: 'INV-001',
          notes: 'Yağ ve filtre değişimi',
        },
      ],
    })

    downloadCSV(template, 'bakimlar_sablon.csv')
  },
}

// Helper function to download CSV
function downloadCSV(csvContent: string, filename: string): void {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)

  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
