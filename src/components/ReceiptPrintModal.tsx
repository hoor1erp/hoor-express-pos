import React, { useState } from 'react';
import { ReceiptData } from '../types';
import { useReceiptStore } from '../stores/receiptStore';
import ReceiptPreview from './ReceiptPreview';

interface ReceiptPrintModalProps {
  isOpen: boolean;
  onClose: () => void;
  receipt: ReceiptData;
}

const ReceiptPrintModal: React.FC<ReceiptPrintModalProps> = ({
  isOpen,
  onClose,
  receipt
}) => {
  const { 
    isPrinting, 
    printReceipt, 
    exportToPDF, 
    emailReceipt, 
    settings,
    printHistory 
  } = useReceiptStore();

  const [email, setEmail] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [printStatus, setPrintStatus] = useState<'idle' | 'printing' | 'success' | 'error'>('idle');

  const handlePrint = async (method: 'browser' | 'thermal' | 'pdf') => {
    setPrintStatus('printing');
    try {
      const success = await printReceipt(receipt.id, method);
      if (success) {
        setPrintStatus('success');
        setTimeout(() => {
          setPrintStatus('idle');
          if (method === 'browser') {
            onClose();
          }
        }, 2000);
      } else {
        setPrintStatus('error');
        setTimeout(() => setPrintStatus('idle'), 2000);
      }
    } catch (error) {
      console.error('Print failed:', error);
      setPrintStatus('error');
      setTimeout(() => setPrintStatus('idle'), 2000);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      await exportToPDF(receipt);
      // Download will be handled automatically
    } catch (error) {
      console.error('PDF export failed:', error);
    }
  };

  const handleEmailReceipt = async () => {
    if (!email.trim()) {
      alert('Please enter an email address');
      return;
    }

    try {
      const success = await emailReceipt(receipt, email);
      if (success) {
        alert('Receipt sent successfully!');
        setShowEmailForm(false);
        setEmail('');
        onClose();
      } else {
        alert('Failed to send email. Please try again.');
      }
    } catch (error) {
      console.error('Email failed:', error);
      alert('Failed to send email. Please try again.');
    }
  };

  const handlePrintPreview = async () => {
    await handlePrint('browser');
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden mx-4">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">
            Receipt Print Options
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row max-h-[calc(90vh-80px)]">
          {/* Left Panel - Print Options */}
          <div className="lg:w-1/3 p-6 border-r border-gray-200 bg-gray-50">
            <h3 className="text-lg font-semibold mb-4 text-gray-900">
              Print Options
            </h3>

            {/* Print Method Selection */}
            <div className="space-y-3 mb-6">
              <h4 className="font-medium text-gray-900">Print Method:</h4>
              
              <button
                onClick={() => handlePrint('browser')}
                disabled={isPrinting || printStatus === 'printing'}
                className="w-full p-3 border border-blue-200 rounded-lg hover:bg-blue-50 disabled:opacity-50 text-left"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 4v3H4a2 2 0 00-2 2v3a2 2 0 002 2h1v2a2 2 0 002 2h6a2 2 0 002-2v-2h1a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7v4h6v-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Browser Print</div>
                    <div className="text-sm text-gray-500">Print to any connected printer</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => handlePrint('thermal')}
                disabled={isPrinting || printStatus === 'printing'}
                className="w-full p-3 border border-green-200 rounded-lg hover:bg-green-50 disabled:opacity-50 text-left"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Thermal Printer</div>
                    <div className="text-sm text-gray-500">Direct thermal printing ({settings.paperSize})</div>
                  </div>
                </div>
              </button>
            </div>

            {/* Other Options */}
            <div className="space-y-3">
              <h4 className="font-medium text-gray-900">Other Options:</h4>

              <button
                onClick={handleDownloadPDF}
                className="w-full p-3 border border-purple-200 rounded-lg hover:bg-purple-50 text-left"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Download PDF</div>
                    <div className="text-sm text-gray-500">Save receipt as PDF file</div>
                  </div>
                </div>
              </button>

              {!showEmailForm ? (
                <button
                  onClick={() => setShowEmailForm(true)}
                  className="w-full p-3 border border-yellow-200 rounded-lg hover:bg-yellow-50 text-left"
                >
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                      <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Email Receipt</div>
                      <div className="text-sm text-gray-500">Send receipt via email</div>
                    </div>
                  </div>
                </button>
              ) : (
                <div className="p-3 border border-gray-200 rounded-lg">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="customer@email.com"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                    />
                    <button
                      onClick={handleEmailReceipt}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
                    >
                      Send
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      setShowEmailForm(false);
                      setEmail('');
                    }}
                    className="mt-2 text-sm text-gray-500 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            {/* Print Status */}
            {printStatus !== 'idle' && (
              <div className={`mt-4 p-3 rounded-lg ${
                printStatus === 'printing' ? 'bg-blue-50 border border-blue-200' :
                printStatus === 'success' ? 'bg-green-50 border border-green-200' :
                'bg-red-50 border border-red-200'
              }`}>
                <div className="flex items-center">
                  {printStatus === 'printing' && (
                    <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mr-2"></div>
                  )}
                  {printStatus === 'success' && (
                    <svg className="w-4 h-4 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                  {printStatus === 'error' && (
                    <svg className="w-4 h-4 text-red-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  )}
                  <span className={`text-sm font-medium ${
                    printStatus === 'printing' ? 'text-blue-700' :
                    printStatus === 'success' ? 'text-green-700' :
                    'text-red-700'
                  }`}>
                    {printStatus === 'printing' && 'Printing in progress...'}
                    {printStatus === 'success' && 'Print completed successfully!'}
                    {printStatus === 'error' && 'Print failed. Please try again.'}
                  </span>
                </div>
              </div>
            )}

            {/* Print History */}
            {printHistory.length > 0 && (
              <div className="mt-6">
                <h4 className="font-medium text-gray-900 mb-3">Recent Prints</h4>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {printHistory.slice(0, 5).map((print) => (
                    <div key={print.id} className="text-xs p-2 bg-white rounded border">
                      <div className="flex justify-between">
                        <span>{print.method}</span>
                        <span className={print.status === 'success' ? 'text-green-600' : 'text-red-600'}>
                          {print.status}
                        </span>
                      </div>
                      <div className="text-gray-500">
                        {new Date(print.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Panel - Receipt Preview */}
          <div className="lg:w-2/3 overflow-auto bg-gray-100 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Receipt Preview
              </h3>
              <div className="text-sm text-gray-500">
                Invoice #{receipt.legal.invoiceNumber}
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm">
              <ReceiptPreview 
                receipt={receipt} 
                showActions={false}
                className="p-4"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 p-6 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handlePrintPreview}
            disabled={isPrinting || printStatus === 'printing'}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            Quick Print
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptPrintModal;