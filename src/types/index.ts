// Core Business Types
export interface Business {
  id: string;
  name: string;
  type: 'retail' | 'restaurant' | 'pharmacy' | 'custom';
  settings: BusinessSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface BusinessSettings {
  currency: string;
  taxRate: number;
  logo?: string;
  address: string;
  phone: string;
  email: string;
  receiptFooter: string;
  enableCustomerTracking: boolean;
  enableLoyalty: boolean;
  customFields: Record<string, any>;
}

// Product & Inventory Types
export interface Product {
  id: string;
  code: string;
  name: string;
  description?: string;
  category: string;
  price: number;
  costPrice?: number;
  stock: number;
  minStock?: number;
  unit: string;
  barcode?: string;
  image?: string;
  isActive: boolean;
  isWeighable?: boolean;
  weightPerUnit?: number;
  pricePerKg?: number; // For weighable products
  sku?: string; // PLU code for weighing scales
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  color: string;
  icon: string;
  isActive: boolean;
  productCount?: number;
}

// Cart & Order Types
export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  discount: number;
  tax: number;
  notes?: string;
  total: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  customer?: Customer;
  paymentMethod?: PaymentMethod;
  status: 'active' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

// Customer Types
export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  taxNumber?: string;
  customerType: 'regular' | 'wholesale' | 'vip';
  creditLimit?: number;
  balance: number;
  loyaltyPoints: number;
  totalPurchases?: number;
  notes?: string;
  isActive?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Payment Types
export interface PaymentMethod {
  id: string;
  name: string;
  type: 'cash' | 'card' | 'bank_transfer' | 'credit' | 'split';
  isActive: boolean;
  requiresAmount?: boolean;
  icon?: string;
}

export interface Payment {
  id: string;
  method: PaymentMethod;
  amount: number;
  reference?: string;
  notes?: string;
  timestamp: Date;
}

// Transaction Types
export interface Transaction {
  id: string;
  cartId: string;
  businessId: string;
  customerId?: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  payments: Payment[];
  change: number;
  receiptNumber: string;
  status: 'completed' | 'refunded' | 'partial_refund';
  cashier: string;
  shift: string;
  createdAt: Date;
  updatedAt: Date;
}

// User & Authentication Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  name?: string;
  role: 'admin' | 'manager' | 'cashier';
  permissions: Permission[];
  businessIds: string[];
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserRegistrationData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: 'admin' | 'manager' | 'cashier';
}

export interface Permission {
  id: string;
  name: string;
  description: string;
  resource: string;
  actions: string[];
}

// Plugin System Types
export interface Plugin {
  id: string;
  name: string;
  version: string;
  description: string;
  author: string;
  category: PluginCategory;
  permissions: string[];
  businessTypes: string[];
  components: PluginComponent[];
  isActive: boolean;
  isInstalled: boolean;
  metadata: PluginMetadata;
  createdAt: Date;
  updatedAt: Date;
}

export type PluginCategory = 
  | 'dashboard' 
  | 'reports' 
  | 'billing' 
  | 'inventory' 
  | 'customer' 
  | 'payment' 
  | 'integration' 
  | 'automation' 
  | 'theme' 
  | 'other';

export interface PluginComponent {
  type: 'widget' | 'page' | 'sidebar' | 'toolbar' | 'api' | 'hook';
  name: string;
  path: string;
  props?: Record<string, any>;
}

export interface PluginMetadata {
  homepage?: string;
  repository?: string;
  keywords?: string[];
  license?: string;
  dependencies?: Record<string, string>;
  screenshots?: string[];
  changelog?: string[];
}

// Dashboard & Analytics Types
export interface DashboardWidget {
  id: string;
  type: 'chart' | 'metric' | 'list' | 'table';
  title: string;
  position: { x: number; y: number; w: number; h: number };
  config: WidgetConfig;
  pluginId?: string;
  isActive: boolean;
}

export interface WidgetConfig {
  dataSource: string;
  refreshInterval?: number;
  chartType?: 'line' | 'bar' | 'pie' | 'doughnut' | 'area';
  metrics?: string[];
  filters?: Record<string, any>;
  colors?: string[];
  showLegend?: boolean;
  showLabels?: boolean;
}

export interface SalesMetrics {
  today: number;
  week: number;
  month: number;
  growth: number;
  transactions: {
    today: number;
    week: number;
    month: number;
  };
  averageOrderValue: {
    today: number;
    week: number;
    month: number;
  };
}

// Settings & Configuration Types
export interface AppSettings {
  business: BusinessSettings;
  pos: POSSettings;
  ui: UISettings;
  security: SecuritySettings;
  integrations: IntegrationSettings;
  plugins: PluginSettings;
}

export interface POSSettings {
  autoSaveInterval: number;
  receiptPrinter?: string;
  cashDrawerPort?: string;
  barcodeScanner?: string;
  weighingScale?: string;
  enableBarcodeMode: boolean;
  enableKeyboardShortcuts: boolean;
  enableSounds: boolean;
  receiptFormat: 'standard' | 'compact' | 'detailed';
  taxCalculation: 'inclusive' | 'exclusive';
}

export interface UISettings {
  theme: 'light' | 'dark' | 'auto';
  language: string;
  dateFormat: string;
  currencyDisplay: 'symbol' | 'code' | 'both';
  compactMode: boolean;
  showProductImages: boolean;
  sidebarCollapsed: boolean;
}

export interface SecuritySettings {
  sessionTimeout: number;
  requirePasswordForDiscounts: boolean;
  requireManagerApprovalForRefunds: boolean;
  enableTwoFactorAuth: boolean;
  passwordPolicy: {
    minLength: number;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSymbols: boolean;
  };
}

export interface IntegrationSettings {
  erp: {
    enabled: boolean;
    type?: string;
    endpoint?: string;
    apiKey?: string;
    syncInterval?: number;
  };
  ecommerce: {
    enabled: boolean;
    platform?: string;
    endpoint?: string;
    apiKey?: string;
  };
  accounting: {
    enabled: boolean;
    type?: string;
    endpoint?: string;
    apiKey?: string;
  };
}

export interface PluginSettings {
  autoUpdate: boolean;
  approvedSources: string[];
  customRepository?: string;
  enableMarketplace: boolean;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: Date;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Real-time Events
export interface RealtimeEvent {
  type: 'cart_updated' | 'product_updated' | 'transaction_completed' | 'user_joined' | 'user_left';
  payload: any;
  timestamp: Date;
  userId?: string;
  businessId: string;
}

// Form Types
export interface FormState {
  isSubmitting: boolean;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
}

export interface ProductFormData {
  code: string;
  name: string;
  description: string;
  category: string;
  price: number;
  costPrice?: number;
  stock: number;
  minStock?: number;
  unit: string;
  barcode?: string;
  isWeighable: boolean;
  isActive: boolean;
}

export interface CustomerFormData {
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  taxNumber?: string;
  customerType: 'regular' | 'wholesale' | 'vip';
  creditLimit?: number;
  notes?: string;
}

// Navigation Types
export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: string;
  badge?: string | number;
  permissions?: string[];
  children?: NavigationItem[];
  pluginId?: string;
}

// Weighing Scale Types
export interface WeighingScale {
  id: string;
  name: string;
  model: 'toledo' | 'cas' | 'generic';
  port?: string;
  baudRate: number;
  dataBits: number;
  parity: 'none' | 'even' | 'odd';
  stopBits: number;
  isConnected: boolean;
  isActive: boolean;
  autoTare: boolean;
  soundAlert: boolean;
  autoPrint: boolean;
  tareWeight: number;
  lastReading?: number;
  readingTime?: Date;
  errorMessage?: string;
}

export interface ScaleProduct extends Product {
  isWeighable: true;
  pricePerKg: number;
  sku: string; // PLU code for scale
}

export interface ScaleReading {
  weight: number;
  isStable: boolean;
  timestamp: Date;
  error?: string;
}

export interface ScaleSettings {
  enabled: boolean;
  scaleType: 'toledo' | 'cas' | 'generic';
  connectionType: 'usb' | 'serial' | 'bluetooth';
  autoTare: boolean;
  soundAlert: boolean;
  autoPrint: boolean;
  tareWeight: number;
  weightUnit: 'kg' | 'g' | 'lb';
  decimalPlaces: number;
}

// Customer Display Types
export interface CustomerDisplay {
  id: string;
  name: string;
  screen: 'primary' | 'secondary';
  resolution: { width: number; height: number };
  isActive: boolean;
  showPrices: boolean;
  showTax: boolean;
  showLogo: boolean;
  customMessage?: string;
  theme: 'light' | 'dark';
}

export interface CustomerDisplayMessage {
  type: 'cart' | 'payment' | 'waiting' | 'message' | 'promotion';
  title?: string;
  content: string;
  total?: number;
  subtotal?: number;
  tax?: number;
  items?: CustomerDisplayItem[];
  paymentMethod?: string;
  timestamp: Date;
}

export interface CustomerDisplayItem {
  name: string;
  quantity: number;
  unitPrice: number;
  total: number;
  isWeightBased?: boolean;
  weight?: number;
}

export interface DisplaySettings {
  autoOpen: boolean;
  fullscreen: boolean;
  showLogo: boolean;
  showBusinessInfo: boolean;
  showTotalBreakdown: boolean;
  showTax: boolean;
  enablePromotions: boolean;
  promotionText?: string;
  customCSS?: string;
}

// Receipt System Types
export interface ReceiptData {
  id: string;
  transaction: Transaction;
  business: Business;
  customer?: Customer;
  items: ReceiptItem[];
  totals: ReceiptTotals;
  payments: ReceiptPayment[];
  legal: ReceiptLegal;
  branding: ReceiptBranding;
  metadata: ReceiptMetadata;
  createdAt: Date;
  printHistory: ReceiptPrint[];
}

export interface ReceiptItem {
  id: string;
  code: string;
  name: string;
  nameAr: string;
  description?: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  discount: number;
  taxRate: number;
  taxAmount: number;
  netAmount: number;
  isWeightBased: boolean;
  weight?: number;
  weightUnit?: string;
}

export interface ReceiptTotals {
  subtotal: number;
  discountTotal: number;
  netAmount: number;
  vatSummary: VATSummary;
  grandTotal: number;
  amountPaid: number;
  change: number;
}

export interface VATSummary {
  standardRate: number; // 5% for Oman
  standardAmount: number;
  zeroRatedAmount: number;
  exemptAmount: number;
  totalVAT: number;
  taxableAmount: number;
}

export interface ReceiptPayment {
  method: string;
  methodAr: string;
  amount: number;
  reference?: string;
  timestamp: Date;
}

export interface ReceiptLegal {
  receiptNumber: string;
  invoiceNumber: string;
  cashierName: string;
  cashierId: string;
  shiftId: string;
  posTerminalId: string;
  complianceNotes: {
    en: string;
    ar: string;
  };
  retentionPeriod: string;
  vatNumber: string;
  legalEntity: {
    en: string;
    ar: string;
  };
}

export interface ReceiptBranding {
  logo?: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  showQRCode: boolean;
  website?: string;
  socialMedia?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
  customFooter?: {
    en: string;
    ar: string;
  };
}

export interface ReceiptMetadata {
  version: string;
  templateId: string;
  locale: 'en' | 'ar' | 'bilingual';
  paperSize: '58mm' | '80mm' | 'A4';
  orientation: 'portrait' | 'landscape';
  printMode: 'thermal' | 'standard' | 'pdf';
  timezone: string;
}

export interface ReceiptPrint {
  id: string;
  timestamp: Date;
  method: 'browser' | 'thermal' | 'pdf' | 'email';
  printer?: string;
  status: 'success' | 'failed' | 'pending';
  errorMessage?: string;
}

export interface ReceiptTemplate {
  id: string;
  name: string;
  description: string;
  type: 'standard' | 'thermal' | 'detailed' | 'custom';
  template: string; // HTML template
  css: string; // CSS styles
  variables: string[]; // Available template variables
  isDefault: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReceiptSettings {
  templateId: string;
  autoPrint: boolean;
  printCopies: number;
  showPreview: boolean;
  emailReceipt: boolean;
  generatePDF: boolean;
  saveToCloud: boolean;
  thermalPrinter?: string;
  paperSize: '58mm' | '80mm' | 'A4';
  language: 'en' | 'ar' | 'bilingual';
  timezone: string;
  currency: string;
  vatNumber?: string;
  businessRegistration?: string;
  legalName?: {
    en: string;
    ar: string;
  };
  ownerName?: {
    en: string;
    ar: string;
  };
  customFooter?: {
    en: string;
    ar: string;
  };
  website?: string;
}

// QR Code Types
export interface QRCodeData {
  receiptId: string;
  transactionId: string;
  total: number;
  timestamp: Date;
  items: string[];
  url?: string; // Digital receipt URL
  offers?: string[];
  loyaltyPoints?: number;
}

export interface QRCodeConfig {
  enabled: boolean;
  size: number;
  errorCorrection: 'L' | 'M' | 'Q' | 'H';
  includeLogo: boolean;
  logoPath?: string;
  foregroundColor: string;
  backgroundColor: string;
  digitalReceiptUrl?: string;
  loyaltyOffers?: string[];
}

// Type declarations for Vite environment variables
declare global {
  interface ImportMetaEnv {
    readonly PROD: boolean
    readonly DEV: boolean
    readonly VITE_API_URL?: string
    readonly VITE_APP_TITLE?: string
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv
  }
}

// Generic Action Types for Redux-like State Management
export interface ActionPayload<T = unknown> {
  type: string
  payload: T
  timestamp: Date
  userId?: string
}

export interface ActionHandler<TState, TPayload = unknown> {
  (state: TState, payload: TPayload): TState
}

export interface ActionCreator<TPayload = void> {
  (payload: TPayload): ActionPayload<TPayload>
}

// Form State Types (enhanced)
export interface FormState {
  isSubmitting: boolean
  errors: Record<string, string>
  touched: Record<string, boolean>
  values: Record<string, unknown>
}

export interface FormFieldConfig {
  name: string
  label: string
  type: 'text' | 'email' | 'phone' | 'number' | 'select' | 'textarea' | 'date' | 'checkbox'
  required?: boolean
  minLength?: number
  maxLength?: number
  min?: number
  max?: number
  pattern?: string
  options?: Array<{ value: string | number; label: string }>
  placeholder?: string
  helpText?: string
}

// Storage Types
export interface StorageData<T = unknown> {
  version: number
  data: T
  timestamp: number
  checksum?: string
}

export interface StorageConfig {
  prefix: string
  maxSize: number
  encryption: boolean
  compression: boolean
}

// Notification Types
export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title?: string
  message: string
  duration?: number
  persistent?: boolean
  action?: {
    label: string
    onClick: () => void
  }
}

export interface NotificationState {
  notifications: Notification[]
  unreadCount: number
}

// Export statement for module
export {}
