import { type ReactNode, Component, type ErrorInfo } from 'react'
import { AlertCircle } from 'lucide-react'
import { LABELS } from '@/lib/constants'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center py-12 px-4">
          <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{LABELS.ERROR}</h2>
          <p className="text-gray-600 dark:text-gray-400 text-center max-w-md mb-6">{this.state.error?.message || 'Bir hata oluştu. Lütfen sayfayı yenileyin.'}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            Sayfayı Yenile
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
