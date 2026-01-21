import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText,
  FileX,
  Clock,
  ArrowRight,
  Upload,
  CheckSquare,
  XSquare,
  AlertTriangle
} from 'lucide-react'
import { ComplianceGap, Document } from '../types'

// Mock compliance gaps
const mockGaps: ComplianceGap[] = [
  {
    id: '1',
    caseId: '1',
    type: 'missing-document',
    documentType: 'Letter of Medical Necessity',
    description: 'LMN is required for this HCPCS code but not provided',
    severity: 'high',
    status: 'open',
  },
  {
    id: '2',
    caseId: '1',
    type: 'missing-field',
    documentType: 'Prescription',
    fieldName: 'Provider Signature',
    description: 'Prescription document is missing provider signature',
    severity: 'high',
    status: 'open',
  },
  {
    id: '3',
    caseId: '1',
    type: 'invalid-field',
    documentType: 'Clinical Note',
    fieldName: 'Date',
    description: 'Clinical note date is more than 6 months old',
    severity: 'medium',
    status: 'open',
  },
  {
    id: '4',
    caseId: '1',
    type: 'expired-document',
    documentType: 'Face-to-Face Order',
    description: 'Face-to-face order has expired (valid for 6 months)',
    severity: 'high',
    status: 'in-progress',
  },
  {
    id: '5',
    caseId: '1',
    type: 'missing-field',
    documentType: 'Prescription',
    fieldName: 'Equipment Quantity',
    description: 'Quantity field is missing from prescription',
    severity: 'low',
    status: 'resolved',
    resolvedAt: '2024-01-16T10:00:00Z',
  },
]

// Mock documents for comparison
const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Prescription_JohnDoe_2024.pdf',
    type: 'prescription',
    uploadedAt: '2024-01-15T10:30:00Z',
    status: 'processed',
    complianceStatus: 'non-compliant',
  },
  {
    id: '2',
    name: 'Clinical_Note_JohnDoe.pdf',
    type: 'clinical-note',
    uploadedAt: '2024-01-15T11:00:00Z',
    status: 'processed',
    complianceStatus: 'review-needed',
  },
  {
    id: '3',
    name: 'LMN_JohnDoe.pdf',
    type: 'lmn',
    uploadedAt: '2024-01-15T11:30:00Z',
    status: 'processed',
    complianceStatus: 'compliant',
  },
]

const requiredDocuments = [
  { type: 'Prescription', status: 'provided', compliant: false },
  { type: 'Clinical Note', status: 'provided', compliant: false },
  { type: 'Letter of Medical Necessity', status: 'missing', compliant: false },
  { type: 'Face-to-Face Order', status: 'expired', compliant: false },
]

const requiredFields = [
  { field: 'Patient Name', status: 'present', compliant: true },
  { field: 'Provider Signature', status: 'missing', compliant: false },
  { field: 'Date', status: 'present', compliant: false },
  { field: 'Equipment Type', status: 'present', compliant: true },
  { field: 'HCPCS Code', status: 'present', compliant: true },
  { field: 'Quantity', status: 'missing', compliant: false },
]

export default function ComplianceEvaluation() {
  const { caseId } = useParams()
  const [gaps, setGaps] = useState<ComplianceGap[]>(mockGaps)
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'in-progress' | 'resolved'>('all')
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'high' | 'medium' | 'low'>('all')

  const filteredGaps = gaps.filter(gap => {
    const matchesStatus = filterStatus === 'all' || gap.status === filterStatus
    const matchesSeverity = filterSeverity === 'all' || gap.severity === filterSeverity
    return matchesStatus && matchesSeverity
  })

  const getSeverityBadge = (severity: ComplianceGap['severity']) => {
    const badges = {
      low: <span className="text-xs px-2 py-1 rounded-full font-medium text-gray-600 bg-gray-100">Low</span>,
      medium: <span className="text-xs px-2 py-1 rounded-full font-medium text-yellow-600 bg-yellow-100">Medium</span>,
      high: <span className="text-xs px-2 py-1 rounded-full font-medium text-red-600 bg-red-100">High</span>,
    }
    return badges[severity]
  }

  const getStatusBadge = (status: ComplianceGap['status']) => {
    const badges = {
      open: <span className="status-badge status-pending">Open</span>,
      'in-progress': <span className="status-badge status-in-progress">In Progress</span>,
      resolved: <span className="status-badge status-approved">Resolved</span>,
    }
    return badges[status]
  }

  const getGapTypeIcon = (type: ComplianceGap['type']) => {
    switch (type) {
      case 'missing-document':
        return <FileX className="h-5 w-5 text-red-600" />
      case 'missing-field':
        return <AlertCircle className="h-5 w-5 text-yellow-600" />
      case 'invalid-field':
        return <AlertTriangle className="h-5 w-5 text-orange-600" />
      case 'expired-document':
        return <Clock className="h-5 w-5 text-red-600" />
    }
  }

  const stats = {
    total: gaps.length,
    open: gaps.filter(g => g.status === 'open').length,
    inProgress: gaps.filter(g => g.status === 'in-progress').length,
    resolved: gaps.filter(g => g.status === 'resolved').length,
    high: gaps.filter(g => g.severity === 'high').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Compliance Evaluation</h1>
          <p className="mt-2 text-sm text-gray-600">
            Review compliance gaps, missing documents, and required fields
          </p>
        </div>
        <Link
          to={`/cases/${caseId}/documents`}
          className="btn-primary flex items-center"
        >
          <Upload className="mr-2 h-5 w-5" />
          Upload Documents
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-5">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertCircle className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Gaps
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
              <XCircle className="h-8 w-8 text-red-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Open
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.open}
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
                  Resolved
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.resolved}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  High Priority
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.high}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Status Overview */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Compliance Status Overview
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Required Documents */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Required Documents
            </h3>
            <div className="space-y-2">
              {requiredDocuments.map((doc, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    doc.compliant ? 'bg-green-50' : 'bg-red-50'
                  }`}
                >
                  <div className="flex items-center">
                    {doc.compliant ? (
                      <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600 mr-3" />
                    )}
                    <span className="text-sm font-medium text-gray-900">{doc.type}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    doc.status === 'provided' ? 'bg-green-100 text-green-700' :
                    doc.status === 'missing' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Required Fields */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Required Fields
            </h3>
            <div className="space-y-2">
              {requiredFields.map((field, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    field.compliant ? 'bg-green-50' : 'bg-red-50'
                  }`}
                >
                  <div className="flex items-center">
                    {field.compliant ? (
                      <CheckSquare className="h-5 w-5 text-green-600 mr-3" />
                    ) : (
                      <XSquare className="h-5 w-5 text-red-600 mr-3" />
                    )}
                    <span className="text-sm font-medium text-gray-900">{field.field}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    field.status === 'present' ? 'bg-green-100 text-green-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {field.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex space-x-4">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Severities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      {/* Gap List */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Gap List</h2>
          <button className="btn-secondary text-sm">Export Gap Report</button>
        </div>

        <div className="space-y-4">
          {filteredGaps.map((gap) => (
            <div
              key={gap.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-red-50">
                      {getGapTypeIcon(gap.type)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-sm font-medium text-gray-900">
                        {gap.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </span>
                      {getSeverityBadge(gap.severity)}
                      {getStatusBadge(gap.status)}
                    </div>
                    {gap.documentType && (
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="font-medium">Document:</span> {gap.documentType}
                      </p>
                    )}
                    {gap.fieldName && (
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="font-medium">Field:</span> {gap.fieldName}
                      </p>
                    )}
                    <p className="text-sm text-gray-700 mb-2">{gap.description}</p>
                    {gap.resolvedAt && (
                      <p className="text-xs text-gray-500">
                        Resolved: {new Date(gap.resolvedAt).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  {gap.status === 'open' && (
                    <button className="btn-primary text-sm">
                      Resolve
                    </button>
                  )}
                  <Link
                    to={`/cases/${caseId}/documents`}
                    className="btn-secondary text-sm flex items-center"
                  >
                    View Documents
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Comparison */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Detailed Compliance Comparison
        </h2>
        <div className="space-y-4">
          {mockDocuments.map((doc) => (
            <div
              key={doc.id}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-sm font-medium text-gray-900">{doc.name}</span>
                </div>
                {doc.complianceStatus === 'compliant' ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : doc.complianceStatus === 'non-compliant' ? (
                  <XCircle className="h-5 w-5 text-red-600" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-yellow-600" />
                )}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Status:</span>
                  <span className={`ml-2 font-medium ${
                    doc.complianceStatus === 'compliant' ? 'text-green-600' :
                    doc.complianceStatus === 'non-compliant' ? 'text-red-600' :
                    'text-yellow-600'
                  }`}>
                    {doc.complianceStatus?.replace('-', ' ')}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Type:</span>
                  <span className="ml-2 font-medium text-gray-900">{doc.type}</span>
                </div>
                <div>
                  <span className="text-gray-500">Uploaded:</span>
                  <span className="ml-2 font-medium text-gray-900">
                    {new Date(doc.uploadedAt).toLocaleDateString()}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Processing:</span>
                  <span className="ml-2 font-medium text-gray-900 capitalize">{doc.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
