import { useState } from 'react'
import { useCart } from '@/hooks'
import { useWeighingScaleShortcuts } from '@/hooks/useKeyboardShortcuts'
import WeighingScaleModal from '@/components/WeighingScaleModal'
import EnhancedDashboard from '@/components/EnhancedDashboard'
import { AdvancedFeaturesModal, AnalyticsDashboard, LoyaltyProgramManagement, BarcodeScanner, MultiPaymentProcessor, WhatsAppBusinessIntegration, AdvancedInventoryManagement } from '@/components/advanced'

interface DashboardPageProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export default function DashboardPage({ addToast }: DashboardPageProps) {
  const { addItem, cart, completeSale } = useCart()
  // const { products, categories } = useProducts()
  // const { currentBusiness } = useBusiness()
  const [isWeighingScaleOpen, setIsWeighingScaleOpen] = useState(false)
  // const [receiptGenerated, setReceiptGenerated] = useState(false)
  const [showAdvancedFeatures, setShowAdvancedFeatures] = useState(false)
  const [showAnalytics, setShowAnalytics] = useState(false)
  const [showLoyalty, setShowLoyalty] = useState(false)
  const [showScanner, setShowScanner] = useState(false)
  const [showPayments, setShowPayments] = useState(false)
  const [showWhatsApp, setShowWhatsApp] = useState(false)
  const [showInventory, setShowInventory] = useState(false)

  // Keyboard shortcuts
  useWeighingScaleShortcuts(
    isWeighingScaleOpen,
    setIsWeighingScaleOpen,
    () => {
      // Open customer display
      const displayUrl = `${window.location.origin}/customer-display`;
      window.open(displayUrl, 'CustomerDisplay', 'width=1024,height=768');
    },
    () => {
      // Complete sale
      handleCompleteSale();
    },
    () => {
      // Hold sale
      console.log('Hold sale');
    }
  )

  // const handleAddToCart = (product: any) => {
  //   addItem(product, 1)
  //   setReceiptGenerated(false) // Reset receipt state when cart changes
  //   addToast?.(`${product.name} added to cart`, 'success')
  // }

  const handleCompleteSale = async () => {
    if (!cart || cart.items.length === 0) {
      addToast?.('Cart is empty', 'warning')
      return
    }

    try {
      await completeSale()
      // setReceiptGenerated(true)
      addToast?.('Sale completed successfully!', 'success')
    } catch (error) {
      addToast?.('Failed to complete sale', 'error')
    }
  }

  return (
    <div className="space-y-6">
      {/* Enhanced Modern Dashboard */}
      <EnhancedDashboard addToast={addToast} />

      {/* Modals */}
      <WeighingScaleModal
        isOpen={isWeighingScaleOpen}
        onClose={() => setIsWeighingScaleOpen(false)}
      />

      {/* Advanced Features Modal */}
      {showAdvancedFeatures && (
        <AdvancedFeaturesModal onClose={() => setShowAdvancedFeatures(false)} />
      )}

      {/* Individual Advanced Feature Modals */}
      {showAnalytics && (
        <AnalyticsDashboard onClose={() => setShowAnalytics(false)} />
      )}

      {showLoyalty && (
        <LoyaltyProgramManagement onClose={() => setShowLoyalty(false)} />
      )}

      {showScanner && (
        <BarcodeScanner
          onProductFound={(product: any) => {
            console.log('Product found:', product);
            addItem(product, 1);
            setShowScanner(false);
          }}
          onClose={() => setShowScanner(false)}
          isVisible={true}
        />
      )}

      {showPayments && (
        <MultiPaymentProcessor
          totalAmount={cart?.total || 0}
          onPaymentComplete={(payments: any) => {
            console.log('Payment completed:', payments);
            setShowPayments(false);
            handleCompleteSale();
          }}
          onClose={() => setShowPayments(false)}
        />
      )}

      {showWhatsApp && (
        <WhatsAppBusinessIntegration onClose={() => setShowWhatsApp(false)} />
      )}

      {showInventory && (
        <AdvancedInventoryManagement onClose={() => setShowInventory(false)} />
      )}
    </div>
  )
}