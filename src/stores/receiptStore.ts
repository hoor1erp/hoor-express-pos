import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  ReceiptData, 
  ReceiptSettings, 
  ReceiptTemplate, 
  ReceiptPrint,
  Transaction, 
  Business, 
  Customer, 
  CartItem,
  VATSummary,
  QRCodeData,
  QRCodeConfig
} from '../types';

interface ReceiptStore {
  // Receipt Management
  currentReceipt: ReceiptData | null;
  receiptHistory: ReceiptData[];
  isGenerating: boolean;
  isPrinting: boolean;
  
  // Settings & Configuration
  settings: ReceiptSettings;
  templates: ReceiptTemplate[];
  activeTemplate: ReceiptTemplate | null;
  
  // QR Code Configuration
  qrConfig: QRCodeConfig;
  
  // Print Queue
  printQueue: string[];
  printHistory: ReceiptPrint[];
  
  // Actions
  generateReceipt: (transaction: Transaction, business: Business, customer?: Customer, items?: CartItem[]) => Promise<ReceiptData>;
  printReceipt: (receiptId: string, method?: 'browser' | 'thermal' | 'pdf' | 'email') => Promise<boolean>;
  previewReceipt: (receipt: ReceiptData) => string;
  exportToPDF: (receipt: ReceiptData) => Promise<string>;
  emailReceipt: (receipt: ReceiptData, email: string) => Promise<boolean>;
  
  // Settings Actions
  updateSettings: (settings: Partial<ReceiptSettings>) => void;
  updateTemplate: (template: ReceiptTemplate) => void;
  addTemplate: (template: ReceiptTemplate) => void;
  deleteTemplate: (templateId: string) => void;
  setActiveTemplate: (templateId: string) => void;
  
  // QR Code Actions
  generateQRCode: (receipt: ReceiptData) => QRCodeData;
  updateQRConfig: (config: Partial<QRCodeConfig>) => void;
  
  // Business Utilities
  calculateVAT: (items: CartItem[], taxRate: number) => VATSummary;
  formatCurrency: (amount: number) => string;
  formatDate: (date: Date) => string;
  formatTime: (date: Date) => string;
  
  // Helper Functions
  addToPrintQueue: (receiptId: string) => void;
  removeFromPrintQueue: (receiptId: string) => void;
  clearPrintQueue: () => void;
  getReceiptById: (receiptId: string) => ReceiptData | null;
  saveReceipt: (receipt: ReceiptData) => void;
}

const defaultSettings: ReceiptSettings = {
  templateId: 'standard-thermal',
  autoPrint: false,
  printCopies: 1,
  showPreview: true,
  emailReceipt: false,
  generatePDF: true,
  saveToCloud: false,
  paperSize: '58mm',
  language: 'bilingual',
  timezone: 'Asia/Muscat',
  currency: 'OMR',
  legalName: {
    en: 'HOOR ONE HYPERMARKET',
    ar: 'هايبرماركت هور وان'
  },
  ownerName: {
    en: 'Mr. Hamed Al Rashdi',
    ar: 'الأستاذ: حماد الراشدي'
  },
  vatNumber: '123456789',
  customFooter: {
    en: 'Thank you for shopping with us!',
    ar: '!شكراً لتسوقكم معنا'
  }
};

const defaultQRConfig: QRCodeConfig = {
  enabled: true,
  size: 80,
  errorCorrection: 'M',
  includeLogo: true,
  foregroundColor: '#2c3e50',
  backgroundColor: '#ffffff',
  loyaltyOffers: ['10% off next purchase', 'Free delivery over OMR 20']
};

const defaultTemplate: ReceiptTemplate = {
  id: 'standard-thermal',
  name: 'Standard Thermal Receipt',
  description: 'Bilingual thermal receipt for 58mm printers',
  type: 'thermal',
  template: `
    <div class="receipt-container">
      <!-- Header -->
      <div class="header">
        <div class="owner-name">{{owner_name_en}} | {{owner_name_ar}}</div>
        <div class="company-name">{{business_name_en}}</div>
        <div class="company-name-ar">{{business_name_ar}}</div>
        <div class="company-info">{{business_address_en}} | {{business_address_ar}}</div>
        <div class="company-info">{{phone_en}} | {{phone_ar}}</div>
        <div class="vat-info">{{vat_number_en}} | {{vat_number_ar}}</div>
      </div>

      <!-- Transaction Details -->
      <div class="transaction-details">
        <div class="bilingual-row">
          <div class="bilingual-item en">
            <strong>Invoice #:</strong> {{invoice_number}}
          </div>
          <div class="bilingual-item ar">
            <strong>رقم الفاتورة:</strong> {{invoice_number}}
          </div>
        </div>
        <div class="bilingual-row">
          <div class="bilingual-item en">
            <strong>Date:</strong> {{date_en}}
          </div>
          <div class="bilingual-item ar">
            <strong>التاريخ:</strong> {{date_ar}}
          </div>
        </div>
        <div class="bilingual-row">
          <div class="bilingual-item en">
            <strong>Time:</strong> {{time_en}}
          </div>
          <div class="bilingual-item ar">
            <strong>الوقت:</strong> {{time_ar}}
          </div>
        </div>
        <div class="bilingual-row">
          <div class="bilingual-item en">
            <strong>Cashier:</strong> {{cashier_name}} ({{terminal_id}})
          </div>
          <div class="bilingual-item ar">
            <strong>الكاشير:</strong> {{cashier_name}} ({{terminal_id}})
          </div>
        </div>
      </div>

      <!-- Items Section -->
      <div class="items-section">
        <div class="table-header">
          <span>كود</span>
          <span>المنتج / Item</span>
          <span>الكمية</span>
          <span>السعر</span>
          <span>الضريبة</span>
          <span>المجموع</span>
        </div>
        <div class="table-header">
          <span>Code</span>
          <span>Product / Item</span>
          <span>QTY</span>
          <span>Price</span>
          <span>VAT</span>
          <span>Total</span>
        </div>
        {{#each items}}
        <div class="item-row">
          <span class="item-code">{{code}}</span>
          <div>
            <div class="item-name">{{name_en}}</div>
            <div class="item-name-ar">{{name_ar}}</div>
          </div>
          <span class="item-cell">{{quantity}}</span>
          <span class="item-cell">{{unit_price}}</span>
          <span class="vat-cell">{{tax_amount}}</span>
          <span class="item-cell">{{total_price}}</span>
        </div>
        {{/each}}
      </div>

      <!-- Summary Section -->
      <div class="summary-section">
        <div class="summary-row">
          <span>المجموع (قبل الضريبة) / Subtotal:</span>
          <span>{{currency}} {{subtotal}}</span>
        </div>
        <div class="summary-row">
          <span>الخصم / Discount:</span>
          <span>{{currency}} {{discount_total}}</span>
        </div>
        <div class="summary-row total">
          <span>المبلغ الإجمالي / TOTAL:</span>
          <span>{{currency}} {{grand_total}}</span>
        </div>
      </div>

      <!-- VAT Summary -->
      <div class="vat-summary">
        <div class="vat-summary-header">ملخص ضريبة القيمة المضافة | VAT SUMMARY</div>
        <div class="vat-row">
          <span>ضريبة القيمة المضافة 5% | VAT at 5%:</span>
          <span>{{currency}} {{vat_standard_amount}}</span>
        </div>
        <div class="vat-row">
          <span>ضريبة صفرية | Zero Rated VAT:</span>
          <span>{{currency}} {{vat_zero_amount}}</span>
        </div>
        <div class="vat-row">
          <span>معفى من الضريبة | VAT Exempt:</span>
          <span>{{currency}} {{vat_exempt_amount}}</span>
        </div>
        <div class="vat-row" style="font-weight: bold; border-top: 1px dotted #999; padding-top: 3px;">
          <span>إجمالي الضريبة | Total VAT:</span>
          <span>{{currency}} {{vat_total}}</span>
        </div>
      </div>

      <!-- Payment Section -->
      <div class="payment-section">
        <div class="payment-header">طريقة الدفع / PAYMENT METHOD</div>
        {{#each payments}}
        <div class="payment-method">{{method_en}} / {{method_ar}}</div>
        <div class="amount-paid">المبلغ المدفوع / Amount Paid: {{currency}} {{amount}}</div>
        {{/each}}
        {{#if change}}
        <div class="payment-method">الباقي / Change: {{currency}} {{change}}</div>
        {{/if}}
      </div>

      <!-- Footer -->
      <div class="footer">
        <div class="thank-you">{{footer_message_en}}</div>
        <div class="thank-you-ar">{{footer_message_ar}}</div>
        
        {{#if qr_code}}
        <div class="qr-section">
          <div class="qr-code">{{qr_code_data}}</div>
          <div class="qr-text">Scan for digital receipt & offers</div>
          <div class="qr-text ar">امسح للحصول على إيصال رقمي وعروض</div>
        </div>
        {{/if}}
        
        {{#if website}}
        <div class="website">{{website}}</div>
        {{/if}}
      </div>

      <!-- Legal Section -->
      <div class="legal-section">
        <p>{{legal_compliance_en}} | {{legal_compliance_ar}}</p>
        <p>{{retention_notice_en}} | {{retention_notice_ar}}</p>
      </div>
    </div>
  `,
  css: `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif, 'Arial', 'Droid Arabic Naskh';
    }

    body {
      background: #f0f2f5;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
    }

    .receipt-container {
      width: 100%;
      max-width: 80mm;
      background: white;
      border-radius: 8px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      padding: 15px;
      font-size: 12px;
      line-height: 1.3;
    }

    .header {
      text-align: center;
      padding-bottom: 10px;
      border-bottom: 2px dashed #1a3a52;
      margin-bottom: 10px;
    }

    .owner-name {
      font-size: 10px;
      color: #666;
      margin-bottom: 3px;
    }

    .company-name {
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 5px;
      color: #1a3a52;
    }

    .company-name-ar {
      font-size: 16px;
      font-weight: bold;
      margin-bottom: 5px;
      direction: rtl;
      color: #1a3a52;
    }

    .company-info {
      font-size: 9px;
      margin-bottom: 3px;
    }

    .vat-info {
      font-size: 9px;
      font-weight: bold;
      margin-bottom: 5px;
    }

    .transaction-details {
      margin-bottom: 10px;
      padding-bottom: 10px;
      border-bottom: 1px dashed #999;
    }

    .bilingual-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 3px;
    }

    .bilingual-item {
      flex: 1;
    }

    .en {
      direction: ltr;
      text-align: left;
    }

    .ar {
      direction: rtl;
      text-align: right;
    }

    .items-section {
      margin-bottom: 10px;
    }

    .table-header {
      display: grid;
      grid-template-columns: 1fr 2fr 1fr 1fr 1fr 1fr;
      gap: 2px;
      font-weight: bold;
      font-size: 9px;
      padding-bottom: 5px;
      border-bottom: 1px solid #333;
      margin-bottom: 5px;
    }

    .item-row {
      display: grid;
      grid-template-columns: 1fr 2fr 1fr 1fr 1fr 1fr;
      gap: 2px;
      padding: 3px 0;
      border-bottom: 1px dotted #ddd;
      font-size: 9px;
    }

    .item-row:last-child {
      border-bottom: none;
    }

    .item-code {
      text-align: center;
      font-weight: bold;
    }

    .item-name {
      text-align: left;
    }

    .item-name-ar {
      text-align: right;
      direction: rtl;
      font-size: 8px;
    }

    .item-cell {
      text-align: center;
    }

    .vat-cell {
      text-align: center;
      color: #d35400;
    }

    .summary-section {
      margin-bottom: 10px;
      padding-top: 5px;
      border-top: 1px dashed #333;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 3px;
    }

    .summary-row.total {
      font-weight: bold;
      font-size: 14px;
      border-top: 1px solid #333;
      padding-top: 5px;
      margin-top: 5px;
    }

    .vat-summary {
      background: #f8f9fa;
      padding: 8px;
      border-radius: 4px;
      margin-bottom: 10px;
      border: 1px dashed #999;
    }

    .vat-summary-header {
      font-weight: bold;
      text-align: center;
      margin-bottom: 5px;
      font-size: 10px;
    }

    .vat-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 2px;
      font-size: 9px;
    }

    .payment-section {
      background: #e8f4f8;
      padding: 8px;
      border-radius: 4px;
      margin-bottom: 10px;
      text-align: center;
      border: 1px solid #b8d8e8;
    }

    .payment-header {
      font-weight: bold;
      margin-bottom: 5px;
      font-size: 10px;
    }

    .payment-method {
      margin-bottom: 3px;
      font-size: 10px;
    }

    .amount-paid {
      font-weight: bold;
      font-size: 12px;
      margin-top: 5px;
      color: #c0392b;
    }

    .footer {
      text-align: center;
      padding-top: 10px;
      border-top: 2px dashed #1a3a52;
    }

    .thank-you {
      font-weight: bold;
      margin-bottom: 5px;
      font-size: 11px;
    }

    .thank-you-ar {
      font-weight: bold;
      margin-bottom: 10px;
      direction: rtl;
      font-size: 11px;
    }

    .qr-section {
      margin: 10px 0;
      text-align: center;
    }

    .qr-code {
      width: 80px;
      height: 80px;
      background: #2c3e50;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 8px;
      border-radius: 4px;
      flex-direction: column;
    }

    .qr-text {
      font-size: 8px;
      margin-top: 5px;
      color: #666;
    }

    .website {
      font-size: 9px;
      margin-bottom: 5px;
      color: #1a3a52;
    }

    .legal-section {
      font-size: 7px;
      color: #555;
      text-align: center;
      margin-top: 10px;
      padding-top: 5px;
      border-top: 1px dashed #999;
    }

    @media print {
      body {
        background: white;
        padding: 0;
        margin: 0;
      }
      
      .receipt-container {
        max-width: 100%;
        border: none;
        padding: 10px;
        box-shadow: none;
        border-radius: 0;
      }
    }
  `,
  variables: [
    'owner_name_en', 'owner_name_ar', 'business_name_en', 'business_name_ar',
    'business_address_en', 'business_address_ar', 'phone_en', 'phone_ar',
    'vat_number', 'invoice_number', 'date_en', 'date_ar', 'time_en', 'time_ar',
    'cashier_name', 'terminal_id', 'items', 'currency', 'subtotal', 'discount_total',
    'grand_total', 'vat_standard_amount', 'vat_zero_amount', 'vat_exempt_amount',
    'vat_total', 'payments', 'change', 'footer_message_en', 'footer_message_ar',
    'qr_code', 'qr_code_data', 'website', 'legal_compliance_en', 'legal_compliance_ar',
    'retention_notice_en', 'retention_notice_ar'
  ],
  isDefault: true,
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
};

export const useReceiptStore = create<ReceiptStore>()(
  persist(
    (set, get) => ({
      // Initial State
      currentReceipt: null,
      receiptHistory: [],
      isGenerating: false,
      isPrinting: false,
      settings: defaultSettings,
      templates: [defaultTemplate],
      activeTemplate: defaultTemplate,
      qrConfig: defaultQRConfig,
      printQueue: [],
      printHistory: [],

      // Generate Receipt
      generateReceipt: async (transaction, business, customer, items = []) => {
        set({ isGenerating: true });

        try {
          const receiptItems = items.map(item => ({
            id: item.id,
            code: item.product.code,
            name: item.product.name,
            nameAr: `${item.product.name} (AR)`, // In real implementation, get Arabic name
            description: item.product.description,
            quantity: item.quantity,
            unit: item.product.unit,
            unitPrice: item.unitPrice,
            totalPrice: item.total,
            discount: item.discount,
            taxRate: 5, // Oman VAT rate
            taxAmount: item.tax,
            netAmount: item.total - item.tax,
            isWeightBased: item.product.isWeighable || false,
            weight: item.product.isWeighable ? item.quantity : undefined,
            weightUnit: item.product.isWeighable ? 'kg' : undefined
          }));

          const vatSummary = get().calculateVAT(items, 5);
          
          const receiptData: ReceiptData = {
            id: `receipt_${Date.now()}`,
            transaction,
            business,
            customer,
            items: receiptItems,
            totals: {
              subtotal: transaction.subtotal,
              discountTotal: transaction.discount,
              netAmount: transaction.subtotal - transaction.discount,
              vatSummary,
              grandTotal: transaction.total,
              amountPaid: transaction.payments.reduce((sum, p) => sum + p.amount, 0),
              change: transaction.change
            },
            payments: transaction.payments.map(p => ({
              method: p.method.name,
              methodAr: `${p.method.name} (AR)`,
              amount: p.amount,
              reference: p.reference,
              timestamp: p.timestamp
            })),
            legal: {
              receiptNumber: `R-${Date.now()}`,
              invoiceNumber: `INV-${transaction.id}`,
              cashierName: transaction.cashier,
              cashierId: 'POS-01',
              shiftId: transaction.shift,
              posTerminalId: 'POS-01',
              complianceNotes: {
                en: 'This receipt is valid as proof of purchase under Omani Commercial Law.',
                ar: 'هذا الإيصال صالح كإثبات شراء وفقاً لقانون التجارة العماني.'
              },
              retentionPeriod: '30 days | 30 يوماً',
              vatNumber: get().settings.vatNumber || '123456789',
              legalEntity: {
                en: 'HOOR ONE HYPERMARKET',
                ar: 'هايبرماركت هور وان'
              }
            },
            branding: {
              primaryColor: '#1a3a52',
              secondaryColor: '#e8f4f8',
              fontFamily: 'Segoe UI, Arial, Droid Arabic Naskh',
              showQRCode: true,
              website: 'www.hooronehypermarket.com',
              customFooter: {
                en: get().settings.customFooter?.en || 'Thank you for shopping with us!',
                ar: get().settings.customFooter?.ar || '!شكراً لتسوقكم معنا'
              }
            },
            metadata: {
              version: '1.0',
              templateId: get().activeTemplate?.id || 'standard-thermal',
              locale: 'bilingual',
              paperSize: get().settings.paperSize as any,
              orientation: 'portrait',
              printMode: 'thermal',
              timezone: get().settings.timezone
            },
            createdAt: new Date(),
            printHistory: []
          };

          set({ 
            currentReceipt: receiptData,
            isGenerating: false 
          });

          // Save to history
          get().saveReceipt(receiptData);

          return receiptData;
        } catch (error) {
          set({ isGenerating: false });
          throw error;
        }
      },

      // Print Receipt
      printReceipt: async (receiptId, method = 'browser') => {
        set({ isPrinting: true });

        try {
          const receipt = get().getReceiptById(receiptId);
          if (!receipt) {
            throw new Error('Receipt not found');
          }

          const printRecord: ReceiptPrint = {
            id: `print_${Date.now()}`,
            timestamp: new Date(),
            method,
            status: 'pending'
          };

          switch (method) {
            case 'browser':
              // Open print dialog
              const printWindow = window.open('', '_blank');
              if (printWindow) {
                const html = get().previewReceipt(receipt);
                printWindow.document.write(html);
                printWindow.document.close();
                printWindow.print();
                printRecord.status = 'success';
              } else {
                throw new Error('Failed to open print window');
              }
              break;

            case 'pdf':
              const pdfBlob = await get().exportToPDF(receipt);
              // Download PDF
              const url = URL.createObjectURL(new Blob([pdfBlob], { type: 'application/pdf' }));
              const a = document.createElement('a');
              a.href = url;
              a.download = `receipt_${receiptId}.pdf`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
              printRecord.status = 'success';
              break;

            case 'email':
              // Implement email functionality
              printRecord.status = 'success';
              break;

            default:
              throw new Error('Unsupported print method');
          }

          set(state => ({
            printHistory: [...state.printHistory, printRecord],
            isPrinting: false
          }));

          return true;
        } catch (error) {
          set({ isPrinting: false });
          console.error('Print failed:', error);
          return false;
        }
      },

      // Preview Receipt
      previewReceipt: (receipt) => {
        const template = get().activeTemplate;
        if (!template) {
          throw new Error('No active template found');
        }

        // Replace template variables with actual data
        let html = template.template;
        const css = template.css;

        // Replace variables
        html = html
          .replace(/{{owner_name_en}}/g, get().settings.ownerName?.en || '')
          .replace(/{{owner_name_ar}}/g, get().settings.ownerName?.ar || '')
          .replace(/{{business_name_en}}/g, receipt.branding.website ? 'HOOR ONE HYPERMARKET' : '')
          .replace(/{{business_name_ar}}/g, receipt.branding.website ? 'هايبرماركت هور وان' : '')
          .replace(/{{business_address_en}}/g, receipt.business.settings.address)
          .replace(/{{business_address_ar}}/g, 'مسقط، سلطنة عمان')
          .replace(/{{phone_en}}/g, `Phone: ${receipt.business.settings.phone}`)
          .replace(/{{phone_ar}}/g, `هاتف: ${receipt.business.settings.phone}`)
          .replace(/{{vat_number_en}}/g, `VAT No: ${receipt.legal.vatNumber}`)
          .replace(/{{vat_number_ar}}/g, `رقم الضريبة: ${receipt.legal.vatNumber}`)
          .replace(/{{invoice_number}}/g, receipt.legal.invoiceNumber)
          .replace(/{{date_en}}/g, get().formatDate(receipt.createdAt))
          .replace(/{{date_ar}}/g, get().formatDate(receipt.createdAt))
          .replace(/{{time_en}}/g, get().formatTime(receipt.createdAt))
          .replace(/{{time_ar}}/g, get().formatTime(receipt.createdAt))
          .replace(/{{cashier_name}}/g, receipt.legal.cashierName)
          .replace(/{{terminal_id}}/g, receipt.legal.posTerminalId)
          .replace(/{{currency}}/g, get().settings.currency)
          .replace(/{{subtotal}}/g, get().formatCurrency(receipt.totals.subtotal))
          .replace(/{{discount_total}}/g, get().formatCurrency(receipt.totals.discountTotal))
          .replace(/{{grand_total}}/g, get().formatCurrency(receipt.totals.grandTotal))
          .replace(/{{vat_standard_amount}}/g, get().formatCurrency(receipt.totals.vatSummary.standardAmount))
          .replace(/{{vat_zero_amount}}/g, get().formatCurrency(receipt.totals.vatSummary.zeroRatedAmount))
          .replace(/{{vat_exempt_amount}}/g, get().formatCurrency(receipt.totals.vatSummary.exemptAmount))
          .replace(/{{vat_total}}/g, get().formatCurrency(receipt.totals.vatSummary.totalVAT))
          .replace(/{{footer_message_en}}/g, receipt.branding.customFooter?.en || '')
          .replace(/{{footer_message_ar}}/g, receipt.branding.customFooter?.ar || '')
          .replace(/{{legal_compliance_en}}/g, receipt.legal.complianceNotes.en)
          .replace(/{{legal_compliance_ar}}/g, receipt.legal.complianceNotes.ar)
          .replace(/{{retention_notice_en}}/g, 'Please retain this receipt for at least 30 days.')
          .replace(/{{retention_notice_ar}}/g, 'يرجى الاحتفاظ بهذا الإيصال لمدة لا تقل عن 30 يوماً.')
          .replace(/{{website}}/g, receipt.branding.website || '');

        // Handle items
        const itemsHtml = receipt.items.map(item => `
          <div class="item-row">
            <span class="item-code">${item.code}</span>
            <div>
              <div class="item-name">${item.name}</div>
              <div class="item-name-ar">${item.nameAr}</div>
            </div>
            <span class="item-cell">${item.quantity}</span>
            <span class="item-cell">${get().formatCurrency(item.unitPrice)}</span>
            <span class="vat-cell">${get().formatCurrency(item.taxAmount)}</span>
            <span class="item-cell">${get().formatCurrency(item.totalPrice)}</span>
          </div>
        `).join('');

        html = html.replace(/{{#each items}}[\s\S]*?{{\/each}}/g, itemsHtml);

        // Handle payments
        const paymentsHtml = receipt.payments.map(payment => `
          <div class="payment-method">${payment.method}</div>
          <div class="amount-paid">المبلغ المدفوع / Amount Paid: ${get().settings.currency} ${get().formatCurrency(payment.amount)}</div>
        `).join('');

        html = html.replace(/{{#each payments}}[\s\S]*?{{\/each}}/g, paymentsHtml);

        // Handle QR code
        if (receipt.branding.showQRCode) {
          const qrData = get().generateQRCode(receipt);
          const qrSection = `
            <div class="qr-section">
              <div class="qr-code">${qrData.url ? qrData.url : 'QR CODE DATA'}</div>
              <div class="qr-text">Scan for digital receipt & offers</div>
              <div class="qr-text ar">امسح للحصول على إيصال رقمي وعروض</div>
            </div>
          `;
          html = html.replace(/{{#if qr_code}}[\s\S]*?{{\/if}}/g, qrSection);
        }

        // Generate complete HTML
        return `
          <!DOCTYPE html>
          <html lang="en-ar">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Receipt - ${receipt.legal.invoiceNumber}</title>
            <style>${css}</style>
          </head>
          <body>
            ${html}
          </body>
          </html>
        `;
      },

      // Export to PDF
      exportToPDF: async (receipt): Promise<string> => {
        // In a real implementation, you would use libraries like jsPDF or html2pdf
        // For now, we'll create a simple HTML-to-PDF conversion
        const html = get().previewReceipt(receipt);
        
        // Create a blob with HTML content
        const blob = new Blob([html], { type: 'text/html' });
        
        // Convert HTML to PDF using browser's print-to-PDF functionality
        // This is a simplified implementation - in production, use libraries like jsPDF or Puppeteer
        return URL.createObjectURL(blob);
      },

      // Email Receipt
      emailReceipt: async (receipt, email) => {
        try {
          // In a real implementation, integrate with email service
          console.log('Email receipt to:', email, receipt.id);
          
          // Generate PDF first
          // const pdfBlob = await get().exportToPDF(receipt);
          
          // Send email with PDF attachment
          // Implementation would depend on email service (SendGrid, etc.)
          
          return true;
        } catch (error) {
          console.error('Email failed:', error);
          return false;
        }
      },

      // Settings Management
      updateSettings: (newSettings) => {
        set(state => ({
          settings: { ...state.settings, ...newSettings }
        }));
      },

      updateTemplate: (template) => {
        set(state => ({
          templates: state.templates.map(t => t.id === template.id ? template : t)
        }));
      },

      addTemplate: (template) => {
        set(state => ({
          templates: [...state.templates, template]
        }));
      },

      deleteTemplate: (templateId) => {
        set(state => ({
          templates: state.templates.filter(t => t.id !== templateId)
        }));
      },

      setActiveTemplate: (templateId) => {
        const template = get().templates.find(t => t.id === templateId);
        if (template) {
          set({ activeTemplate: template });
        }
      },

      // QR Code Management
      generateQRCode: (receipt) => {
        const config = get().qrConfig;
        
        const qrData: QRCodeData = {
          receiptId: receipt.id,
          transactionId: receipt.transaction.id,
          total: receipt.totals.grandTotal,
          timestamp: receipt.createdAt,
          items: receipt.items.map(item => `${item.name} x${item.quantity}`),
          url: `https://hooronehypermarket.com/receipt/${receipt.id}`,
          offers: config.loyaltyOffers,
          loyaltyPoints: Math.floor(receipt.totals.grandTotal) // 1 point per OMR
        };

        return qrData;
      },

      updateQRConfig: (config) => {
        set(state => ({
          qrConfig: { ...state.qrConfig, ...config }
        }));
      },

      // Business Utilities
      calculateVAT: (items, taxRate) => {
        let standardAmount = 0;
        let zeroRatedAmount = 0;
        let exemptAmount = 0;

        items.forEach(item => {
          const itemTotal = item.total;
          if (item.product.isWeighable && item.product.category === 'basic-foods') {
            zeroRatedAmount += itemTotal;
          } else {
            standardAmount += itemTotal;
          }
        });

        const taxableAmount = standardAmount;
        const totalVAT = taxableAmount * (taxRate / 100);

        return {
          standardRate: taxRate,
          standardAmount,
          zeroRatedAmount,
          exemptAmount,
          totalVAT,
          taxableAmount
        };
      },

      formatCurrency: (amount) => {
        return new Intl.NumberFormat('en-OM', {
          minimumFractionDigits: 3,
          maximumFractionDigits: 3
        }).format(amount);
      },

      formatDate: (date) => {
        return new Intl.DateTimeFormat('en-GB', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        }).format(date);
      },

      formatTime: (date) => {
        return new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(date);
      },

      // Helper Functions
      addToPrintQueue: (receiptId) => {
        set(state => ({
          printQueue: [...state.printQueue, receiptId]
        }));
      },

      removeFromPrintQueue: (receiptId) => {
        set(state => ({
          printQueue: state.printQueue.filter(id => id !== receiptId)
        }));
      },

      clearPrintQueue: () => {
        set({ printQueue: [] });
      },

      getReceiptById: (receiptId) => {
        const state = get();
        return state.currentReceipt?.id === receiptId 
          ? state.currentReceipt
          : state.receiptHistory.find(r => r.id === receiptId) || null;
      },

      saveReceipt: (receipt) => {
        set(state => ({
          receiptHistory: [receipt, ...state.receiptHistory.slice(0, 99)] // Keep last 100 receipts
        }));
      }
    }),
    {
      name: 'receipt-store',
      partialize: (state) => ({
        settings: state.settings,
        templates: state.templates,
        activeTemplate: state.activeTemplate,
        qrConfig: state.qrConfig,
        receiptHistory: state.receiptHistory.slice(0, 20), // Persist last 20
        printHistory: state.printHistory.slice(0, 50) // Persist last 50 prints
      })
    }
  )
);