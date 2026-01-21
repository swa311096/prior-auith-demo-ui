import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  DollarSign,
  User,
  Building2,
  CheckCircle,
  ArrowRight,
  Search,
  FileText,
  TrendingUp
} from 'lucide-react'
import { Case, PaymentResponsibility } from '../types'

// Mock cases in payment responsibility step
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
    status: 'completed',
    createdAt: '2024-01-14T09:15:00Z',
    updatedAt: '2024-01-15T16:45:00Z',
    priority: 'medium'
  },
]

const mockPayments: Record<string, PaymentResponsibility> = {
  '2': {
    primaryPayer: 'Medicare',
    secondaryPayer: undefined,
    tertiaryPayer: undefined,
    patientResponsibility: 250.00,
    payerResponsibility: 2250.00,
    totalCost: 2500.00,
  },
}

export default function PaymentResponsibilityPage() {
  const [cases] = useState<Case[]>(mockCases)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCases = cases.filter(caseItem => {
    return searchQuery === '' || 
      caseItem.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseItem.patientName.toLowerCase().includes(searchQuery.toLowerCase())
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

  const stats = {
    total: cases.length,
    totalCost: cases.reduce((acc, c) => acc + (mockPayments[c.id]?.totalCost || 0), 0),
    payerResponsibility: cases.reduce((acc, c) => acc + (mockPayments[c.id]?.payerResponsibility || 0), 0),
    patientResponsibility: cases.reduce((acc, c) => acc + (mockPayments[c.id]?.patientResponsibility || 0), 0),
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payment Responsibility</h1>
          <p className="mt-2 text-sm text-gray-600">
            View payment allocation and payer hierarchy
          </p>
        </div>
        <button className="btn-secondary flex items-center">
          <FileText className="mr-2 h-5 w-5" />
          Export Report
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DollarSign className="h-8 w-8 text-primary-600" />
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
              <DollarSign className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Cost
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  ${stats.totalCost.toLocaleString()}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Building2 className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Payer Responsibility
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  ${stats.payerResponsibility.toLocaleString()}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <User className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Patient Responsibility
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  ${stats.patientResponsibility.toLocaleString()}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="card">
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
      </div>

      {/* Cases List */}
      <div className="card">
        <div className="space-y-4">
          {filteredCases.map((caseItem) => {
            const payment = mockPayments[caseItem.id]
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

                    {/* Payment Details */}
                    {payment && (
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-center mb-2">
                            <DollarSign className="h-5 w-5 text-blue-600 mr-2" />
                            <h4 className="text-sm font-semibold text-gray-900">Total Cost</h4>
                          </div>
                          <div className="text-2xl font-bold text-gray-900">
                            ${payment.totalCost.toFixed(2)}
                          </div>
                        </div>
                        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                          <div className="flex items-center mb-2">
                            <Building2 className="h-5 w-5 text-green-600 mr-2" />
                            <h4 className="text-sm font-semibold text-gray-900">Payer Pays</h4>
                          </div>
                          <div className="text-2xl font-bold text-gray-900">
                            ${payment.payerResponsibility.toFixed(2)}
                          </div>
                          <div className="text-xs text-gray-600 mt-1">
                            {(payment.payerResponsibility / payment.totalCost * 100).toFixed(1)}% of total
                          </div>
                        </div>
                        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                          <div className="flex items-center mb-2">
                            <User className="h-5 w-5 text-yellow-600 mr-2" />
                            <h4 className="text-sm font-semibold text-gray-900">Patient Pays</h4>
                          </div>
                          <div className="text-2xl font-bold text-gray-900">
                            ${payment.patientResponsibility.toFixed(2)}
                          </div>
                          <div className="text-xs text-gray-600 mt-1">
                            {(payment.patientResponsibility / payment.totalCost * 100).toFixed(1)}% of total
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <Link
                      to={`/cases/${caseItem.id}/payment`}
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

      {/* Payment Calculation Info */}
      <div className="card bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100">
              <DollarSign className="h-6 w-6 text-primary-600" />
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Automated Payment Responsibility Calculation
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Payment responsibility is automatically calculated based on PA results, eligibility
              verification, and payer benefit design. The system determines the payer hierarchy
              (primary, secondary, tertiary) and allocates costs accordingly.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
