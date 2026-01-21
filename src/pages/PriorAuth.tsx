import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Clock,
  AlertCircle,
  Send,
  RefreshCw,
  FileText,
  ArrowRight
} from 'lucide-react'
import { PriorAuth } from '../types'

// Mock PA data
const mockPriorAuth: PriorAuth = {
  id: '1',
  status: 'pending',
  submittedAt: '2024-01-16T15:00:00Z',
  decisionDate: undefined,
  denialReason: undefined,
  missingData: ['Additional clinical documentation required'],
  reworkRequired: false,
}

export default function PriorAuthPage() {
  const { caseId } = useParams()
  const [priorAuth, setPriorAuth] = useState<PriorAuth>(mockPriorAuth)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setTimeout(() => {
      setPriorAuth({
        ...priorAuth,
        status: 'submitted',
        submittedAt: new Date().toISOString(),
      })
      setIsSubmitting(false)
    }, 2000)
  }

  const handleCheckStatus = async () => {
    // Simulate status check
    setTimeout(() => {
      setPriorAuth({
        ...priorAuth,
        status: 'pending',
      })
    }, 1500)
  }

  const getStatusBadge = (status: PriorAuth['status']) => {
    switch (status) {
      case 'not-started':
        return <span className="status-badge status-pending">Not Started</span>
      case 'submitted':
        return <span className="status-badge status-in-progress">Submitted</span>
      case 'pending':
        return <span className="status-badge status-pending">Pending Review</span>
      case 'approved':
        return <span className="status-badge status-approved">Approved</span>
      case 'denied':
        return <span className="status-badge status-denied">Denied</span>
    }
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
          {priorAuth.status !== 'not-started' && (
            <button
              onClick={handleCheckStatus}
              className="btn-secondary flex items-center"
            >
              <RefreshCw className="mr-2 h-5 w-5" />
              Check Status
            </button>
          )}
          {priorAuth.status === 'not-started' && (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="btn-primary flex items-center"
            >
              <Send className="mr-2 h-5 w-5" />
              {isSubmitting ? 'Submitting...' : 'Submit PA Request'}
            </button>
          )}
        </div>
      </div>

      {/* PA Status */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Prior Authorization Status
          </h2>
          {getStatusBadge(priorAuth.status)}
        </div>

        {priorAuth.status === 'not-started' ? (
          <div className="text-center py-12">
            <Shield className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              Prior Authorization Not Started
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Review the compliance packet below and submit the PA request when ready.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Status Timeline */}
            <div className="flex items-center space-x-4">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                priorAuth.status === 'approved' ? 'bg-green-500' :
                priorAuth.status === 'denied' ? 'bg-red-500' :
                'bg-primary-500'
              } text-white`}>
                {priorAuth.status === 'approved' ? (
                  <CheckCircle className="h-6 w-6" />
                ) : priorAuth.status === 'denied' ? (
                  <XCircle className="h-6 w-6" />
                ) : (
                  <Clock className="h-6 w-6" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-medium text-gray-900">
                  {priorAuth.status === 'approved' ? 'Approved' :
                   priorAuth.status === 'denied' ? 'Denied' :
                   'Pending Review'}
                </h3>
                {priorAuth.submittedAt && (
                  <p className="text-sm text-gray-500">
                    Submitted: {new Date(priorAuth.submittedAt).toLocaleString()}
                  </p>
                )}
                {priorAuth.decisionDate && (
                  <p className="text-sm text-gray-500">
                    Decision Date: {new Date(priorAuth.decisionDate).toLocaleString()}
                  </p>
                )}
              </div>
            </div>

            {/* Denial Information */}
            {priorAuth.status === 'denied' && priorAuth.denialReason && (
              <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-start">
                  <XCircle className="h-6 w-6 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-red-900 mb-2">
                      Denial Reason
                    </h4>
                    <p className="text-sm text-red-700">{priorAuth.denialReason}</p>
                    {priorAuth.missingData && priorAuth.missingData.length > 0 && (
                      <div className="mt-4">
                        <h5 className="text-sm font-medium text-red-900 mb-2">
                          Missing or Incorrect Information:
                        </h5>
                        <ul className="list-disc list-inside space-y-1">
                          {priorAuth.missingData.map((item, index) => (
                            <li key={index} className="text-sm text-red-700">{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Missing Data Warning */}
            {priorAuth.missingData && priorAuth.missingData.length > 0 && priorAuth.status !== 'denied' && (
              <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start">
                  <AlertCircle className="h-6 w-6 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-yellow-900 mb-2">
                      Additional Information Required
                    </h4>
                    <ul className="list-disc list-inside space-y-1">
                      {priorAuth.missingData.map((item, index) => (
                        <li key={index} className="text-sm text-yellow-700">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Rework Required */}
            {priorAuth.reworkRequired && (
              <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start">
                  <RefreshCw className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-blue-900 mb-2">
                      Rework Required
                    </h4>
                    <p className="text-sm text-blue-700 mb-4">
                      This PA request requires corrections before resubmission. Review the issues
                      above and update the necessary documents or information.
                    </p>
                    <button className="btn-primary text-sm">
                      Start Rework Process
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Compliance Packet */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Compliance Packet
        </h2>
        <p className="text-sm text-gray-600 mb-4">
          The following documents and data will be submitted with the PA request:
        </p>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-sm font-medium text-gray-900">
                Sales Order & Case Information
              </span>
            </div>
            <CheckCircle className="h-5 w-5 text-green-600" />
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-sm font-medium text-gray-900">
                Eligibility Verification Results
              </span>
            </div>
            <CheckCircle className="h-5 w-5 text-green-600" />
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-sm font-medium text-gray-900">
                Prescription Documents (3)
              </span>
            </div>
            <CheckCircle className="h-5 w-5 text-green-600" />
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-sm font-medium text-gray-900">
                Clinical Notes & LMN
              </span>
            </div>
            <CheckCircle className="h-5 w-5 text-green-600" />
          </div>
        </div>
      </div>

      {/* Submission Details */}
      {priorAuth.status !== 'not-started' && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Submission Details
          </h3>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Submission Method</dt>
              <dd className="mt-1 text-sm text-gray-900">Payer Portal (Automated)</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Payer Portal</dt>
              <dd className="mt-1 text-sm text-gray-900">Blue Cross Blue Shield Portal</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Tracking Number</dt>
              <dd className="mt-1 text-sm text-gray-900">PA-2024-001234</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Last Status Check</dt>
              <dd className="mt-1 text-sm text-gray-900">
                {new Date().toLocaleString()}
              </dd>
            </div>
          </dl>
        </div>
      )}

      {/* AI-Powered Features */}
      <div className="card bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100">
              <AlertCircle className="h-6 w-6 text-primary-600" />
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
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-3">
                <div className="text-sm font-medium text-gray-900">Status Monitoring</div>
                <div className="text-xs text-gray-600 mt-1">
                  Continuous polling for PA updates
                </div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="text-sm font-medium text-gray-900">Gap Detection</div>
                <div className="text-xs text-gray-600 mt-1">
                  AI identifies missing/incorrect data
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
