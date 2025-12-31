export const PLUGIN_CATEGORIES = {
  dashboard: 'dashboard',
  reports: 'reports',
  billing: 'billing',
  inventory: 'inventory',
  customer: 'customer',
  payment: 'payment',
  integration: 'integration',
  automation: 'automation',
  theme: 'theme',
  other: 'other'
} as const;

export const CATEGORY_LABELS = {
  dashboard: 'Dashboard',
  reports: 'Reports & Analytics',
  billing: 'Billing & Invoicing',
  inventory: 'Inventory Management',
  customer: 'Customer Management',
  payment: 'Payment Processing',
  integration: 'Integrations',
  automation: 'Automation',
  theme: 'Themes & UI',
  other: 'Other'
} as const;

export const CATEGORY_DESCRIPTIONS = {
  dashboard: 'Dashboard widgets and analytics components',
  reports: 'Business reports and data visualization',
  billing: 'Invoice generation and billing tools',
  inventory: 'Stock management and inventory tracking',
  customer: 'Customer relationship management',
  payment: 'Payment processing and gateways',
  integration: 'Third-party system integrations',
  automation: 'Workflow automation and triggers',
  theme: 'User interface themes and customization',
  other: 'Miscellaneous plugins and utilities'
} as const;