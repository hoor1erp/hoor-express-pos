import React, { useState, useRef, useEffect } from 'react';
import { Camera, Scan, Search, Package, CheckCircle, AlertCircle } from 'lucide-react';

interface ScannedProduct {
  id: string;
  name: string;
  barcode: string;
  price: number;
  stock: number;
  image?: string;
  category: string;
}

interface BarcodeScannerProps {
  onProductFound: (product: ScannedProduct) => void;
  onClose: () => void;
  isVisible: boolean;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onProductFound, onClose, isVisible }) => {
  const [scanMode, setScanMode] = useState<'camera' | 'manual' | 'usb'>('camera');
  const [manualCode, setManualCode] = useState('');
  const [scanning, setScanning] = useState(false);
  const [lastScanned, setLastScanned] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Sample product database
  const productDatabase: ScannedProduct[] = [
    {
      id: '1',
      name: 'Fresh Milk 1L',
      barcode: '1234567890123',
      price: 1.500,
      stock: 45,
      category: 'Dairy'
    },
    {
      id: '2',
      name: 'Arabian White Bread',
      barcode: '2345678901234',
      price: 0.800,
      stock: 23,
      category: 'Bakery'
    },
    {
      id: '3',
      name: 'Eggs 12 pieces',
      barcode: '3456789012345',
      price: 1.200,
      stock: 67,
      category: 'Dairy'
    },
    {
      id: '4',
      name: 'Orange Juice 1L',
      barcode: '4567890123456',
      price: 0.800,
      stock: 34,
      category: 'Beverages'
    },
    {
      id: '5',
      name: 'Chicken Breast 1kg',
      barcode: '5678901234567',
      price: 2.990,
      stock: 12,
      category: 'Meat'
    },
    {
      id: '6',
      name: 'Omani Dates 500g',
      barcode: '6789012345678',
      price: 3.750,
      stock: 18,
      category: 'Groceries'
    }
  ];

  // Simulate barcode detection
  const simulateScan = () => {
    const randomProduct = productDatabase[Math.floor(Math.random() * productDatabase.length)];
    handleScanResult(randomProduct.barcode);
  };

  // Handle scan result
  const handleScanResult = (barcode: string) => {
    const product = productDatabase.find(p => p.barcode === barcode);
    if (product) {
      setLastScanned(barcode);
      onProductFound(product);
      
      // Show success feedback
      setScanning(true);
      setTimeout(() => {
        setScanning(false);
        setLastScanned(null);
      }, 2000);
    } else {
      // Product not found
      alert(`Product not found with barcode: ${barcode}`);
    }
  };

  // Camera scanning simulation
  useEffect(() => {
    if (scanMode === 'camera' && isCameraActive && videoRef.current) {
      // In a real implementation, you would:
      // 1. Access camera using getUserMedia
      // 2. Use a barcode detection library like QuaggaJS or ZXing
      // 3. Process video frames to detect barcodes
      
      // For demo purposes, we'll simulate occasional scanning
      const interval = setInterval(() => {
        if (Math.random() < 0.1) { // 10% chance every second
          simulateScan();
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [scanMode, isCameraActive]);

  // USB scanner handler
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (scanMode === 'usb') {
        if (event.key === 'Enter') {
          if (manualCode.length > 0) {
            handleScanResult(manualCode);
            setManualCode('');
          }
        } else if (event.key.length === 1 && /[0-9]/.test(event.key)) {
          setManualCode(prev => prev + event.key);
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [scanMode, manualCode]);

  const startCamera = () => {
    setIsCameraActive(true);
    // In real implementation:
    // navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
    //   .then(stream => {
    //     if (videoRef.current) {
    //       videoRef.current.srcObject = stream;
    //     }
    //   })
    //   .catch(error => console.error('Camera access denied:', error));
  };

  const stopCamera = () => {
    setIsCameraActive(false);
    // In real implementation: stop all video tracks
  };

  const handleManualScan = () => {
    if (manualCode.trim()) {
      handleScanResult(manualCode.trim());
      setManualCode('');
    }
  };

  const searchByName = (query: string) => {
    const product = productDatabase.find(p => 
      p.name.toLowerCase().includes(query.toLowerCase())
    );
    if (product) {
      onProductFound(product);
    } else {
      alert('Product not found');
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-6 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Scan className="h-6 w-6 mr-3" />
                Product Scanner
              </h2>
              <p className="text-green-100">Scan barcodes to quickly add products to cart</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 text-2xl font-bold"
            >
              ×
            </button>
          </div>
        </div>

        {/* Scanner Mode Selection */}
        <div className="p-6 border-b bg-gray-50">
          <div className="flex space-x-2 mb-4">
            <button
              onClick={() => setScanMode('camera')}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                scanMode === 'camera'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Camera className="h-4 w-4 mr-2" />
              Camera
            </button>
            <button
              onClick={() => setScanMode('manual')}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                scanMode === 'manual'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Search className="h-4 w-4 mr-2" />
              Manual Entry
            </button>
            <button
              onClick={() => setScanMode('usb')}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                scanMode === 'usb'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Package className="h-4 w-4 mr-2" />
              USB Scanner
            </button>
          </div>

          {/* Status */}
          {scanMode === 'usb' && (
            <div className="flex items-center text-sm text-gray-600">
              <AlertCircle className="h-4 w-4 mr-2" />
              Connect your USB barcode scanner and start scanning. Press Enter when done.
            </div>
          )}
        </div>

        {/* Scanner Content */}
        <div className="p-6">
          {scanMode === 'camera' && (
            <div className="text-center">
              {!isCameraActive ? (
                <div className="space-y-4">
                  <div className="bg-gray-100 rounded-lg p-8 border-2 border-dashed border-gray-300">
                    <Camera className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600 mb-4">Position the barcode within the camera view</p>
                    <button
                      onClick={startCamera}
                      className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                    >
                      Start Camera Scanner
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative bg-black rounded-lg overflow-hidden">
                    <video
                      ref={videoRef}
                      className="w-full h-64 object-cover"
                      autoPlay
                      muted
                    />
                    <canvas
                      ref={canvasRef}
                      className="absolute inset-0 w-full h-full"
                    />
                    
                    {/* Scanning overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-64 h-32 border-2 border-green-500 rounded-lg">
                        <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-green-500"></div>
                        <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-green-500"></div>
                        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-green-500"></div>
                        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-green-500"></div>
                        
                        {/* Scanning line animation */}
                        <div className="absolute top-0 left-0 w-full h-0.5 bg-green-500 animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-center space-x-3">
                    <button
                      onClick={simulateScan}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Simulate Scan
                    </button>
                    <button
                      onClick={stopCamera}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                      Stop Camera
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {scanMode === 'manual' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter Barcode Manually
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={manualCode}
                    onChange={(e) => setManualCode(e.target.value)}
                    placeholder="Scan or type barcode number..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    onKeyPress={(e) => e.key === 'Enter' && handleManualScan()}
                  />
                  <button
                    onClick={handleManualScan}
                    disabled={!manualCode.trim()}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Search
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search by Product Name
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Type product name..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        searchByName((e.target as HTMLInputElement).value);
                      }
                    }}
                  />
                  <button
                    onClick={(e) => {
                      const input = e.currentTarget.parentElement?.querySelector('input') as HTMLInputElement;
                      if (input?.value) searchByName(input.value);
                    }}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Search
                  </button>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Popular Products</h4>
                <div className="grid grid-cols-2 gap-2">
                  {productDatabase.slice(0, 4).map((product) => (
                    <button
                      key={product.id}
                      onClick={() => onProductFound(product)}
                      className="text-left p-2 bg-white rounded border hover:bg-gray-50 text-sm"
                    >
                      <div className="font-medium text-gray-900">{product.name}</div>
                      <div className="text-gray-600">OMR {product.price.toFixed(3)}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {scanMode === 'usb' && (
            <div className="text-center space-y-4">
              <div className="bg-gray-100 rounded-lg p-8 border-2 border-dashed border-gray-300">
                <Package className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 mb-4">Connect your USB barcode scanner</p>
                <p className="text-sm text-gray-500">
                  Start scanning products. The barcode will be automatically detected.
                </p>
                <div className="mt-4 text-sm text-gray-600">
                  <div className="flex items-center justify-center space-x-4">
                    <span>Scanning: {manualCode}</span>
                    {manualCode && (
                      <button
                        onClick={() => setManualCode('')}
                        className="text-red-600 hover:text-red-800"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Success Feedback */}
          {scanning && lastScanned && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center text-green-800">
                <CheckCircle className="h-5 w-5 mr-2" />
                <span className="font-medium">Product scanned successfully!</span>
              </div>
              <div className="text-sm text-green-700 mt-1">
                Barcode: {lastScanned}
              </div>
            </div>
          )}

          {/* Recent Scans */}
          {lastScanned && (
            <div className="mt-4 p-4 bg-gray-50 border rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Last Scanned Product</h4>
              <div className="text-sm text-gray-600">
                Barcode: {lastScanned}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BarcodeScanner;