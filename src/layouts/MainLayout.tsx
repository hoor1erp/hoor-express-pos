import { Outlet } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import { useCart } from '@/hooks'
import { useBusiness } from '@/hooks'
import { ConfirmationDialog } from '@/components/EnhancedUI'
import { usePOSKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts'

interface MainLayoutProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export default function MainLayout({ addToast }: MainLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [cartVisible, setCartVisible] = useState(true)
  const [showHelp, setShowHelp] = useState(false)
  const { cart } = useCart()

  // Initialize comprehensive keyboard shortcuts from HTML POS
  usePOSKeyboardShortcuts()
  const { currentBusiness } = useBusiness()

  // Handle responsive behavior
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768
      // Auto-hide cart panel if empty on mobile
      if (mobile && (!cart || cart.items.length === 0)) {
        setCartVisible(false)
      }
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [cart])

  // Enhanced keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'h':
            e.preventDefault()
            setShowHelp(true)
            break
          case 'b':
            e.preventDefault()
            setSidebarCollapsed(!sidebarCollapsed)
            break
          case 'k':
            e.preventDefault()
            // Focus search if available
            addToast?.('Press / to search products', 'info')
            break
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [sidebarCollapsed, addToast])

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-50">
      {/* Header */}
      <Header
        businessName={currentBusiness?.name || ''}
        onToggleCart={() => setCartVisible(!cartVisible)}
        cartItemCount={cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

      {/* Help Dialog */}
      <ConfirmationDialog
        isOpen={showHelp}
        title="Quick Help & Shortcuts"
        message="Quick help and keyboard shortcuts are available here."
        confirmText="Got it!"
        cancelText="Close"
        type="info"
        onConfirm={() => setShowHelp(false)}
        onCancel={() => setShowHelp(false)}
      />
    </div>
  )
}