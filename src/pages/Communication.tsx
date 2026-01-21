import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  Phone, 
  PhoneCall, 
  PhoneOff,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Voicemail,
  MessageSquare,
  Mail,
  User,
  FileText,
  AlertCircle,
  Plus,
  Play,
  Pause
} from 'lucide-react'
import { CallLog } from '../types'

// Mock call logs
const mockCallLogs: CallLog[] = [
  {
    id: '1',
    caseId: '1',
    phoneNumber: '(555) 123-4567',
    contactPerson: 'Dr. Smith\'s Office',
    callType: 'provider',
    callStatus: 'completed',
    scheduledAt: '2024-01-16T10:00:00Z',
    startedAt: '2024-01-16T10:05:00Z',
    completedAt: '2024-01-16T10:15:00Z',
    duration: 600,
    notes: 'Spoke with office manager. Requested missing clinical notes. Promised to send by EOD.',
    promisedItems: ['Clinical Notes', 'Updated Prescription'],
    followUpDate: '2024-01-17T10:00:00Z',
  },
  {
    id: '2',
    caseId: '1',
    phoneNumber: '(555) 123-4567',
    contactPerson: 'Dr. Smith\'s Office',
    callType: 'provider',
    callStatus: 'voicemail',
    scheduledAt: '2024-01-15T14:00:00Z',
    startedAt: '2024-01-15T14:02:00Z',
    completedAt: '2024-01-15T14:03:00Z',
    duration: 60,
    notes: 'Left voicemail requesting callback regarding missing documents.',
  },
  {
    id: '3',
    caseId: '2',
    phoneNumber: '(555) 987-6543',
    contactPerson: 'Provider Office',
    callType: 'provider',
    callStatus: 'scheduled',
    scheduledAt: '2024-01-17T09:00:00Z',
  },
]

const callTypeLabels = {
  provider: 'Provider Office',
  payer: 'Payer',
  patient: 'Patient',
}

const callStatusLabels = {
  scheduled: 'Scheduled',
  'in-progress': 'In Progress',
  completed: 'Completed',
  'no-answer': 'No Answer',
  voicemail: 'Voicemail',
  'callback-requested': 'Callback Requested',
}

export default function Communication() {
  const { caseId } = useParams()
  const [callLogs, setCallLogs] = useState<CallLog[]>(mockCallLogs)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [selectedCall, setSelectedCall] = useState<CallLog | null>(null)

  const getCallStatusBadge = (status: CallLog['callStatus']) => {
    const badges = {
      scheduled: <span className="status-badge status-pending">Scheduled</span>,
      'in-progress': <span className="status-badge status-in-progress">In Progress</span>,
      completed: <span className="status-badge status-approved">Completed</span>,
      'no-answer': <span className="status-badge status-pending">No Answer</span>,
      voicemail: <span className="status-badge status-pending">Voicemail</span>,
      'callback-requested': <span className="status-badge status-pending">Callback Requested</span>,
    }
    return badges[status]
  }

  const getCallTypeIcon = (type: CallLog['callType']) => {
    switch (type) {
      case 'provider':
        return <Phone className="h-5 w-5 text-blue-600" />
      case 'payer':
        return <PhoneCall className="h-5 w-5 text-green-600" />
      case 'patient':
        return <User className="h-5 w-5 text-purple-600" />
    }
  }

  const formatDuration = (seconds?: number) => {
    if (!seconds) return 'N/A'
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Communication & Call Management</h1>
          <p className="mt-2 text-sm text-gray-600">
            Manage provider calls, logging, scheduling, and follow-ups
          </p>
        </div>
        <button
          onClick={() => setShowScheduleModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="mr-2 h-5 w-5" />
          Schedule Call
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Phone className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Scheduled Calls
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {callLogs.filter(c => c.callStatus === 'scheduled').length}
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
                  Completed Today
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {callLogs.filter(c => c.callStatus === 'completed').length}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Voicemail className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Pending Follow-ups
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {callLogs.filter(c => c.followUpDate && new Date(c.followUpDate) > new Date()).length}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Avg Call Duration
                </dt>
                <dd className="text-2xl font-semibold text-gray-900">
                  {formatDuration(
                    Math.round(
                      callLogs
                        .filter(c => c.duration)
                        .reduce((acc, c) => acc + (c.duration || 0), 0) /
                      callLogs.filter(c => c.duration).length
                    )
                  )}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Call Logs */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Call Logs</h2>
          <div className="flex space-x-2">
            <button className="btn-secondary text-sm">Filter</button>
            <button className="btn-secondary text-sm">Export</button>
          </div>
        </div>

        <div className="space-y-4">
          {callLogs.map((call) => (
            <div
              key={call.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50">
                      {getCallTypeIcon(call.callType)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-sm font-medium text-gray-900">
                        {call.contactPerson || call.phoneNumber}
                      </h3>
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        {callTypeLabels[call.callType]}
                      </span>
                      {getCallStatusBadge(call.callStatus)}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                      <span className="flex items-center">
                        <Phone className="h-4 w-4 mr-1" />
                        {call.phoneNumber}
                      </span>
                      {call.scheduledAt && (
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(call.scheduledAt).toLocaleString()}
                        </span>
                      )}
                      {call.duration && (
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {formatDuration(call.duration)}
                        </span>
                      )}
                    </div>
                    {call.notes && (
                      <p className="text-sm text-gray-700 mt-2">{call.notes}</p>
                    )}
                    {call.promisedItems && call.promisedItems.length > 0 && (
                      <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                        <h4 className="text-xs font-semibold text-blue-900 mb-2">
                          Promised Items:
                        </h4>
                        <ul className="list-disc list-inside space-y-1">
                          {call.promisedItems.map((item, idx) => (
                            <li key={idx} className="text-sm text-blue-700">{item}</li>
                          ))}
                        </ul>
                        {call.followUpDate && (
                          <p className="text-xs text-blue-600 mt-2">
                            Follow-up: {new Date(call.followUpDate).toLocaleString()}
                          </p>
                        )}
                      </div>
                    )}
                    {call.recordingUrl && (
                      <div className="mt-2">
                        <button className="text-sm text-primary-600 hover:text-primary-700 flex items-center">
                          <Play className="h-4 w-4 mr-1" />
                          Listen to Recording
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  {call.callStatus === 'scheduled' && (
                    <button className="btn-primary text-sm">
                      Start Call
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedCall(call)}
                    className="btn-secondary text-sm"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Communication Channels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center mb-4">
            <Phone className="h-6 w-6 text-blue-600 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">Phone System</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Integrated with Twilio/Vonage for automated calling, call logging, and voicemail handling.
          </p>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-green-50 rounded">
              <span className="text-sm text-gray-700">System Status</span>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-green-50 rounded">
              <span className="text-sm text-gray-700">Calls Today</span>
              <span className="text-sm font-medium text-gray-900">12</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center mb-4">
            <MessageSquare className="h-6 w-6 text-green-600 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">SMS</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Send automated SMS notifications to providers and track delivery status.
          </p>
          <button className="btn-secondary w-full text-sm">Send SMS</button>
        </div>

        <div className="card">
          <div className="flex items-center mb-4">
            <Mail className="h-6 w-6 text-purple-600 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">Email</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Automated email notifications for document requests and status updates.
          </p>
          <button className="btn-secondary w-full text-sm">Send Email</button>
        </div>
      </div>
    </div>
  )
}
