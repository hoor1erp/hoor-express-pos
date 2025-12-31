import { create } from 'zustand'
import { persist, subscribeWithSelector } from 'zustand/middleware'
import { Business } from '@/types'
import { generateId } from '@/utils'

interface BusinessState {
  currentBusiness: Business | null
  businesses: Business[]
  isLoading: boolean
  error: string | null
  
  // Actions
  setCurrentBusiness: (business: Business) => void
  addBusiness: (business: Omit<Business, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateBusiness: (id: string, updates: Partial<Business>) => void
  removeBusiness: (id: string) => void
  getBusinessById: (id: string) => Business | undefined
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  initializeDefaultBusiness: () => void
}

export const useBusinessStore = create<BusinessState>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        currentBusiness: null,
        businesses: [],
        isLoading: false,
        error: null,

        setCurrentBusiness: (business) => {
          set({ currentBusiness: business })
        },

        addBusiness: (businessData) => {
          const newBusiness: Business = {
            id: generateId(),
            ...businessData,
            createdAt: new Date(),
            updatedAt: new Date(),
          }
          
          set((state) => ({
            businesses: [...state.businesses, newBusiness],
            currentBusiness: newBusiness
          }))
        },

        updateBusiness: (id, updates) => {
          set((state) => ({
            businesses: state.businesses.map(business =>
              business.id === id 
                ? { ...business, ...updates, updatedAt: new Date() }
                : business
            ),
            currentBusiness: state.currentBusiness?.id === id
              ? { ...state.currentBusiness, ...updates, updatedAt: new Date() }
              : state.currentBusiness
          }))
        },

        removeBusiness: (id) => {
          set((state) => ({
            businesses: state.businesses.filter(business => business.id !== id),
            currentBusiness: state.currentBusiness?.id === id ? null : state.currentBusiness
          }))
        },

        getBusinessById: (id) => {
          const state = get()
          return state.businesses.find(business => business.id === id)
        },

        setLoading: (loading) => set({ isLoading: loading }),
        setError: (error) => set({ error }),

        initializeDefaultBusiness: () => {
          const state = get()
          if (state.businesses.length === 0) {
            const defaultBusiness: Business = {
              id: generateId(),
              name: 'MAHRA HOOR HYPERMARKET',
              type: 'retail',
              settings: {
                currency: 'OMR',
                taxRate: 5,
                address: 'Muscat, Oman',
                phone: '+968 12345678',
                email: 'info@mahrahoor.com',
                receiptFooter: 'Thank you for shopping with us!',
                enableCustomerTracking: true,
                enableLoyalty: true,
                customFields: {}
              },
              createdAt: new Date(),
              updatedAt: new Date()
            }
            
            set({
              businesses: [defaultBusiness],
              currentBusiness: defaultBusiness
            })
          }
        }
      }),
      {
        name: 'business-store',
        partialize: (state) => ({
          currentBusiness: state.currentBusiness,
          businesses: state.businesses
        })
      }
    )
  )
)