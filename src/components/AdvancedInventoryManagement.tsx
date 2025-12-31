import React, { useState } from 'react';
import { Package, AlertTriangle, TrendingDown, TrendingUp, Truck, Users, Search, Plus, Edit, Trash2 } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  barcode: string;
  category: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  reorderLevel: number;
  supplier: string;
  costPrice: number;
  sellingPrice: number;
  lastRestocked: string;
  expiryDate?: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock' | 'expired';
  movement: 'in' | 'out' | 'adjustment';
  turnover: number;
}

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  products: string[];
  rating: number;
  paymentTerms: string;
  deliveryTime: string;
  status: 'active' | 'inactive';
}

interface InventoryManagementProps {
  onClose: () => void;
}

const AdvancedInventoryManagement: React.FC<InventoryManagementProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'suppliers' | 'reports' | 'alerts'>('inventory');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Sample inventory data
  const inventoryProducts: Product[] = [
    {
      id: '1',
      name: 'Fresh Milk 1L',
      barcode: '1234567890123',
      category: 'Dairy',
      currentStock: 12,
      minStock: 20,
      maxStock: 100,
      reorderLevel: 25,
      supplier: 'Oman Dairy Co.',
      costPrice: 1.200,
      sellingPrice: 1.500,
      lastRestocked: '2025-11-14',
      expiryDate: '2025-11-17',
      status: 'low_stock',
      movement: 'out',
      turnover: 2.5
    },
    {
      id: '2',
      name: 'Arabian White Bread',
      barcode: '2345678901234',
      category: 'Bakery',
      currentStock: 0,
      minStock: 15,
      maxStock: 50,
      reorderLevel: 20,
      supplier: 'Local Bakery',
      costPrice: 0.650,
      sellingPrice: 0.800,
      lastRestocked: '2025-11-10',
      status: 'out_of_stock',
      movement: 'out',
      turnover: 1.8
    },
    {
      id: '3',
      name: 'Chicken Breast 1kg',
      barcode: '5678901234567',
      category: 'Meat',
      currentStock: 45,
      minStock: 10,
      maxStock: 80,
      reorderLevel: 15,
      supplier: 'Oman Poultry',
      costPrice: 2.500,
      sellingPrice: 2.990,
      lastRestocked: '2025-11-15',
      status: 'in_stock',
      movement: 'in',
      turnover: 3.2
    },
    {
      id: '4',
      name: 'Yogurt Cups 200g',
      barcode: '4567890123456',
      category: 'Dairy',
      currentStock: 8,
      minStock: 30,
      maxStock: 120,
      reorderLevel: 40,
      supplier: 'Oman Dairy Co.',
      costPrice: 0.400,
      sellingPrice: 0.600,
      lastRestocked: '2025-11-12',
      expiryDate: '2025-11-20',
      status: 'low_stock',
      movement: 'out',
      turnover: 2.1
    }
  ];

  const suppliers: Supplier[] = [
    {
      id: '1',
      name: 'Oman Dairy Co.',
      contactPerson: 'Ahmed Al-Zahra',
      phone: '+968 24 567 890',
      email: 'orders@omandairy.com',
      address: 'Industrial Area, Muscat',
      products: ['Fresh Milk', 'Yogurt', 'Cheese'],
      rating: 4.5,
      paymentTerms: 'Net 30',
      deliveryTime: '1-2 days',
      status: 'active'
    },
    {
      id: '2',
      name: 'Local Bakery',
      contactPerson: 'Fatima Al-Said',
      phone: '+968 24 123 456',
      email: 'orders@localbakery.com',
      address: 'Al Khuwair, Muscat',
      products: ['Bread', 'Pastries', 'Cakes'],
      rating: 4.2,
      paymentTerms: 'Net 15',
      deliveryTime: 'Same day',
      status: 'active'
    }
  ];

  const lowStockAlerts = [
    {
      product: 'Fresh Milk 1L',
      currentStock: 12,
      minStock: 20,
      urgency: 'high',
      action: 'Restock immediately',
      estimatedLoss: 15.00
    },
    {
      product: 'Yogurt Cups 200g',
      currentStock: 8,
      minStock: 30,
      urgency: 'high',
      action: 'Restock within 2 days',
      estimatedLoss: 8.00
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_stock': return 'text-green-600 bg-green-100';
      case 'low_stock': return 'text-yellow-600 bg-yellow-100';
      case 'out_of_stock': return 'text-red-600 bg-red-100';
      case 'expired': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStockPercentage = (current: number, min: number, max: number) => {
    return Math.max(0, Math.min(100, ((current - min) / (max - min)) * 100));
  };

  const filteredProducts = inventoryProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.barcode.includes(searchTerm) ||
                         product.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || product.status === statusFilter;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = [...new Set(inventoryProducts.map(p => p.category))];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-7xl h-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Package className="h-6 w-6 mr-3" />
                Advanced Inventory Management
              </h2>
              <p className="text-blue-100">
                Track stock levels, manage suppliers, and optimize inventory turnover
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 text-2xl font-bold"
            >
              ×
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b bg-gray-50">
          <div className="flex">
            {[
              { id: 'inventory', label: 'Inventory', icon: Package },
              { id: 'suppliers', label: 'Suppliers', icon: Truck },
              { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
              { id: 'reports', label: 'Reports', icon: TrendingUp }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center px-6 py-3 font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 bg-white'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto h-full">
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              {/* Search and Filters */}
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex-1 min-w-64">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search products, barcode, or supplier..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="in_stock">In Stock</option>
                  <option value="low_stock">Low Stock</option>
                  <option value="out_of_stock">Out of Stock</option>
                  <option value="expired">Expired</option>
                </select>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </button>
              </div>

              {/* Inventory Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="bg-white border rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Supplier</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {filteredProducts.map((product) => (
                          <tr 
                            key={product.id} 
                            className="hover:bg-gray-50 cursor-pointer"
                            onClick={() => setSelectedProduct(product)}
                          >
                            <td className="px-4 py-4">
                              <div>
                                <div className="font-medium text-gray-900">{product.name}</div>
                                <div className="text-sm text-gray-500">{product.barcode}</div>
                                <div className="text-xs text-gray-400">{product.category}</div>
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <div>
                                <div className="font-medium text-gray-900">{product.currentStock} units</div>
                                <div className="text-xs text-gray-500">
                                  Min: {product.minStock} | Max: {product.maxStock}
                                </div>
                                <div className="w-20 bg-gray-200 rounded-full h-2 mt-1">
                                  <div 
                                    className={`h-2 rounded-full ${
                                      product.currentStock <= product.minStock ? 'bg-red-500' :
                                      product.currentStock <= product.reorderLevel ? 'bg-yellow-500' :
                                      'bg-green-500'
                                    }`}
                                    style={{ width: `${getStockPercentage(product.currentStock, product.minStock, product.maxStock)}%` }}
                                  ></div>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(product.status)}`}>
                                {product.status.replace('_', ' ')}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-600">
                              {product.supplier}
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex space-x-2">
                                <button className="text-blue-600 hover:text-blue-800">
                                  <Edit className="h-4 w-4" />
                                </button>
                                <button className="text-red-600 hover:text-red-800">
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Summary Cards */}
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg p-6">
                    <h3 className="font-bold mb-4">Inventory Summary</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Total Products:</span>
                        <span className="font-bold">{inventoryProducts.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>In Stock:</span>
                        <span className="font-bold">{inventoryProducts.filter(p => p.status === 'in_stock').length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Low Stock:</span>
                        <span className="font-bold">{inventoryProducts.filter(p => p.status === 'low_stock').length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Out of Stock:</span>
                        <span className="font-bold">{inventoryProducts.filter(p => p.status === 'out_of_stock').length}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border rounded-lg p-4">
                    <h4 className="font-bold text-gray-900 mb-3">Quick Actions</h4>
                    <div className="space-y-2">
                      <button className="w-full text-left px-3 py-2 bg-blue-50 hover:bg-blue-100 rounded text-sm">
                        📦 Restock Low Items
                      </button>
                      <button className="w-full text-left px-3 py-2 bg-yellow-50 hover:bg-yellow-100 rounded text-sm">
                        ⚠️ Check Expiry Dates
                      </button>
                      <button className="w-full text-left px-3 py-2 bg-green-50 hover:bg-green-100 rounded text-sm">
                        📊 Generate Report
                      </button>
                      <button className="w-full text-left px-3 py-2 bg-purple-50 hover:bg-purple-100 rounded text-sm">
                        🚚 Order from Suppliers
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Detail Modal */}
              {selectedProduct && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-60 flex items-center justify-center p-4">
                  <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-lg">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold">{selectedProduct.name}</h3>
                        <button
                          onClick={() => setSelectedProduct(null)}
                          className="text-white hover:text-gray-300"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-bold text-gray-900 mb-3">Product Details</h4>
                          <div className="space-y-2 text-sm">
                            <div><strong>Barcode:</strong> {selectedProduct.barcode}</div>
                            <div><strong>Category:</strong> {selectedProduct.category}</div>
                            <div><strong>Supplier:</strong> {selectedProduct.supplier}</div>
                            <div><strong>Cost Price:</strong> OMR {selectedProduct.costPrice.toFixed(3)}</div>
                            <div><strong>Selling Price:</strong> OMR {selectedProduct.sellingPrice.toFixed(3)}</div>
                            <div><strong>Last Restocked:</strong> {selectedProduct.lastRestocked}</div>
                            {selectedProduct.expiryDate && (
                              <div><strong>Expiry Date:</strong> {selectedProduct.expiryDate}</div>
                            )}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-bold text-gray-900 mb-3">Stock Levels</h4>
                          <div className="space-y-2 text-sm">
                            <div><strong>Current Stock:</strong> {selectedProduct.currentStock} units</div>
                            <div><strong>Min Stock:</strong> {selectedProduct.minStock} units</div>
                            <div><strong>Max Stock:</strong> {selectedProduct.maxStock} units</div>
                            <div><strong>Reorder Level:</strong> {selectedProduct.reorderLevel} units</div>
                            <div><strong>Turnover Rate:</strong> {selectedProduct.turnover}x/month</div>
                            <div>
                              <strong>Status:</strong> 
                              <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedProduct.status)}`}>
                                {selectedProduct.status.replace('_', ' ')}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex space-x-3">
                        <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                          Restock
                        </button>
                        <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                          Adjust Stock
                        </button>
                        <button className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
                          Edit Product
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'suppliers' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-gray-900">Supplier Management</h3>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Add Supplier
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {suppliers.map((supplier) => (
                  <div key={supplier.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-gray-900">{supplier.name}</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        supplier.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {supplier.status}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        {supplier.contactPerson}
                      </div>
                      <div>{supplier.phone}</div>
                      <div>{supplier.email}</div>
                      <div>Rating: {supplier.rating}/5 ⭐</div>
                      <div>Delivery: {supplier.deliveryTime}</div>
                      <div>Payment: {supplier.paymentTerms}</div>
                    </div>
                    
                    <div className="mb-4">
                      <h5 className="font-medium text-gray-900 mb-2">Products:</h5>
                      <div className="flex flex-wrap gap-1">
                        {supplier.products.map((product, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                            {product}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                        Contact
                      </button>
                      <button className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'alerts' && (
            <div className="space-y-6">
              <h3 className="font-bold text-gray-900">Stock Alerts & Notifications</h3>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center text-yellow-800 mb-2">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  <span className="font-bold">Low Stock Alerts ({lowStockAlerts.length})</span>
                </div>
                <p className="text-sm text-yellow-700">
                  Products below minimum stock level requiring immediate attention
                </p>
              </div>

              <div className="space-y-4">
                {lowStockAlerts.map((alert, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-bold text-gray-900">{alert.product}</h4>
                      <span className={`px-3 py-1 text-xs rounded-full ${
                        alert.urgency === 'high' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {alert.urgency} priority
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-gray-600">Current Stock</div>
                        <div className="font-bold text-red-600">{alert.currentStock} units</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Minimum Level</div>
                        <div className="font-bold">{alert.minStock} units</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Estimated Loss</div>
                        <div className="font-bold text-orange-600">OMR {alert.estimatedLoss}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">Action: {alert.action}</div>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        Restock Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h4 className="font-bold text-blue-900 mb-4">Alert Settings</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-700">Email notifications</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-700">SMS alerts</span>
                    <input type="checkbox" className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-700">Low stock alerts</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-700">Expiry date alerts</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="space-y-6">
              <h3 className="font-bold text-gray-900">Inventory Reports & Analytics</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Package className="h-8 w-8 text-blue-600" />
                    <TrendingDown className="h-5 w-5 text-red-600" />
                  </div>
                  <h4 className="font-bold text-gray-900">Slow Movers</h4>
                  <p className="text-2xl font-bold text-red-600">12</p>
                  <p className="text-sm text-gray-600">Products with turnover &lt; 1.0</p>
                </div>
                
                <div className="bg-white border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-2">
                    <TrendingUp className="h-8 w-8 text-green-600" />
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  </div>
                  <h4 className="font-bold text-gray-900">Fast Movers</h4>
                  <p className="text-2xl font-bold text-green-600">28</p>
                  <p className="text-sm text-gray-600">Products with turnover &gt; 3.0</p>
                </div>
                
                <div className="bg-white border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-2">
                    <AlertTriangle className="h-8 w-8 text-yellow-600" />
                    <Package className="h-5 w-5 text-yellow-600" />
                  </div>
                  <h4 className="font-bold text-gray-900">Stock Value</h4>
                  <p className="text-2xl font-bold text-yellow-600">OMR 45.2K</p>
                  <p className="text-sm text-gray-600">Total inventory value</p>
                </div>
                
                <div className="bg-white border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Truck className="h-8 w-8 text-purple-600" />
                    <TrendingUp className="h-5 w-5 text-purple-600" />
                  </div>
                  <h4 className="font-bold text-gray-900">Orders</h4>
                  <p className="text-2xl font-bold text-purple-600">8</p>
                  <p className="text-sm text-gray-600">Pending supplier orders</p>
                </div>
              </div>

              <div className="bg-white border rounded-lg p-6">
                <h4 className="font-bold text-gray-900 mb-4">Top Performing Categories</h4>
                <div className="space-y-3">
                  {['Dairy', 'Bakery', 'Meat', 'Beverages', 'Fresh Produce'].map((category, index) => (
                    <div key={category} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <span className="font-medium">{category}</span>
                      <div className="flex items-center">
                        <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                          <div 
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${(5 - index) * 20}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">{Math.floor(Math.random() * 50 + 20)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdvancedInventoryManagement;