import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Activity,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  RefreshCw,
  Timer,
  TrendingUp,
  Pause,
  Play
} from 'lucide-react'
import { StatusMonitor } from '../types'

// Mock status monitors
const mockMonitors: StatusMonitor[] = [
  {
    caseId: 'CASE-2024-001',
    step: 'PA Status Polling',
    lastPolledAt: '2024-01-16T15:00:00Z',
    nextPollAt: '2024-01-16T15:15:00Z',
    pollingInterval: 900, // 15 minutes
    slaDeadline: '2024-01-20T17:00:00Z',
    slaStatus: 'on-track',
    status: 'monitoring',
  },
  {
    caseId: 'CASE-2024-002',
    step: 'Eligibility Check',
    lastPolledAt: '2024-01-16T14:45:00Z',
    nextPollAt: '2024-01-16T15:00:00Z',
    pollingInterval: 900,
    slaDeadline: '2024-01-18T12:00:00Z',
    slaStatus: 'at-risk',
    status: 'monitoring',
  },
  {
    caseId: 'CASE-2024-003',
    step: 'Document Processing',
    lastPolledAt: '2024-01-16T14:30:00Z',
    nextPollAt: '2024-01-16T15:00:00Z',
    pollingInterval: 1800, // 30 minutes
    slaDeadline: '2024-01-17T10:00:00Z',
    slaStatus: 'expired',
    status: 'monitoring',
  },
  {
    caseId: 'CASE-2024-004',
    step: 'PA Status Polling',
    lastPolledAt: '2024-01-16T15:10:00Z',
    nextPollAt: '2024-01-16T15:25:00Z',
    pollingInterval: 900,
    slaDeadline: '2024-01-22T17:00:00Z',
    slaStatus: 'on-track',
    status: 'paused',
  },
  {
    caseId: 'CASE-2024-005',
    step: 'Status Polling',
    lastPolledAt: '2024-01-16T15:05:00Z',
    nextPollAt: '2024-01-16T15:20:00Z',
    pollingInterval: 900,
    slaDeadline: '2024-01-19T14:00:00Z',
    slaStatus: 'on-track',
    status: 'completed',
  },
]

export default function StatusMonitoring() {
  const [monitors, setMonitors] = useState<StatusMonitor[]>(mockMonitors)
  const [filterStatus, setFilterStatus] = useState<'all' | 'monitoring' | 'paused' | 'completed'>('all')
  const [filterSla, setFilterSla] = useState<'all' | 'on-track' | 'at-risk' | 'expired'>('all')

  const filteredMonitors = monitors.filter(monitor => {
    const matchesStatus = filterStatus === 'all' || monitor.status === filterStatus
    const matchesSla = filterSla === 'all' || monitor.slaStatus === filterSla
    return matchesStatus && matchesSla
  })

  const getSlaBadge = (status: StatusMonitor['slaStatus']) => {
    const badges = {
      'on-track': <span className="status-badge status-approved">On Track</span>,
      'at-risk': <span className="status-badge status-pending">At Risk</span>,
      'expired': <span className="status-badge status-denied">Expired</span>,
    }
    return badges[status]
  }

  const getStatusBadge = (status: StatusMonitor['status']) => {
    const badges = {
      monitoring: <span className="status-badge status-in-progress">Monitoring</span>,
      paused: <span className="status-badge status-pending">Paused</span>,
      completed: <span className="status-badge status-approved">Completed</span>,
    }
    return badges[status]
  }

  const formatInterval = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`
    const mins = Math.floor(seconds / 60)
    return `${mins}m`
  }

  const getTimeUntilNextPoll = (nextPollAt: string) => {
    const now = new Date()
    const next = new Date(nextPollAt)
    const diff = Math.max(0, Math.floor((next.getTime() - now.getTime()) / 1000))
    if (diff < 60) return `${diff}s`
    const mins = Math.floor(diff / 60)
    const secs = diff % 60
    return `${mins}m ${secs}s`
  }

  const getSlaProgress = (monitor: StatusMonitor) => {
    if (!monitor.slaDeadline) return 0
    const now = new Date()
    const deadline = new Date(monitor.slaDeadline)
    const createdAt = new Date(monitor.lastPolledAt)
    createdAt.setDate(createdAt.getDate() - 7) // Assume 7 days total
    const total = deadline.getTime() - createdAt.getTime()
    const elapsed = now.getTime() - createdAt.getTime()
    return Math.min(100, Math.max(0, (elapsed / total) * 100))
  }

  const stats = {
    total: monitors.length,
    monitoring: monitors.filter(m => m.status === 'monitoring').length,
    paused: monitors.filter(m => m.status === 'paused').length,
    completed: monitors.filter(m => m.status === 'completed').length,
    atRisk: monitors.filter(m => m.slaStatus === 'at-risk').length,
    expired: monitors.filter(m => m.slaStatus === 'expired').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Status Monitoring Dashboard</h1>
          <p className="mt-2 text-sm text-gray-600">
            Real-time polling status, SLA tracking, and wait timer monitoring
          </p>
        </div>
        <button className="btn-secondary flex items-center">
          <RefreshCw className="mr-2 h-5 w-5" />
          Refresh All
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-6">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Activity className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Monitors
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
              <Play className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Active
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.monitoring}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Pause className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Paused
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.paused}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Completed
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.completed}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertCircle className="h-8 w-8 text-orange-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  At Risk
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.atRisk}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Timer className="h-8 w-8 text-red-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Expired SLA
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.expired}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex space-x-4">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="monitoring">Monitoring</option>
            <option value="paused">Paused</option>
            <option value="completed">Completed</option>
          </select>
          <select
            value={filterSla}
            onChange={(e) => setFilterSla(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All SLA Status</option>
            <option value="on-track">On Track</option>
            <option value="at-risk">At Risk</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </div>

      {/* Monitor List */}
      <div className="card">
        <div className="space-y-4">
          {filteredMonitors.map((monitor) => {
            const progress = getSlaProgress(monitor)
            return (
              <div
                key={monitor.caseId}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <Link
                        to={`/cases/${monitor.caseId.split('-')[2]}`}
                        className="text-sm font-medium text-primary-600 hover:text-primary-700"
                      >
                        {monitor.caseId}
                      </Link>
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        {monitor.step}
                      </span>
                      {getStatusBadge(monitor.status)}
                      {getSlaBadge(monitor.slaStatus)}
                    </div>

                    {/* SLA Progress Bar */}
                    {monitor.slaDeadline && (
                      <div className="mb-3">
                        <div className="flex justify-between text-xs text-gray-600 mb-1">
                          <span>SLA Progress</span>
                          <span>
                            {new Date(monitor.slaDeadline).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              monitor.slaStatus === 'expired' ? 'bg-red-600' :
                              monitor.slaStatus === 'at-risk' ? 'bg-yellow-600' :
                              'bg-green-600'
                            }`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Last Polled:</span>
                        <span className="ml-2 font-medium text-gray-900">
                          {new Date(monitor.lastPolledAt).toLocaleTimeString()}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Next Poll:</span>
                        <span className="ml-2 font-medium text-gray-900">
                          {getTimeUntilNextPoll(monitor.nextPollAt)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Interval:</span>
                        <span className="ml-2 font-medium text-gray-900">
                          {formatInterval(monitor.pollingInterval)}
                        </span>
                      </div>
                      {monitor.slaDeadline && (
                        <div>
                          <span className="text-gray-500">SLA Deadline:</span>
                          <span className="ml-2 font-medium text-gray-900">
                            {new Date(monitor.slaDeadline).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    {monitor.status === 'monitoring' && (
                      <button className="btn-secondary text-sm">
                        <Pause className="h-4 w-4" />
                      </button>
                    )}
                    {monitor.status === 'paused' && (
                      <button className="btn-primary text-sm">
                        <Play className="h-4 w-4" />
                      </button>
                    )}
                    <Link
                      to={`/cases/${monitor.caseId.split('-')[2]}`}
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

      {/* Real-time Polling Info */}
      <div className="card bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100">
              <Activity className="h-6 w-6 text-primary-600" />
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Real-time Status Polling
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              The system continuously polls payer portals and external systems for status updates.
              Polling intervals are automatically adjusted based on step type and SLA requirements.
              Alerts are triggered when SLA deadlines are at risk or expired.
            </p>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-3">
                <div className="text-sm font-medium text-gray-900">PA Status</div>
                <div className="text-xs text-gray-600 mt-1">
                  Polls every 15 minutes
                </div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="text-sm font-medium text-gray-900">Document Processing</div>
                <div className="text-xs text-gray-600 mt-1">
                  Polls every 30 minutes
                </div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="text-sm font-medium text-gray-900">SLA Alerts</div>
                <div className="text-xs text-gray-600 mt-1">
                  Triggered at 80% and 100%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
