import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  FileText,
  Upload,
  CheckCircle,
  XCircle,
  AlertCircle,
  ArrowRight,
  Search,
  Filter,
  Download,
  Eye,
  Clock,
  TrendingUp
} from 'lucide-react'
import { Case, Document } from '../types'

// Mock cases in document ingestion step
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

const mockDocuments: Record<string, Document[]> = {
  '1': [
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
  ],
  '4': [
    {
      id: '3',
      name: 'Prescription_MaryWilliams.pdf',
      type: 'prescription',
      uploadedAt: '2024-01-16T08:00:00Z',
      status: 'pending',
    },
  ],
}

export default function DocumentIngestion() {
  const [cases] = useState<Case[]>(mockCases)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'in-progress' | 'completed'>('all')

  const filteredCases = cases.filter(caseItem => {
    const matchesSearch = searchQuery === '' || 
      caseItem.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseItem.patientName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === 'all' || caseItem.status === filterStatus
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

  const stats = {
    total: cases.length,
    pending: cases.filter(c => c.status === 'pending').length,
    inProgress: cases.filter(c => c.status === 'in-progress').length,
    processed: cases.reduce((acc, c) => acc + (mockDocuments[c.id]?.filter(d => d.status === 'processed').length || 0), 0),
    compliant: cases.reduce((acc, c) => acc + (mockDocuments[c.id]?.filter(d => d.complianceStatus === 'compliant').length || 0), 0),
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Document Ingestion</h1>
          <p className="mt-2 text-sm text-gray-600">
            Upload, classify, and extract data from documents using AI
          </p>
        </div>
        <button className="btn-primary flex items-center">
          <Upload className="mr-2 h-5 w-5" />
          Bulk Upload
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-5">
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
              <TrendingUp className="h-8 w-8 text-blue-600" />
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
                  Processed
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.processed}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertCircle className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Compliant
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.compliant}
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
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Cases List */}
      <div className="card">
        <div className="space-y-4">
          {filteredCases.map((caseItem) => {
            const documents = mockDocuments[caseItem.id] || []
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

                    {/* Documents Preview */}
                    {documents.length > 0 && (
                      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-xs font-semibold text-gray-700 uppercase">
                            Documents ({documents.length})
                          </h4>
                          <Link
                            to={`/cases/${caseItem.id}/documents`}
                            className="text-xs text-primary-600 hover:text-primary-700"
                          >
                            View All
                          </Link>
                        </div>
                        <div className="space-y-2">
                          {documents.slice(0, 3).map((doc) => (
                            <div key={doc.id} className="flex items-center justify-between text-sm">
                              <div className="flex items-center">
                                <FileText className="h-4 w-4 text-gray-400 mr-2" />
                                <span className="text-gray-700">{doc.name}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                {doc.status === 'processed' && (
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                )}
                                {doc.status === 'pending' && (
                                  <Clock className="h-4 w-4 text-yellow-600" />
                                )}
                                {doc.complianceStatus === 'non-compliant' && (
                                  <XCircle className="h-4 w-4 text-red-600" />
                                )}
                                {doc.complianceStatus === 'review-needed' && (
                                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <Link
                      to={`/cases/${caseItem.id}/documents`}
                      className="btn-primary text-sm flex items-center"
                    >
                      <Upload className="mr-1 h-4 w-4" />
                      Upload
                    </Link>
                    <Link
                      to={`/cases/${caseItem.id}`}
                      className="btn-secondary text-sm flex items-center"
                    >
                      View Case
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* AI Processing Info */}
      <div className="card bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100">
              <FileText className="h-6 w-6 text-primary-600" />
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">
              AI-Powered Document Processing
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Documents are automatically classified, key fields are extracted using OCR and AI,
              and compliance checks are performed. Contradictions (e.g., date mismatches) are
              flagged for review.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
