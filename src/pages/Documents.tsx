import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Download,
  Eye,
  X
} from 'lucide-react'
import { Document } from '../types'

// Mock documents
const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Prescription_JohnDoe_2024.pdf',
    type: 'prescription',
    uploadedAt: '2024-01-15T10:30:00Z',
    status: 'processed',
    extractedFields: {
      patientName: 'John Doe',
      doctorName: 'Dr. Smith',
      date: '2024-01-10',
      equipment: 'Oxygen Concentrator',
      hcpcsCode: 'E1390',
    },
    complianceStatus: 'compliant',
  },
  {
    id: '2',
    name: 'Clinical_Note_JohnDoe.pdf',
    type: 'clinical-note',
    uploadedAt: '2024-01-15T11:00:00Z',
    status: 'processed',
    extractedFields: {
      diagnosis: 'COPD',
      medicalNecessity: 'Yes',
      date: '2024-01-08',
    },
    complianceStatus: 'compliant',
  },
  {
    id: '3',
    name: 'LMN_JohnDoe.pdf',
    type: 'lmn',
    uploadedAt: '2024-01-15T11:30:00Z',
    status: 'processed',
    extractedFields: {
      functionalLimitation: 'Severe',
      mobility: 'Limited',
      date: '2024-01-09',
    },
    complianceStatus: 'review-needed',
  },
  {
    id: '4',
    name: 'FaceToFace_JohnDoe.pdf',
    type: 'face-to-face',
    uploadedAt: '2024-01-15T12:00:00Z',
    status: 'pending',
    complianceStatus: 'non-compliant',
  },
]

const documentTypeLabels = {
  prescription: 'Prescription',
  'clinical-note': 'Clinical Note',
  lmn: 'Letter of Medical Necessity',
  'face-to-face': 'Face-to-Face Order',
  other: 'Other',
}

export default function Documents() {
  const { caseId } = useParams()
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [documents] = useState<Document[]>(mockDocuments)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles([...uploadedFiles, ...Array.from(e.target.files)])
    }
  }

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index))
  }

  const getStatusIcon = (status: Document['status']) => {
    switch (status) {
      case 'processed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'error':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <AlertCircle className="h-5 w-5 text-yellow-600" />
    }
  }

  const getComplianceBadge = (status?: Document['complianceStatus']) => {
    if (!status) return null
    switch (status) {
      case 'compliant':
        return <span className="status-badge status-approved">Compliant</span>
      case 'non-compliant':
        return <span className="status-badge status-denied">Non-Compliant</span>
      case 'review-needed':
        return <span className="status-badge status-pending">Review Needed</span>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Document Ingestion</h1>
          <p className="mt-2 text-sm text-gray-600">
            Upload, classify, and extract data from documents
          </p>
        </div>
      </div>

      {/* Upload Section */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Upload Documents
        </h2>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8">
          <div className="text-center">
            <Upload className="mx-auto h-12 w-12 text-gray-400" />
            <div className="mt-4">
              <label className="cursor-pointer">
                <span className="btn-primary inline-flex items-center">
                  <Upload className="mr-2 h-5 w-5" />
                  Select Files
                </span>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              <p className="mt-2 text-sm text-gray-500">
                PDF, JPG, PNG up to 10MB each. Supports prescriptions, clinical notes, LMN, and face-to-face orders.
              </p>
            </div>
          </div>
        </div>

        {uploadedFiles.length > 0 && (
          <div className="mt-4 space-y-2">
            <h3 className="text-sm font-medium text-gray-700 mb-2">
              Files to Upload:
            </h3>
            {uploadedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <span className="text-sm text-gray-700">{file.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            ))}
            <button className="btn-primary mt-4">Process Documents</button>
          </div>
        )}
      </div>

      {/* Document List */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Processed Documents ({documents.length})
          </h2>
          <div className="flex space-x-2">
            <button className="btn-secondary text-sm">
              Bulk Actions
            </button>
            <button className="btn-secondary text-sm">
              Export All
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50">
                      <FileText className="h-6 w-6 text-primary-600" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-sm font-medium text-gray-900">
                        {doc.name}
                      </h3>
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        {documentTypeLabels[doc.type]}
                      </span>
                      {getComplianceBadge(doc.complianceStatus)}
                    </div>
                    <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                      <span>Uploaded: {new Date(doc.uploadedAt).toLocaleString()}</span>
                      <span className="flex items-center">
                        {getStatusIcon(doc.status)}
                        <span className="ml-1 capitalize">{doc.status}</span>
                      </span>
                    </div>

                    {/* Extracted Fields */}
                    {doc.extractedFields && (
                      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                        <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                          Extracted Fields
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                          {Object.entries(doc.extractedFields).map(([key, value]) => (
                            <div key={key}>
                              <span className="text-xs text-gray-500">{key}:</span>
                              <span className="ml-1 text-xs font-medium text-gray-900">
                                {String(value)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Compliance Issues */}
                    {doc.complianceStatus === 'non-compliant' && (
                      <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-start">
                          <AlertCircle className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-red-900">
                              Compliance Issues Detected
                            </p>
                            <p className="text-sm text-red-700 mt-1">
                              Missing provider signature or date mismatch detected. Please review.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                    <Eye className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                    <Download className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Processing Summary */}
      <div className="card bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100">
              <AlertCircle className="h-6 w-6 text-primary-600" />
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">
              AI Document Processing
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Documents are automatically classified, key fields are extracted using OCR and AI,
              and compliance checks are performed. Contradictions (e.g., date mismatches) are
              flagged for review.
            </p>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-3">
                <div className="text-2xl font-bold text-primary-600">
                  {documents.filter(d => d.status === 'processed').length}
                </div>
                <div className="text-sm text-gray-600">Processed</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="text-2xl font-bold text-green-600">
                  {documents.filter(d => d.complianceStatus === 'compliant').length}
                </div>
                <div className="text-sm text-gray-600">Compliant</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="text-2xl font-bold text-yellow-600">
                  {documents.filter(d => d.complianceStatus === 'review-needed' || d.complianceStatus === 'non-compliant').length}
                </div>
                <div className="text-sm text-gray-600">Needs Review</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
