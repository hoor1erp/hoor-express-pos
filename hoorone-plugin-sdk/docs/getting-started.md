# Getting Started with HoorOne Plugin Development

Welcome to the HoorOne Plugin SDK! This guide will walk you through creating your first plugin for the HoorOne POS system.

## Prerequisites

Before you start developing plugins, make sure you have:

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- **TypeScript** knowledge (recommended)
- **React** knowledge (for UI components)
- Basic understanding of REST APIs

## Quick Start

### Step 1: Install the SDK

```bash
npm install @hoorone/plugin-sdk
# or
yarn add @hoorone/plugin-sdk
```

### Step 2: Create Your First Plugin

Create a new file `my-first-plugin.ts`:

```typescript
import { PluginBuilder } from '@hoorone/plugin-sdk';

// Create a simple plugin
const plugin = new PluginBuilder()
  .setBasicInfo({
    name: 'Hello World Plugin',
    version: '1.0.0',
    description: 'A simple plugin that displays hello world',
    author: 'Your Name',
    category: 'other'
  })
  .addWidget({
    name: 'HelloWidget',
    path: '/plugins/hello',
    title: 'Hello World',
    description: 'A simple hello world widget',
    size: 'small'
  })
  .setPermissions(['read_products'])
  .setBusinessTypes(['retail'])
  .build();

export default plugin;
```

### Step 3: Export Plugin Configuration

```typescript
// Export as JSON for distribution
const pluginConfig = new PluginBuilder()
  .setBasicInfo({
    name: 'Hello World Plugin',
    version: '1.0.0',
    description: 'A simple plugin that displays hello world',
    author: 'Your Name',
    category: 'other'
  })
  // ... add components and permissions
  .exportConfig();

console.log(pluginConfig);
```

## Plugin Types and Components

### Widget Components

Widgets are small, reusable UI components perfect for dashboards:

```typescript
.addWidget({
  name: 'SalesChartWidget',
  path: '/plugins/sales/chart',
  title: 'Sales Chart',
  description: 'Visual representation of sales data',
  size: 'large',
  refreshInterval: 300000, // 5 minutes
  props: {
    chartType: 'line',
    showLegend: true,
    timeRange: '30d'
  }
})
```

### Page Components

Full-page components for dedicated views:

```typescript
.addPage({
  name: 'InventoryPage',
  path: '/plugins/inventory',
  title: 'Smart Inventory',
  description: 'Advanced inventory management',
  layout: 'full',
  exactMatch: true,
  props: {
    showAlerts: true,
    enableForecasting: true
  }
})
```

### Sidebar Components

Side panels for additional tools:

```typescript
.addSidebar({
  name: 'ToolsPanel',
  path: '/plugins/tools',
  title: 'Quick Tools',
  position: 'right',
  collapsible: true,
  defaultCollapsed: false,
  width: 300
})
```

### API Components

REST API endpoints for data processing:

```typescript
.addAPI({
  name: 'AnalyticsAPI',
  path: '/api/plugins/analytics',
  method: 'GET',
  endpoint: '/api/v1/analytics/sales',
  authentication: 'token',
  rateLimit: {
    requests: 100,
    window: 60000 // 1 minute
  },
  caching: {
    enabled: true,
    ttl: 300000 // 5 minutes
  }
})
```

### Form Components

Data input forms:

```typescript
.addForm({
  name: 'CustomerForm',
  path: '/plugins/customer-form',
  title: 'Add Customer',
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Customer Name',
      required: true
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email Address',
      required: true
    },
    {
      name: 'type',
      type: 'select',
      label: 'Customer Type',
      required: true,
      options: [
        { value: 'regular', label: 'Regular' },
        { value: 'vip', label: 'VIP' },
        { value: 'wholesale', label: 'Wholesale' }
      ]
    }
  ],
  submitAction: '/api/customers'
})
```

## Working with React Components

### Creating React Components

```typescript
import React, { useState, useEffect } from 'react';

interface SalesWidgetProps {
  api: any;
  config: {
    timeRange: string;
    showComparison: boolean;
  };
}

export const SalesWidget: React.FC<SalesWidgetProps> = ({ api, config }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [config.timeRange]);

  const loadData = async () => {
    try {
      setLoading(true);
      const salesData = await api.data.sales.getByDateRange(
        new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        new Date()
      );
      setData(salesData);
    } catch (error) {
      console.error('Failed to load sales data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading sales data...</div>;
  }

  return (
    <div className="sales-widget">
      <h3>Sales Overview</h3>
      <div className="metrics">
        <div className="metric">
          <span className="label">Total Sales</span>
          <span className="value">${data.total.toLocaleString()}</span>
        </div>
        <div className="metric">
          <span className="label">Transactions</span>
          <span className="value">{data.transactions}</span>
        </div>
      </div>
    </div>
  );
};
```

### Using the Data API

```typescript
// Accessing product data
const products = await api.data.products.getAll();
const product = await api.data.products.getById('product-id');

// Creating new products
const newProduct = await api.data.products.create({
  name: 'New Product',
  price: 29.99,
  category: 'electronics'
});

// Updating products
const updatedProduct = await api.data.products.update('product-id', {
  price: 34.99,
  stock: 150
});

// Searching products
const searchResults = await api.data.products.search('laptop');

// Working with customers
const customers = await api.data.customers.getAll();
const customerHistory = await api.data.customers.getPurchaseHistory('customer-id');

// Sales and transactions
const sales = await api.data.sales.getByDateRange(startDate, endDate);
const metrics = await api.data.sales.getMetrics({ start: startDate, end: endDate });
```

### Using the UI API

```typescript
// Navigation
api.ui.navigate('/dashboard');
api.ui.goBack();

// Modals and dialogs
const result = await api.ui.showModal({
  title: 'Confirm Action',
  content: 'Are you sure you want to delete this item?',
  size: 'small',
  closable: false
});

// Notifications
api.ui.toast('Data saved successfully!', 'success');
api.ui.toast('An error occurred', 'error');
api.ui.toast('Warning: Low stock', 'warning');

// Theme
const currentTheme = api.ui.getTheme();
api.ui.setTheme('dark');

// Localization
const translatedText = api.ui.t('welcome.message', { name: 'John' });
```

### Using Storage

```typescript
// Configuration storage
await api.storage.setConfig({
  refreshInterval: 300000,
  showNotifications: true,
  theme: 'dark'
});

const config = await api.storage.getConfig();

// Key-value storage
await api.storage.set('user-preferences', { 
  dashboardLayout: 'grid',
  defaultView: 'sales' 
});

const preferences = await api.storage.get('user-preferences', {});

// Caching
await api.storage.cache('expensive-query', queryResult, 300000); // 5 minutes
const cached = await api.storage.getCached('expensive-query');
```

## Permissions and Security

### Requesting Permissions

```typescript
const plugin = new PluginBuilder()
  .setPermissions([
    'read_products',      // View products
    'write_products',     // Create/edit products
    'read_customers',     // View customers
    'read_sales',         // View sales data
    'export_data'         // Export reports
  ])
  // ...
  .build();
```

### Checking Permissions

```typescript
// In your plugin code
if (api.hasPermission('write_products')) {
  // Can create/edit products
  await api.data.products.create(newProduct);
} else {
  api.ui.toast('Insufficient permissions to create products', 'error');
}

// Request additional permissions
const granted = await api.requestPermission('manage_users');
if (granted) {
  // Can now manage users
}
```

## Hooks and Events

### Adding Hooks

```typescript
const plugin = new PluginBuilder()
  .addHook({
    name: 'onProductCreated',
    description: 'Called when a new product is created',
    parameters: {
      product: 'object',
      source: 'string'
    }
  })
  .addHook({
    name: 'onSaleCompleted',
    description: 'Called when a sale is completed',
    parameters: {
      transaction: 'object',
      total: 'number'
    }
  })
  .build();
```

### Handling Events

```typescript
// Subscribe to events
api.on('product_created', (data) => {
  console.log('New product created:', data.product.name);
  // Send notification, update analytics, etc.
});

api.on('sale_completed', (data) => {
  // Update real-time dashboard
  updateSalesMetrics(data.transaction);
});

// Unsubscribe when no longer needed
api.off('product_created', handler);
```

## Testing Your Plugin

### Using the Test Runner

```typescript
import { PluginTestRunner } from '@hoorone/plugin-sdk';

const runner = new PluginTestRunner();

test('Plugin basic functionality', async () => {
  const mockAPI = runner.createMockAPI();
  
  // Test plugin initialization
  const plugin = await runner.initializePlugin('path/to/plugin.js', mockAPI);
  
  expect(plugin.name).toBe('Test Plugin');
  expect(plugin.isActive).toBe(true);
  
  // Test component registration
  const components = plugin.getComponents();
  expect(components.length).toBeGreaterThan(0);
});
```

### Mock API for Testing

```typescript
import { createMockAPI } from '@hoorone/plugin-sdk';

const mockAPI = createMockAPI({
  data: {
    products: {
      getAll: async () => [
        { id: '1', name: 'Product 1', price: 29.99 },
        { id: '2', name: 'Product 2', price: 49.99 }
      ]
    }
  },
  ui: {
    toast: (message: string) => {
      console.log('Toast:', message);
    }
  }
});

// Use mock API in tests
const result = await myPluginFunction(mockAPI);
expect(result).toBeDefined();
```

## Publishing Your Plugin

### 1. Plugin Configuration

Create a `plugin.json` file:

```json
{
  "name": "my-awesome-plugin",
  "version": "1.0.0",
  "description": "An awesome plugin for HoorOne POS",
  "author": "Your Name",
  "category": "reports",
  "permissions": ["read_products", "read_sales"],
  "businessTypes": ["retail", "restaurant"],
  "components": [
    {
      "type": "widget",
      "name": "AwesomeWidget",
      "path": "/plugins/awesome",
      "configuration": {
        "title": "Awesome Widget",
        "type": "widget"
      }
    }
  ],
  "metadata": {
    "keywords": ["awesome", "widget", "reports"],
    "license": "MIT",
    "homepage": "https://github.com/yourusername/my-awesome-plugin"
  }
}
```

### 2. Package Your Plugin

```bash
npm run build
npm run package-plugin
```

### 3. Submit to Marketplace

1. Login to the [HoorOne Developer Portal](https://developers.hoorone.com)
2. Go to "My Plugins" → "Submit New Plugin"
3. Upload your plugin package
4. Fill in the submission form
5. Submit for review

## Best Practices

### 1. Plugin Structure

```
my-plugin/
├── src/
│   ├── components/          # React components
│   │   ├── widgets/
│   │   ├── pages/
│   │   └── forms/
│   ├── hooks/              # Custom hooks
│   ├── api/                # API integrations
│   ├── utils/              # Helper functions
│   └── types/              # TypeScript types
├── plugin.json             # Plugin configuration
├── README.md               # Documentation
├── package.json            # Dependencies
└── tests/                  # Test files
```

### 2. Code Quality

- Use TypeScript for type safety
- Write comprehensive tests
- Follow React best practices
- Implement proper error handling
- Use semantic versioning

### 3. Performance

- Minimize bundle size
- Use React.memo for components
- Implement proper loading states
- Cache expensive operations
- Optimize images and assets

### 4. User Experience

- Provide clear documentation
- Include usage examples
- Handle loading states
- Show helpful error messages
- Implement accessibility features

## Common Patterns

### Dashboard Widget

```typescript
import React from 'react';

export const DashboardWidget: React.FC<WidgetProps> = ({ api, config }) => {
  const [data, setData] = React.useState(null);
  
  React.useEffect(() => {
    const loadData = async () => {
      try {
        const result = await api.data.sales.getMetrics();
        setData(result);
      } catch (error) {
        api.ui.toast('Failed to load data', 'error');
      }
    };
    
    loadData();
    
    // Auto-refresh
    const interval = setInterval(loadData, config.refreshInterval || 300000);
    return () => clearInterval(interval);
  }, [api, config.refreshInterval]);
  
  if (!data) return <div>Loading...</div>;
  
  return (
    <div className="widget">
      <h3>{config.title}</h3>
      <div className="metric">{data.total}</div>
    </div>
  );
};
```

### Data Processing Plugin

```typescript
export class DataProcessorPlugin {
  async processData(api: any, config: any) {
    const products = await api.data.products.getAll();
    
    // Process data
    const processed = products.map(product => ({
      ...product,
      processed: true,
      timestamp: new Date()
    }));
    
    // Store results
    await api.storage.set('processed-data', processed);
    
    // Notify user
    api.ui.toast('Data processing completed', 'success');
    
    return processed;
  }
}
```

### Integration Plugin

```typescript
export class ExternalIntegrationPlugin {
  async syncWithExternalAPI(api: any, endpoint: string, apiKey: string) {
    try {
      // Fetch data from external API
      const externalData = await fetch(endpoint, {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }).then(res => res.json());
      
      // Process and store in POS
      for (const item of externalData) {
        await api.data.products.create(item);
      }
      
      api.ui.toast('Sync completed successfully', 'success');
    } catch (error) {
      api.ui.toast('Sync failed: ' + error.message, 'error');
    }
  }
}
```

## Troubleshooting

### Common Issues

1. **Plugin not loading**: Check plugin configuration and permissions
2. **API calls failing**: Verify permissions and network connectivity
3. **UI components not rendering**: Check React component structure
4. **Performance issues**: Optimize data fetching and rendering

### Debug Mode

Enable debug mode in your plugin:

```typescript
const plugin = new PluginBuilder()
  .setMetadata({
    debug: process.env.NODE_ENV === 'development'
  })
  // ...
  .build();
```

### Logging

```typescript
// Use the logging API
api.log('Debug message', 'debug');
api.info('Information message');
api.warn('Warning message');
api.error('Error message');
```

## Next Steps

- Explore the [API Reference](./api-reference.md)
- Check out [Advanced Examples](./advanced-examples.md)
- Join our [Developer Community](https://discord.gg/hoorone)
- Read the [Security Guidelines](./security.md)

Happy coding! 🚀