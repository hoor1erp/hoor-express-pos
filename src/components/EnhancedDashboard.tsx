import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  Package, 
  Users, 
  DollarSign, 
  ShoppingCart, 
  BarChart3, 
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  RefreshCw,
  Zap,
  AlertTriangle,
  CheckCircle,
  ShoppingBag
} from 'lucide-react';
import { formatCurrency, formatNumber } from '@/utils';

interface DashboardStats {
  todaySales: number;
  todayOrders: number;
  totalCustomers: number;
  lowStockItems: number;
  revenue: {
    today: number;
    yesterday: number;
    change: number;
  };
  orders: {
    today: number;
    yesterday: number;
    change: number;
  };
  avgOrderValue: number;
  topProducts: Array<{
    id: string;
    name: string;
    sales: number;
    revenue: number;
  }>;
  recentTransactions: Array<{
    id: string;
    customer: string;
    amount: number;
    time: string;
    status: 'completed' | 'pending' | 'refunded';
  }>;
}

interface EnhancedDashboardProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

const EnhancedDashboard: React.FC<EnhancedDashboardProps> = ({ addToast }) => {
  const navigate = useNavigate();
  const [stats] = useState<DashboardStats>({
    todaySales: 15420.50,
    todayOrders: 87,
    totalCustomers: 1234,
    lowStockItems: 12,
    revenue: {
      today: 15420.50,
      yesterday: 13250.75,
      change: 16.4
    },
    orders: {
      today: 87,
      yesterday: 76,
      change: 14.5
    },
    avgOrderValue: 177.25,
    topProducts: [
      { id: '1', name: 'Premium Coffee Beans', sales: 45, revenue: 2250 },
      { id: '2', name: 'Organic Tea Collection', sales: 32, revenue: 1920 },
      { id: '3', name: 'Artisan Pastries', sales: 28, revenue: 1680 },
      { id: '4', name: 'Fresh Sandwiches', sales: 24, revenue: 1440 },
      { id: '5', name: 'Smoothie Blends', sales: 19, revenue: 1140 }
    ],
    recentTransactions: [
      { id: 'TXN001', customer: 'John Smith', amount: 45.50, time: '2 min ago', status: 'completed' },
      { id: 'TXN002', customer: 'Sarah Johnson', amount: 78.25, time: '5 min ago', status: 'completed' },
      { id: 'TXN003', customer: 'Mike Wilson', amount: 32.00, time: '8 min ago', status: 'pending' },
      { id: 'TXN004', customer: 'Emma Davis', amount: 156.75, time: '12 min ago', status: 'completed' },
      { id: 'TXN005', customer: 'David Brown', amount: 89.50, time: '15 min ago', status: 'completed' }
    ]
  });

  const [isLoading, setIsLoading] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('today');

  const refreshData = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    addToast?.('Dashboard data refreshed', 'success');
  };

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    change?: number;
    icon: React.ReactNode;
    color: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
    trend?: 'up' | 'down';
  }> = ({ title, value, change, icon, color, trend }) => {
    const colorClasses = {
      primary: 'bg-primary-500',
      secondary: 'bg-secondary-500',
      success: 'bg-success-500',
      warning: 'bg-warning-500',
      error: 'bg-danger-500'
    };

    return (
      <div className={`${colorClasses[color]} rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200`}>
        {/* Title and Icon Row */}
        <div className="flex items-start justify-between mb-4">
          <p className="text-white/90 text-sm font-semibold uppercase tracking-wide">{title}</p>
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <div className="text-white">
              {icon}
            </div>
          </div>
        </div>
        
        {/* Value Row - Fixed alignment */}
        <div className="mb-3">
          <p className="text-3xl font-bold text-white leading-tight tracking-tight">{value}</p>
        </div>
        
        {/* Change Row */}
        {change !== undefined && (
          <div className="flex items-center space-x-1.5">
            {trend === 'up' ? (
              <ArrowUpRight className="w-4 h-4 text-white flex-shrink-0" />
            ) : (
              <ArrowDownRight className="w-4 h-4 text-white flex-shrink-0" />
            )}
            <span className="text-sm text-white font-semibold">
              {change > 0 ? '+' : ''}{change}%
            </span>
          </div>
        )}
      </div>
    );
  };

  // Quick action card component (unused - kept for reference)

  const QuickAccessButton: React.FC<{
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
    shortcut: string;
  }> = ({ label, icon, onClick, shortcut }) => (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border-2 border-gray-200 hover:border-primary-500 hover:shadow-md transition-all duration-200 group"
      aria-label={`${label} - Keyboard shortcut: ${shortcut}`}
      title={`${label} (${shortcut})`}
    >
      <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-primary-100 transition-colors duration-200">
        <div className="text-primary-600 group-hover:scale-110 transition-transform duration-200">
          {icon}
        </div>
      </div>
      <span className="text-sm font-bold text-gray-900 mb-1">{label}</span>
      <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{shortcut}</span>
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-4xl font-bold text-secondary-700">Dashboard</h1>
          <p className="text-gray-600 mt-2 text-base font-medium">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            id="dashboard-period"
            name="dashboard-period"
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-900 font-medium"
            aria-label="Select time period for dashboard data"
            title="Time Period"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
          <button
            onClick={refreshData}
            disabled={isLoading}
            className="flex items-center space-x-2 px-4 py-2.5 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors duration-200 disabled:opacity-50 font-semibold"
            aria-label="Refresh dashboard data"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Quick Access Icons */}
      <div className="grid grid-cols-4 md:grid-cols-8 gap-4 mb-8">
        <QuickAccessButton
          label="QUICK SALE"
          icon={<ShoppingCart className="w-7 h-7" />}
          onClick={() => navigate('/pos')}
          shortcut="F1"
        />
        <QuickAccessButton
          label="POS"
          icon={<ShoppingCart className="w-7 h-7" />}
          onClick={() => navigate('/pos')}
          shortcut="F2"
        />
        <QuickAccessButton
          label="INVENTORY"
          icon={<Package className="w-7 h-7" />}
          onClick={() => navigate('/products')}
          shortcut="F3"
        />
        <QuickAccessButton
          label="REPORTS"
          icon={<BarChart3 className="w-7 h-7" />}
          onClick={() => navigate('/reports')}
          shortcut="F4"
        />
        <QuickAccessButton
          label="ANALYTICS"
          icon={<TrendingUp className="w-7 h-7" />}
          onClick={() => addToast?.('Analytics dashboard coming soon', 'info')}
          shortcut="F5"
        />
        <QuickAccessButton
          label="PLUGIN"
          icon={<Zap className="w-7 h-7" />}
          onClick={() => navigate('/plugins')}
          shortcut="F6"
        />
        <QuickAccessButton
          label="SETTINGS"
          icon={<Activity className="w-7 h-7" />}
          onClick={() => navigate('/settings')}
          shortcut="F7"
        />
        <QuickAccessButton
          label="CUSTOMERS"
          icon={<Users className="w-7 h-7" />}
          onClick={() => navigate('/customers')}
          shortcut="F8"
        />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Today's Revenue"
          value={formatCurrency(stats.revenue.today)}
          change={stats.revenue.change}
          trend="up"
          icon={<DollarSign className="w-8 h-8" />}
          color="primary"
        />
        <StatCard
          title="Orders Today"
          value={stats.orders.today}
          change={stats.orders.change}
          trend="up"
          icon={<ShoppingCart className="w-8 h-8" />}
          color="secondary"
        />
        <StatCard
          title="Average Order"
          value={formatCurrency(stats.avgOrderValue)}
          icon={<TrendingUp className="w-8 h-8" />}
          color="success"
        />
        <StatCard
          title="Total Customers"
          value={formatNumber(stats.totalCustomers)}
          icon={<Users className="w-8 h-8" />}
          color="warning"
        />
      </div>


      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Top Products */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Top Products</h2>
            <button
              className="text-primary-500 hover:text-primary-600 transition-colors font-semibold text-sm"
              aria-label="View all top products"
              title="View All Products"
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {stats.topProducts.map((product, index) => (
              <div key={product.id} className="flex items-center justify-between p-5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-gray-200">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-sm">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">{product.name}</h3>
                    <p className="text-sm text-gray-600 font-medium">{product.sales} units sold</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-secondary-700 text-xl">{formatCurrency(product.revenue)}</p>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Revenue</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Transactions</h2>
            <button
              className="text-blue-600 hover:text-blue-800 transition-colors"
              aria-label="View all recent transactions"
              title="View All Transactions"
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {stats.recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    transaction.status === 'completed' ? 'bg-green-500' :
                    transaction.status === 'pending' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{transaction.customer}</p>
                    <p className="text-xs text-gray-600">{transaction.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 text-sm">{formatCurrency(transaction.amount)}</p>
                  <p className={`text-xs capitalize ${
                    transaction.status === 'completed' ? 'text-green-600' :
                    transaction.status === 'pending' ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    {transaction.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts & Notifications */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <AlertTriangle className="w-5 h-5 text-yellow-500" />
            <h2 className="text-lg font-semibold text-gray-900">Alerts</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center space-x-3">
                <Package className="w-4 h-4 text-yellow-600" />
                <span className="text-sm text-yellow-800">Low stock items: {stats.lowStockItems}</span>
              </div>
              <button
                className="text-yellow-600 hover:text-yellow-800 text-sm font-medium"
                aria-label="View low stock items"
                title="View Low Stock Items"
              >
                View
              </button>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-800">System backup completed</span>
              </div>
              <button
                className="text-green-600 hover:text-green-800 text-sm font-medium"
                aria-label="View system backup details"
                title="View Backup Details"
              >
                Details
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Activity className="w-5 h-5 text-primary-500" />
            <h2 className="text-lg font-semibold text-gray-900">System Status</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">ERP Connection</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-600 font-medium">Connected</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Payment Gateway</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-600 font-medium">Online</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Printer Status</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-600 font-medium">Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Plugin Marketplace Card */}
        <div className="bg-secondary-50 rounded-xl shadow-sm border-2 border-secondary-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-secondary-500 rounded-lg flex items-center justify-center shadow-sm">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-base font-bold text-secondary-700">Plugin Marketplace</h2>
              <p className="text-xs text-gray-600">Extend your POS capabilities</p>
            </div>
          </div>
          <button
            onClick={() => window.location.href = '/plugins'}
            className="w-full text-center bg-primary-500 text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-primary-600 transition-colors duration-200 shadow-sm"
            aria-label="Explore plugin marketplace"
            title="Explore Plugins"
          >
            Explore Plugins
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnhancedDashboard;