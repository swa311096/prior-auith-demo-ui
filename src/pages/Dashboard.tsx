import { Link } from 'react-router-dom'
import { 
  Plus, 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock,
  TrendingUp,
  AlertCircle,
  ArrowRight
} from 'lucide-react'
import { Case } from '../types'

// Mock data for demo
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
  {
    id: '4',
    caseId: 'CASE-2024-004',
    patientName: 'Mary Williams',
    patientDob: '1985-03-25',
    patientId: 'PAT-12348',
    payer: 'UnitedHealthcare',
    hcpcsCode: 'E0424',
    equipmentType: 'Oxygen Equipment',
    state: 'FL',
    status: 'pending',
    createdAt: '2024-01-16T08:00:00Z',
    updatedAt: '2024-01-16T08:00:00Z',
    priority: 'low'
  },
]

const stats = {
  total: mockCases.length,
  inProgress: mockCases.filter(c => c.status === 'in-progress').length,
  approved: mockCases.filter(c => c.status === 'approved').length,
  denied: mockCases.filter(c => c.status === 'denied').length,
  pending: mockCases.filter(c => c.status === 'pending').length,
}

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

const getPriorityColor = (priority: Case['priority']) => {
  const colors = {
    low: 'text-gray-600',
    medium: 'text-yellow-600',
    high: 'text-red-600',
  }
  return colors[priority]
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-sm text-gray-600">
            Overview of all prior authorization cases
          </p>
        </div>
        <Link to="/cases/new" className="btn-primary flex items-center">
          <Plus className="mr-2 h-5 w-5" />
          Create New Case
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FileText className="h-8 w-8 text-primary-600" />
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
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  In Progress
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.inProgress}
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

      {/* Recent Cases */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Recent Cases</h2>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Case ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Equipment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockCases.map((caseItem) => (
                <tr key={caseItem.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {caseItem.caseId}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{caseItem.patientName}</div>
                    <div className="text-sm text-gray-500">{caseItem.patientId}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{caseItem.payer}</div>
                    <div className="text-sm text-gray-500">{caseItem.state}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{caseItem.equipmentType}</div>
                    <div className="text-sm text-gray-500">{caseItem.hcpcsCode}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(caseItem.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm font-medium ${getPriorityColor(caseItem.priority)}`}>
                      {caseItem.priority.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <Link
                      to={`/cases/${caseItem.id}`}
                      className="text-primary-600 hover:text-primary-900 flex items-center"
                    >
                      View Details
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Workflow Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Workflow Status
            </h3>
            <Link
              to="/workflow-overview"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              View All
            </Link>
          </div>
          <div className="space-y-4">
            <Link
              to="/document-ingestion"
              className="flex items-center justify-between p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors cursor-pointer"
            >
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                <span className="text-sm font-medium text-gray-900">
                  Document Ingestion
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">12 cases</span>
                <ArrowRight className="h-4 w-4 text-gray-400" />
              </div>
            </Link>
            <Link
              to="/eligibility-verification"
              className="flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer"
            >
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-blue-600 mr-3" />
                <span className="text-sm font-medium text-gray-900">
                  Eligibility Verification
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">8 cases</span>
                <ArrowRight className="h-4 w-4 text-gray-400" />
              </div>
            </Link>
            <Link
              to="/prior-authorization"
              className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors cursor-pointer"
            >
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-yellow-600 mr-3" />
                <span className="text-sm font-medium text-gray-900">
                  Prior Authorization
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">5 cases</span>
                <ArrowRight className="h-4 w-4 text-gray-400" />
              </div>
            </Link>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Quick Actions
          </h3>
          <div className="space-y-3">
            <Link
              to="/cases/new"
              className="block w-full btn-primary text-center"
            >
              Create New Case
            </Link>
            <button className="block w-full btn-secondary text-center">
              Bulk Upload Documents
            </button>
            <button className="block w-full btn-secondary text-center">
              Run Eligibility Check
            </button>
            <button className="block w-full btn-secondary text-center">
              Generate Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
