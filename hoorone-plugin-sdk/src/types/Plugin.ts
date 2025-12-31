export interface Plugin {
  id: string;
  name: string;
  version: string;
  description: string;
  author: string;
  category: PluginCategory;
  permissions: Permission[];
  businessTypes: BusinessType[];
  components: Component[];
  isActive: boolean;
  isInstalled: boolean;
  metadata: PluginMetadata;
  hooks?: HookDefinition[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PluginMetadata {
  homepage?: string;
  repository?: string;
  keywords?: string[];
  license?: string;
  dependencies?: Record<string, string>;
  screenshots?: string[];
  changelog?: string[];
  pricing?: {
    type: 'free' | 'paid' | 'freemium';
    price?: number;
    currency?: string;
  };
  compatibility?: {
    minSDKVersion: string;
    maxSDKVersion?: string;
    supportedPOSVersions: string[];
  };
  authorContact?: {
    email?: string;
    website?: string;
    support?: string;
  };
}

export type PluginCategory = 
  | 'dashboard' 
  | 'reports' 
  | 'billing' 
  | 'inventory' 
  | 'customer' 
  | 'payment' 
  | 'integration' 
  | 'automation' 
  | 'theme' 
  | 'other';

export type BusinessType = 
  | 'retail' 
  | 'restaurant' 
  | 'pharmacy' 
  | 'custom';

export type Permission = 
  | 'read_products'
  | 'write_products'
  | 'read_customers'
  | 'write_customers'
  | 'read_sales'
  | 'write_sales'
  | 'read_inventory'
  | 'write_inventory'
  | 'read_reports'
  | 'export_data'
  | 'read_ui'
  | 'write_ui'
  | 'read_settings'
  | 'write_settings'
  | 'manage_users'
  | 'read_business'
  | 'write_business';

export interface HookDefinition {
  name: string;
  description: string;
  parameters?: Record<string, any>;
  returnType?: any;
}

export interface PluginConfig {
  name: string;
  version: string;
  description: string;
  author: string;
  category: PluginCategory;
  permissions: Permission[];
  businessTypes: BusinessType[];
  components: ComponentConfig[];
  metadata?: Partial<PluginMetadata>;
  hooks?: HookDefinition[];
}