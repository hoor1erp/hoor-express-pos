import React, { useState, useEffect, useCallback } from 'react';
import {
  Search, Trash2, CreditCard, Banknote, User,
  Clock, X, Settings, Camera, Plus, Minus,
  Save, Calculator, Scale, Printer,
  ChevronLeft, FileText, BarChart3, Package, TrendingUp
} from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useProductStore } from '@/stores/productStore';
import { useCustomerStore } from '@/stores/customerStore';
import { useHeldSalesStore } from '@/stores/heldSalesStore';
import { formatCurrency, generateId } from '@/utils';
import { Product, CartItem, Customer } from '@/types';

// Toast notification
const Toast: React.FC<{ message: string; type?: 'success' | 'error' | 'info'; onClose: () => void }> = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? 'bg-green-600' : type === 'error' ? 'bg-red-600' : 'bg-gray-900';

  return (
    <div className={`fixed bottom-24 left-1/2 transform -translate-x-1/2 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-[9999] animate-fade-in-up font-medium`}>
      {message}
    </div>
  );
};

// Numeric Keypad Modal
interface KeypadModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  value: string;
  onChange: (value: string) => void;
  onConfirm: () => void;
  maxLength?: number;
  isPrice?: boolean;
}

const KeypadModal: React.FC<KeypadModalProps> = ({
  isOpen, onClose, title, value, onChange, onConfirm, maxLength = 8, isPrice = false
}) => {
  if (!isOpen) return null;

  const handleNumberClick = (num: string) => {
    if (value.length < maxLength) {
      if (isPrice && num === '0' && value === '0') return;
      if (num === '.' && value.includes('.')) return;
      onChange(value === '0' && num !== '.' ? num : value + num);
    }
  };

  const handleBackspace = () => {
    onChange(value.slice(0, -1) || '0');
  };

  const handleClear = () => {
    onChange('0');
  };

  const displayValue = isPrice ? parseFloat(value || '0').toFixed(3) : value;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[2000]" onClick={onClose}>
      <div className="bg-white rounded-xl w-80" onClick={e => e.stopPropagation()}>
        <div className="bg-[#3B3472] text-white p-4 rounded-t-xl flex justify-between items-center">
          <h3 className="text-lg font-bold">{title}</h3>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-4">
          <div className="bg-gray-100 rounded-lg p-4 mb-4 text-center">
            <span className="text-3xl font-bold font-mono">{displayValue}</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button
                key={num}
                onClick={() => handleNumberClick(num.toString())}
                className="p-4 bg-gray-100 rounded-lg font-bold text-xl hover:bg-gray-200 active:bg-gray-300"
              >
                {num}
              </button>
            ))}
            <button onClick={handleClear} className="p-4 bg-yellow-100 rounded-lg font-bold hover:bg-yellow-200">C</button>
            <button onClick={() => handleNumberClick('0')} className="p-4 bg-gray-100 rounded-lg font-bold text-xl hover:bg-gray-200">0</button>
            <button onClick={handleBackspace} className="p-4 bg-red-100 rounded-lg font-bold hover:bg-red-200">⌫</button>
          </div>
          <div className="flex gap-2 mt-2">
            <button onClick={onConfirm} className="flex-1 p-3 bg-[#3B3472] text-white rounded-lg font-bold hover:bg-[#2A265E]">OK</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Virtual Keyboard Modal
interface VirtualKeyboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  value: string;
  onChange: (value: string) => void;
  onConfirm: () => void;
  isNumeric?: boolean;
}

const VirtualKeyboardModal: React.FC<VirtualKeyboardModalProps> = ({
  isOpen, onClose, title, value, onChange, onConfirm, isNumeric = false
}) => {
  const [shift, setShift] = useState(false);

  if (!isOpen) return null;

  const handleKeyPress = (key: string) => {
    if (key === 'shift') {
      setShift(!shift);
      return;
    }
    if (key === 'backspace') {
      onChange(value.slice(0, -1));
      return;
    }
    if (key === 'space') {
      onChange(value + ' ');
      return;
    }
    const char = shift ? key.toUpperCase() : key.toLowerCase();
    onChange(value + char);
    if (shift) setShift(false);
  };

  const numericKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  const alphaKeys = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
  const displayValue = value || '';

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[2000]" onClick={onClose}>
      <div className="bg-white rounded-xl w-[500px]" onClick={e => e.stopPropagation()}>
        <div className="bg-[#3B3472] text-white p-4 rounded-t-xl flex justify-between items-center">
          <h3 className="text-lg font-bold">{title}</h3>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-4">
          <div className="bg-gray-100 rounded-lg p-4 mb-4 text-left min-h-[60px] font-mono text-lg">
            {displayValue || <span className="text-gray-400">Type here...</span>}
          </div>

          {isNumeric ? (
            <div className="grid grid-cols-3 gap-2">
              {numericKeys.map(num => (
                <button
                  key={num}
                  onClick={() => handleKeyPress(num)}
                  className="p-4 bg-gray-100 rounded-lg font-bold text-xl hover:bg-gray-200"
                >
                  {num}
                </button>
              ))}
              <button onClick={() => handleKeyPress('.')} className="p-4 bg-gray-100 rounded-lg font-bold text-xl hover:bg-gray-200">.</button>
              <button onClick={() => handleKeyPress('0')} className="p-4 bg-gray-100 rounded-lg font-bold text-xl hover:bg-gray-200">0</button>
              <button onClick={() => onChange(value.slice(0, -1))} className="p-4 bg-red-100 rounded-lg font-bold hover:bg-red-200">⌫</button>
            </div>
          ) : (
            <div className="space-y-2">
              {alphaKeys.map((row, i) => (
                <div key={i} className="flex justify-center gap-1">
                  {row.split('').map(key => (
                    <button
                      key={key}
                      onClick={() => handleKeyPress(key)}
                      className={`p-3 w-10 bg-gray-100 rounded font-bold hover:bg-gray-200 ${shift ? 'bg-[#3B3472] text-white' : ''}`}
                    >
                      {shift ? key : key.toLowerCase()}
                    </button>
                  ))}
                </div>
              ))}
              <div className="flex justify-center gap-1">
                <button onClick={() => setShift(!shift)} className="p-3 w-16 bg-gray-100 rounded font-bold hover:bg-gray-200">
                  <ChevronLeft size={16} className="mx-auto" />
                </button>
                <button onClick={() => handleKeyPress('space')} className="p-3 flex-1 bg-gray-100 rounded font-bold hover:bg-gray-200">SPACE</button>
                <button onClick={() => onChange(value.slice(0, -1))} className="p-3 w-16 bg-red-100 rounded font-bold hover:bg-red-200">⌫</button>
              </div>
            </div>
          )}

          <div className="flex gap-2 mt-4">
            <button onClick={onClose} className="flex-1 p-3 bg-gray-200 text-gray-700 rounded-lg font-bold hover:bg-gray-300">Cancel</button>
            <button onClick={onConfirm} className="flex-1 p-3 bg-[#3B3472] text-white rounded-lg font-bold hover:bg-[#2A265E]">OK</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Discount Modal
interface DiscountModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: CartItem | null;
  onConfirm: (discount: number, type: 'percent' | 'fixed') => void;
}

const DiscountModal: React.FC<DiscountModalProps> = ({ isOpen, onClose, item, onConfirm }) => {
  const [discountType, setDiscountType] = useState<'percent' | 'fixed'>('percent');
  const [value, setValue] = useState('0');

  useEffect(() => {
    if (isOpen) setValue('0');
  }, [isOpen]);

  if (!isOpen || !item) return null;

  const handleConfirm = () => {
    const numValue = parseFloat(value);
    if (isNaN(numValue) || numValue < 0) return;
    onConfirm(numValue, discountType);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[2000]" onClick={onClose}>
      <div className="bg-white rounded-xl w-80" onClick={e => e.stopPropagation()}>
        <div className="bg-[#3B3472] text-white p-4 rounded-t-xl flex justify-between items-center">
          <h3 className="text-lg font-bold">Apply Discount</h3>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-4">
          <div className="bg-gray-100 rounded-lg p-3 mb-4 text-center">
            <div className="text-sm text-gray-600">Item: <strong>{item.product.name}</strong></div>
            <div className="text-xl font-bold text-[#3B3472]">{formatCurrency(item.total)}</div>
          </div>

          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setDiscountType('percent')}
              className={`flex-1 p-3 rounded-lg font-bold ${discountType === 'percent' ? 'bg-[#3B3472] text-white' : 'bg-gray-100'}`}
            >
              Percent %
            </button>
            <button
              onClick={() => setDiscountType('fixed')}
              className={`flex-1 p-3 rounded-lg font-bold ${discountType === 'fixed' ? 'bg-[#3B3472] text-white' : 'bg-gray-100'}`}
            >
              Fixed OMR
            </button>
          </div>

          <div className="bg-gray-100 rounded-lg p-4 mb-4 text-center">
            <span className="text-3xl font-bold font-mono">{value}</span>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-4">
            {[7, 8, 9, 4, 5, 6, 1, 2, 3].map(num => (
              <button
                key={num}
                onClick={() => setValue(value === '0' ? num.toString() : value + num)}
                className="p-3 bg-gray-100 rounded-lg font-bold hover:bg-gray-200"
              >
                {num}
              </button>
            ))}
            <button onClick={() => setValue('0')} className="p-3 bg-gray-100 rounded-lg font-bold hover:bg-gray-200">0</button>
            <button onClick={() => setValue(value + '.')} className="p-3 bg-gray-100 rounded-lg font-bold hover:bg-gray-200">.</button>
            <button onClick={() => setValue(value.slice(0, -1) || '0')} className="p-3 bg-red-100 rounded-lg font-bold hover:bg-red-200">⌫</button>
          </div>

          <div className="flex gap-2">
            <button onClick={onClose} className="flex-1 p-3 bg-gray-200 text-gray-700 rounded-lg font-bold">Cancel</button>
            <button onClick={handleConfirm} className="flex-1 p-3 bg-[#3B3472] text-white rounded-lg font-bold hover:bg-[#2A265E]">Apply</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Customer Modal
interface CustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (customer: Partial<Customer>) => void;
  onSelect: (customer: Customer) => void;
  existingCustomers: Customer[];
}

const CustomerModal: React.FC<CustomerModalProps> = ({ isOpen, onClose, onSave, onSelect, existingCustomers }) => {
  const [mode, setMode] = useState<'select' | 'new'>('select');
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', address: ''
  });

  if (!isOpen) return null;

  const handleSave = () => {
    if (!formData.name.trim() || !formData.phone.trim()) return;
    onSave(formData);
    setFormData({ name: '', phone: '', email: '', address: '' });
    setMode('select');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[2000]" onClick={onClose}>
      <div className="bg-white rounded-xl w-[500px] max-h-[80vh] overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="bg-[#3B3472] text-white p-4 flex justify-between items-center">
          <h3 className="text-lg font-bold">Customer Information</h3>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-4">
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setMode('select')}
              className={`flex-1 p-3 rounded-lg font-bold ${mode === 'select' ? 'bg-[#3B3472] text-white' : 'bg-gray-100'}`}
            >
              Select Customer
            </button>
            <button
              onClick={() => setMode('new')}
              className={`flex-1 p-3 rounded-lg font-bold ${mode === 'new' ? 'bg-[#3B3472] text-white' : 'bg-gray-100'}`}
            >
              New Customer
            </button>
          </div>

          {mode === 'select' ? (
            <div className="max-h-[300px] overflow-y-auto">
              {existingCustomers.map(customer => (
                <div
                  key={customer.id}
                  onClick={() => { onSelect(customer); onClose(); }}
                  className="p-3 border rounded-lg mb-2 cursor-pointer hover:bg-gray-50"
                >
                  <div className="font-bold">{customer.name}</div>
                  <div className="text-sm text-gray-500">{customer.phone} {customer.email && `• ${customer.email}`}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1">Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 border rounded-lg"
                  placeholder="Customer name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full p-3 border rounded-lg"
                  placeholder="+968 XXXX XXXX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-3 border rounded-lg"
                  placeholder="customer@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Address</label>
                <textarea
                  value={formData.address}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                  className="w-full p-3 border rounded-lg"
                  rows={2}
                  placeholder="Address"
                />
              </div>
              <button
                onClick={handleSave}
                disabled={!formData.name.trim() || !formData.phone.trim()}
                className="w-full p-3 bg-[#3B3472] text-white rounded-lg font-bold hover:bg-[#2A265E] disabled:opacity-50"
              >
                Save Customer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Payment Modal
interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onComplete: (method: string, amountReceived: number) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, total, onComplete }) => {
  const [selectedMethod, setSelectedMethod] = useState('cash');
  const [amountReceived, setAmountReceived] = useState('');
  const [splitMode, setSplitMode] = useState(false);

  if (!isOpen) return null;

  const change = parseFloat(amountReceived) - total;

  const quickAmounts = [5, 10, 20, 50, 100, Math.ceil(total)];

  const handleComplete = () => {
    const amount = parseFloat(amountReceived) || total;
    onComplete(selectedMethod, amount);
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[2000]" onClick={onClose}>
      <div className="bg-white rounded-xl w-[600px] max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
        <div className="bg-[#3B3472] text-white p-4 flex justify-between items-center sticky top-0">
          <h2 className="text-xl font-bold">Complete Payment - {formatCurrency(total)}</h2>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-4 grid grid-cols-2 gap-4">
          <div>
            <h3 className="font-bold mb-2">Payment Method</h3>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {[
                { id: 'cash', name: 'Cash', icon: Banknote },
                { id: 'card', name: 'Card', icon: CreditCard },
                { id: 'credit', name: 'Credit', icon: Clock },
              ].map(method => (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`p-3 border-2 rounded-lg ${selectedMethod === method.id ? 'border-[#3B3472] bg-[#3B3472]/10' : 'border-gray-200'}`}
                >
                  <method.icon className="w-6 h-6 mx-auto mb-1" />
                  <span className="font-semibold">{method.name}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 mb-3">
              <input
                type="checkbox"
                id="split-payment"
                checked={splitMode}
                onChange={e => setSplitMode(e.target.checked)}
                className="w-4 h-4"
              />
              <label htmlFor="split-payment" className="font-medium">Split Payment</label>
            </div>

            {selectedMethod === 'cash' && !splitMode && (
              <>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {quickAmounts.map(amt => (
                    <button
                      key={amt}
                      onClick={() => setAmountReceived(amt.toString())}
                      className="p-2 bg-gray-100 rounded hover:bg-gray-200 font-semibold text-sm"
                    >
                      {amt}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  placeholder="Amount Received"
                  value={amountReceived}
                  onChange={e => setAmountReceived(e.target.value)}
                  className="w-full p-3 border-2 border-[#3B3472] rounded-lg text-xl font-bold text-center mb-3"
                />
              </>
            )}
          </div>

          <div>
            <div className="bg-gray-100 p-4 rounded-lg">
              <div className="flex justify-between py-2">
                <span>Subtotal</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between py-2">
                <span>VAT (0%)</span>
                <span>{formatCurrency(0)}</span>
              </div>
              <div className="flex justify-between py-2 font-bold text-xl border-t-2 border-gray-300 mt-2 pt-2">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
              {amountReceived && parseFloat(amountReceived) > total && (
                <div className="mt-4 bg-[#20c997] text-white p-3 rounded-lg text-center">
                  <div className="text-sm">Change</div>
                  <div className="text-3xl font-bold">{formatCurrency(change)}</div>
                </div>
              )}
            </div>
            <button
              onClick={handleComplete}
              className="w-full p-4 bg-[#F47A20] text-white rounded-xl font-bold text-lg mt-4 hover:bg-[#FF8C40]"
            >
              Complete Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Receipt Preview Modal
interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  totals: { subtotal: number; discount: number; vat: number; total: number };
  paymentMethod: string;
  amountReceived: number;
  change: number;
  customer?: Customer | null;
}

const ReceiptModal: React.FC<ReceiptModalProps> = ({
  isOpen, onClose, items, totals, paymentMethod, amountReceived, change, customer
}) => {
  const [printing, setPrinting] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    setPrinting(true);
    setTimeout(() => {
      window.print();
      setPrinting(false);
    }, 100);
  };

  const receiptNumber = `INV-${Date.now().toString().slice(-6)}`;
  const now = new Date();

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[2000]" onClick={onClose}>
      <div className="bg-white rounded-xl w-[400px] max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
        <div className="bg-[#3B3472] text-white p-4 flex justify-between items-center sticky top-0">
          <h2 className="text-lg font-bold">Receipt Preview</h2>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-4">
          <div className="bg-white border-2 border-gray-200 rounded-lg p-4 text-sm font-mono mb-4" id="receipt-content">
            <div className="text-center mb-4">
              <div className="text-2xl">🏪</div>
              <div className="font-bold text-lg">HOOR ONE LITE</div>
              <div className="text-xs text-gray-500">Small Grocery Store</div>
              <div className="text-xs text-gray-500">Muscat, Sultanate of Oman</div>
              <div className="text-xs text-gray-500">Tel: +968 1234 5678</div>
              <div className="text-xs text-gray-500">CR: 1234567 | Tax ID: OM-123456789</div>
            </div>

            <div className="border-t border-b border-dashed py-2 my-2">
              <div className="flex justify-between">
                <span>Receipt #:</span>
                <span>{receiptNumber}</span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span>{now.toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Time:</span>
                <span>{now.toLocaleTimeString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Cashier:</span>
                <span>Cashier01</span>
              </div>
              {customer && (
                <div className="flex justify-between">
                  <span>Customer:</span>
                  <span>{customer.name}</span>
                </div>
              )}
            </div>

            <div className="border-b border-dashed py-2 mb-2">
              <div className="flex justify-between font-bold">
                <span style={{ flex: 2 }}>ITEM</span>
                <span style={{ width: 60, textAlign: 'right' }}>QTY×PRICE</span>
                <span style={{ width: 60, textAlign: 'right' }}>TOTAL</span>
              </div>
            </div>

            {items.map((item, idx) => (
              <div key={idx} className="flex justify-between py-1">
                <span style={{ flex: 2 }}>{item.product.name}</span>
                <span style={{ width: 60, textAlign: 'right' }}>{item.quantity}×{item.unitPrice.toFixed(2)}</span>
                <span style={{ width: 60, textAlign: 'right' }}>{item.total.toFixed(2)}</span>
              </div>
            ))}

            <div className="border-t border-dashed py-2 mt-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{formatCurrency(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount:</span>
                <span>{formatCurrency(totals.discount)}</span>
              </div>
              <div className="flex justify-between">
                <span>VAT (5%):</span>
                <span>{formatCurrency(totals.vat)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t border-gray-300 mt-1 pt-1">
                <span>TOTAL:</span>
                <span>{formatCurrency(totals.total)}</span>
              </div>
            </div>

            <div className="border-t border-dashed py-2 mt-2">
              <div className="flex justify-between">
                <span>Payment:</span>
                <span>{paymentMethod}</span>
              </div>
              {paymentMethod === 'cash' && (
                <>
                  <div className="flex justify-between">
                    <span>Cash:</span>
                    <span>{formatCurrency(amountReceived)}</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span>Change:</span>
                    <span>{formatCurrency(change)}</span>
                  </div>
                </>
              )}
            </div>

            <div className="text-center mt-4 text-xs text-gray-500">
              <div className="font-bold">Thank You For Your Purchase!</div>
              <div className="mt-2">No exchange without receipt</div>
              <div>Valid for 7 days from purchase date</div>
              <div className="mt-2">This is a computer-generated receipt</div>
              <div>VAT Inclusive | Oman Tax Compliant</div>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              disabled={printing}
              className="flex-1 p-3 bg-[#3B3472] text-white rounded-lg font-bold hover:bg-[#2A265E] flex items-center justify-center gap-2"
            >
              <Printer size={18} />
              Print
            </button>
            <button
              onClick={onClose}
              className="flex-1 p-3 bg-gray-200 text-gray-700 rounded-lg font-bold hover:bg-gray-300"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reports Modal
interface ReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ReportsModal: React.FC<ReportsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const reports = [
    { id: 'sales', name: 'Sales Report', icon: TrendingUp, desc: 'Daily sales summary' },
    { id: 'category', name: 'Sales by Category', icon: BarChart3, desc: 'Category-wise analysis' },
    { id: 'stock', name: 'Stock Report', icon: Package, desc: 'Current inventory levels' },
    { id: 'customer', name: 'Customer Report', icon: User, desc: 'Customer analytics' },
  ];

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[2000]" onClick={onClose}>
      <div className="bg-white rounded-xl w-[500px]" onClick={e => e.stopPropagation()}>
        <div className="bg-[#3B3472] text-white p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FileText size={20} />
            Reports
          </h2>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-2 gap-3">
            {reports.map(report => (
              <div
                key={report.id}
                className="p-4 border rounded-lg cursor-pointer hover:bg-gray-50 hover:border-[#3B3472] transition-colors"
              >
                <report.icon className="w-8 h-8 text-[#3B3472] mb-2" />
                <div className="font-bold">{report.name}</div>
                <div className="text-sm text-gray-500">{report.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Stock Management Modal
interface StockModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'in' | 'out' | 'adjust' | 'dayopen';
}

const StockModal: React.FC<StockModalProps> = ({ isOpen, onClose, type }) => {
  if (!isOpen) return null;

  const titles = {
    in: 'Stock In',
    out: 'Stock Out',
    adjust: 'Stock Adjustment',
    dayopen: 'Day Open'
  };

  const icons = {
    in: '↓',
    out: '↑',
    adjust: '≈',
    dayopen: '📅'
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[2000]" onClick={onClose}>
      <div className="bg-white rounded-xl w-[500px]" onClick={e => e.stopPropagation()}>
        <div className="bg-[#3B3472] text-white p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span>{icons[type]}</span>
            {titles[type]}
          </h2>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-4">
          <div className="bg-blue-50 p-3 rounded-lg mb-4 text-sm text-blue-700">
            <i className="fas fa-info-circle mr-2"></i>
            {type === 'in' && 'Record goods received from suppliers.'}
            {type === 'out' && 'Remove stock from inventory (damaged, expired, lost).'}
            {type === 'adjust' && 'Correct stock discrepancies between physical count and system.'}
            {type === 'dayopen' && 'Start your business day by setting the opening cash balance.'}
          </div>

          <div className="space-y-3">
            {type === 'dayopen' ? (
              <div>
                <label className="block text-sm font-medium mb-1">Opening Cash Balance:</label>
                <input type="number" className="w-full p-3 border rounded-lg" placeholder="0.000" step="0.001" />
              </div>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium mb-1">Product:</label>
                  <select className="w-full p-3 border rounded-lg">
                    <option value="">Select Product</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Quantity:</label>
                  <input type="number" className="w-full p-3 border rounded-lg" placeholder="0" step="0.001" />
                </div>
              </>
            )}
            <div className="flex gap-2 mt-4">
              <button onClick={onClose} className="flex-1 p-3 bg-gray-200 text-gray-700 rounded-lg font-bold">Cancel</button>
              <button className="flex-1 p-3 bg-[#3B3472] text-white rounded-lg font-bold hover:bg-[#2A265E]">
                {type === 'dayopen' ? 'Open Day' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Help Modal
interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { category: 'Sales', items: [
      { name: 'New Sale', key: 'F1' },
      { name: 'Credit Bill', key: 'F2' },
      { name: 'Item Search', key: 'F3' },
      { name: 'Price Check', key: 'F6' },
      { name: 'Weigh Scale', key: 'F7' },
      { name: 'Hold Bill', key: 'F8' },
      { name: 'Refund', key: 'F9' },
      { name: 'Payment', key: 'F12' },
    ]},
    { category: 'Actions', items: [
      { name: 'Line Discount', key: 'F5' },
      { name: 'Select Customer', key: 'Alt+C' },
      { name: 'Settings', key: 'Alt+F10' },
      { name: 'Language', key: 'Alt+L' },
      { name: 'Logout', key: 'Alt+Q' },
    ]},
  ];

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[2000]" onClick={onClose}>
      <div className="bg-white rounded-xl w-[600px] max-h-[80vh] overflow-auto" onClick={e => e.stopPropagation()}>
        <div className="bg-[#3B3472] text-white p-4 flex justify-between items-center sticky top-0">
          <h2 className="text-xl font-bold">Keyboard Shortcuts</h2>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-4">
          {shortcuts.map(group => (
            <div key={group.category} className="mb-4">
              <h3 className="font-bold text-[#3B3472] mb-2">{group.category}</h3>
              <div className="grid grid-cols-2 gap-2">
                {group.items.map(item => (
                  <div key={item.key} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span>{item.name}</span>
                    <kbd className="px-2 py-1 bg-gray-200 rounded text-sm font-mono">{item.key}</kbd>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Settings Modal
interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[2000]" onClick={onClose}>
      <div className="bg-white rounded-xl w-[600px]" onClick={e => e.stopPropagation()}>
        <div className="bg-[#3B3472] text-white p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Settings size={20} />
            Settings
          </h2>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-bold">Preview before Print</div>
                <div className="text-sm text-gray-500">Show receipt preview before printing</div>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-bold">Auto Print</div>
                <div className="text-sm text-gray-500">Automatically print receipt after payment</div>
              </div>
              <input type="checkbox" className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-bold">Auto-open Customer Display</div>
                <div className="text-sm text-gray-500">Open customer display on startup</div>
              </div>
              <input type="checkbox" className="w-5 h-5" />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={onClose} className="flex-1 p-3 bg-gray-200 text-gray-700 rounded-lg font-bold">Close</button>
            <button className="flex-1 p-3 bg-[#3B3472] text-white rounded-lg font-bold hover:bg-[#2A265E]">Save</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main POS Interface Component
const POSInterface: React.FC = () => {
  // State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isOffline] = useState(false);

  // Modals
  const [keypadModalOpen, setKeypadModalOpen] = useState(false);
  const [keypadConfig] = useState({ title: '', value: '0', isPrice: false, onConfirm: () => {} });

  const [virtualKeyboardOpen, setVirtualKeyboardOpen] = useState(false);
  const [virtualKeyboardConfig, setVirtualKeyboardConfig] = useState({ title: '', value: '', isNumeric: false, onConfirm: () => {} });

  const [discountModalOpen, setDiscountModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CartItem | null>(null);

  const [customerModalOpen, setCustomerModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [receiptModalOpen, setReceiptModalOpen] = useState(false);
  const [reportsModalOpen, setReportsModalOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [stockModalType, setStockModalType] = useState<'in' | 'out' | 'adjust' | 'dayopen'>('in');
  const [stockModalOpen, setStockModalOpen] = useState(false);

  // Receipt state
  const [receiptData, setReceiptData] = useState<{
    items: CartItem[];
    totals: { subtotal: number; discount: number; vat: number; total: number };
    paymentMethod: string;
    amountReceived: number;
    change: number;
    customer: Customer | null;
  } | null>(null);

  // Stores
  const { currentCart, addItem, removeItem, updateItemQuantity, updateItemDiscount, clearCart } = useCartStore();
  const { products, categories, selectedCategory, setSelectedCategory, searchQuery, setSearchQuery, initializeSampleData } = useProductStore();
  const { currentCustomer, setCurrentCustomer, addCustomer } = useCustomerStore();
  const { holdSale } = useHeldSalesStore();

  // Initialize
  useEffect(() => {
    initializeSampleData();
  }, []);

  // Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Toast helper
  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
  }, []);

  // Calculate totals
  const totals = React.useMemo(() => {
    let subtotal = 0;
    let totalDiscount = 0;
    let totalVat = 0;

    currentCart?.items.forEach(item => {
      const itemTotal = item.unitPrice * item.quantity;
      subtotal += itemTotal;
      totalDiscount += item.discount;
      totalVat += item.tax;
    });

    return {
      subtotal: parseFloat(subtotal.toFixed(2)),
      discount: parseFloat(totalDiscount.toFixed(2)),
      vat: parseFloat(totalVat.toFixed(2)),
      total: parseFloat((subtotal - totalDiscount + totalVat).toFixed(2))
    };
  }, [currentCart]);

  // Filtered products
  const filteredProducts = React.useMemo(() => {
    return products.filter(product => {
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      const matchesSearch = !searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.code.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch && product.isActive;
    });
  }, [products, selectedCategory, searchQuery]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // F1 - New Sale
      if (e.key === 'F1') {
        e.preventDefault();
        clearCart();
        setCurrentCustomer(null);
        showToast('🆕 New sale started', 'success');
      }
      // F2 - Credit Bill
      if (e.key === 'F2') {
        e.preventDefault();
        showToast(currentCustomer ? '🧍 Credit bill mode' : 'Select customer first', currentCustomer ? 'info' : 'info');
        if (!currentCustomer) setCustomerModalOpen(true);
      }
      // F3 - Item Search
      if (e.key === 'F3') {
        e.preventDefault();
        document.getElementById('cart-search')?.focus();
        showToast('🔎 Item search', 'info');
      }
      // F5 - Line Discount
      if (e.key === 'F5') {
        e.preventDefault();
        if (currentCart?.items && currentCart.items.length > 0) {
          const lastItem = currentCart.items[currentCart.items.length - 1];
          setSelectedItem(lastItem);
          setDiscountModalOpen(true);
          showToast('💸 Apply discount', 'info');
        }
      }
      // F7 - Weighing Scale
      if (e.key === 'F7') {
        e.preventDefault();
        showToast('⚖️ Weighing Scale - Feature coming soon', 'info');
      }
      // F8 - Hold Bill
      if (e.key === 'F8' && !e.shiftKey) {
        e.preventDefault();
        if (currentCart?.items && currentCart.items.length > 0) {
          holdSale(currentCart, 'Hold');
          clearCart();
          showToast('🕓 Sale held', 'success');
        }
      }
      // Shift+F8 - Retrieve
      if (e.key === 'F8' && e.shiftKey) {
        e.preventDefault();
        showToast('🔄 Retrieve held sale', 'info');
      }
      // F12 - Payment
      if (e.key === 'F12') {
        e.preventDefault();
        if (currentCart?.items && currentCart.items.length > 0) {
          setPaymentModalOpen(true);
          showToast('💳 Complete payment', 'info');
        }
      }
      // Alt+C - Customer
      if (e.altKey && e.key === 'c') {
        e.preventDefault();
        setCustomerModalOpen(true);
        showToast('👤 Select customer', 'info');
      }
      // Alt+F10 - Settings
      if (e.altKey && e.key === 'F10') {
        e.preventDefault();
        setSettingsModalOpen(true);
      }
      // F11 - Help
      if (e.key === 'F11') {
        e.preventDefault();
        setHelpModalOpen(true);
      }
      // Escape
      if (e.key === 'Escape') {
        setKeypadModalOpen(false);
        setVirtualKeyboardOpen(false);
        setDiscountModalOpen(false);
        setCustomerModalOpen(false);
        setPaymentModalOpen(false);
        setReceiptModalOpen(false);
        setReportsModalOpen(false);
        setHelpModalOpen(false);
        setSettingsModalOpen(false);
        setStockModalOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [currentCart, currentCustomer]);

  // Handlers
  const handleAddToCart = (product: Product) => {
    addItem(product, 1);
    showToast(`✅ ${product.name} added`, 'success');
  };

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(itemId);
      showToast('Item removed', 'info');
    } else {
      updateItemQuantity(itemId, newQuantity);
    }
  };

  const handleDiscount = (discount: number, type: 'percent' | 'fixed') => {
    if (selectedItem) {
      const finalDiscount = type === 'percent' ? (selectedItem.total * discount / 100) : discount;
      updateItemDiscount(selectedItem.id, finalDiscount);
      showToast('💸 Discount applied', 'success');
    }
  };

  const handlePayment = (method: string, amountReceived: number) => {
    const change = amountReceived - totals.total;

    setReceiptData({
      items: currentCart?.items || [],
      totals,
      paymentMethod: method,
      amountReceived,
      change,
      customer: currentCustomer
    });

    showToast('✅ Sale completed!', 'success');
    clearCart();
    setCurrentCustomer(null);
    setPaymentModalOpen(false);
    setReceiptModalOpen(true);
  };

  const handleSaveCustomer = (customerData: Partial<Customer>) => {
    const newCustomer: Customer = {
      id: generateId(),
      name: customerData.name || '',
      phone: customerData.phone || '',
      email: customerData.email,
      address: customerData.address,
      customerType: 'regular',
      balance: 0,
      loyaltyPoints: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    addCustomer(newCustomer);
    showToast(`✅ ${newCustomer.name} added`, 'success');
  };

  const handleSelectCustomer = (customer: Customer) => {
    setCurrentCustomer(customer);
    showToast(`👤 Customer: ${customer.name}`, 'info');
  };

  return (
    <div className="flex h-screen bg-[#F7F8FC]">
      {/* Toast */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Sidebar */}
      <aside className={`${sidebarCollapsed ? 'w-[70px]' : 'w-[280px]'} bg-white border-r border-gray-200 flex flex-col transition-all duration-300 flex-shrink-0`}>
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="p-3 bg-[#3B3472] text-white flex justify-center hover:bg-[#2A265E]"
        >
          <ChevronLeft size={20} className={`transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`} />
        </button>

        {!sidebarCollapsed && (
          <div className="p-3 flex-1 overflow-hidden flex flex-col">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#009BFF]" size={18} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-8 py-2 border border-gray-200 rounded-lg bg-[#F7F8FC] focus:border-[#3B3472] outline-none text-sm"
              />
            </div>

            <div className="flex gap-2 flex-wrap mb-3">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-3 py-1 rounded-full text-xs font-medium ${!selectedCategory ? 'bg-[#3B3472] text-white' : 'bg-gray-100'}`}
              >
                All
              </button>
              {categories.slice(0, 6).map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${selectedCategory === cat.id ? 'bg-[#3B3472] text-white' : 'bg-gray-100'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-2 content-start">
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  onClick={() => handleAddToCart(product)}
                  className="bg-white border border-gray-200 rounded-lg p-2 cursor-pointer hover:border-[#3B3472] hover:shadow-md transition-all"
                >
                  <div className="bg-[#F7F8FC] rounded h-16 flex items-center justify-center mb-2">
                    <Package className="text-[#3B3472]" size={24} />
                  </div>
                  <div className="text-xs font-semibold truncate">{product.name}</div>
                  <div className="text-[#3B3472] font-bold text-sm">{formatCurrency(product.price)}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-[60px] bg-[#3B3472] text-white flex items-center justify-between px-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <span className="text-xl">🏪</span>
            </div>
            <div>
              <div className="font-bold">HOOR ONE LITE</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${isOffline ? 'bg-red-500/30' : 'bg-white/15'}`}>
              <span className={`w-2 h-2 rounded-full ${isOffline ? 'bg-red-500' : 'bg-green-500'} animate-pulse`}></span>
              {isOffline ? 'Offline Mode' : 'Synced'}
            </div>

            <div className="bg-white/15 px-3 py-1.5 rounded-full text-sm font-medium">
              <Clock size={14} className="inline mr-1" />
              {currentTime.toLocaleTimeString()}
            </div>

            <button
              onClick={() => setSettingsModalOpen(true)}
              className="w-10 h-10 border border-[#009BFF] bg-[#009BFF]/20 rounded-lg flex items-center justify-center hover:bg-[#009BFF] transition-colors"
              title="Settings (Alt+F10)"
            >
              <Settings size={18} />
            </button>
          </div>
        </header>

        {/* Cart Area */}
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 p-3 overflow-hidden flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex-1 max-w-md relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3B3472]" size={18} />
                <input
                  id="cart-search"
                  type="text"
                  placeholder="Scan or search product..."
                  className="w-full pl-10 pr-20 py-2 border-2 border-[#3B3472] rounded-lg focus:outline-none"
                />
                <button
                  onClick={() => setVirtualKeyboardConfig({ title: 'Search Product', value: '', isNumeric: false, onConfirm: () => {} })}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#009BFF]"
                >
                  <Camera size={18} />
                </button>
              </div>

              <h2 className="text-xl font-bold">Current Sale</h2>

              <button
                onClick={() => setCustomerModalOpen(true)}
                className="w-10 h-10 border border-[#009BFF] bg-[#009BFF]/20 rounded-lg flex items-center justify-center hover:bg-[#009BFF] transition-colors"
                title="Select Customer (Alt+C)"
              >
                <User size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-white rounded-lg border border-gray-200">
              <table className="w-full">
                <thead className="bg-[#F7F8FC] sticky top-0">
                  <tr>
                    <th className="p-2 text-center text-sm font-semibold">Code</th>
                    <th className="p-2 text-left text-sm font-semibold">Product</th>
                    <th className="p-2 text-center text-sm font-semibold">Qty</th>
                    <th className="p-2 text-center text-sm font-semibold">UOM</th>
                    <th className="p-2 text-center text-sm font-semibold">Price</th>
                    <th className="p-2 text-center text-sm font-semibold">Discount</th>
                    <th className="p-2 text-center text-sm font-semibold">VAT</th>
                    <th className="p-2 text-center text-sm font-semibold">Total</th>
                    <th className="p-2 text-center text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(!currentCart?.items || currentCart.items.length === 0) ? (
                    <tr>
                      <td colSpan={9} className="p-8 text-center text-gray-500">
                        No items in cart. Add products to begin.
                      </td>
                    </tr>
                  ) : (
                    currentCart.items.map((item) => (
                      <tr key={item.id} className="border-b border-gray-100">
                        <td className="p-2 text-center text-sm">{item.product.code}</td>
                        <td className="p-2 text-left text-sm font-medium">{item.product.name}</td>
                        <td className="p-2 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center hover:bg-gray-200"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center hover:bg-gray-200"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </td>
                        <td className="p-2 text-center text-sm">{item.product.unit}</td>
                        <td className="p-2 text-center text-sm">{formatCurrency(item.unitPrice)}</td>
                        <td className="p-2 text-center text-sm">{formatCurrency(item.discount)}</td>
                        <td className="p-2 text-center text-sm">{formatCurrency(item.tax)}</td>
                        <td className="p-2 text-center text-sm font-bold">{formatCurrency(item.total)}</td>
                        <td className="p-2 text-center">
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-1 bg-red-500 text-white rounded hover:bg-red-600"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Payment Panel */}
          <div className="w-[300px] bg-white border-l border-gray-200 p-3 flex flex-col flex-shrink-0">
            <h2 className="font-bold mb-3">Payment</h2>

            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 mb-3">
              <div className="flex justify-between py-1 text-sm">
                <span>Subtotal:</span>
                <span>{formatCurrency(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between py-1 text-sm">
                <span>Discount:</span>
                <span>{formatCurrency(totals.discount)}</span>
              </div>
              <div className="flex justify-between py-1 text-sm">
                <span>VAT (5%):</span>
                <span>{formatCurrency(totals.vat)}</span>
              </div>
              <div className="flex justify-between py-2 font-bold text-lg border-t border-gray-200 mt-1">
                <span>Total:</span>
                <span className="text-[#3B3472]">{formatCurrency(totals.total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-2 flex-1 content-start">
              <button
                onClick={() => { clearCart(); setCurrentCustomer(null); showToast('🆕 New sale', 'success'); }}
                className="p-2 bg-green-500 text-white rounded-lg font-bold text-[10px] shadow-md hover:shadow-lg flex flex-col items-center gap-1"
                title="F1 - New Sale"
              >
                <Plus size={16} />
                New (F1)
              </button>

              <button
                onClick={() => setCustomerModalOpen(true)}
                className="p-2 bg-blue-500 text-white rounded-lg font-bold text-[10px] shadow-md hover:shadow-lg flex flex-col items-center gap-1"
                title="F2 - Credit Bill"
              >
                <User size={16} />
                Credit
              </button>

              <button
                onClick={() => {
                  if (currentCart?.items && currentCart.items.length > 0) {
                    holdSale(currentCart, 'Hold');
                    clearCart();
                    showToast('🕓 Sale held', 'success');
                  }
                }}
                className="p-2 bg-[#3B3472] text-white rounded-lg font-bold text-[10px] shadow-md hover:shadow-lg flex flex-col items-center gap-1"
                title="F8 - Hold Bill"
              >
                <Save size={16} />
                Hold
              </button>

              <button
                onClick={() => setReportsModalOpen(true)}
                className="p-2 bg-gray-500 text-white rounded-lg font-bold text-[10px] shadow-md hover:shadow-lg flex flex-col items-center gap-1"
              >
                <FileText size={16} />
                Reports
              </button>

              <button
                onClick={() => { setSelectedItem(currentCart?.items?.[currentCart.items.length - 1] || null); setDiscountModalOpen(true); }}
                className="p-2 bg-yellow-500 text-white rounded-lg font-bold text-[10px] shadow-md hover:shadow-lg flex flex-col items-center gap-1"
                title="F5 - Line Discount"
              >
                <Calculator size={16} />
                Discount
              </button>

              <button
                onClick={() => { setStockModalType('in'); setStockModalOpen(true); }}
                className="p-2 bg-purple-500 text-white rounded-lg font-bold text-[10px] shadow-md hover:shadow-lg flex flex-col items-center gap-1"
              >
                <Package size={16} />
                Stock In
              </button>

              <button
                onClick={() => { setStockModalType('out'); setStockModalOpen(true); }}
                className="p-2 bg-red-500 text-white rounded-lg font-bold text-[10px] shadow-md hover:shadow-lg flex flex-col items-center gap-1"
              >
                <Package size={16} />
                Stock Out
              </button>

              <button
                onClick={() => { setStockModalType('adjust'); setStockModalOpen(true); }}
                className="p-2 bg-orange-500 text-white rounded-lg font-bold text-[10px] shadow-md hover:shadow-lg flex flex-col items-center gap-1"
              >
                <Scale size={16} />
                Adjust
              </button>

              <button
                onClick={() => setHelpModalOpen(true)}
                className="p-2 bg-gray-400 text-white rounded-lg font-bold text-[10px] shadow-md hover:shadow-lg flex flex-col items-center gap-1"
                title="F11 - Help"
              >
                <Search size={16} />
                Help
              </button>
            </div>

            <button
              onClick={() => currentCart?.items && currentCart.items.length > 0 && setPaymentModalOpen(true)}
              disabled={!currentCart?.items || currentCart.items.length === 0}
              className="w-full p-4 bg-[#F47A20] text-white rounded-xl font-bold text-lg shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <CreditCard size={20} />
              Complete Sale (F12)
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <KeypadModal
        isOpen={keypadModalOpen}
        onClose={() => setKeypadModalOpen(false)}
        title={keypadConfig.title}
        value={keypadConfig.value}
        onChange={() => {}}
        onConfirm={keypadConfig.onConfirm}
        isPrice={keypadConfig.isPrice}
      />

      <VirtualKeyboardModal
        isOpen={virtualKeyboardOpen}
        onClose={() => setVirtualKeyboardOpen(false)}
        title={virtualKeyboardConfig.title}
        value={virtualKeyboardConfig.value}
        onChange={() => {}}
        onConfirm={virtualKeyboardConfig.onConfirm}
        isNumeric={virtualKeyboardConfig.isNumeric}
      />

      <DiscountModal
        isOpen={discountModalOpen}
        onClose={() => setDiscountModalOpen(false)}
        item={selectedItem}
        onConfirm={handleDiscount}
      />

      <CustomerModal
        isOpen={customerModalOpen}
        onClose={() => setCustomerModalOpen(false)}
        onSave={handleSaveCustomer}
        onSelect={handleSelectCustomer}
        existingCustomers={[]}
      />

      <PaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        total={totals.total}
        onComplete={handlePayment}
      />

      {receiptData && (
        <ReceiptModal
          isOpen={receiptModalOpen}
          onClose={() => setReceiptModalOpen(false)}
          items={receiptData.items}
          totals={receiptData.totals}
          paymentMethod={receiptData.paymentMethod}
          amountReceived={receiptData.amountReceived}
          change={receiptData.change}
          customer={receiptData.customer}
        />
      )}

      <ReportsModal
        isOpen={reportsModalOpen}
        onClose={() => setReportsModalOpen(false)}
      />

      <HelpModal
        isOpen={helpModalOpen}
        onClose={() => setHelpModalOpen(false)}
      />

      <SettingsModal
        isOpen={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
      />

      <StockModal
        isOpen={stockModalOpen}
        onClose={() => setStockModalOpen(false)}
        type={stockModalType}
      />
    </div>
  );
};

export default POSInterface;
