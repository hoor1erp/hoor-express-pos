import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks'
import { useInitializeApp } from '@/hooks'

// Layout components
import MainLayout from '@/layouts/MainLayout'
import AuthLayout from '@/layouts/AuthLayout'

// Page components
import LoginPage from '@/pages/LoginPage'
import DashboardPage from '@/pages/DashboardPage'
import ProductsPage from '@/pages/ProductsPage'
import CustomersPage from '@/pages/CustomersPage'
import SalesPage from '@/pages/SalesPage'
import POSPage from '@/pages/POSPage'
import ReportsPage from '@/pages/ReportsPage'
import SettingsPage from '@/pages/SettingsPage'
import PluginMarketplacePage from '@/pages/PluginMarketplacePage'
import CustomerDisplayPage from '@/pages/CustomerDisplayPage'

// Loading component
import LoadingScreen from '@/components/LoadingScreen'

// Enhanced Error Handling
import ErrorBoundary from '@/components/ErrorBoundary'
import NetworkStatus from '@/components/NetworkStatus'
import { ToastContainer } from '@/components/EnhancedUI'
import { generateSecureId } from '@/utils'

// Hook for toasts
const useToast = () => {
  const [toasts, setToasts] = useState<Array<{
    id: string;
    message: string;
    type: 'success' | 'error' | 'warning' | 'info';
    duration?: number;
  }>>([]);

  const addToast = (message: string, type: 'success' | 'error' | 'warning' | 'info', duration?: number) => {
    const id = generateSecureId();
    setToasts(prev => [...prev, { id, message, type, duration }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  return { toasts, addToast, removeToast };
};

function App() {
  const isInitialized = useInitializeApp()
  const { isAuthenticated } = useAuth()
  const { toasts, addToast, removeToast } = useToast()
  const [isNetworkOnline, setIsNetworkOnline] = useState(navigator.onLine)

  // Handle network status changes
  const handleNetworkChange = (isOnline: boolean) => {
    setIsNetworkOnline(isOnline)
    if (isOnline) {
      // Show online notification when connection is restored
      addToast('Connection restored', 'success')
    } else {
      // Show offline notification when connection is lost
      addToast('Running in offline mode', 'warning')
    }
  }

  // Show offline toast on component mount if offline
  useEffect(() => {
    if (!navigator.onLine) {
      addToast('You are currently offline. Some features may be limited.', 'warning')
    }
  }, [])

  if (!isInitialized) {
    return (
      <ErrorBoundary>
        <LoadingScreen />
      </ErrorBoundary>
    )
  }

  return (
    <ErrorBoundary>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        {/* Network Status */}
        <div className="fixed top-4 left-4 z-50">
          <NetworkStatus onNetworkChange={handleNetworkChange} />
        </div>

        {/* Toast Container */}
        <ToastContainer toasts={toasts} removeToast={removeToast} />

        <Routes>
          {/* Public routes - accessible without authentication */}
          <Route path="/customer-display" element={<CustomerDisplayPage />} />
          
          {!isAuthenticated ? (
            // Public auth routes
            <Route path="/" element={<AuthLayout />}>
              <Route index element={<Navigate to="/login" replace />} />
              <Route path="login" element={<LoginPage />} />
            </Route>
          ) : (
            // Protected routes - require authentication
            <Route path="/" element={<MainLayout addToast={addToast} />}>
              <Route index element={<Navigate to="/pos" replace />} />
              <Route path="dashboard" element={<DashboardPage addToast={addToast} />} />
              <Route path="pos" element={<POSPage addToast={addToast} />} />
              <Route path="products" element={<ProductsPage addToast={addToast} />} />
              <Route path="customers" element={<CustomersPage addToast={addToast} />} />
              <Route path="sales" element={<SalesPage addToast={addToast} />} />
              <Route path="reports" element={<ReportsPage addToast={addToast} />} />
              <Route path="plugins" element={<PluginMarketplacePage addToast={addToast} />} />
              <Route path="settings" element={<SettingsPage addToast={addToast} />} />
            </Route>
          )}
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Offline Warning Banner */}
        {!isNetworkOnline && (
          <div className="fixed bottom-0 left-0 right-0 bg-yellow-500 text-white px-4 py-2 text-center font-medium z-50">
            ⚠️ You are currently offline. Data will be synced when connection is restored.
          </div>
        )}
      </Router>
    </ErrorBoundary>
  )
}

export default App