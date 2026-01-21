import { Link, useSearchParams } from 'react-router-dom'
import { 
  FileText, 
  UserCheck, 
  Shield, 
  DollarSign,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react'
import { Case } from '../types'

// Mock cases grouped by workflow step
const workflowSteps = [
  {
    id: 'document-ingestion',
    name: 'Document Ingestion',
    icon: FileText,
    description: 'Upload, classify, and extract data from documents',
    cases: [
      { id: '1', caseId: 'CASE-2024-001', patientName: 'John Doe', status: 'in-progress' },
      { id: '4', caseId: 'CASE-2024-004', patientName: 'Mary Williams', status: 'pending' },
    ] as Case[],
    color: 'blue',
  },
  {
    id: 'eligibility-verification',
    name: 'Eligibility Verification',
    icon: UserCheck,
    description: 'Verify patient eligibility and coverage',
    cases: [
      { id: '1', caseId: 'CASE-2024-001', patientName: 'John Doe', status: 'in-progress' },
    ] as Case[],
    color: 'green',
  },
  {
    id: 'prior-authorization',
    name: 'Prior Authorization',
    icon: Shield,
    description: 'Submit and track prior authorization requests',
    cases: [
      { id: '2', caseId: 'CASE-2024-002', patientName: 'Jane Smith', status: 'approved' },
      { id: '3', caseId: 'CASE-2024-003', patientName: 'Robert Johnson', status: 'denied' },
    ] as Case[],
    color: 'purple',
  },
  {
    id: 'payment-responsibility',
    name: 'Payment Responsibility',
    icon: DollarSign,
    description: 'Calculate payment allocation and payer hierarchy',
    cases: [
      { id: '2', caseId: 'CASE-2024-002', patientName: 'Jane Smith', status: 'completed' },
    ] as Case[],
    color: 'yellow',
  },
]

export default function WorkflowOverview() {
  const [searchParams] = useSearchParams()
  const selectedStep = searchParams.get('step')

  const filteredSteps = selectedStep
    ? workflowSteps.filter(step => step.id === selectedStep)
    : workflowSteps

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

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 border-blue-200 text-blue-600',
      green: 'bg-green-50 border-green-200 text-green-600',
      purple: 'bg-purple-50 border-purple-200 text-purple-600',
      yellow: 'bg-yellow-50 border-yellow-200 text-yellow-600',
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Workflow Overview</h1>
        <p className="mt-2 text-sm text-gray-600">
          View cases grouped by workflow step
        </p>
      </div>

      {/* Workflow Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredSteps.map((step) => {
          const Icon = step.icon
          return (
            <div key={step.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${getColorClasses(step.color)}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <h2 className="text-lg font-semibold text-gray-900">{step.name}</h2>
                    <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-500">
                  {step.cases.length} {step.cases.length === 1 ? 'case' : 'cases'}
                </span>
              </div>

              {step.cases.length > 0 ? (
                <div className="space-y-2">
                  {step.cases.map((caseItem) => (
                    <Link
                      key={caseItem.id}
                      to={`/cases/${caseItem.id}`}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <div>
                          <p className="text-sm font-medium text-gray-900 group-hover:text-primary-600">
                            {caseItem.caseId}
                          </p>
                          <p className="text-xs text-gray-500">{caseItem.patientName}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(caseItem.status)}
                        <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-primary-600" />
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Icon className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No cases in this step</p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
        {filteredSteps.map((step) => {
          const Icon = step.icon
          const inProgress = step.cases.filter(c => c.status === 'in-progress').length
          const completed = step.cases.filter(c => c.status === 'completed' || c.status === 'approved').length
          
          return (
            <div key={step.id} className="card">
              <div className="flex items-center">
                <div className={`flex-shrink-0 ${getColorClasses(step.color)} rounded-lg p-2`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {step.name}
                    </dt>
                    <dd className="flex items-baseline">
                      <span className="text-2xl font-semibold text-gray-900">
                        {step.cases.length}
                      </span>
                      {inProgress > 0 && (
                        <span className="ml-2 text-sm text-gray-500">
                          ({inProgress} active)
                        </span>
                      )}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
