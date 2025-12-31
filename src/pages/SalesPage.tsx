import { ShoppingCart, CreditCard, Receipt } from 'lucide-react'

interface SalesPageProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export default function SalesPage({ /* addToast */ }: SalesPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">POS System</h1>
          <p className="text-neutral-600 mt-1">Process sales and manage transactions</p>
        </div>
        <div className="flex space-x-2">
          <button className="btn-secondary">Hold Sale</button>
          <button className="btn-primary">New Sale</button>
        </div>
      </div>

      <div className="card p-8">
        <div className="text-center">
          <ShoppingCart className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-neutral-900 mb-2">Point of Sale Interface</h3>
          <p className="text-neutral-600 mb-4">
            The main POS interface is integrated into the Dashboard for quick access. 
            You can process sales directly from the dashboard with the product grid and cart panel.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 bg-blue-50 rounded-button">
              <ShoppingCart className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h4 className="font-medium text-blue-900">Product Selection</h4>
              <p className="text-sm text-blue-700">Browse products by category or search</p>
            </div>
            <div className="p-4 bg-green-50 rounded-button">
              <CreditCard className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h4 className="font-medium text-green-900">Payment Processing</h4>
              <p className="text-sm text-green-700">Support for cash, card, and split payments</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-button">
              <Receipt className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h4 className="font-medium text-purple-900">Receipt Generation</h4>
              <p className="text-sm text-purple-700">Print or email customer receipts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}