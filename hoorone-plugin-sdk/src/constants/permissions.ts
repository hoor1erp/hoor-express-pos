export const PERMISSIONS = {
  // Product permissions
  READ_PRODUCTS: 'read_products',
  WRITE_PRODUCTS: 'write_products',
  
  // Customer permissions
  READ_CUSTOMERS: 'read_customers',
  WRITE_CUSTOMERS: 'write_customers',
  
  // Sales permissions
  READ_SALES: 'read_sales',
  WRITE_SALES: 'write_sales',
  
  // Inventory permissions
  READ_INVENTORY: 'read_inventory',
  WRITE_INVENTORY: 'write_inventory',
  
  // Reports permissions
  READ_REPORTS: 'read_reports',
  EXPORT_DATA: 'export_data',
  
  // UI permissions
  READ_UI: 'read_ui',
  WRITE_UI: 'write_ui',
  
  // Settings permissions
  READ_SETTINGS: 'read_settings',
  WRITE_SETTINGS: 'write_settings',
  
  // User management
  MANAGE_USERS: 'manage_users',
  
  // Business permissions
  READ_BUSINESS: 'read_business',
  WRITE_BUSINESS: 'write_business'
} as const;

export const PERMISSION_GROUPS = {
  Products: ['read_products', 'write_products'],
  Customers: ['read_customers', 'write_customers'],
  Sales: ['read_sales', 'write_sales'],
  Inventory: ['read_inventory', 'write_inventory'],
  Reports: ['read_reports', 'export_data'],
  UI: ['read_ui', 'write_ui'],
  Settings: ['read_settings', 'write_settings'],
  Administration: ['manage_users', 'read_business', 'write_business']
} as const;

export const PERMISSION_DESCRIPTIONS = {
  'read_products': 'View product information and inventory levels',
  'write_products': 'Create, edit, and delete products',
  'read_customers': 'View customer information and purchase history',
  'write_customers': 'Create, edit, and manage customer accounts',
  'read_sales': 'View sales transactions and reports',
  'write_sales': 'Process sales and manage transactions',
  'read_inventory': 'View stock levels and inventory movements',
  'write_inventory': 'Update stock levels and manage inventory',
  'read_reports': 'Access business reports and analytics',
  'export_data': 'Export data to external systems',
  'read_ui': 'Access and view UI components',
  'write_ui': 'Modify UI components and layouts',
  'read_settings': 'View system configuration settings',
  'write_settings': 'Modify system configuration',
  'manage_users': 'Create, edit, and manage user accounts',
  'read_business': 'View business information and settings',
  'write_business': 'Modify business information and settings'
} as const;