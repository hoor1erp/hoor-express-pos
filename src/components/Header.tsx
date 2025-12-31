import { useEffect, useState } from 'react'
import { Bell, Search, User, LogOut, Moon, Sun, Maximize, Minimize, Wifi, WifiOff, Settings, UserCircle } from 'lucide-react'
import { useAuth } from '@/hooks'
import BrandLogo from '@/components/BrandLogo'

interface HeaderProps {
  businessName: string
  cartItemCount: number
  onToggleCart?: () => void
}

export default function Header({ businessName, cartItemCount: _cartItemCount, onToggleCart: _onToggleCart }: HeaderProps) {
  const { currentUser, logout } = useAuth()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [showSearch, setShowSearch] = useState(false)

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Global search keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setShowSearch(true)
        setTimeout(() => {
          document.getElementById('global-search')?.focus()
        }, 100)
      }
      if (e.key === 'Escape') {
        setShowSearch(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      logout()
      setShowUserMenu(false)
    }
  }

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    // In a real app, this would toggle dark mode class on document
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  return (
    <header className="bg-white shadow-sm border-b-2 border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Brand Logo & Business Info */}
        <div className="flex items-center space-x-4">
          <BrandLogo size="md" variant="icon" />
          {businessName && (
            <h1 className="text-2xl font-bold text-secondary-700">{businessName}</h1>
          )}
        </div>

        {/* Center - Global Search */}
        <div className="flex-1 max-w-2xl mx-8">
          <button
            onClick={() => setShowSearch(true)}
            className="w-full flex items-center justify-between px-4 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200 text-left"
            aria-label="Global search - Press Ctrl+K"
            title="Search (Ctrl+K)"
          >
            <div className="flex items-center space-x-2">
              <Search className="w-5 h-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-500">Search products, customers, orders...</span>
            </div>
            <kbd className="px-2.5 py-1 text-xs font-semibold text-gray-600 bg-white border border-gray-300 rounded shadow-sm">
              Ctrl+K
            </kbd>
          </button>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-2">
          {/* Notifications */}
          <button
            className="relative p-2.5 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            aria-label="View notifications"
            title="Notifications"
          >
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-primary-500 rounded-full animate-pulse"></span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2.5 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-gray-600" />
            ) : (
              <Moon className="w-5 h-5 text-gray-600" />
            )}
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={toggleFullscreen}
            className="p-2.5 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? (
              <Minimize className="w-5 h-5 text-gray-600" />
            ) : (
              <Maximize className="w-5 h-5 text-gray-600" />
            )}
          </button>

          {/* Online/Offline Indicator */}
          <div
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
              isOnline ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
            }`}
            title={isOnline ? 'Online' : 'Offline'}
          >
            {isOnline ? (
              <Wifi className="w-5 h-5 text-green-600" />
            ) : (
              <WifiOff className="w-5 h-5 text-red-600" />
            )}
            <span className={`text-xs font-semibold ${isOnline ? 'text-green-700' : 'text-red-700'}`}>
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </div>

          {/* Separator */}
          <div className="w-px h-8 bg-gray-300 mx-2"></div>

          {/* User Menu with Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="p-2.5 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              aria-label={`User menu - ${currentUser?.firstName} ${currentUser?.lastName}`}
              title={`${currentUser?.firstName} ${currentUser?.lastName}`}
            >
              <div className="w-10 h-10 bg-secondary-500 rounded-lg flex items-center justify-center shadow-sm">
                <User className="w-5 h-5 text-white" />
              </div>
            </button>

            {/* User Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border-2 border-gray-200 py-2 z-50">
                <div className="px-4 py-3 border-b border-gray-200">
                  <p className="font-bold text-gray-900 text-base">{currentUser?.firstName} {currentUser?.lastName}</p>
                  <p className="text-sm text-gray-600 mt-1">{currentUser?.email}</p>
                  <p className="text-xs text-white capitalize font-semibold mt-2 bg-primary-500 inline-block px-2 py-1 rounded">{currentUser?.role}</p>
                </div>
                <button
                  onClick={() => {
                    setShowUserMenu(false)
                    // Navigate to profile
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center space-x-3 text-sm font-medium text-gray-700"
                  aria-label="View profile"
                >
                  <UserCircle className="w-5 h-5 text-gray-600" />
                  <span>My Profile</span>
                </button>
                <button
                  onClick={() => {
                    setShowUserMenu(false)
                    window.location.href = '/settings'
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center space-x-3 text-sm font-medium text-gray-700"
                  aria-label="Settings"
                >
                  <Settings className="w-5 h-5 text-gray-600" />
                  <span>Settings</span>
                </button>
                <div className="border-t border-gray-200 mt-2 pt-2">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 hover:bg-red-50 flex items-center space-x-3 text-sm font-bold text-danger-500"
                    aria-label="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Global Search Modal */}
      {showSearch && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-20">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl border-2 border-gray-200">
            <div className="p-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="global-search"
                  name="global-search"
                  type="text"
                  placeholder="Search products, customers, orders..."
                  className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  aria-label="Global search"
                  autoComplete="off"
                />
                <button
                  onClick={() => setShowSearch(false)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-sm font-medium text-gray-500 hover:text-gray-700"
                  aria-label="Close search"
                >
                  ESC
                </button>
              </div>
            </div>
            <div className="border-t border-gray-200 p-4">
              <p className="text-sm text-gray-500 text-center">Start typing to search...</p>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}