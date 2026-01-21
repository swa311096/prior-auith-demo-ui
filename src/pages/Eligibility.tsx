import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { 
  UserCheck, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  RefreshCw,
  Clock,
  Shield
} from 'lucide-react'
import { EligibilityResult } from '../types'

// Mock eligibility data
const mockEligibility: EligibilityResult = {
  verified: true,
  verifiedAt: '2024-01-16T14:20:00Z',
  coverageStatus: 'pa-required',
  remainingBenefits: '$2,500 remaining',
  paRequired: true,
  notes: 'Patient is eligible for DME coverage. Prior authorization is required for HCPCS code E1390.',
}

export default function Eligibility() {
  const { caseId } = useParams()
  const [eligibility, setEligibility] = useState<EligibilityResult>(mockEligibility)
  const [isVerifying, setIsVerifying] = useState(false)

  const handleVerify = async () => {
    setIsVerifying(true)
    // Simulate API call
    setTimeout(() => {
      setEligibility({
        ...eligibility,
        verified: true,
        verifiedAt: new Date().toISOString(),
      })
      setIsVerifying(false)
    }, 2000)
  }

  const getCoverageStatusBadge = (status: EligibilityResult['coverageStatus']) => {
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
        <button
          onClick={handleVerify}
          disabled={isVerifying}
          className="btn-primary flex items-center"
        >
          <RefreshCw className={`mr-2 h-5 w-5 ${isVerifying ? 'animate-spin' : ''}`} />
          {isVerifying ? 'Verifying...' : 'Verify Eligibility'}
        </button>
      </div>

      {/* Eligibility Status */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Eligibility Status
          </h2>
          {eligibility.verified && (
            <div className="flex items-center text-sm text-gray-500">
              <Clock className="h-4 w-4 mr-1" />
              Verified: {eligibility.verifiedAt && new Date(eligibility.verifiedAt).toLocaleString()}
            </div>
          )}
        </div>

        {eligibility.verified ? (
          <div className="space-y-6">
            {/* Status Card */}
            <div className={`p-6 rounded-lg border-2 ${
              eligibility.coverageStatus === 'covered'
                ? 'bg-green-50 border-green-200'
                : eligibility.coverageStatus === 'pa-required'
                ? 'bg-yellow-50 border-yellow-200'
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  {eligibility.coverageStatus === 'covered' ? (
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  ) : eligibility.coverageStatus === 'pa-required' ? (
                    <AlertCircle className="h-8 w-8 text-yellow-600" />
                  ) : (
                    <XCircle className="h-8 w-8 text-red-600" />
                  )}
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Coverage Status: {getCoverageStatusBadge(eligibility.coverageStatus)}
                  </h3>
                  {eligibility.remainingBenefits && (
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Remaining Benefits:</span>{' '}
                      {eligibility.remainingBenefits}
                    </p>
                  )}
                  {eligibility.notes && (
                    <p className="mt-2 text-sm text-gray-600">{eligibility.notes}</p>
                  )}
                </div>
              </div>
            </div>

            {/* PA Requirement */}
            {eligibility.paRequired && (
              <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start">
                  <Shield className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-blue-900">
                      Prior Authorization Required
                    </h4>
                    <p className="mt-1 text-sm text-blue-700">
                      This equipment requires prior authorization before coverage can be approved.
                      Proceed to the Prior Authorization section to submit the request.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Eligibility Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">
                  Verification Details
                </h4>
                <dl className="space-y-2">
                  <div className="flex justify-between">
                    <dt className="text-sm text-gray-500">Verification Status</dt>
                    <dd className="text-sm font-medium text-gray-900">
                      {eligibility.verified ? 'Verified' : 'Not Verified'}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-sm text-gray-500">Coverage Status</dt>
                    <dd className="text-sm font-medium text-gray-900">
                      {eligibility.coverageStatus.replace('-', ' ').toUpperCase()}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-sm text-gray-500">PA Required</dt>
                    <dd className="text-sm font-medium text-gray-900">
                      {eligibility.paRequired ? 'Yes' : 'No'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">
                  Benefits Information
                </h4>
                <dl className="space-y-2">
                  {eligibility.remainingBenefits && (
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-500">Remaining Benefits</dt>
                      <dd className="text-sm font-medium text-gray-900">
                        {eligibility.remainingBenefits}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-sm text-gray-500">DME Coverage</dt>
                    <dd className="text-sm font-medium text-green-600">Active</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-sm text-gray-500">State Rules</dt>
                    <dd className="text-sm font-medium text-gray-900">CA - Applied</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <UserCheck className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              Eligibility Not Verified
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Click "Verify Eligibility" to check patient coverage and benefits.
            </p>
          </div>
        )}
      </div>

      {/* Integration Status */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Integration Status
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
              <span className="text-sm font-medium text-gray-900">
                Payer API Connection
              </span>
            </div>
            <span className="text-sm text-gray-600">Active</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
              <span className="text-sm font-medium text-gray-900">
                Rules Engine
              </span>
            </div>
            <span className="text-sm text-gray-600">Loaded</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
              <span className="text-sm font-medium text-gray-900">
                AI Interpretation
              </span>
            </div>
            <span className="text-sm text-gray-600">Ready</span>
          </div>
        </div>
      </div>

      {/* AI Interpretation */}
      <div className="card bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100">
              <AlertCircle className="h-6 w-6 text-primary-600" />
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
