import React, { useState } from 'react';
import { useCartStore } from '../stores/cartStore';
import { useReceiptStore } from '../stores/receiptStore';
import ReceiptPreview from './ReceiptPreview';
import ReceiptPrintModal from './ReceiptPrintModal';
import { ReceiptData } from '../types';

interface ReceiptButtonProps {
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  disabled?: boolean;
}

const ReceiptButton: React.FC<ReceiptButtonProps> = ({
  className = '',
  variant = 'primary',
  size = 'md',
  showIcon = true,
  disabled = false
}) => {
  const { currentCart, isProcessing, generateReceipt } = useCartStore();
  const { currentReceipt, settings } = useReceiptStore();
  
  const [showPreview, setShowPreview] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const hasItems = currentCart && currentCart.items.length > 0;
  const isDisabled = disabled || isProcessing || !hasItems;

  const handleGenerateReceipt = async () => {
    if (!hasItems || isGenerating) return;

    setIsGenerating(true);
    try {
      await generateReceipt();
      // The receipt will be available in the receipt store
      const { currentReceipt } = useReceiptStore.getState();
      if (currentReceipt) {
        setReceipt(currentReceipt);
        
        if (settings.showPreview) {
          setShowPreview(true);
        } else if (settings.autoPrint) {
          setShowPrintModal(true);
        }
      }
    } catch (error) {
      console.error('Failed to generate receipt:', error);
      alert('Failed to generate receipt. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  // const handlePrint = () => {
  //   if (receipt) {
  //     setShowPrintModal(true);
  //   }
  // };

  const handleDownloadPDF = async () => {
    if (receipt) {
      const { exportToPDF } = useReceiptStore.getState();
      try {
        await exportToPDF(receipt);
      } catch (error) {
        console.error('Failed to export PDF:', error);
      }
    }
  };

  const handleEmail = () => {
    if (receipt) {
      // Email functionality will be handled in the print modal
      setShowPrintModal(true);
    }
  };

  // Button styles based on variant and size
  const getButtonStyles = () => {
    const baseStyles = 'font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
    
    const variantStyles = {
      primary: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
      secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500',
      outline: 'border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-blue-500'
    };

    const sizeStyles = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base'
    };

    const disabledStyles = 'opacity-50 cursor-not-allowed';

    return `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${isDisabled ? disabledStyles : ''}`;
  };

  return (
    <>
      {/* Receipt Button */}
      <button
        onClick={handleGenerateReceipt}
        disabled={isDisabled}
        className={`${getButtonStyles()} ${className}`}
        title="Generate Receipt (F10)"
      >
        {showIcon && (
          <svg 
            className="w-4 h-4 mr-2 inline" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
        )}
        {isGenerating ? (
          <span className="flex items-center">
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </span>
        ) : (
          'Generate Receipt'
        )}
      </button>

      {/* Receipt Preview Modal */}
      {showPreview && receipt && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={(e) => e.target === e.currentTarget && setShowPreview(false)}
        >
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-bold text-gray-900">
                Receipt Preview - {receipt.legal.invoiceNumber}
              </h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => setShowPrintModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                >
                  Print Options
                </button>
                <button
                  onClick={() => setShowPreview(false)}
                  className="text-gray-400 hover:text-gray-600 text-xl"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="overflow-auto max-h-[calc(90vh-80px)] p-4">
              <ReceiptPreview 
                receipt={receipt}
                showActions={true}
                onClose={() => setShowPreview(false)}
                onPrint={() => setShowPrintModal(true)}
                onDownloadPDF={handleDownloadPDF}
                onEmail={handleEmail}
              />
            </div>
          </div>
        </div>
      )}

      {/* Receipt Print Modal */}
      {showPrintModal && receipt && (
        <ReceiptPrintModal
          isOpen={showPrintModal}
          onClose={() => setShowPrintModal(false)}
          receipt={receipt}
        />
      )}

      {/* Quick Actions Toolbar (when receipt exists) */}
      {currentReceipt && !showPreview && !showPrintModal && (
        <div className="flex space-x-2 mt-2">
          <button
            onClick={() => setShowPreview(true)}
            className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
          >
            Preview
          </button>
          <button
            onClick={() => setShowPrintModal(true)}
            className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200"
          >
            Print
          </button>
        </div>
      )}
    </>
  );
};

export default ReceiptButton;