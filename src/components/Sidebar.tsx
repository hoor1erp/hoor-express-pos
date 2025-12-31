import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  BarChart3,
  Settings,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Store
} from 'lucide-react'
import { useAuth } from '@/hooks'

interface SidebarProps {
  collapsed: boolean
  onToggleCollapse: () => void
}

const navigationItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    permission: 'view_dashboard'
  },
  {
    name: 'POS System',
    href: '/pos',
    icon: ShoppingCart,
    permission: 'process_sales'
  },
  {
    name: 'Products',
    href: '/products',
    icon: Package,
    permission: 'manage_products'
  },
  {
    name: 'Customers',
    href: '/customers',
    icon: Users,
    permission: 'manage_customers'
  },
  {
    name: 'Reports',
    href: '/reports',
    icon: BarChart3,
    permission: 'view_reports'
  },
  {
    name: 'Plugins',
    href: '/plugins',
    icon: ShoppingBag,
    permission: 'manage_plugins'
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
    permission: 'admin_settings'
  }
]

export default function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  const { hasPermission } = useAuth()

  const filteredItems = navigationItems.filter(item => 
    hasPermission(item.permission)
  )

  return (
    <div className={`flex flex-col bg-white shadow-lg border-r-2 border-gray-200 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}>
      {/* Header */}
      <div className="p-4 border-b-2 border-gray-200 bg-secondary-50">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center shadow-sm">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-secondary-700">Hoor One</h2>
                <p className="text-xs text-primary-600 font-medium">POS Platform</p>
              </div>
            </div>
          )}
          <button
            onClick={onToggleCollapse}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? (
              <ChevronRight className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {filteredItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  isActive
                    ? 'flex items-center px-3 py-3 text-sm font-semibold rounded-lg transition-colors duration-200 bg-primary-50 text-primary-700 border-l-4 border-primary-500'
                    : 'flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors duration-200 text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }
                title={collapsed ? item.name : undefined}
                aria-label={item.name}
              >
                <Icon className={`w-5 h-5 ${collapsed ? 'mx-auto' : 'mr-3'}`} />
                {!collapsed && <span>{item.name}</span>}
              </NavLink>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t-2 border-gray-200 mt-auto">
          <div className="bg-secondary-50 rounded-lg p-4 border border-secondary-200">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-secondary-500 rounded-lg flex items-center justify-center shadow-sm">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-secondary-700 truncate">
                  Plugin Marketplace
                </p>
                <p className="text-xs text-gray-600">
                  Extend your POS capabilities
                </p>
              </div>
            </div>
            <NavLink
              to="/plugins"
              className="block w-full text-center bg-primary-500 text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-primary-600 transition-colors duration-200 shadow-sm"
              aria-label="Explore plugin marketplace"
            >
              Explore Plugins
            </NavLink>
          </div>
        </div>
      )}
    </div>
  )
}