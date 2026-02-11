import { type CostByType } from '@/types/analytics'
import { formatCurrency } from '@/lib/utils'

interface MaintenanceStatsProps {
  data: CostByType[]
  title?: string
}

export default function MaintenanceStats({ data, title = 'Bakım Türü İstatistikleri' }: MaintenanceStatsProps) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">Veri bulunamadı</p>
      </div>
    )
  }

  const totalCost = data.reduce((sum, item) => sum + item.cost, 0)
  const totalCount = data.reduce((sum, item) => sum + item.count, 0)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Bakım Türü</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Sayı</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Toplam Maliyet</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Yüzde</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{item.type}</td>
                <td className="text-right py-3 px-4 text-gray-700 dark:text-gray-300">{item.count}</td>
                <td className="text-right py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">{formatCurrency(item.cost)}</td>
                <td className="text-right py-3 px-4 text-gray-700 dark:text-gray-300">
                  <span className="inline-block bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                    {((item.cost / totalCost) * 100).toFixed(1)}%
                  </span>
                </td>
              </tr>
            ))}
            <tr className="bg-gray-50 dark:bg-gray-700/50 font-semibold">
              <td className="py-3 px-4 text-gray-900 dark:text-white">Toplam</td>
              <td className="text-right py-3 px-4 text-gray-900 dark:text-white">{totalCount}</td>
              <td className="text-right py-3 px-4 text-gray-900 dark:text-white">{formatCurrency(totalCost)}</td>
              <td className="text-right py-3 px-4 text-gray-900 dark:text-white">100%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
