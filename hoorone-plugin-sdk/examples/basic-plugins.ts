import React, { useState, useEffect } from 'react';
import { PluginBuilder } from '../src/builder/PluginBuilder';
import { createPlugin } from '../src/utils/createPlugin';
import { ComponentType } from '../src/types/Component';
import { Permission, PluginCategory, BusinessType } from '../src/types/Plugin';

// Example 1: Basic Plugin using PluginBuilder
export function createBasicSalesReportPlugin() {
  const plugin = new PluginBuilder()
    .setBasicInfo({
      name: 'Sales Report Generator',
      version: '1.0.0',
      description: 'Generate detailed sales reports with charts and insights',
      author: 'HoorOne Team',
      category: 'reports'
    })
    .addPage({
      name: 'SalesReportPage',
      path: '/plugins/sales-report',
      title: 'Sales Reports',
      description: 'View and generate comprehensive sales reports',
      layout: 'full'
    })
    .addWidget({
      name: 'SalesChartWidget',
      path: '/plugins/sales-report/chart',
      title: 'Sales Chart',
      description: 'Visual representation of sales data',
      size: 'large',
      refreshInterval: 300000
    })
    .addWidget({
      name: 'TopProductsWidget',
      path: '/plugins/sales-report/top-products',
      title: 'Top Products',
      description: 'Best performing products',
      size: 'medium'
    })
    .setPermissions(['read_sales', 'read_products', 'read_reports'])
    .setBusinessTypes(['retail', 'restaurant'])
    .setMetadata({
      keywords: ['sales', 'reports', 'analytics', 'charts'],
      license: 'MIT',
      homepage: 'https://hoorone.com/plugins/sales-report'
    })
    .build();

  return plugin;
}

// Example 2: Plugin using createPlugin function
export function createCustomerAnalyticsPlugin() {
  const plugin = createPlugin({
    name: 'Customer Analytics',
    version: '1.2.0',
    description: 'Advanced customer analytics with behavior insights and segmentation',
    author: 'Analytics Pro',
    category: 'customer',
    permissions: [
      'read_customers',
      'read_sales',
      'read_reports',
      'export_data'
    ],
    businessTypes: ['retail', 'restaurant', 'pharmacy'],
    components: [
      {
        type: 'page' as ComponentType,
        name: 'CustomerAnalyticsPage',
        path: '/plugins/customer-analytics',
        configuration: {
          title: 'Customer Analytics',
          description: 'Advanced customer behavior analysis',
          type: 'page',
          route: '/plugins/customer-analytics',
          layout: 'full'
        },
        props: {
          autoRefresh: true,
          refreshInterval: 600000
        }
      },
      {
        type: 'widget' as ComponentType,
        name: 'CustomerSegmentationWidget',
        path: '/plugins/customer-analytics/segmentation',
        configuration: {
          title: 'Customer Segmentation',
          description: 'Customer groups based on behavior',
          size: 'medium',
          type: 'widget'
        },
        props: {
          showCharts: true,
          segments: ['high-value', 'regular', 'new', 'at-risk']
        }
      },
      {
        type: 'chart' as ComponentType,
        name: 'CustomerLifetimeValueChart',
        path: '/plugins/customer-analytics/clv-chart',
        configuration: {
          title: 'Customer Lifetime Value',
          description: 'CLV trends over time',
          type: 'chart',
          chartType: 'line'
        },
        props: {
          timeRange: '12m',
          showTrend: true
        }
      }
    ],
    metadata: {
      keywords: ['customers', 'analytics', 'segmentation', 'clv'],
      license: 'MIT',
      pricing: {
        type: 'paid',
        price: 19.99,
        currency: 'USD'
      },
      screenshots: [
        '/screenshots/customer-analytics-dashboard.png',
        '/screenshots/segmentation-widget.png'
      ]
    },
    hooks: [
      {
        name: 'onCustomerCreated',
        description: 'Called when a new customer is created',
        parameters: {
          customer: 'object',
          source: 'string'
        }
      }
    ]
  });

  return plugin;
}

// Example 3: Inventory Management Plugin
export function createSmartInventoryPlugin() {
  const plugin = new PluginBuilder()
    .setBasicInfo({
      name: 'Smart Inventory Manager',
      version: '2.1.0',
      description: 'AI-powered inventory management with automated reordering and demand forecasting',
      author: 'Inventory Solutions',
      category: 'inventory'
    })
    .addPage({
      name: 'InventoryDashboard',
      path: '/plugins/inventory-dashboard',
      title: 'Smart Inventory',
      description: 'AI-powered inventory management dashboard',
      layout: 'full'
    })
    .addSidebar({
      name: 'InventoryTools',
      path: '/plugins/inventory-sidebar',
      title: 'Inventory Tools',
      position: 'right',
      collapsible: true,
      width: 300
    })
    .addWidget({
      name: 'StockAlertsWidget',
      path: '/plugins/inventory/stock-alerts',
      title: 'Stock Alerts',
      description: 'Low stock and reorder alerts',
      size: 'medium'
    })
    .addWidget({
      name: 'DemandForecastWidget',
      path: '/plugins/inventory/forecast',
      title: 'Demand Forecast',
      description: 'AI-powered demand predictions',
      size: 'large'
    })
    .addAPI({
      name: 'InventoryAPI',
      path: '/api/plugins/inventory',
      method: 'GET',
      endpoint: '/api/v1/inventory/forecast'
    })
    .setPermissions([
      'read_inventory',
      'write_inventory',
      'read_products',
      'read_reports'
    ])
    .setBusinessTypes(['retail', 'restaurant'])
    .setMetadata({
      keywords: ['inventory', 'forecasting', 'reordering', 'ai'],
      license: 'MIT',
      pricing: {
        type: 'freemium',
        price: 29.99,
        currency: 'USD'
      },
      compatibility: {
        minSDKVersion: '1.0.0',
        supportedPOSVersions: ['3.5.0', '3.6.0', '3.7.0']
      }
    })
    .addHook({
      name: 'onLowStockDetected',
      description: 'Called when product stock falls below threshold',
      parameters: {
        product: 'object',
        currentStock: 'number',
        threshold: 'number'
      }
    })
    .build();

  return plugin;
}

// Example 4: Payment Integration Plugin
export function createPaymentGatewayPlugin() {
  const plugin = new PluginBuilder()
    .setBasicInfo({
      name: 'Stripe Payment Gateway',
      version: '1.5.0',
      description: 'Accept credit card payments through Stripe',
      author: 'Stripe Inc.',
      category: 'payment'
    })
    .addComponent({
      type: 'api' as ComponentType,
      name: 'StripePaymentAPI',
      path: '/api/plugins/stripe',
      configuration: {
        title: 'Stripe Payment API',
        type: 'api',
        method: 'POST',
        endpoint: '/api/v1/payments/stripe',
        authentication: 'api-key'
      },
      permissions: ['write_sales']
    })
    .addComponent({
      type: 'hook' as ComponentType,
      name: 'PaymentProcessingHook',
      path: '/hooks/stripe-payment',
      configuration: {
        title: 'Stripe Payment Processing',
        type: 'hook',
        hookType: 'action',
        trigger: 'processPayment'
      },
      permissions: ['write_sales']
    })
    .setPermissions([
      'write_sales',
      'read_business'
    ])
    .setBusinessTypes(['retail', 'restaurant', 'pharmacy'])
    .setMetadata({
      keywords: ['payment', 'stripe', 'credit card', 'online'],
      license: 'MIT',
      dependencies: {
        'stripe': '^12.0.0'
      }
    })
    .build();

  return plugin;
}

// Example 5: Theme Plugin
export function createDarkThemePlugin() {
  const plugin = new PluginBuilder()
    .setBasicInfo({
      name: 'Modern Dark Theme',
      version: '1.0.0',
      description: 'A sleek dark theme for professional appearance',
      author: 'HoorOne Themes',
      category: 'theme'
    })
    .addComponent({
      type: 'widget' as ComponentType,
      name: 'ThemeToggleWidget',
      path: '/plugins/theme-toggle',
      configuration: {
        title: 'Theme Toggle',
        description: 'Switch between light and dark theme',
        size: 'small',
        type: 'widget'
      },
      permissions: ['read_ui']
    })
    .setPermissions(['read_ui'])
    .setBusinessTypes(['retail', 'restaurant', 'pharmacy', 'custom'])
    .setMetadata({
      keywords: ['theme', 'dark', 'ui', 'appearance'],
      license: 'MIT'
    })
    .build();

  return plugin;
}

// React component examples for plugins
export const SalesReportComponent: React.FC<{ data: any; config: any }> = ({ data, config }) => {
  const [loading, setLoading] = useState(true);
  const [reportData, setReportData] = useState(null);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
      setReportData({
        totalSales: 12500,
        totalTransactions: 234,
        averageOrderValue: 53.42,
        topProducts: [
          { name: 'Product A', sales: 3200 },
          { name: 'Product B', sales: 2800 },
          { name: 'Product C', sales: 2100 }
        ]
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Sales Report</h2>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-700">Total Sales</h3>
          <p className="text-2xl font-bold text-blue-900">${reportData.totalSales.toLocaleString()}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-green-700">Transactions</h3>
          <p className="text-2xl font-bold text-green-900">{reportData.totalTransactions}</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-purple-700">Avg Order Value</h3>
          <p className="text-2xl font-bold text-purple-900">${reportData.averageOrderValue.toFixed(2)}</p>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Top Products</h3>
        <div className="space-y-2">
          {reportData.topProducts.map((product, index) => (
            <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span className="font-medium">{product.name}</span>
              <span className="text-green-600 font-bold">${product.sales.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const CustomerAnalyticsComponent: React.FC<{ data: any; config: any }> = ({ data, config }) => {
  const [customerData, setCustomerData] = useState(null);

  useEffect(() => {
    // Simulate customer analytics data loading
    setTimeout(() => {
      setCustomerData({
        totalCustomers: 1250,
        newCustomers: 89,
        returningCustomers: 1161,
        topSegments: [
          { name: 'High Value', count: 125, value: 25000 },
          { name: 'Regular', count: 890, value: 45000 },
          { name: 'New', count: 89, value: 2100 },
          { name: 'At Risk', count: 146, value: 8900 }
        ]
      });
    }, 800);
  }, []);

  if (!customerData) {
    return <div className="flex items-center justify-center h-64">Loading customer analytics...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Customer Analytics</h2>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-700">Total Customers</h3>
          <p className="text-2xl font-bold text-blue-900">{customerData.totalCustomers.toLocaleString()}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-green-700">New This Month</h3>
          <p className="text-2xl font-bold text-green-900">{customerData.newCustomers}</p>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Customer Segments</h3>
        <div className="grid grid-cols-2 gap-4">
          {customerData.topSegments.map((segment, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-800">{segment.name}</h4>
              <p className="text-2xl font-bold text-gray-900">{segment.count}</p>
              <p className="text-sm text-gray-600">${segment.value.toLocaleString()} revenue</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};