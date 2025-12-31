import { create } from 'zustand'
import { persist, subscribeWithSelector } from 'zustand/middleware'
import { User, Permission, UserRegistrationData } from '@/types'

// NOTE: In production, authentication must be handled by a secure backend API.
// This store provides the frontend interface for authentication state management.
// All credential validation must occur server-side with proper password hashing.

interface UserState {
  currentUser: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  sessionExpiry: Date | null
  
  // Authentication
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (userData: UserRegistrationData) => Promise<void>
  
  // User Management
  updateProfile: (updates: Partial<User>) => void
  updatePermissions: (permissions: Permission[]) => void
  switchBusiness: (businessId: string) => void
  
  // Session Management
  refreshSession: () => void
  checkSessionExpiry: () => boolean
  extendSession: () => void
  
  // Utilities
  hasPermission: (permission: string) => boolean
  hasRole: (role: User['role']) => boolean
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  
  // Demo data
  initializeDemoUsers: () => void
}

// Default permissions for different roles
const getDefaultPermissions = (role: User['role']): Permission[] => {
  const allPermissions: Permission[] = [
    { id: '1', name: 'view_dashboard', description: 'View dashboard', resource: 'dashboard', actions: ['read'] },
    { id: '2', name: 'manage_products', description: 'Manage products', resource: 'products', actions: ['read', 'write', 'delete'] },
    { id: '3', name: 'manage_inventory', description: 'Manage inventory', resource: 'inventory', actions: ['read', 'write'] },
    { id: '4', name: 'process_sales', description: 'Process sales', resource: 'sales', actions: ['read', 'write'] },
    { id: '5', name: 'manage_customers', description: 'Manage customers', resource: 'customers', actions: ['read', 'write', 'delete'] },
    { id: '6', name: 'view_reports', description: 'View reports', resource: 'reports', actions: ['read'] },
    { id: '7', name: 'manage_plugins', description: 'Manage plugins', resource: 'plugins', actions: ['read', 'write'] },
    { id: '8', name: 'admin_settings', description: 'Admin settings', resource: 'settings', actions: ['read', 'write'] },
    { id: '9', name: 'manage_users', description: 'Manage users', resource: 'users', actions: ['read', 'write', 'delete'] },
    { id: '10', name: 'refund_transactions', description: 'Refund transactions', resource: 'sales', actions: ['refund'] }
  ]

  switch (role) {
    case 'admin':
      return allPermissions
    case 'manager':
      return allPermissions.filter(p => 
        !['admin_settings', 'manage_users'].includes(p.name)
      )
    case 'cashier':
      return allPermissions.filter(p => 
        ['view_dashboard', 'manage_products', 'process_sales', 'manage_customers', 'refund_transactions'].includes(p.name)
      )
    default:
      return []
  }
}

// Rate limiting for login attempts
interface LoginAttempt {
  email: string
  attempts: number
  lastAttempt: number
}

const loginAttempts = new Map<string, LoginAttempt>()
const MAX_LOGIN_ATTEMPTS = 5
const LOCKOUT_DURATION = 15 * 60 * 1000 // 15 minutes

const isLockedOut = (email: string): boolean => {
  const attempt = loginAttempts.get(email)
  if (!attempt) return false
  
  if (attempt.attempts >= MAX_LOGIN_ATTEMPTS) {
    const timeSinceLastAttempt = Date.now() - attempt.lastAttempt
    if (timeSinceLastAttempt < LOCKOUT_DURATION) {
      return true
    }
    // Reset after lockout period
    loginAttempts.set(email, { ...attempt, attempts: 0 })
  }
  return false
}

const recordFailedAttempt = (email: string): void => {
  const existing = loginAttempts.get(email)
  if (existing) {
    loginAttempts.set(email, {
      ...existing,
      attempts: existing.attempts + 1,
      lastAttempt: Date.now()
    })
  } else {
    loginAttempts.set(email, {
      email,
      attempts: 1,
      lastAttempt: Date.now()
    })
  }
}

const resetLoginAttempts = (email: string): void => {
  loginAttempts.delete(email)
}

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
    for (let i = 0; i < 16; i++) {
      array[i] = Math.floor(Math.random() * 256)
    }
  }
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
}

export const useUserStore = create<UserState>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        currentUser: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
        sessionExpiry: null,

        login: async (email, password) => {
          set({ isLoading: true, error: null })
          
          // Input sanitization
          const sanitizedEmail = email.trim().toLowerCase()
          
          // Check for lockout
          if (isLockedOut(sanitizedEmail)) {
            const attempt = loginAttempts.get(sanitizedEmail)
            const remainingTime = Math.ceil((LOCKOUT_DURATION - (Date.now() - attempt!.lastAttempt)) / 60000)
            set({ error: `Account locked. Try again in ${remainingTime} minutes.`, isLoading: false })
            throw new Error('Account temporarily locked due to too many failed attempts')
          }
          
          // Validate input format
          if (!sanitizedEmail || sanitizedEmail.length > 254) {
            set({ error: 'Invalid email address', isLoading: false })
            throw new Error('Invalid email address')
          }
          
          if (!password || password.length < 1 || password.length > 128) {
            set({ error: 'Invalid credentials', isLoading: false })
            throw new Error('Invalid credentials')
          }
          
          try {
            // Simulate secure API call with timeout
            const controller = new AbortController()
            const timeoutId = setTimeout(() => controller.abort(), 30000)
            
            try {
              // In production, this would call a secure backend API
              // const response = await fetch('/api/auth/login', {
              //   method: 'POST',
              //   headers: { 'Content-Type': 'application/json' },
              //   body: JSON.stringify({ email: sanitizedEmail, password }),
              //   signal: controller.signal
              // })
              
              // Simulate API call
              await new Promise(resolve => setTimeout(resolve, 1000))
              
              clearTimeout(timeoutId)
              
              // Demo mode: Accept any non-empty credentials for demonstration
              // In production, this MUST be replaced with actual API authentication
              if (password.length >= 4) {
                // Create user object from email
                const role = sanitizedEmail.includes('admin') ? 'admin' : 
                            sanitizedEmail.includes('manager') ? 'manager' : 'cashier'
                
                const user = {
                  id: generateSecureId(),
                  firstName: sanitizedEmail.split('@')[0] || 'User',
                  lastName: 'User',
                  name: `${sanitizedEmail.split('@')[0]} User`,
                  email: sanitizedEmail,
                  role: role as 'admin' | 'manager' | 'cashier',
                  permissions: getDefaultPermissions(role as 'admin' | 'manager' | 'cashier'),
                  avatar: '',
                  businessIds: ['1'],
                  isActive: true,
                  lastLogin: new Date(),
                  createdAt: new Date(),
                  updatedAt: new Date()
                }
                
                const sessionExpiry = new Date(Date.now() + 8 * 60 * 60 * 1000) // 8 hours
                
                resetLoginAttempts(sanitizedEmail)
                
                set({
                  currentUser: user,
                  isAuthenticated: true,
                  sessionExpiry,
                  isLoading: false
                })
              } else {
                recordFailedAttempt(sanitizedEmail)
                throw new Error('Invalid email or password')
              }
            } catch (error) {
              clearTimeout(timeoutId)
              throw error
            }
          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Login failed'
            set({ error: errorMessage, isLoading: false })
            if (errorMessage !== 'Account temporarily locked due to too many failed attempts') {
              recordFailedAttempt(sanitizedEmail)
            }
            throw error
          }
        },

        logout: () => {
          set({
            currentUser: null,
            isAuthenticated: false,
            sessionExpiry: null,
            error: null
          })
        },

        register: async (userData: UserRegistrationData) => {
          set({ isLoading: true, error: null })

          try {
            // Validate required fields
            if (!userData.email || !userData.password || !userData.firstName || !userData.lastName) {
              throw new Error('Missing required fields')
            }

            if (userData.password.length < 8) {
              throw new Error('Password must be at least 8 characters')
            }

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))

            const newUser: User = {
              id: generateSecureId(),
              email: userData.email,
              firstName: userData.firstName,
              lastName: userData.lastName,
              name: `${userData.firstName} ${userData.lastName}`,
              role: userData.role || 'cashier',
              permissions: getDefaultPermissions(userData.role || 'cashier'),
              businessIds: ['1'],
              isActive: true,
              createdAt: new Date(),
              updatedAt: new Date()
            }

            set({
              currentUser: newUser,
              isAuthenticated: true,
              sessionExpiry: new Date(Date.now() + 8 * 60 * 60 * 1000),
              isLoading: false
            })

          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Registration failed'
            set({ error: errorMessage, isLoading: false })
            throw error
          }
        },

        updateProfile: (updates) => {
          const state = get()
          if (!state.currentUser) return
          
          // Sanitize update fields - don't allow role or permission changes via updateProfile
          const sanitizedUpdates = { ...updates }
          delete sanitizedUpdates.role
          delete sanitizedUpdates.permissions
          delete sanitizedUpdates.id
          
          set({
            currentUser: {
              ...state.currentUser,
              ...sanitizedUpdates,
              updatedAt: new Date()
            }
          })
        },

        updatePermissions: (permissions) => {
          const state = get()
          if (!state.currentUser) return
          
          // Only admins can update permissions
          if (state.currentUser.role !== 'admin') {
            console.warn('Non-admin user attempted to update permissions')
            return
          }
          
          set({
            currentUser: {
              ...state.currentUser,
              permissions,
              updatedAt: new Date()
            }
          })
        },

        switchBusiness: (businessId) => {
          const state = get()
          if (!state.currentUser) return
          
          // Update user's accessible businesses
          const updatedUser = {
            ...state.currentUser,
            businessIds: state.currentUser.businessIds.includes(businessId)
              ? state.currentUser.businessIds
              : [...state.currentUser.businessIds, businessId],
            updatedAt: new Date()
          }
          
          set({ currentUser: updatedUser })
        },

        refreshSession: () => {
          const state = get()
          if (state.currentUser && state.sessionExpiry) {
            const now = new Date()
            const expiry = new Date(state.sessionExpiry)
            // Only refresh if session is still valid and not about to expire
            if (now < expiry && expiry.getTime() - now.getTime() > 30 * 60 * 1000) {
              set({
                currentUser: {
                  ...state.currentUser,
                  lastLogin: new Date(),
                  updatedAt: new Date()
                },
                sessionExpiry: new Date(Date.now() + 8 * 60 * 60 * 1000)
              })
            }
          }
        },

        checkSessionExpiry: () => {
          const state = get()
          if (!state.sessionExpiry) return false
          
          const now = new Date()
          const expiry = new Date(state.sessionExpiry)
          const isExpired = now > expiry
          
          if (isExpired) {
            get().logout()
          }
          
          return !isExpired
        },

        extendSession: () => {
          const newExpiry = new Date(Date.now() + 8 * 60 * 60 * 1000)
          set({ sessionExpiry: newExpiry })
        },

        hasPermission: (permission) => {
          const state = get()
          if (!state.currentUser) return false
          
          return state.currentUser.permissions.some(p => p.name === permission)
        },

        hasRole: (role) => {
          const state = get()
          return state.currentUser?.role === role
        },

        setLoading: (loading) => set({ isLoading: loading }),
        setError: (error) => set({ error }),

        initializeDemoUsers: () => {
          // Demo users are for development/testing only
          // In production, this should be disabled or return empty array
          console.warn('Demo users initialized - this should only occur in development mode')
        },

        getDemoUsers: () => {
          // Return empty array in production
          if (import.meta.env.PROD) {
            return []
          }
          
          return [
            {
              id: 'admin-1',
              email: 'admin@hoorone.com',
              firstName: 'System',
              lastName: 'Administrator',
              role: 'admin' as const,
              permissions: getDefaultPermissions('admin'),
              businessIds: ['1', '2'],
              isActive: true,
              lastLogin: new Date(),
              createdAt: new Date(),
              updatedAt: new Date()
            },
            {
              id: 'manager-1',
              email: 'manager@hoorone.com',
              firstName: 'Store',
              lastName: 'Manager',
              role: 'manager' as const,
              permissions: getDefaultPermissions('manager'),
              businessIds: ['1'],
              isActive: true,
              lastLogin: new Date(),
              createdAt: new Date(),
              updatedAt: new Date()
            },
            {
              id: 'cashier-1',
              email: 'cashier@hoorone.com',
              firstName: 'Front',
              lastName: 'Cashier',
              role: 'cashier' as const,
              permissions: getDefaultPermissions('cashier'),
              businessIds: ['1'],
              isActive: true,
              lastLogin: new Date(),
              createdAt: new Date(),
              updatedAt: new Date()
            }
          ]
        }
      }),
      {
        name: 'user-store',
        partialize: (state) => ({
          currentUser: state.currentUser,
          isAuthenticated: state.isAuthenticated,
          sessionExpiry: state.sessionExpiry
        })
      }
    )
  )
)