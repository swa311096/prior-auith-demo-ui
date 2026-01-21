import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import CaseDetail from './pages/CaseDetail'
import CreateCase from './pages/CreateCase'
import Documents from './pages/Documents'
import Eligibility from './pages/Eligibility'
import PriorAuth from './pages/PriorAuth'
import PaymentResponsibility from './pages/PaymentResponsibility'
import Communication from './pages/Communication'
import ReviewQueue from './pages/ReviewQueue'
import ErrorHandling from './pages/ErrorHandling'
import ComplianceEvaluation from './pages/ComplianceEvaluation'
import StatusMonitoring from './pages/StatusMonitoring'
import PARequirementDetection from './pages/PARequirementDetection'
import FollowUpQueue from './pages/FollowUpQueue'
import WorkflowOverview from './pages/WorkflowOverview'
import DocumentIngestion from './pages/DocumentIngestion'
import EligibilityVerification from './pages/EligibilityVerification'
import PriorAuthorization from './pages/PriorAuthorization'
import PaymentResponsibilityPage from './pages/PaymentResponsibilityPage'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/cases/new" element={<CreateCase />} />
          <Route path="/cases/:caseId" element={<CaseDetail />} />
          <Route path="/cases/:caseId/documents" element={<Documents />} />
          <Route path="/cases/:caseId/eligibility" element={<Eligibility />} />
          <Route path="/cases/:caseId/prior-auth" element={<PriorAuth />} />
          <Route path="/cases/:caseId/payment" element={<PaymentResponsibility />} />
          <Route path="/cases/:caseId/compliance" element={<ComplianceEvaluation />} />
          <Route path="/cases/:caseId/pa-requirements" element={<PARequirementDetection />} />
          <Route path="/communication" element={<Communication />} />
          <Route path="/review-queue" element={<ReviewQueue />} />
          <Route path="/error-handling" element={<ErrorHandling />} />
          <Route path="/status-monitoring" element={<StatusMonitoring />} />
          <Route path="/follow-up-queue" element={<FollowUpQueue />} />
          <Route path="/workflow-overview" element={<WorkflowOverview />} />
          <Route path="/document-ingestion" element={<DocumentIngestion />} />
          <Route path="/eligibility-verification" element={<EligibilityVerification />} />
          <Route path="/prior-authorization" element={<PriorAuthorization />} />
          <Route path="/payment-responsibility" element={<PaymentResponsibilityPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
