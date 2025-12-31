import { create } from 'zustand'
import { persist, subscribeWithSelector } from 'zustand/middleware'
import { Cart, CartItem, Product, Customer, Payment, PaymentMethod, Transaction } from '@/types'
import { generateId, calculateCartTotals } from '@/utils'
import { useReceiptStore } from './receiptStore'
import { useBusinessStore } from './businessStore'

interface CartState {
  currentCart: Cart | null
  paymentMethods: PaymentMethod[]
  recentTransactions: Cart[]
  isProcessing: boolean
  error: string | null
  
  // Cart Actions
  addItem: (product: Product, quantity?: number, notes?: string) => void
  removeItem: (itemId: string) => void
  updateItemQuantity: (itemId: string, quantity: number) => void
  updateItemPrice: (itemId: string, price: number) => void
  updateItemDiscount: (itemId: string, discount: number) => void
  clearCart: () => void
  getCurrentCart: () => Cart | null
  
  // Customer Actions
  setCustomer: (customer: Customer | null) => void
  getCustomer: () => Customer | null
  
  // Payment Actions
  addPayment: (payment: Omit<Payment, 'id' | 'timestamp'>) => void
  removePayment: (paymentId: string) => void
  clearPayments: () => void
  processPayment: (paymentMethod: string, amount: number) => Promise<void>
  
  // Cart Completion
  completeSale: () => Promise<{ receiptId: string; transaction: Transaction }>
  cancelSale: () => void
  
  // Payment Methods
  addPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => void
  updatePaymentMethod: (id: string, updates: Partial<PaymentMethod>) => void
  removePaymentMethod: (id: string) => void
  
  // Receipt Actions
  generateReceipt: () => Promise<string> // returns receipt ID
  showReceiptPreview: () => void
  
  // Utils
  setProcessing: (processing: boolean) => void
  setError: (error: string | null) => void
  initializeDefaultPaymentMethods: () => void
}

export const useCartStore = create<CartState>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        currentCart: null,
        paymentMethods: [],
        recentTransactions: [],
        isProcessing: false,
        error: null,

        addItem: (product, quantity = 1, notes) => {
          const state = get()
          let cart = state.currentCart
          
          if (!cart) {
            cart = {
              id: generateId(),
              items: [],
              subtotal: 0,
              discount: 0,
              tax: 0,
              total: 0,
              status: 'active',
              createdAt: new Date(),
              updatedAt: new Date()
            }
          }
          
          // Check if item already exists in cart
          const existingItemIndex = cart.items.findIndex(item => item.productId === product.id)
          
          if (existingItemIndex >= 0) {
            // Update existing item
            const updatedItems = [...cart.items]
            updatedItems[existingItemIndex] = {
              ...updatedItems[existingItemIndex],
              quantity: updatedItems[existingItemIndex].quantity + quantity,
              total: (updatedItems[existingItemIndex].quantity + quantity) * updatedItems[existingItemIndex].unitPrice
            }
            cart.items = updatedItems
          } else {
            // Add new item
            const newItem: CartItem = {
              id: generateId(),
              productId: product.id,
              product,
              quantity,
              unitPrice: product.price,
              discount: 0,
              tax: 0,
              notes,
              total: product.price * quantity
            }
            cart.items.push(newItem)
          }
          
          // Recalculate totals
          const totals = calculateCartTotals(cart.items)
          const updatedCart = {
            ...cart,
            ...totals,
            updatedAt: new Date()
          }
          
          set({ currentCart: updatedCart })
        },

        removeItem: (itemId) => {
          const state = get()
          const cart = state.currentCart
          
          if (!cart) return
          
          const updatedItems = cart.items.filter(item => item.id !== itemId)
          const totals = calculateCartTotals(updatedItems)
          
          const updatedCart = {
            ...cart,
            items: updatedItems,
            ...totals,
            updatedAt: new Date()
          }
          
          set({ currentCart: updatedCart })
        },

        updateItemQuantity: (itemId, quantity) => {
          const state = get()
          const cart = state.currentCart
          
          if (!cart || quantity <= 0) return
          
          const updatedItems = cart.items.map(item =>
            item.id === itemId
              ? { ...item, quantity, total: quantity * item.unitPrice }
              : item
          )
          
          const totals = calculateCartTotals(updatedItems)
          
          const updatedCart = {
            ...cart,
            items: updatedItems,
            ...totals,
            updatedAt: new Date()
          }
          
          set({ currentCart: updatedCart })
        },

        updateItemPrice: (itemId, price) => {
          const state = get()
          const cart = state.currentCart
          
          if (!cart) return
          
          const updatedItems = cart.items.map(item =>
            item.id === itemId
              ? { ...item, unitPrice: price, total: item.quantity * price }
              : item
          )
          
          const totals = calculateCartTotals(updatedItems)
          
          const updatedCart = {
            ...cart,
            items: updatedItems,
            ...totals,
            updatedAt: new Date()
          }
          
          set({ currentCart: updatedCart })
        },

        updateItemDiscount: (itemId, discount) => {
          const state = get()
          const cart = state.currentCart
          
          if (!cart) return
          
          const updatedItems = cart.items.map(item =>
            item.id === itemId
              ? { ...item, discount: Math.max(0, Math.min(discount, item.total)) }
              : item
          )
          
          const totals = calculateCartTotals(updatedItems)
          
          const updatedCart = {
            ...cart,
            items: updatedItems,
            ...totals,
            updatedAt: new Date()
          }
          
          set({ currentCart: updatedCart })
        },

        clearCart: () => {
          set({ currentCart: null })
        },

        getCurrentCart: () => {
          return get().currentCart
        },

        setCustomer: (customer) => {
          const state = get()
          const cart = state.currentCart
          
          if (!cart) return
          
          const updatedCart = {
            ...cart,
            customer: customer || undefined,
            updatedAt: new Date()
          }
          
          set({ currentCart: updatedCart })
        },

        getCustomer: () => {
          const state = get()
          return state.currentCart?.customer || null
        },

        addPayment: (paymentData) => {
          const state = get()
          const cart = state.currentCart
          
          if (!cart || cart.status !== 'active') return
          
          const payment: Payment = {
            id: generateId(),
            ...paymentData,
            timestamp: new Date()
          }
          
          // For now, just store in cart. In a real app, this would be more complex
          set({ 
            currentCart: {
              ...cart,
              paymentMethod: payment.method,
              updatedAt: new Date()
            }
          })
        },

        removePayment: (/* paymentId */) => {
          // Implementation for removing specific payments
          // This would be more complex in a real split payment scenario
        },

        clearPayments: () => {
          const state = get()
          const cart = state.currentCart
          
          if (!cart) return
          
          set({
            currentCart: {
              ...cart,
              paymentMethod: undefined,
              updatedAt: new Date()
            }
          })
        },

        processPayment: async (paymentMethod, amount) => {
          set({ isProcessing: true, error: null })
          
          try {
            // Simulate payment processing
            await new Promise(resolve => setTimeout(resolve, 1000))
            
            // In a real app, this would integrate with payment processors
            const payment: Payment = {
              id: generateId(),
              method: {
                id: paymentMethod,
                name: paymentMethod,
                type: paymentMethod as any,
                isActive: true
              },
              amount,
              timestamp: new Date()
            }
            
            get().addPayment(payment)
          } catch (error) {
            set({ error: 'Payment processing failed' })
          } finally {
            set({ isProcessing: false })
          }
        },

        completeSale: async () => {
          const state = get()
          const cart = state.currentCart
          
          if (!cart || cart.items.length === 0) {
            throw new Error('Cart is empty')
          }
          
          set({ isProcessing: true })
          
          try {
            // Get business data
            const { currentBusiness } = useBusinessStore.getState()
            if (!currentBusiness) {
              throw new Error('No business data available')
            }

            // Create transaction object
            const transaction: Transaction = {
              id: generateId(),
              cartId: cart.id,
              businessId: currentBusiness.id,
              customerId: cart.customer?.id,
              items: cart.items,
              subtotal: cart.subtotal,
              discount: cart.discount,
              tax: cart.tax,
              total: cart.total,
              payments: [], // Add payment processing logic here
              change: 0, // Calculate from payments
              receiptNumber: `INV-${Date.now()}`,
              status: 'completed',
              cashier: 'Current User', // Get from auth store
              shift: 'MORNING', // Get from shift store
              createdAt: new Date(),
              updatedAt: new Date()
            }

            // Generate receipt using receipt store
            const receiptStore = useReceiptStore.getState()
            const receiptData = await receiptStore.generateReceipt(
              transaction,
              currentBusiness,
              cart.customer || undefined,
              cart.items
            )

            // Create completed transaction
            const completedTransaction = {
              ...cart,
              id: transaction.id,
              status: 'completed' as const,
              updatedAt: new Date()
            }
            
            // Add to recent transactions
            set((prevState) => ({
              recentTransactions: [completedTransaction, ...prevState.recentTransactions.slice(0, 9)], // Keep last 10
              currentCart: null,
              isProcessing: false
            }))
            
            return { 
              receiptId: receiptData.id,
              transaction
            }
          } catch (error) {
            set({ error: 'Failed to complete sale', isProcessing: false })
            throw error
          }
        },

        cancelSale: () => {
          set({ currentCart: null, error: null })
        },

        addPaymentMethod: (methodData) => {
          const newMethod: PaymentMethod = {
            id: generateId(),
            ...methodData
          }
          
          set((state) => ({
            paymentMethods: [...state.paymentMethods, newMethod]
          }))
        },

        updatePaymentMethod: (id, updates) => {
          set((state) => ({
            paymentMethods: state.paymentMethods.map(method =>
              method.id === id ? { ...method, ...updates } : method
            )
          }))
        },

        removePaymentMethod: (id) => {
          set((state) => ({
            paymentMethods: state.paymentMethods.filter(method => method.id !== id)
          }))
        },

        generateReceipt: async () => {
          const state = get()
          const cart = state.currentCart
          
          if (!cart || cart.items.length === 0) {
            throw new Error('Cart is empty')
          }

          try {
            // Get business data
            const { currentBusiness } = useBusinessStore.getState()
            if (!currentBusiness) {
              throw new Error('No business data available')
            }

            // Create a temporary transaction for receipt generation
            const transaction: Transaction = {
              id: generateId(),
              cartId: cart.id,
              businessId: currentBusiness.id,
              customerId: cart.customer?.id,
              items: cart.items,
              subtotal: cart.subtotal,
              discount: cart.discount,
              tax: cart.tax,
              total: cart.total,
              payments: [], // Add payment processing logic here
              change: 0,
              receiptNumber: `INV-${Date.now()}`,
              status: 'completed',
              cashier: 'Current User',
              shift: 'MORNING',
              createdAt: new Date(),
              updatedAt: new Date()
            }

            // Generate receipt using receipt store
            const receiptStore = useReceiptStore.getState()
            const receiptData = await receiptStore.generateReceipt(
              transaction,
              currentBusiness,
              cart.customer || undefined,
              cart.items
            )

            return receiptData.id
          } catch (error) {
            set({ error: 'Failed to generate receipt' })
            throw error
          }
        },

        showReceiptPreview: () => {
          const state = get()
          const cart = state.currentCart
          
          if (!cart || cart.items.length === 0) {
            throw new Error('Cart is empty')
          }

          // This will be handled by the UI component
          // The receipt preview modal will call generateReceipt internally
        },

        setProcessing: (processing) => set({ isProcessing: processing }),
        setError: (error) => set({ error }),

        initializeDefaultPaymentMethods: () => {
          const state = get()
          if (state.paymentMethods.length === 0) {
            const defaultMethods = [
              {
                id: 'cash',
                name: 'Cash',
                type: 'cash' as const,
                isActive: true,
                icon: 'Banknote'
              },
              {
                id: 'card',
                name: 'Card',
                type: 'card' as const,
                isActive: true,
                icon: 'CreditCard'
              },
              {
                id: 'bank_transfer',
                name: 'Bank Transfer',
                type: 'bank_transfer' as const,
                isActive: true,
                icon: 'Building2'
              },
              {
                id: 'credit',
                name: 'Credit',
                type: 'credit' as const,
                isActive: true,
                icon: 'Clock'
              }
            ]
            
            set({ paymentMethods: defaultMethods })
          }
        }
      }),
      {
        name: 'cart-store',
        partialize: (state) => ({
          currentCart: state.currentCart,
          paymentMethods: state.paymentMethods,
          recentTransactions: state.recentTransactions
        })
      }
    )
  )
)