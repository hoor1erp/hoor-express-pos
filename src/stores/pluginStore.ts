import { create } from 'zustand'
import { persist, subscribeWithSelector } from 'zustand/middleware'
import { Plugin, PluginCategory } from '@/types'
import { generateSecureId } from '@/utils'

interface PluginStore {
  installedPlugins: Plugin[]
  activePlugins: string[]
  pluginCategories: PluginCategory[]
  isLoading: boolean
  error: string | null
  marketplaceEnabled: boolean
  
  // Plugin Management
  installPlugin: (plugin: Plugin) => void
  uninstallPlugin: (pluginId: string) => void
  activatePlugin: (pluginId: string) => void
  deactivatePlugin: (pluginId: string) => void
  updatePlugin: (pluginId: string, updates: Partial<Plugin>) => void
  getPlugin: (pluginId: string) => Plugin | undefined
  getPluginsByCategory: (category: PluginCategory) => Plugin[]
  getActivePlugins: () => Plugin[]
  getInstalledPlugins: () => Plugin[]
  
  // Plugin Loading
  loadPluginFromUrl: (url: string) => Promise<Plugin | null>
  validatePlugin: (plugin: any) => boolean
  
  // Plugin Categories
  addPluginCategory: (category: string) => void
  removePluginCategory: (category: string) => void
  
  // Settings
  setMarketplaceEnabled: (enabled: boolean) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  
  // Sample Plugins for Demo
  initializeSamplePlugins: () => void
}

export const usePluginStore = create<PluginStore>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        installedPlugins: [],
        activePlugins: [],
        pluginCategories: [
          'dashboard',
          'reports',
          'billing',
          'inventory',
          'customer',
          'payment',
          'integration',
          'automation',
          'theme',
          'other'
        ],
        isLoading: false,
        error: null,
        marketplaceEnabled: true,

        installPlugin: (plugin) => {
          set((state) => {
            const existingIndex = state.installedPlugins.findIndex(p => p.id === plugin.id)
            const updatedPlugins = [...state.installedPlugins]
            
            if (existingIndex >= 0) {
              updatedPlugins[existingIndex] = plugin
            } else {
              updatedPlugins.push(plugin)
            }
            
            return {
              installedPlugins: updatedPlugins,
              activePlugins: [...state.activePlugins, plugin.id]
            }
          })
        },

        uninstallPlugin: (pluginId) => {
          set((state) => ({
            installedPlugins: state.installedPlugins.filter(p => p.id !== pluginId),
            activePlugins: state.activePlugins.filter(id => id !== pluginId)
          }))
        },

        activatePlugin: (pluginId) => {
          set((state) => {
            if (!state.installedPlugins.find(p => p.id === pluginId)) {
              return state
            }
            return {
              activePlugins: [...state.activePlugins.filter(id => id !== pluginId), pluginId]
            }
          })
        },

        deactivatePlugin: (pluginId) => {
          set((state) => ({
            activePlugins: state.activePlugins.filter(id => id !== pluginId)
          }))
        },

        updatePlugin: (pluginId, updates) => {
          set((state) => ({
            installedPlugins: state.installedPlugins.map(plugin =>
              plugin.id === pluginId ? { ...plugin, ...updates } : plugin
            )
          }))
        },

        getPlugin: (pluginId) => {
          const state = get()
          return state.installedPlugins.find(plugin => plugin.id === pluginId)
        },

        getPluginsByCategory: (category) => {
          const state = get()
          return state.installedPlugins.filter(plugin => plugin.category === category)
        },

        getActivePlugins: () => {
          const state = get()
          return state.installedPlugins.filter(plugin => state.activePlugins.includes(plugin.id))
        },

        getInstalledPlugins: () => {
          const state = get()
          return state.installedPlugins
        },

        loadPluginFromUrl: async (url) => {
          set({ isLoading: true, error: null })
          
          try {
            // In a real implementation, this would fetch and validate the plugin
            const response = await fetch(url)
            const pluginData = await response.json()
            
            if (get().validatePlugin(pluginData)) {
              const plugin: Plugin = {
                id: pluginData.id || generateSecureId(),
                ...pluginData,
                isInstalled: true,
                isActive: false,
                createdAt: new Date(),
                updatedAt: new Date()
              }
              
              get().installPlugin(plugin)
              set({ isLoading: false })
              return plugin
            } else {
              throw new Error('Invalid plugin format')
            }
          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to load plugin'
            set({ error: errorMessage, isLoading: false })
            return null
          }
        },

        validatePlugin: (plugin) => {
          if (!plugin || typeof plugin !== 'object') return false
          
          // Basic validation
          const required = ['name', 'version', 'description']
          const hasRequired = required.every(field => plugin[field] && typeof plugin[field] === 'string')
          
          // Validate version format
          const versionRegex = /^\d+\.\d+\.\d+$/
          const hasValidVersion = versionRegex.test(plugin.version)
          
          // Validate category
          const validCategories = get().pluginCategories
          const hasValidCategory = validCategories.includes(plugin.category)
          
          return hasRequired && hasValidVersion && hasValidCategory
        },

        addPluginCategory: (category) => {
          set((state) => ({
            pluginCategories: [...state.pluginCategories, category as PluginCategory]
          }))
        },

        removePluginCategory: (category) => {
          set((state) => ({
            pluginCategories: state.pluginCategories.filter(c => c !== category)
          }))
        },

        setMarketplaceEnabled: (enabled) => set({ marketplaceEnabled: enabled }),
        setLoading: (loading) => set({ isLoading: loading }),
        setError: (error) => set({ error }),

        initializeSamplePlugins: () => {
          const state = get()
          if (state.installedPlugins.length === 0) {
            const samplePlugins: Plugin[] = [
              {
                id: 'dashboard-analytics',
                name: 'Advanced Analytics Dashboard',
                version: '1.0.0',
                description: 'Comprehensive analytics with charts and insights',
                author: 'Hoor One Team',
                category: 'dashboard',
                permissions: ['read_sales', 'read_products'],
                businessTypes: ['retail', 'restaurant', 'pharmacy'],
                components: [
                  {
                    type: 'widget',
                    name: 'SalesChart',
                    path: '/dashboard/widgets/sales-chart',
                    props: { chartType: 'line' }
                  },
                  {
                    type: 'widget',
                    name: 'TopProducts',
                    path: '/dashboard/widgets/top-products',
                    props: { limit: 5 }
                  }
                ],
                isActive: true,
                isInstalled: true,
                metadata: {
                  keywords: ['analytics', 'dashboard', 'charts'],
                  license: 'MIT',
                  screenshots: ['/screenshots/analytics-dashboard.png']
                },
                createdAt: new Date(),
                updatedAt: new Date()
              },
              {
                id: 'reports-pro',
                name: 'Professional Reports Suite',
                version: '1.2.0',
                description: 'Generate detailed sales, inventory, and customer reports',
                author: 'Hoor One Team',
                category: 'reports',
                permissions: ['read_reports', 'export_data'],
                businessTypes: ['retail', 'restaurant', 'pharmacy', 'custom'],
                components: [
                  {
                    type: 'page',
                    name: 'ReportsDashboard',
                    path: '/reports'
                  },
                  {
                    type: 'api',
                    name: 'ReportGenerator',
                    path: '/api/reports'
                  }
                ],
                isActive: true,
                isInstalled: true,
                metadata: {
                  keywords: ['reports', 'analytics', 'export'],
                  license: 'MIT',
                  dependencies: { 'chart.js': '^4.0.0' }
                },
                createdAt: new Date(),
                updatedAt: new Date()
              },
              {
                id: 'billing-advanced',
                name: 'Advanced Billing System',
                version: '2.1.0',
                description: 'Customizable billing with tax rules and multi-currency',
                author: 'Hoor One Team',
                category: 'billing',
                permissions: ['read_products', 'write_sales', 'read_customers'],
                businessTypes: ['retail', 'restaurant', 'pharmacy'],
                components: [
                  {
                    type: 'sidebar',
                    name: 'BillingTools',
                    path: '/billing/tools'
                  },
                  {
                    type: 'hook',
                    name: 'TaxCalculation',
                    path: '/hooks/tax'
                  }
                ],
                isActive: false,
                isInstalled: true,
                metadata: {
                  keywords: ['billing', 'tax', 'currency'],
                  license: 'MIT'
                },
                createdAt: new Date(),
                updatedAt: new Date()
              },
              {
                id: 'inventory-pro',
                name: 'Smart Inventory Management',
                version: '1.5.0',
                description: 'Advanced inventory tracking with automated reordering',
                author: 'Hoor One Team',
                category: 'inventory',
                permissions: ['read_inventory', 'write_inventory', 'read_suppliers'],
                businessTypes: ['retail', 'restaurant'],
                components: [
                  {
                    type: 'page',
                    name: 'InventoryDashboard',
                    path: '/inventory'
                  },
                  {
                    type: 'api',
                    name: 'StockManager',
                    path: '/api/inventory'
                  }
                ],
                isActive: false,
                isInstalled: true,
                metadata: {
                  keywords: ['inventory', 'stock', 'reorder'],
                  license: 'MIT'
                },
                createdAt: new Date(),
                updatedAt: new Date()
              },
              {
                id: 'theme-modern',
                name: 'Modern Dark Theme',
                version: '1.0.0',
                description: 'Sleek dark theme for professional appearance',
                author: 'Hoor One Team',
                category: 'theme',
                permissions: ['read_ui'],
                businessTypes: ['retail', 'restaurant', 'pharmacy', 'custom'],
                components: [
                  {
                    type: 'widget',
                    name: 'ThemeToggle',
                    path: '/settings/theme-toggle'
                  }
                ],
                isActive: false,
                isInstalled: true,
                metadata: {
                  keywords: ['theme', 'dark', 'modern'],
                  license: 'MIT'
                },
                createdAt: new Date(),
                updatedAt: new Date()
              }
            ]
            
            set({
              installedPlugins: samplePlugins,
              activePlugins: samplePlugins.filter(p => p.isActive).map(p => p.id)
            })
          }
        }
      }),
      {
        name: 'plugin-store',
        partialize: (state) => ({
          installedPlugins: state.installedPlugins,
          activePlugins: state.activePlugins,
          pluginCategories: state.pluginCategories,
          marketplaceEnabled: state.marketplaceEnabled
        })
      }
    )
  )
)