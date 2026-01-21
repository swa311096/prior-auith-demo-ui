import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  UserCheck,
  CheckCircle,
  XCircle,
  AlertCircle,
  ArrowRight,
  Search,
  RefreshCw,
  Shield,
  Clock,
  TrendingUp
} from 'lucide-react'
import { Case, EligibilityResult } from '../types'

// Mock cases in eligibility verification step
const mockCases: Case[] = [
  {
    id: '1',
    caseId: 'CASE-2024-001',
    patientName: 'John Doe',
    patientDob: '1980-05-15',
    patientId: 'PAT-12345',
    payer: 'Blue Cross Blue Shield',
    hcpcsCode: 'E1390',
    equipmentType: 'Oxygen Concentrator',
    state: 'CA',
    status: 'in-progress',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-16T14:20:00Z',
    priority: 'high'
  },
]

const mockEligibility: Record<string, EligibilityResult> = {
  '1': {
    verified: true,
    verifiedAt: '2024-01-16T14:20:00Z',
    coverageStatus: 'pa-required',
    remainingBenefits: '$2,500 remaining',
    paRequired: true,
    notes: 'Patient is eligible for DME coverage. Prior authorization is required.',
  },
}

export default function EligibilityVerification() {
  const [cases] = useState<Case[]>(mockCases)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'verified' | 'not-verified'>('all')

  const filteredCases = cases.filter(caseItem => {
    const matchesSearch = searchQuery === '' || 
      caseItem.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseItem.patientName.toLowerCase().includes(searchQuery.toLowerCase())
    const eligibility = mockEligibility[caseItem.id]
    const matchesStatus = filterStatus === 'all' || 
      (filterStatus === 'verified' && eligibility?.verified) ||
      (filterStatus === 'not-verified' && !eligibility?.verified)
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

  const getCoverageStatusBadge = (status?: EligibilityResult['coverageStatus']) => {
    if (!status) return null
    switch (status) {
      case 'covered':
        return <span className="status-badge status-approved">Covered</span>
      case 'not-covered':
        return <span className="status-badge status-denied">Not Covered</span>
      case 'pa-required':
        return <span className="status-badge status-pending">PA Required</span>
      default:
        return <span className="status-badge status-pending">Unknown</span>
    }
  }

  const stats = {
    total: cases.length,
    verified: cases.filter(c => mockEligibility[c.id]?.verified).length,
    notVerified: cases.filter(c => !mockEligibility[c.id]?.verified).length,
    paRequired: cases.filter(c => mockEligibility[c.id]?.paRequired).length,
    covered: cases.filter(c => mockEligibility[c.id]?.coverageStatus === 'covered').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Eligibility Verification</h1>
          <p className="mt-2 text-sm text-gray-600">
            Verify patient eligibility and coverage for DME equipment
          </p>
        </div>
        <button className="btn-primary flex items-center">
          <RefreshCw className="mr-2 h-5 w-5" />
          Verify All
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-5">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <UserCheck className="h-8 w-8 text-primary-600" />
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
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Verified
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.verified}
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
                  Not Verified
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.notVerified}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  PA Required
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.paRequired}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Covered
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.covered}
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
            <option value="verified">Verified</option>
            <option value="not-verified">Not Verified</option>
          </select>
        </div>
      </div>

      {/* Cases List */}
      <div className="card">
        <div className="space-y-4">
          {filteredCases.map((caseItem) => {
            const eligibility = mockEligibility[caseItem.id]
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
                      {eligibility && getCoverageStatusBadge(eligibility.coverageStatus)}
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

                    {/* Eligibility Details */}
                    {eligibility && (
                      <div className={`mt-4 p-4 rounded-lg ${
                        eligibility.coverageStatus === 'covered' ? 'bg-green-50 border border-green-200' :
                        eligibility.coverageStatus === 'pa-required' ? 'bg-yellow-50 border border-yellow-200' :
                        'bg-red-50 border border-red-200'
                      }`}>
                        <div className="flex items-start">
                          {eligibility.coverageStatus === 'covered' ? (
                            <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                          ) : eligibility.coverageStatus === 'pa-required' ? (
                            <AlertCircle className="h-5 w-5 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-sm font-semibold text-gray-900">
                                Eligibility Status
                              </h4>
                              {eligibility.verifiedAt && (
                                <span className="text-xs text-gray-500">
                                  Verified: {new Date(eligibility.verifiedAt).toLocaleString()}
                                </span>
                              )}
                            </div>
                            {eligibility.remainingBenefits && (
                              <p className="text-sm text-gray-700 mb-1">
                                <span className="font-medium">Remaining Benefits:</span> {eligibility.remainingBenefits}
                              </p>
                            )}
                            {eligibility.notes && (
                              <p className="text-sm text-gray-600">{eligibility.notes}</p>
                            )}
                            {eligibility.paRequired && (
                              <div className="mt-3 p-2 bg-blue-50 rounded">
                                <p className="text-xs text-blue-700">
                                  <Shield className="h-3 w-3 inline mr-1" />
                                  Prior Authorization Required
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    {!eligibility?.verified && (
                      <button className="btn-primary text-sm flex items-center">
                        <RefreshCw className="mr-1 h-4 w-4" />
                        Verify
                      </button>
                    )}
                    <Link
                      to={`/cases/${caseItem.id}/eligibility`}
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

      {/* AI Interpretation Info */}
      <div className="card bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100">
              <UserCheck className="h-6 w-6 text-primary-600" />
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">
              AI-Powered Eligibility Interpretation
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Our AI system automatically interprets free-text eligibility responses from payer
              systems, extracts coverage details, remaining benefits, and determines if prior
              authorization is required based on state and insurer-specific rules.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
