import React, { useState } from 'react';
import { CreditCard, Smartphone, Wallet, Banknote, Percent, ArrowRight, Check, AlertCircle } from 'lucide-react';

interface PaymentMethod {
  id: string;
  name: string;
  icon: React.ElementType;
  enabled: boolean;
  fee: number;
  processingTime: string;
  dailyLimit: number;
  description: string;
}

interface PaymentSplit {
  methodId: string;
  amount: number;
  reference?: string;
  fee: number;
}

interface MultiPaymentProcessorProps {
  totalAmount: number;
  onPaymentComplete: (payments: PaymentSplit[]) => void;
  onClose: () => void;
}

const MultiPaymentProcessor: React.FC<MultiPaymentProcessorProps> = ({ 
  totalAmount, 
  onPaymentComplete, 
  onClose 
}) => {
  const [selectedMethods, setSelectedMethods] = useState<PaymentSplit[]>([]);
  const [activeMethod, setActiveMethod] = useState<string>('');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [tipAmount, setTipAmount] = useState<string>('');
  const [splitMode, setSplitMode] = useState<'single' | 'split'>('single');
  const [step, setStep] = useState<'select' | 'details' | 'confirmation'>('select');

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'cash',
      name: 'Cash',
      icon: Banknote,
      enabled: true,
      fee: 0,
      processingTime: 'Instant',
      dailyLimit: 0,
      description: 'Cash payment - No processing fee'
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: CreditCard,
      enabled: true,
      fee: 0.5,
      processingTime: 'Instant',
      dailyLimit: 10000,
      description: 'Visa, Mastercard, American Express'
    },
    {
      id: 'mobile_wallet',
      name: 'Mobile Wallet',
      icon: Smartphone,
      enabled: true,
      fee: 0.3,
      processingTime: 'Instant',
      dailyLimit: 5000,
      description: 'Apple Pay, Google Pay, Samsung Pay'
    },
    {
      id: 'local_wallet',
      name: 'Omani Digital Wallet',
      icon: Wallet,
      enabled: true,
      fee: 0.2,
      processingTime: '1-2 minutes',
      dailyLimit: 3000,
      description: 'NBO Pay, Alizz Wallet, Oman Pay'
    },
    {
      id: 'bank_transfer',
      name: 'Bank Transfer',
      icon: Banknote,
      enabled: true,
      fee: 0.1,
      processingTime: '1-2 hours',
      dailyLimit: 20000,
      description: 'IBAN, Direct bank transfer'
    },
    {
      id: 'buy_now_pay_later',
      name: 'Buy Now, Pay Later',
      icon: Percent,
      enabled: true,
      fee: 1.5,
      processingTime: 'Instant',
      dailyLimit: 2000,
      description: 'Tabby, Tamara - Pay in installments'
    }
  ];

  const calculateTotalWithTip = () => {
    const tip = parseFloat(tipAmount) || 0;
    return totalAmount + tip;
  };

  const getRemainingAmount = () => {
    return calculateTotalWithTip() - selectedMethods.reduce((sum, method) => sum + method.amount, 0);
  };

  const addPaymentMethod = (methodId: string) => {
    if (splitMode === 'single') {
      const method = paymentMethods.find(m => m.id === methodId);
      if (method) {
        const amount = calculateTotalWithTip();
        const fee = (amount * method.fee) / 100;
        setSelectedMethods([{ methodId, amount, fee }]);
        setStep('details');
      }
    } else {
      setActiveMethod(methodId);
      setCustomAmount('');
    }
  };

  const addSplitPayment = () => {
    if (!activeMethod || !customAmount) return;

    const method = paymentMethods.find(m => m.id === activeMethod);
    if (method) {
      const amount = parseFloat(customAmount);
      const fee = (amount * method.fee) / 100;
      
      setSelectedMethods(prev => [...prev, { 
        methodId: activeMethod, 
        amount, 
        fee 
      }]);
      
      setActiveMethod('');
      setCustomAmount('');
    }
  };

  const removePaymentMethod = (index: number) => {
    setSelectedMethods(prev => prev.filter((_, i) => i !== index));
  };

  const handleCompletePayment = () => {
    if (selectedMethods.length > 0 && getRemainingAmount() <= 0) {
      onPaymentComplete(selectedMethods);
    }
  };

  const getPaymentIcon = (methodId: string) => {
    const method = paymentMethods.find(m => m.id === methodId);
    if (method) {
      const IconComponent = method.icon;
      return <IconComponent className="h-5 w-5" />;
    }
    return null;
  };

  const getPaymentName = (methodId: string) => {
    const method = paymentMethods.find(m => m.id === methodId);
    return method?.name || methodId;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <CreditCard className="h-6 w-6 mr-3" />
                Payment Processing
              </h2>
              <p className="text-indigo-100">
                Total Amount: OMR {calculateTotalWithTip().toFixed(3)}
                {tipAmount && ` (includes OMR ${parseFloat(tipAmount).toFixed(3)} tip)`}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 text-2xl font-bold"
            >
              ×
            </button>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="p-6 border-b bg-gray-50">
          <div className="flex items-center justify-center space-x-8">
            {['select', 'details', 'confirmation'].map((stepName, index) => (
              <div key={stepName} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  step === stepName ? 'bg-indigo-600 text-white' :
                  index < ['select', 'details', 'confirmation'].indexOf(step) ? 'bg-green-500 text-white' :
                  'bg-gray-300 text-gray-600'
                }`}>
                  {index < ['select', 'details', 'confirmation'].indexOf(step) ? <Check className="h-4 w-4" /> : index + 1}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  step === stepName ? 'text-indigo-600' : 'text-gray-600'
                }`}>
                  {stepName.charAt(0).toUpperCase() + stepName.slice(1)}
                </span>
                {index < 2 && <ArrowRight className="h-4 w-4 text-gray-400 mx-4" />}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto h-full max-h-[60vh]">
          {step === 'select' && (
            <div className="space-y-6">
              {/* Payment Mode Selection */}
              <div className="flex space-x-4">
                <button
                  onClick={() => setSplitMode('single')}
                  className={`flex-1 p-4 rounded-lg border-2 transition-colors ${
                    splitMode === 'single'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <Banknote className="h-8 w-8 mx-auto mb-2" />
                    <h3 className="font-bold">Single Payment</h3>
                    <p className="text-sm text-gray-600">Pay full amount with one method</p>
                  </div>
                </button>
                <button
                  onClick={() => setSplitMode('split')}
                  className={`flex-1 p-4 rounded-lg border-2 transition-colors ${
                    splitMode === 'split'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <CreditCard className="h-8 w-8 mx-auto mb-2" />
                    <h3 className="font-bold">Split Payment</h3>
                    <p className="text-sm text-gray-600">Pay with multiple methods</p>
                  </div>
                </button>
              </div>

              {/* Tip Selection */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-bold text-blue-900 mb-3">Add Tip</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {[10, 15, 20].map((percentage) => (
                    <button
                      key={percentage}
                      onClick={() => setTipAmount(((totalAmount * percentage) / 100).toFixed(2))}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm"
                    >
                      {percentage}%
                    </button>
                  ))}
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-blue-700">Custom tip:</span>
                  <input
                    type="number"
                    value={tipAmount}
                    onChange={(e) => setTipAmount(e.target.value)}
                    placeholder="0.00"
                    step="0.01"
                    className="px-3 py-1 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 w-20"
                  />
                  <span className="text-sm text-blue-700">OMR</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <h3 className="font-bold text-gray-900 mb-4">Select Payment Method</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {paymentMethods.map((method) => (
                    <div
                      key={method.id}
                      onClick={() => addPaymentMethod(method.id)}
                      className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 hover:bg-indigo-50 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <method.icon className="h-6 w-6 text-indigo-600 mr-3" />
                          <h4 className="font-bold text-gray-900">{method.name}</h4>
                        </div>
                        {method.fee > 0 && (
                          <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">
                            {method.fee}% fee
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{method.description}</p>
                      <div className="text-xs text-gray-500">
                        Processing: {method.processingTime}
                        {method.dailyLimit > 0 && ` • Limit: OMR ${method.dailyLimit.toLocaleString()}`}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 'details' && splitMode === 'split' && (
            <div className="space-y-6">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center text-yellow-800 mb-2">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  <span className="font-bold">Split Payment Setup</span>
                </div>
                <div className="text-sm text-yellow-700">
                  Remaining amount: OMR {getRemainingAmount().toFixed(3)}
                </div>
              </div>

              {/* Selected Payments */}
              {selectedMethods.length > 0 && (
                <div>
                  <h3 className="font-bold text-gray-900 mb-3">Selected Payments</h3>
                  <div className="space-y-2">
                    {selectedMethods.map((payment, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          {getPaymentIcon(payment.methodId)}
                          <span className="ml-2 font-medium">{getPaymentName(payment.methodId)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold">OMR {payment.amount.toFixed(3)}</span>
                          {payment.fee > 0 && (
                            <span className="text-xs text-red-600">(+{payment.fee.toFixed(2)} fee)</span>
                          )}
                          <button
                            onClick={() => removePaymentMethod(index)}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add Split Payment */}
              {getRemainingAmount() > 0 && (
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h3 className="font-bold text-gray-900 mb-3">Add Another Payment</h3>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                      <input
                        type="number"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder="0.00"
                        step="0.01"
                        max={getRemainingAmount()}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Method</label>
                      <select
                        value={activeMethod}
                        onChange={(e) => setActiveMethod(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="">Select method</option>
                        {paymentMethods.map((method) => (
                          <option key={method.id} value={method.id}>
                            {method.name} {method.fee > 0 && `(${method.fee}% fee)`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={addSplitPayment}
                    disabled={!customAmount || !activeMethod}
                    className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Add Payment
                  </button>
                </div>
              )}
            </div>
          )}

          {step === 'confirmation' && (
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center text-green-800 mb-2">
                  <Check className="h-5 w-5 mr-2" />
                  <span className="font-bold">Payment Summary</span>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-4">Payment Details</h3>
                <div className="space-y-3">
                  {selectedMethods.map((payment, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <div className="flex items-center">
                        {getPaymentIcon(payment.methodId)}
                        <span className="ml-2">{getPaymentName(payment.methodId)}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">OMR {payment.amount.toFixed(3)}</div>
                        {payment.fee > 0 && (
                          <div className="text-xs text-red-600">Fee: OMR {payment.fee.toFixed(2)}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center font-bold text-lg">
                    <span>Total Processing</span>
                    <span>OMR {(selectedMethods.reduce((sum, p) => sum + p.amount + p.fee, 0)).toFixed(3)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm text-gray-600">
                    <span>Original Amount</span>
                    <span>OMR {totalAmount.toFixed(3)}</span>
                  </div>
                  {tipAmount && (
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>Tip</span>
                      <span>OMR {parseFloat(tipAmount).toFixed(3)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center text-sm text-gray-600">
                    <span>Processing Fees</span>
                    <span>OMR {selectedMethods.reduce((sum, p) => sum + p.fee, 0).toFixed(3)}</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setStep('select')}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  Back
                </button>
                <button
                  onClick={handleCompletePayment}
                  disabled={getRemainingAmount() > 0}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Complete Payment
                </button>
              </div>
            </div>
          )}

          {/* Navigation */}
          {step === 'details' && selectedMethods.length > 0 && getRemainingAmount() <= 0 && (
            <div className="flex justify-end pt-4 border-t">
              <button
                onClick={() => setStep('confirmation')}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Continue to Confirmation
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MultiPaymentProcessor;