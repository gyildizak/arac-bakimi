import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Merge Tailwind classes
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format mileage (km)
export function formatMileage(km: number | null | undefined): string {
  if (!km && km !== 0) return '0 km'
  return `${km.toLocaleString('tr-TR')} km`
}

// Format currency (Turkish Lira)
export function formatCurrency(amount: number | null | undefined): string {
  if (!amount && amount !== 0) return '₺0,00'
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
  }).format(amount)
}

// Format license plate (Turkish format: 34 ABC 1234)
export function formatLicensePlate(plate: string): string {
  const cleaned = plate.replace(/\s+/g, '').toUpperCase()
  const match = cleaned.match(/^(\d{2})([A-Z]{1,3})(\d{1,4})$/)
  if (match) {
    return `${match[1]} ${match[2]} ${match[3]}`
  }
  return plate
}

// Format date (Turkish locale)
export function formatDate(date: string | null | undefined): string {
  if (!date) return ''
  return new Date(date).toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// Format date to short format (DD.MM.YYYY)
export function formatDateShort(date: string | null | undefined): string {
  if (!date) return ''
  const d = new Date(date)
  return d.toLocaleDateString('tr-TR')
}

// Get vehicle display name
export function getVehicleDisplayName(make: string, model: string, licensePlate: string): string {
  return `${make} ${model} (${licensePlate})`
}

// Check if a date is in the past
export function isPastDate(date: string): boolean {
  return new Date(date) < new Date()
}

// Check if a date is today
export function isToday(date: string): boolean {
  const today = new Date()
  const checkDate = new Date(date)
  return (
    checkDate.getDate() === today.getDate() &&
    checkDate.getMonth() === today.getMonth() &&
    checkDate.getFullYear() === today.getFullYear()
  )
}

// Check if maintenance is overdue
export function isOverdue(nextDueDate: string | null): boolean {
  if (!nextDueDate) return false
  return new Date(nextDueDate) < new Date()
}

// Check if maintenance is due soon (within 7 days)
export function isDueSoon(nextDueDate: string | null, days: number = 7): boolean {
  if (!nextDueDate) return false
  const dueDate = new Date(nextDueDate)
  const today = new Date()
  const daysInMs = days * 24 * 60 * 60 * 1000
  return dueDate.getTime() - today.getTime() <= daysInMs && dueDate > today
}

// Get days until due date
export function getDaysUntilDue(nextDueDate: string | null): number {
  if (!nextDueDate) return 0
  const dueDate = new Date(nextDueDate)
  const today = new Date()
  const diffTime = dueDate.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

// Get mileage until due
export function getMileageUntilDue(nextDueMileage: number | null, currentMileage: number): number {
  if (!nextDueMileage) return 0
  return Math.max(0, nextDueMileage - currentMileage)
}
