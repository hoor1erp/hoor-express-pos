import { PluginDataAPI } from './PluginAPI'
import { Product, Customer, Transaction, InventoryMovement, Business, ApiResponse, PaginatedResponse } from '../../types'

// Type definitions for the return types with proper generics
interface ProductDataAPI {
  getAll(): Promise<ApiResponse<Product[]>>
  getById(id: string): Promise<ApiResponse<Product | null>>
  getByCategory(category: string): Promise<ApiResponse<Product[]>>
  search(query: string): Promise<ApiResponse<Product[]>>
  create(product: Partial<Product>): Promise<ApiResponse<{ id: string; product: Product }>>
  update(id: string, product: Partial<Product>): Promise<ApiResponse<{ id: string; product: Product }>>
  delete(id: string): Promise<ApiResponse<void>>
  getByBarcode(barcode: string): Promise<ApiResponse<Product | null>>
  getBySku(sku: string): Promise<ApiResponse<Product | null>>
  getLowStock(threshold?: number): Promise<ApiResponse<Product[]>>
  updatePrice(id: string, price: number): Promise<ApiResponse<Product>>
  updateStock(id: string, stock: number): Promise<ApiResponse<Product>>
}

interface CustomerDataAPI {
  getAll(): Promise<ApiResponse<Customer[]>>
  getById(id: string): Promise<ApiResponse<Customer | null>>
  getByEmail(email: string): Promise<ApiResponse<Customer | null>>
  search(query: string): Promise<ApiResponse<Customer[]>>
  create(customer: Partial<Customer>): Promise<ApiResponse<{ id: string; customer: Customer }>>
  update(id: string, customer: Partial<Customer>): Promise<ApiResponse<{ id: string; customer: Customer }>>
  delete(id: string): Promise<ApiResponse<void>>
  getPurchaseHistory(customerId: string): Promise<ApiResponse<Transaction[]>>
  getByType(type: 'regular' | 'wholesale' | 'vip'): Promise<ApiResponse<Customer[]>>
  addLoyaltyPoints(customerId: string, points: number): Promise<ApiResponse<Customer>>
  deductLoyaltyPoints(customerId: string, points: number): Promise<ApiResponse<Customer>>
}

interface SalesDataAPI {
  getAll(): Promise<ApiResponse<Transaction[]>>
  getById(id: string): Promise<ApiResponse<Transaction | null>>
  getByDateRange(start: Date, end: Date): Promise<ApiResponse<Transaction[]>>
  getByCustomer(customerId: string): Promise<ApiResponse<Transaction[]>>
  getByProduct(productId: string): Promise<ApiResponse<Transaction[]>>
  create(sale: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Transaction>>
  refund(id: string, reason?: string, items?: Array<{ productId: string; quantity: number }>): Promise<ApiResponse<Transaction>>
  getMetrics(dateRange?: { start: Date; end: Date }): Promise<ApiResponse<SalesMetrics>>
  getDailySummary(date: Date): Promise<ApiResponse<DailySalesSummary>>
  getTopSellingProducts(limit?: number, dateRange?: { start: Date; end: Date }): Promise<ApiResponse<Array<{ product: Product; totalSold: number }>>>
}

interface InventoryDataAPI {
  getAll(): Promise<ApiResponse<InventoryMovement[]>>
  getById(id: string): Promise<ApiResponse<InventoryMovement | null>>
  getLowStock(threshold?: number): Promise<ApiResponse<Product[]>>
  updateStock(productId: string, quantity: number, type: 'add' | 'subtract' | 'set'): Promise<ApiResponse<{ productId: string; newStock: number }>>
  getMovements(productId?: string, dateRange?: { start: Date; end: Date }): Promise<ApiResponse<InventoryMovement[]>>
  createMovement(movement: Omit<InventoryMovement, 'id' | 'createdAt'>): Promise<ApiResponse<InventoryMovement>>
  adjustStock(productId: string, adjustment: number, reason: string): Promise<ApiResponse<InventoryMovement>>
  getStockHistory(productId: string): Promise<ApiResponse<InventoryMovement[]>>
}

interface ReportsDataAPI {
  generate(config: {
    type: string
    dateRange?: { start: Date; end: Date }
    filters?: Record<string, string | number | boolean>
  }): Promise<ApiResponse<Record<string, unknown>>>
  getSalesReport(dateRange?: { start: Date; end: Date }): Promise<ApiResponse<SalesReportData>>
  getInventoryReport(): Promise<ApiResponse<InventoryReportData>>
  getCustomerReport(dateRange?: { start: Date; end: Date }): Promise<ApiResponse<CustomerReportData>>
  getProductPerformanceReport(dateRange?: { start: Date; end: Date }): Promise<ApiResponse<ProductPerformanceData>>
  getProfitLossReport(dateRange?: { start: Date; end: Date }): Promise<ApiResponse<ProfitLossData>>
  export(format: 'pdf' | 'excel' | 'csv', data: unknown, filename?: string): Promise<ApiResponse<string>>
}

interface BusinessDataAPI {
  getCurrent(): Promise<ApiResponse<Business>>
  update(data: Partial<Business>): Promise<ApiResponse<Business>>
  getSettings(): Promise<ApiResponse<Business['settings']>>
  updateSettings(settings: Partial<Business['settings']>): Promise<ApiResponse<Business['settings']>>
  getUsers(): Promise<ApiResponse<User[]>>
  getCurrentUser(): Promise<ApiResponse<User>>
  getPaymentMethods(): Promise<ApiResponse<PaymentMethod[]>>
  updatePaymentMethod(id: string, method: Partial<PaymentMethod>): Promise<ApiResponse<PaymentMethod>>
}

// Report data type definitions
interface SalesMetrics {
  totalSales: number
  totalTransactions: number
  averageOrderValue: number
  topProducts: Array<{ productId: string; name: string; quantitySold: number; revenue: number }>
  salesByHour: Array<{ hour: number; sales: number; transactions: number }>
  salesByDay: Array<{ date: string; sales: number; transactions: number }>
}

interface DailySalesSummary {
  date: string
  totalSales: number
  totalTransactions: number
  totalItems: number
  averageOrderValue: number
  paymentBreakdown: Record<string, number>
  topProducts: Array<{ productId: string; name: string; quantity: number; total: number }>
}

interface SalesReportData {
  period: { start: Date; end: Date }
  summary: SalesMetrics
  transactions: Transaction[]
  breakdownByCategory: Array<{ category: string; sales: number; percentage: number }>
  breakdownByPaymentMethod: Array<{ method: string; sales: number; percentage: number }>
}

interface InventoryReportData {
  totalProducts: number
  totalValue: number
  lowStockProducts: Product[]
  outOfStockProducts: Product[]
  topSellingProducts: Array<{ product: Product; soldQuantity: number; revenue: number }>
  slowMovingProducts: Array<{ product: Product; daysSinceLastSale: number }>
  categoryBreakdown: Array<{ category: string; count: number; value: number }>
}

interface CustomerReportData {
  period: { start: Date; end: Date }
  totalCustomers: number
  newCustomers: number
  returningCustomers: number
  topCustomers: Array<{ customer: Customer; totalPurchases: number; lastPurchase: Date }>
  customerSegments: Array<{ segment: string; count: number; totalSpent: number }>
  customerRetention: { rate: number; averageOrdersPerCustomer: number }
}

interface ProductPerformanceData {
  period: { start: Date; end: Date }
  products: Array<{
    product: Product
    quantitySold: number
    revenue: number
    profit: number
    profitMargin: number
    averageOrderQuantity: number
    timesOrdered: number
  }>
  topPerformers: Array<{ product: Product; metric: string; value: number }>
  worstPerformers: Array<{ product: Product; metric: string; value: number }>
}

interface ProfitLossData {
  period: { start: Date; end: Date }
  revenue: number
  costOfGoodsSold: number
  grossProfit: number
  operatingExpenses: number
  netProfit: number
  profitMargin: number
  breakdown: {
    sales: number
    discounts: number
    returns: number
    taxes: number
  }
}

// User and PaymentMethod types (simplified versions)
interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'manager' | 'cashier'
}

interface PaymentMethod {
  id: string
  name: string
  type: 'cash' | 'card' | 'bank_transfer' | 'credit' | 'split'
  isActive: boolean
}

export class DataAPI implements PluginDataAPI {
  private api: PluginApiClient
  private authToken: string | null = null

  constructor(api: PluginApiClient) {
    this.api = api
    this.authToken = api.getAuthToken()
  }

  // Products API
  get products(): ProductDataAPI {
    return {
      getAll: async () => {
        return this.api.get<ApiResponse<Product[]>>('/api/v1/products')
      },
      getById: async (id: string) => {
        return this.api.get<ApiResponse<Product | null>>(`/api/v1/products/${id}`)
      },
      getByCategory: async (category: string) => {
        return this.api.get<ApiResponse<Product[]>>(`/api/v1/products?category=${encodeURIComponent(category)}`)
      },
      search: async (query: string) => {
        return this.api.get<ApiResponse<Product[]>>(`/api/v1/products/search?q=${encodeURIComponent(query)}`)
      },
      create: async (product: Partial<Product>) => {
        return this.api.post<ApiResponse<{ id: string; product: Product }>>('/api/v1/products', product)
      },
      update: async (id: string, product: Partial<Product>) => {
        return this.api.put<ApiResponse<{ id: string; product: Product }>>(`/api/v1/products/${id}`, product)
      },
      delete: async (id: string) => {
        return this.api.delete<ApiResponse<void>>(`/api/v1/products/${id}`)
      },
      getByBarcode: async (barcode: string) => {
        return this.api.get<ApiResponse<Product | null>>(`/api/v1/products/barcode/${encodeURIComponent(barcode)}`)
      },
      getBySku: async (sku: string) => {
        return this.api.get<ApiResponse<Product | null>>(`/api/v1/products/sku/${encodeURIComponent(sku)}`)
      },
      getLowStock: async (threshold = 10) => {
        return this.api.get<ApiResponse<Product[]>>(`/api/v1/products/low-stock?threshold=${threshold}`)
      },
      updatePrice: async (id: string, price: number) => {
        return this.api.patch<ApiResponse<Product>>(`/api/v1/products/${id}/price`, { price })
      },
      updateStock: async (id: string, stock: number) => {
        return this.api.patch<ApiResponse<Product>>(`/api/v1/products/${id}/stock`, { stock })
      }
    }
  }

  // Customers API
  get customers(): CustomerDataAPI {
    return {
      getAll: async () => {
        return this.api.get<ApiResponse<Customer[]>>('/api/v1/customers')
      },
      getById: async (id: string) => {
        return this.api.get<ApiResponse<Customer | null>>(`/api/v1/customers/${id}`)
      },
      getByEmail: async (email: string) => {
        return this.api.get<ApiResponse<Customer | null>>(`/api/v1/customers?email=${encodeURIComponent(email)}`)
      },
      search: async (query: string) => {
        return this.api.get<ApiResponse<Customer[]>>(`/api/v1/customers/search?q=${encodeURIComponent(query)}`)
      },
      create: async (customer: Partial<Customer>) => {
        return this.api.post<ApiResponse<{ id: string; customer: Customer }>>('/api/v1/customers', customer)
      },
      update: async (id: string, customer: Partial<Customer>) => {
        return this.api.put<ApiResponse<{ id: string; customer: Customer }>>(`/api/v1/customers/${id}`, customer)
      },
      delete: async (id: string) => {
        return this.api.delete<ApiResponse<void>>(`/api/v1/customers/${id}`)
      },
      getPurchaseHistory: async (customerId: string) => {
        return this.api.get<ApiResponse<Transaction[]>>(`/api/v1/customers/${customerId}/purchases`)
      },
      getByType: async (type: 'regular' | 'wholesale' | 'vip') => {
        return this.api.get<ApiResponse<Customer[]>>(`/api/v1/customers?type=${type}`)
      },
      addLoyaltyPoints: async (customerId: string, points: number) => {
        return this.api.post<ApiResponse<Customer>>(`/api/v1/customers/${customerId}/loyalty-points`, { points, action: 'add' })
      },
      deductLoyaltyPoints: async (customerId: string, points: number) => {
        return this.api.post<ApiResponse<Customer>>(`/api/v1/customers/${customerId}/loyalty-points`, { points, action: 'deduct' })
      }
    }
  }

  // Sales API
  get sales(): SalesDataAPI {
    return {
      getAll: async () => {
        return this.api.get<ApiResponse<Transaction[]>>('/api/v1/sales')
      },
      getById: async (id: string) => {
        return this.api.get<ApiResponse<Transaction | null>>(`/api/v1/sales/${id}`)
      },
      getByDateRange: async (start: Date, end: Date) => {
        const params = new URLSearchParams({
          start: start.toISOString(),
          end: end.toISOString()
        })
        return this.api.get<ApiResponse<Transaction[]>>(`/api/v1/sales?${params.toString()}`)
      },
      getByCustomer: async (customerId: string) => {
        return this.api.get<ApiResponse<Transaction[]>>(`/api/v1/sales?customerId=${customerId}`)
      },
      getByProduct: async (productId: string) => {
        return this.api.get<ApiResponse<Transaction[]>>(`/api/v1/sales?productId=${productId}`)
      },
      create: async (sale: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => {
        return this.api.post<ApiResponse<Transaction>>('/api/v1/sales', sale)
      },
      refund: async (id: string, reason?: string, items?: Array<{ productId: string; quantity: number }>) => {
        return this.api.post<ApiResponse<Transaction>>(`/api/v1/sales/${id}/refund`, { reason, items })
      },
      getMetrics: async (dateRange?: { start: Date; end: Date }) => {
        const params = new URLSearchParams()
        if (dateRange) {
          params.append('start', dateRange.start.toISOString())
          params.append('end', dateRange.end.toISOString())
        }
        return this.api.get<ApiResponse<SalesMetrics>>(`/api/v1/sales/metrics?${params.toString()}`)
      },
      getDailySummary: async (date: Date) => {
        return this.api.get<ApiResponse<DailySalesSummary>>(`/api/v1/sales/summary/${date.toISOString().split('T')[0]}`)
      },
      getTopSellingProducts: async (limit = 10, dateRange?: { start: Date; end: Date }) => {
        const params = new URLSearchParams({ limit: limit.toString() })
        if (dateRange) {
          params.append('start', dateRange.start.toISOString())
          params.append('end', dateRange.end.toISOString())
        }
        return this.api.get<ApiResponse<Array<{ product: Product; totalSold: number }>>>(`/api/v1/sales/top-products?${params.toString()}`)
      }
    }
  }

  // Inventory API
  get inventory(): InventoryDataAPI {
    return {
      getAll: async () => {
        return this.api.get<ApiResponse<InventoryMovement[]>>('/api/v1/inventory')
      },
      getById: async (id: string) => {
        return this.api.get<ApiResponse<InventoryMovement | null>>(`/api/v1/inventory/${id}`)
      },
      getLowStock: async (threshold = 10) => {
        return this.api.get<ApiResponse<Product[]>>(`/api/v1/inventory/low-stock?threshold=${threshold}`)
      },
      updateStock: async (productId: string, quantity: number, type: 'add' | 'subtract' | 'set') => {
        return this.api.post<ApiResponse<{ productId: string; newStock: number }>>('/api/v1/inventory/update', { productId, quantity, type })
      },
      getMovements: async (productId?: string, dateRange?: { start: Date; end: Date }) => {
        const params = new URLSearchParams()
        if (productId) {
          params.append('productId', productId)
        }
        if (dateRange) {
          params.append('start', dateRange.start.toISOString())
          params.append('end', dateRange.end.toISOString())
        }
        return this.api.get<ApiResponse<InventoryMovement[]>>(`/api/v1/inventory/movements?${params.toString()}`)
      },
      createMovement: async (movement: Omit<InventoryMovement, 'id' | 'createdAt'>) => {
        return this.api.post<ApiResponse<InventoryMovement>>('/api/v1/inventory/movements', movement)
      },
      adjustStock: async (productId: string, adjustment: number, reason: string) => {
        return this.api.post<ApiResponse<InventoryMovement>>('/api/v1/inventory/adjust', { productId, adjustment, reason })
      },
      getStockHistory: async (productId: string) => {
        return this.api.get<ApiResponse<InventoryMovement[]>>(`/api/v1/inventory/history/${productId}`)
      }
    }
  }

  // Reports API
  get reports(): ReportsDataAPI {
    return {
      generate: async (config: {
        type: string
        dateRange?: { start: Date; end: Date }
        filters?: Record<string, string | number | boolean>
      }) => {
        return this.api.post<ApiResponse<Record<string, unknown>>>('/api/v1/reports/generate', config)
      },
      getSalesReport: async (dateRange?: { start: Date; end: Date }) => {
        const params = new URLSearchParams()
        if (dateRange) {
          params.append('start', dateRange.start.toISOString())
          params.append('end', dateRange.end.toISOString())
        }
        return this.api.get<ApiResponse<SalesReportData>>(`/api/v1/reports/sales?${params.toString()}`)
      },
      getInventoryReport: async () => {
        return this.api.get<ApiResponse<InventoryReportData>>('/api/v1/reports/inventory')
      },
      getCustomerReport: async (dateRange?: { start: Date; end: Date }) => {
        const params = new URLSearchParams()
        if (dateRange) {
          params.append('start', dateRange.start.toISOString())
          params.append('end', dateRange.end.toISOString())
        }
        return this.api.get<ApiResponse<CustomerReportData>>(`/api/v1/reports/customers?${params.toString()}`)
      },
      getProductPerformanceReport: async (dateRange?: { start: Date; end: Date }) => {
        const params = new URLSearchParams()
        if (dateRange) {
          params.append('start', dateRange.start.toISOString())
          params.append('end', dateRange.end.toISOString())
        }
        return this.api.get<ApiResponse<ProductPerformanceData>>(`/api/v1/reports/product-performance?${params.toString()}`)
      },
      getProfitLossReport: async (dateRange?: { start: Date; end: Date }) => {
        const params = new URLSearchParams()
        if (dateRange) {
          params.append('start', dateRange.start.toISOString())
          params.append('end', dateRange.end.toISOString())
        }
        return this.api.get<ApiResponse<ProfitLossData>>(`/api/v1/reports/profit-loss?${params.toString()}`)
      },
      export: async (format: 'pdf' | 'excel' | 'csv', data: unknown, filename?: string) => {
        const params = new URLSearchParams({ format })
        if (filename) {
          params.append('filename', filename)
        }
        return this.api.post<ApiResponse<string>>(`/api/v1/reports/export?${params.toString()}`, data)
      }
    }
  }

  // Business API
  get business(): BusinessDataAPI {
    return {
      getCurrent: async () => {
        return this.api.get<ApiResponse<Business>>('/api/v1/business/current')
      },
      update: async (data: Partial<Business>) => {
        return this.api.put<ApiResponse<Business>>('/api/v1/business/current', data)
      },
      getSettings: async () => {
        return this.api.get<ApiResponse<Business['settings']>>('/api/v1/business/settings')
      },
      updateSettings: async (settings: Partial<Business['settings']>) => {
        return this.api.put<ApiResponse<Business['settings']>>('/api/v1/business/settings', settings)
      },
      getUsers: async () => {
        return this.api.get<ApiResponse<User[]>>('/api/v1/business/users')
      },
      getCurrentUser: async () => {
        return this.api.get<ApiResponse<User>>('/api/v1/auth/user')
      },
      getPaymentMethods: async () => {
        return this.api.get<ApiResponse<PaymentMethod[]>>('/api/v1/business/payment-methods')
      },
      updatePaymentMethod: async (id: string, method: Partial<PaymentMethod>) => {
        return this.api.put<ApiResponse<PaymentMethod>>(`/api/v1/business/payment-methods/${id}`, method)
      }
    }
  }
}

// Plugin API client interface (for internal use)
interface PluginApiClient {
  get<T>(url: string): Promise<T>
  post<T>(url: string, data?: unknown): Promise<T>
  put<T>(url: string, data?: unknown): Promise<T>
  patch<T>(url: string, data?: unknown): Promise<T>
  delete<T>(url: string): Promise<T>
  getAuthToken(): string | null
}