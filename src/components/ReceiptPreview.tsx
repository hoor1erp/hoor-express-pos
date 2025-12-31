import React from 'react';
import { ReceiptData } from '../types';

interface ReceiptPreviewProps {
  receipt: ReceiptData;
  className?: string;
  showActions?: boolean;
  onClose?: () => void;
  onPrint?: () => void;
  onDownloadPDF?: () => void;
  onEmail?: () => void;
}

const ReceiptPreview: React.FC<ReceiptPreviewProps> = ({
  receipt,
  className = '',
  showActions = false,
  onClose,
  onPrint,
  onDownloadPDF,
  onEmail
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-OM', {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3
    }).format(amount);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(new Date(date));
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date(date));
  };

  return (
    <div className={`receipt-preview ${className}`}>
      {/* Receipt Content */}
      <div className="receipt-container" style={{
        width: '100%',
        maxWidth: '80mm',
        background: 'white',
        borderRadius: '8px',
        padding: '15px',
        fontSize: '12px',
        lineHeight: '1.3',
        boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          paddingBottom: '10px',
          borderBottom: '2px dashed #1a3a52',
          marginBottom: '10px'
        }}>
          <div style={{
            fontSize: '10px',
            color: '#666',
            marginBottom: '3px'
          }}>
            Proprietor: Mr. Hamed Al Rashdi | المالك: الأستاذ حماد الراشدي
          </div>
          <div style={{
            fontSize: '18px',
            fontWeight: 'bold',
            marginBottom: '5px',
            color: '#1a3a52'
          }}>
            HOOR ONE HYPERMARKET
          </div>
          <div style={{
            fontSize: '16px',
            fontWeight: 'bold',
            marginBottom: '5px',
            direction: 'rtl',
            color: '#1a3a52'
          }}>
            هايبرماركت هور وان
          </div>
          <div style={{
            fontSize: '9px',
            marginBottom: '3px'
          }}>
            مسقط، سلطنة عمان | Muscat, Oman
          </div>
          <div style={{
            fontSize: '9px',
            marginBottom: '3px'
          }}>
            هاتف: ٩٤٩٥٩٦٢٠ ٩٦٨+ | Phone: +968 94959620
          </div>
          <div style={{
            fontSize: '9px',
            fontWeight: 'bold',
            marginBottom: '5px'
          }}>
            رقم الضريبة: {receipt.legal.vatNumber} | VAT No: {receipt.legal.vatNumber}
          </div>
        </div>

        {/* Transaction Details */}
        <div style={{
          marginBottom: '10px',
          paddingBottom: '10px',
          borderBottom: '1px dashed #999'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '3px'
          }}>
            <div>
              <strong>Invoice #:</strong> {receipt.legal.invoiceNumber}
            </div>
            <div style={{ direction: 'rtl' }}>
              <strong>رقم الفاتورة:</strong> {receipt.legal.invoiceNumber}
            </div>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '3px'
          }}>
            <div>
              <strong>Date:</strong> {formatDate(receipt.createdAt)}
            </div>
            <div style={{ direction: 'rtl' }}>
              <strong>التاريخ:</strong> {formatDate(receipt.createdAt)}
            </div>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '3px'
          }}>
            <div>
              <strong>Time:</strong> {formatTime(receipt.createdAt)}
            </div>
            <div style={{ direction: 'rtl' }}>
              <strong>الوقت:</strong> {formatTime(receipt.createdAt)}
            </div>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '3px'
          }}>
            <div>
              <strong>Cashier:</strong> {receipt.legal.cashierName} ({receipt.legal.posTerminalId})
            </div>
            <div style={{ direction: 'rtl' }}>
              <strong>الكاشير:</strong> {receipt.legal.cashierName} ({receipt.legal.posTerminalId})
            </div>
          </div>
        </div>

        {/* Items Section */}
        <div style={{ marginBottom: '10px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr 1fr',
            gap: '2px',
            fontWeight: 'bold',
            fontSize: '9px',
            paddingBottom: '5px',
            borderBottom: '1px solid #333',
            marginBottom: '5px'
          }}>
            <span>كود</span>
            <span>المنتج / Item</span>
            <span>الكمية</span>
            <span>السعر</span>
            <span>الضريبة</span>
            <span>المجموع</span>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr 1fr',
            gap: '2px',
            fontWeight: 'bold',
            fontSize: '9px',
            paddingBottom: '5px',
            borderBottom: '1px solid #333',
            marginBottom: '5px'
          }}>
            <span>Code</span>
            <span>Product / Item</span>
            <span>QTY</span>
            <span>Price</span>
            <span>VAT</span>
            <span>Total</span>
          </div>

          {receipt.items.map((item, index) => (
            <div
              key={item.id || index}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr 1fr',
                gap: '2px',
                padding: '3px 0',
                borderBottom: '1px dotted #ddd',
                fontSize: '9px'
              }}
            >
              <span style={{ textAlign: 'center', fontWeight: 'bold' }}>
                {item.code}
              </span>
              <div>
                <div style={{ textAlign: 'left' }}>
                  {item.name}
                </div>
                <div style={{ 
                  textAlign: 'right', 
                  direction: 'rtl', 
                  fontSize: '8px' 
                }}>
                  {item.nameAr}
                </div>
              </div>
              <span style={{ textAlign: 'center' }}>
                {item.quantity}
              </span>
              <span style={{ textAlign: 'center' }}>
                {formatCurrency(item.unitPrice)}
              </span>
              <span style={{ textAlign: 'center', color: '#d35400' }}>
                {formatCurrency(item.taxAmount)}
              </span>
              <span style={{ textAlign: 'center' }}>
                {formatCurrency(item.totalPrice)}
              </span>
            </div>
          ))}
        </div>

        {/* Summary Section */}
        <div style={{
          marginBottom: '10px',
          paddingTop: '5px',
          borderTop: '1px dashed #333'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '3px'
          }}>
            <span>المجموع (قبل الضريبة) / Subtotal:</span>
            <span>OMR {formatCurrency(receipt.totals.subtotal)}</span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '3px'
          }}>
            <span>الخصم / Discount:</span>
            <span>OMR {formatCurrency(receipt.totals.discountTotal)}</span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontWeight: 'bold',
            fontSize: '14px',
            borderTop: '1px solid #333',
            paddingTop: '5px',
            marginTop: '5px'
          }}>
            <span>المبلغ الإجمالي / TOTAL:</span>
            <span>OMR {formatCurrency(receipt.totals.grandTotal)}</span>
          </div>
        </div>

        {/* VAT Summary */}
        <div style={{
          background: '#f8f9fa',
          padding: '8px',
          borderRadius: '4px',
          marginBottom: '10px',
          border: '1px dashed #999'
        }}>
          <div style={{
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '5px',
            fontSize: '10px'
          }}>
            ملخص ضريبة القيمة المضافة | VAT SUMMARY
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '2px',
            fontSize: '9px'
          }}>
            <span>ضريبة القيمة المضافة 5% | VAT at 5%:</span>
            <span>OMR {formatCurrency(receipt.totals.vatSummary.standardAmount)}</span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '2px',
            fontSize: '9px'
          }}>
            <span>ضريبة صفرية | Zero Rated VAT:</span>
            <span>OMR {formatCurrency(receipt.totals.vatSummary.zeroRatedAmount)}</span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '2px',
            fontSize: '9px'
          }}>
            <span>معفى من الضريبة | VAT Exempt:</span>
            <span>OMR {formatCurrency(receipt.totals.vatSummary.exemptAmount)}</span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontWeight: 'bold',
            borderTop: '1px dotted #999',
            paddingTop: '3px',
            fontSize: '9px'
          }}>
            <span>إجمالي الضريبة | Total VAT:</span>
            <span>OMR {formatCurrency(receipt.totals.vatSummary.totalVAT)}</span>
          </div>
        </div>

        {/* Payment Section */}
        <div style={{
          background: '#e8f4f8',
          padding: '8px',
          borderRadius: '4px',
          marginBottom: '10px',
          textAlign: 'center',
          border: '1px solid #b8d8e8'
        }}>
          <div style={{
            fontWeight: 'bold',
            marginBottom: '5px',
            fontSize: '10px'
          }}>
            طريقة الدفع / PAYMENT METHOD
          </div>
          {receipt.payments.map((payment, index) => (
            <div key={index}>
              <div style={{ marginBottom: '3px', fontSize: '10px' }}>
                {payment.method} / {payment.methodAr}
              </div>
              <div style={{
                fontWeight: 'bold',
                fontSize: '12px',
                marginTop: '5px',
                color: '#c0392b'
              }}>
                المبلغ المدفوع / Amount Paid: OMR {formatCurrency(payment.amount)}
              </div>
            </div>
          ))}
          {receipt.totals.change > 0 && (
            <div style={{ marginBottom: '3px', fontSize: '10px' }}>
              الباقي / Change: OMR {formatCurrency(receipt.totals.change)}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          textAlign: 'center',
          paddingTop: '10px',
          borderTop: '2px dashed #1a3a52'
        }}>
          <div style={{
            fontWeight: 'bold',
            marginBottom: '5px',
            fontSize: '11px'
          }}>
            Thank you for shopping with us!
          </div>
          <div style={{
            fontWeight: 'bold',
            marginBottom: '10px',
            direction: 'rtl',
            fontSize: '11px'
          }}>
            !شكراً لتسوقكم معنا
          </div>

          {/* QR Code Section */}
          {receipt.branding.showQRCode && (
            <div style={{ margin: '10px 0', textAlign: 'center' }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: '#2c3e50',
                margin: '0 auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '8px',
                borderRadius: '4px',
                flexDirection: 'column'
              }}>
                <div>HOOR ONE</div>
                <div>QR CODE</div>
              </div>
              <div style={{ fontSize: '8px', marginTop: '5px', color: '#666' }}>
                Scan for digital receipt & offers
              </div>
              <div style={{ 
                fontSize: '8px', 
                marginTop: '5px', 
                color: '#666',
                direction: 'rtl'
              }}>
                امسح للحصول على إيصال رقمي وعروض
              </div>
            </div>
          )}

          {receipt.branding.website && (
            <div style={{ fontSize: '9px', marginBottom: '5px', color: '#1a3a52' }}>
              {receipt.branding.website}
            </div>
          )}
        </div>

        {/* Legal Section */}
        <div style={{
          fontSize: '7px',
          color: '#555',
          textAlign: 'center',
          marginTop: '10px',
          paddingTop: '5px',
          borderTop: '1px dashed #999'
        }}>
          <p>
            هذا الإيصال صالح كإثبات شراء وفقاً لقانون التجارة العماني. | 
            {receipt.legal.complianceNotes.en}
          </p>
          <p>
            يرجى الاحتفاظ بهذا الإيصال لمدة لا تقل عن 30 يوماً. | 
            {receipt.legal.complianceNotes.ar}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      {showActions && (
        <div style={{
          display: 'flex',
          gap: '10px',
          justifyContent: 'center',
          marginTop: '20px',
          padding: '20px',
          background: '#f8f9fa',
          borderRadius: '8px'
        }}>
          {onClose && (
            <button
              onClick={onClose}
              style={{
                padding: '8px 16px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                background: 'white',
                cursor: 'pointer'
              }}
            >
              Close
            </button>
          )}
          {onPrint && (
            <button
              onClick={onPrint}
              style={{
                padding: '8px 16px',
                border: '1px solid #007bff',
                borderRadius: '4px',
                background: '#007bff',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Print Receipt
            </button>
          )}
          {onDownloadPDF && (
            <button
              onClick={onDownloadPDF}
              style={{
                padding: '8px 16px',
                border: '1px solid #28a745',
                borderRadius: '4px',
                background: '#28a745',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Download PDF
            </button>
          )}
          {onEmail && (
            <button
              onClick={onEmail}
              style={{
                padding: '8px 16px',
                border: '1px solid #ffc107',
                borderRadius: '4px',
                background: '#ffc107',
                color: 'black',
                cursor: 'pointer'
              }}
            >
              Email Receipt
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ReceiptPreview;