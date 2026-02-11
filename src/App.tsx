import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useThemeStore } from './hooks/useTheme'
import { useEffect } from 'react'
import AppLayout from './components/layout/AppLayout'

// Page imports (to be created)
import DashboardPage from './pages/DashboardPage'
import VehiclesPage from './pages/VehiclesPage'
import AddVehiclePage from './pages/AddVehiclePage'
import EditVehiclePage from './pages/EditVehiclePage'
import VehicleDetailsPage from './pages/VehicleDetailsPage'
import AddMaintenancePage from './pages/AddMaintenancePage'
import EditMaintenancePage from './pages/EditMaintenancePage'
import MaintenanceCalendarPage from './pages/MaintenanceCalendarPage'
import AnalyticsPage from './pages/AnalyticsPage'

export default function App() {
  const { theme } = useThemeStore()

  // Initialize theme on mount
  useEffect(() => {
    const root = document.documentElement
    const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/vehicles" element={<VehiclesPage />} />
          <Route path="/vehicles/new" element={<AddVehiclePage />} />
          <Route path="/vehicles/:id" element={<VehicleDetailsPage />} />
          <Route path="/vehicles/:id/edit" element={<EditVehiclePage />} />
          <Route path="/vehicles/:id/maintenance/new" element={<AddMaintenancePage />} />
          <Route path="/vehicles/:id/maintenance/:maintenanceId/edit" element={<EditMaintenancePage />} />
          <Route path="/maintenance/calendar" element={<MaintenanceCalendarPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
