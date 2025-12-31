import React, { useEffect, useState } from 'react';
import { useCustomerDisplayStore } from '../stores/customerDisplayStore';
import { 
  ShoppingCart, 
  CreditCard, 
  Clock, 
  MessageSquare,
  Tag,
  Store
} from 'lucide-react';

export const CustomerDisplay: React.FC = () => {
  const {
    currentMessage,
    displaySettings,
    formatCurrency
  } = useCustomerDisplayStore();

  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const renderCartMessage = () => {
    if (!currentMessage?.items) return null;

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Order</h2>
          <div className="text-lg text-gray-600">
            {currentMessage.items.length} item(s) • {formatCurrency(currentMessage.total || 0)}
          </div>
        </div>

        {/* Items */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="divide-y divide-gray-200">
            {currentMessage.items.map((item, index) => (
              <div key={index} className="p-4 flex justify-between items-center">
                <div className="flex-1">
                  <div className="font-semibold text-lg text-gray-800">{item.name}</div>
                  {item.isWeightBased && (
                    <div className="text-sm text-gray-600">
                      Weight: {item.weight?.toFixed(3)} kg
                    </div>
                  )}
                  <div className="text-sm text-gray-600">
                    {item.quantity} × {formatCurrency(item.unitPrice)}
                  </div>
                </div>
                <div className="text-xl font-bold text-green-600">
                  {formatCurrency(item.total)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        {displaySettings.showTotalBreakdown && (
          <div className="bg-gray-50 rounded-xl p-6 space-y-3">
            <div className="flex justify-between text-lg">
              <span>Subtotal:</span>
              <span>{formatCurrency(currentMessage.subtotal || 0)}</span>
            </div>
            {displaySettings.showTax && (
              <div className="flex justify-between text-lg">
                <span>Tax:</span>
                <span>{formatCurrency(currentMessage.tax || 0)}</span>
              </div>
            )}
            <div className="border-t border-gray-300 pt-3">
              <div className="flex justify-between text-2xl font-bold">
                <span>Total:</span>
                <span className="text-green-600">{formatCurrency(currentMessage.total || 0)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Cart Icon Animation */}
        <div className="text-center">
          <ShoppingCart className="w-16 h-16 mx-auto text-purple-500 animate-bounce" />
        </div>
      </div>
    );
  };

  const renderPaymentMessage = () => {
    return (
      <div className="text-center space-y-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <CreditCard className="w-20 h-20 mx-auto text-blue-500 mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Payment Required</h2>
          <div className="text-6xl font-bold text-green-600 mb-4">
            {formatCurrency(currentMessage?.total || 0)}
          </div>
          {currentMessage?.paymentMethod && (
            <div className="text-lg text-gray-600">
              Payment Method: <span className="font-semibold">{currentMessage.paymentMethod}</span>
            </div>
          )}
        </div>

        {/* Payment Instructions */}
        <div className="bg-blue-50 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-blue-800 mb-3">Please proceed with payment</h3>
          <p className="text-blue-700">
            Have your payment ready. The cashier will assist you shortly.
          </p>
        </div>
      </div>
    );
  };

  const renderWaitingMessage = () => {
    return (
      <div className="text-center space-y-8">
        <div className="bg-white rounded-xl shadow-lg p-12">
          <Clock className="w-24 h-24 mx-auto text-yellow-500 mb-6" />
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Please Wait</h2>
          <div className="text-2xl text-gray-600">{currentMessage?.content}</div>
        </div>

        {/* Loading Animation */}
        <div className="flex justify-center">
          <div className="flex space-x-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-4 h-4 bg-purple-500 rounded-full animate-pulse"
                style={{
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: '1s'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderGeneralMessage = () => {
    return (
      <div className="text-center space-y-8">
        <div className="bg-white rounded-xl shadow-lg p-12">
          <MessageSquare className="w-24 h-24 mx-auto text-indigo-500 mb-6" />
          {currentMessage?.title && (
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{currentMessage.title}</h2>
          )}
          <div className="text-2xl text-gray-700">{currentMessage?.content}</div>
        </div>
      </div>
    );
  };

  const renderPromotion = () => {
    return (
      <div className="text-center space-y-8">
        <div className="bg-gradient-to-br from-orange-400 to-red-500 text-white rounded-xl shadow-lg p-12">
          <Tag className="w-24 h-24 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-6">Special Offer</h2>
          <div className="text-3xl font-semibold">{currentMessage?.content}</div>
        </div>
      </div>
    );
  };

  const renderMessage = () => {
    switch (currentMessage?.type) {
      case 'cart':
        return renderCartMessage();
      case 'payment':
        return renderPaymentMessage();
      case 'waiting':
        return renderWaitingMessage();
      case 'promotion':
        return renderPromotion();
      case 'message':
      default:
        return renderGeneralMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {displaySettings.showLogo && (
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                  <Store className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Hoor One POS</h1>
                  {displaySettings.showBusinessInfo && (
                    <p className="text-sm text-gray-600">Your trusted retail partner</p>
                  )}
                </div>
              </div>
            )}
            
            <div className="text-right">
              <div className="text-lg font-semibold text-gray-800">
                {currentTime.toLocaleTimeString()}
              </div>
              <div className="text-sm text-gray-600">
                {currentTime.toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {renderMessage()}
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="text-center text-sm text-gray-600">
            {displaySettings.promotionText || 'Thank you for choosing us!'}
          </div>
        </div>
      </div>

      {/* Custom CSS */}
      {displaySettings.customCSS && (
        <style dangerouslySetInnerHTML={{ __html: displaySettings.customCSS }} />
      )}
    </div>
  );
};

export default CustomerDisplay;