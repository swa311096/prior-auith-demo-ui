import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  AlertCircle, 
  User, 
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  Filter,
  Search,
  UserCheck,
  FileText,
  Shield,
  AlertTriangle
} from 'lucide-react'
import { ReviewQueueItem } from '../types'

// Mock review queue items
const mockReviewItems: ReviewQueueItem[] = [
  {
    id: '1',
    caseId: 'CASE-2024-001',
    patientName: 'John Doe',
    reason: 'compliance-issue',
    priority: 'high',
    assignedTo: 'Sarah Johnson',
    createdAt: '2024-01-16T10:30:00Z',
    status: 'in-review',
    details: 'Missing provider signature on prescription document',
  },
  {
    id: '2',
    caseId: 'CASE-2024-002',
    patientName: 'Jane Smith',
    reason: 'ai-low-confidence',
    priority: 'medium',
    assignedTo: undefined,
    createdAt: '2024-01-16T09:15:00Z',
    status: 'pending',
    details: 'AI confidence score below threshold for field extraction',
  },
  {
    id: '3',
    caseId: 'CASE-2024-003',
    patientName: 'Robert Johnson',
    reason: 'missing-data',
    priority: 'high',
    assignedTo: 'Mike Chen',
    createdAt: '2024-01-16T08:00:00Z',
    status: 'in-review',
    details: 'Required clinical documentation missing',
  },
  {
    id: '4',
    caseId: 'CASE-2024-004',
    patientName: 'Mary Williams',
    reason: 'contradiction',
    priority: 'medium',
    assignedTo: undefined,
    createdAt: '2024-01-15T16:45:00Z',
    status: 'pending',
    details: 'Date mismatch between prescription and clinical note',
  },
  {
    id: '5',
    caseId: 'CASE-2024-005',
    patientName: 'David Brown',
    reason: 'quality-issue',
    priority: 'low',
    assignedTo: 'Sarah Johnson',
    createdAt: '2024-01-15T14:20:00Z',
    status: 'resolved',
    details: 'Document quality too low for OCR processing',
  },
]

const reasonLabels = {
  'compliance-issue': 'Compliance Issue',
  'ai-low-confidence': 'AI Low Confidence',
  'missing-data': 'Missing Data',
  'contradiction': 'Contradiction Detected',
  'quality-issue': 'Quality Issue',
  'manual-review': 'Manual Review Required',
}

const reasonIcons = {
  'compliance-issue': Shield,
  'ai-low-confidence': AlertCircle,
  'missing-data': FileText,
  'contradiction': AlertTriangle,
  'quality-issue': FileText,
  'manual-review': UserCheck,
}

export default function ReviewQueue() {
  const [reviewItems, setReviewItems] = useState<ReviewQueueItem[]>(mockReviewItems)
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'in-review' | 'resolved'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = reviewItems.filter(item => {
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus
    const matchesSearch = searchQuery === '' || 
      item.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.patientName.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const getStatusBadge = (status: ReviewQueueItem['status']) => {
    const badges = {
      pending: <span className="status-badge status-pending">Pending</span>,
      'in-review': <span className="status-badge status-in-progress">In Review</span>,
      resolved: <span className="status-badge status-approved">Resolved</span>,
      escalated: <span className="status-badge status-denied">Escalated</span>,
    }
    return badges[status]
  }

  const getPriorityBadge = (priority: ReviewQueueItem['priority']) => {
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

  const stats = {
    total: reviewItems.length,
    pending: reviewItems.filter(i => i.status === 'pending').length,
    inReview: reviewItems.filter(i => i.status === 'in-review').length,
    resolved: reviewItems.filter(i => i.status === 'resolved').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manual Review Queue</h1>
          <p className="mt-2 text-sm text-gray-600">
            Cases requiring human review and intervention
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="btn-secondary flex items-center">
            <Filter className="mr-2 h-5 w-5" />
            Filter
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertCircle className="h-8 w-8 text-primary-600" />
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
              <Clock className="h-8 w-8 text-yellow-600" />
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
              <UserCheck className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  In Review
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.inReview}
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
      </div>

      {/* Filters and Search */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by case ID or patient name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                filterStatus === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                filterStatus === 'pending'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilterStatus('in-review')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                filterStatus === 'in-review'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              In Review
            </button>
            <button
              onClick={() => setFilterStatus('resolved')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                filterStatus === 'resolved'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Resolved
            </button>
          </div>
        </div>
      </div>

      {/* Review Items */}
      <div className="card">
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const ReasonIcon = reasonIcons[item.reason]
            return (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50">
                        <ReasonIcon className="h-6 w-6 text-primary-600" />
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
                        <span className="text-sm text-gray-900">{item.patientName}</span>
                        {getPriorityBadge(item.priority)}
                        {getStatusBadge(item.status)}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                        <span className="flex items-center">
                          <ReasonIcon className="h-4 w-4 mr-1" />
                          {reasonLabels[item.reason]}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {new Date(item.createdAt).toLocaleString()}
                        </span>
                        {item.assignedTo && (
                          <span className="flex items-center">
                            <User className="h-4 w-4 mr-1" />
                            {item.assignedTo}
                          </span>
                        )}
                      </div>
                      {item.details && (
                        <p className="text-sm text-gray-700">{item.details}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    {item.status === 'pending' && (
                      <button className="btn-primary text-sm">
                        Assign to Me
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
    </div>
  )
}
