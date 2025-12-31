import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

// ERP Integration Configuration
interface ERPConfig {
  baseURL: string;
  apiKey: string;
  timeout?: number;
  retryAttempts?: number;
  retryDelay?: number;
}

// Data Models for ERP Integration
export interface ERPProduct {
  id: string;
  sku: string;
  name: string;
  description?: string;
  price: number;
  cost?: number;
  category: string;
  stock: number;
  minStock?: number;
  maxStock?: number;
  unit: string;
  barcode?: string;
  images?: string[];
  attributes?: Record<string, any>;
  lastUpdated: string;
}

export interface ERPCustomer {
  id: string;
  code: string;
  name: string;
  email?: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  creditLimit?: number;
  paymentTerms?: string;
  taxId?: string;
  lastUpdated: string;
}

export interface ERPSale {
  id: string;
  invoiceNumber: string;
  customerId?: string;
  items: Array<{
    productId: string;
    sku: string;
    name: string;
    quantity: number;
    unitPrice: number;
    discount?: number;
    tax?: number;
    total: number;
  }>;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: string;
  paymentStatus: 'pending' | 'paid' | 'partial' | 'refunded';
  status: 'draft' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  saleDate: string;
  dueDate?: string;
  notes?: string;
  metadata?: Record<string, any>;
}

export interface ERPInventoryMovement {
  id: string;
  productId: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  reason: string;
  reference?: string;
  cost?: number;
  timestamp: string;
  userId: string;
}

export interface ERPSyncStatus {
  lastSync: string;
  status: 'success' | 'error' | 'pending';
  message?: string;
  recordsProcessed?: number;
  errors?: Array<{
    record: string;
    error: string;
  }>;
}

class ERPIntegrationService {
  private client: AxiosInstance;
  private config: ERPConfig;
  private syncQueue: Array<{ endpoint: string; data: any; method: string }> = [];
  private isOnline: boolean = navigator.onLine;

  constructor(config: ERPConfig) {
    this.config = {
      timeout: 30000,
      retryAttempts: 3,
      retryDelay: 1000,
      ...config
    };

    this.client = axios.create({
      baseURL: this.config.baseURL,
      timeout: this.config.timeout,
      headers: {
        'Authorization': `Bearer ${this.config.apiKey}`,
        'Content-Type': 'application/json',
        'X-POS-System': 'HOOR-POS-v1.0'
      }
    });

    this.setupInterceptors();
    this.setupNetworkListener();
  }

  private setupInterceptors() {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        console.log(`ERP API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('ERP API Request Error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => {
        console.log(`ERP API Response: ${response.status} ${response.config.url}`);
        return response;
      },
      async (error) => {
        console.error('ERP API Response Error:', error);
        
        // Handle offline scenarios
        if (!this.isOnline) {
          this.addToSyncQueue(error.config);
          throw new Error('Request queued for sync when online');
        }

        // Retry logic
        const config = error.config;
        if (config && !config._retry && this.config.retryAttempts) {
          config._retry = true;
          config._retryCount = (config._retryCount || 0) + 1;

          if (config._retryCount <= this.config.retryAttempts) {
            await this.delay(this.config.retryDelay || 1000);
            return this.client(config);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  private setupNetworkListener() {
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.processSyncQueue();
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
    });
  }

  private addToSyncQueue(config: AxiosRequestConfig) {
    this.syncQueue.push({
      endpoint: config.url || '',
      data: config.data,
      method: config.method || 'GET'
    });
  }

  private async processSyncQueue() {
    if (this.syncQueue.length === 0) return;

    console.log(`Processing ${this.syncQueue.length} queued requests...`);
    
    const queue = [...this.syncQueue];
    this.syncQueue = [];

    for (const item of queue) {
      try {
        await this.client.request({
          url: item.endpoint,
          method: item.method as any,
          data: item.data
        });
      } catch (error) {
        console.error('Failed to sync queued request:', error);
        // Re-queue failed requests
        this.syncQueue.push(item);
      }
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Product Management
  async getProducts(params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
    lastUpdated?: string;
  }): Promise<{ products: ERPProduct[]; total: number; hasMore: boolean }> {
    const response = await this.client.get('/products', { params });
    return response.data;
  }

  async getProduct(id: string): Promise<ERPProduct> {
    const response = await this.client.get(`/products/${id}`);
    return response.data;
  }

  async updateProductStock(productId: string, quantity: number, reason: string): Promise<void> {
    await this.client.patch(`/products/${productId}/stock`, {
      quantity,
      reason,
      timestamp: new Date().toISOString()
    });
  }

  async syncProductPrices(products: Array<{ id: string; price: number }>): Promise<void> {
    await this.client.post('/products/sync-prices', { products });
  }

  // Customer Management
  async getCustomers(params?: {
    page?: number;
    limit?: number;
    search?: string;
    lastUpdated?: string;
  }): Promise<{ customers: ERPCustomer[]; total: number; hasMore: boolean }> {
    const response = await this.client.get('/customers', { params });
    return response.data;
  }

  async getCustomer(id: string): Promise<ERPCustomer> {
    const response = await this.client.get(`/customers/${id}`);
    return response.data;
  }

  async createCustomer(customer: Omit<ERPCustomer, 'id' | 'lastUpdated'>): Promise<ERPCustomer> {
    const response = await this.client.post('/customers', customer);
    return response.data;
  }

  async updateCustomer(id: string, customer: Partial<ERPCustomer>): Promise<ERPCustomer> {
    const response = await this.client.patch(`/customers/${id}`, customer);
    return response.data;
  }

  // Sales Management
  async createSale(sale: Omit<ERPSale, 'id' | 'invoiceNumber'>): Promise<ERPSale> {
    const response = await this.client.post('/sales', sale);
    return response.data;
  }

  async getSales(params?: {
    page?: number;
    limit?: number;
    dateFrom?: string;
    dateTo?: string;
    customerId?: string;
    status?: string;
  }): Promise<{ sales: ERPSale[]; total: number; hasMore: boolean }> {
    const response = await this.client.get('/sales', { params });
    return response.data;
  }

  async getSale(id: string): Promise<ERPSale> {
    const response = await this.client.get(`/sales/${id}`);
    return response.data;
  }

  async updateSaleStatus(id: string, status: ERPSale['status']): Promise<ERPSale> {
    const response = await this.client.patch(`/sales/${id}/status`, { status });
    return response.data;
  }

  async refundSale(id: string, amount?: number, reason?: string): Promise<ERPSale> {
    const response = await this.client.post(`/sales/${id}/refund`, { amount, reason });
    return response.data;
  }

  // Inventory Management
  async getInventoryMovements(params?: {
    page?: number;
    limit?: number;
    productId?: string;
    type?: string;
    dateFrom?: string;
    dateTo?: string;
  }): Promise<{ movements: ERPInventoryMovement[]; total: number; hasMore: boolean }> {
    const response = await this.client.get('/inventory/movements', { params });
    return response.data;
  }

  async createInventoryMovement(movement: Omit<ERPInventoryMovement, 'id' | 'timestamp'>): Promise<ERPInventoryMovement> {
    const response = await this.client.post('/inventory/movements', {
      ...movement,
      timestamp: new Date().toISOString()
    });
    return response.data;
  }

  async getStockLevels(productIds?: string[]): Promise<Array<{ productId: string; stock: number; reserved: number; available: number }>> {
    const response = await this.client.get('/inventory/stock-levels', {
      params: productIds ? { productIds: productIds.join(',') } : undefined
    });
    return response.data;
  }

  async performStockAdjustment(adjustments: Array<{
    productId: string;
    quantity: number;
    reason: string;
    cost?: number;
  }>): Promise<void> {
    await this.client.post('/inventory/adjustments', { adjustments });
  }

  // Reporting & Analytics
  async getSalesReport(params: {
    dateFrom: string;
    dateTo: string;
    groupBy?: 'day' | 'week' | 'month';
    includeProducts?: boolean;
    includeCustomers?: boolean;
  }): Promise<{
    summary: {
      totalSales: number;
      totalRevenue: number;
      averageOrderValue: number;
      topProducts: Array<{ productId: string; name: string; quantity: number; revenue: number }>;
      topCustomers: Array<{ customerId: string; name: string; orders: number; revenue: number }>;
    };
    data: Array<{
      date: string;
      sales: number;
      revenue: number;
      orders: number;
    }>;
  }> {
    const response = await this.client.get('/reports/sales', { params });
    return response.data;
  }

  async getInventoryReport(): Promise<{
    lowStock: Array<{ productId: string; name: string; currentStock: number; minStock: number }>;
    overStock: Array<{ productId: string; name: string; currentStock: number; maxStock: number }>;
    outOfStock: Array<{ productId: string; name: string }>;
    totalValue: number;
    categories: Array<{ category: string; value: number; items: number }>;
  }> {
    const response = await this.client.get('/reports/inventory');
    return response.data;
  }

  // Synchronization
  async getSyncStatus(): Promise<ERPSyncStatus> {
    const response = await this.client.get('/sync/status');
    return response.data;
  }

  async triggerFullSync(): Promise<{ jobId: string; estimatedTime: number }> {
    const response = await this.client.post('/sync/full');
    return response.data;
  }

  async syncChanges(since: string): Promise<{
    products: ERPProduct[];
    customers: ERPCustomer[];
    lastSync: string;
  }> {
    const response = await this.client.get('/sync/changes', {
      params: { since }
    });
    return response.data;
  }

  // Health Check
  async healthCheck(): Promise<{
    status: 'healthy' | 'degraded' | 'unhealthy';
    version: string;
    uptime: number;
    database: boolean;
    cache: boolean;
  }> {
    const response = await this.client.get('/health');
    return response.data;
  }

  // Configuration
  updateConfig(newConfig: Partial<ERPConfig>) {
    this.config = { ...this.config, ...newConfig };
    
    // Update client headers if API key changed
    if (newConfig.apiKey) {
      this.client.defaults.headers['Authorization'] = `Bearer ${newConfig.apiKey}`;
    }
    
    // Update base URL if changed
    if (newConfig.baseURL) {
      this.client.defaults.baseURL = newConfig.baseURL;
    }
  }

  // Utility Methods
  isConnected(): boolean {
    return this.isOnline;
  }

  getQueuedRequestsCount(): number {
    return this.syncQueue.length;
  }

  clearSyncQueue(): void {
    this.syncQueue = [];
  }
}

// Singleton instance
let erpService: ERPIntegrationService | null = null;

export const initializeERPIntegration = (config: ERPConfig): ERPIntegrationService => {
  erpService = new ERPIntegrationService(config);
  return erpService;
};

export const getERPService = (): ERPIntegrationService => {
  if (!erpService) {
    throw new Error('ERP Integration not initialized. Call initializeERPIntegration first.');
  }
  return erpService;
};

export default ERPIntegrationService;