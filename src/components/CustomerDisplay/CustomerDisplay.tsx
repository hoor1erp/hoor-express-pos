import React, { useState, useEffect } from 'react'
import { ShoppingCart, Receipt, Calendar, Clock, Hash, Heart } from 'lucide-react'
// import BrandLogo from '../BrandLogo'

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  total: number
}

interface CustomerDisplayProps {
  items: CartItem[]
  subtotal: number
  discount: number
  tax: number
  total: number
  receiptNumber?: string
  isFullscreen?: boolean
  messages?: string[]
}

export const CustomerDisplay: React.FC<CustomerDisplayProps> = ({
  items = [],
  subtotal = 0,
  discount = 0,
  tax = 0,
  total = 0,
  receiptNumber = '----',
  isFullscreen = false,
  messages = []
}) => {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [currentMessage, setCurrentMessage] = useState(0)

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)

    return () => clearInterval(timer)
  }, [])

  // Cycle through messages
  useEffect(() => {
    if (messages.length > 1) {
      const messageTimer = setInterval(() => {
        setCurrentMessage(prev => (prev + 1) % messages.length)
      }, 5000)

      return () => clearInterval(messageTimer)
    }
  }, [messages.length])

  const formatCurrency = (amount: number) => {
    return `${amount.toFixed(3)} OMR`
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB')
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  return (
    <div className={`${isFullscreen ? 'fixed inset-0' : 'w-full h-full'} bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col overflow-hidden`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-hoor-primary to-hoor-primary-dark text-white p-4 shadow-lg">
        <div className="flex items-center justify-between">
          {/* Store Info */}
          <div className="flex items-center gap-4">
            <div className="text-2xl">🏪</div>
            <div>
              <h1 className="text-xl font-bold">HOOR ONE POS</h1>
            </div>
          </div>

          {/* Status Info */}
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>Date:</span>
              <span className="font-semibold">{formatDate(currentTime)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>{formatTime(currentTime)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Hash size={16} />
              <span className="font-semibold">{receiptNumber}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Items Section */}
        <div className="flex-1 p-6">
          <div className="bg-white rounded-xl shadow-lg h-full flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-2 text-hoor-primary">
                <ShoppingCart size={20} />
                <h2 className="text-lg font-semibold">Your Items</h2>
              </div>
            </div>

            <div className="flex-1 p-4">
              {items.length > 0 ? (
                <div className="space-y-3">
                  {items.map((item, index) => (
                    <div key={item.id || index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-800">{item.name}</h3>
                        <p className="text-sm text-gray-600">
                          {item.quantity} × {formatCurrency(item.price)}
                        </p>
                      </div>
                      <div className="text-lg font-semibold text-hoor-primary">
                        {formatCurrency(item.total)}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <ShoppingCart size={64} className="mb-4 opacity-50" />
                  <h3 className="text-2xl font-semibold mb-2">Welcome!</h3>
                  <p className="text-lg">Ready to serve you</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-80 p-6">
          <div className="bg-white rounded-xl shadow-lg h-full">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-2 text-hoor-primary">
                <Receipt size={20} />
                <h2 className="text-lg font-semibold">Order Summary</h2>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Summary Lines */}
              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                
                {discount > 0 && (
                  <div className="flex justify-between text-orange-600">
                    <span>Discount</span>
                    <span>-{formatCurrency(discount)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-gray-600">
                  <span>VAT (5%)</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                
                <div className="border-t pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-800">TOTAL</span>
                    <span className="text-2xl font-bold text-hoor-accent">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-hoor-primary to-hoor-primary-dark text-white p-4">
        <div className="flex items-center justify-center gap-2 text-center">
          <Heart size={16} className="text-red-400" />
          <span className="text-sm">
            {messages.length > 0 
              ? messages[currentMessage]
              : 'Thank you for shopping with us • شكرا لتسوقك معنا'
            }
          </span>
          <Heart size={16} className="text-red-400" />
        </div>
      </div>
    </div>
  )
}

export default CustomerDisplay