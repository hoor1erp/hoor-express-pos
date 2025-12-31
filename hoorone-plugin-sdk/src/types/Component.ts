export interface Component {
  type: ComponentType;
  name: string;
  path: string;
  props?: Record<string, any>;
  configuration?: ComponentConfig;
  permissions?: string[];
  dependencies?: string[];
}

export type ComponentType = 
  | 'widget'
  | 'page'
  | 'sidebar'
  | 'toolbar'
  | 'api'
  | 'hook'
  | 'modal'
  | 'form'
  | 'chart'
  | 'report'
  | 'dashboard';

export interface ComponentConfig {
  title: string;
  description?: string;
  icon?: string;
  size?: 'small' | 'medium' | 'large';
  position?: {
    x?: number;
    y?: number;
    w?: number;
    h?: number;
  };
  settings?: Record<string, any>;
  validation?: {
    required: string[];
    optional: string[];
    types: Record<string, string>;
  };
}

export interface WidgetConfig extends ComponentConfig {
  type: 'widget';
  refreshInterval?: number;
  dataSource?: string;
  chartType?: 'line' | 'bar' | 'pie' | 'doughnut' | 'area' | 'scatter';
  showLegend?: boolean;
  showLabels?: boolean;
  colors?: string[];
  animations?: boolean;
}

export interface PageConfig extends ComponentConfig {
  type: 'page';
  route: string;
  exactMatch?: boolean;
  guards?: string[];
  layout?: 'default' | 'full' | 'minimal';
  permissions?: string[];
}

export interface SidebarConfig extends ComponentConfig {
  type: 'sidebar';
  position: 'left' | 'right';
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  width?: number;
  height?: number;
}

export interface ToolbarConfig extends ComponentConfig {
  type: 'toolbar';
  position: 'top' | 'bottom';
  align: 'left' | 'center' | 'right';
  style?: 'button' | 'icon' | 'text';
}

export interface APIConfig extends ComponentConfig {
  type: 'api';
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  endpoint: string;
  authentication?: 'none' | 'token' | 'oauth' | 'api-key';
  rateLimit?: {
    requests: number;
    window: number; // in milliseconds
  };
  caching?: {
    enabled: boolean;
    ttl: number; // in milliseconds
  };
}

export interface HookConfig extends ComponentConfig {
  type: 'hook';
  hookType: 'action' | 'filter' | 'event' | 'lifecycle';
  trigger: string;
  priority?: number;
  async?: boolean;
}

export interface FormConfig extends ComponentConfig {
  type: 'form';
  fields: FormField[];
  validation?: FormValidation;
  submitAction?: string;
  resetAfterSubmit?: boolean;
}

export interface FormField {
  name: string;
  type: 'text' | 'number' | 'email' | 'password' | 'select' | 'checkbox' | 'radio' | 'textarea' | 'date' | 'time';
  label: string;
  placeholder?: string;
  required?: boolean;
  defaultValue?: any;
  options?: Array<{ value: any; label: string; }>;
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    message?: string;
  };
}

export interface FormValidation {
  onSubmit?: boolean;
  onChange?: boolean;
  custom?: (values: Record<string, any>) => Record<string, string>;
}

export interface ChartConfig extends ComponentConfig {
  type: 'chart';
  dataSource: string;
  chartType: 'line' | 'bar' | 'pie' | 'doughnut' | 'area' | 'scatter' | 'radar';
  xAxis?: {
    field: string;
    type: 'category' | 'value' | 'time';
    label?: string;
  };
  yAxis?: {
    field: string;
    type: 'category' | 'value' | 'time';
    label?: string;
  };
  series?: Array<{
    field: string;
    label?: string;
    color?: string;
  }>;
  options?: Record<string, any>;
}

export interface ReportConfig extends ComponentConfig {
  type: 'report';
  template: string;
  dataSource: string;
  format: 'pdf' | 'excel' | 'csv' | 'json';
  schedule?: {
    enabled: boolean;
    frequency: 'daily' | 'weekly' | 'monthly';
    time?: string;
    recipients?: string[];
  };
  filters?: Array<{
    field: string;
    type: 'text' | 'date' | 'number' | 'select';
    label: string;
  }>;
}

export interface DashboardConfig extends ComponentConfig {
  type: 'dashboard';
  widgets: WidgetConfig[];
  layout: 'grid' | 'free';
  responsive?: boolean;
  autoRefresh?: boolean;
  refreshInterval?: number;
}