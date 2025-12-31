import { PluginBuilder } from '../builder/PluginBuilder';
import { Plugin, PluginConfig } from '../types/Plugin';
import { generatePluginId } from './generateId';

/**
 * Create a new plugin using a simple configuration object
 */
export function createPlugin(config: PluginConfig): Plugin {
  const builder = new PluginBuilder()
    .setBasicInfo({
      name: config.name,
      version: config.version,
      description: config.description,
      author: config.author,
      category: config.category
    });

  // Add components
  config.components.forEach(component => {
    builder.addComponent(component);
  });

  // Set permissions
  if (config.permissions && config.permissions.length > 0) {
    builder.setPermissions(config.permissions);
  }

  // Set business types
  if (config.businessTypes && config.businessTypes.length > 0) {
    builder.setBusinessTypes(config.businessTypes);
  }

  // Set metadata
  if (config.metadata) {
    builder.setMetadata(config.metadata);
  }

  // Add hooks
  if (config.hooks) {
    config.hooks.forEach(hook => {
      builder.addHook(hook);
    });
  }

  return builder.build();
}

/**
 * Create a plugin from a simple JSON configuration
 */
export function createPluginFromJSON(jsonConfig: string): Plugin {
  try {
    const config = JSON.parse(jsonConfig);
    return createPlugin(config);
  } catch (error) {
    throw new Error(`Invalid JSON configuration: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Create a basic plugin template
 */
export function createBasicPluginTemplate(): string {
  return JSON.stringify({
    name: "My Plugin",
    version: "1.0.0",
    description: "A custom plugin for HoorOne POS",
    author: "Your Name",
    category: "other",
    permissions: ["read_products"],
    businessTypes: ["retail"],
    components: [
      {
        type: "widget",
        name: "ExampleWidget",
        path: "/plugins/example/widget",
        configuration: {
          title: "Example Widget",
          description: "A simple example widget",
          size: "medium",
          type: "widget"
        },
        props: {
          message: "Hello from my plugin!"
        }
      }
    ],
    metadata: {
      keywords: ["example", "demo", "template"],
      license: "MIT"
    }
  }, null, 2);
}

/**
 * Create a full-featured plugin template
 */
export function createFullPluginTemplate(): string {
  return JSON.stringify({
    name: "Advanced Sales Analytics",
    version: "1.2.0",
    description: "Comprehensive sales analytics with charts, trends, and insights to help you understand your business performance",
    author: "Analytics Pro Team",
    category: "reports",
    permissions: [
      "read_sales",
      "read_products",
      "read_customers",
      "read_reports",
      "export_data"
    ],
    businessTypes: ["retail", "restaurant", "pharmacy"],
    components: [
      {
        type: "page",
        name: "AnalyticsDashboard",
        path: "/analytics",
        configuration: {
          title: "Sales Analytics",
          description: "Comprehensive sales analytics dashboard",
          type: "page",
          route: "/analytics",
          layout: "full"
        },
        props: {
          autoRefresh: true,
          refreshInterval: 300000
        }
      },
      {
        type: "widget",
        name: "SalesChart",
        path: "/analytics/widgets/sales-chart",
        configuration: {
          title: "Sales Trends",
          description: "Sales performance over time",
          size: "large",
          type: "widget"
        },
        props: {
          chartType: "line",
          timeRange: "30d",
          showComparison: true
        }
      },
      {
        type: "widget",
        name: "TopProducts",
        path: "/analytics/widgets/top-products",
        configuration: {
          title: "Top Products",
          description: "Best performing products",
          size: "medium",
          type: "widget"
        },
        props: {
          limit: 10,
          showRevenue: true,
          showUnits: true
        }
      },
      {
        type: "api",
        name: "AnalyticsAPI",
        path: "/api/analytics",
        configuration: {
          title: "Analytics API",
          type: "api",
          method: "GET",
          endpoint: "/api/v1/analytics"
        }
      }
    ],
    metadata: {
      homepage: "https://analytics.example.com",
      repository: "https://github.com/analytics/sales-analytics",
      keywords: ["analytics", "sales", "reports", "charts", "trends"],
      license: "MIT",
      screenshots: [
        "/screenshots/analytics-dashboard.png",
        "/screenshots/sales-chart.png"
      ],
      changelog: [
        "v1.2.0: Added support for comparison charts",
        "v1.1.0: Improved performance and added export functionality",
        "v1.0.0: Initial release with basic analytics"
      ],
      pricing: {
        type: "freemium",
        price: 29.99,
        currency: "USD"
      },
      compatibility: {
        minSDKVersion: "1.0.0",
        supportedPOSVersions: ["3.5.0", "3.6.0", "3.7.0"]
      },
      authorContact: {
        email: "support@analytics.com",
        website: "https://analytics.example.com",
        support: "https://support.analytics.com"
      }
    },
    hooks: [
      {
        name: "onSalesCompleted",
        description: "Called when a sale is completed",
        parameters: {
          transaction: "object",
          total: "number"
        }
      }
    ]
  }, null, 2);
}