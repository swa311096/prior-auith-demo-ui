import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Shield,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  ArrowRight,
  Search,
  Send,
  RefreshCw,
  FileText,
  TrendingUp
} from 'lucide-react'
import { Case, PriorAuth } from '../types'

// Mock cases in prior authorization step
const mockCases: Case[] = [
  {
    id: '2',
    caseId: 'CASE-2024-002',
    patientName: 'Jane Smith',
    patientDob: '1975-08-22',
    patientId: 'PAT-12346',
    payer: 'Medicare',
    hcpcsCode: 'E0260',
    equipmentType: 'Hospital Bed',
    state: 'TX',
    status: 'approved',
    createdAt: '2024-01-14T09:15:00Z',
    updatedAt: '2024-01-15T16:45:00Z',
    priority: 'medium'
  },
  {
    id: '3',
    caseId: 'CASE-2024-003',
    patientName: 'Robert Johnson',
    patientDob: '1990-12-10',
    patientId: 'PAT-12347',
    payer: 'Aetna',
    hcpcsCode: 'K0004',
    equipmentType: 'Wheelchair',
    state: 'NY',
    status: 'denied',
    createdAt: '2024-01-13T11:00:00Z',
    updatedAt: '2024-01-14T10:30:00Z',
    priority: 'high'
  },
]

const mockPriorAuth: Record<string, PriorAuth> = {
  '2': {
    id: '2',
    status: 'approved',
    submittedAt: '2024-01-14T10:00:00Z',
    decisionDate: '2024-01-15T16:45:00Z',
    reworkRequired: false,
  },
  '3': {
    id: '3',
    status: 'denied',
    submittedAt: '2024-01-13T12:00:00Z',
    decisionDate: '2024-01-14T10:30:00Z',
    denialReason: 'Missing clinical documentation supporting medical necessity',
    missingData: ['Updated clinical notes', 'Functional assessment'],
    reworkRequired: true,
  },
}

export default function PriorAuthorization() {
  const [cases] = useState<Case[]>(mockCases)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'submitted' | 'pending' | 'approved' | 'denied'>('all')

  const filteredCases = cases.filter(caseItem => {
    const matchesSearch = searchQuery === '' || 
      caseItem.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseItem.patientName.toLowerCase().includes(searchQuery.toLowerCase())
    const pa = mockPriorAuth[caseItem.id]
    const matchesStatus = filterStatus === 'all' || 
      (filterStatus === 'submitted' && pa?.status === 'submitted') ||
      (filterStatus === 'pending' && pa?.status === 'pending') ||
      (filterStatus === 'approved' && pa?.status === 'approved') ||
      (filterStatus === 'denied' && pa?.status === 'denied')
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: Case['status']) => {
    const badges = {
      pending: <span className="status-badge status-pending">Pending</span>,
      'in-progress': <span className="status-badge status-in-progress">In Progress</span>,
      approved: <span className="status-badge status-approved">Approved</span>,
      denied: <span className="status-badge status-denied">Denied</span>,
      completed: <span className="status-badge status-approved">Completed</span>,
    }
    return badges[status]
  }

  const getPABadge = (status?: PriorAuth['status']) => {
    if (!status) return null
    switch (status) {
      case 'submitted':
        return <span className="status-badge status-in-progress">Submitted</span>
      case 'pending':
        return <span className="status-badge status-pending">Pending Review</span>
      case 'approved':
        return <span className="status-badge status-approved">Approved</span>
      case 'denied':
        return <span className="status-badge status-denied">Denied</span>
      default:
        return <span className="status-badge status-pending">Not Started</span>
    }
  }

  const stats = {
    total: cases.length,
    submitted: cases.filter(c => mockPriorAuth[c.id]?.status === 'submitted').length,
    pending: cases.filter(c => mockPriorAuth[c.id]?.status === 'pending').length,
    approved: cases.filter(c => mockPriorAuth[c.id]?.status === 'approved').length,
    denied: cases.filter(c => mockPriorAuth[c.id]?.status === 'denied').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Prior Authorization</h1>
          <p className="mt-2 text-sm text-gray-600">
            Submit and track prior authorization requests
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="btn-secondary flex items-center">
            <RefreshCw className="mr-2 h-5 w-5" />
            Refresh Status
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-5">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Shield className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Cases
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
              <Send className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Submitted
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.submitted}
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
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Approved
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.approved}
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
                  Denied
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.denied}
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
              placeholder="Search by case ID or patient name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="submitted">Submitted</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="denied">Denied</option>
          </select>
        </div>
      </div>

      {/* Cases List */}
      <div className="card">
        <div className="space-y-4">
          {filteredCases.map((caseItem) => {
            const pa = mockPriorAuth[caseItem.id]
            return (
              <div
                key={caseItem.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <Link
                        to={`/cases/${caseItem.id}`}
                        className="text-sm font-medium text-primary-600 hover:text-primary-700"
                      >
                        {caseItem.caseId}
                      </Link>
                      <span className="text-sm text-gray-900">{caseItem.patientName}</span>
                      {getStatusBadge(caseItem.status)}
                      {getPABadge(pa?.status)}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                      <div>
                        <span className="font-medium">Payer:</span> {caseItem.payer}
                      </div>
                      <div>
                        <span className="font-medium">Equipment:</span> {caseItem.equipmentType}
                      </div>
                      <div>
                        <span className="font-medium">HCPCS:</span> {caseItem.hcpcsCode}
                      </div>
                      <div>
                        <span className="font-medium">State:</span> {caseItem.state}
                      </div>
                    </div>

                    {/* PA Details */}
                    {pa && (
                      <div className={`mt-4 p-4 rounded-lg ${
                        pa.status === 'approved' ? 'bg-green-50 border border-green-200' :
                        pa.status === 'denied' ? 'bg-red-50 border border-red-200' :
                        'bg-blue-50 border border-blue-200'
                      }`}>
                        <div className="flex items-start">
                          {pa.status === 'approved' ? (
                            <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                          ) : pa.status === 'denied' ? (
                            <XCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                          ) : (
                            <Clock className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-sm font-semibold text-gray-900">
                                PA Status: {pa.status.charAt(0).toUpperCase() + pa.status.slice(1)}
                              </h4>
                              {pa.submittedAt && (
                                <span className="text-xs text-gray-500">
                                  Submitted: {new Date(pa.submittedAt).toLocaleString()}
                                </span>
                              )}
                            </div>
                            {pa.decisionDate && (
                              <p className="text-sm text-gray-600 mb-2">
                                <span className="font-medium">Decision Date:</span> {new Date(pa.decisionDate).toLocaleString()}
                              </p>
                            )}
                            {pa.denialReason && (
                              <div className="mt-2">
                                <p className="text-sm font-medium text-red-900 mb-1">Denial Reason:</p>
                                <p className="text-sm text-red-700">{pa.denialReason}</p>
                              </div>
                            )}
                            {pa.missingData && pa.missingData.length > 0 && (
                              <div className="mt-2">
                                <p className="text-sm font-medium text-gray-900 mb-1">Missing Data:</p>
                                <ul className="list-disc list-inside text-sm text-gray-700">
                                  {pa.missingData.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {pa.reworkRequired && (
                              <div className="mt-3 p-2 bg-yellow-50 rounded">
                                <p className="text-xs text-yellow-700">
                                  <AlertCircle className="h-3 w-3 inline mr-1" />
                                  Rework Required
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    {pa?.status === 'not-started' && (
                      <button className="btn-primary text-sm flex items-center">
                        <Send className="mr-1 h-4 w-4" />
                        Submit PA
                      </button>
                    )}
                    <Link
                      to={`/cases/${caseItem.id}/prior-auth`}
                      className="btn-secondary text-sm flex items-center"
                    >
                      View Details
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* AI Automation Info */}
      <div className="card bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100">
              <Shield className="h-6 w-6 text-primary-600" />
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">
              AI-Powered PA Automation
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Our system automatically submits PA requests to payer portals using Selenium automation
              or API integration. AI continuously monitors portal responses, detects missing data,
              extracts denial reasons, and suggests rework actions when needed.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
