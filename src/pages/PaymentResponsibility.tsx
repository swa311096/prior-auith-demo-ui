import { useParams } from 'react-router-dom'
import { 
  DollarSign, 
  User, 
  Building2,
  CheckCircle,
  AlertCircle,
  FileText
} from 'lucide-react'
import { PaymentResponsibility } from '../types'

// Mock payment data
const mockPayment: PaymentResponsibility = {
  primaryPayer: 'Blue Cross Blue Shield',
  secondaryPayer: 'Medicare',
  tertiaryPayer: undefined,
  patientResponsibility: 250.00,
  payerResponsibility: 2250.00,
  totalCost: 2500.00,
}

export default function PaymentResponsibilityPage() {
  const { caseId } = useParams()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Payment Responsibility</h1>
        <p className="mt-2 text-sm text-gray-600">
          View payment allocation and payer hierarchy
        </p>
      </div>

      {/* Payment Summary */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Payment Allocation Summary
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center mb-3">
              <DollarSign className="h-6 w-6 text-blue-600 mr-2" />
              <h3 className="text-sm font-semibold text-gray-900">Total Cost</h3>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              ${mockPayment.totalCost.toFixed(2)}
            </div>
          </div>
          <div className="p-6 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center mb-3">
              <Building2 className="h-6 w-6 text-green-600 mr-2" />
              <h3 className="text-sm font-semibold text-gray-900">Payer Responsibility</h3>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              ${mockPayment.payerResponsibility.toFixed(2)}
            </div>
            <div className="text-sm text-gray-600 mt-2">
              {(mockPayment.payerResponsibility / mockPayment.totalCost * 100).toFixed(1)}% of total
            </div>
          </div>
          <div className="p-6 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex items-center mb-3">
              <User className="h-6 w-6 text-yellow-600 mr-2" />
              <h3 className="text-sm font-semibold text-gray-900">Patient Responsibility</h3>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              ${mockPayment.patientResponsibility.toFixed(2)}
            </div>
            <div className="text-sm text-gray-600 mt-2">
              {(mockPayment.patientResponsibility / mockPayment.totalCost * 100).toFixed(1)}% of total
            </div>
          </div>
        </div>
      </div>

      {/* Payer Hierarchy */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Payer Hierarchy
        </h2>
        <div className="space-y-4">
          {/* Primary Payer */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white font-bold mr-4">
                  1
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">Primary Payer</h3>
                  <p className="text-sm text-gray-600">{mockPayment.primaryPayer}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-gray-900">
                  ${mockPayment.payerResponsibility.toFixed(2)}
                </div>
                <div className="text-xs text-gray-500">Primary Coverage</div>
              </div>
            </div>
          </div>

          {/* Secondary Payer */}
          {mockPayment.secondaryPayer && (
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500 text-white font-bold mr-4">
                    2
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Secondary Payer</h3>
                    <p className="text-sm text-gray-600">{mockPayment.secondaryPayer}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900">$0.00</div>
                  <div className="text-xs text-gray-500">No Secondary Coverage</div>
                </div>
              </div>
            </div>
          )}

          {/* Tertiary Payer */}
          {mockPayment.tertiaryPayer && (
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-500 text-white font-bold mr-4">
                    3
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Tertiary Payer</h3>
                    <p className="text-sm text-gray-600">{mockPayment.tertiaryPayer}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900">$0.00</div>
                  <div className="text-xs text-gray-500">No Tertiary Coverage</div>
                </div>
              </div>
            </div>
          )}

          {/* Patient Responsibility */}
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <User className="h-10 w-10 text-yellow-600 mr-4" />
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">Patient Responsibility</h3>
                  <p className="text-sm text-gray-600">Based on benefit design</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-gray-900">
                  ${mockPayment.patientResponsibility.toFixed(2)}
                </div>
                <div className="text-xs text-gray-500">Co-pay / Deductible</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefit Design Details */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Benefit Design Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-3">
              Primary Payer Benefits
            </h4>
            <dl className="space-y-2">
              <div className="flex justify-between">
                <dt className="text-sm text-gray-500">Coverage Type</dt>
                <dd className="text-sm font-medium text-gray-900">DME</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-sm text-gray-500">Co-insurance</dt>
                <dd className="text-sm font-medium text-gray-900">90%</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-sm text-gray-500">Deductible</dt>
                <dd className="text-sm font-medium text-gray-900">$250</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-sm text-gray-500">Out-of-Pocket Max</dt>
                <dd className="text-sm font-medium text-gray-900">$5,000</dd>
              </div>
            </dl>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-3">
              Payment Calculation
            </h4>
            <dl className="space-y-2">
              <div className="flex justify-between">
                <dt className="text-sm text-gray-500">Equipment Cost</dt>
                <dd className="text-sm font-medium text-gray-900">$2,500.00</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-sm text-gray-500">After Deductible</dt>
                <dd className="text-sm font-medium text-gray-900">$2,250.00</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-sm text-gray-500">Payer Pays (90%)</dt>
                <dd className="text-sm font-medium text-green-600">$2,025.00</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-sm text-gray-500">Patient Pays (10%)</dt>
                <dd className="text-sm font-medium text-yellow-600">$250.00</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Payment Status */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Payment Status
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
              <span className="text-sm font-medium text-gray-900">
                Prior Authorization Approved
              </span>
            </div>
            <span className="text-sm text-gray-600">Required for payment</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-blue-600 mr-3" />
              <span className="text-sm font-medium text-gray-900">
                Claim Submission Ready
              </span>
            </div>
            <span className="text-sm text-gray-600">Pending submission</span>
          </div>
        </div>
      </div>

      {/* Information */}
      <div className="card bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100">
              <AlertCircle className="h-6 w-6 text-primary-600" />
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
