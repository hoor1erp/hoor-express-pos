import React, { useState, useEffect } from 'react';
import { useScaleStore } from '../stores/scaleStore';
// import { ScaleProduct } from '../types';
import { 
  Scale, 
  Wifi, 
  WifiOff, 
  // Weight, 
  ShoppingCart, 
  Printer, 
  RotateCcw
  // Settings,
  // Play,
  // Pause
} from 'lucide-react';

interface WeighingScaleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WeighingScaleModal: React.FC<WeighingScaleModalProps> = ({
  isOpen,
  onClose
}) => {
  const {
    scales,
    activeScale,
    currentReading,
    selectedProduct,
    // manualWeight,
    scaleSettings,
    weightProducts,
    isConnected,
    connectScale,
    disconnectScale,
    updateWeight,
    tare,
    setManualWeight,
    selectProduct,
    clearSelection,
    getCurrentWeight,
    getCalculatedPrice,
    isScaleReady
  } = useScaleStore();

  const [isConnecting, setIsConnecting] = useState(false);
  const [manualInput, setManualInput] = useState('');
  const [activeTab, setActiveTab] = useState<'products' | 'manual' | 'quick'>('products');

  const currentScale = scales.find(s => s.id === activeScale);
  const currentWeight = getCurrentWeight();
  const calculatedPrice = getCalculatedPrice();

  // Auto-connect if enabled
  useEffect(() => {
    if (isOpen && scaleSettings.enabled && !isConnected && currentScale) {
      handleConnect();
    }
  }, [isOpen]);

  const handleConnect = async () => {
    if (!activeScale) return;
    
    setIsConnecting(true);
    const success = await connectScale(activeScale);
    setIsConnecting(false);
    
    if (!success) {
      // Show error message
      console.error('Failed to connect to scale');
    }
  };

  const handleDisconnect = () => {
    if (!activeScale) return;
    disconnectScale(activeScale);
  };

  const handleManualWeightSet = () => {
    const weight = parseFloat(manualInput);
    if (!isNaN(weight) && weight >= 0) {
      setManualWeight(weight);
      updateWeight(weight, true);
    }
    setManualInput('');
  };

  const handleQuickWeight = (weight: number) => {
    setManualWeight(weight);
    updateWeight(weight, true);
  };

  const handleAddToCart = () => {
    if (!selectedProduct || currentWeight === 0) return;
    
    // Here you would add to cart with weight as quantity
    console.log('Adding to cart:', {
      product: selectedProduct,
      weight: currentWeight,
      price: calculatedPrice
    });
    
    // Close modal after adding
    onClose();
  };

  const handlePrintLabel = () => {
    if (!selectedProduct || currentWeight === 0) return;
    
    // Simulate label printing
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Weight Label</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              .header { text-align: center; font-weight: bold; font-size: 14pt; margin-bottom: 10px; }
              .product-name { font-size: 18pt; font-weight: bold; margin: 10px 0; }
              .details { font-size: 12pt; margin: 5px 0; }
              .price { font-size: 16pt; font-weight: bold; margin: 10px 0; border-top: 2px solid #000; padding-top: 5px; }
            </style>
          </head>
          <body>
            <div class="header">Hoor One POS</div>
            <div class="product-name">${selectedProduct.name}</div>
            <div class="details">Weight: ${currentWeight.toFixed(3)} kg</div>
            <div class="details">Price/kg: ${selectedProduct.pricePerKg.toFixed(3)}</div>
            <div class="price">Total: ${calculatedPrice.toFixed(2)}</div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Scale className="w-6 h-6" />
              <h2 className="text-xl font-bold">Weighing Scale</h2>
            </div>
            <div className="flex items-center space-x-4">
              {/* Connection Status */}
              <div className="flex items-center space-x-2">
                {isConnected ? (
                  <Wifi className="w-5 h-5 text-green-300" />
                ) : (
                  <WifiOff className="w-5 h-5 text-red-300" />
                )}
                <span className="text-sm">
                  {isConnected ? 'Connected' : 'Not Connected'}
                </span>
              </div>
              
              {/* Connect/Disconnect Button */}
              <button
                onClick={isConnected ? handleDisconnect : handleConnect}
                disabled={isConnecting}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isConnected
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'bg-green-500 hover:bg-green-600 text-white'
                }`}
              >
                {isConnecting ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Connecting...</span>
                  </div>
                ) : isConnected ? (
                  'Disconnect'
                ) : (
                  'Connect Scale'
                )}
              </button>
              
              <button
                onClick={onClose}
                className="text-white hover:text-gray-200 text-2xl"
              >
                ×
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex h-[calc(90vh-120px)]">
          {/* Left Panel - Weight Display */}
          <div className="w-1/2 p-6 border-r border-gray-200">
            {/* Weight Display */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 mb-6 text-center">
              <div className="text-4xl font-bold text-gray-800 mb-2">
                {currentWeight.toFixed(3)} <span className="text-lg font-normal text-gray-600">kg</span>
              </div>
              <div className="text-sm text-gray-500">
                {currentReading?.isStable ? 'Weight Stable' : 'Weight Unstable'}
              </div>
            </div>

            {/* Product Selection */}
            {selectedProduct && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Selected Product</h3>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">{selectedProduct.name}</div>
                    <div className="text-sm text-gray-600">
                      {selectedProduct.pricePerKg.toFixed(3)} per kg
                    </div>
                  </div>
                  <button
                    onClick={clearSelection}
                    className="text-red-500 hover:text-red-700"
                  >
                    ×
                  </button>
                </div>
                
                {currentWeight > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">Total Price:</span>
                      <span className="text-2xl font-bold text-green-600">
                        {calculatedPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Scale Actions */}
            <div className="space-y-3">
              <button
                onClick={tare}
                className="w-full flex items-center justify-center space-x-2 bg-yellow-500 hover:bg-yellow-600 text-white py-3 px-4 rounded-lg font-medium transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tare (Reset to Zero)</span>
              </button>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handlePrintLabel}
                  disabled={!isScaleReady()}
                  className="flex items-center justify-center space-x-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-2 px-3 rounded-lg font-medium transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Label</span>
                </button>
                
                <button
                  onClick={handleAddToCart}
                  disabled={!isScaleReady()}
                  className="flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-2 px-3 rounded-lg font-medium transition-colors"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel - Product Selection */}
          <div className="w-1/2 p-6">
            {/* Tabs */}
            <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setActiveTab('products')}
                className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                  activeTab === 'products'
                    ? 'bg-white text-purple-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Products
              </button>
              <button
                onClick={() => setActiveTab('manual')}
                className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                  activeTab === 'manual'
                    ? 'bg-white text-purple-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Manual
              </button>
              <button
                onClick={() => setActiveTab('quick')}
                className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                  activeTab === 'quick'
                    ? 'bg-white text-purple-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Quick
              </button>
            </div>

            {/* Products Tab */}
            {activeTab === 'products' && (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Select Product</h3>
                <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                  {weightProducts.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => selectProduct(product)}
                      className={`p-4 rounded-lg border-2 text-left transition-all hover:shadow-md ${
                        selectedProduct?.id === product.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium text-gray-800">{product.name}</div>
                      <div className="text-sm text-gray-600">{product.category}</div>
                      <div className="text-sm font-semibold text-green-600">
                        {product.pricePerKg.toFixed(3)}/kg
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Manual Tab */}
            {activeTab === 'manual' && (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Manual Weight Entry</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      value={manualInput}
                      onChange={(e) => setManualInput(e.target.value)}
                      placeholder="Enter weight in kg"
                      step="0.001"
                      min="0"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleManualWeightSet}
                      className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors"
                    >
                      Set
                    </button>
                  </div>
                </div>
                
                <div className="text-sm text-gray-600">
                  <p>Use this for manual weight entry when scale is not connected.</p>
                </div>
              </div>
            )}

            {/* Quick Weights Tab */}
            {activeTab === 'quick' && (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Quick Weight Buttons</h3>
                <div className="grid grid-cols-3 gap-3">
                  {[0.25, 0.5, 1, 1.5, 2, 2.5, 3, 5, 10].map((weight) => (
                    <button
                      key={weight}
                      onClick={() => handleQuickWeight(weight)}
                      className="py-3 px-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg font-medium text-blue-700 transition-colors"
                    >
                      {weight} kg
                    </button>
                  ))}
                </div>
                
                <div className="text-sm text-gray-600">
                  <p>Common weights for quick selection.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeighingScaleModal;