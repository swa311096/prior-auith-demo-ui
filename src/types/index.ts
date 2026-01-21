export interface Case {
  id: string
  caseId: string
  patientName: string
  patientDob: string
  patientId: string
  payer: string
  hcpcsCode: string
  equipmentType: string
  state: string
  status: 'pending' | 'in-progress' | 'approved' | 'denied' | 'completed'
  createdAt: string
  updatedAt: string
  priority: 'low' | 'medium' | 'high'
}

export interface Document {
  id: string
  name: string
  type: 'prescription' | 'clinical-note' | 'lmn' | 'face-to-face' | 'other'
  uploadedAt: string
  status: 'pending' | 'processed' | 'error'
  extractedFields?: Record<string, any>
  complianceStatus?: 'compliant' | 'non-compliant' | 'review-needed'
}

export interface EligibilityResult {
  verified: boolean
  verifiedAt?: string
  coverageStatus: 'covered' | 'not-covered' | 'pa-required' | 'unknown'
  remainingBenefits?: string
  paRequired: boolean
  notes?: string
}

export interface PriorAuth {
  id: string
  status: 'not-started' | 'submitted' | 'pending' | 'approved' | 'denied'
  submittedAt?: string
  decisionDate?: string
  denialReason?: string
  missingData?: string[]
  reworkRequired: boolean
}

export interface PaymentResponsibility {
  primaryPayer: string
  secondaryPayer?: string
  tertiaryPayer?: string
  patientResponsibility: number
  payerResponsibility: number
  totalCost: number
}

export interface CallLog {
  id: string
  caseId: string
  phoneNumber: string
  contactPerson?: string
  callType: 'provider' | 'payer' | 'patient'
  callStatus: 'scheduled' | 'in-progress' | 'completed' | 'no-answer' | 'voicemail' | 'callback-requested'
  scheduledAt?: string
  startedAt?: string
  completedAt?: string
  duration?: number // in seconds
  notes?: string
  promisedItems?: string[]
  followUpDate?: string
  recordingUrl?: string
}

export interface ReviewQueueItem {
  id: string
  caseId: string
  patientName: string
  reason: 'compliance-issue' | 'ai-low-confidence' | 'missing-data' | 'contradiction' | 'quality-issue' | 'manual-review'
  priority: 'low' | 'medium' | 'high'
  assignedTo?: string
  createdAt: string
  status: 'pending' | 'in-review' | 'resolved' | 'escalated'
  details?: string
}

export interface ErrorLog {
  id: string
  caseId: string
  step: string
  errorType: 'transient' | 'portal-error' | 'system-error' | 'ai-low-confidence' | 'missing-data'
  errorMessage: string
  retryCount: number
  maxRetries: number
  nextRetryAt?: string
  backoffDelay?: number // in seconds
  status: 'active' | 'resolved' | 'max-retries-reached' | 'human-review'
  createdAt: string
  resolvedAt?: string
}

export interface ComplianceGap {
  id: string
  caseId: string
  type: 'missing-document' | 'missing-field' | 'invalid-field' | 'expired-document'
  documentType?: string
  fieldName?: string
  description: string
  severity: 'low' | 'medium' | 'high'
  status: 'open' | 'in-progress' | 'resolved'
  resolvedAt?: string
}

export interface StatusMonitor {
  caseId: string
  step: string
  lastPolledAt: string
  nextPollAt: string
  pollingInterval: number // in seconds
  slaDeadline?: string
  slaStatus: 'on-track' | 'at-risk' | 'expired'
  status: 'monitoring' | 'paused' | 'completed'
}

export interface PARequirement {
  id: string
  caseId: string
  requirement: string
  source: 'rules-engine' | 'ai-detection' | 'hybrid'
  confidence: number // 0-100
  status: 'required' | 'not-required' | 'unknown'
  checked: boolean
}

export interface FollowUpItem {
  id: string
  caseId: string
  type: 'call' | 'document' | 'status-check' | 'sla-alert'
  scheduledFor: string
  priority: 'low' | 'medium' | 'high'
  status: 'pending' | 'completed' | 'overdue'
  description: string
  relatedCallId?: string
}
