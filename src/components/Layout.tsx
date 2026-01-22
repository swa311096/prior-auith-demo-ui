import { Link, useLocation, useNavigate } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FileText, 
  UserCheck, 
  Shield, 
  DollarSign,
  Plus,
  Menu,
  X,
  Phone,
  AlertCircle,
  RefreshCw,
  CheckSquare,
  Activity,
  Clock,
  LogOut
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Create Case', href: '/cases/new', icon: Plus },
    { name: 'Review Queue', href: '/review-queue', icon: AlertCircle },
    { name: 'Communication', href: '/communication', icon: Phone },
    { name: 'Error Handling', href: '/error-handling', icon: RefreshCw },
    { name: 'Status Monitoring', href: '/status-monitoring', icon: Activity },
    { name: 'Follow-up Queue', href: '/follow-up-queue', icon: Clock },
  ]

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 lg:hidden"
              >
                {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <div className="flex items-center ml-4 lg:ml-0">
                <Shield className="h-8 w-8 text-primary-600" />
                <h1 className="ml-3 text-xl font-bold text-gray-900">
                  DME Prior Auth Automation
                </h1>
              </div>
            </div>
            <div className="flex items-center">
              <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-600">
                  <div className="font-medium">{user?.name || 'User'}</div>
                  <div className="text-xs text-gray-500">{user?.email || 'Admin'}</div>
                </div>
                <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <span className="text-primary-600 font-semibold">
                    {user ? getUserInitials(user.name) : 'U'}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 pt-16 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}
        >
          <nav className="mt-8 px-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    isActive(item.href)
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          <div className="mt-8 px-4">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Workflow Steps
            </div>
            <div className="space-y-1">
              <Link
                to="/document-ingestion"
                className={`flex items-center text-sm py-2 px-4 rounded-lg transition-colors ${
                  isActive('/document-ingestion')
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <FileText className="inline-block mr-2 h-4 w-4" />
                Document Ingestion
              </Link>
              <Link
                to="/eligibility-verification"
                className={`flex items-center text-sm py-2 px-4 rounded-lg transition-colors ${
                  isActive('/eligibility-verification')
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <UserCheck className="inline-block mr-2 h-4 w-4" />
                Eligibility Verification
              </Link>
              <Link
                to="/prior-authorization"
                className={`flex items-center text-sm py-2 px-4 rounded-lg transition-colors ${
                  isActive('/prior-authorization')
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Shield className="inline-block mr-2 h-4 w-4" />
                Prior Authorization
              </Link>
              <Link
                to="/payment-responsibility"
                className={`flex items-center text-sm py-2 px-4 rounded-lg transition-colors ${
                  isActive('/payment-responsibility')
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <DollarSign className="inline-block mr-2 h-4 w-4" />
                Payment Responsibility
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="py-6 px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-75 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
