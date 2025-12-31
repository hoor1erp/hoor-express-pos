import { useEffect, useState, useMemo } from 'react'
import { useBusinessStore, useProductStore, useCartStore, useCustomerStore, usePluginStore, useUserStore } from '@/stores'
import { generateSecureId } from '@/utils'

// Hook to initialize all stores with sample data
export function useInitializeApp() {
  const [isInitialized, setIsInitialized] = useState(false)
  const { initializeDefaultBusiness } = useBusinessStore()
  const { initializeSampleData: initProducts } = useProductStore()
  const { initializeSampleData: initCustomers } = useCustomerStore()
  const { initializeDefaultPaymentMethods } = useCartStore()
  const { initializeSamplePlugins } = usePluginStore()
  const { initializeDemoUsers } = useUserStore()

  useEffect(() => {
    if (!isInitialized) {
      initializeDefaultBusiness()
      initProducts()
      initCustomers()
      initializeDefaultPaymentMethods()
      initializeSamplePlugins()
      initializeDemoUsers()
      setIsInitialized(true)
    }
  }, [isInitialized, initializeDefaultBusiness, initProducts, initCustomers, initializeDefaultPaymentMethods, initializeSamplePlugins, initializeDemoUsers])

  return isInitialized
}

// Hook for real-time cart updates
export function useCart() {
  const cart = useCartStore((state) => state.currentCart)
  const addItem = useCartStore((state) => state.addItem)
  const removeItem = useCartStore((state) => state.removeItem)
  const updateItemQuantity = useCartStore((state) => state.updateItemQuantity)
  const clearCart = useCartStore((state) => state.clearCart)
  const completeSale = useCartStore((state) => state.completeSale)
  const isProcessing = useCartStore((state) => state.isProcessing)

  return {
    cart,
    addItem,
    removeItem,
    updateItemQuantity,
    clearCart,
    completeSale,
    isProcessing,
    isEmpty: !cart || cart.items.length === 0,
    itemCount: cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0,
    total: cart?.total || 0
  }
}

// Hook for products and categories
export function useProducts() {
  const products = useProductStore((state) => state.products)
  const categories = useProductStore((state) => state.categories)
  const selectedCategory = useProductStore((state) => state.selectedCategory)
  const searchQuery = useProductStore((state) => state.searchQuery)
  const setSelectedCategory = useProductStore((state) => state.setSelectedCategory)
  const setSearchQuery = useProductStore((state) => state.setSearchQuery)

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      const matchesSearch = !searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.code.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesCategory && matchesSearch && product.isActive
    })
  }, [products, selectedCategory, searchQuery])

  const categoryProductCount = useMemo(() => {
    return categories.map(category => ({
      ...category,
      productCount: products.filter(p => p.category === category.id && p.isActive).length
    }))
  }, [categories, products])

  return {
    products: filteredProducts,
    categories: categoryProductCount,
    selectedCategory,
    searchQuery,
    setSelectedCategory,
    setSearchQuery,
    totalProducts: filteredProducts.length
  }
}

// Hook for authentication
export function useAuth() {
  const currentUser = useUserStore((state) => state.currentUser)
  const isAuthenticated = useUserStore((state) => state.isAuthenticated)
  const login = useUserStore((state) => state.login)
  const logout = useUserStore((state) => state.logout)
  const hasPermission = useUserStore((state) => state.hasPermission)
  const hasRole = useUserStore((state) => state.hasRole)

  return {
    currentUser,
    isAuthenticated,
    login,
    logout,
    hasPermission,
    hasRole,
    isAdmin: hasRole('admin'),
    isManager: hasRole('manager'),
    isCashier: hasRole('cashier')
  }
}

// Hook for customer management
export function useCustomers() {
  const customers = useCustomerStore((state) => state.customers)
  const currentCustomer = useCustomerStore((state) => state.currentCustomer)
  const setCurrentCustomer = useCustomerStore((state) => state.setCurrentCustomer)
  const searchCustomers = useCustomerStore((state) => state.searchCustomers)
  const addCustomer = useCustomerStore((state) => state.addCustomer)
  const initializeSampleData = useCustomerStore((state) => state.initializeSampleData)

  return {
    customers,
    currentCustomer,
    setCurrentCustomer,
    searchCustomers,
    addCustomer,
    initializeSampleData,
    customerCount: customers.length
  }
}

// Hook for business management
export function useBusiness() {
  const currentBusiness = useBusinessStore((state) => state.currentBusiness)
  const businesses = useBusinessStore((state) => state.businesses)
  const setCurrentBusiness = useBusinessStore((state) => state.setCurrentBusiness)

  return {
    currentBusiness,
    businesses,
    setCurrentBusiness,
    isMultiBusiness: businesses.length > 1
  }
}

// Hook for plugin management
export function usePlugins() {
  const installedPlugins = usePluginStore((state) => state.installedPlugins)
  const activePlugins = usePluginStore((state) => state.activePlugins)
  const activatePlugin = usePluginStore((state) => state.activatePlugin)
  const deactivatePlugin = usePluginStore((state) => state.deactivatePlugin)

  const plugins = installedPlugins.map(plugin => ({
    ...plugin,
    isActive: activePlugins.includes(plugin.id)
  }))

  return {
    plugins,
    installedPlugins,
    activePlugins,
    activatePlugin,
    deactivatePlugin,
    activePluginCount: activePlugins.length,
    totalPluginCount: installedPlugins.length
  }
}

// Hook for notifications (simple implementation)
export function useNotifications() {
  const [notifications, setNotifications] = useState<Array<{
    id: string
    message: string
    type: 'success' | 'error' | 'warning' | 'info'
    timestamp: Date
  }>>([])

  const showNotification = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
    const id = generateSecureId();
    const notification = {
      id,
      message,
      type,
      timestamp: new Date()
    }
    
    setNotifications(prev => [...prev, notification])
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 5000)
  }

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  return {
    notifications,
    showNotification,
    removeNotification,
    success: (message: string) => showNotification(message, 'success'),
    error: (message: string) => showNotification(message, 'error'),
    warning: (message: string) => showNotification(message, 'warning'),
    info: (message: string) => showNotification(message, 'info')
  }
}

// Hook for local storage with state synchronization
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }

  return [storedValue, setValue] as const
}

// Hook for debounced values
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

// Hook for window size
export function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0
  })

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return windowSize
}

// Hook for media queries
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(false)

  useEffect(() => {
    const media = window.matchMedia(query)
    
    // Set initial value
    setMatches(media.matches)
    
    // Create listener
    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches)
    }
    
    // Add listener
    media.addEventListener('change', listener)
    
    // Cleanup
    return () => media.removeEventListener('change', listener)
  }, [query])

  return matches
}

// Hook for click outside detection
export function useClickOutside<T extends HTMLElement>(callback: () => void) {
  const ref = useState<React.RefObject<T>>({ current: null })[0]

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [ref, callback])

  return ref
}