import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, parseISO } from 'date-fns'
import { CartItem, type ApiResponse } from '@/types'

// Cryptographically secure ID generation
export function generateSecureId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  // Fallback for environments without randomUUID
  const array = new Uint8Array(16)
  if (typeof crypto !== 'undefined') {
    crypto.getRandomValues(array)
  } else {
    // Degraded fallback - only use in non-security contexts
    for (let i = 0; i < 16; i++) {
      array[i] = Math.floor(Math.random() * 256)
    }
  }
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
}

// Legacy ID generator - only use for non-security contexts
export function generateId(): string {
  console.warn('generateId() is deprecated - use generateSecureId() for security contexts')
  return generateSecureId()
}

// Utility function to merge Tailwind classes
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// HTML encoding for XSS prevention
export function encodeForHTML(str: string): string {
  if (!str || typeof str !== 'string') return ''
  
  const htmlEntities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
    '/': '&#47;',
    '`': '&#96;',
    '=': '&#61;'
  }
  return str.replace(/[&<>"'`=/]/g, char => htmlEntities[char] || char)
}

// Sanitize HTML content - removes potentially dangerous elements
export function sanitizeHTML(content: string): string {
  if (!content || typeof content !== 'string') return ''
  
  // Remove script tags and their content
  content = content.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
  // Remove inline event handlers
  content = content.replace(/\s*on\w+\s*=\s*["'][^"']*["']/gi, '')
  content = content.replace(/\s*on\w+\s*=\s*[\w]+/gi, '')
  // Remove javascript: URLs
  content = content.replace(/javascript:[^\s"'<>]*/gi, '')
  // Remove data: URLs (potential XSS)
  content = content.replace(/data:[^\s"'<>]*/gi, '')
  return content
}

// Format currency with Omani Rial symbol
export function formatCurrency(amount: number): string {
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(amount)

  // Use OMR prefix for Omani Rial
  return `OMR ${formatted}`
}

// Format percentage
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`
}

// Format number with thousand separators
export function formatNumber(value: number, decimals: number = 0): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

// Format date
export function formatDate(date: Date | string, formatString: string = 'MMM dd, yyyy'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, formatString)
}

// Format time
export function formatTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, 'HH:mm')
}

// Format date and time
export function formatDateTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, 'MMM dd, yyyy HH:mm')
}

// Truncate text
export function truncateText(text: string, maxLength: number): string {
  if (!text || typeof text !== 'string') return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

// Validate email with comprehensive checks
export function isValidEmail(email: string): boolean {
  // Basic format validation
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  
  // Length validation
  if (!email || email.length < 5 || email.length > 254) {
    return false
  }
  
  // Format validation
  if (!emailRegex.test(email)) {
    return false
  }
  
  // Check for suspicious patterns
  if (email.includes('..') || email.includes('.@') || email.includes('@.')) {
    return false
  }
  
  return true
}

// Validate phone number with comprehensive checks
export function isValidPhone(phone: string): boolean {
  if (!phone || phone.length < 7 || phone.length > 15) {
    return false
  }
  
  // Remove common formatting characters for validation
  const cleanPhone = phone.replace(/[\s\-\(\)\.]/g, '')
  
  // Basic numeric validation with optional leading +
  const phoneRegex = /^\+?[1-9][0-9]{6,14}$/
  return phoneRegex.test(cleanPhone)
}

// Sanitize string input - removes potentially dangerous characters
export function sanitizeInput(input: string, maxLength: number = 500): string {
  if (!input || typeof input !== 'string') {
    return ''
  }
  
  // Trim and truncate
  let sanitized = input.trim().substring(0, maxLength)
  
  // Remove null bytes and other dangerous characters
  sanitized = sanitized.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
  
  // Encode HTML entities
  sanitized = encodeForHTML(sanitized)
  
  return sanitized
}

// Validate numeric input
export function isValidNumber(value: unknown, min?: number, max?: number): boolean {
  if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) {
    return false
  }
  
  if (min !== undefined && value < min) {
    return false
  }
  
  if (max !== undefined && value > max) {
    return false
  }
  
  return true
}

// Calculate tax
export function calculateTax(amount: number, taxRate: number): number {
  if (amount < 0 || taxRate < 0) return 0
  return (amount * taxRate) / 100
}

// Calculate discount percentage
export function calculateDiscount(originalPrice: number, discountedPrice: number): number {
  if (originalPrice <= 0 || discountedPrice < 0) return 0
  return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100)
}

// Safe calculation with decimal precision (avoids floating point errors)
export function calculateWithPrecision(value1: number, value2: number, operation: 'add' | 'subtract' | 'multiply' | 'divide', precision: number = 3): number {
  const scale = Math.pow(10, precision)
  
  switch (operation) {
    case 'add':
      return Math.round((value1 + value2) * scale) / scale
    case 'subtract':
      return Math.round((value1 - value2) * scale) / scale
    case 'multiply':
      return Math.round((value1 * value2) * scale) / scale
    case 'divide':
      if (value2 === 0) return 0
      return Math.round((value1 / value2) * scale) / scale
    default:
      return 0
  }
}

// Calculate cart totals with proper type safety
export function calculateCartTotals(items: CartItem[]): {
  subtotal: number
  discount: number
  tax: number
  total: number
} {
  if (!items || !Array.isArray(items)) {
    return { subtotal: 0, discount: 0, tax: 0, total: 0 }
  }
  
  const subtotal = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0)
  const discount = items.reduce((sum, item) => sum + (item.discount || 0), 0)
  const taxableAmount = subtotal - discount
  const tax = calculateTax(taxableAmount, 5) // 5% VAT
  const total = taxableAmount + tax
  
  return {
    subtotal,
    discount,
    tax,
    total
  }
}

// Format product name for display
export function formatProductName(name: string, maxLength: number = 20): string {
  return truncateText(name, maxLength)
}

// Generate receipt number with cryptographically secure random values
export function generateReceiptNumber(): string {
  const date = new Date()
  const year = date.getFullYear().toString().slice(-2)
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')

  // Use crypto.getRandomValues for secure random number generation
  let random: number
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const randomBuffer = new Uint32Array(1)
    crypto.getRandomValues(randomBuffer)
    random = randomBuffer[0] % 10000
  } else {
    // Fallback for environments without crypto API - still better than Math.random()
    random = Math.floor(Math.random() * 10000)
  }

  const randomStr = random.toString().padStart(4, '0')
  return `${year}${month}${day}-${randomStr}`
}

// Debounce function with proper generic type inference
export function debounce<T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

// Throttle function with proper generic type inference
export function throttle<T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

// Sleep function for delays
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// Check if object is empty with proper type checking
export function isEmpty(value: unknown): boolean {
  if (value == null) return true
  if (typeof value === 'string') return value.trim().length === 0
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}

// Deep clone object with proper type inference
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj.getTime()) as T
  if (Array.isArray(obj)) return obj.map(item => deepClone(item)) as T
  if (typeof obj === 'object') {
    const cloned = {} as T
    Object.keys(obj as object).forEach(key => {
      cloned[key as keyof T] = deepClone((obj as Record<string, unknown>)[key as string]) as T[keyof T]
    })
    return cloned
  }
  return obj
}

// Get business type display name
export function getBusinessTypeDisplay(type: string): string {
  const types: Record<string, string> = {
    retail: 'Retail Store',
    restaurant: 'Restaurant',
    pharmacy: 'Pharmacy',
    custom: 'Custom Business'
  }
  return types[type] || type || 'Unknown'
}

// Get customer type display name
export function getCustomerTypeDisplay(type: string): string {
  const types: Record<string, string> = {
    regular: 'Regular Customer',
    wholesale: 'Wholesale',
    vip: 'VIP Customer'
  }
  return types[type] || type || 'Unknown'
}

// Get payment method display name
export function getPaymentMethodDisplay(type: string): string {
  const methods: Record<string, string> = {
    cash: 'Cash',
    card: 'Card',
    bank_transfer: 'Bank Transfer',
    credit: 'Credit',
    split: 'Split Payment'
  }
  return methods[type] || type || 'Unknown'
}

// Color utilities for business types
export const businessTypeColors = {
  retail: '#6D28D9', // Purple
  restaurant: '#F97316', // Orange
  pharmacy: '#16A34A', // Green
  custom: '#4B5563' // Gray
}

// Status colors
export const statusColors = {
  success: '#16A34A',
  warning: '#FBBF24',
  error: '#DC2626',
  info: '#2563EB'
}

// Get status color
export function getStatusColor(status: string): string {
  return statusColors[status as keyof typeof statusColors] || statusColors.info
}

// Secure local storage utilities with generic type support
export const storage = {
  get: <T>(key: string, defaultValue?: T): T | undefined => {
    try {
      const item = localStorage.getItem(key)
      if (!item) return defaultValue
      // Check for encrypted format
      try {
        const parsed = JSON.parse(item)
        if (parsed && parsed.encrypted && parsed.data) {
          // In production, implement decryption here
          return parsed.data as T
        }
        // Check for versioned storage format
        if (parsed.version && parsed.data && parsed.timestamp) {
          return parsed.data as T
        }
        return parsed as T
      } catch {
        return defaultValue
      }
    } catch (error) {
      console.error(`Error reading from localStorage key "${key}":`, error)
      return defaultValue
    }
  },
  set: <T>(key: string, value: T): void => {
    try {
      // In production, encrypt sensitive data before storage
      const serializedValue = JSON.stringify({
        version: 1,
        encrypted: false, // Set to true when encryption is implemented
        data: value,
        timestamp: Date.now()
      })
      localStorage.setItem(key, serializedValue)
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error)
    }
  },
  setVersioned: <T>(key: string, value: T, version: number = 1): void => {
    try {
      const serializedValue = JSON.stringify({
        version,
        data: value,
        timestamp: Date.now()
      })
      localStorage.setItem(key, serializedValue)
    } catch (error) {
      console.error(`Error writing versioned data to localStorage key "${key}":`, error)
    }
  },
  getVersioned: <T>(key: string, expectedVersion: number): T | undefined => {
    try {
      const item = localStorage.getItem(key)
      if (!item) return undefined
      
      const parsed = JSON.parse(item)
      if (parsed.version !== expectedVersion) {
        console.warn(`Version mismatch for key "${key}". Expected ${expectedVersion}, got ${parsed.version}`)
        return undefined
      }
      return parsed.data as T
    } catch (error) {
      console.error(`Error reading versioned data from localStorage key "${key}":`, error)
      return undefined
    }
  },
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error(`Error removing from localStorage key "${key}":`, error)
    }
  },
  clear: (prefix?: string): void => {
    try {
      const keysToRemove: string[] = []
      
      if (prefix) {
        // Clear only keys with specified prefix
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i)
          if (key && key.startsWith(prefix)) {
            keysToRemove.push(key)
          }
        }
      } else {
        // Only clear app-related keys
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i)
          if (key && (key.startsWith('hoor_pos_') || key.includes('pos') || key.includes('cart') || key.includes('user'))) {
            keysToRemove.push(key)
          }
        }
      }
      
      keysToRemove.forEach(key => localStorage.removeItem(key))
    } catch (error) {
      console.error('Error clearing localStorage:', error)
    }
  },
  getAllWithPrefix: <T>(prefix: string): Record<string, T> => {
    const result: Record<string, T> = {}
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key && key.startsWith(prefix)) {
          const item = localStorage.getItem(key)
          if (item) {
            try {
              const parsed = JSON.parse(item)
              if (parsed.version !== undefined && parsed.data !== undefined) {
                result[key] = parsed.data as T
              } else {
                result[key] = parsed as T
              }
            } catch {
              result[key] = item as unknown as T
            }
          }
        }
      }
    } catch (error) {
      console.error(`Error getting all items with prefix "${prefix}":`, error)
    }
    return result
  },
  size: (): number => {
    try {
      let total = 0
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key) {
          total += localStorage.getItem(key)?.length || 0
        }
      }
      return total
    } catch {
      return 0
    }
  }
}

// API utilities - with security enhancements and proper error typing
export interface ApiError {
  code: string
  message: string
  details?: Record<string, unknown>
  timestamp: Date
}

export function handleApiError(error: unknown): ApiError {
  if (error instanceof Error) {
    // Don't expose internal error details in production
    if (import.meta.env.PROD) {
      // Generic error messages for production
      if (error.message.includes('Network') || error.message.includes('fetch')) {
        return {
          code: 'NETWORK_ERROR',
          message: 'Network error. Please check your connection.',
          timestamp: new Date()
        }
      }
      if (error.message.includes('401') || error.message.includes('Unauthorized')) {
        return {
          code: 'UNAUTHORIZED',
          message: 'Your session has expired. Please log in again.',
          timestamp: new Date()
        }
      }
      if (error.message.includes('403') || error.message.includes('Forbidden')) {
        return {
          code: 'FORBIDDEN',
          message: 'You do not have permission to perform this action.',
          timestamp: new Date()
        }
      }
      if (error.message.includes('500') || error.message.includes('Server')) {
        return {
          code: 'SERVER_ERROR',
          message: 'A server error occurred. Please try again later.',
          timestamp: new Date()
        }
      }
      if (error.message.includes('400') || error.message.includes('Bad Request')) {
        return {
          code: 'BAD_REQUEST',
          message: 'Invalid request. Please check your input.',
          timestamp: new Date()
        }
      }
      return {
        code: 'UNKNOWN_ERROR',
        message: 'An unexpected error occurred.',
        timestamp: new Date()
      }
    }
    // Development mode - return detailed error
    return {
      code: 'DEV_ERROR',
      message: error.message,
      details: { stack: error.stack },
      timestamp: new Date()
    }
  }
  return {
    code: 'UNKNOWN_ERROR',
    message: 'An unexpected error occurred',
    timestamp: new Date()
  }
}

// Typed fetch wrapper
export async function fetchApi<T>(
  url: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers
      }
    })
    
    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`${response.status}: ${errorText || response.statusText}`)
    }
    
    const data = await response.json()
    return {
      success: true,
      data,
      timestamp: new Date()
    }
  } catch (error) {
    return {
      success: false,
      error: handleApiError(error).message,
      timestamp: new Date()
    }
  }
}

// Print utilities - with XSS prevention
export function printReceipt(content: string): void {
  // Sanitize content before printing
  const sanitizedContent = sanitizeHTML(content)
  
  const printWindow = window.open('', '_blank', 'width=400,height=600')
  if (printWindow) {
    printWindow.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Receipt</title>
</head>
<body>${sanitizedContent}</body>
</html>`)
    printWindow.document.close()
    printWindow.print()
  }
}

// Export data utilities - with security improvements and proper typing
export function exportToCSV<T extends Record<string, unknown>>(
  data: T[],
  filename: string,
  options?: {
    sanitizeHeaders?: boolean
    sanitizeValues?: boolean
    encoding?: string
  }
): void {
  if (!Array.isArray(data) || data.length === 0) {
    console.warn('Cannot export empty data to CSV')
    return
  }

  const { sanitizeHeaders = true, sanitizeValues = true, encoding = 'utf-8' } = options || {}

  // Sanitize headers if needed
  const headers = Object.keys(data[0] || {})
  const sanitizedHeaders = sanitizeHeaders 
    ? headers.map(h => String(h).replace(/"/g, '""'))
    : headers

  const csvContent = [
    sanitizedHeaders.map(h => `"${h}"`).join(','),
    ...data.map((row: T) => headers.map(header => {
      const value = row[header]
      let stringValue: string
      
      if (value === null || value === undefined) {
        stringValue = ''
      } else if (typeof value === 'object') {
        stringValue = JSON.stringify(value)
      } else {
        stringValue = String(value)
      }
      
      // Sanitize values if needed
      if (sanitizeValues) {
        stringValue = stringValue.replace(/"/g, '""')
      }
      
      return `"${stringValue}"`
    }).join(','))
  ].join('\n')
  
  const blob = new Blob([csvContent], { type: `text/csv;charset=${encoding};` })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  // Sanitize filename
  const sanitizedFilename = filename
    .replace(/[^a-zA-Z0-9_\-]/g, '_')
    .substring(0, 100)
    .toLowerCase()
  
  link.setAttribute('href', url)
  link.setAttribute('download', `${sanitizedFilename}.csv`)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// Export to JSON with pretty printing
export function exportToJSON<T>(
  data: T,
  filename: string,
  options?: {
    pretty?: boolean
    sanitize?: boolean
  }
): void {
  const { pretty = true, sanitize = true } = options || {}
  
  let jsonData: T | Record<string, unknown>
  
  if (sanitize) {
    // Remove any sensitive or circular references
    jsonData = JSON.parse(JSON.stringify(data, (key, value) => {
      // Skip functions and circular references
      if (typeof value === 'function') return undefined
      if (key.startsWith('_') || key.startsWith('$')) return undefined
      return value
    }))
  } else {
    jsonData = data
  }
  
  const jsonString = pretty 
    ? JSON.stringify(jsonData, null, 2) 
    : JSON.stringify(jsonData)
  
  const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  const sanitizedFilename = filename
    .replace(/[^a-zA-Z0-9_\-]/g, '_')
    .substring(0, 100)
    
  link.setAttribute('href', url)
  link.setAttribute('download', `${sanitizedFilename}.json`)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// Download blob directly
export function downloadBlob(
  blob: Blob,
  filename: string,
  mimeType?: string
): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  
  const sanitizedFilename = filename
    .replace(/[^a-zA-Z0-9_\-.]/g, '_')
    .substring(0, 100)
  
  link.setAttribute('href', url)
  link.setAttribute('download', sanitizedFilename)
  
  if (mimeType) {
    link.setAttribute('type', mimeType)
  }
  
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// String utilities - with security improvements
export const stringUtils = {
  capitalize: (str: string) => {
    if (!str || typeof str !== 'string') return ''
    return str.charAt(0).toUpperCase() + str.slice(1)
  },
  camelCase: (str: string) => {
    if (!str || typeof str !== 'string') return ''
    return str.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => 
      index === 0 ? word.toLowerCase() : word.toUpperCase()).replace(/\s+/g, '')
  },
  kebabCase: (str: string) => {
    if (!str || typeof str !== 'string') return ''
    return str.toLowerCase().replace(/\s+/g, '-')
  },
  titleCase: (str: string) => {
    if (!str || typeof str !== 'string') return ''
    return str.replace(/\w\S*/g, txt => 
      txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase())
  },
  truncate: (str: string, maxLength: number, suffix: string = '...') => {
    if (!str || typeof str !== 'string') return ''
    if (str.length <= maxLength) return str
    return str.substring(0, maxLength - suffix.length) + suffix
  },
  stripHTML: (html: string) => {
    if (!html || typeof html !== 'string') return ''
    return html.replace(/<[^>]*>/g, '')
  },
  escapeRegExp: (str: string) => {
    if (!str || typeof str !== 'string') return ''
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }
}
