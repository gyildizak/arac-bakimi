// Default page size for pagination
export const DEFAULT_PAGE_SIZE = 50

// Turkish UI Labels
export const LABELS = {
  // Vehicle
  VEHICLE: 'Araç',
  VEHICLES: 'Araçlar',
  LICENSE_PLATE: 'Plaka',
  MAKE: 'Marka',
  MODEL: 'Model',
  YEAR: 'Yıl',
  VIN: 'Şasi No',
  CURRENT_MILEAGE: 'Güncel KM',
  PURCHASE_DATE: 'Alış Tarihi',
  COLOR: 'Renk',
  ACTIVE: 'Aktif',
  ARCHIVED: 'Arşivlenmiş',
  NOTES: 'Notlar',

  // Maintenance
  MAINTENANCE: 'Bakım',
  MAINTENANCE_RECORD: 'Bakım Kaydı',
  MAINTENANCE_HISTORY: 'Bakım Geçmişi',
  MAINTENANCE_TYPE: 'Bakım Türü',
  MAINTENANCE_DATE: 'Bakım Tarihi',
  MILEAGE: 'Kilometre',
  COST: 'Maliyet',
  SERVICE_PROVIDER: 'Servis',
  INVOICE_NUMBER: 'Fatura No',

  // Schedule
  UPCOMING_MAINTENANCE: 'Yaklaşan Bakımlar',
  OVERDUE: 'Gecikmiş',
  DUE_SOON: 'Yaklaşan',
  LAST_MAINTENANCE: 'Son Bakım',
  NEXT_DUE: 'Sonraki Bakım',
  NEXT_DUE_DATE: 'Tarih',
  NEXT_DUE_MILEAGE: 'Kilometre',

  // Dashboard
  DASHBOARD: 'Gösterge Paneli',
  TOTAL_VEHICLES: 'Toplam Araç',
  ACTIVE_VEHICLES: 'Aktif Araçlar',
  UPCOMING_COUNT: 'Yaklaşan Bakımlar',
  OVERDUE_COUNT: 'Gecikmiş Bakımlar',
  TOTAL_COST: 'Toplam Maliyet',
  THIS_MONTH: 'Bu Ay',
  THIS_YEAR: 'Bu Yıl',
  RECENT_MAINTENANCE: 'Son Bakımlar',

  // Actions
  ADD_VEHICLE: 'Araç Ekle',
  EDIT_VEHICLE: 'Araç Düzenle',
  DELETE_VEHICLE: 'Araç Sil',
  ARCHIVE_VEHICLE: 'Aracı Arşivle',
  RESTORE_VEHICLE: 'Aracı Geri Yükle',
  ADD_MAINTENANCE: 'Bakım Ekle',
  EDIT_MAINTENANCE: 'Bakım Düzenle',
  DELETE_MAINTENANCE: 'Bakım Sil',
  UPDATE_MILEAGE: 'KM Güncelle',
  EXPORT_CSV: 'CSV İndir',
  IMPORT_CSV: 'CSV Yükle',
  DOWNLOAD_TEMPLATE: 'Şablon İndir',

  // Common
  SEARCH: 'Ara...',
  FILTER: 'Filtrele',
  SORT: 'Sırala',
  SAVE: 'Kaydet',
  CANCEL: 'İptal',
  DELETE: 'Sil',
  EDIT: 'Düzenle',
  VIEW: 'Görüntüle',
  BACK: 'Geri',
  LOADING: 'Yükleniyor...',
  ERROR: 'Hata oluştu',
  NO_DATA: 'Veri bulunamadı',
  CONFIRM: 'Onayla',
  CLOSE: 'Kapat',
  CLEAR_ALL: 'Tümünü Temizle',
  THEME: 'Tema',

  // Messages
  VEHICLE_ADDED: 'Araç başarıyla eklendi',
  VEHICLE_UPDATED: 'Araç güncellendi',
  VEHICLE_DELETED: 'Araç silindi',
  VEHICLE_ARCHIVED: 'Araç arşivlendi',
  VEHICLE_RESTORED: 'Araç geri yüklendi',
  MAINTENANCE_ADDED: 'Bakım kaydı eklendi',
  MAINTENANCE_UPDATED: 'Bakım kaydı güncellendi',
  MAINTENANCE_DELETED: 'Bakım kaydı silindi',
  MILEAGE_UPDATED: 'Kilometre güncellendi',
  NO_VEHICLES: 'Henüz araç eklenmemiş',
  NO_MAINTENANCE: 'Henüz bakım kaydı yok',
  CONFIRM_DELETE_VEHICLE: 'Bu aracı silmek istediğinize emin misiniz?',
  CONFIRM_DELETE_MAINTENANCE: 'Bu bakım kaydını silmek istediğinize emin misiniz?',
  CSV_IMPORTED: 'CSV başarıyla içe aktarıldı',
  CSV_EXPORTED: 'CSV başarıyla dışa aktarıldı',
}

// Sort options for vehicles
export const VEHICLE_SORT_OPTIONS = [
  { label: 'Plaka (A-Z)', value: { field: 'license_plate' as const, direction: 'asc' as const } },
  { label: 'Plaka (Z-A)', value: { field: 'license_plate' as const, direction: 'desc' as const } },
  { label: 'Marka (A-Z)', value: { field: 'make' as const, direction: 'asc' as const } },
  { label: 'Marka (Z-A)', value: { field: 'make' as const, direction: 'desc' as const } },
  { label: 'En Yeni', value: { field: 'created_at' as const, direction: 'desc' as const } },
  { label: 'En Eski', value: { field: 'created_at' as const, direction: 'asc' as const } },
]

// Sort options for maintenance
export const MAINTENANCE_SORT_OPTIONS = [
  { label: 'Tarih (Yeni)', value: { field: 'date' as const, direction: 'desc' as const } },
  { label: 'Tarih (Eski)', value: { field: 'date' as const, direction: 'asc' as const } },
  { label: 'Maliyet (Yüksek)', value: { field: 'cost' as const, direction: 'desc' as const } },
  { label: 'Maliyet (Düşük)', value: { field: 'cost' as const, direction: 'asc' as const } },
  { label: 'Kilometre (Yüksek)', value: { field: 'mileage' as const, direction: 'desc' as const } },
  { label: 'Kilometre (Düşük)', value: { field: 'mileage' as const, direction: 'asc' as const } },
]

// Maintenance type colors
export const MAINTENANCE_COLORS = {
  'Yağ Değişimi': '#F59E0B',
  'Filtre Değişimi': '#10B981',
  'Fren Kontrolü': '#EF4444',
  'Lastik Rotasyonu': '#8B5CF6',
  'Akü Kontrolü': '#EC4899',
  'Klima Bakımı': '#06B6D4',
  'Triger Değişimi': '#DC2626',
  'Genel Bakım': '#6366F1',
}

// Status badge colors
export const STATUS_COLORS = {
  overdue: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  dueSoon: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  scheduled: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  active: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  archived: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
}

// Validation patterns
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[\d\s+\-()]+$/,
  LICENSE_PLATE_REGEX: /^(\d{2})([A-Z]{1,3})(\d{1,4})$/,
  URL_REGEX: /^https?:\/\/.+/,
}

// Error messages
export const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'Bu alan zorunludur',
  INVALID_EMAIL: 'Geçerli bir e-posta adresi giriniz',
  INVALID_PHONE: 'Geçerli bir telefon numarası giriniz',
  INVALID_LICENSE_PLATE: 'Geçerli bir plaka giriniz',
  INVALID_URL: 'Geçerli bir URL giriniz',
  INVALID_YEAR: 'Geçerli bir yıl giriniz',
  NETWORK_ERROR: 'Ağ hatası oluştu',
  SERVER_ERROR: 'Sunucu hatası oluştu',
  NOT_FOUND: 'Bulunamadı',
}
