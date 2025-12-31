// Enhanced Offline Manager - Inspired by HTML POS offline-first approach
// With security enhancements for production use

import { CartItem, Customer, Cart } from '@/types'

// Type definitions for offline storage
export interface StoredCartItem {
  id: string
  productId: string
  productName: string
  quantity: number
  unitPrice: number
  discount: number
  tax: number
  total: number
  notes?: string
  addedAt: number
}

export interface StoredCustomer {
  id: string
  name: string
  email?: string
  phone?: string
  customerType: 'regular' | 'wholesale' | 'vip'
  loyaltyPoints: number
  balance: number
  savedAt: number
}

export interface StoredSettings {
  storeName: string
  currency: string
  taxRate: number
  receiptFooter: string
  printerEnabled: boolean
  soundEnabled: boolean
  theme: string
  updatedAt: string
}

export interface HeldSale {
  id: string
  cart: Cart
  customer?: Customer
  heldAt: number
  heldBy?: string
  notes?: string
}

export interface StoredReceipt {
  id: string
  transactionId: string
  receiptNumber: string
  items: Array<{
    name: string
    quantity: number
    unitPrice: number
    total: number
  }>
  subtotal: number
  discount: number
  tax: number
  total: number
  paymentMethod: string
  createdAt: number
  printedAt?: number
}

// Sync operation types
export type SyncOperationType = 'create_sale' | 'update_inventory' | 'create_customer' | 'update_settings' | 'delete_product'

export interface SyncQueueItem {
  id: string
  operation: SyncOperationType
  data: Record<string, unknown>
  timestamp: number
  retries: number
  maxRetries: number
  priority: 'low' | 'normal' | 'high'
  status: 'pending' | 'syncing' | 'completed' | 'failed'
  lastError?: string
}

export interface SyncResult {
  success: boolean
  itemId: string
  error?: string
  syncedAt: Date
}

// Storage validation types
export interface StorageValidationResult {
  valid: boolean
  errors: Array<{ key: string; message: string; severity: 'warning' | 'error' }>
}

export interface StorageUsage {
  used: number
  total: number
  percentage: number
  breakdown: Record<string, number>
}

// Encryption utilities for secure local storage
const EncryptionService = {
  // Simple XOR-based obfuscation for demonstration
  // In production, use AES-256-GCM with Web Crypto API
  obfuscate(data: string, key: string = 'hoor-pos-secure'): string {
    let result = ''
    for (let i = 0; i < data.length; i++) {
      result += String.fromCharCode(
        data.charCodeAt(i) ^ key.charCodeAt(i % key.length)
      )
    }
    return btoa(result)
  },
  
  deobfuscate(data: string, key: string = 'hoor-pos-secure'): string {
    try {
      const decoded = atob(data)
      let result = ''
      for (let i = 0; i < decoded.length; i++) {
        result += String.fromCharCode(
          decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length)
        )
      }
      return result
    } catch {
      return ''
    }
  },
  
  // Generate a secure storage key based on user session
  getStorageKey(key: string): string {
    const sessionId = sessionStorage.getItem('session_id')
    if (sessionId) {
      return `hoor_pos_${sessionId}_${key}`
    }
    return `hoor_pos_${key}`
  }
}

export class OfflineManager {
  private static instance: OfflineManager
  private isOnline: boolean = navigator.onLine
  private syncQueue: SyncQueueItem[] = []
  private listeners: Array<(isOnline: boolean) => void> = []
  private syncInProgress: boolean = false
  private maxStorageAge: number = 7 * 24 * 60 * 60 * 1000 // 7 days
  private readonly maxQueueSize: number = 100
  private readonly maxHeldSales: number = 50
  private readonly maxReceipts: number = 50

  private constructor() {
    this.initializeEventListeners()
    this.loadSyncQueue()
    this.initializeSession()
  }

  private initializeSession(): void {
    // Generate session ID if not exists
    if (!sessionStorage.getItem('session_id')) {
      if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        sessionStorage.setItem('session_id', crypto.randomUUID())
      } else if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        // Use crypto.getRandomValues for better security than Math.random()
        const array = new Uint8Array(16)
        crypto.getRandomValues(array)
        sessionStorage.setItem('session_id', Array.from(array, b => b.toString(16).padStart(2, '0')).join(''))
      } else {
        // Fallback - only in non-security critical contexts
        sessionStorage.setItem('session_id', Date.now().toString(36) + Math.random().toString(36).substr(2))
      }
    }
  }

  public static getInstance(): OfflineManager {
    if (!OfflineManager.instance) {
      OfflineManager.instance = new OfflineManager()
    }
    return OfflineManager.instance
  }

  private initializeEventListeners(): void {
    window.addEventListener('online', () => {
      this.isOnline = true
      this.notifyListeners()
      this.processSyncQueue()
    })

    window.addEventListener('offline', () => {
      this.isOnline = false
      this.notifyListeners()
    })
  }

  public addListener(callback: (isOnline: boolean) => void): void {
    this.listeners.push(callback)
  }

  public removeListener(callback: (isOnline: boolean) => void): void {
    this.listeners = this.listeners.filter(listener => listener !== callback)
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener(this.isOnline))
  }

  public getOnlineStatus(): boolean {
    return this.isOnline
  }

  public isSyncing(): boolean {
    return this.syncInProgress
  }

  public getPendingSyncCount(): number {
    return this.syncQueue.filter(item => item.status === 'pending').length
  }

  // Secure Local Storage Management
  private saveToLocal<T>(key: string, data: T): void {
    try {
      const serializedData = JSON.stringify({
        data,
        timestamp: Date.now(),
        version: '2.0'
      })
      
      // Obfuscate data for basic protection
      const obfuscatedData = EncryptionService.obfuscate(serializedData)
      
      const storageKey = EncryptionService.getStorageKey(key)
      localStorage.setItem(storageKey, obfuscatedData)
    } catch (error) {
      console.error('Failed to save to local storage:', error)
    }
  }

  private loadFromLocal<T>(key: string): T | null {
    try {
      const storageKey = EncryptionService.getStorageKey(key)
      const item = localStorage.getItem(storageKey)
      if (!item) return null

      const obfuscatedData = item
      const decodedData = EncryptionService.deobfuscate(obfuscatedData)
      
      if (!decodedData) return null
      
      const parsed = JSON.parse(decodedData)
      
      // Check data expiration
      if (parsed.timestamp && Date.now() - parsed.timestamp > this.maxStorageAge) {
        this.removeFromLocal(key)
        return null
      }
      
      return parsed.data as T
    } catch (error) {
      console.error('Failed to load from local storage:', error)
      return null
    }
  }

  private removeFromLocal(key: string): void {
    const storageKey = EncryptionService.getStorageKey(key)
    localStorage.removeItem(storageKey)
  }

  // Cart Management with proper typing
  public saveCart(cart: CartItem[]): void {
    if (!cart || !Array.isArray(cart)) return
    
    const storedCart: StoredCartItem[] = cart.slice(0, 100).map(item => ({
      id: item.id,
      productId: item.productId,
      productName: item.product?.name || 'Unknown Product',
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      discount: item.discount || 0,
      tax: item.tax || 0,
      total: item.total,
      notes: item.notes,
      addedAt: Date.now()
    }))
    
    this.saveToLocal('cart', storedCart)
  }

  public loadCart(): StoredCartItem[] {
    const cart = this.loadFromLocal<StoredCartItem[]>('cart')
    return Array.isArray(cart) ? cart : []
  }

  public clearCart(): void {
    this.removeFromLocal('cart')
  }

  // Customer Management with proper typing
  public saveCustomer(customer: Customer): void {
    if (!customer || typeof customer !== 'object') return
    
    const storedCustomer: StoredCustomer = {
      id: customer.id,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      customerType: customer.customerType,
      loyaltyPoints: customer.loyaltyPoints,
      balance: customer.balance,
      savedAt: Date.now()
    }
    
    this.saveToLocal('current_customer', storedCustomer)
  }

  public loadCustomer(): StoredCustomer | null {
    return this.loadFromLocal<StoredCustomer>('current_customer')
  }

  public clearCustomer(): void {
    this.removeFromLocal('current_customer')
  }

  // Settings Management with proper typing
  public saveSettings(settings: Partial<StoredSettings>): void {
    if (!settings || typeof settings !== 'object') return
    
    const safeSettings: StoredSettings = {
      storeName: settings.storeName || 'HOOR ONE POS',
      currency: settings.currency || 'OMR',
      taxRate: settings.taxRate ?? 5,
      receiptFooter: settings.receiptFooter || 'Thank you for shopping with us!',
      printerEnabled: settings.printerEnabled || false,
      soundEnabled: settings.soundEnabled !== false,
      theme: settings.theme || 'default',
      updatedAt: new Date().toISOString()
    }
    
    this.saveToLocal('settings', safeSettings)
  }

  public loadSettings(): StoredSettings {
    const settings = this.loadFromLocal<StoredSettings>('settings')
    return settings || {
      storeName: 'HOOR ONE POS',
      currency: 'OMR',
      taxRate: 5,
      receiptFooter: 'Thank you for shopping with us!',
      printerEnabled: false,
      soundEnabled: true,
      theme: 'default',
      updatedAt: new Date().toISOString()
    }
  }

  // Transaction Queue for Sync (Enhanced from HTML POS concept)
  public addToSyncQueue(
    operation: SyncOperationType, 
    data: Record<string, unknown>,
    options?: { priority?: 'low' | 'normal' | 'high'; maxRetries?: number }
  ): void {
    // Validate operation type
    const allowedOperations: SyncOperationType[] = [
      'create_sale', 'update_inventory', 'create_customer', 'update_settings', 'delete_product'
    ]
    
    if (!allowedOperations.includes(operation)) {
      console.warn('Invalid operation type:', operation)
      return
    }

    const queueItem: SyncQueueItem = {
      id: this.generateSecureId(),
      operation,
      data,
      timestamp: Date.now(),
      retries: 0,
      maxRetries: options?.maxRetries ?? 3,
      priority: options?.priority ?? 'normal',
      status: 'pending'
    }

    this.syncQueue.push(queueItem)
    this.saveSyncQueue()

    // Try to sync immediately if online
    if (this.isOnline) {
      this.processSyncQueue()
    }
  }

  public removeFromSyncQueue(itemId: string): void {
    this.syncQueue = this.syncQueue.filter(item => item.id !== itemId)
    this.saveSyncQueue()
  }

  public clearSyncQueue(): void {
    this.syncQueue = []
    this.removeFromLocal('sync_queue')
  }

  public getSyncQueue(): SyncQueueItem[] {
    return [...this.syncQueue]
  }

  private generateSecureId(): string {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID()
    }
    // Fallback using crypto.getRandomValues for better security than Math.random()
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const array = new Uint8Array(8)
      crypto.getRandomValues(array)
      return Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
    }
    // Degraded fallback - only use in non-security contexts
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  private saveSyncQueue(): void {
    // Limit queue size
    const queueToSave = this.syncQueue.slice(0, this.maxQueueSize)
    this.saveToLocal('sync_queue', queueToSave)
  }

  private loadSyncQueue(): void {
    const queue = this.loadFromLocal<SyncQueueItem[]>('sync_queue')
    this.syncQueue = Array.isArray(queue) ? queue : []
  }

  private async processSyncQueue(): Promise<void> {
    if (this.syncInProgress || !this.isOnline || this.syncQueue.length === 0) {
      return
    }

    this.syncInProgress = true

    try {
      // Get items sorted by priority and timestamp
      const itemsToProcess = [...this.syncQueue]
        .filter(item => item.status === 'pending')
        .sort((a, b) => {
          // Sort by priority first (high > normal > low)
          const priorityOrder = { high: 0, normal: 1, low: 2 }
          const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority]
          if (priorityDiff !== 0) return priorityDiff
          // Then by timestamp
          return a.timestamp - b.timestamp
        })
      
      for (const item of itemsToProcess) {
        // Update status to syncing
        const queueItem = this.syncQueue.find(q => q.id === item.id)
        if (queueItem) {
          queueItem.status = 'syncing'
        }
        
        try {
          await this.syncItem(item)
          // Mark as completed
          if (queueItem) {
            queueItem.status = 'completed'
          }
          // Remove successful item from queue
          this.syncQueue = this.syncQueue.filter(queueItem => queueItem.id !== item.id)
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Unknown error'
          
          // Update error info
          if (queueItem) {
            queueItem.retries++
            queueItem.lastError = errorMessage
            
            // Remove if max retries reached
            if (queueItem.retries >= queueItem.maxRetries) {
              queueItem.status = 'failed'
              this.syncQueue = this.syncQueue.filter(q => q.id !== item.id)
              console.error('Max retries reached for sync item:', item)
              // In production, move to dead letter queue for manual review
            } else {
              queueItem.status = 'pending'
            }
          }
        }
      }

      this.saveSyncQueue()
    } finally {
      this.syncInProgress = false
    }
  }

  private async syncItem(item: SyncQueueItem): Promise<SyncResult> {
    // This would integrate with your ERP API
    // For now, we'll simulate the sync
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Sync timeout'))
      }, 10000)
      
      // Simulate sync with 90% success rate
      setTimeout(() => {
        clearTimeout(timeout)
        if (Math.random() > 0.1) {
          resolve({
            success: true,
            itemId: item.id,
            syncedAt: new Date()
          })
        } else {
          reject(new Error('Sync failed'))
        }
      }, 500)
    })
  }

  // Held Sales Management
  public saveHeldSale(sale: HeldSale): void {
    if (!sale || typeof sale !== 'object') return
    
    const newSale: HeldSale = {
      ...sale,
      id: sale.id || this.generateSecureId(),
      heldAt: Date.now()
    }
    
    const heldSales = this.loadHeldSales()
    heldSales.push(newSale)
    
    // Limit to last N held sales
    const trimmedSales = heldSales.slice(-this.maxHeldSales)
    this.saveToLocal('held_sales', trimmedSales)
  }

  public loadHeldSales(): HeldSale[] {
    const sales = this.loadFromLocal<HeldSale[]>('held_sales')
    return Array.isArray(sales) ? sales : []
  }

  public removeHeldSale(saleId: string): void {
    if (!saleId) return
    const heldSales = this.loadHeldSales()
    const updatedSales = heldSales.filter(sale => sale.id !== saleId)
    this.saveToLocal('held_sales', updatedSales)
  }

  public clearHeldSales(): void {
    this.removeFromLocal('held_sales')
  }

  // Receipt Management
  public saveReceipt(receipt: StoredReceipt): void {
    if (!receipt || typeof receipt !== 'object') return
    
    const newReceipt: StoredReceipt = {
      ...receipt,
      id: receipt.id || this.generateSecureId(),
      createdAt: Date.now()
    }
    
    const receipts = this.loadReceipts()
    receipts.push(newReceipt)
    
    // Keep only last N receipts
    const trimmedReceipts = receipts.slice(-this.maxReceipts)
    this.saveToLocal('receipts', trimmedReceipts)
  }

  public loadReceipts(): StoredReceipt[] {
    const receipts = this.loadFromLocal<StoredReceipt[]>('receipts')
    return Array.isArray(receipts) ? receipts : []
  }

  public getLastReceipt(): StoredReceipt | null {
    const receipts = this.loadReceipts()
    return receipts.length > 0 ? receipts[receipts.length - 1] : null
  }

  public getReceiptById(id: string): StoredReceipt | null {
    const receipts = this.loadReceipts()
    return receipts.find(r => r.id === id) || null
  }

  public clearReceipts(): void {
    this.removeFromLocal('receipts')
  }

  // Data Export/Import (Enhanced functionality)
  public exportData(): string | null {
    try {
      const data = {
        cart: this.loadCart(),
        customer: this.loadCustomer(),
        settings: this.loadSettings(),
        heldSales: this.loadHeldSales(),
        receipts: this.loadReceipts(),
        exportedAt: new Date().toISOString(),
        version: '2.0'
      }
      
      return JSON.stringify(data, null, 2)
    } catch (error) {
      console.error('Failed to export data:', error)
      return null
    }
  }

  public importData(jsonData: string): { success: boolean; importedItems: Record<string, number>; errors: string[] } {
    const errors: string[] = []
    const importedItems: Record<string, number> = { cart: 0, customer: 0, settings: 0, heldSales: 0, receipts: 0 }
    
    try {
      const data = JSON.parse(jsonData)
      
      if (data.cart && Array.isArray(data.cart)) {
        this.saveCart(data.cart)
        importedItems.cart = data.cart.length
      }
      
      if (data.customer && typeof data.customer === 'object') {
        this.saveCustomer(data.customer as Customer)
        importedItems.customer = 1
      }
      
      if (data.settings && typeof data.settings === 'object') {
        this.saveSettings(data.settings as Partial<StoredSettings>)
        importedItems.settings = 1
      }
      
      if (data.heldSales && Array.isArray(data.heldSales)) {
        const heldSales = data.heldSales as HeldSale[]
        heldSales.forEach(sale => this.saveHeldSale(sale))
        importedItems.heldSales = heldSales.length
      }
      
      if (data.receipts && Array.isArray(data.receipts)) {
        const receipts = data.receipts as StoredReceipt[]
        receipts.forEach(receipt => this.saveReceipt(receipt))
        importedItems.receipts = receipts.length
      }

      return { success: true, importedItems, errors }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      errors.push(`Import failed: ${errorMessage}`)
      return { success: false, importedItems, errors }
    }
  }

  // Clear all data
  public clearAllData(): void {
    const keys = [
      'cart', 'current_customer', 'settings', 'held_sales', 
      'receipts', 'sync_queue'
    ]
    
    keys.forEach(key => this.removeFromLocal(key))
    this.syncQueue = []
  }

  // Get storage usage with breakdown
  public getStorageUsage(): StorageUsage {
    let used = 0
    const breakdown: Record<string, number> = {}
    
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.includes('hoor_pos_')) {
        try {
          const size = (localStorage.getItem(key) || '').length * 2 // UTF-16 encoding
          used += size
          breakdown[key] = size
        } catch {
          // Ignore errors
        }
      }
    }

    const total = 5 * 1024 * 1024 // 5MB typical localStorage limit
    const percentage = Math.min((used / total) * 100, 100)

    return { used, total, percentage, breakdown }
  }

  // Data integrity check
  public validateStoredData(): StorageValidationResult {
    const errors: Array<{ key: string; message: string; severity: 'warning' | 'error' }> = []
    
    // Validate cart data
    const cart = this.loadCart()
    if (Array.isArray(cart)) {
      cart.forEach((item, index) => {
        if (!item.id) {
          errors.push({ key: 'cart', message: `Cart item ${index} missing ID`, severity: 'error' })
        }
        if (!item.productId) {
          errors.push({ key: 'cart', message: `Cart item ${index} missing productId`, severity: 'error' })
        }
        if (typeof item.quantity !== 'number' || item.quantity <= 0) {
          errors.push({ key: 'cart', message: `Cart item ${index} has invalid quantity`, severity: 'warning' })
        }
      })
    }
    
    // Validate settings
    const settings = this.loadSettings()
    if (settings) {
      if (typeof settings.taxRate !== 'number' || settings.taxRate < 0 || settings.taxRate > 100) {
        errors.push({ key: 'settings', message: 'Invalid tax rate in settings', severity: 'error' })
      }
      if (typeof settings.soundEnabled !== 'boolean') {
        errors.push({ key: 'settings', message: 'Invalid soundEnabled setting', severity: 'warning' })
      }
    }
    
    // Validate held sales
    const heldSales = this.loadHeldSales()
    if (Array.isArray(heldSales)) {
      heldSales.forEach((sale, index) => {
        if (!sale.id) {
          errors.push({ key: 'held_sales', message: `Held sale ${index} missing ID`, severity: 'error' })
        }
        if (!sale.heldAt) {
          errors.push({ key: 'held_sales', message: `Held sale ${index} missing heldAt timestamp`, severity: 'warning' })
        }
      })
    }

    return {
      valid: errors.filter(e => e.severity === 'error').length === 0,
      errors
    }
  }

  // Check if storage is available
  public static isStorageAvailable(): { available: boolean; error?: string } {
    try {
      const testKey = '__storage_test__'
      localStorage.setItem(testKey, testKey)
      localStorage.removeItem(testKey)
      return { available: true }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.name : 'Unknown error'
      return { available: false, error: errorMessage }
    }
  }

  // Get all keys with hoor_pos prefix
  public getAllStorageKeys(): string[] {
    const keys: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.includes('hoor_pos_')) {
        keys.push(key)
      }
    }
    return keys
  }

  // Get data size for a specific key
  public getDataSize(key: string): number {
    const storageKey = EncryptionService.getStorageKey(key)
    const item = localStorage.getItem(storageKey)
    return item ? item.length * 2 : 0 // UTF-16 encoding
  }
}

export default OfflineManager
