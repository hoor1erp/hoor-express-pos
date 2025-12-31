import { create } from 'zustand'
import { persist, subscribeWithSelector } from 'zustand/middleware'
import { Product, Category } from '@/types'
import { generateId } from '@/utils'

interface ProductState {
  products: Product[]
  categories: Category[]
  selectedCategory: string | null
  searchQuery: string
  isLoading: boolean
  error: string | null
  
  // Actions
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateProduct: (id: string, updates: Partial<Product>) => void
  removeProduct: (id: string) => void
  getProductById: (id: string) => Product | undefined
  getProductByCode: (code: string) => Product | undefined
  getProductsByCategory: (categoryId: string) => Product[]
  searchProducts: (query: string) => Product[]
  addCategory: (category: Omit<Category, 'id'>) => void
  updateCategory: (id: string, updates: Partial<Category>) => void
  removeCategory: (id: string) => void
  setSelectedCategory: (categoryId: string | null) => void
  setSearchQuery: (query: string) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  initializeSampleData: () => void
}

export const useProductStore = create<ProductState>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        products: [],
        categories: [],
        selectedCategory: null,
        searchQuery: '',
        isLoading: false,
        error: null,

        addProduct: (productData) => {
          const newProduct: Product = {
            id: generateId(),
            ...productData,
            createdAt: new Date(),
            updatedAt: new Date(),
          }
          
          set((state) => ({
            products: [...state.products, newProduct]
          }))
        },

        updateProduct: (id, updates) => {
          set((state) => ({
            products: state.products.map(product =>
              product.id === id 
                ? { ...product, ...updates, updatedAt: new Date() }
                : product
            )
          }))
        },

        removeProduct: (id) => {
          set((state) => ({
            products: state.products.filter(product => product.id !== id)
          }))
        },

        getProductById: (id) => {
          const state = get()
          return state.products.find(product => product.id === id)
        },

        getProductByCode: (code) => {
          const state = get()
          return state.products.find(product => product.code === code)
        },

        getProductsByCategory: (categoryId) => {
          const state = get()
          return state.products.filter(product => product.category === categoryId)
        },

        searchProducts: (query) => {
          const state = get()
          const lowercaseQuery = query.toLowerCase()
          
          return state.products.filter(product =>
            product.name.toLowerCase().includes(lowercaseQuery) ||
            product.code.toLowerCase().includes(lowercaseQuery) ||
            product.description?.toLowerCase().includes(lowercaseQuery)
          )
        },

        addCategory: (categoryData) => {
          const newCategory: Category = {
            id: generateId(),
            ...categoryData,
          }
          
          set((state) => ({
            categories: [...state.categories, newCategory]
          }))
        },

        updateCategory: (id, updates) => {
          set((state) => ({
            categories: state.categories.map(category =>
              category.id === id ? { ...category, ...updates } : category
            )
          }))
        },

        removeCategory: (id) => {
          set((state) => ({
            categories: state.categories.filter(category => category.id !== id)
          }))
        },

        setSelectedCategory: (categoryId) => set({ selectedCategory: categoryId }),
        setSearchQuery: (query) => set({ searchQuery: query }),
        setLoading: (loading) => set({ isLoading: loading }),
        setError: (error) => set({ error }),

        initializeSampleData: () => {
          const state = get()
          if (state.products.length === 0) {
            // Sample categories
            const sampleCategories = [
              { id: '1', name: 'Beverages', description: 'Drinks and beverages', color: '#6D28D9', icon: 'Coffee', isActive: true },
              { id: '2', name: 'Snacks', description: 'Chips, nuts, and snacks', color: '#F97316', icon: 'Cookie', isActive: true },
              { id: '3', name: 'Electronics', description: 'Electronic items', color: '#16A34A', icon: 'Smartphone', isActive: true },
              { id: '4', name: 'Food', description: 'Food items', color: '#DC2626', icon: 'Utensils', isActive: true },
              { id: '5', name: 'Personal Care', description: 'Health and beauty', color: '#2563EB', icon: 'Sparkles', isActive: true }
            ]

            // Sample products
            const sampleProducts = [
              {
                id: '1',
                code: 'BEV001',
                name: 'Coca Cola 500ml',
                description: 'Classic Coca Cola drink',
                category: '1',
                price: 1.500,
                costPrice: 1.000,
                stock: 50,
                minStock: 10,
                unit: 'bottle',
                barcode: '1234567890123',
                isActive: true,
                isWeighable: false,
                createdAt: new Date(),
                updatedAt: new Date()
              },
              {
                id: '2',
                code: 'SNK001',
                name: 'Potato Chips Classic',
                description: 'Crispy potato chips',
                category: '2',
                price: 2.000,
                costPrice: 1.200,
                stock: 30,
                minStock: 5,
                unit: 'pack',
                barcode: '1234567890124',
                isActive: true,
                isWeighable: false,
                createdAt: new Date(),
                updatedAt: new Date()
              },
              {
                id: '3',
                code: 'ELE001',
                name: 'USB Cable 3m',
                description: 'High quality USB cable',
                category: '3',
                price: 5.000,
                costPrice: 3.000,
                stock: 25,
                minStock: 5,
                unit: 'piece',
                barcode: '1234567890125',
                isActive: true,
                isWeighable: false,
                createdAt: new Date(),
                updatedAt: new Date()
              },
              {
                id: '4',
                code: 'FOO001',
                name: 'Fresh Bread',
                description: 'Daily baked fresh bread',
                category: '4',
                price: 1.200,
                costPrice: 0.800,
                stock: 20,
                minStock: 3,
                unit: 'loaf',
                barcode: '1234567890126',
                isActive: true,
                isWeighable: false,
                createdAt: new Date(),
                updatedAt: new Date()
              },
              {
                id: '5',
                code: 'PER001',
                name: 'Shampoo 250ml',
                description: 'Moisturizing shampoo',
                category: '5',
                price: 8.500,
                costPrice: 6.000,
                stock: 15,
                minStock: 3,
                unit: 'bottle',
                barcode: '1234567890127',
                isActive: true,
                isWeighable: false,
                createdAt: new Date(),
                updatedAt: new Date()
              },
              // Weight-based products
              {
                id: '6',
                code: 'FR001',
                name: 'Fresh Apples',
                description: 'Crisp red apples per kg',
                category: '1',
                price: 2.500,
                costPrice: 1.500,
                stock: 100,
                minStock: 10,
                unit: 'kg',
                barcode: '1234567890128',
                isActive: true,
                isWeighable: true,
                pricePerKg: 2.500,
                sku: '0001',
                createdAt: new Date(),
                updatedAt: new Date()
              },
              {
                id: '7',
                code: 'FR002',
                name: 'Bananas',
                description: 'Fresh bananas per kg',
                category: '1',
                price: 1.800,
                costPrice: 1.200,
                stock: 80,
                minStock: 10,
                unit: 'kg',
                barcode: '1234567890129',
                isActive: true,
                isWeighable: true,
                pricePerKg: 1.800,
                sku: '0002',
                createdAt: new Date(),
                updatedAt: new Date()
              },
              {
                id: '8',
                code: 'VG001',
                name: 'Tomatoes',
                description: 'Fresh tomatoes per kg',
                category: '1',
                price: 3.200,
                costPrice: 2.000,
                stock: 60,
                minStock: 8,
                unit: 'kg',
                barcode: '1234567890130',
                isActive: true,
                isWeighable: true,
                pricePerKg: 3.200,
                sku: '1001',
                createdAt: new Date(),
                updatedAt: new Date()
              },
              {
                id: '9',
                code: 'VG002',
                name: 'Potatoes',
                description: 'Fresh potatoes per kg',
                category: '1',
                price: 1.500,
                costPrice: 0.900,
                stock: 120,
                minStock: 15,
                unit: 'kg',
                barcode: '1234567890131',
                isActive: true,
                isWeighable: true,
                pricePerKg: 1.500,
                sku: '1002',
                createdAt: new Date(),
                updatedAt: new Date()
              },
              {
                id: '10',
                code: 'MT001',
                name: 'Chicken Breast',
                description: 'Fresh chicken breast per kg',
                category: '1',
                price: 12.000,
                costPrice: 8.000,
                stock: 40,
                minStock: 5,
                unit: 'kg',
                barcode: '1234567890132',
                isActive: true,
                isWeighable: true,
                pricePerKg: 12.000,
                sku: '2001',
                createdAt: new Date(),
                updatedAt: new Date()
              }
            ]

            set({
              categories: sampleCategories,
              products: sampleProducts
            })
          }
        }
      }),
      {
        name: 'product-store',
        partialize: (state) => ({
          products: state.products,
          categories: state.categories,
          selectedCategory: state.selectedCategory
        })
      }
    )
  )
)