// Receipt System Component Index
// All receipt-related components and utilities for easy importing

// Core Components
export { default as ReceiptPreview } from '../ReceiptPreview';
export { default as ReceiptPrintModal } from '../ReceiptPrintModal';
export { default as ReceiptSettingsModal } from '../ReceiptSettingsModal';
export { default as ReceiptButton } from '../ReceiptButton';
export { default as ReceiptSettingsButton } from '../ReceiptSettingsButton';

// Store
export { useReceiptStore } from '../../stores/receiptStore';

// Types
export type {
  ReceiptData,
  ReceiptItem,
  ReceiptTotals,
  VATSummary,
  ReceiptPayment,
  ReceiptLegal,
  ReceiptBranding,
  ReceiptMetadata,
  ReceiptTemplate,
  ReceiptSettings,
  QRCodeData,
  QRCodeConfig,
  ReceiptPrint
} from '../../types';

// Store Actions (for reference)
export const receiptActions = {
  // Receipt Management
  generateReceipt: 'generateReceipt',
  printReceipt: 'printReceipt',
  previewReceipt: 'previewReceipt',
  exportToPDF: 'exportToPDF',
  emailReceipt: 'emailReceipt',
  
  // Settings
  updateSettings: 'updateSettings',
  updateTemplate: 'updateTemplate',
  addTemplate: 'addTemplate',
  deleteTemplate: 'deleteTemplate',
  setActiveTemplate: 'setActiveTemplate',
  
  // QR Code
  generateQRCode: 'generateQRCode',
  updateQRConfig: 'updateQRConfig',
  
  // Business Utilities
  calculateVAT: 'calculateVAT',
  formatCurrency: 'formatCurrency',
  formatDate: 'formatDate',
  formatTime: 'formatTime'
};

// Quick Start Examples
export const quickStartExamples = {
  // Basic Receipt Generation
  basic: `
import { useCartStore } from '@/stores/cartStore';
import { useReceiptStore } from '@/stores/receiptStore';
import ReceiptButton from '@/components/ReceiptButton';

const { completeSale } = useCartStore();
const result = await completeSale();
console.log('Receipt generated:', result.receiptId);
  `,
  
  // Custom Receipt Display
  custom: `
import ReceiptPreview from '@/components/ReceiptPreview';

<ReceiptPreview 
  receipt={receiptData}
  showActions={true}
  onPrint={handlePrint}
  onDownloadPDF={handleDownload}
  onEmail={handleEmail}
/>
  `,
  
  // Settings Configuration
  settings: `
import { useReceiptStore } from '@/stores/receiptStore';

const { updateSettings } = useReceiptStore();

updateSettings({
  autoPrint: true,
  language: 'bilingual',
  paperSize: '58mm',
  currency: 'OMR'
});
  `
};

// Usage Guidelines
export const usageGuidelines = {
  integration: {
    title: 'Integration Points',
    steps: [
      '1. Import required components and stores',
      '2. Add ReceiptButton to your POS interface',
      '3. Configure receipt settings for your business',
      '4. Set up keyboard shortcuts (F10 for receipts)',
      '5. Test with sample transactions'
    ]
  },
  customization: {
    title: 'Customization Options',
    options: [
      'Template system for custom layouts',
      'Branding settings for logo and colors',
      'Bilingual content management',
      'Legal compliance configuration',
      'QR code and loyalty integration'
    ]
  },
  compliance: {
    title: 'Legal Compliance',
    requirements: [
      'Oman VAT 5% calculation and display',
      'Bilingual legal notices',
      'Receipt retention requirements',
      'Commercial law compliance',
      'Cashier and terminal identification'
    ]
  }
};