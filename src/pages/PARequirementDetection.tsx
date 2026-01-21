import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  Shield,
  CheckCircle,
  XCircle,
  AlertCircle,
  ArrowRight,
  RefreshCw,
  Brain,
  Settings,
  CheckSquare,
  XSquare
} from 'lucide-react'
import { PARequirement } from '../types'

// Mock PA requirements
const mockRequirements: PARequirement[] = [
  {
    id: '1',
    caseId: '1',
    requirement: 'Prior Authorization Required',
    source: 'rules-engine',
    confidence: 100,
    status: 'required',
    checked: true,
  },
  {
    id: '2',
    caseId: '1',
    requirement: 'Clinical Documentation Required',
    source: 'hybrid',
    confidence: 95,
    status: 'required',
    checked: true,
  },
  {
    id: '3',
    caseId: '1',
    requirement: 'Letter of Medical Necessity Required',
    source: 'rules-engine',
    confidence: 100,
    status: 'required',
    checked: true,
  },
  {
    id: '4',
    caseId: '1',
    requirement: 'Face-to-Face Visit Documentation',
    source: 'ai-detection',
    confidence: 78,
    status: 'required',
    checked: true,
  },
  {
    id: '5',
    caseId: '1',
    requirement: 'Functional Limitation Assessment',
    source: 'hybrid',
    confidence: 85,
    status: 'required',
    checked: false,
  },
  {
    id: '6',
    caseId: '1',
    requirement: 'Home Assessment Report',
    source: 'ai-detection',
    confidence: 65,
    status: 'unknown',
    checked: false,
  },
]

const sourceLabels = {
  'rules-engine': 'Rules Engine',
  'ai-detection': 'AI Detection',
  'hybrid': 'Hybrid (Rules + AI)',
}

const sourceIcons = {
  'rules-engine': Settings,
  'ai-detection': Brain,
  'hybrid': RefreshCw,
}

const sourceColors = {
  'rules-engine': 'text-blue-600 bg-blue-50',
  'ai-detection': 'text-purple-600 bg-purple-50',
  'hybrid': 'text-orange-600 bg-orange-50',
}

export default function PARequirementDetection() {
  const { caseId } = useParams()
  const [requirements, setRequirements] = useState<PARequirement[]>(mockRequirements)

  const toggleRequirement = (id: string) => {
    setRequirements(requirements.map(req =>
      req.id === id ? { ...req, checked: !req.checked } : req
    ))
  }

  const getStatusBadge = (status: PARequirement['status']) => {
    const badges = {
      required: <span className="status-badge status-approved">Required</span>,
      'not-required': <span className="status-badge status-denied">Not Required</span>,
      unknown: <span className="status-badge status-pending">Unknown</span>,
    }
    return badges[status]
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600'
    if (confidence >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const stats = {
    total: requirements.length,
    required: requirements.filter(r => r.status === 'required').length,
    checked: requirements.filter(r => r.checked).length,
    highConfidence: requirements.filter(r => r.confidence >= 90).length,
    hybrid: requirements.filter(r => r.source === 'hybrid').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">PA Requirement Detection</h1>
          <p className="mt-2 text-sm text-gray-600">
            Hybrid Rules + AI detection of prior authorization requirements
          </p>
        </div>
        <button className="btn-secondary flex items-center">
          <RefreshCw className="mr-2 h-5 w-5" />
          Re-evaluate
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-5">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Shield className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Requirements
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
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Required
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.required}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckSquare className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Checked
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.checked}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Brain className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  High Confidence
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.highConfidence}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <RefreshCw className="h-8 w-8 text-orange-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Hybrid Detection
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {stats.hybrid}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Requirement Checklist */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Requirement Checklist</h2>
          <div className="text-sm text-gray-600">
            {stats.checked} of {stats.total} checked
          </div>
        </div>

        <div className="space-y-3">
          {requirements.map((req) => {
            const SourceIcon = sourceIcons[req.source]
            return (
              <div
                key={req.id}
                className={`border rounded-lg p-4 ${
                  req.checked ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-start">
                  <button
                    onClick={() => toggleRequirement(req.id)}
                    className="flex-shrink-0 mr-4 mt-1"
                  >
                    {req.checked ? (
                      <CheckSquare className="h-6 w-6 text-green-600" />
                    ) : (
                      <XSquare className="h-6 w-6 text-gray-400" />
                    )}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-sm font-medium text-gray-900">
                        {req.requirement}
                      </h3>
                      {getStatusBadge(req.status)}
                      <span className={`text-xs px-2 py-1 rounded ${sourceColors[req.source]}`}>
                        <SourceIcon className="h-3 w-3 inline mr-1" />
                        {sourceLabels[req.source]}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>
                        Confidence: <span className={`font-medium ${getConfidenceColor(req.confidence)}`}>
                          {req.confidence}%
                        </span>
                      </span>
                      {req.source === 'hybrid' && (
                        <span className="text-xs text-gray-400">
                          Combined rules engine and AI analysis
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Detection Methods */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center mb-4">
            <Settings className="h-6 w-6 text-blue-600 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">Rules Engine</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Deterministic rules based on payer, state, HCPCS code, and equipment type.
            Provides 100% confidence when rules match.
          </p>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
              <span className="text-sm text-gray-700">Rules Loaded</span>
              <span className="text-sm font-medium text-blue-600">1,247</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
              <span className="text-sm text-gray-700">Matches Found</span>
              <span className="text-sm font-medium text-gray-900">3</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center mb-4">
            <Brain className="h-6 w-6 text-purple-600 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">AI Detection</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            LLM-powered analysis of payer documentation, portal text, and historical patterns.
            Provides confidence scores for uncertain cases.
          </p>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-purple-50 rounded">
              <span className="text-sm text-gray-700">AI Confidence</span>
              <span className="text-sm font-medium text-purple-600">65-78%</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-purple-50 rounded">
              <span className="text-sm text-gray-700">Detections</span>
              <span className="text-sm font-medium text-gray-900">2</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center mb-4">
            <RefreshCw className="h-6 w-6 text-orange-600 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">Hybrid Approach</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Combines rules engine certainty with AI interpretation for complex cases.
            Provides higher confidence than AI alone.
          </p>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
              <span className="text-sm text-gray-700">Hybrid Confidence</span>
              <span className="text-sm font-medium text-orange-600">85-95%</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
              <span className="text-sm text-gray-700">Detections</span>
              <span className="text-sm font-medium text-gray-900">2</span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="card">
        <div className="flex justify-end space-x-3">
          <Link
            to={`/cases/${caseId}/prior-auth`}
            className="btn-secondary"
          >
            View PA Submission
          </Link>
          <Link
            to={`/cases/${caseId}/compliance`}
            className="btn-primary flex items-center"
          >
            Review Compliance
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
