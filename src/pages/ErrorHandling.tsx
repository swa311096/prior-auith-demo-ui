import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  AlertTriangle,
  RefreshCw,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ArrowRight,
  Filter,
  Search,
  Activity,
  Zap,
  Server,
  Globe,
  Brain,
  FileX
} from 'lucide-react'
import { ErrorLog } from '../types'

// Mock error logs
const mockErrorLogs: ErrorLog[] = [
  {
    id: '1',
    caseId: 'CASE-2024-001',
    step: 'PA Submission',
    errorType: 'portal-error',
    errorMessage: 'Portal timeout during form submission',
    retryCount: 2,
    maxRetries: 5,
    nextRetryAt: '2024-01-16T15:30:00Z',
    backoffDelay: 300,
    status: 'active',
    createdAt: '2024-01-16T14:00:00Z',
  },
  {
    id: '2',
    caseId: 'CASE-2024-002',
    step: 'Document Processing',
    errorType: 'transient',
    errorMessage: 'Temporary network error',
    retryCount: 1,
    maxRetries: 3,
    nextRetryAt: '2024-01-16T15:15:00Z',
    backoffDelay: 60,
    status: 'active',
    createdAt: '2024-01-16T15:00:00Z',
  },
  {
    id: '3',
    caseId: 'CASE-2024-003',
    step: 'Eligibility Check',
    errorType: 'ai-low-confidence',
    errorMessage: 'AI confidence below threshold for eligibility interpretation',
    retryCount: 0,
    maxRetries: 2,
    status: 'human-review',
    createdAt: '2024-01-16T13:30:00Z',
  },
  {
    id: '4',
    caseId: 'CASE-2024-004',
    step: 'Status Polling',
    errorType: 'system-error',
    errorMessage: 'Database connection failed',
    retryCount: 5,
    maxRetries: 5,
    status: 'max-retries-reached',
    createdAt: '2024-01-16T12:00:00Z',
  },
  {
    id: '5',
    caseId: 'CASE-2024-005',
    step: 'Document Extraction',
    errorType: 'missing-data',
    errorMessage: 'Required fields not found in document',
    retryCount: 1,
    maxRetries: 3,
    nextRetryAt: '2024-01-16T16:00:00Z',
    backoffDelay: 180,
    status: 'active',
    createdAt: '2024-01-16T14:30:00Z',
  },
  {
    id: '6',
    caseId: 'CASE-2024-001',
    step: 'Portal Submission',
    errorType: 'portal-error',
    errorMessage: 'Portal validation error - form fields changed',
    retryCount: 3,
    maxRetries: 5,
    status: 'resolved',
    createdAt: '2024-01-15T10:00:00Z',
    resolvedAt: '2024-01-15T11:30:00Z',
  },
]

const errorTypeLabels = {
  transient: 'Transient Error',
  'portal-error': 'Portal Error',
  'system-error': 'System Error',
  'ai-low-confidence': 'AI Low Confidence',
  'missing-data': 'Missing Data',
}

const errorTypeIcons = {
  transient: RefreshCw,
  'portal-error': Globe,
  'system-error': Server,
  'ai-low-confidence': Brain,
  'missing-data': FileX,
}

const errorTypeColors = {
  transient: 'text-blue-600 bg-blue-50',
  'portal-error': 'text-orange-600 bg-orange-50',
  'system-error': 'text-red-600 bg-red-50',
  'ai-low-confidence': 'text-purple-600 bg-purple-50',
  'missing-data': 'text-yellow-600 bg-yellow-50',
}

export default function ErrorHandling() {
  const [errorLogs, setErrorLogs] = useState<ErrorLog[]>(mockErrorLogs)
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'resolved' | 'max-retries-reached' | 'human-review'>('all')
  const [filterType, setFilterType] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredLogs = errorLogs.filter(log => {
    const matchesStatus = filterStatus === 'all' || log.status === filterStatus
    const matchesType = filterType === 'all' || log.errorType === filterType
    const matchesSearch = searchQuery === '' || 
      log.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.step.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesType && matchesSearch
  })

  const getStatusBadge = (status: ErrorLog['status']) => {
    const badges = {
      active: <span className="status-badge status-in-progress">Active</span>,
      resolved: <span className="status-badge status-approved">Resolved</span>,
      'max-retries-reached': <span className="status-badge status-denied">Max Retries</span>,
      'human-review': <span className="status-badge status-pending">Human Review</span>,
    }
    return badges[status]
  }

  const formatBackoffDelay = (seconds?: number) => {
    if (!seconds) return 'N/A'
    if (seconds < 60) return `${seconds}s`
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  const stats = {
    total: errorLogs.length,
    active: errorLogs.filter(e => e.status === 'active').length,
    resolved: errorLogs.filter(e => e.status === 'resolved').length,
    maxRetries: errorLogs.filter(e => e.status === 'max-retries-reached').length,
    humanReview: errorLogs.filter(e => e.status === 'human-review').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Error Handling & Retry Logic</h1>
          <p className="mt-2 text-sm text-gray-600">
            Monitor errors, retry attempts, and system recovery
          </p>
        </div>
        <button className="btn-secondary flex items-center">
          <Filter className="mr-2 h-5 w-5" />
          Advanced Filters
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-5">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Errors
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.total}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Activity className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Active
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.active}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Resolved
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.resolved}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <XCircle className="h-8 w-8 text-red-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Max Retries
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.maxRetries}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertCircle className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Human Review
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.humanReview}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by case ID or step..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex space-x-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="resolved">Resolved</option>
              <option value="max-retries-reached">Max Retries</option>
              <option value="human-review">Human Review</option>
            </select>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="transient">Transient</option>
              <option value="portal-error">Portal Error</option>
              <option value="system-error">System Error</option>
              <option value="ai-low-confidence">AI Low Confidence</option>
              <option value="missing-data">Missing Data</option>
            </select>
          </div>
        </div>
      </div>

      {/* Error Logs */}
      <div className="card">
        <div className="space-y-4">
          {filteredLogs.map((error) => {
            const ErrorIcon = errorTypeIcons[error.errorType]
            return (
              <div
                key={error.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="flex-shrink-0">
                      <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${errorTypeColors[error.errorType]}`}>
                        <ErrorIcon className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 mb-2">
                        <Link
                          to={`/cases/${error.caseId.split('-')[2]}`}
                          className="text-sm font-medium text-primary-600 hover:text-primary-700"
                        >
                          {error.caseId}
                        </Link>
                        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                          {error.step}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded ${errorTypeColors[error.errorType]}`}>
                          {errorTypeLabels[error.errorType]}
                        </span>
                        {getStatusBadge(error.status)}
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{error.errorMessage}</p>
                      <div className="flex items-center space-x-6 text-sm text-gray-500">
                        <span className="flex items-center">
                          <RefreshCw className="h-4 w-4 mr-1" />
                          Retry {error.retryCount}/{error.maxRetries}
                        </span>
                        {error.nextRetryAt && (
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            Next Retry: {new Date(error.nextRetryAt).toLocaleString()}
                          </span>
                        )}
                        {error.backoffDelay && (
                          <span className="flex items-center">
                            <Zap className="h-4 w-4 mr-1" />
                            Backoff: {formatBackoffDelay(error.backoffDelay)}
                          </span>
                        )}
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          Created: {new Date(error.createdAt).toLocaleString()}
                        </span>
                      </div>
                      {error.status === 'max-retries-reached' && (
                        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-sm text-red-700">
                            Maximum retry attempts reached. Manual intervention required.
                          </p>
                        </div>
                      )}
                      {error.status === 'human-review' && (
                        <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <p className="text-sm text-yellow-700">
                            Sent to manual review queue for human verification.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    {error.status === 'active' && (
                      <button className="btn-secondary text-sm">
                        Force Retry
                      </button>
                    )}
                    <Link
                      to={`/cases/${error.caseId.split('-')[2]}`}
                      className="btn-secondary text-sm flex items-center"
                    >
                      View Case
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Retry Logic Info */}
      <div className="card bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100">
              <RefreshCw className="h-6 w-6 text-primary-600" />
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Automated Retry Logic
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              The system automatically retries failed operations with exponential backoff. 
              Transient errors are retried immediately, while portal errors use longer delays. 
              After maximum retries, errors are escalated to human review or the manual review queue.
            </p>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-3">
                <div className="text-sm font-medium text-gray-900">Transient Errors</div>
                <div className="text-xs text-gray-600 mt-1">
                  Retry with 60s backoff, max 3 attempts
                </div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="text-sm font-medium text-gray-900">Portal Errors</div>
                <div className="text-xs text-gray-600 mt-1">
                  Retry with 300s backoff, max 5 attempts
                </div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="text-sm font-medium text-gray-900">AI Low Confidence</div>
                <div className="text-xs text-gray-600 mt-1">
                  Sent to human review queue
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
