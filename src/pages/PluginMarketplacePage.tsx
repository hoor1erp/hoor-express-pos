import { usePlugins } from '@/hooks'
import { 
  ShoppingBag, 
  Star, 
  Download, 
  Settings, 
  BarChart3, 
  CreditCard, 
  Users, 
  Palette,
  Zap,
  Check
} from 'lucide-react'

const categoryIcons = {
  dashboard: BarChart3,
  reports: BarChart3,
  billing: CreditCard,
  inventory: ShoppingBag,
  customer: Users,
  payment: CreditCard,
  integration: Settings,
  automation: Zap,
  theme: Palette,
  other: Settings
}

const categoryColors = {
  dashboard: 'blue',
  reports: 'green',
  billing: 'purple',
  inventory: 'orange',
  customer: 'pink',
  payment: 'red',
  integration: 'gray',
  automation: 'yellow',
  theme: 'indigo',
  other: 'gray'
}

interface PluginMarketplacePageProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export default function PluginMarketplacePage({ /* addToast */ }: PluginMarketplacePageProps) {
  const { plugins, activatePlugin, deactivatePlugin } = usePlugins()

  const handleTogglePlugin = (pluginId: string, isActive: boolean) => {
    if (isActive) {
      deactivatePlugin(pluginId)
    } else {
      activatePlugin(pluginId)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Plugin Marketplace</h1>
          <p className="text-neutral-600 mt-1">
            Extend your POS capabilities with powerful plugins
          </p>
        </div>
        <button className="btn-secondary">
          <Settings className="w-4 h-4 mr-2" />
          Manage Plugins
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-neutral-600">Available Plugins</p>
              <p className="text-2xl font-bold text-neutral-900">{plugins.length}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-full">
              <Check className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-neutral-600">Active Plugins</p>
              <p className="text-2xl font-bold text-neutral-900">
                {plugins.filter(p => p.isActive).length}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-full">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-neutral-600">Premium Features</p>
              <p className="text-2xl font-bold text-neutral-900">3</p>
            </div>
          </div>
        </div>
      </div>

      {/* Plugin Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plugins.map((plugin) => {
          const Icon = categoryIcons[plugin.category] || Settings
          const colorClass = categoryColors[plugin.category] || 'gray'
          
          return (
            <div key={plugin.id} className="card p-6 hover:shadow-lg transition-shadow duration-200">
              {/* Plugin Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-3 bg-${colorClass}-100 rounded-full`}>
                    <Icon className={`w-6 h-6 text-${colorClass}-600`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900">{plugin.name}</h3>
                    <p className="text-sm text-neutral-600 capitalize">{plugin.category}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-neutral-600">4.8</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-neutral-700 mb-4 line-clamp-2">
                {plugin.description}
              </p>

              {/* Metadata */}
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-4">
                <span>Version {plugin.version}</span>
                <span>{plugin.author}</span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {plugin.businessTypes.slice(0, 2).map((type) => (
                  <span
                    key={type}
                    className={`px-2 py-1 text-xs rounded-pill bg-${colorClass}-100 text-${colorClass}-800`}
                  >
                    {type}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                {plugin.isActive ? (
                  <>
                    <button 
                      onClick={() => handleTogglePlugin(plugin.id, plugin.isActive)}
                      className="flex-1 btn-secondary text-sm"
                    >
                      <Settings className="w-3 h-3 mr-1" />
                      Configure
                    </button>
                    <button 
                      onClick={() => handleTogglePlugin(plugin.id, plugin.isActive)}
                      className="btn-ghost text-sm"
                    >
                      Deactivate
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      onClick={() => handleTogglePlugin(plugin.id, plugin.isActive)}
                      className="flex-1 btn-primary text-sm"
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Activate
                    </button>
                    <button className="btn-ghost text-sm">
                      Preview
                    </button>
                  </>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* No plugins message */}
      {plugins.length === 0 && (
        <div className="card p-12 text-center">
          <ShoppingBag className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-neutral-900 mb-2">No plugins available</h3>
          <p className="text-neutral-600">
            Plugin marketplace features are being initialized. Check back soon for exciting plugins!
          </p>
        </div>
      )}

      {/* Call to Action */}
      <div className="card p-8 bg-gradient-to-r from-primary-500 to-accent-500 text-white">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-2">Build Your Own Plugin</h3>
          <p className="text-primary-100 mb-6">
            Create custom plugins to meet your specific business needs. Access our comprehensive SDK and documentation.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-white text-primary-700 px-6 py-3 rounded-button font-medium hover:bg-neutral-50 transition-colors duration-200">
              View Documentation
            </button>
            <button className="border border-white text-white px-6 py-3 rounded-button font-medium hover:bg-white hover:text-primary-700 transition-colors duration-200">
              SDK Download
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}