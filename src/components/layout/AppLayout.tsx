import { Outlet } from 'react-router-dom'
import Header from './Header'
import Navigation from './Navigation'

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />
      <Navigation />
      <main className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto w-full">
        <Outlet />
      </main>
    </div>
  )
}
