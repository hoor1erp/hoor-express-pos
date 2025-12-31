/**
 * Base Plugin API interface that all plugin APIs must implement
 */
export interface PluginAPI {
  // Plugin lifecycle
  initialize(): Promise<void>;
  activate(): Promise<void>;
  deactivate(): Promise<void>;
  dispose(): Promise<void>;

  // Configuration
  getConfig(): Record<string, any>;
  setConfig(config: Record<string, any>): void;
  saveConfig(): Promise<void>;

  // Permissions
  hasPermission(permission: string): boolean;
  requestPermission(permission: string): Promise<boolean>;

  // Event system
  on(event: string, callback: Function): void;
  off(event: string, callback: Function): void;
  emit(event: string, data?: any): void;

  // Logging
  log(message: string, level?: 'debug' | 'info' | 'warn' | 'error'): void;
  debug(message: string): void;
  info(message: string): void;
  warn(message: string): void;
  error(message: string): void;

  // Storage
  getStorage(): PluginStorageAPI;
  
  // Notification
  notify(message: string, type?: 'success' | 'error' | 'warning' | 'info'): void;

  // UI
  getUI(): PluginUIAPI;

  // Data access
  getData(): PluginDataAPI;
}

/**
 * Storage API for plugin data persistence
 */
export interface PluginStorageAPI {
  // Basic key-value storage
  get(key: string, defaultValue?: any): Promise<any>;
  set(key: string, value: any): Promise<void>;
  delete(key: string): Promise<void>;
  exists(key: string): Promise<boolean>;
  keys(): Promise<string[]>;
  
  // Configuration storage
  getConfig(): Promise<Record<string, any>>;
  setConfig(config: Record<string, any>): Promise<void>;
  
  // Cache management
  cache(key: string, value: any, ttl?: number): Promise<void>;
  getCached(key: string): Promise<any>;
  clearCache(): Promise<void>;
}

/**
 * UI API for plugin interface interactions
 */
export interface PluginUIAPI {
  // Navigation
  navigate(path: string): void;
  goBack(): void;
  goForward(): void;
  currentPath(): string;

  // Modals and dialogs
  showModal(config: {
    title: string;
    content: any;
    size?: 'small' | 'medium' | 'large';
    closable?: boolean;
  }): Promise<any>;
  hideModal(): void;

  // Toast notifications
  toast(message: string, type?: 'success' | 'error' | 'warning' | 'info', duration?: number): void;

  // Loading states
  showLoading(message?: string): void;
  hideLoading(): void;

  // Theme
  getTheme(): 'light' | 'dark' | 'auto';
  setTheme(theme: 'light' | 'dark' | 'auto'): void;

  // Localization
  t(key: string, params?: Record<string, any>): string;
}

/**
 * Data API for accessing POS data
 */
export interface PluginDataAPI {
  // Products
  products: ProductDataAPI;
  
  // Customers
  customers: CustomerDataAPI;
  
  // Sales/Transactions
  sales: SalesDataAPI;
  
  // Inventory
  inventory: InventoryDataAPI;
  
  // Reports
  reports: ReportsDataAPI;
  
  // Business
  business: BusinessDataAPI;
}

/**
 * Product data access API
 */
export interface ProductDataAPI {
  getAll(): Promise<any[]>;
  getById(id: string): Promise<any | null>;
  getByCategory(category: string): Promise<any[]>;
  search(query: string): Promise<any[]>;
  create(product: any): Promise<any>;
  update(id: string, product: any): Promise<any>;
  delete(id: string): Promise<void>;
}

/**
 * Customer data access API
 */
export interface CustomerDataAPI {
  getAll(): Promise<any[]>;
  getById(id: string): Promise<any | null>;
  getByEmail(email: string): Promise<any | null>;
  search(query: string): Promise<any[]>;
  create(customer: any): Promise<any>;
  update(id: string, customer: any): Promise<any>;
  delete(id: string): Promise<void>;
  getPurchaseHistory(customerId: string): Promise<any[]>;
}

/**
 * Sales/Transaction data access API
 */
export interface SalesDataAPI {
  getAll(): Promise<any[]>;
  getById(id: string): Promise<any | null>;
  getByDateRange(start: Date, end: Date): Promise<any[]>;
  getByCustomer(customerId: string): Promise<any[]>;
  getByProduct(productId: string): Promise<any[]>;
  create(sale: any): Promise<any>;
  refund(id: string, reason?: string): Promise<any>;
  getMetrics(dateRange?: { start: Date; end: Date }): Promise<any>;
}

/**
 * Inventory data access API
 */
export interface InventoryDataAPI {
  getAll(): Promise<any[]>;
  getById(id: string): Promise<any | null>;
  getLowStock(threshold?: number): Promise<any[]>;
  updateStock(productId: string, quantity: number, type: 'add' | 'subtract' | 'set'): Promise<any>;
  getMovements(productId?: string, dateRange?: { start: Date; end: Date }): Promise<any[]>;
  createMovement(movement: any): Promise<any>;
}

/**
 * Reports data access API
 */
export interface ReportsDataAPI {
  generate(config: {
    type: string;
    dateRange?: { start: Date; end: Date };
    filters?: Record<string, any>;
  }): Promise<any>;
  getSalesReport(dateRange?: { start: Date; end: Date }): Promise<any>;
  getInventoryReport(): Promise<any>;
  getCustomerReport(dateRange?: { start: Date; end: Date }): Promise<any>;
  export(format: 'pdf' | 'excel' | 'csv', data: any, filename?: string): Promise<string>;
}

/**
 * Business data access API
 */
export interface BusinessDataAPI {
  getCurrent(): Promise<any>;
  update(data: any): Promise<any>;
  getSettings(): Promise<any>;
  updateSettings(settings: any): Promise<void>;
  getUsers(): Promise<any[]>;
  getCurrentUser(): Promise<any>;
}