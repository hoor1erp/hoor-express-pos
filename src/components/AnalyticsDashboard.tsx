import React, { useState } from 'react';
// import { useBusinessStore } from '../stores/businessStore';
import { TrendingUp, Users, ShoppingCart, DollarSign, Package, Target, BarChart3, PieChart } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

interface AnalyticsProps {
  onClose: () => void;
}

const AnalyticsDashboard: React.FC<AnalyticsProps> = ({ onClose }) => {
  // const { businesses } = useBusinessStore();
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'week' | 'month' | 'year'>('week');
  const [selectedMetric, setSelectedMetric] = useState<'sales' | 'inventory' | 'customers' | 'profit'>('sales');

  // Sample data - in real app, this would come from your data store
  const salesData = [
    { name: 'Mon', sales: 240, profit: 48, customers: 24 },
    { name: 'Tue', sales: 320, profit: 64, customers: 32 },
    { name: 'Wed', sales: 180, profit: 36, customers: 18 },
    { name: 'Thu', sales: 410, profit: 82, customers: 41 },
    { name: 'Fri', sales: 520, profit: 104, customers: 52 },
    { name: 'Sat', sales: 680, profit: 136, customers: 68 },
    { name: 'Sun', sales: 350, profit: 70, customers: 35 },
  ];

  const inventoryData = [
    { name: 'Beverages', stock: 145, value: 2320 },
    { name: 'Snacks', stock: 89, value: 1780 },
    { name: 'Dairy', stock: 67, value: 1340 },
    { name: 'Fresh Food', stock: 123, value: 3690 },
    { name: 'Personal Care', stock: 45, value: 900 },
  ];

  const customerSegments = [
    { name: 'Regular', value: 60, color: '#1a3a52' },
    { name: 'New', value: 25, color: '#FFD700' },
    { name: 'VIP', value: 15, color: '#2c5aa0' },
  ];

  const topProducts = [
    { name: 'Fresh Milk 1L', sales: 89, revenue: 133.50 },
    { name: 'Arabian Bread', sales: 67, revenue: 53.60 },
    { name: 'Eggs 12pcs', sales: 45, revenue: 54.00 },
    { name: 'Orange Juice', sales: 43, revenue: 34.40 },
    { name: 'Chicken Breast', sales: 38, revenue: 113.40 },
  ];

  const kpiData = [
    {
      title: 'Total Sales',
      value: 'OMR 2,400',
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Total Customers',
      value: '280',
      change: '+8.3%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Products Sold',
      value: '1,245',
      change: '+15.2%',
      icon: ShoppingCart,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Profit Margin',
      value: '22.5%',
      change: '+2.1%',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-7xl h-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-blue-900 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Analytics Dashboard</h2>
              <p className="text-blue-100">Business Intelligence for {'HOOR ONE HYPERMARKET'}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 text-2xl font-bold"
            >
              ×
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="p-6 border-b bg-gray-50">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-2">
              {(['today', 'week', 'month', 'year'] as const).map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedPeriod === period
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </button>
              ))}
            </div>
            
            <div className="flex gap-2">
              {(['sales', 'inventory', 'customers', 'profit'] as const).map((metric) => (
                <button
                  key={metric}
                  onClick={() => setSelectedMetric(metric)}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    selectedMetric === metric
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {metric.charAt(0).toUpperCase() + metric.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto h-full">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpiData.map((kpi, index) => (
              <div key={index} className={`${kpi.bgColor} rounded-lg p-6`}>
                <div className="flex items-center justify-between mb-4">
                  <kpi.icon className={`h-8 w-8 ${kpi.color}`} />
                  <span className={`text-sm font-medium ${kpi.color}`}>
                    {kpi.change}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{kpi.value}</h3>
                <p className="text-gray-600 text-sm">{kpi.title}</p>
              </div>
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Sales Trend */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                Sales Trend
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value, name) => [`OMR ${value}`, name]} />
                  <Bar dataKey="sales" fill="#1a3a52" name="Sales" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Customer Segments */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <PieChart className="h-5 w-5 mr-2 text-purple-600" />
                Customer Segments
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    dataKey="value"
                    data={customerSegments}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, value }: { name: string; value: number }) => `${name}: ${value}%`}
                  >
                    {customerSegments.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>

            {/* Top Products */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Top Selling Products</h3>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">{product.name}</h4>
                      <p className="text-sm text-gray-600">{product.sales} units sold</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">OMR {product.revenue}</p>
                      <p className="text-xs text-gray-500">revenue</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inventory Status */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Package className="h-5 w-5 mr-2 text-orange-600" />
                Inventory Status
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={inventoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="stock" stroke="#2c5aa0" name="Stock" />
                  <Line type="monotone" dataKey="value" stroke="#FFD700" name="Value (OMR)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Additional Insights */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 border">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                <Target className="h-5 w-5 mr-2 text-green-600" />
                Performance Insights
              </h3>
              <ul className="space-y-2 text-sm">
                <li>• Peak sales: Saturday (OMR 680)</li>
                <li>• Best performing category: Fresh Food</li>
                <li>• Average transaction: OMR 8.57</li>
                <li>• Customer retention rate: 68%</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 border">
              <h3 className="font-bold text-gray-900 mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2 bg-white rounded hover:bg-gray-50 text-sm">
                  📊 Generate Monthly Report
                </button>
                <button className="w-full text-left px-3 py-2 bg-white rounded hover:bg-gray-50 text-sm">
                  📈 Export Sales Data
                </button>
                <button className="w-full text-left px-3 py-2 bg-white rounded hover:bg-gray-50 text-sm">
                  🎯 Set Sales Targets
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border">
              <h3 className="font-bold text-gray-900 mb-3">Recommendations</h3>
              <ul className="space-y-2 text-sm">
                <li>• Increase stock for Fresh Milk (high demand)</li>
                <li>• Consider promotions for underperforming items</li>
                <li>• Focus marketing on VIP customers (15%)</li>
                <li>• Weekend sales show 40% higher performance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;