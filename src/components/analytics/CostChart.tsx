import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import { type CostByMonth, type CostByType } from '@/types/analytics'

interface CostChartProps {
  data: CostByMonth[]
  title?: string
}

export function MonthlyCostChart({ data, title = 'Aylık Maliyet Trendi' }: CostChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 h-80 flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">Veri bulunamadı</p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="cost"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: '#3b82f6' }}
            activeDot={{ r: 6 }}
            name="Toplam Maliyet (₺)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

interface CostByTypeChartProps {
  data: CostByType[]
  title?: string
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#dc2626']

export function CostByTypeChart({ data, title = 'Bakım Türüne Göre Maliyet Dağılımı' }: CostByTypeChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 h-80 flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">Veri bulunamadı</p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={(props: any) => `${props.type}: ₺${props.cost.toLocaleString('tr-TR')}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="cost"
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => `₺${Number(value).toLocaleString('tr-TR')}`}
            contentStyle={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

interface MonthlyComparisonChartProps {
  data: Array<{ month: string; cost: number; count: number }>
  title?: string
}

export function MonthlyComparisonChart({ data, title = 'Aylık Bakım Sayısı ve Maliyeti' }: MonthlyComparisonChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 h-80 flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">Veri bulunamadı</p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Bar dataKey="cost" fill="#3b82f6" name="Maliyet (₺)" />
          <Bar dataKey="count" fill="#10b981" name="Bakım Sayısı" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
