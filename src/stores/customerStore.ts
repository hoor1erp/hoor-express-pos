import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';
import { Customer } from '@/types';
import { generateId } from '@/utils';

interface CustomerState {
  customers: Customer[];
  currentCustomer: Customer | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  removeCustomer: (id: string) => void;
  getCustomerById: (id: string) => Customer | undefined;
  getCustomerByPhone: (phone: string) => Customer | undefined;
  searchCustomers: (query: string) => Customer[];
  setCurrentCustomer: (customer: Customer | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  initializeSampleData: () => void;
}

export const useCustomerStore = create<CustomerState>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        customers: [],
        currentCustomer: null,
        isLoading: false,
        error: null,

        addCustomer: (customerData) => {
          const newCustomer: Customer = {
            id: generateId(),
            ...customerData,
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          
          set((state) => ({
            customers: [...state.customers, newCustomer]
          }));
        },

        updateCustomer: (id, updates) => {
          set((state) => ({
            customers: state.customers.map(customer =>
              customer.id === id 
                ? { ...customer, ...updates, updatedAt: new Date() }
                : customer
            )
          }));
        },

        removeCustomer: (id) => {
          set((state) => ({
            customers: state.customers.filter(customer => customer.id !== id),
            currentCustomer: state.currentCustomer?.id === id ? null : state.currentCustomer
          }));
        },

        getCustomerById: (id) => {
          const state = get();
          return state.customers.find(customer => customer.id === id);
        },

        getCustomerByPhone: (phone) => {
          const state = get();
          return state.customers.find(customer => customer.phone === phone);
        },

        searchCustomers: (query) => {
          const state = get();
          const lowercaseQuery = query.toLowerCase();
          
          return state.customers.filter(customer =>
            customer.name.toLowerCase().includes(lowercaseQuery) ||
            customer.phone?.includes(query) ||
            customer.email?.toLowerCase().includes(lowercaseQuery)
          );
        },

        setCurrentCustomer: (customer) => set({ currentCustomer: customer }),
        
        setLoading: (loading) => set({ isLoading: loading }),
        
        setError: (error) => set({ error }),

        initializeSampleData: () => {
          const state = get();
          if (state.customers.length === 0) {
            const sampleCustomers: Customer[] = [
              {
                id: 'cust-1',
                name: 'Ahmed Al-Rawahi',
                email: 'ahmed@email.com',
                phone: '+968 9123 4567',
                address: 'Muscat, Oman',
                customerType: 'regular',
                creditLimit: 100,
                balance: 0,
                totalPurchases: 250,
                loyaltyPoints: 150,
                notes: 'Regular customer',
                createdAt: new Date('2024-01-15'),
                updatedAt: new Date('2024-06-20')
              },
              {
                id: 'cust-2',
                name: 'Khalid Al-Mahmudi',
                email: 'khalid@email.com',
                phone: '+968 9234 5678',
                address: 'Seeb, Oman',
                customerType: 'vip',
                creditLimit: 200,
                balance: 15.500,
                totalPurchases: 580,
                loyaltyPoints: 320,
                notes: 'VIP customer',
                createdAt: new Date('2024-02-10'),
                updatedAt: new Date('2024-06-18')
              },
              {
                id: 'cust-3',
                name: 'Sara Al-Hinai',
                email: 'sara@email.com',
                phone: '+968 9345 6789',
                address: 'Ruwi, Oman',
                customerType: 'regular',
                creditLimit: 150,
                balance: 0,
                totalPurchases: 180,
                loyaltyPoints: 90,
                notes: '',
                createdAt: new Date('2024-03-05'),
                updatedAt: new Date('2024-05-15')
              },
              {
                id: 'cust-4',
                name: 'Mohammed Al-Barwani',
                email: 'mohammed@email.com',
                phone: '+968 9456 7890',
                address: 'Salalah, Oman',
                customerType: 'wholesale',
                creditLimit: 500,
                balance: 45.000,
                totalPurchases: 1200,
                loyaltyPoints: 650,
                notes: 'Business account',
                createdAt: new Date('2024-01-20'),
                updatedAt: new Date('2024-06-22')
              },
              {
                id: 'cust-5',
                name: 'Fatima Al-Siyabi',
                email: 'fatima@email.com',
                phone: '+968 9567 8901',
                address: 'Nizwa, Oman',
                customerType: 'regular',
                creditLimit: 100,
                balance: 0,
                totalPurchases: 95,
                loyaltyPoints: 45,
                notes: 'New customer',
                createdAt: new Date('2024-05-01'),
                updatedAt: new Date('2024-06-10')
              }
            ];

            set({ customers: sampleCustomers });
          }
        }
      }),
      {
        name: 'customer-store',
        partialize: (state) => ({
          customers: state.customers,
          currentCustomer: state.currentCustomer
        })
      }
    )
  )
);
