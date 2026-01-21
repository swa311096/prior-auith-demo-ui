import { useParams, Link } from 'react-router-dom'
import { 
  FileText, 
  UserCheck, 
  Shield, 
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  ArrowRight,
  Upload
} from 'lucide-react'
import { Case } from '../types'

// Mock case data
const mockCase: Case = {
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
}

const workflowSteps = [
  { id: 1, name: 'Case Created', status: 'completed', icon: CheckCircle, href: null },
  { id: 2, name: 'Document Ingestion', status: 'completed', icon: FileText, href: 'documents' },
  { id: 3, name: 'Eligibility Verification', status: 'in-progress', icon: UserCheck, href: 'eligibility' },
  { id: 4, name: 'PA Requirement Detection', status: 'pending', icon: Shield, href: 'pa-requirements' },
  { id: 5, name: 'PA Submission', status: 'pending', icon: Shield, href: 'prior-auth' },
  { id: 6, name: 'Payment Responsibility', status: 'pending', icon: DollarSign, href: 'payment' },
]

export default function CaseDetail() {
  const { caseId } = useParams()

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center space-x-3">
            <h1 className="text-3xl font-bold text-gray-900">{mockCase.caseId}</h1>
            {getStatusBadge(mockCase.status)}
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Created on {new Date(mockCase.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="btn-secondary">
            <Upload className="mr-2 h-5 w-5 inline" />
            Upload Documents
          </button>
        </div>
      </div>

      {/* Workflow Progress */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Workflow Progress
        </h2>
        <div className="relative">
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200"></div>
          <div className="relative flex justify-between">
            {workflowSteps.map((step, index) => {
              const Icon = step.icon
              const isCompleted = step.status === 'completed'
              const isInProgress = step.status === 'in-progress'
              const isPending = step.status === 'pending'
              const isClickable = step.href !== null

              const content = (
                <>
                  <div
                    className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                      isCompleted
                        ? 'bg-green-500 border-green-500 text-white'
                        : isInProgress
                        ? 'bg-primary-500 border-primary-500 text-white'
                        : 'bg-white border-gray-300 text-gray-400'
                    } ${isClickable ? 'cursor-pointer hover:scale-110' : ''}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-3 text-center">
                    <p
                      className={`text-sm font-medium ${
                        isCompleted || isInProgress ? 'text-gray-900' : 'text-gray-500'
                      } ${isClickable ? 'hover:text-primary-600' : ''}`}
                    >
                      {step.name}
                    </p>
                  </div>
                </>
              )

              if (isClickable) {
                return (
                  <Link
                    key={step.id}
                    to={`/cases/${caseId}/${step.href}`}
                    className="relative flex flex-col items-center flex-1"
                  >
                    {content}
                  </Link>
                )
              }

              return (
                <div key={step.id} className="relative flex flex-col items-center flex-1">
                  {content}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Case Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Patient Information */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Patient Information
          </h3>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm font-medium text-gray-500">Name</dt>
              <dd className="mt-1 text-sm text-gray-900">{mockCase.patientName}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Date of Birth</dt>
              <dd className="mt-1 text-sm text-gray-900">{mockCase.patientDob}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Patient ID</dt>
              <dd className="mt-1 text-sm text-gray-900">{mockCase.patientId}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">State</dt>
              <dd className="mt-1 text-sm text-gray-900">{mockCase.state}</dd>
            </div>
          </dl>
        </div>

        {/* Insurance & Device Information */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Insurance & Device Information
          </h3>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm font-medium text-gray-500">Payer</dt>
              <dd className="mt-1 text-sm text-gray-900">{mockCase.payer}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">HCPCS Code</dt>
              <dd className="mt-1 text-sm text-gray-900">{mockCase.hcpcsCode}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Equipment Type</dt>
              <dd className="mt-1 text-sm text-gray-900">{mockCase.equipmentType}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Priority</dt>
              <dd className="mt-1">
                <span className={`text-sm font-medium ${
                  mockCase.priority === 'high' ? 'text-red-600' :
                  mockCase.priority === 'medium' ? 'text-yellow-600' : 'text-gray-600'
                }`}>
                  {mockCase.priority.toUpperCase()}
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to={`/cases/${caseId}/documents`}
          className="card hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FileText className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-900">Documents</h3>
              <p className="text-sm text-gray-500">View & manage</p>
            </div>
            <ArrowRight className="ml-auto h-5 w-5 text-gray-400" />
          </div>
        </Link>

        <Link
          to={`/cases/${caseId}/eligibility`}
          className="card hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <UserCheck className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-900">Eligibility</h3>
              <p className="text-sm text-gray-500">Verify coverage</p>
            </div>
            <ArrowRight className="ml-auto h-5 w-5 text-gray-400" />
          </div>
        </Link>

        <Link
          to={`/cases/${caseId}/prior-auth`}
          className="card hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-900">Prior Auth</h3>
              <p className="text-sm text-gray-500">Submit & track</p>
            </div>
            <ArrowRight className="ml-auto h-5 w-5 text-gray-400" />
          </div>
        </Link>

        <Link
          to={`/cases/${caseId}/payment`}
          className="card hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DollarSign className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-900">Payment</h3>
              <p className="text-sm text-gray-500">Responsibility</p>
            </div>
            <ArrowRight className="ml-auto h-5 w-5 text-gray-400" />
          </div>
        </Link>
      </div>

      {/* Additional Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link
          to={`/cases/${caseId}/compliance`}
          className="card hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-900">Compliance</h3>
              <p className="text-sm text-gray-500">Gap list & evaluation</p>
            </div>
            <ArrowRight className="ml-auto h-5 w-5 text-gray-400" />
          </div>
        </Link>

        <Link
          to={`/cases/${caseId}/pa-requirements`}
          className="card hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Shield className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-900">PA Requirements</h3>
              <p className="text-sm text-gray-500">Rules + AI detection</p>
            </div>
            <ArrowRight className="ml-auto h-5 w-5 text-gray-400" />
          </div>
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Activity
        </h3>
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
            </div>
            <div className="ml-4 flex-1">
              <p className="text-sm text-gray-900">
                Eligibility verification completed
              </p>
              <p className="text-sm text-gray-500">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <div className="ml-4 flex-1">
              <p className="text-sm text-gray-900">
                Documents processed and classified
              </p>
              <p className="text-sm text-gray-500">5 hours ago</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100">
                <Shield className="h-5 w-5 text-primary-600" />
              </div>
            </div>
            <div className="ml-4 flex-1">
              <p className="text-sm text-gray-900">
                Case created and initialized
              </p>
              <p className="text-sm text-gray-500">1 day ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
