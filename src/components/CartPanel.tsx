import { Plus, Minus, Trash2, User, CreditCard } from 'lucide-react'
import { useCart } from '@/hooks'
import { formatCurrency } from '@/utils'

export default function CartPanel() {
  const { cart, removeItem, updateItemQuantity, clearCart } = useCart()

  if (!cart || cart.items.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md border-2 border-gray-200 flex flex-col h-full">
        <div className="p-5 border-b-2 border-gray-200 bg-secondary-50 rounded-t-xl">
          <h2 className="text-xl font-bold text-secondary-700">Current Order</h2>
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-12 h-12 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No items yet</h3>
            <p className="text-sm text-gray-600 font-medium">
              Add products to start a new sale
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-md border-2 border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-5 border-b-2 border-gray-200 bg-secondary-50 rounded-t-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-secondary-700">Current Order</h2>
          <button
            onClick={clearCart}
            className="text-sm font-semibold text-gray-600 hover:text-danger-500 transition-colors duration-200"
            aria-label="Clear all items from cart"
            title="Clear Cart"
          >
            Clear All
          </button>
        </div>

        {/* Customer Info */}
        {cart.customer && (
          <div className="mt-3 p-3 bg-primary-50 rounded-lg border border-primary-200">
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-semibold text-primary-900">
                {cart.customer.name}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-auto p-4 space-y-3">
        {cart.items.map((item) => (
          <div key={item.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h4 className="text-base font-bold text-gray-900 truncate mb-1">
                  {item.product.name}
                </h4>
                <p className="text-sm text-gray-600 font-medium">
                  {formatCurrency(item.unitPrice)} × {item.quantity} {item.product.unit}
                </p>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="p-2 hover:bg-red-100 rounded-lg text-gray-500 hover:text-danger-500 transition-colors duration-200"
                aria-label={`Remove ${item.product.name} from cart`}
                title="Remove item"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            
            {/* Quantity Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 bg-white rounded-lg p-2 border border-gray-300">
                <button
                  onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200 disabled:opacity-50"
                  disabled={item.quantity <= 1}
                  aria-label={`Decrease quantity of ${item.product.name}`}
                  title="Decrease"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-base font-bold w-10 text-center text-gray-900">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200"
                  aria-label={`Increase quantity of ${item.product.name}`}
                  title="Increase"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="text-right">
                <p className="text-lg font-bold text-secondary-700">
                  {formatCurrency(item.total)}
                </p>
                {item.discount > 0 && (
                  <p className="text-xs text-success-600 font-semibold">
                    -{formatCurrency(item.discount)} discount
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Footer */}
      <div className="border-t-2 border-gray-200 p-5 bg-gray-50 rounded-b-xl">
        {/* Totals */}
        <div className="space-y-3 mb-5">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 font-medium">Subtotal</span>
            <span className="font-semibold text-gray-900">{formatCurrency(cart.subtotal)}</span>
          </div>

          {cart.discount > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 font-medium">Discount</span>
              <span className="font-semibold text-success-600">-{formatCurrency(cart.discount)}</span>
            </div>
          )}

          <div className="flex justify-between text-sm">
            <span className="text-gray-600 font-medium">Tax (5%)</span>
            <span className="font-semibold text-gray-900">{formatCurrency(cart.tax)}</span>
          </div>

          <div className="border-t-2 border-gray-300 pt-3 mt-3">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-secondary-700">Total</span>
              <span className="text-2xl font-bold text-primary-600">
                {formatCurrency(cart.total)}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            className="w-full btn-primary"
            aria-label="Complete the current sale"
            title="Complete Sale"
          >
            Complete Sale
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              className="btn-secondary text-sm"
              aria-label="Hold the current sale for later"
              title="Hold Sale"
            >
              Hold Sale
            </button>
            <button
              className="btn-ghost text-sm"
              aria-label="Print a quote for the current cart"
              title="Print Quote"
            >
              Print Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}