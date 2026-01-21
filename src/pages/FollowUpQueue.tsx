import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Clock,
  Phone,
  FileText,
  Activity,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Calendar,
  AlertTriangle,
  Filter
} from 'lucide-react'
import { FollowUpItem } from '../types'

// Mock follow-up items
const mockFollowUps: FollowUpItem[] = [
  {
    id: '1',
    caseId: 'CASE-2024-001',
    type: 'call',
    scheduledFor: '2024-01-17T10:00:00Z',
    priority: 'high',
    status: 'pending',
    description: 'Follow-up call to verify receipt of promised clinical notes',
    relatedCallId: '1',
  },
  {
    id: '2',
    caseId: 'CASE-2024-002',
    type: 'document',
    scheduledFor: '2024-01-17T14:00:00Z',
    priority: 'medium',
    status: 'pending',
    description: 'Check for uploaded LMN document',
  },
  {
    id: '3',
    caseId: 'CASE-2024-003',
    type: 'status-check',
    scheduledFor: '2024-01-16T16:00:00Z',
    priority: 'high',
    status: 'overdue',
    description: 'SLA deadline approaching - check PA status',
  },
  {
    id: '4',
    caseId: 'CASE-2024-004',
    type: 'sla-alert',
    scheduledFor: '2024-01-16T15:30:00Z',
    priority: 'high',
    status: 'overdue',
    description: 'SLA expired - immediate action required',
  },
  {
    id: '5',
    caseId: 'CASE-2024-005',
    type: 'call',
    scheduledFor: '2024-01-18T09:00:00Z',
    priority: 'low',
    status: 'pending',
    description: 'Routine follow-up call for case status',
  },
  {
    id: '6',
    caseId: 'CASE-2024-001',
    type: 'document',
    scheduledFor: '2024-01-15T12:00:00Z',
    priority: 'medium',
    status: 'completed',
    description: 'Verify document upload completion',
    relatedCallId: '1',
  },
]

const typeLabels = {
  call: 'Call',
  document: 'Document',
  'status-check': 'Status Check',
  'sla-alert': 'SLA Alert',
}

const typeIcons = {
  call: Phone,
  document: FileText,
  'status-check': Activity,
  'sla-alert': AlertTriangle,
}

export default function FollowUpQueue() {
  const [followUps, setFollowUps] = useState<FollowUpItem[]>(mockFollowUps)
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed' | 'overdue'>('all')
  const [filterType, setFilterType] = useState<string>('all')

  const filteredFollowUps = followUps.filter(item => {
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus
    const matchesType = filterType === 'all' || item.type === filterType
    return matchesStatus && matchesType
  }).sort((a, b) => {
    // Sort by scheduled time, overdue first
    if (a.status === 'overdue' && b.status !== 'overdue') return -1
    if (b.status === 'overdue' && a.status !== 'overdue') return 1
    return new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime()
  })

  const getStatusBadge = (status: FollowUpItem['status']) => {
    const badges = {
      pending: <span className="status-badge status-pending">Pending</span>,
      completed: <span className="status-badge status-approved">Completed</span>,
      overdue: <span className="status-badge status-denied">Overdue</span>,
    }
    return badges[status]
  }

  const getPriorityBadge = (priority: FollowUpItem['priority']) => {
    const colors = {
      low: 'text-gray-600 bg-gray-100',
      medium: 'text-yellow-600 bg-yellow-100',
      high: 'text-red-600 bg-red-100',
    }
    return (
      <span className={`text-xs px-2 py-1 rounded-full font-medium ${colors[priority]}`}>
        {priority.toUpperCase()}
      </span>
    )
  }

  const getTimeUntil = (scheduledFor: string) => {
    const now = new Date()
    const scheduled = new Date(scheduledFor)
    const diff = scheduled.getTime() - now.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)
    
    if (diff < 0) return 'Overdue'
    if (days > 0) return `${days}d ${hours % 24}h`
    if (hours > 0) return `${hours}h`
    const mins = Math.floor(diff / (1000 * 60))
    return `${mins}m`
  }

  const stats = {
    total: followUps.length,
    pending: followUps.filter(f => f.status === 'pending').length,
    overdue: followUps.filter(f => f.status === 'overdue').length,
    completed: followUps.filter(f => f.status === 'completed').length,
    highPriority: followUps.filter(f => f.priority === 'high').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Follow-up Queue</h1>
          <p className="mt-2 text-sm text-gray-600">
            Scheduled follow-ups, SLA expiration alerts, and pending actions
          </p>
        </div>
        <button className="btn-secondary flex items-center">
          <Filter className="mr-2 h-5 w-5" />
          Filter
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-5">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Items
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
              <AlertCircle className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Pending
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.pending}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Overdue
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.overdue}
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
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  High Priority
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.highPriority}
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
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
            <option value="completed">Completed</option>
          </select>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="call">Call</option>
            <option value="document">Document</option>
            <option value="status-check">Status Check</option>
            <option value="sla-alert">SLA Alert</option>
          </select>
        </div>
      </div>

      {/* Follow-up Items */}
      <div className="card">
        <div className="space-y-4">
          {filteredFollowUps.map((item) => {
            const TypeIcon = typeIcons[item.type]
            const isOverdue = item.status === 'overdue' || new Date(item.scheduledFor) < new Date()
            return (
              <div
                key={item.id}
                className={`border rounded-lg p-4 hover:shadow-md transition-shadow ${
                  isOverdue ? 'border-red-200 bg-red-50' : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="flex-shrink-0">
                      <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${
                        item.type === 'sla-alert' ? 'bg-red-50' :
                        item.type === 'call' ? 'bg-blue-50' :
                        item.type === 'document' ? 'bg-green-50' :
                        'bg-yellow-50'
                      }`}>
                        <TypeIcon className={`h-6 w-6 ${
                          item.type === 'sla-alert' ? 'text-red-600' :
                          item.type === 'call' ? 'text-blue-600' :
                          item.type === 'document' ? 'text-green-600' :
                          'text-yellow-600'
                        }`} />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 mb-2">
                        <Link
                          to={`/cases/${item.caseId.split('-')[2]}`}
                          className="text-sm font-medium text-primary-600 hover:text-primary-700"
                        >
                          {item.caseId}
                        </Link>
                        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                          {typeLabels[item.type]}
                        </span>
                        {getPriorityBadge(item.priority)}
                        {getStatusBadge(item.status)}
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{item.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(item.scheduledFor).toLocaleString()}
                        </span>
                        <span className={`flex items-center font-medium ${
                          isOverdue ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          <Clock className="h-4 w-4 mr-1" />
                          {getTimeUntil(item.scheduledFor)}
                        </span>
                        {item.relatedCallId && (
                          <Link
                            to={`/communication?call=${item.relatedCallId}`}
                            className="text-primary-600 hover:text-primary-700 text-sm"
                          >
                            View Related Call
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    {item.status === 'pending' && (
                      <button className="btn-primary text-sm">
                        Complete
                      </button>
                    )}
                    {item.status === 'overdue' && (
                      <button className="btn-danger text-sm">
                        Resolve Now
                      </button>
                    )}
                    <Link
                      to={`/cases/${item.caseId.split('-')[2]}`}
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

      {/* SLA Alert Info */}
      <div className="card bg-gradient-to-r from-red-50 to-orange-50">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-100">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">
              SLA Expiration Alerts
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Follow-up items are automatically created when SLA deadlines approach or expire.
              High-priority alerts are generated for overdue items requiring immediate attention.
              The system tracks follow-up completion and escalates overdue items.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
